import fs from 'node:fs';
const p = 'incoming/cat-depth3.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
function find(pre) { for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) if (q.prompt.startsWith(pre)) return q; }
let q = find("Choose the word most nearly opposite in meaning to 'frugal'");
Object.assign(q, { prompt: "Choose the word closest in meaning to 'thrifty'.", options: ['wasteful', 'economical', 'rich', 'slow'], correct: 1, difficulty: 1, explanation: 'Thrifty means economical.', optionReasons: ['Incorrect: Wasteful is the opposite.', 'Correct: Economical.', 'Incorrect: Rich is unrelated.', 'Incorrect: Slow is unrelated.'] });
q = find("Choose the word most nearly opposite in meaning to 'ephemeral'");
Object.assign(q, { prompt: "Choose the word closest in meaning to 'transient'.", options: ['lasting', 'temporary', 'huge', 'rare'], correct: 1, difficulty: 1, explanation: 'Transient means temporary.', optionReasons: ['Incorrect: Lasting is the opposite.', 'Correct: Temporary.', 'Incorrect: Huge is unrelated.', 'Incorrect: Rare is unrelated.'] });
q = find("Choose the word most nearly opposite in meaning to 'obdurate'");
Object.assign(q, { prompt: "Choose the word closest in meaning to 'intransigent'.", options: ['flexible', 'uncompromising', 'weak', 'quick'], correct: 1, difficulty: 2, explanation: 'Intransigent means uncompromising.', optionReasons: ['Incorrect: Flexible is the opposite.', 'Correct: Uncompromising.', 'Incorrect: Weak is unrelated.', 'Incorrect: Quick is unrelated.'] });
q = find('Which sentence is grammatically correct?');
Object.assign(q, { prompt: 'Choose the sentence with correct subject-verb agreement.', options: ['The list of items are complete.', 'The list of items is complete.', 'The list of items were complete.', 'The list of items have complete.'], correct: 1, difficulty: 2, explanation: "'List' is singular and takes 'is'.", optionReasons: ["Incorrect: 'Are' is plural.", "Correct: 'Is' agrees.", "Incorrect: 'Were' is plural.", "Incorrect: 'Have complete' is wrong."] });
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('replaced 4');