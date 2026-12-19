/* Builds desktop/icon.ico from scratch: a sun disc and eight rays over a dark
   rounded tile. No image tools needed — PNGs are encoded with zlib and wrapped
   in an ICO. Run with: node desktop/make-icon.mjs */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SIZES = [256, 128, 64, 48, 32, 16];
const SS = 4; // supersampling per axis, for clean edges

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

function encodePng(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => a + (b - a) * t;

function sample(x, y) {
  // x, y in [-1, 1], origin at the centre.
  const r = Math.hypot(x, y);
  // Rounded-square tile.
  const bx = Math.max(Math.abs(x) - 0.80, 0), by = Math.max(Math.abs(y) - 0.80, 0);
  if (Math.hypot(bx, by) > 0.18) return [0, 0, 0, 0];

  let R = mix(24, 7, clamp(r, 0, 1)), G = mix(26, 9, clamp(r, 0, 1)), B = mix(52, 20, clamp(r, 0, 1));

  const disc = 0.50;
  if (r <= disc) {
    const t = r / disc;
    const c0 = [255, 243, 207], c1 = [245, 194, 107], c2 = [255, 106, 61];
    const a = t < 0.55 ? c0 : c1, b = t < 0.55 ? c1 : c2, k = t < 0.55 ? t / 0.55 : (t - 0.55) / 0.45;
    R = mix(a[0], b[0], k); G = mix(a[1], b[1], k); B = mix(a[2], b[2], k);
  } else {
    // Eight rays: fold the angle into one 45-degree sector, then measure
    // distance from the sector's centre line.
    const step = Math.PI / 4;
    const k = Math.round(Math.atan2(y, x) / step) * step;
    const perp = Math.abs(x * Math.sin(k) - y * Math.cos(k));
    const along = x * Math.cos(k) + y * Math.sin(k);
    const rayLen = 0.86, base = disc + 0.06;
    const half = 0.075 * (1 - clamp((along - base) / (rayLen - base), 0, 1) * 0.65);
    if (along >= base && along <= rayLen && perp <= half) {
      R = 245; G = 194; B = 107;
    }
  }
  return [R, G, B, 255];
}

function render(size) {
  const rgba = Buffer.alloc(size * size * 4);
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const x = ((px + (sx + 0.5) / SS) / size) * 2 - 1;
          const y = ((py + (sy + 0.5) / SS) / size) * 2 - 1;
          const c = sample(x, y);
          r += c[0] * c[3]; g += c[1] * c[3]; b += c[2] * c[3]; a += c[3];
        }
      }
      const n = SS * SS, i = (py * size + px) * 4;
      const alpha = a / n;
      rgba[i] = alpha ? Math.round(r / a) : 0;
      rgba[i + 1] = alpha ? Math.round(g / a) : 0;
      rgba[i + 2] = alpha ? Math.round(b / a) : 0;
      rgba[i + 3] = Math.round(alpha);
    }
  }
  return encodePng(size, rgba);
}

function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  const dir = Buffer.alloc(16 * entries.length);
  let offset = 6 + dir.length;
  entries.forEach(({ size, png }, i) => {
    const o = i * 16;
    dir[o] = size >= 256 ? 0 : size;
    dir[o + 1] = size >= 256 ? 0 : size;
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(png.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([header, dir, ...entries.map((e) => e.png)]);
}

const entries = SIZES.map((size) => ({ size, png: render(size) }));
const ico = buildIco(entries);
const out = path.join(__dirname, 'icon.ico');
fs.writeFileSync(out, ico);
console.log('Wrote ' + out + ' (' + ico.length + ' bytes, ' + SIZES.join('/') + ' px)');
