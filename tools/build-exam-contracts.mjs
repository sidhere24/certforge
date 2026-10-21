// Merge the per-vendor exam contracts into one file, and apply them.
//
// The research agents each write a file for their own vendors
// (seed/raw/EXAM_CONTRACTS.<vendor>.json). This merges them into
// seed/raw/EXAM_CONTRACTS.json and copies the facts onto the exam rows, so
// the mock can be sized from the vendor's own published numbers.
//
// THE MERGED FILE IS THE SOURCE OF TRUTH. A part file that names an exam the
// merged file already carries is stale - the parts are written once, early -
// and the merged file is corrected afterwards, when a vendor's page is read
// again. So a part may add an exam the merged file does not have; it may not
// overwrite one it does. (An earlier version of this tool rebuilt the merged
// file from the parts alone and silently reverted a day's corrections to the
// ISACA, ISC2 and CompTIA blueprints.)
//
// Usage:
//   node tools/build-exam-contracts.mjs           (merge and apply)
//   node tools/build-exam-contracts.mjs --dry-run

import fs from 'node:fs';
import path from 'node:path';

import { all, get, run } from '../src/db.js';

const ROOT = process.cwd();
const RAW = path.join(ROOT, 'seed', 'raw');
const MERGED = path.join(RAW, 'EXAM_CONTRACTS.json');
const DRY = process.argv.includes('--dry-run');

// The merged file, as it stands. Parts are layered on top of it.
const merged = fs.existsSync(MERGED) ? JSON.parse(fs.readFileSync(MERGED, 'utf8')) : {};

// every per-vendor file, including any left over from an earlier run
const parts = fs.readdirSync(RAW)
  .filter((f) => /^EXAM_CONTRACTS\..+\.json$/.test(f))
  .sort();

let added = 0;
let skipped = 0;
for (const f of parts) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(path.join(RAW, f), 'utf8'));
  } catch (err) {
    console.log(`  ! ${f} is not valid JSON: ${err.message}`);
    continue;
  }
  let n = 0;
  let kept = 0;
  for (const [id, contract] of Object.entries(data)) {
    if (!contract || typeof contract !== 'object') continue;
    if (merged[id]) { kept += 1; continue; }
    merged[id] = contract;
    n += 1;
  }
  added += n;
  skipped += kept;
  console.log(`  ${f}: ${n} exam(s) added, ${kept} already in the merged file`);
}

if (!Object.keys(merged).length) {
  console.log('no contract files to merge');
  process.exit(0);
}

if (!DRY) fs.writeFileSync(MERGED, `${JSON.stringify(merged, null, 2)}\n`);
console.log(`\nmerged: ${Object.keys(merged).length} exams -> ${path.relative(ROOT, MERGED)}${DRY ? ' (dry run)' : ''}`);

let applied = 0;
let unmatched = 0;
for (const [id, c] of Object.entries(merged)) {
  const exam = get('SELECT id FROM exams WHERE id = ?', id);
  if (!exam) { unmatched += 1; continue; }
  const l = c.logistics || {};
  const items = Number.isFinite(l.items) ? l.items : null;
  const minutes = Number.isFinite(l.minutes) ? l.minutes : null;
  const types = Array.isArray(l.itemTypes) ? JSON.stringify(l.itemTypes) : '[]';
  const scale = Number.isFinite(l.scale) ? l.scale : null;
  const share = Number.isFinite(c.style?.scenarioShare) ? c.style.scenarioShare : null;
  const url = c.examUrl || null;
  if (!DRY) {
    // A contract that does not record a number must not erase a number the
    // registry already holds. Writing null over a good value is how the CISSP
    // mock ended up 40 items in 60 minutes when the exam is 100 to 150 items
    // in 180: the contract was written later, without the item count, and it
    // overwrote the one the table had. The contract is the blueprint of
    // record, so where it is silent the table keeps what it knows.
    run(
      `UPDATE exams SET
              item_count = COALESCE(?, item_count),
              duration_minutes = COALESCE(?, duration_minutes),
              item_types = CASE WHEN ? = '[]' THEN item_types ELSE ? END,
              passing_scale = COALESCE(?, passing_scale),
              scenario_share = COALESCE(?, scenario_share),
              exam_url = COALESCE(?, exam_url)
        WHERE id = ?`,
      items, minutes, types, types, scale, share, url, id,
    );
  }
  applied += 1;
}
console.log(`applied to ${applied} exam row(s)${unmatched ? `, ${unmatched} id(s) not in the registry` : ''}`);

// what the mock can now be sized from
const sized = all('SELECT id, short_code, item_count, duration_minutes FROM exams WHERE item_count IS NOT NULL');
console.log(`\n${sized.length} exam(s) can size their mock from the vendor's own numbers.`);
for (const e of sized.slice(0, 12)) {
  console.log(`  ${String(e.short_code).padEnd(12)} ${e.item_count} items in ${e.duration_minutes} minutes`);
}
