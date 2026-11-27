import fs from 'node:fs';
const p = 'incoming/gate-es-depth2.json';
const j = JSON.parse(fs.readFileSync(p, 'utf8'));
function replaceByPrefix(arr, prefix, obj) {
  const i = arr.findIndex((q) => q.prompt.startsWith(prefix));
  if (i >= 0) arr[i] = obj; else console.log('NOT FOUND', prefix);
}
const sw = j.modules[0].lessons.find((l) => l.title.includes('Solid'));
replaceByPrefix(sw.questions, 'Leachate from a sanitary landfill', {
  prompt: 'Daily cover soil at a sanitary landfill is used to:',
  options: ['Minimise odour, pests, and litter', 'Increase leachate', 'Add nutrients to waste', 'Store gas'],
  correct: 0,
  difficulty: 1,
  explanation: 'Daily cover controls odours, vectors, and litter.',
  optionReasons: [
    'Correct: Minimise odour, pests, litter.',
    'Incorrect: It reduces leachate exposure.',
    'Incorrect: Not nutrients.',
    'Incorrect: Not gas storage.'
  ]
});
replaceByPrefix(sw.questions, 'In the integrated solid waste management hierarchy', {
  prompt: 'Recycling conserves resources by:',
  options: ['Reprocessing materials into new products', 'Burning waste', 'Burying waste', 'Dumping at sea'],
  correct: 0,
  difficulty: 1,
  explanation: 'Recycling reprocesses materials into new products, conserving resources.',
  optionReasons: [
    'Correct: Reprocess into new products.',
    'Incorrect: That is incineration.',
    'Incorrect: That is landfilling.',
    'Incorrect: That is dumping.'
  ]
});
const ga = j.modules[0].lessons.find((l) => l.title.includes('General Aptitude'));
replaceByPrefix(ga.questions, "Choose the word closest in meaning to 'mitigate'", {
  prompt: "Choose the word closest in meaning to 'prudent'.",
  options: ['careless', 'sensible', 'rare', 'weak'],
  correct: 1,
  difficulty: 1,
  explanation: 'Prudent means sensible and careful.',
  optionReasons: [
    'Incorrect: Careless is the opposite.',
    'Correct: Sensible.',
    'Incorrect: Rare is unrelated.',
    'Incorrect: Weak is unrelated.'
  ]
});
fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
console.log('replaced 3');