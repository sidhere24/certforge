import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');

console.log('--- SC-300 courses in the live DB ---');
const rows = db.prepare(`SELECT c.id, c.slug, c.published,
    COUNT(DISTINCT l.id) AS lessons, ROUND(AVG(LENGTH(l.content))) AS avg_content,
    ROUND(MIN(LENGTH(l.content))) AS min_content
  FROM courses c
  LEFT JOIN modules m ON m.course_id = c.id
  LEFT JOIN lessons l ON l.module_id = m.id
  WHERE c.exam_id = 'SC-300'
  GROUP BY c.id`).all();
for (const r of rows) console.log(JSON.stringify(r));

console.log('\n--- the lesson the user was looking at ---');
for (const r of db.prepare(`SELECT l.id, l.title, ROUND(LENGTH(l.content)) AS len, c.slug, c.published
  FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
  WHERE l.title LIKE '%Entra ID tenant%' OR l.title LIKE '%core objects%'`).all()) {
  console.log(JSON.stringify(r));
}

console.log('\n--- all published courses, content health ---');
const health = db.prepare(`SELECT c.slug, c.exam_id, ROUND(AVG(LENGTH(l.content))) AS avg_content,
    ROUND(MIN(LENGTH(l.content))) AS min_content, COUNT(l.id) AS lessons
  FROM courses c JOIN modules m ON m.course_id = c.id JOIN lessons l ON l.module_id = m.id
  WHERE c.published = 1 GROUP BY c.id ORDER BY avg_content ASC`).all();
const thin = health.filter((h) => h.avg_content < 1200);
console.log(`published courses: ${health.length} | with average lesson content under 1200c: ${thin.length}`);
for (const h of thin.slice(0, 15)) console.log(`  ${String(h.avg_content).padStart(5)}c  ${h.slug} (${h.lessons} lessons)`);
