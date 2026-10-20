// Make the theme picker work.
//
// The design sheets (public/designs/*.css) were ports of the preview pages
// and carried the whole palette - background, ink, borders, shadows. They
// load AFTER styles.css, so they overrode every [data-theme="..."] rule: the
// theme picker looked like it did nothing, and picking a colour theme left
// the page in the design's own colours.
//
// The split that works:
//   - the DESIGN decides the shape: radius, type stack, spacing, the shape of
//     the components (the parts of the preview that are not colour);
//   - the THEME decides the colour: the palette.
//   - the ACCENT decides the highlight.
//
// So the palette is stripped out of the design sheets, and the theme each
// design belongs to is written on the profile when the design is chosen.
//
// Usage: node tools/fix-design-themes.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DESIGNS = path.join(ROOT, 'public', 'designs');
const DRY = process.argv.includes('--dry-run');

// The palette tokens that belong to the theme, not the design.
const PALETTE = [
  '--bg', '--bg-elev', '--bg-elev-2', '--border', '--border-strong',
  '--text', '--text-dim', '--text-muted', '--accent', '--accent-strong',
  '--on-accent', '--input-bg', '--code-bg', '--progress-track',
  '--ok', '--bad', '--warn', '--shadow', 'color-scheme',
];

let changed = 0;
for (const f of fs.readdirSync(DESIGNS).filter((x) => x.endsWith('.css'))) {
  const p = path.join(DESIGNS, f);
  const css = fs.readFileSync(p, 'utf8');
  let out = css;
  for (const token of PALETTE) {
    if (token === 'color-scheme') {
      out = out.replace(new RegExp(`\\n\\s*color-scheme:\\s*[^;]+;`, 'g'), '');
      continue;
    }
    // Remove the declaration wherever it sits in a rule.
    out = out.replace(new RegExp(`\\n\\s*${token}:\\s*[^;]+;`, 'g'), '');
  }
  if (out !== css) {
    changed += 1;
    if (!DRY) fs.writeFileSync(p, out);
    console.log(`  ${f}: palette removed (${(css.length - out.length)} characters)`);
  }
}
console.log(`\n${changed} design sheet(s) ${DRY ? 'would change' : 'changed'}`);
