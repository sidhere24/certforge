import fs from 'node:fs';
const p = 'incoming/ap-chemistry-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const all = [];
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions) all.push(q);
const q1 = all.find((q) => q.prompt.startsWith('For 4 NH3'));
Object.assign(q1, {
  correct: 1,
  optionReasons: ['Incorrect: O2 is in excess.', 'Correct: NH3 (needs 2.5 O2, has 3.0).', 'Incorrect: Only NH3 limits.', 'Incorrect: It reacts.'],
});
const q2 = all.find((q) => q.prompt.startsWith('A compound is 27.3% C'));
Object.assign(q2, {
  correct: 2,
  optionReasons: ['Incorrect: CH2O is wrong.', 'Incorrect: C2H4O is wrong.', 'Correct: CHO2.', 'Incorrect: CH3O2 is wrong.'],
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 2 keys');