// A PDF text reader with no dependencies.
//
// The vendor blueprints are published as PDF - the GATE syllabi, the college
// board's bulletins, the exam bodies' brochures - and a contract cannot be
// written from memory. So the PDFs have to be readable.
//
// This handles the case that matters: a text PDF whose fonts are composite
// (CID) fonts with a ToUnicode map. The earlier, simpler reader took the
// bytes as text and produced nonsense for those; this one parses the objects,
// reads each font's ToUnicode map, tracks which font is in use as it walks
// the content stream, and decodes the character codes through it.
//
//   node tools/pdf-text.mjs <file.pdf>
//   node tools/pdf-text.mjs <file.pdf> --codes

import fs from 'node:fs';
import zlib from 'node:zlib';

// --- the object layer --------------------------------------------------------

function readObjects(buffer) {
  const objects = new Map();
  const text = buffer.toString('latin1');
  const re = /(\d+)\s+(\d+)\s+obj\b/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const number = Number(m[1]);
    // The object body runs to "endobj", but a stream inside it may contain
    // those bytes, so the stream is skipped over when it is found.
    let at = m.index + m[0].length;
    const body = { start: at, end: at };
    const streamAt = text.indexOf('stream', at);
    const endObj = text.indexOf('endobj', at);
    if (streamAt >= 0 && streamAt < endObj) {
      let dataStart = streamAt + 6;
      if (text[dataStart] === '\r') dataStart += 1;
      if (text[dataStart] === '\n') dataStart += 1;
      // The stream's length comes from its dictionary. Searching for
      // "endstream" in compressed data finds it by accident often enough to
      // matter, and then the bytes do not inflate.
      const dict = text.slice(at, streamAt);
      const length = Number(/\/Length\s+(\d+)(?!\s+\d+\s+R)/.exec(dict)?.[1]);
      let dataEnd = Number.isFinite(length) && length > 0
        ? dataStart + length
        : text.indexOf('endstream', dataStart);
      if (dataEnd < 0 || dataEnd > text.length) dataEnd = text.indexOf('endstream', dataStart);
      const raw = buffer.slice(dataStart, dataEnd);
      const stream = { raw, dict: text.slice(at, streamAt) };
      try {
        stream.text = zlib.inflateSync(raw).toString('latin1');
      } catch {
        try { stream.text = zlib.inflateRawSync(raw).toString('latin1'); } catch { stream.text = null; }
      }
      // A stream that is not compressed at all: some writers leave the ToUnicode
      // maps as plain text.
      if (!stream.text && raw.toString('latin1').includes('begincmap')) {
        stream.text = raw.toString('latin1');
      }
      body.stream = stream;
      body.end = text.indexOf('endobj', dataEnd);
    } else {
      body.end = endObj;
    }
    body.text = text.slice(at, body.end < 0 ? text.length : body.end);
    objects.set(number, body);
  }
  return objects;
}

// --- the ToUnicode maps ------------------------------------------------------

// A map: { codes: Map<hexCode, string>, width: bytes }
function parseCMap(text) {
  const codes = new Map();
  let width = null;
  const noteWidth = (hex) => {
    const clean = hex.replace(/\s+/g, '');
    if (!width) width = Math.max(1, Math.floor(clean.length / 2));
  };
  const hexToString = (hex) => {
    let out = '';
    const clean = hex.replace(/\s+/g, '');
    // The destination is UTF-16BE.
    for (let i = 0; i + 3 < clean.length + 1; i += 4) {
      const code = parseInt(clean.slice(i, i + 4), 16);
      if (Number.isFinite(code)) out += String.fromCharCode(code);
    }
    return out;
  };
  for (const block of text.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const pair of block[1].matchAll(/<([0-9A-Fa-f\s]+)>\s*<([0-9A-Fa-f\s]+)>/g)) {
      noteWidth(pair[1]);
      codes.set(pair[1].replace(/\s+/g, '').toLowerCase(), hexToString(pair[2]));
    }
  }
  for (const block of text.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const entry of block[1].matchAll(/<([0-9A-Fa-f\s]+)>\s*<([0-9A-Fa-f\s]+)>\s*(\[[\s\S]*?\]|<[0-9A-Fa-f\s]+>)/g)) {
      const lo = parseInt(entry[1].replace(/\s+/g, ''), 16);
      const hi = parseInt(entry[2].replace(/\s+/g, ''), 16);
      noteWidth(entry[1]);
      const list = entry[3];
      if (list.startsWith('[')) {
        const items = [...list.matchAll(/<([0-9A-Fa-f\s]+)>/g)].map((x) => x[1]);
        items.forEach((dst, i) => {
          const code = (lo + i).toString(16).padStart(entry[1].replace(/\s+/g, '').length, '0');
          codes.set(code.toLowerCase(), hexToString(dst));
        });
      } else {
        const base = hexToString(list.slice(1, -1));
        if (base.length !== 1) continue;
        const start = base.charCodeAt(0);
        for (let i = 0; i <= hi - lo; i += 1) {
          const code = (lo + i).toString(16).padStart(entry[1].replace(/\s+/g, '').length, '0');
          codes.set(code.toLowerCase(), String.fromCharCode(start + i));
        }
      }
    }
  }
  return { codes, width: width || 1 };
}

// --- the page layer ----------------------------------------------------------

// The font resources of the document: name -> the ToUnicode map.
function fontMaps(objects) {
  const byNumber = new Map();
  for (const [number, body] of objects) {
    const text = body.text || '';
    const toUnicode = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(text);
    if (!toUnicode) continue;
    const target = objects.get(Number(toUnicode[1]));
    const stream = target?.stream;
    if (!stream?.text) continue;
    byNumber.set(number, parseCMap(stream.text));
  }

  // The resource dictionaries, which map a font name to a font object. The
  // dictionary is sometimes inline and sometimes an indirect reference.
  const named = new Map();
  const readFontDict = (body) => {
    const text = body.text || '';
    const fontDict = /\/Font\s*<<([\s\S]*?)>>/.exec(text);
    if (!fontDict) return;
    for (const entry of fontDict[1].matchAll(/\/([A-Za-z0-9#]+)\s+(\d+)\s+0\s+R/g)) {
      const map = byNumber.get(Number(entry[2]));
      if (map) named.set(entry[1], map);
    }
  };
  for (const body of objects.values()) {
    readFontDict(body);
    const indirect = /\/Font\s+(\d+)\s+0\s+R/.exec(body.text || '');
    if (indirect) {
      const target = objects.get(Number(indirect[1]));
      if (target) readFontDict(target);
    }
  }
  return named;
}

// --- the content layer --------------------------------------------------------

function decodeString(raw, map) {
  let out = '';
  // The brackets are part of the string in the content stream, not part of
  // the code.
  const hex = raw.toString('latin1').replace(/^<|>$/g, '').replace(/\s+/g, '');
  const width = map.width || 1;
  const step = width * 2;
  for (let i = 0; i + step <= hex.length; i += step) {
    const code = hex.slice(i, i + step).toLowerCase();
    const mapped = map.codes.get(code);
    out += mapped != null ? mapped : '�';
  }
  return out;
}

function decodeLiteral(raw) {
  let s = '';
  const body = raw.slice(1, -1);
  for (let i = 0; i < body.length; i += 1) {
    const c = body[i];
    if (c !== '\\') { s += c; continue; }
    const next = body[i + 1];
    const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '(': '(', ')': ')', '\\': '\\' };
    if (escapes[next] != null) { s += escapes[next]; i += 1; continue; }
    s += next;
    i += 1;
  }
  return s;
}

// The text of a PDF, line by line.
export function pdfText(buffer) {
  const objects = readObjects(buffer);
  const fonts = fontMaps(objects);
  const lines = [];

  for (const body of objects.values()) {
    const stream = body.stream;
    if (!stream?.text || !/(Tj|TJ)/.test(stream.text)) continue;
    const content = stream.text;

    let current = { codes: new Map(), width: 1 };
    let line = '';
    let lastY = null;

    const push = () => {
      const trimmed = line.trim();
      if (trimmed) lines.push(trimmed);
      line = '';
    };

    const re = /\/([A-Za-z0-9#]+)\s+[\d.]+\s+Tf|(-?[\d.]+)\s+(-?[\d.]+)\s+(?:Td|TD)|(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+Tm|\[((?:[^\][\\]|\\.)*)\]\s*TJ|(\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>)\s*(?:Tj|'|")/g;
    let m;
    while ((m = re.exec(content)) !== null) {
      if (m[1] != null) {
        const found = fonts.get(m[1]);
        if (found) current = found;
      } else if (m[2] != null) {
        const y = Number(m[3]);
        if (lastY != null && Math.abs(y - lastY) > 0.4) push();
        lastY = y;
      } else if (m[4] != null) {
        // A text matrix: the last two numbers are the position.
        const y = Number(m[9]);
        if (lastY != null && Math.abs(y - lastY) > 0.4) push();
        lastY = y;
      } else if (m[10] != null) {
        for (const piece of m[10].matchAll(/\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>/g)) {
          line += piece[0].startsWith('<')
            ? decodeString(piece[0], current)
            : decodeLiteral(piece[0]);
        }
      } else if (m[11] != null) {
        line += m[11].startsWith('<')
          ? decodeString(m[11], current)
          : decodeLiteral(m[11]);
        if (m[0].endsWith("'")) push();
      }
    }
    push();
  }

  const out = [];
  for (const l of lines) {
    if (!l.trim()) continue;
    if (out.length && out[out.length - 1] === l.trim()) continue;
    out.push(l.trim());
  }
  return out;
}

// The command line.
if (process.argv[1] && process.argv[1].endsWith('pdf-text.mjs')) {
  const file = process.argv[2];
  console.log(pdfText(fs.readFileSync(file)).join('\n'));
}

// What the reader found, for when it comes out as nonsense.
export function pdfDebug(buffer) {
  const objects = readObjects(buffer);
  const fonts = fontMaps(objects);
  const withToUnicode = [...objects.entries()].filter(([, b]) => /\/ToUnicode/.test(b.text || ''));
  return {
    objects: objects.size,
    withToUnicode: withToUnicode.length,
    fontNames: [...fonts.keys()],
    cmapSizes: [...fonts.values()].map((m) => m.codes.size),
    streams: [...objects.values()].filter((b) => b.stream).length,
    inflated: [...objects.values()].filter((b) => b.stream?.text).length,
    fontObjects: withToUnicode.map(([number, body]) => {
      const ref = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(body.text || '')?.[1];
      const target = ref ? objects.get(Number(ref)) : null;
      return {
        number,
        toUnicode: ref || null,
        targetFound: !!target,
        hasStream: !!target?.stream,
        inflated: !!target?.stream?.text,
        head: (target?.stream?.text || '').slice(0, 60).replace(/\s+/g, ' '),
      };
    }),
    fontDicts: [...objects.entries()].filter(([, b]) => /\/Font/.test(b.text || '')).map(([n, b]) => `${n}: ${b.text.replace(/\s+/g, ' ').slice(0, 120)}`),
  };
}
