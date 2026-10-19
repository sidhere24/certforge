import fs from 'node:fs';

const j = JSON.parse(fs.readFileSync('seed/courses/sc-300.json', 'utf8'));
const want = process.argv[2] || '1.2';
for (const m of j.modules || []) {
  for (const l of m.lessons || []) {
    if (l.title.startsWith(want)) {
      console.log(`=== ${l.title} (${String(l.content).length}c) ===`);
      const i = l.content.search(/##\s+key terms/i);
      console.log(i >= 0 ? l.content.slice(i) : '(no key terms section)');
    }
  }
}
