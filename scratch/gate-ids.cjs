const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const slugs = ["gate-me", "gate-ce", "gate-ee", "gate-ec", "gate-in", "gate-ma", "gate-cy", "gate-ge", "gate-ph", "gate-pi", "gate-ae", "gate-ag", "gate-ar", "gate-bm", "gate-bt", "gate-ch", "gate-da", "gate-es", "gate-ey", "gate-gg", "gate-mn", "gate-mt", "gate-nm", "gate-pe", "gate-st", "gate-tf"];
const ph = slugs.map(() => "?").join(", ");
const rows = db.prepare(`SELECT c.slug, c.exam_id,
  (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lessons,
  (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.slug IN (${ph}) ORDER BY slug`).all(...slugs);
for (const r of rows) console.log(`${r.slug} | ${r.exam_id} | lessons=${r.lessons} questions=${r.questions}`);
