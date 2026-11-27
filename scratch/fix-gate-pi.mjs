import fs from 'node:fs';
const path = 'incoming/gate-pi-depth2.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
const manu = j.modules[0].lessons.find((l) => l.title.includes('Manufacturing'));
function replaceByPrefix(arr, prefix, obj) {
  const i = arr.findIndex((q) => q.prompt.startsWith(prefix));
  if (i >= 0) arr[i] = obj; else console.log('NOT FOUND', prefix);
}
replaceByPrefix(manu.questions, 'A cube of side 20 mm', {
  prompt: "A cube of side 20 mm solidifies in 16 min. By Chvorinov's rule (t proportional to (V/A)^2), a cube of side 40 mm solidifies in about:",
  options: ['32 min', '64 min', '128 min', '256 min'],
  correct: 1,
  difficulty: 3,
  explanation: 'For a cube, V/A is proportional to the side, so time scales with side squared: (40/20)^2 = 4; 16 x 4 = 64 min.',
  optionReasons: [
    'Incorrect: 32 is too low.',
    'Correct: 16 times 4 equals 64 min.',
    'Incorrect: 128 is too high.',
    'Incorrect: 256 is too high.'
  ]
});
replaceByPrefix(manu.questions, 'In arc welding', {
  prompt: 'In arc welding, voltage 25 V, current 200 A, and heat-input efficiency 0.8. The effective power is:',
  options: ['3,200 W', '4,000 W', '5,000 W', '6,000 W'],
  correct: 1,
  difficulty: 2,
  explanation: 'Effective power = V x I x efficiency = 25 x 200 x 0.8 = 4,000 W.',
  optionReasons: [
    'Incorrect: 3,200 W applies efficiency twice.',
    'Correct: 25 times 200 times 0.8 equals 4,000 W.',
    'Incorrect: 5,000 W ignores efficiency.',
    'Incorrect: 6,000 W is too high.'
  ]
});
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('fixed 2 manufacturing');