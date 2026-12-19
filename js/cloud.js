/* ============================================================
   HELIOS ELEMENTS — CLOUD SAVES
   A save slot lives on the server behind a short code. The same code in
   another tab (or another machine) pulls the same guardian, and a run in
   progress rides along as a resume snapshot.
   ============================================================ */

import { normalizeSave } from './store.js';

const CODE_KEY = 'helios.elements.cloud.code';
const KEY_KEY = 'helios.elements.cloud.key';
const SYMBOLS = 'ACDEFGHJKLMNPQRSTUVWXYZ23456789';
export const CLOUD_API = '/api/cloud';

export function loadCloudCode() {
  try { return localStorage.getItem(CODE_KEY) || ''; } catch (e) { return ''; }
}

export function storeCloudCode(code) {
  try {
    if (code) localStorage.setItem(CODE_KEY, code);
    else localStorage.removeItem(CODE_KEY);
  } catch (e) { /* storage may be disabled */ }
}

/* The code reads the slot; this key is the only thing that can write it. It
   stays on the device that created the slot unless the player copies it. */
export function loadCloudKey() {
  try { return localStorage.getItem(KEY_KEY) || ''; } catch (e) { return ''; }
}

export function storeCloudKey(key) {
  try {
    if (key) localStorage.setItem(KEY_KEY, key);
    else localStorage.removeItem(KEY_KEY);
  } catch (e) { /* storage may be disabled */ }
}

export function newCloudKey() {
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function normalizeCloudKey(input) {
  const raw = String(input || '').trim().toLowerCase();
  return /^[a-f0-9]{16,64}$/.test(raw) ? raw : '';
}

export function normalizeCloudCode(input) {
  const raw = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (raw.length !== 12) return '';
  return raw.slice(0, 4) + '-' + raw.slice(4, 8) + '-' + raw.slice(8);
}

export function newCloudCode() {
  let out = '';
  for (let i = 0; i < 12; i++) {
    if (i === 4 || i === 8) out += '-';
    out += SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  }
  return out;
}

const num = (v) => Math.max(0, Math.floor(Number(v) || 0));
const maxOf = (a, b) => Math.max(num(a), num(b));

function mergeMaxMap(a = {}, b = {}) {
  const out = { ...a };
  for (const key of Object.keys(b)) {
    out[key] = typeof b[key] === 'number' || typeof a[key] === 'number'
      ? maxOf(a[key], b[key])
      : (out[key] ?? b[key]);
  }
  return out;
}

/* Two guardians are one guardian: every record takes the better side, every
   discovered relic and boon is kept, and the daily keeps the later date. */
export function mergeSaves(local, remote) {
  const l = normalizeSave(local);
  const r = normalizeSave(remote);
  const out = { ...l };
  for (const key of ['bestWave', 'bestSiege', 'bestTrial', 'bestLane', 'bestHunt', 'wins', 'bestKills',
    'bestTime', 'runs', 'bestSkill', 'skillRuns', 'skillWins', 'bestAscension', 'descent', 'descentBest',
    'marks', 'swapBank']) {
    out[key] = maxOf(l[key], r[key]);
  }
  out.seenWelcome = !!(l.seenWelcome || r.seenWelcome);
  out.achievements = { ...r.achievements, ...l.achievements };
  out.rewards = { ...r.rewards, ...l.rewards };
  out.codex = {
    relics: mergeEntries(l.codex.relics, r.codex.relics),
    boons: mergeEntries(l.codex.boons, r.codex.boons),
  };
  out.weapons = mergeEntries(l.weapons, r.weapons);
  out.sigilRuns = mergeMaxMap(l.sigilRuns, r.sigilRuns);
  out.sigilWins = mergeMaxMap(l.sigilWins, r.sigilWins);
  out.modeWins = mergeMaxMap(l.modeWins, r.modeWins);
  out.modeBest = mergeMaxMap(l.modeBest, r.modeBest);
  out.difficultyBest = mergeMaxMap(l.difficultyBest, r.difficultyBest);
  out.difficultyWins = mergeMaxMap(l.difficultyWins, r.difficultyWins);
  const ld = l.daily || {}, rd = r.daily || {};
  if (rd.date && (!ld.date || rd.date > ld.date)) out.daily = { ...rd, runs: maxOf(ld.runs, rd.runs) };
  else if (ld.date && ld.date === rd.date) out.daily = { date: ld.date, best: maxOf(ld.best, rd.best), runs: maxOf(ld.runs, rd.runs) };
  else out.daily = { ...ld };
  // Settings are a property of the machine, not of the guardian.
  out.settings = l.settings;
  out.pacts = l.pacts;
  out.skillRun = l.skillRun;
  out.mode = l.mode;
  return normalizeSave(out);
}

function mergeEntries(a = {}, b = {}) {
  const out = { ...a };
  for (const key of Object.keys(b)) {
    const left = out[key], right = b[key];
    if (!left || typeof left !== 'object') out[key] = right;
    else if (right && typeof right === 'object') {
      out[key] = { ...right, ...left };
      if ('bestRank' in left || 'bestRank' in right) out[key].bestRank = maxOf(left.bestRank, right.bestRank);
      if ('seen' in left || 'seen' in right) out[key].seen = !!(left.seen || right.seen);
    }
  }
  return out;
}

export class CloudSaves {
  constructor({ save, game, ui, sandbox = false }) {
    this.save = save;
    this.game = game;
    this.ui = ui;
    this.sandbox = sandbox;
    this.code = loadCloudCode();
    this.key = loadCloudKey();
    this.status = this.code ? 'linked' : 'off';
    this.needsKey = false;
    this.protectedSlot = false;
    this.at = 0;
    this.lastError = '';
    this._timer = null;
    this._busy = false;
    this.available = true;
  }

  get linked() { return !!this.code; }

  link(input, { claim = false } = {}) {
    const code = normalizeCloudCode(input) || newCloudCode();
    this.code = code;
    storeCloudCode(code);
    if (claim) {
      this.key = newCloudKey();
      storeCloudKey(this.key);
    }
    this.needsKey = false;
    this.status = 'linked';
    return code;
  }

  /* Paste the write key on a second device to let it sync an existing slot. */
  attachKey(input) {
    const key = normalizeCloudKey(input);
    if (!key) return false;
    this.key = key;
    storeCloudKey(key);
    this.needsKey = false;
    this.status = 'linked';
    return true;
  }

  unlink() {
    this.code = '';
    storeCloudCode('');
    this.status = 'off';
    this.at = 0;
  }

  async _request(method, payload) {
    if (!this.code) throw new Error('no code');
    const headers = {};
    if (payload) headers['Content-Type'] = 'application/json';
    if (this.key) headers['x-cloud-key'] = this.key;
    const res = await fetch(CLOUD_API + '?code=' + encodeURIComponent(this.code), {
      method,
      headers,
      body: payload ? JSON.stringify(payload) : undefined,
      cache: 'no-store',
    });
    const type = res.headers.get('content-type') || '';
    if (!type.includes('json')) {
      // A static host (GitHub Pages) has no slot store and answers with a page.
      this.available = false;
      const err = new Error('no server');
      err.static = true;
      throw err;
    }
    if (res.status === 404) return null;
    if (res.status === 401 || res.status === 403) {
      const err = new Error('locked');
      err.status = res.status;
      throw err;
    }
    if (!res.ok) throw new Error('cloud ' + res.status);
    return res.json();
  }

  async pull({ merge = true } = {}) {
    if (!this.code || this._busy) return null;
    this._busy = true;
    this.status = 'syncing';
    try {
      const slot = await this._request('GET');
      this.status = 'linked';
      if (!slot) { this.at = 0; return null; }
      this.at = slot.at || 0;
      this.protectedSlot = !!slot.protected;
      // Reading never needs the key; writing a protected slot does.
      this.needsKey = !!slot.protected && !this.key;
      if (merge && slot.save) {
        const merged = mergeSaves(this.save, slot.save);
        Object.assign(this.save, merged);
      }
      return slot;
    } catch (err) {
      this.status = err.status ? 'locked' : 'error';
      this.needsKey = err.status === 401 || err.status === 403;
      this.lastError = String(err.message || err);
      return null;
    } finally {
      this._busy = false;
    }
  }

  async push() {
    if (!this.code || this._busy) return false;
    this._busy = true;
    this.status = 'syncing';
    try {
      const run = this.game?.snapshotRun?.() || null;
      await this._request('PUT', { save: this.save, run });
      this.status = 'linked';
      this.at = Date.now();
      return true;
    } catch (err) {
      this.status = err.status ? 'locked' : 'error';
      this.needsKey = err.status === 401 || err.status === 403;
      this.lastError = String(err.message || err);
      return false;
    } finally {
      this._busy = false;
    }
  }

  /* True when /api/cloud answers with JSON. A static host answers with HTML. */
  async probe() {
    try {
      const res = await fetch(CLOUD_API, { cache: 'no-store' });
      this.available = (res.headers.get('content-type') || '').includes('json');
    } catch (e) {
      this.available = false;
    }
    return this.available;
  }

  /* Push the live run on a slow beat so another tab can pick it up. */
  start() {
    if (this._timer) return;
    this._lastState = this.game?.state;
    this._timer = setInterval(() => {
      if (this.sandbox || !this.linked) return;
      const state = this.game?.state;
      // Push while a run is live, and once more when it ends, so the slot
      // carries the final records and drops the finished run.
      const ended = state === 'gameover' && this._lastState !== 'gameover';
      this._lastState = state;
      if (state === 'playing' || state === 'paused' || ended) this.push();
    }, 6000);
  }

  stop() {
    if (this._timer) clearInterval(this._timer);
    this._timer = null;
  }

  async resume() {
    const slot = await this.pull();
    if (!slot?.run) return false;
    const ok = this.game?.resumeRun?.(slot.run);
    return !!ok;
  }
}