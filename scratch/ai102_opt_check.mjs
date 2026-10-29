import fs from 'node:fs';
const c = JSON.parse(fs.readFileSync('seed/courses/ai-102.json', 'utf8'));
let qIdx = 0;
for (const m of c.modules || []) {
  for (const l of m.lessons || []) {
    for (const q of l.questions || []) {
      qIdx++;
      const corr = q.options[q.correct];
      const maxOther = Math.max(...q.options.filter((_, i) => i !== q.correct).map(o => o.length));
      if (corr.length > maxOther * 1.25) {
        if (qIdx <= 5) {
          console.log(`Q${qIdx}: correct [${corr.length}c]: "${corr}", distractors:`, q.options.filter((_, i) => i !== q.correct));
        }
      }
    }
  }
}
