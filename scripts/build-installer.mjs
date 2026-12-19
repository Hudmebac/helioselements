/* ============================================================
   HELIOS ELEMENTS — WINDOWS INSTALLER BUILD

   npm run dist                  build, checksum, then upload to the release
   npm run dist -- --no-publish  build and checksum only
   npm run dist -- --publish-only  upload the existing downloads/<setup>.exe

   Builds HeliosElements-Setup-<version>.exe, copies it to downloads/, writes
   downloads/SHA256SUMS.txt, then uploads the installer to the GitHub Release
   for tag v<version> (the link the game's Download buttons point at).

   Publishing needs GITHUB_TOKEN (or GH_TOKEN) with contents: write. Without
   it the build still finishes and says the upload was skipped.

   Code signing is automatic. If the environment carries a certificate,
   electron-builder signs the installer and the app executables with it:

     CSC_LINK          path to a .pfx/.p12 file (or base64, or a URL)
     CSC_KEY_PASSWORD  the certificate password
     (WIN_CSC_LINK / WIN_CSC_KEY_PASSWORD work too)

   No certificate: the build still succeeds, unsigned, and says so. The
   certificate is never stored in this repo.
   ============================================================ */

import { spawnSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version;
const OUT = path.join(ROOT, 'dist-desktop');
const DOWNLOADS = path.join(ROOT, 'downloads');
const SETUP = `HeliosElements-Setup-${VERSION}.exe`;
const SETUP_PATH = path.join(OUT, SETUP);
const DEST_PATH = path.join(DOWNLOADS, SETUP);
const SUMS_PATH = path.join(DOWNLOADS, 'SHA256SUMS.txt');

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const noPublish = process.argv.includes('--no-publish');
const publishOnly = process.argv.includes('--publish-only');

const log = (msg) => console.log('[installer] ' + msg);
const fail = (msg) => { console.error('[installer] ERROR ' + msg); process.exit(1); };

function run(command, opts = {}) {
  const res = spawnSync(command, { stdio: 'inherit', shell: true, cwd: ROOT, ...opts });
  if (res.error) fail(res.error.message);
  return res.status ?? 1;
}

function output(command) {
  const res = spawnSync(command, { shell: true, cwd: ROOT, encoding: 'utf8' });
  return (res.stdout || '').trim();
}

// 1. The installer name and the release link both carry the game version; a
//    mismatch would publish a link that does not match the build inside it.
const dataJs = fs.readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8');
const gameVersion = (dataJs.match(/export const VERSION = '([^']+)'/) || [])[1];
const relOwner = (dataJs.match(/export const RELEASE_OWNER = '([^']+)'/) || [])[1];
const relRepo = (dataJs.match(/export const RELEASE_REPO = '([^']+)'/) || [])[1];
if (gameVersion !== VERSION) {
  fail(`version mismatch: package.json is ${VERSION} but js/data.js is ${gameVersion}`);
}
if (!relOwner || !relRepo) fail('js/data.js is missing RELEASE_OWNER or RELEASE_REPO');
const relTag = 'v' + VERSION;
log(`Helios Elements ${VERSION} for release ${relOwner}/${relRepo}@${relTag}`);

let buf;
let sha;

if (publishOnly) {
  // Re-publish an installer that was already built, without rebuilding it.
  if (!fs.existsSync(DEST_PATH)) {
    fail(`nothing to publish: downloads/${SETUP} does not exist; run npm run dist first`);
  }
  buf = fs.readFileSync(DEST_PATH);
  sha = crypto.createHash('sha256').update(buf).digest('hex');
  log(`publish only: downloads/${SETUP} (${(buf.length / (1024 * 1024)).toFixed(1)} MB) sha256 ${sha}`);
  let sums = '';
  try { sums = fs.readFileSync(SUMS_PATH, 'utf8'); } catch (e) { sums = ''; }
  if (!sums.startsWith(sha + '  ' + SETUP)) {
    fs.writeFileSync(SUMS_PATH, `${sha}  ${SETUP}\n`);
    log('downloads/SHA256SUMS.txt did not match the installer; rewrote it');
  }
} else {
  log(`building Helios Elements ${VERSION}`);

  // 2. Signing state, decided before the build so the log is honest about it.
  const certLink = process.env.CSC_LINK || process.env.WIN_CSC_LINK || '';
  const certPass = process.env.CSC_KEY_PASSWORD || process.env.WIN_CSC_KEY_PASSWORD || '';
  const signing = !!certLink;
  const env = { ...process.env };
  if (signing) {
    // Normalise the WIN_* names into the ones electron-builder reads first.
    env.CSC_LINK = certLink;
    if (certPass) env.CSC_KEY_PASSWORD = certPass;
    if (!/^(https?:|data:|[A-Za-z0-9+/=]{100,})/.test(certLink) && !fs.existsSync(certLink)) {
      fail(`CSC_LINK points at a file that does not exist: ${certLink}`);
    }
    if (!certPass) log('CSC_KEY_PASSWORD is not set — a password-protected certificate will fail to load');
    log('code signing: ON — electron-builder will sign Setup.exe and the app with the certificate');
  } else {
    log('code signing: OFF — CSC_LINK is not set; the installer will be unsigned');
  }

  // 3. Build. electron-builder signs automatically when CSC_LINK is in the env.
  if (!fs.existsSync(path.join(ROOT, 'node_modules', 'electron', 'dist'))) {
    fail('the Electron binary is missing; run: node node_modules/electron/install.js');
  }
  run('npx electron-builder --win nsis --publish never', { env });
  if (!fs.existsSync(SETUP_PATH)) fail(`the build finished without ${SETUP}`);

  // 4. Verify the signature that actually landed on the file.
  let sigStatus = 'NotSigned';
  let sigSigner = '';
  try {
    // A temp script file avoids every shell-quoting trap with paths and $ signs.
    const psFile = path.join(os.tmpdir(), `helios-sigcheck-${process.pid}.ps1`);
    fs.writeFileSync(psFile,
      "$s = Get-AuthenticodeSignature -LiteralPath '" + SETUP_PATH.replace(/'/g, "''") + "'\n"
      + "[pscustomobject]@{ status = [string]$s.Status; signer = [string]$s.SignerCertificate.Subject } | ConvertTo-Json -Compress\n");
    const json = output(`powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${psFile}"`);
    fs.rmSync(psFile, { force: true });
    const parsed = JSON.parse(json.split(/\r?\n/).pop());
    sigStatus = parsed.status || sigStatus;
    sigSigner = parsed.signer || '';
  } catch (e) {
    log('could not read the Authenticode status: ' + e.message);
  }
  if (signing) {
    if (sigStatus !== 'Valid') fail(`signing was configured but Setup.exe reports ${sigStatus}`);
    log(`signature: Valid${sigSigner ? ' — ' + sigSigner : ''}`);
  } else {
    log(`signature: ${sigStatus} (unsigned build)`);
  }

  // 5. Publish to downloads/ next to its checksum.
  fs.mkdirSync(DOWNLOADS, { recursive: true });
  fs.copyFileSync(SETUP_PATH, DEST_PATH);
  buf = fs.readFileSync(DEST_PATH);
  sha = crypto.createHash('sha256').update(buf).digest('hex');
  fs.writeFileSync(SUMS_PATH, `${sha}  ${SETUP}\n`);
  log(`wrote downloads/${SETUP} (${(buf.length / (1024 * 1024)).toFixed(1)} MB)`);
  log(`sha256 ${sha}`);

  if (!signing) {
    log('This build is unsigned. Windows SmartScreen will show "Windows protected your PC"');
    log('for downloads it has not seen before; see README "Code signing" for the certificate setup.');
  }
}

// 6. Publish the installer to the GitHub Release the Download buttons point at.
const NOTES = [
  `**Helios Elements ${VERSION} — The Desktop Dawn**`,
  '',
  `Windows 10/11 (64-bit) installer, ${(buf.length / (1024 * 1024)).toFixed(1)} MB. Download \`${SETUP}\`, run it, pick a folder, press Install, then launch **Helios Elements** from the Start menu or desktop shortcut. It runs offline on your graphics card; no browser or Node.js needed.`,
  '',
  `SHA-256: \`${sha}\``,
  '',
  'This build is unsigned. If Windows shows "Windows protected your PC", press **More info**, then **Run anyway**. See the repository README for the checksum and code-signing steps.',
].join('\n');

async function publishRelease() {
  if (noPublish) { log('publish: skipped (--no-publish)'); return; }
  if (!token) {
    log(`publish: skipped — set GITHUB_TOKEN to upload ${SETUP} to release ${relTag}`);
    return;
  }
  const api = 'https://api.github.com';
  const repoUrl = `${api}/repos/${relOwner}/${relRepo}`;
  const headers = {
    Authorization: 'Bearer ' + token,
    Accept: 'application/vnd.github+json',
    'User-Agent': 'helios-elements-installer',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const ensure = async (res, what) => {
    if (!res.ok) throw new Error(`${what} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
    return res.json();
  };

  const res = await fetch(`${repoUrl}/releases/tags/${relTag}`, { headers });
  let release;
  if (res.status === 404) {
    release = await ensure(await fetch(`${repoUrl}/releases`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tag_name: relTag,
        name: `Helios Elements ${VERSION} — The Desktop Dawn`,
        body: NOTES,
        draft: false,
        prerelease: false,
        make_latest: 'true',
      }),
    }), 'creating the release');
    log(`created release ${relTag}`);
  } else {
    release = await ensure(res, `reading release ${relTag}`);
    log(`found release ${relTag}`);
  }

  const existing = (release.assets || []).find((a) => a.name === SETUP);
  if (existing) {
    const del = await fetch(`${repoUrl}/releases/assets/${existing.id}`, { method: 'DELETE', headers });
    if (!del.ok && del.status !== 404) fail(`could not replace the old asset: ${del.status}`);
    log(`removed the previous ${SETUP} asset`);
  }

  const uploadUrl = release.upload_url.replace(/\{[^}]*\}$/, '') + '?name=' + encodeURIComponent(SETUP);
  const asset = await ensure(await fetch(uploadUrl, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/octet-stream' },
    body: buf,
  }), 'uploading the installer');
  log(`published asset: ${asset.browser_download_url} (${asset.size} bytes)`);
}

await publishRelease();
