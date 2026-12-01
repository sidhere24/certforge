const { DatabaseSync } = require('node:sqlite');
const dbPath = process.argv[2] || 'data/lms.db';
const d = new DatabaseSync(dbPath);
const rows = d.prepare(
  `SELECT l.id, l.title, l.source_key, m.title AS module
   FROM lessons l
   JOIN modules m ON m.id = l.module_id
   JOIN courses c ON c.id = m.course_id
   WHERE c.slug = 'sc-900-security-compliance-identity-fundamentals'
   ORDER BY m.position, l.position`
).all();
d.close();
let missing = 0;
for (const r of rows) {
  const has = r.source_key ? 'KEYED ' : 'MISSING';
  if (!r.source_key) missing++;
  console.log(has.padEnd(8) + ' | ' + r.module.padEnd(35) + ' | ' + r.title);
}
console.log('\nDB: ' + dbPath + ' | Total: ' + rows.length + ', missing source_key: ' + missing);
