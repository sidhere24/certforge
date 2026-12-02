import { getDb, run, all } from './src/db.js';
getDb();
const rows=all(
  `SELECT q.id, q.prompt, q.options FROM questions q
     JOIN lessons l ON l.id=q.lesson_id
     JOIN modules m ON m.id=l.module_id
    WHERE m.course_id=(SELECT id FROM courses WHERE slug='ap-computer-science-a')`);
let removed=0;
for(const r of rows){
  const opts=JSON.parse(r.options);
  if(new Set(opts).size<opts.length){
    console.log('Removing', r.id, r.prompt.slice(0,60));
    run('DELETE FROM questions WHERE id=?', r.id);
    removed++;
  }
}
console.log('Removed', removed, 'questions with duplicate options.');