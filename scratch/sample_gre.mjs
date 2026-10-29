import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/gre.json', 'utf8'));
const qs = c.modules.flatMap(m => m.lessons.flatMap(l => l.questions));
console.log('Total Q:', qs.length);
console.log('Sample GRE prompt:', qs[0].prompt);
console.log('Sample GRE reasons:', qs[0].optionReasons);
