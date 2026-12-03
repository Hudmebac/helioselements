/* ============================================================
   HELIOS ELEMENTS — CLOUD SAVES
   A save slot lives on the server behind a short code. The same code in
   another tab (or another machine) pulls the same guardian, and a run in
   progress rides along as a resume snapshot.
   ============================================================ */

import { normalizeSave } from './store.js';

const CODE_KEY = 'helios.elements.cloud.code';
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
    this.status = this.code ? 'linked' : 'off';
    this.at = 0;
    this.lastError = '';
    this._timer = null;
    this._busy = false;
  }

  get linked() { return !!this.code; }

  link(input) {
    const code = normalizeCloudCode(input) || newCloudCode();
    this.code = code;
    storeCloudCode(code);
    this.status = 'linked';
    return code;
  }

  unlink() {
    this.code = '';
    storeCloudCode('');
    this.status = 'off';
    this.at = 0;
  }

  async _request(method, payload) {
    if (!this.code) throw new Error('no code');
    const res = await fetch(CLOUD_API + '?code=' + encodeURIComponent(this.code), {
      method,
      headers: payload ? { 'Content-Type': 'application/json' } : undefined,
      body: payload ? JSON.stringify(payload) : undefined,
      cache: 'no-store',
    });
    if (res.status === 404) return null;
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
      if (merge && slot.save) {
        const merged = mergeSaves(this.save, slot.save);
        Object.assign(this.save, merged);
      }
      return slot;
    } catch (err) {
      this.status = 'error';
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
      this.status = 'error';
      this.lastError = String(err.message || err);
      return false;
    } finally {
      this._busy = false;
    }
  }

  /* Push the live run on a slow beat so another tab can pick it up. */
  start() {
    if (this._timer) return;
    this._timer = setInterval(() => {
      if (this.sandbox || !this.linked) return;
      const live = this.game?.state === 'playing' || this.game?.state === 'paused';
      if (live) this.push();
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