import fs from 'node:fs';
const p = 'incoming/gate-ey-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
function find(pre) {
  for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) if (q.prompt.startsWith(pre)) return q;
}
let q = find('Which suite of traits');
Object.assign(q, {
  prompt: 'Which suite of traits is most characteristic of a K-selected species?',
  options: ['Few large offspring with extensive parental care', 'Many small offspring with little care', 'Rapid maturity and short life', 'Population near zero'],
  correct: 0,
  difficulty: 2,
  explanation: 'K-selected species produce few large offspring with extensive care.',
  optionReasons: ['Correct: Few large offspring, extensive care.', 'Incorrect: That is r-selected.', 'Incorrect: That is r-selected.', 'Incorrect: Not near zero.'],
});
q = find('Choose the grammatically correct sentence.');
Object.assign(q, {
  prompt: 'Choose the correct verb: Neither the researcher nor the assistants ___ available.',
  options: ['is', 'are', 'was', 'has'],
  correct: 1,
  difficulty: 2,
  explanation: "With 'neither...nor', the verb agrees with the nearer 'assistants' (plural), so 'are'.",
  optionReasons: ["Incorrect: 'Is' is singular.", "Correct: 'Are' agrees with 'assistants'.", "Incorrect: 'Was' is singular.", "Incorrect: 'Has' is wrong."],
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 2');