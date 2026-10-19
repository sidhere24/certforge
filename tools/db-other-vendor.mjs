import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
for (const r of db.prepare("SELECT id, name, short_code FROM exams WHERE vendor = 'Other'").all()) {
  console.log(`${r.id} | ${r.short_code} | ${String(r.name).slice(0, 60)}`);
}
db.close();
