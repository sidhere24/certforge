import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/ct-linux-plus.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
console.log('Total Q in ct-linux-plus:', qs.length);
console.log('Sample Q:', JSON.stringify(qs[0], null, 2));
