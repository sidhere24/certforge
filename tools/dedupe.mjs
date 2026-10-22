import fs from 'node:fs';
// Drop a question that is asked twice in the same bank.
const file = process.argv[2];
const b = JSON.parse(fs.readFileSync(file, 'utf8'));
const seen = new Map();
let removed = 0;
for (const m of b.modules || []) {
  for (const l of m.lessons || []) {
    const kept = [];
    for (const q of l.questions || []) {
      const key = String(q.prompt || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (seen.has(key)) { removed += 1; continue; }
      seen.set(key, l.source_key);
      kept.push(q);
    }
    l.questions = kept;
  }
}
fs.writeFileSync(file, `${JSON.stringify(b, null, 2)}\n`);
console.log(`  removed ${removed} duplicate question(s) from ${file}`);
