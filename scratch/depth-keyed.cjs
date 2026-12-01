const { DatabaseSync } = require('node:sqlite');
const d = new DatabaseSync('data/lms.db');
const rows = d.prepare(
  `SELECT c.slug, l.title, l.source_key
   FROM lessons l
   JOIN modules m ON m.id = l.module_id
   JOIN courses c ON c.id = m.course_id
   WHERE l.title LIKE '%Depth%' AND l.source_key IS NOT NULL
   ORDER BY c.slug, l.title`
).all();
d.close();
for (const r of rows) console.log('KEYED ', r.slug.padEnd(45), '|', r.title, '|', r.source_key);
