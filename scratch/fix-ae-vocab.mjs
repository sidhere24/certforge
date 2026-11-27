import fs from 'node:fs';
const p = 'incoming/gate-ae-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const ga = j.modules[0].lessons.find((l) => l.title.includes('General Aptitude'));
const q = ga.questions.find((x) => x.prompt.includes("'auspicious'"));
Object.assign(q, {
  prompt: "Choose the word closest in meaning to 'obsolete'.",
  options: ['outdated', 'modern', 'rare', 'weak'],
  correct: 0,
  difficulty: 1,
  explanation: 'Obsolete means outdated.',
  optionReasons: ['Correct: Outdated.', 'Incorrect: Modern is the opposite.', 'Incorrect: Rare is unrelated.', 'Incorrect: Weak is unrelated.'],
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed auspicious');