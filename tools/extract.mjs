// Extract the embedded datasets from the flattened original LMS.
// Strategy: locate each top-level data literal, strip the (newline-less) `//` comments,
// then evaluate it. Every dataset is verified by real parsing before we trust it.
import fs from 'node:fs';
import path from 'node:path';

const root = new URL('..', import.meta.url);
const html = fs.readFileSync(new URL('../lms.html', import.meta.url), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const src = scripts.reduce((a, b) => (b.length > a.length ? b : a), '');

const isRealComment = (s, i) => {
  // `//` immediately followed by a hostname char (no space) is a URL inside code we mis-tracked.
  const after = s.slice(i + 2, i + 3);
  if (i + 2 >= s.length) return false;
  if (after === ' ' || after === '\t' || after === '=' || after === '-') return true;
  return false;
};

function exprEnd(s, start) {
  const depth = { '{': 0, '(': 0, '[': 0 };
  let st = 'code';
  for (let i = start; i < s.length; i++) {
    const c = s[i];
    if (st === 'code') {
      if (c === '"') st = 'dq';
      else if (c === "'") st = 'sq';
      else if (c === '`') st = 'tpl';
      else if (c === '{' || c === '(' || c === '[') depth[c]++;
      else if (c === '}' || c === ')' || c === ']') depth[{ '}': '{', ')': '(', ']': '[' }[c]]--;
      else if (c === ';' && !depth['{'] && !depth['('] && !depth['[']) return i;
    } else if (st === 'dq') { if (c === '\\') i++; else if (c === '"') st = 'code'; }
    else if (st === 'sq') { if (c === '\\') i++; else if (c === "'") st = 'code'; }
    else if (st === 'tpl') { if (c === '\\') i++; else if (c === '`') st = 'code'; }
  }
  return -1;
}

// Remove every real `//` comment from an expression, replacing it with a space.
function stripComments(s) {
  let out = '';
  let st = 'code';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (st === 'code') {
      if (c === '"') { st = 'dq'; out += c; }
      else if (c === "'") { st = 'sq'; out += c; }
      else if (c === '`') { st = 'tpl'; out += c; }
      else if (c === '/' && s[i + 1] === '/' && isRealComment(s, i)) {
        // find end: next real comment start, else first >=2-space run
        let end = s.length;
        for (let k = i + 2; k < s.length - 1; k++) {
          if (s[k] === '/' && s[k + 1] === '/' && isRealComment(s, k)) { end = k; break; }
        }
        for (let k = i + 2; k < end - 1; k++) { if (s[k] === ' ' && s[k + 1] === ' ') { end = k; break; } }
        i = end - 1;
        out += ' ';
      } else out += c;
    } else if (st === 'dq') { out += c; if (c === '\\') { out += s[++i]; } else if (c === '"') st = 'code'; }
    else if (st === 'sq') { out += c; if (c === '\\') { out += s[++i]; } else if (c === "'") st = 'code'; }
    else if (st === 'tpl') { out += c; if (c === '\\') { out += s[++i]; } else if (c === '`') st = 'code'; }
  }
  return out;
}

const WANT = [
  'DAILY_HABITS', 'STUDY_PLAN', 'MICROSOFT_EXAM_CATALOG', 'EXAM_DOMAINS', 'YOUTUBE_VIDEOS',
  'SECTION_ENRICHMENTS', 'THEME_PRESETS', 'ACCENT_PRESETS', 'AVATAR_PRESETS',
  'MODULE_LAB_PLAYBOOKS', 'PEARSON_CASE_STUDIES', 'NON_REVERSIBLE_SERIES', 'EXAM_TRAP_FLASHCARDS',
];

const re = /const\s+([A-Z][A-Z0-9_]{2,})\s*=\s*/g;
const found = {};
let m;
while ((m = re.exec(src))) {
  found[m[1]] = m.index + m[0].length;
}

const outDir = new URL('../seed/raw/', import.meta.url);
fs.mkdirSync(outDir, { recursive: true });

const report = [];
for (const name of WANT) {
  if (found[name] == null) { report.push([name, 'NOT FOUND']); continue; }
  const start = found[name];
  const end = exprEnd(src, start);
  if (end === -1) { report.push([name, 'no end']); continue; }
  const raw = src.slice(start, end);
  const cleaned = stripComments(raw);
  let value, err = null;
  try {
    value = new Function('return (' + cleaned + ');')();
  } catch (e) { err = e.message; }
  if (err) { report.push([name, 'PARSE FAIL: ' + err]); continue; }
  fs.writeFileSync(new URL(name + '.json', outDir), JSON.stringify(value, null, 2));
  const kind = Array.isArray(value) ? `array[${value.length}]` : `object{${Object.keys(value).length}}`;
  report.push([name, `OK ${kind} raw=${raw.length}B json=${JSON.stringify(value).length}B`]);
}

for (const [n, r] of report) console.log(n.padEnd(26), r);
