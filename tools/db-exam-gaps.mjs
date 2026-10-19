import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync('data/lms.db');
const exams = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const catIds = new Set(catalog.map((e) => e.id));

// Which catalog exams have no row in the exams table?
const missing = [...catIds].filter((id) => !exams.has(id));
console.log(`exams table: ${exams.size} rows | catalog: ${catIds.size}`);
console.log(`catalog exams with no row in the exams table (${missing.length}): ${missing.join(' ')}`);

// Which exam ids do the course files use that are not in the catalog?
const unknown = new Set();
for (const f of fs.readdirSync('seed/courses').filter((x) => x.endsWith('.json') && !x.includes('baseline'))) {
  const j = JSON.parse(fs.readFileSync(`seed/courses/${f}`, 'utf8'));
  const id = String(j.exam || '').toUpperCase();
  if (id && !catIds.has(id) && !exams.has(id)) unknown.add(`${id} (${f})`);
}
console.log(`\ncourse files with an exam code that is neither in the catalog nor in the exams table:\n  ${[...unknown].join('\n  ')}`);
db.close();
