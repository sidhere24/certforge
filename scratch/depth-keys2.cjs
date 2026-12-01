const { DatabaseSync } = require('node:sqlite');
const d = new DatabaseSync('data/lms.db');
const rows = d.prepare(
  `SELECT c.slug, l.title, l.source_key
   FROM lessons l
   JOIN modules m ON m.id = l.module_id
   JOIN courses c ON c.id = m.course_id
   WHERE l.title LIKE '%Depth%'
   ORDER BY c.slug, l.title`
).all();
d.close();
let total = 0, keyed = 0, missing = 0;
for (const r of rows) {
  total++;
  if (r.source_key) { keyed++; console.log('KEYED ', r.slug.padEnd(40), '|', r.title, '|', r.source_key); }
  else { missing++; console.log('MISSING', r.slug.padEnd(40), '|', r.title); }
}
console.log('\nDepth lessons total:', total, 'keyed:', keyed, 'missing:', missing);
