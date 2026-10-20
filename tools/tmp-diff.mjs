import fs from 'node:fs';
const j = JSON.parse(fs.readFileSync('seed/courses/az-900.json', 'utf8'));
const rw = JSON.parse(fs.readFileSync('seed/raw/TRUNCATED_REASON_REWRITES.json', 'utf8'));
const from = rw['az-900.json'][0][0];
let found = null;
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) for (const r of q.optionReasons || []) {
  if (String(r).includes('Adding or removing instances')) found = r;
}
console.log('target length:', from.length);
console.log('file   length:', found ? found.length : 'NOT FOUND');
console.log('equal:', found === from);
console.log('file  :', JSON.stringify(found));
console.log('target:', JSON.stringify(from));
for (let i = 0; i < Math.max(from.length, (found || '').length); i++) {
  if (from[i] !== (found || '')[i]) { console.log(`first difference at ${i}: file=${JSON.stringify((found||'')[i])} target=${JSON.stringify(from[i])}`); break; }
}
