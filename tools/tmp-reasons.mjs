import { all } from '../src/db.js';
const rows = all(`SELECT q.prompt, q.option_reasons, q.explanation FROM questions q
  JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id
  WHERE m.course_id = (SELECT id FROM courses WHERE slug='ccna') LIMIT 2`);
for (const r of rows) {
  console.log('---', r.prompt.slice(0, 70));
  const reasons = JSON.parse(r.option_reasons || '[]');
  for (const x of reasons) console.log('   ', String(x).slice(0, 110));
}
console.log('\n--- how the view renders a reason ---');
const v = all(`SELECT option_reasons FROM questions WHERE option_reasons <> '[]' LIMIT 1`);
console.log(JSON.parse(v[0].option_reasons)[0]);
