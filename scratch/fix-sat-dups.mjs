import fs from 'node:fs';
const p = 'incoming/sat-depth3.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
const map = {
  "Passage: 'The town added bike lanes and cycling rose.' Which conclusion is best supported?": { prompt: "Passage: 'The library extended its hours and visits increased.' Which conclusion is best supported?", options: ['Visits rose after hours were extended', 'Hours caused all visits', 'Visits fell', 'No one visits'], correct: 0, difficulty: 1, explanation: 'Supported claim.', optionReasons: ['Correct: Visits rose.', 'Incorrect: Not all caused.', 'Incorrect: They rose.', 'Incorrect: People visit.'] },
  "Passage: 'The app was popular but drained battery.' The tone is best described as:": { prompt: "Passage: 'The update was fast but removed a key feature.' The tone is best described as:", options: ['Balanced (praise and criticism)', 'Purely negative', 'Purely positive', 'Angry'], correct: 0, difficulty: 1, explanation: 'Balanced tone.', optionReasons: ['Correct: Balanced.', 'Incorrect: Not only negative.', 'Incorrect: Not only positive.', 'Incorrect: Not angry.'] },
  'The average of 4, 6, 8 and 10 is:': { prompt: 'The average of 5, 7, 9 and 11 is:', options: ['8', '7', '9', '10'], correct: 0, difficulty: 1, explanation: '32/4=8.', optionReasons: ['Correct: 8.', 'Incorrect: Not 7.', 'Incorrect: Not 9.', 'Incorrect: Not 10.'] }
};
let changed = 0;
for (const m of j.modules) for (const l of m.lessons) for (const q of l.questions || []) {
  if (map[q.prompt]) { Object.assign(q, map[q.prompt]); changed++; }
}
fs.writeFileSync(p, JSON.stringify(j, null, 2));
console.log('rewritten', changed);