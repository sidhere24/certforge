import fs from 'node:fs';
const p = 'incoming/gate-st-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
function find(pre) { for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) if (q.prompt.startsWith(pre)) return q; }
let q = find("Choose the word closest in meaning to 'ephemeral'");
Object.assign(q, {
  prompt: "Choose the word closest in meaning to 'obsolete'.",
  options: ['outdated', 'modern', 'rare', 'weak'],
  correct: 0, difficulty: 1,
  explanation: 'Obsolete means outdated.',
  optionReasons: ['Correct: Outdated.', 'Incorrect: Modern is the opposite.', 'Incorrect: Rare is unrelated.', 'Incorrect: Weak is unrelated.'],
});
q = find('Choose the correct preposition: She is proficient');
Object.assign(q, {
  prompt: 'Choose the correct preposition: He is adept ___ mathematics.',
  options: ['at', 'in', 'on', 'for'],
  correct: 0, difficulty: 1,
  explanation: "'Adept at' is the idiom.",
  optionReasons: ['Correct: At.', 'Incorrect: Not in.', 'Incorrect: Not on.', 'Incorrect: Not for.'],
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 2');