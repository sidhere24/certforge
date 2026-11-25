const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const rows = db.prepare(`
  SELECT c.exam_id, c.slug,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lessons,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.exam_id IN ('SSC-CGL','ACAMS-CAMS','SSC-CGL-T1')
  GROUP BY c.id
`).all();
console.log(JSON.stringify(rows, null, 1));
const allExams = db.prepare("SELECT DISTINCT exam_id FROM courses WHERE exam_id IS NOT NULL").all().map(r=>r.exam_id);
console.log("distinct exam_ids:", allExams.length);
console.log(allExams.filter(e=>/CGL|CAMS/.test(e)));