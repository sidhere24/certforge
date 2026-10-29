import fs from 'node:fs';
const f = JSON.parse(fs.readFileSync('seed/courses/az-700.json', 'utf8'));
console.log('Total questions in az-700:', f.modules.flatMap(m => m.lessons.flatMap(l => l.questions)).length);
const q0 = f.modules[0].lessons[0].questions[0];
console.log('Q0:', JSON.stringify(q0, null, 2));
