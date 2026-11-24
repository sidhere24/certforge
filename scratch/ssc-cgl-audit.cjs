const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("C:\\CertForge\\data\\lms.db", { readOnly: true });
const counts = db.prepare(`
  SELECT c.id AS course_id, c.slug, c.title, c.exam_id, c.published, c.position,
         COUNT(l.id) AS lessons, COUNT(m.id) AS modules
  FROM courses c
  LEFT JOIN modules m ON m.course_id = c.id
  LEFT JOIN lessons l ON l.module_id = m.id
  GROUP BY c.id ORDER BY lessons ASC, c.position
`).all();
console.log("All courses sorted by lesson count (first 30):");
for (const r of counts.slice(0, 30)) console.log(`  lessons=${r.lessons} modules=${r.modules} published=${r.published} slug=${r.slug} title=${r.title}`);
const zeroLesson = counts.filter((c) => c.lessons === 0);
console.log(`\nCourses with ZERO lessons: ${zeroLesson.length}`);
for (const r of zeroLesson) console.log(`  slug=${r.slug} title=${r.title}`);
const oneLesson = counts.filter((c) => c.lessons === 1);
console.log(`\nCourses with exactly 1 lesson: ${oneLesson.length}`);
for (const r of oneLesson) console.log(`  slug=${r.slug} title=${r.title} lessons=${r.lessons}`);
const examsNoCourse = db.prepare(`
  SELECT e.short_code, e.name, e.vendor, e.status AS exam_status
  FROM exams e LEFT JOIN courses c ON c.exam_id = e.id
  WHERE c.id IS NULL ORDER BY e.short_code
`).all();
console.log("\nExams with no course:", JSON.stringify(examsNoCourse, null, 1));
// SSC CGL specifically
const sscCourses = db.prepare("SELECT * FROM courses WHERE exam_id = 'SSC-CGL-T1'").all();
console.log("\nCourses with exam_id='SSC-CGL-T1':", JSON.stringify(sscCourses, null, 1));
for (const c of sscCourses) {
  console.log("modules:");
  const mods = db.prepare("SELECT id, title, position FROM modules WHERE course_id = ? ORDER BY position").all(c.id);
  console.log(JSON.stringify(mods, null, 1));
  for (const m of mods) {
    const lessons = db.prepare("SELECT id, title, source_key FROM lessons WHERE module_id = ? ORDER BY position").all(m.id);
    console.log(`module ${m.id} (${m.title}) lessons=${lessons.length}:`, JSON.stringify(lessons, null, 1));
  }
}
