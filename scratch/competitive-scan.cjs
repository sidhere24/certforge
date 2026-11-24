const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT c.slug, c.title, c.exam_id, (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS lessons,
         (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id WHERE m.course_id = c.id) AS questions
  FROM courses c
  WHERE c.title LIKE '%GATE%' OR c.slug LIKE 'gate-%'
     OR c.title LIKE '%UPSC%' OR c.slug LIKE 'upsc-%'
     OR c.title LIKE '%JEE%' OR c.slug LIKE '%jee%'
     OR c.title LIKE '%NEET%' OR c.slug LIKE '%neet%'
     OR c.title LIKE '%CAT%' OR c.title LIKE '%LSAT%' OR c.title LIKE '%CLAT%'
     OR c.title LIKE '%CUET%' OR c.title LIKE '%ACT%' OR c.title LIKE '%BPhil%'
  ORDER BY lessons ASC
`).all();
console.log("competitive courses:", rows.length);
for (const r of rows) console.log(`  ${r.slug}: lessons=${r.lessons} questions=${r.questions} :: ${r.title.slice(0, 70)}`);
