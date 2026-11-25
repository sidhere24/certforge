import { DatabaseSync } from "node:sqlite";
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });

const TARGET = Number(process.argv[2] || 25);
const rows = db.prepare(`
  SELECT c.slug, c.title, c.exam_id,
    (SELECT COUNT(*) FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS lessons,
    (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id JOIN modules m ON m.id=l.module_id WHERE m.course_id=c.id) AS questions
  FROM courses c WHERE c.published = 1
`).all();

const thin = rows.filter(r => r.questions < TARGET)
  .map(r => ({ ...r, need: TARGET - r.questions }))
  .sort((a, b) => a.questions - b.questions || b.need - a.need);

console.log(`target ${TARGET} questions/course`);
console.log(`courses below target: ${thin.length}`);
console.log(`total questions to add: ${thin.reduce((a, r) => a + r.need, 0)}`);
console.log("");
for (const r of thin) console.log(`${String(r.questions).padStart(4)}q  need ${String(r.need).padStart(3)}  ${r.slug}  [${r.exam_id || "-"}]`);