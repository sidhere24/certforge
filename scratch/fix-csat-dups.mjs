import fs from 'node:fs';
const path = 'incoming/upsc-csat-depth3.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
const rc = j.modules[0].lessons.find((l) => l.title.includes('Reading'));
const logic = j.modules[0].lessons.find((l) => l.title.includes('Logical'));

function replaceByPrefix(arr, prefix, obj) {
  const i = arr.findIndex((q) => q.prompt.startsWith(prefix));
  if (i >= 0) arr[i] = obj; else console.log('NOT FOUND', prefix);
}

replaceByPrefix(rc.questions, 'Passage: Urban trees', {
  prompt: 'Passage: Public libraries lend e-books and run digital-literacy classes, extending access beyond physical visits. Which best expresses the main idea?',
  options: [
    'Libraries are closing',
    'Libraries broaden access through digital services',
    'E-books are expensive',
    'Physical visits are the only access'
  ],
  correct: 1,
  difficulty: 2,
  explanation: 'The passage shows libraries extending access via e-books and classes.',
  optionReasons: [
    'Incorrect: Libraries are not closing.',
    'Correct: It shows broadened access through digital services.',
    'Incorrect: Cost is not discussed.',
    'Incorrect: Access goes beyond physical visits.'
  ]
});

replaceByPrefix(rc.questions, 'Passage: A river that once carried silt', {
  prompt: 'Passage: A city replaced a congested junction with a roundabout, after which collisions at the site fell. What can be inferred?',
  options: [
    'The city is larger',
    'The roundabout contributed to fewer collisions',
    'Roundabouts cause collisions',
    'Collisions never change'
  ],
  correct: 1,
  difficulty: 2,
  explanation: 'The fall in collisions after the roundabout suggests it contributed to the reduction.',
  optionReasons: [
    'Incorrect: Size is not discussed.',
    'Correct: The roundabout is linked to fewer collisions.',
    'Incorrect: Collisions fell, not rose.',
    'Incorrect: They changed.'
  ]
});

replaceByPrefix(logic.questions, 'Find the next term: 3, 6, 12, 24', {
  prompt: 'Find the next term: 4, 8, 16, 32, ...',
  options: ['48', '60', '64', '48'],
  correct: 2,
  difficulty: 1,
  explanation: 'Each term doubles, so the next is 32 x 2 = 64.',
  optionReasons: [
    'Incorrect: 48 does not double.',
    'Incorrect: 60 does not double.',
    'Correct: 32 times 2 equals 64.',
    'Incorrect: 48 is not double.'
  ]
});

fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('replaced 3');