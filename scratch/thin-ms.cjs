const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT c.slug, c.exam_id, c.title,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS n
  FROM courses c
  WHERE c.exam_id LIKE 'AZ-%' OR c.exam_id LIKE 'MS-%' OR c.exam_id LIKE 'SC-%'
     OR c.exam_id LIKE 'DP-%' OR c.exam_id LIKE 'PL-%' OR c.exam_id LIKE 'AI-%'
     OR c.exam_id LIKE 'MB-%' OR c.exam_id LIKE 'MD-%'
  ORDER BY n ASC LIMIT 16
`).all();
for (const r of rows) console.log(`${String(r.n).padStart(4)}q  ${r.exam_id.padEnd(10)} ${r.slug}`);