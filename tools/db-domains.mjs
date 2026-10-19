import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

console.log('--- exam_domains ---');
for (const r of db.prepare('SELECT * FROM exam_domains LIMIT 8').all()) console.log(' ', JSON.stringify(r));
console.log(`  total: ${db.prepare('SELECT COUNT(*) n FROM exam_domains').get().n}`);

console.log('\n--- courses with enrollments ---');
for (const r of db.prepare(`SELECT c.id, c.slug, c.exam_id, c.published, COUNT(e.id) enrolled
  FROM courses c JOIN enrollments e ON e.course_id = c.id GROUP BY c.id ORDER BY enrolled DESC LIMIT 12`).all()) {
  console.log(`  ${String(r.enrolled).padStart(3)} enrolled | ${r.slug.padEnd(44)} exam ${r.exam_id} published=${r.published}`);
}
console.log(`\n  enrollments total: ${db.prepare('SELECT COUNT(*) n FROM enrollments').get().n}`);
console.log(`  distinct courses enrolled: ${db.prepare('SELECT COUNT(DISTINCT course_id) n FROM enrollments').get().n}`);

console.log('\n--- case studies (the exam-sim ones) ---');
for (const r of db.prepare('SELECT id, exam_id, title FROM case_studies LIMIT 10').all()) console.log(' ', JSON.stringify(r));
console.log(`  total: ${db.prepare('SELECT COUNT(*) n FROM case_studies').get().n}`);
db.close();
