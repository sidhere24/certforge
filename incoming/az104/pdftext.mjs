import fs from 'node:fs';
import zlib from 'node:zlib';

const file = process.argv[2] || 'C:/Users/HP/Downloads/AZ-104_Master_Knowledge_Base_and_300Q_Bank.pdf';
const outFile = process.argv[3] || 'C:/Users/HP/AppData/Local/Temp/opencode/az104.txt';
const raw = fs.readFileSync(file).toString('latin1');

// ---- object index --------------------------------------------------------
const objs = new Map();
{
  const re = /(\d+)\s+(\d+)\s+obj\b/g;
  const marks = [];
  let m;
  while ((m = re.exec(raw))) marks.push({ num: Number(m[1]), at: m.index, bodyAt: re.lastIndex });
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].at : raw.length;
    objs.set(marks[i].num, raw.slice(marks[i].bodyAt, end));
  }
}
const get = (num) => objs.get(num) || '';

function streamOf(body) {
  const si = body.indexOf('stream');
  if (si === -1) return null;
  const dict = body.slice(0, si);
  let start = si + 6;
  if (body[start] === '\r') start++;
  if (body[start] === '\n') start++;
  let end = body.indexOf('endstream', start);
  if (end === -1) end = body.length;
  let data = Buffer.from(body.slice(start, end), 'latin1');
  if (/FlateDecode/.test(dict)) { try { data = zlib.inflateSync(data); } catch { return null; } }
  return { dict, data };
}

// resolve an indirect reference like "12 0 R"
function resolve(token) {
  const mm = /^(\d+)\s+\d+\s+R$/.exec(token.trim());
  return mm ? { num: Number(mm[1]), body: get(Number(mm[1])) } : null;
}

// ---- ToUnicode CMap ------------------------------------------------------
function parseCMap(text) {
  const map = new Map();
  const readHex = (h) => {
    // UTF-16BE hex -> string
    let s = '';
    for (let i = 0; i + 4 <= h.length; i += 4) s += String.fromCharCode(parseInt(h.slice(i, i + 4), 16));
    if (s.length === 0) s = String.fromCharCode(parseInt(h, 16));
    return s;
  };
  for (const block of text.split(/beginbfchar/).slice(1)) {
    const end = block.indexOf('endbfchar');
    const seg = end === -1 ? block : block.slice(0, end);
    for (const mm of seg.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>/g)) map.set(parseInt(mm[1], 16), readHex(mm[2]));
  }
  for (const block of text.split(/beginbfrange/).slice(1)) {
    const end = block.indexOf('endbfrange');
    const seg = end === -1 ? block : block.slice(0, end);
    for (const mm of seg.matchAll(/<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(\[[^\]]*\]|<[0-9A-Fa-f]+>)/g)) {
      const lo = parseInt(mm[1], 16), hi = parseInt(mm[2], 16);
      if (mm[3][0] === '[') {
        const list = [...mm[3].matchAll(/<([0-9A-Fa-f]+)>/g)].map((x) => readHex(x[1]));
        for (let c = lo; c <= hi; c++) map.set(c, list[c - lo] || '');
      } else {
        const base = mm[3].slice(1, -1);
        const baseNum = parseInt(base, 16);
        for (let c = lo; c <= hi; c++) {
          const v = (baseNum + (c - lo)).toString(16).padStart(base.length, '0');
          map.set(c, readHex(v));
        }
      }
    }
  }
  return map;
}

// ---- fonts ---------------------------------------------------------------
// cache font obj num -> { twoByte, map }
const fontCache = new Map();
function fontInfo(num) {
  if (fontCache.has(num)) return fontCache.get(num);
  const body = get(num);
  let info = { twoByte: false, map: null, name: '' };
  const nm = /\/BaseFont\s*\/([^\s/<>\[\]()]+)/.exec(body);
  if (nm) info.name = nm[1];
  if (/\/Subtype\s*\/Type0/.test(body) || /Identity-H/.test(body)) info.twoByte = true;
  const tu = /\/ToUnicode\s+(\d+)\s+\d+\s+R/.exec(body);
  if (tu) {
    const st = streamOf(get(Number(tu[1])));
    if (st) info.map = parseCMap(st.data.toString('latin1'));
  }
  fontCache.set(num, info);
  return info;
}

// ---- page tree -----------------------------------------------------------
const pageNums = [];
for (const [num, body] of objs) {
  if (/\/Type\s*\/Page\b/.test(body) && !/\/Type\s*\/Pages\b/.test(body)) pageNums.push(num);
}
pageNums.sort((a, b) => a - b);
console.log('pages:', pageNums.length);

// inherit resources from parent if missing: build a simple lookup of Pages nodes
const parentRes = new Map();
for (const [num, body] of objs) {
  if (/\/Type\s*\/Pages\b/.test(body)) {
    const kids = /\/Kids\s*\[([^\]]*)\]/.exec(body);
    const res = /\/Resources\s*(\d+)\s+\d+\s+R/.exec(body);
    const resInline = /\/Resources\s*(<<[\s\S]*?>>)\s*\/?/.exec(body);
    if (kids) {
      for (const k of kids[1].matchAll(/(\d+)\s+\d+\s+R/g)) parentRes.set(Number(k[1]), { resRef: res ? Number(res[1]) : null });
    }
  }
}

function getResources(pageNum, body) {
  let mm = /\/Resources\s+(\d+)\s+\d+\s+R/.exec(body);
  if (mm) return get(Number(mm[1]));
  mm = /\/Resources\s*(<<)/.exec(body);
  if (mm) {
    // extract balanced dict naively
    let i = mm.index + mm[0].length - 2, depth = 0, start = i;
    for (; i < body.length; i++) {
      if (body[i] === '<' && body[i + 1] === '<') { depth++; i++; }
      else if (body[i] === '>' && body[i + 1] === '>') { depth--; i++; if (depth === 0) break; }
    }
    return body.slice(start, i + 1);
  }
  return null;
}

// ---- content stream text extraction --------------------------------------
function decodeHex(h, font) {
  let out = '';
  if (font && font.map && font.twoByte) {
    for (let i = 0; i + 4 <= h.length; i += 4) {
      const code = parseInt(h.slice(i, i + 4), 16);
      out += font.map.get(code) ?? '';
    }
  } else if (font && font.map) {
    const bytes = [];
    for (let i = 0; i + 2 <= h.length; i += 2) bytes.push(parseInt(h.slice(i, i + 2), 16));
    for (const b of bytes) out += font.map.get(b) ?? '';
  } else {
    for (let i = 0; i + 2 <= h.length; i += 2) out += String.fromCharCode(parseInt(h.slice(i, i + 2), 16));
  }
  return out;
}

function unescapePdfString(s) {
  return s.replace(/\\([nrtbf()\\]|[0-7]{1,3})/g, (_, g) => {
    if (g === 'n') return '\n'; if (g === 'r') return '\r'; if (g === 't') return '\t';
    if (g === 'b') return '\b'; if (g === 'f') return '\f';
    if (/^[0-7]+$/.test(g)) return String.fromCharCode(parseInt(g, 8));
    return g;
  });
}

const pages = [];
for (const pn of pageNums) {
  const body = get(pn);
  const res = getResources(pn, body);
  // font map name -> objnum
  const fonts = new Map();
  if (res) {
    const fm = /\/Font\s*(<<[\s\S]*?>>|\d+\s+\d+\s+R)/.exec(res);
    if (fm) {
      let fontDict = fm[1];
      if (/^\d/.test(fontDict)) fontDict = get((/^(\d+)/.exec(fontDict) || [])[1]);
      for (const e of fontDict.matchAll(/\/([A-Za-z0-9]+)\s+(\d+)\s+\d+\s+R/g)) fonts.set(e[1], Number(e[2]));
    }
  }
  // content
  let content = '';
  const cm = /\/Contents\s*(\[[^\]]*\]|\d+\s+\d+\s+R)/.exec(body);
  if (cm) {
    const refs = [...cm[1].matchAll(/(\d+)\s+\d+\s+R/g)].map((x) => Number(x[1]));
    for (const r of refs) { const st = streamOf(get(r)); if (st) content += st.data.toString('latin1') + '\n'; }
  }
  if (!content) { pages.push(''); continue; }

  // walk the content
  let font = null; let x = 0, y = 0; let line = [];
  const lines = [];
  const ops = content.split(/\r?\n/).join(' ');
  // tokenise: find Tf, Tm, Td, T*, Tj, TJ
  const tokRe = /\/([A-Za-z0-9]+)\s+[\d.]+\s+Tf|([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\s+Tm|([-\d.]+)\s+([-\d.]+)\s+T[dD]|T\*|\(((?:\\.|[^\\()])*)\)\s*Tj|<([0-9A-Fa-f\s]+)>\s*Tj|\[((?:\\.|[^\]])*)\]\s*TJ/g;
  let t;
  while ((t = tokRe.exec(ops))) {
    if (t[1] !== undefined) { const fnum = fonts.get(t[1]); font = fnum ? fontInfo(fnum) : null; }
    else if (t[2] !== undefined) {
      const nx = Number(t[6]), ny = Number(t[7]);
      if (line.length && Math.abs(ny - y) > 0.5) { lines.push(line.join('')); line = []; }
      x = nx; y = ny;
    } else if (t[8] !== undefined) { x += Number(t[8]); y += Number(t[9]); }
    else if (t[0] === 'T*') { if (line.length) { lines.push(line.join('')); line = []; } }
    else if (t[10] !== undefined) { line.push(unescapePdfString(t[10])); }
    else if (t[11] !== undefined) { line.push(decodeHex(t[11].replace(/\s+/g, ''), font)); }
    else if (t[12] !== undefined) {
      let s = '';
      for (const piece of t[12].matchAll(/<([0-9A-Fa-f\s]+)>|\(((?:\\.|[^\\()])*)\)|(-?\d+\.?\d*)/g)) {
        if (piece[1] !== undefined) s += decodeHex(piece[1].replace(/\s+/g, ''), font);
        else if (piece[2] !== undefined) s += unescapePdfString(piece[2]);
        else if (Number(piece[3]) < -100) s += ' ';
      }
      line.push(s);
    }
  }
  if (line.length) lines.push(line.join(''));
  pages.push(lines.filter((l) => l.trim()).join('\n'));
}

fs.writeFileSync(outFile, pages.map((p, i) => `\n===== PAGE ${i + 1} =====\n${p}`).join('\n'), 'utf8');
console.log('wrote', outFile);
console.log('--- sample page 1 ---');
console.log((pages[0] || '').slice(0, 800));
