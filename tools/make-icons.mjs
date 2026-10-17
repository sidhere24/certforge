// ===========================================================================
//  PWA icon generator - writes public/icon-192.png and public/icon-512.png.
//
//  No dependencies: the PNG is assembled by hand and compressed with node:zlib.
//  A PNG needs three chunks - IHDR (size/format), IDAT (filtered scanlines,
//  zlib-deflated) and IEND - each length-prefixed and CRC32-tagged.
//
//  The mark is a cyan "C" ring on the dark theme background. It is drawn at 4x4
//  supersampling so the curve is smooth, and it stays inside the central 80% of
//  the canvas, which is the safe zone for `purpose: maskable`.
//
//  Usage: node tools/make-icons.mjs
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');

const BG = [0x1c, 0x1b, 0x22]; // matches manifest background_color
const FG = [0x00, 0xdd, 0xff]; // matches manifest theme_color

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

// Fraction of subpixel samples that fall inside the ring, minus the C gap.
function coverage(x, y, size, ss) {
  const cx = size / 2;
  const cy = size / 2;
  const outer = size * 0.36;
  const inner = outer - size * 0.115;
  let hits = 0;
  for (let sy = 0; sy < ss; sy += 1) {
    for (let sx = 0; sx < ss; sx += 1) {
      const dx = x + (sx + 0.5) / ss - cx;
      const dy = y + (sy + 0.5) / ss - cy;
      const d = Math.hypot(dx, dy);
      if (d < inner || d > outer) continue;
      if (Math.abs(Math.atan2(dy, dx)) < 0.42) continue; // the opening of the C
      hits += 1;
    }
  }
  return hits / (ss * ss);
}

function makeIcon(size) {
  const ss = 4;
  const raw = Buffer.alloc(size * (size * 4 + 1));
  let o = 0;
  for (let y = 0; y < size; y += 1) {
    raw[o] = 0; // filter type 0 (none) for this scanline
    o += 1;
    for (let x = 0; x < size; x += 1) {
      const a = coverage(x, y, size, ss);
      raw[o] = Math.round(BG[0] + (FG[0] - BG[0]) * a); o += 1;
      raw[o] = Math.round(BG[1] + (FG[1] - BG[1]) * a); o += 1;
      raw[o] = Math.round(BG[2] + (FG[2] - BG[2]) * a); o += 1;
      raw[o] = 255; o += 1;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;  // bit depth
  ihdr[9] = 6;  // colour type: RGBA
  ihdr[10] = 0; // deflate
  ihdr[11] = 0; // adaptive filtering
  ihdr[12] = 0; // no interlace
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const size of [192, 512]) {
  const out = path.join(PUBLIC, `icon-${size}.png`);
  fs.writeFileSync(out, makeIcon(size));
  console.log(`wrote ${path.relative(ROOT, out)} - ${size}x${size}, ${fs.statSync(out).size} bytes`);
}
