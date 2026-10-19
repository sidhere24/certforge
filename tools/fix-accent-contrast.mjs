// Colour-science fix: two accents were too light for white text (WCAG AA needs
// 4.5:1 for normal text, they were at 3.65:1 and 3.96:1), and the selected
// chip's count was drawn at reduced opacity on top of that.
import fs from 'node:fs';

const cssPath = 'public/styles.css';
let css = fs.readFileSync(cssPath, 'utf8');
const before = css;

css = css.replace(
  '[data-accent="cobalt"]  { --accent: #0a84ff; --accent-strong: #0060df; --on-accent: #ffffff; }',
  '[data-accent="cobalt"]  { --accent: #0060df; --accent-strong: #0057b8; --on-accent: #ffffff; }');
css = css.replace(
  '[data-accent="violet"]  { --accent: #a855f7; --accent-strong: #8b5cf6; --on-accent: #ffffff; }',
  '[data-accent="violet"]  { --accent: #9333ea; --accent-strong: #7c3aed; --on-accent: #ffffff; }');
css = css.replace(
  '.catalog-tools .chip.is-active .chip-n { color: color-mix(in srgb, var(--on-accent) 85%, transparent); }',
  '.catalog-tools .chip.is-active .chip-n { color: var(--on-accent); opacity: .85; }');

if (css === before) console.log('WARN: no CSS replacement applied (check the strings)');
fs.writeFileSync(cssPath, css);

const presetsPath = 'seed/raw/ACCENT_PRESETS.json';
const presets = JSON.parse(fs.readFileSync(presetsPath, 'utf8'));
for (const p of presets) {
  if (p.id === 'cobalt') p.color = '#0060df';
  if (p.id === 'violet') p.color = '#9333ea';
}
fs.writeFileSync(presetsPath, JSON.stringify(presets, null, 2) + '\n');
console.log('accents darkened (cobalt #0a84ff -> #0060df, violet #a855f7 -> #9333ea); chip count opacity fixed');
