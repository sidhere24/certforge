// Bring the exams table back in line with the exam registry.
//
// The registry (seed/raw/MICROSOFT_EXAM_CATALOG.json) is the source of truth
// for an exam's code, name, level, pass mark and study hours. The exams table
// is what the pages read. When they drift apart the learner sees a stale
// code, or a pass mark that belongs to a different exam.
//
// This copies the registry onto every exam row. It never touches a row the
// registry does not know about.
//
// Usage: node tools/sync-exam-registry.mjs [--dry-run]
import fs from 'node:fs';
import { all, get, run } from '../src/db.js';

const DRY = process.argv.includes('--dry-run');
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const byId = new Map(catalog.map((e) => [e.id, e]));

let changed = 0;
for (const row of all('SELECT * FROM exams')) {
  const e = byId.get(row.id);
  if (!e) continue;
  const next = {
    short_code: e.shortCode || e.code || row.short_code,
    name: e.name || row.name,
    level: e.level || null,
    workload_hours: e.workloadHours ?? null,
    passing_score: e.passingScore ?? null,
    description: e.description || '',
    badge_class: e.badgeClass || null,
    vendor: e.vendor || row.vendor,
  };
  const diffs = Object.entries(next).filter(([k, v]) => (row[k] ?? null) !== (v ?? null));
  if (!diffs.length) continue;
  for (const [k, v] of diffs) {
    console.log(`  ${row.id}: ${k} ${JSON.stringify(row[k])} -> ${JSON.stringify(v)}`);
  }
  if (!DRY) {
    run(
      `UPDATE exams SET short_code = ?, name = ?, level = ?, workload_hours = ?, passing_score = ?,
        description = ?, badge_class = ?, vendor = ? WHERE id = ?`,
      next.short_code, next.name, next.level, next.workload_hours, next.passing_score,
      next.description, next.badge_class, next.vendor, row.id,
    );
  }
  changed++;
}
console.log(`exam rows updated: ${changed}${DRY ? ' (dry run)' : ''}`);

const stale = all(`SELECT id, short_code FROM exams WHERE short_code <> upper(short_code)`);
for (const s of stale) console.log(`  note: ${s.id} is displayed as "${s.short_code}"`);
