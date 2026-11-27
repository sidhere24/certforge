import fs from 'node:fs';
const path = 'incoming/lsat-depth3.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
const lg = j.modules[0].lessons.find((l) => l.title.includes('Logic Games'));
function replaceByPrefix(arr, prefix, obj) {
  const i = arr.findIndex((q) => q.prompt.startsWith(prefix));
  if (i >= 0) arr[i] = obj; else console.log('NOT FOUND', prefix);
}
replaceByPrefix(lg.questions, 'Five runners finish', {
  prompt: 'Five runners finish. If X finishes before Y and Y before Z, which must be true?',
  options: ['X finishes before Z', 'Z finishes first', 'Y finishes last', 'X finishes last'],
  correct: 0,
  difficulty: 2,
  explanation: 'X < Y < Z, so X finishes before Z by transitivity.',
  optionReasons: [
    'Correct: X before Z follows.',
    'Incorrect: Z is after X and Y.',
    'Incorrect: Y is before Z, so not last.',
    'Incorrect: X is first of the three.'
  ]
});
replaceByPrefix(lg.questions, 'Four items are grouped', {
  prompt: 'Four items are grouped into two pairs. If A is with B, which must be true?',
  options: ['C is paired with D', 'A is with C', 'B is with D', 'A is alone'],
  correct: 0,
  difficulty: 2,
  explanation: 'If A-B is one pair, the remaining two form the other pair, C-D.',
  optionReasons: [
    'Correct: The remaining pair is C-D.',
    'Incorrect: A is with B.',
    'Incorrect: B is with A.',
    'Incorrect: No one is alone.'
  ]
});
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 2 logic games');