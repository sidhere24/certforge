import fs from 'node:fs';

const bank = JSON.parse(fs.readFileSync('seed/courses/gate-ga.json', 'utf8'));
const mod = bank.modules[0];
const lesson = mod.lessons[1];
console.log(lesson.title);
console.log('Q4:', lesson.questions[3]);
console.log('Q5:', lesson.questions[4]);
