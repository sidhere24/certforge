import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`SELECT c.slug, c.exam_id, c.published, e.vendor, e.short_code
  FROM courses c LEFT JOIN exams e ON e.id = c.exam_id
  WHERE e.vendor IS NULL OR e.vendor = 'Other' OR c.published = 0 ORDER BY c.slug`).all();
console.log('courses with no vendor, or not published:');
for (const r of rows) console.log(`  ${r.slug}  exam=${r.exam_id} code=${r.short_code} vendor=${r.vendor} published=${r.published}`);
console.log('total courses:', db.prepare('SELECT COUNT(*) n FROM courses').get().n,
  '| published:', db.prepare('SELECT COUNT(*) n FROM courses WHERE published=1').get().n);
console.log('\nvendor spread (published courses):');
for (const r of db.prepare(`SELECT COALESCE(e.vendor,'(none)') v, COUNT(*) n FROM courses c LEFT JOIN exams e ON e.id=c.exam_id WHERE c.published=1 GROUP BY v ORDER BY n DESC`).all()) {
  console.log(`  ${r.v.padEnd(16)} ${r.n}`);
}
