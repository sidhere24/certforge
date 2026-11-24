const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const slugs = ["gate-cs", "gate-me", "gate-ce", "gate-ee", "upsc-gs1", "upsc-csat", "jee-main", "neet-ug", "cat", "lsat", "clat-ug"];
const rows = db.prepare(
  `SELECT c.slug, (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS lessons,
          (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS questions
   FROM courses c WHERE c.slug IN (${slugs.map(() => "?").join(", ")}) ORDER BY slug`
).all(...slugs);
for (const r of rows) console.log(`${r.slug}: lessons=${r.lessons} questions=${r.questions}`);
const ssc = db.prepare("SELECT slug, lessons FROM (SELECT c.slug, COUNT(l.id) lessons FROM courses c LEFT JOIN modules m ON m.id=l.module_id LEFT JOIN lessons l ON l.module_id=m.id WHERE c.slug='ssc-cgl' GROUP BY c.slug)").all();
console.log("ssc-cgl:", JSON.stringify(ssc));
