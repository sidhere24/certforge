import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/gre.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
console.log('Sample 5 GRE prompts:');
qs.slice(0, 5).forEach((q, i) => console.log(`${i+1}. [${q.prompt.length}c] ${q.prompt}`));
console.log('\nSample reasons:');
qs[0].optionReasons.forEach((r, i) => console.log(`  ${i+1}. [${r.length}c] ${r}`));
