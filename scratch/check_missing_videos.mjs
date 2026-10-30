import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const missingByCourse = db.prepare(`
  SELECT c.slug, c.title, count(l.id) as missing_count
  FROM lessons l
  JOIN modules m ON m.id = l.module_id
  JOIN courses c ON c.id = m.course_id
  WHERE l.video_url IS NULL OR trim(l.video_url) = ''
  GROUP BY c.slug
  ORDER BY missing_count DESC
`).all();

console.log('Courses with missing videos count:', missingByCourse.length);
console.log('Courses with missing videos:');
for (const c of missingByCourse) {
  console.log(`  ${c.slug.padEnd(45)}: ${c.missing_count} missing (${c.title})`);
}
