// The exams table and the exam registry must agree.
//
// The catalog lists 92 exams; the database had 73 rows, so the exams that
// are built but not yet published had no row, and the flashcards for them
// could not be attached (the column is a foreign key).
//
// This writes a row for every catalog exam that has none, carrying the
// vendor, the level, the workload, the retirement state and the successor.
//
// Usage: node tools/sync-exams-from-catalog.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const status = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exam-status.json'), 'utf8')).exams || {};

const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const have = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
let added = 0;
let pos = db.prepare('SELECT COALESCE(MAX(position), 0) AS p FROM exams').get().p;

for (const e of catalog) {
  if (have.has(e.id)) continue;
  pos += 1;
  const st = status[e.id] || {};
  if (!DRY) {
    db.prepare(
      `INSERT INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor)
       VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    ).run(
      e.id,
      e.shortCode || e.code || e.id,
      e.name || e.code || e.id,
      e.level || null,
      e.workloadHours ?? null,
      e.passingScore ?? null,
      e.description || '',
      e.badgeClass || null,
      pos,
      st.status || 'current',
      st.retiresOn || null,
      st.successor || null,
      e.vendor || 'Other',
    );
  }
  added += 1;
}

const now = db.prepare('SELECT COUNT(*) n FROM exams').get().n;
console.log(`exams table: ${now} rows (catalog has ${catalog.length}) | added: ${added}`);
const noVendor = db.prepare("SELECT COUNT(*) n FROM exams WHERE vendor = 'Other'").get().n;
console.log(`rows with no vendor: ${noVendor}`);
db.close();
