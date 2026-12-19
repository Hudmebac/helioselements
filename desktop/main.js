/* ============================================================
   HELIOS ELEMENTS — DESKTOP SHELL
   Starts the same game server on a private 127.0.0.1 port and shows it in a
   native window that uses this machine's graphics card. Nothing leaves the
   machine; no browser, no internet, no Node.js install needed.

   The port is fixed (and remembered in %APPDATA%\helios-elements\desktop.json)
   because the browser storage that holds the save is keyed by origin. A random
   port would hand the player a fresh, empty save on every launch.
   ============================================================ */

import { app, BrowserWindow, Menu, shell } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const BASE_PORT = 47311;
const PORT_SPAN = 40;

let win = null;
let local = null;

// Let the game use the real GPU even on drivers Chromium would blocklist first.
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.setAppUserModelId('com.helioselements.desktop');

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.show();
    win.focus();
  });

  app.whenReady().then(async () => {
    local = await startLocal();
    createWindow(local.url);
  }).catch((err) => {
    console.error(err);
    app.quit();
  });
}

/* One stable origin for the save: reuse the remembered port, and only move to
   another fixed port when something else already holds it. Cloud slots live in
   %APPDATA%\helios-elements\cloud, outside the install folder, so updates and
   reinstalls never touch them. */
async function startLocal() {
  const userData = app.getPath('userData');
  const cloudDir = path.join(userData, 'cloud');
  const cfgFile = path.join(userData, 'desktop.json');
  let saved = 0;
  try { saved = Number(JSON.parse(fs.readFileSync(cfgFile, 'utf8')).port) || 0; } catch (e) { saved = 0; }

  const ports = [];
  if (saved) ports.push(saved);
  for (let p = BASE_PORT; p < BASE_PORT + PORT_SPAN; p++) if (p !== saved) ports.push(p);

  for (const port of ports) {
    try {
      const res = await startServer({ port, host: '127.0.0.1', root: ROOT, cloudDir });
      if (port !== saved) {
        try { fs.writeFileSync(cfgFile, JSON.stringify({ port })); } catch (e) { /* profile may be read-only */ }
      }
      return res;
    } catch (err) {
      if (err.code !== 'EADDRINUSE') throw err;
    }
  }
  // Every fixed port is busy: the game still runs, but on a one-off port (the
  // save for that launch starts empty).
  return startServer({ port: 0, host: '127.0.0.1', root: ROOT, cloudDir });
}

const FULLSCREEN_JS = "(document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {})";

function createWindow(url) {
  win = new BrowserWindow({
    width: 1360,
    height: 860,
    minWidth: 900,
    minHeight: 600,
    title: 'Helios Elements',
    backgroundColor: '#06070f',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      backgroundThrottling: false,
      spellcheck: false,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  Menu.setApplicationMenu(null);

  win.once('ready-to-show', () => win.show());

  // There is no application menu, so F11 and Alt+Enter toggle fullscreen here.
  // They drive the page's Fullscreen API so the window and the Settings toggle
  // always agree on the state.
  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    const f11 = input.key === 'F11';
    const altEnter = input.alt && !input.control && !input.shift && input.key === 'Enter';
    if (!f11 && !altEnter) return;
    event.preventDefault();
    // true = run it as a user gesture. requestFullscreen refuses a request
    // without one, which is why only the first F11 used to work.
    win.webContents.executeJavaScript(FULLSCREEN_JS, true).catch(() => {});
  });

  // Same-origin pages (the lore site) stay in the window; anything else opens
  // in the normal browser so the game window is never navigated away.
  const origin = new URL(url).origin;
  win.webContents.setWindowOpenHandler(({ url: target }) => {
    if (/^https?:/.test(target) && new URL(target).origin !== origin) shell.openExternal(target);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, target) => {
    try {
      if (new URL(target).origin !== origin) {
        event.preventDefault();
        if (/^https?:/.test(target)) shell.openExternal(target);
      }
    } catch (e) { /* ignore malformed targets */ }
  });

  win.on('closed', () => { win = null; });
  win.loadURL(url + '?desktop=1');
}

app.on('window-all-closed', () => {
  if (local?.server) local.server.close();
  app.quit();
});
