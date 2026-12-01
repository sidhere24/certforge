const { DatabaseSync } = require('node:sqlite');
const dbPath = process.argv[2] || 'data/lms.db';
const d = new DatabaseSync(dbPath);
// check schema
try {
  const cols = d.prepare("PRAGMA table_info(lessons)").all();
  console.log('lessons columns:', cols.map(c=>c.name).join(', '));
  const hasSourceKey = cols.some(c=>c.name==='source_key');
  console.log('has source_key column:', hasSourceKey);
} catch(e){ console.log('schema err', e.message); }
const rows = d.prepare(
  `SELECT l.id, l.title, l.source_key
   FROM lessons l JOIN modules m ON m.id=l.module_id
   JOIN courses c ON c.id=m.course_id
   WHERE c.slug='sc-900-security-compliance-identity-fundamentals' AND l.title LIKE '%(Depth 2)%'
   ORDER BY l.id`
).all();
d.close();
console.log('depth lessons in DB:');
for (const r of rows) console.log('  ', (r.source_key?'KEYED ':'MISSING')+' | '+r.source_key+' | '+r.title);
