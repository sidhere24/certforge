import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/ccst-net.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
const shortQs = qs.filter(q => q.prompt.length < 180);
console.log(`Total Q: ${qs.length}, Short Q (<180c): ${shortQs.length}`);
console.log('Sample short prompts:');
shortQs.slice(0, 5).forEach((q, i) => console.log(`${i+1}. [${q.prompt.length}c] ${q.prompt}`));
