import fs from 'node:fs';
import path from 'node:path';
const p = 'tools/scan-duplicate-options.mjs';
let s = fs.readFileSync(p, 'utf8');
// use the scoped list when --file is given
s = s.replace(
  "for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.')).sort()) {",
  "const LIST = TARGET ? [TARGET] : fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort();\nfor (const f of LIST) {");
s = s.replace(
  "  const j = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8'));",
  "  const j = JSON.parse(fs.readFileSync(TARGET ? path.resolve(f) : path.join(COURSES, f), 'utf8'));");
fs.writeFileSync(p, s);
console.log('scoped listing fixed');
