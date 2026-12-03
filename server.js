import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8091);

/* ============================================================
   CLOUD SAVES — a code, not an account.
   A slot is one JSON file beside the server, keyed by a code the player can
   copy to another tab or another machine. Nothing else is stored, and the
   code is the only key: no accounts, no email, no tracking.
   ============================================================ */
const CLOUD_DIR = path.join(__dirname, '.cloud');
const CLOUD_CODE = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/;
const CLOUD_LIMIT = 96 * 1024;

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

async function handleCloud(req, res, url) {
  const code = String(url.searchParams.get('code') || '').toUpperCase();
  if (!CLOUD_CODE.test(code)) return sendJson(res, 400, { error: 'bad code' });
  const file = path.join(CLOUD_DIR, code + '.json');

  if (req.method === 'GET') {
    try {
      const slot = JSON.parse(fs.readFileSync(file, 'utf8'));
      return sendJson(res, 200, slot);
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
    const slot = {
      code,
      at: Date.now(),
      save: body.save,
      run: body.run && typeof body.run === 'object' ? body.run : null,
    };
    try {
      fs.mkdirSync(CLOUD_DIR, { recursive: true });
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
};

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
    handleCloud(req, res, url).catch(() => sendJson(res, 500, { error: 'cloud' }));
    return;
  }

  const relative = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const filePath = path.resolve(__dirname, relative);
  const rel = path.relative(__dirname, filePath);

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
        res.end('Not found: ' + path.relative(__dirname, fp));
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

server.listen(PORT, () => {
  console.log('');
  console.log('  HELIOS ELEMENTS');
  console.log('  Arena live at http://localhost:' + PORT);
  console.log('  Press Ctrl+C to stop.');
  console.log('');
});
