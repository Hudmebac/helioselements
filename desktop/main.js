/* ============================================================
   HELIOS ELEMENTS — DESKTOP SHELL
   Starts the same game server on a private 127.0.0.1 port and shows it in a
   frameless-chrome window that uses this machine's graphics card. Nothing
   leaves the machine; no browser, no internet, no Node.js install needed.
   ============================================================ */

import { app, BrowserWindow, Menu, shell } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { startServer } from '../server.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');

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
    // Cloud slots live in %APPDATA%\Helios Elements\cloud — outside the
    // install folder, so an update or a reinstall never touches them.
    local = await startServer({
      port: 0,
      host: '127.0.0.1',
      root: ROOT,
      cloudDir: path.join(app.getPath('userData'), 'cloud'),
    });
    createWindow(local.url);
  }).catch((err) => {
    console.error(err);
    app.quit();
  });
}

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
