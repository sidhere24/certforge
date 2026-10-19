import fs from 'node:fs';
import path from 'node:path';
const dir = 'seed/courses';
let total = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.'))) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const seen = new Map();
  let dup = 0;
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    const k = String(q.prompt || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (!k) continue;
    if (seen.has(k)) dup += 1; else seen.set(k, 1);
  }
  if (dup) { console.log(`  ${f}: ${dup} duplicate prompt(s) inside the file`); total += dup; }
}
console.log(total === 0 ? 'no within-file duplicate prompts anywhere' : `${total} within-file duplicate prompts`);
