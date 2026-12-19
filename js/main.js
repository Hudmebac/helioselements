/* ============================================================
   HELIOS ELEMENTS — BOOTSTRAP
   ============================================================ */

import { Engine } from './engine.js';
import { FX } from './fx.js';
import { AudioSystem } from './audio.js';
import { Game } from './game.js';
import { UI } from './ui.js';
import { TouchControls } from './touch.js';
import { loadSave, SANDBOX } from './store.js';
import { CloudSaves } from './cloud.js';

const boot = document.getElementById('boot');

function fatal(err) {
  const el = document.getElementById('fatal');
  if (!el) return;
  el.hidden = false;
  el.textContent = 'HELIOS ELEMENTS hit an error:\n\n' + (err && err.stack ? err.stack : String(err));
  console.error(err);
}

window.addEventListener('error', (e) => fatal(e.error || e.message));
window.addEventListener('unhandledrejection', (e) => fatal(e.reason));

try {
  const save = loadSave();
  const audio = new AudioSystem();
  const engine = new Engine(document.getElementById('game-canvas'));

  const fx = new FX(engine);
  const game = new Game({ engine, fx, audio, save });
  const ui = new UI({ game, audio, engine, save });

  game.ui = ui;
  game.applySettings(save.settings);
  if (SANDBOX) {
    save.sandbox = true;
    setTimeout(() => ui.toast('SANDBOX RUN · SAVE WRITES DISABLED', '#8fe6ff'), 900);
  }
  const touch = new TouchControls(game);
  game.touch = touch;
  game.init();

  // Cloud saves: a slot code, so the same guardian can continue in another
  // tab or on another machine, with any live run riding along.
  const cloud = new CloudSaves({ save, game, ui, sandbox: SANDBOX });
  ui.cloud = cloud;
  cloud.start();
  // On a static host there is no slot store; let the open Settings page say so.
  cloud.probe().then(() => {
    if (document.getElementById('screen-settings')?.classList.contains('active')) ui._renderSettings?.();
  });
  if (cloud.linked) {
    cloud.pull().then((slot) => {
      if (!slot) return;
      ui._applyCloudSave?.();
      ui.toast('CLOUD SLOT ' + cloud.code + ' · SYNCED', '#8fe6ff');
    });
  }

  const unlockAudio = () => audio.unlock();
  window.addEventListener('pointerdown', unlockAudio);
  window.addEventListener('keydown', unlockAudio);
  window.addEventListener('blur', () => {
    if (game.state === 'playing') game.pause();
  });

  let last = performance.now();
  let dead = false;
  const frame = (now) => {
    if (dead) return;
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    try {
      game.update(dt);
      touch.update(dt);
      fx.update(dt);
      engine.update(dt, game.cameraOpts());
      ui.updateWorldBars(game);
      engine.render();
    } catch (err) {
      dead = true;
      fatal(err);
    }
  };
  requestAnimationFrame(frame);

  requestAnimationFrame(() => {
    if (!boot) return;
    boot.classList.add('done');
    setTimeout(() => boot.remove(), 1100);
  });

  // handy for debugging from the console
  window.__helios = { game, ui, engine, fx, audio, touch, cloud };
} catch (err) {
  fatal(err);
}
