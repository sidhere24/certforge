const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const agg = db.prepare(`
  SELECT COUNT(*) n, SUM(lessons) total, MIN(lessons) min, MAX(lessons) max
  FROM (SELECT c.id, COUNT(l.id) lessons FROM courses c LEFT JOIN modules m ON m.course_id=c.id LEFT JOIN lessons l ON l.module_id=m.id GROUP BY c.id)
`).all();
console.log("courses:", JSON.stringify(agg));
const hist = db.prepare(`
  WITH c AS (SELECT c.id, COUNT(l.id) lessons FROM courses c LEFT JOIN modules m ON m.course_id=c.id LEFT JOIN lessons l ON l.module_id=m.id GROUP BY c.id)
  SELECT lessons, COUNT(*) courses FROM c GROUP BY lessons ORDER BY lessons
`).all();
console.log("histogram lessons->courses:", JSON.stringify(hist));
const sscLessons = db.prepare(`
  SELECT l.id, l.title, l.est_minutes, m.title AS module_title
  FROM lessons l JOIN modules m ON m.id = l.module_id WHERE m.course_id = 487 ORDER BY l.position, m.position
`).all();
console.log("SSC CGL (course 487) lessons detail:", JSON.stringify(sscLessons, null, 1));
const totals = db.prepare(`
  SELECT COUNT(*) AS total_lessons FROM lessons;
  SELECT COUNT(*) AS total_questions FROM questions;
  SELECT COUNT(*) AS total_labs FROM lesson_labs;
  SELECT COUNT(*) AS total_case_studies FROM case_studies;
  SELECT COUNT(*) AS total_modules FROM modules;
`).all();
for (const t of totals) console.log("total:", JSON.stringify(t));
