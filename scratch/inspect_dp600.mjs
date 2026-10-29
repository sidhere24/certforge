import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/dp-600.json', 'utf8'));
console.log(`=== dp-600 ===`);
let qIdx = 0;
const counts = [0, 0, 0, 0];
for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      qIdx++;
      counts[q.correct]++;
      const corrLen = (q.options[q.correct] || '').length;
      const otherLens = q.options.filter((_, idx) => idx !== q.correct).map(o => o.length);
      const maxOther = Math.max(...otherLens);
      if (corrLen > maxOther * 1.25) {
        console.log(`Q${qIdx} [correct=${q.correct}]: corrLen=${corrLen} vs maxOther=${maxOther}`);
      }
    }
  }
}
console.log('Position distribution:', counts);
