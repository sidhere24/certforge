// Replace the last appended block (the pin/rail styles) with the corrected
// version, so the rules match the real class names in the markup.
import fs from 'node:fs';

const p = 'public/styles.css';
let css = fs.readFileSync(p, 'utf8');
const marker = '/* --- the walkthrough pins to the sidebar without moving --------------- */';
const at = css.indexOf(marker);
if (at >= 0) css = css.slice(0, at).replace(/\s+$/, '\n');
fs.writeFileSync(p, css);
console.log('the old block removed');
