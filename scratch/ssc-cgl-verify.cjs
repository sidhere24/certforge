const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const course = db.prepare("SELECT id, slug, title, exam_id FROM courses WHERE slug = 'ssc-cgl'").all();
console.log("courses:", JSON.stringify(course));
for (const c of course) {
  const mods = db.prepare("SELECT id, title FROM modules WHERE course_id = ? ORDER BY position").all(c.id);
  console.log("\nmodules:");
  for (const m of mods) {
    const lessons = db.prepare("SELECT l.id, l.title, l.est_minutes, (SELECT COUNT(*) FROM questions q WHERE q.lesson_id = l.id) AS q_count FROM lessons l WHERE l.module_id = ? ORDER BY l.position").all(m.id);
    console.log(`  module ${m.id} "${m.title}"`);
    for (const l of lessons) console.log(`    lesson ${l.id}: "${l.title}" est=${l.est_minutes}min q=${l.q_count}`);
  }
  const tot = db.prepare("SELECT (SELECT COUNT(*) FROM lessons l WHERE l.module_id IN (SELECT id FROM modules WHERE course_id = ?)) AS lessons, (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id WHERE l.module_id IN (SELECT id FROM modules WHERE course_id = ?)) AS questions").get(c.id, c.id);
  console.log("\n  totals:", JSON.stringify(tot));
}
