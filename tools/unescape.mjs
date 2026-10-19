import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');
const before = (s.match(/\\`/g) || []).length + (s.match(/\\\$\{/g) || []).length;
s = s.replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
fs.writeFileSync(p, s);
console.log(`unescaped ${before} sequence(s) in ${p}`);
