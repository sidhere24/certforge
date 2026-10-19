import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';

const db = new DatabaseSync('data/lms.db');
const cat = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const vendorOf = new Map(cat.map((e) => [e.id, e.vendor || 'Other']));
let n = 0;
for (const r of db.prepare('SELECT id FROM exams').all()) {
  const v = vendorOf.get(r.id);
  if (!v) continue;
  const res = db.prepare('UPDATE exams SET vendor = ? WHERE id = ? AND (vendor IS NULL OR vendor <> ?)').run(v, r.id, v);
  n += res.changes || 0;
}
console.log(`exam rows given their vendor: ${n}`);
console.log('rows still without a vendor:', db.prepare("SELECT COUNT(*) n FROM exams WHERE vendor = 'Other'").get().n);
db.close();
