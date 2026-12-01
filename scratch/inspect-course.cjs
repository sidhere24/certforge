const { DatabaseSync } = require('node:sqlite');
const dbPath = process.argv[2] || 'data/lms.db';
const d = new DatabaseSync(dbPath);
const course = d.prepare("SELECT id, slug, title, published FROM courses WHERE slug = 'sc-900-security-compliance-identity-fundamentals'").get();
console.log('SC-900 course:', JSON.stringify(course));
if (course) {
  const lessons = d.prepare("SELECT l.id, l.title FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? ORDER BY m.position, l.position").all(course.id);
  console.log('lessons:', lessons.length);
  let withQ = 0;
  for (const l of lessons) {
    const q = d.prepare("SELECT COUNT(*) n FROM questions WHERE lesson_id=?").get(l.id).n;
    if (q > 0) withQ++;
  }
  console.log('lessons with questions:', withQ);
  const publishedLessons = d.prepare("SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.published=1").get(course.id).n;
  console.log('published lessons:', publishedLessons);
  const inter = d.prepare("SELECT COUNT(*) n FROM lessons l JOIN modules m ON m.id=l.module_id WHERE m.course_id=? AND l.interview IS NOT NULL AND l.interview <> '[]'").get(course.id).n;
  console.log('lessons with interview:', inter);
}
d.close();
