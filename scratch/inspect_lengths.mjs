import { part3Courses } from './courses_data_part3.mjs';

for (const [slug, def] of Object.entries(part3Courses)) {
  console.log(`\n=== ${slug} ===`);
  for (const m of def.modules) {
    for (const l of m.lessons) {
      for (let i = 0; i < l.questions.length; i++) {
        const q = l.questions[i];
        const lens = q.options.map(o => o.length);
        const correctLen = lens[q.correct];
        const maxDistractor = Math.max(...lens.filter((_, idx) => idx !== q.correct));
        const ratio = (correctLen / maxDistractor).toFixed(2);
        console.log(`Q${i+1}: correctLen=${correctLen}, maxDistractor=${maxDistractor}, ratio=${ratio} ${ratio >= 1.25 ? '[LONGEST]' : ''}`);
      }
    }
  }
}
