import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
const rows = db.prepare(`
  SELECT e.id, e.short_code, e.vendor, e.status, e.successor, e.passing_score, e.workload_hours,
         c.slug, c.published,
         (SELECT COUNT(*) FROM questions q JOIN lessons l ON l.id=q.lesson_id
            WHERE l.module_id IN (SELECT id FROM modules WHERE course_id=c.id)) AS n
  FROM exams e LEFT JOIN courses c ON c.exam_id=e.id
  ORDER BY e.vendor, e.short_code`).all();
for (const r of rows) {
  console.log([r.short_code.padEnd(12), String(r.vendor).padEnd(13), r.status.padEnd(9),
    (r.successor || '-').padEnd(10), r.slug || '(no course)', String(r.published).padEnd(5),
    String(r.n ?? '-').padStart(4), r.passing_score ?? '-', r.workload_hours ?? '-'].join(' '));
}
console.log('--- totals ---');
console.log('courses', db.prepare('SELECT COUNT(*) c FROM courses').get().c,
  'exams', db.prepare('SELECT COUNT(*) c FROM exams').get().c,
  'published', db.prepare('SELECT COUNT(*) c FROM courses WHERE published=1').get().c);
