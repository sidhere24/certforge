import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/raps-rac-drugs.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
console.log('Total Q:', qs.length);
const shortExpl = qs.filter(q => (q.explanation || '').length < 180);
console.log('Short expl (<180c):', shortExpl.length);
shortExpl.slice(0, 3).forEach((q, i) => console.log(`${i+1}. [${q.explanation.length}c] "${q.explanation}"`));
