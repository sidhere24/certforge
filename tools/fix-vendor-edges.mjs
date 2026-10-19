import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

// 1. The catalog: an exam whose numeric code we could not confirm should show
//    its own id as the code, with the "confirm this" note kept in the
//    description - never a sentence in the place of a badge.
const catPath = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const cat = JSON.parse(fs.readFileSync(catPath, 'utf8'));
let fixed = 0;
for (const e of cat) {
  if (typeof e.code === 'string' && /^confirm the current/i.test(e.code)) {
    e.description = `${e.description || ''} Exam code to confirm: ${e.code}.`.trim();
    e.code = e.id;
    e.shortCode = e.id;
    fixed += 1;
  }
}
fs.writeFileSync(catPath, JSON.stringify(cat, null, 2) + '\n');
console.log(`catalog: ${fixed} exam code(s) replaced with their id (the note moved to the description)`);

// 2. The publisher must write the vendor when it creates an exam row.
let pub = fs.readFileSync('tools/publish-exam.mjs', 'utf8');
if (!pub.includes('vendor')) {
  pub = pub.replace(
    "  run(\n    `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor)\n     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,\n    entry.id, entry.shortCode || entry.code || entry.id, entry.name || entry.code || entry.id,\n    entry.level || null, entry.workloadHours ?? null, entry.passingScore ?? null,\n    entry.description || '', entry.badgeClass || null, pos, e.status || 'current', e.retiresOn || null, e.successor || null,\n  );",
    "  run(\n    `INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor)\n     VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,\n    entry.id, entry.shortCode || entry.code || entry.id, entry.name || entry.code || entry.id,\n    entry.level || null, entry.workloadHours ?? null, entry.passingScore ?? null,\n    entry.description || '', entry.badgeClass || null, pos, e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',\n  );");
  fs.writeFileSync('tools/publish-exam.mjs', pub);
  console.log('publish-exam.mjs: the vendor is written with the exam row');
} else {
  console.log('publish-exam.mjs: vendor already written');
}

// 3. Backfill the rows that exist already.
const db = new DatabaseSync('data/lms.db');
const vendorById = Object.fromEntries(cat.map((e) => [e.id, e.vendor || 'Other']));
let n = 0;
for (const r of db.prepare('SELECT id FROM exams').all()) {
  const v = vendorById[r.id];
  if (!v) continue;
  db.prepare('UPDATE exams SET vendor = ?, short_code = COALESCE(short_code, id) WHERE id = ?').run(v, r.id);
  n += 1;
}
// the two rows whose code was a sentence
for (const e of cat) {
  if (typeof e.code === 'string' && e.code === e.id) db.prepare('UPDATE exams SET short_code = ? WHERE id = ?').run(e.id, e.id);
}
console.log(`live database: ${n} exam row(s) refreshed`);
db.close();
