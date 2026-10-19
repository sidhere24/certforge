import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync('data/lms.db');
for (const r of db.prepare("SELECT exam_id, label, weight, position FROM exam_domains ORDER BY exam_id, position").all()) {
  console.log(`  ${String(r.exam_id).padEnd(12)} ${String(r.label).slice(0, 52).padEnd(54)} ${r.weight || '(no weight)'}  pos=${r.position}`);
}
db.close();
