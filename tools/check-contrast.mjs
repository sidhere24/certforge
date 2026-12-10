// Contrast guard for the theme tokens in public/styles.css.
//
// Why this exists: theme colours are hand-edited hex/rgba values, and a later
// override block can silently shadow an earlier definition (equal specificity,
// source order wins). That already produced one AA failure (linear-carbon muted
// text at 2.96:1) that no theme-definition check would have caught. This script
// resolves the cascade the way the browser does — declarations in file order,
// :root rules applying to every theme at their position — then asserts the
// pairs the UI actually relies on meet WCAG AA:
//   text (muted/dim) on surfaces        >= 4.5:1   (WCAG 1.4.3)
//   accent used as text on surfaces     >= 4.5:1   (1.4.3)
//   interactive borders on surfaces     >= 3.0:1   (1.4.11)
//   on-accent label on accent fills     >= 4.5:1   (1.4.3)
// Zero dependencies, like everything else here: `npm.cmd run check:contrast`.
// Usage: node tools/check-contrast.mjs [path-to-styles.css]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const cssPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'public', 'styles.css');
const css = fs.readFileSync(cssPath, 'utf8');

// --- cascade resolution -------------------------------------------------------
// Collect every block made only of custom-property declarations (theme blocks,
// the shared :root scale, and the later per-theme override block) in file
// order. A `:root` selector contributes to every theme at its own position,
// which is how the real cascade resolves equal-specificity ties.
const BLOCK = /([^{}]+)\{((?:\s*(?:--[\w-]+|color-scheme)\s*:\s*[^;]+;\s*)+)\}/g;
const DECL = /(--[\w-]+)\s*:\s*([^;]+);/g;
const themes = new Map(); // name -> Map(prop -> value)
const ensure = (name) => {
  if (!themes.has(name)) themes.set(name, new Map());
  return themes.get(name);
};
let m;
while ((m = BLOCK.exec(css)) !== null) {
  const selector = m[1];
  if (selector.includes('@')) continue;
  const named = [...selector.matchAll(/\[data-theme="([^"]+)"\]/g)].map((x) => x[1]);
  const isRoot = /(^|[\s,]):root(?![\w-])/.test(selector);
  const targets = isRoot ? [...new Set(['studio-light', 'studio-dark', 'firefox-dark', 'firefox-light', 'firefox-alpenglow', 'ms-learn-slate', 'linear-carbon', 'nordic-paper', 'pro', 'campus', 'arcade', 'balance', 'zen'])] : named;
  if (!targets.length) continue;
  const decls = [...m[2].matchAll(DECL)].map((d) => [d[1], d[2].trim()]);
  if (!decls.length) continue;
  for (const t of targets) {
    const map = ensure(t);
    for (const [k, v] of decls) map.set(k, v);
  }
}

// --- colour maths -------------------------------------------------------------
function parseColor(raw) {
  const c = String(raw).trim();
  if (c.startsWith('#')) {
    const h = c.slice(1);
    if (h.length === 3) return [...h].map((x) => parseInt(x + x, 16)).concat(1);
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
  }
  const fn = c.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const p = fn[1].split(',').map((x) => parseFloat(x));
    return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
  }
  return null;
}
const lum = ([r, g, b]) => [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); })
  .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
function contrast(fgRaw, bgRaw) {
  const fg = parseColor(fgRaw); const bg = parseColor(bgRaw);
  if (!fg || !bg) return null;
  const solid = fg[3] < 1 ? fg.map((v, i) => (i < 3 ? v + (bg[i] - v) * (1 - fg[3]) : 1)) : fg;
  const l1 = lum(solid); const l2 = lum(bg);
  const [hi, lo] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

// --- assertions ---------------------------------------------------------------
const CHECKS = [
  ['--text-muted on --bg-elev', '--text-muted', '--bg-elev', 4.5],
  ['--text-muted on --bg', '--text-muted', '--bg', 4.5],
  ['--text-dim on --bg-elev', '--text-dim', '--bg-elev', 4.5],
  ['--accent (text) on --bg-elev', '--accent', '--bg-elev', 4.5],
  ['--on-accent on --accent', '--on-accent', '--accent', 4.5],
  ['--border-strong on --bg-elev', '--border-strong', '--bg-elev', 3.0],
];
const failures = [];
const mins = CHECKS.map(() => Infinity);
for (const [name, map] of themes) {
  for (let i = 0; i < CHECKS.length; i++) {
    const [label, fg, bg, min] = CHECKS[i];
    const r = contrast(map.get(fg) ?? '', map.get(bg) ?? '');
    if (r === null) { failures.push(`${name}: could not parse ${fg} / ${bg}`); continue; }
    if (r < mins[i]) mins[i] = r;
    if (r < min) failures.push(`${name}: ${label} = ${r.toFixed(2)}:1 (needs ${min}:1)`);
  }
}
console.log(`Contrast guard — ${themes.size} themes from ${path.basename(cssPath)}`);
for (let i = 0; i < CHECKS.length; i++) {
  console.log(`  ${CHECKS[i][0].padEnd(34)} worst ${mins[i] === Infinity ? 'n/a' : mins[i].toFixed(2) + ':1'} (min ${CHECKS[i][3]}:1)`);
}
if (failures.length) {
  console.error(`\nFAIL (${failures.length}):`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log('\nOK — all theme token pairs meet WCAG AA.');
