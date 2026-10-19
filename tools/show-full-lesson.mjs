import fs from 'node:fs';

const file = process.argv[2] || 'seed/courses/sc-300.json';
const want = process.argv[3] || '1.3';
const j = JSON.parse(fs.readFileSync(file, 'utf8'));
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (l.title.startsWith(want)) {
      console.log(`=== ${l.title} (${String(l.content).length}c) ===\n`);
      console.log(l.content);
      console.log('\n--- tasks ---');
      for (const t of l.tasks || []) console.log('  * ' + t);
    }
  }
}
