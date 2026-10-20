// The design sheets had two colours left in them: the sidebar's background
// and its border. Those follow the theme now, so a dark colour theme with a
// light design does not end up with a white sidebar.
//
// The shadow stays: it is part of the design's depth, not its palette.
import fs from 'node:fs';
import path from 'node:path';

const DESIGNS = path.join(process.cwd(), 'public', 'designs');
let changed = 0;
for (const f of fs.readdirSync(DESIGNS).filter((x) => x.endsWith('.css'))) {
  const p = path.join(DESIGNS, f);
  let css = fs.readFileSync(p, 'utf8');
  const before = css;
  css = css.replace(
    /(\.sidebar\s*\{[^}]*?background:)\s*[^;]+;/,
    '$1 var(--bg-elev);',
  );
  css = css.replace(
    /(\.sidebar\s*\{[^}]*?border-color:)\s*[^;]+;/,
    '$1 var(--border);',
  );
  if (css !== before) {
    fs.writeFileSync(p, css);
    changed += 1;
    console.log(`  ${f}: the sidebar follows the theme now`);
  }
}
console.log(`\n${changed} design sheet(s) changed`);
