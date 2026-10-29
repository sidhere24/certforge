import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
for (const cid of [406, 407]) {
  const mods = db.prepare("SELECT id, title FROM modules WHERE course_id = ?").all(cid);
  console.log(`Course ${cid} modules:`, mods);
  for (const m of mods) {
    const lessons = db.prepare("SELECT id, title FROM lessons WHERE module_id = ?").all(m.id);
    console.log(`  Module ${m.id} lessons (${lessons.length}):`, lessons.map(l => ({ id: l.id, title: l.title })));
  }
}
