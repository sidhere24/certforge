const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT c.slug,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lessons,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id AND l.title LIKE 'Previous Year%') AS pyq_lessons,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.slug LIKE 'gate-%' ORDER BY c.slug
`).all();
console.log("slug            lessons pyqlessons questions");
let totalQ = 0, complete = 0;
for (const r of rows) {
  const mark = r.pyq_lessons >= 3 ? "OK " : "-- ";
  if (r.pyq_lessons >= 3) { complete++; totalQ += r.questions; }
  console.log(`${mark}${r.slug.padEnd(14)} ${String(r.lessons).padStart(4)} ${String(r.pyq_lessons).padStart(6)} ${String(r.questions).padStart(8)}`);
}
console.log(`\nGATE courses: ${rows.length} | with 3+ PYQ lessons: ${complete}`);
