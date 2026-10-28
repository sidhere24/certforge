// One-time repair: `exams.scenario_share` was written in two different units.
//
// WHAT WAS WRONG
//   The column is REAL and holds "how much of the exam is scenario-based".
//   Nothing in the code reads it, so the error never surfaced on a page - but
//   the column held three populations at once:
//
//     43 rows as a percentage  (40, 45, 55 …)  <- what TAKING_RESEARCH_BRIEF.md
//                                                 specifies and what every
//                                                 contract written on
//                                                 2026-10-28 uses
//      9 rows as a fraction    (0.69 … 0.98, 1) <- what EXAM_CONTRACTS.md's
//                                                 example shows
//      3 rows as zero          (0)              <- which reads as "no
//                                                 scenario questions at all",
//                                                 contradicting the blueprint
//
//   A `1` is uninterpretable on its own: one per cent, or all of it? A `0`
//   is worse, because it asserts a fact no examining body published.
//
// THE RULE THIS REPAIR FOLLOWS
//   The blueprint of record, seed/raw/EXAM_CONTRACTS.json, wins. Where the
//   contract publishes a finite scenarioShare, the column is set to it
//   (percent, as the brief specifies). Where it publishes nothing, the column
//   is set to NULL, because "the body publishes no figure" is the honest
//   answer and a zero is a claim.
//
//   This is deliberately NOT folded into tools/apply-exam-logistics.mjs.
//   That tool fills gaps and never overwrites, which is right for facts a
//   vendor publishes and a person may have corrected. This column was never
//   a fact anyone corrected; it was a unit error, so it is repaired once,
//   explicitly, and then it is coherent.
//
// Usage:
//   node tools/repair-scenario-share.mjs           # dry run
//   node tools/repair-scenario-share.mjs --apply   # write
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const contracts = JSON.parse(fs.readFileSync(path.join('seed', 'raw', 'EXAM_CONTRACTS.json'), 'utf8'));
const DB_PATH = path.join('data', 'lms.db');

// Read what is there now. A separate handle is opened for the write below,
// because a closed DatabaseSync cannot be reused and reusing an open one
// across the dry-run/print boundary is how a dry run accidentally writes.
const reader = new DatabaseSync(DB_PATH);
const rows = reader.prepare('SELECT id, scenario_share FROM exams WHERE scenario_share IS NOT NULL').all();
reader.close();

const changes = [];
for (const r of rows) {
  const want = contracts[r.id]?.style?.scenarioShare;
  const target = Number.isFinite(want) ? want : null;
  if (target === r.scenario_share) continue;
  const unit = r.scenario_share < 1 ? 'fraction' : r.scenario_share === 0 ? 'zero' : 'percent';
  changes.push({ id: r.id, from: r.scenario_share, to: target, unit });
}

const byUnit = {};
for (const c of changes) byUnit[c.unit] = (byUnit[c.unit] || 0) + 1;
console.log(`rows carrying a scenario_share: ${rows.length}`);
console.log(`rows to correct:                ${changes.length} (${Object.entries(byUnit).map(([k, v]) => `${k}: ${v}`).join(', ') || 'none'})`);
for (const c of changes) console.log(`  ${c.id.padEnd(18)} ${String(c.from).padEnd(6)} -> ${c.to === null ? 'NULL (not published)' : c.to}   [was written as a ${c.unit}]`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write.');
  process.exit(0);
}

const db = new DatabaseSync(DB_PATH);
const set = db.prepare('UPDATE exams SET scenario_share = ? WHERE id = ?');
db.exec('BEGIN');
try {
  for (const c of changes) set.run(c.to, c.id);
  db.exec('COMMIT');
} catch (err) {
  db.exec('ROLLBACK');
  throw err;
} finally {
  db.close();
}
console.log(`\n${changes.length} row(s) corrected to the blueprint's units.`);
