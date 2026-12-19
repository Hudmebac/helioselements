import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8091);

/* ============================================================
   CLOUD SAVES — a code, not an account.
   A slot is one JSON file beside the server, keyed by a code the player can
   copy to another tab or another machine. The slot is claimed by a write key:
   the code reads it, the key changes it, and only a hash of the key is stored.
   ============================================================ */
const CLOUD_DIR = path.join(__dirname, '.cloud');
const CLOUD_CODE = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const CLOUD_LIMIT = 96 * 1024;
const CLOUD_KEY = /^[a-f0-9]{16,64}$/i;

/* The code reads a slot; the write key is the only thing that can change it.
   Only a hash is kept, so a leaked slot file cannot be replayed as a key. */
function cloudKeyHash(key) {
  return crypto.createHash('sha256').update(String(key)).digest('hex');
}

function sameHash(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > CLOUD_LIMIT) {
        reject(new Error('too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch (err) {
        reject(new Error('bad json'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(payload));
}

async function handleCloud(req, res, url, cloudDir) {
  const code = String(url.searchParams.get('code') || '').toUpperCase();
  if (!CLOUD_CODE.test(code)) return sendJson(res, 400, { error: 'bad code' });
  const file = path.join(cloudDir, code + '.json');

  if (req.method === 'GET') {
    try {
      const slot = JSON.parse(fs.readFileSync(file, 'utf8'));
      // The key hash never leaves the machine that holds it.
      const { keyHash, ...rest } = slot;
      return sendJson(res, 200, { ...rest, protected: !!keyHash });
    } catch (err) {
      return sendJson(res, 404, { error: 'empty' });
    }
  }

  if (req.method === 'PUT' || req.method === 'POST') {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 413, { error: err.message === 'too large' ? 'too large' : 'bad json' });
    }
    if (!body || typeof body.save !== 'object' || Array.isArray(body.save)) {
      return sendJson(res, 400, { error: 'no save' });
    }

    // A slot is claimed by the key that first writes it. Every later write must
    // carry that key, so knowing the code is enough to read and never to overwrite.
    const key = String(req.headers['x-cloud-key'] || '');
    if (!CLOUD_KEY.test(key)) return sendJson(res, 401, { error: 'no key' });
    let existing = null;
    try { existing = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (err) { existing = null; }
    if (existing?.keyHash && !sameHash(existing.keyHash, cloudKeyHash(key))) {
      return sendJson(res, 403, { error: 'locked' });
    }
    const slot = {
      code,
      at: Date.now(),
      save: body.save,
      run: body.run && typeof body.run === 'object' ? body.run : null,
      keyHash: existing?.keyHash || cloudKeyHash(key),
    };
    try {
      fs.mkdirSync(cloudDir, { recursive: true });
      const tmp = file + '.' + process.pid + '.tmp';
      fs.writeFileSync(tmp, JSON.stringify(slot));
      fs.renameSync(tmp, file);
      return sendJson(res, 200, { ok: true, at: slot.at });
    } catch (err) {
      return sendJson(res, 500, { error: 'could not write' });
    }
  }

  return sendJson(res, 405, { error: 'method' });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.exe': 'application/vnd.microsoft.portable-executable',
  '.txt': 'text/plain; charset=utf-8',
  '.webm': 'video/webm',
};

/* Serves the game from `root` and the cloud slot store from `cloudDir`.
   The browser dev server and the desktop shell both start it this way; the
   desktop shell asks for port 0 and binds 127.0.0.1 so nothing is exposed. */
export function startServer({ port = PORT, host, root = __dirname, cloudDir = CLOUD_DIR } = {}) {
  const server = http.createServer((req, res) => {
    let pathname;
    let url;
    try {
      url = new URL(req.url, 'http://localhost');
      pathname = decodeURIComponent(url.pathname);
    } catch {
      res.writeHead(400);
      res.end('Bad request');
      return;
    }

    if (pathname === '/api/cloud') {
      handleCloud(req, res, url, cloudDir).catch(() => sendJson(res, 500, { error: 'cloud' }));
      return;
    }

    const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
    const filePath = path.resolve(root, relative);
    const rel = path.relative(root, filePath);

    if (rel.startsWith('..') || path.isAbsolute(rel)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    const serve = (fp) => {
      fs.stat(fp, (err, stat) => {
        // directories resolve to their index.html, like a normal static host
        if (!err && stat.isDirectory()) return serve(path.join(fp, 'index.html'));
        if (err || !stat.isFile()) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not found: ' + path.relative(root, fp));
          return;
        }
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream',
          'Cache-Control': 'no-cache',
        });
        fs.createReadStream(fp).pipe(res);
      });
    };
    serve(filePath);
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, () => {
      const addr = server.address();
      const shown = host && host !== '0.0.0.0' && host !== '::' ? host : 'localhost';
      resolve({ server, port: addr.port, url: 'http://' + shown + ':' + addr.port + '/' });
    });
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startServer().then(({ port, url }) => {
    console.log('');
    console.log('  HELIOS ELEMENTS');
    console.log('  Arena live at ' + url + (url.endsWith(':8091/') ? '' : ' (port ' + port + ')'));
    console.log('  Press Ctrl+C to stop.');
    console.log('');
  }).catch((err) => {
    console.error('Could not start the server: ' + err.message);
    process.exit(1);
  });
}
