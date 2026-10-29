import fs from 'node:fs';

function inspectCourse(file) {
  const c = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(`=== ${file} ===`);
  let qIdx = 0;
  for (const m of c.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        qIdx++;
        const corrLen = (q.options[q.correct] || '').length;
        const otherLens = q.options.filter((_, idx) => idx !== q.correct).map(o => o.length);
        const maxOther = Math.max(...otherLens);
        console.log(`Q${qIdx} [correct=${q.correct}]: corrLen=${corrLen}, maxOther=${maxOther}, options=${JSON.stringify(q.options)}`);
      }
    }
  }
}

inspectCourse('seed/courses/gh-300.json');
inspectCourse('seed/courses/gh-900.json');
