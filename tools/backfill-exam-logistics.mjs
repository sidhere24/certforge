// Fill the two exam facts the site shows but never seeded: the item count and
// the duration.
//
// WHY
//   Every exam row is inserted from seed/raw/MICROSOFT_EXAM_CATALOG.json, but
//   that file never carried itemCount or durationMinutes. Publishers filled
//   them later, exam by exam, so 100+ current exams showed nothing in those
//   fields even where the examining body publishes the number. The prose audit
//   reports each one as a missing field.
//
// WHERE THE NUMBERS COME FROM
//   seed/raw/EXAM_CONTRACTS.json, the blueprint of record. A value is copied
//   only when the contract publishes a finite number for that exam, and only
//   into a field that is currently empty. Nothing is inferred, and an existing
//   value is never overwritten: if the site and the blueprint disagree, the
//   audit reports a fact-mismatch and a person decides.
//
// WHAT IT TOUCHES
//   - seed/raw/MICROSOFT_EXAM_CATALOG.json (source of truth for a rebuild)
//   - seed/build-seed.js (the insert, so a rebuild keeps the values)
//   - the live exams table (nulls only)
//
// Usage:
//   node tools/backfill-exam-logistics.mjs            # dry run
//   node tools/backfill-exam-logistics.mjs --apply    # write seed and database
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const CATALOG_PATH = path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
const contracts = JSON.parse(fs.readFileSync(path.join('seed', 'raw', 'EXAM_CONTRACTS.json'), 'utf8'));

const plan = [];
for (const e of catalog) {
  const c = contracts[e.id];
  if (!c) continue;
  const items = c?.logistics?.items;
  const minutes = c?.logistics?.minutes;
  const fills = {};
  if (Number.isFinite(items) && !e.itemCount) fills.itemCount = items;
  if (Number.isFinite(minutes) && !e.durationMinutes) fills.durationMinutes = minutes;
  if (!Object.keys(fills).length) continue;
  plan.push({ id: e.id, fills, entry: e });
}

console.log(`catalog entries: ${catalog.length}`);
console.log(`entries with a blueprint number to add: ${plan.length}`);
for (const p of plan) console.log(`  ${p.id}: ${JSON.stringify(p.fills)}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write.');
  process.exit(0);
}

for (const p of plan) Object.assign(p.entry, p.fills);
fs.writeFileSync(CATALOG_PATH, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

// The seed insert must carry the fields, or a rebuild loses them again.
const seedPath = path.join('seed', 'build-seed.js');
let seed = fs.readFileSync(seedPath, 'utf8');
const from = `        \`INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
        e.id, e.shortCode || e.code || e.id, e.name || e.code || e.id, e.level || null,
        e.workloadHours ?? null, e.passingScore ?? null, e.description || '', e.badgeClass || null, i,
        e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',`;
const to = `        \`INSERT OR REPLACE INTO exams(id, short_code, name, level, workload_hours, passing_score, description, badge_class, position, status, retires_on, successor, vendor, item_count, duration_minutes)
         VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\`,
        e.id, e.shortCode || e.code || e.id, e.name || e.code || e.id, e.level || null,
        e.workloadHours ?? null, e.passingScore ?? null, e.description || '', e.badgeClass || null, i,
        e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',
        e.itemCount ?? null, e.durationMinutes ?? null,`;
if (!seed.includes(from)) throw new Error('build-seed.js exam insert has changed; update this tool before applying');
seed = seed.replace(from, to);
fs.writeFileSync(seedPath, seed, 'utf8');

const db = new DatabaseSync(path.join('data', 'lms.db'));
const update = db.prepare('UPDATE exams SET item_count = ?, duration_minutes = ? WHERE id = ?');
let filled = 0;
db.exec('BEGIN');
try {
  for (const p of plan) {
    const row = db.prepare('SELECT item_count, duration_minutes FROM exams WHERE id = ?').get(p.id);
    if (!row) continue;
    const items = row.item_count ?? p.fills.itemCount ?? null;
    const minutes = row.duration_minutes ?? p.fills.durationMinutes ?? null;
    if (items === row.item_count && minutes === row.duration_minutes) continue;
    update.run(items, minutes, p.id);
    filled += 1;
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\ncatalog updated; ${filled} live exam row(s) filled.`);
