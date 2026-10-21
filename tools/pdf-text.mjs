// A small PDF text reader, with no dependencies.
//
// The GATE syllabus is published as PDF and the section headings are what a
// contract's domains have to be, so the PDFs have to be readable. This pulls
// the text out of a PDF: it finds the content streams, inflates them, and
// reads the text-showing operators.
//
//   node tools/pdf-text.mjs <file.pdf> [--lines]
//
// It is not a general PDF reader. It handles the ordinary case - a text PDF
// with FlateDecode streams and standard font encodings - which is what the
// vendor documents are.

import fs from 'node:fs';
import zlib from 'node:zlib';

export function pdfText(buffer) {
  const chunks = [];

  // The streams. A stream starts with "stream" and ends with "endstream"; the
  // bytes in between are usually Flate-compressed.
  const marker = Buffer.from('stream');
  const endMarker = Buffer.from('endstream');
  let at = 0;
  while (at < buffer.length) {
    const start = buffer.indexOf(marker, at);
    if (start < 0) break;
    let body = start + marker.length;
    if (buffer[body] === 0x0d) body += 1;
    if (buffer[body] === 0x0a) body += 1;
    const end = buffer.indexOf(endMarker, body);
    if (end < 0) break;
    const raw = buffer.slice(body, end);
    let text = null;
    try {
      text = zlib.inflateSync(raw).toString('latin1');
    } catch {
      try { text = zlib.inflateRawSync(raw).toString('latin1'); } catch { text = null; }
    }
    if (text) chunks.push(text);
    at = end + endMarker.length;
  }

  // The text-showing operators, in document order.
  const out = [];
  for (const content of chunks) {
    if (!/(Tj|TJ)/.test(content)) continue;
    let line = '';
    let lastY = null;
    let lastX = null;
    const re = /(-?[\d.]+)\s+(-?[\d.]+)\s+(?:Td|TD|Tm)|\[((?:[^\][\\]|\\.)*)\]\s*TJ|(\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>)\s*(?:Tj|'|")/g;
    let m;
    while ((m = re.exec(content)) !== null) {
      if (m[1] != null) {
        // A positioning operator: a new line when the vertical position moves.
        const y = Number(m[2]);
        if (lastY != null && Math.abs(y - lastY) > 0.5) {
          if (line.trim()) out.push(line.trim());
          line = '';
        }
        lastY = y;
        lastX = Number(m[1]);
      } else if (m[3] != null) {
        for (const piece of m[3].matchAll(/\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>/g)) {
          line += decodePiece(piece[0]);
        }
      } else if (m[4] != null) {
        line += decodePiece(m[4]);
        if (m[0].endsWith("'")) {
          if (line.trim()) out.push(line.trim());
          line = '';
        }
      }
    }
    if (line.trim()) out.push(line.trim());
  }

  return out;
}

function decodePiece(piece) {
  if (piece.startsWith('<')) {
    const hex = piece.slice(1, -1).replace(/\s+/g, '');
    let s = '';
    for (let i = 0; i + 3 < hex.length + 1; i += 4) {
      const code = parseInt(hex.slice(i, i + 4), 16);
      if (Number.isFinite(code)) s += String.fromCharCode(code);
    }
    return s;
  }
  const body = piece.slice(1, -1);
  let s = '';
  for (let i = 0; i < body.length; i += 1) {
    const c = body[i];
    if (c !== '\\') { s += c; continue; }
    const next = body[i + 1];
    const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\' };
    if (escapes[next] != null) { s += escapes[next]; i += 1; continue; }
    if (/[0-7]/.test(next)) {
      const oct = body.slice(i + 1, i + 4).match(/^[0-7]{1,3}/)[0];
      s += String.fromCharCode(parseInt(oct, 8));
      i += oct.length;
      continue;
    }
    s += next;
    i += 1;
  }
  return s;
}

// The command line: read a file and print the text.
if (process.argv[1] && process.argv[1].endsWith('pdf-text.mjs')) {
  const file = process.argv[2];
  const lines = pdfText(fs.readFileSync(file));
  const deduped = [];
  for (const l of lines) {
    if (!l.trim()) continue;
    if (deduped.length && deduped[deduped.length - 1] === l) continue;
    deduped.push(l);
  }
  console.log(deduped.join('\n'));
}
