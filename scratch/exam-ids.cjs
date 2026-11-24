const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const slugs = ["gate-cs", "gate-me", "gate-ce", "gate-ee", "upsc-gs1", "jee-main", "neet-ug", "cat", "lsat", "clat-ug", "act-exam", "ucat"];
const placeholders = slugs.map(() => "?").join(", ");
const rows = db.prepare(
  `SELECT c.slug, c.exam_id, (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS lessons,
          (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS questions
   FROM courses c WHERE c.slug IN (${placeholders})`
).all(...slugs);
for (const r of rows) console.log(`${r.slug}: exam_id=${r.exam_id} lessons=${r.lessons} questions=${r.questions}`);
