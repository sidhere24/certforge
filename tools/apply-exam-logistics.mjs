// Re-apply the exam facts a rebuild cannot carry.
//
// WHY
//   `seed/rebuild.mjs` rebuilds `exams` from
//   seed/raw/MICROSOFT_EXAM_CATALOG.json. That file has carried
//   `passingScale` since 2026-10-28 and the seed insert writes it, but three
//   facts exist ONLY in the blueprint of record, seed/raw/EXAM_CONTRACTS.json:
//
//     item_types    the kinds of item the exam uses
//     exam_url      the examining body's own page for the exam
//     scenario_share how much of the paper is scenario-based
//
//   The catalogue has no key for any of them (verified across all 192
//   entries), so a force rebuild reset them to NULL and the pages that show
//   them went quiet. `check-rebuild` compared exam id SETS only, so the loss
//   was invisible to the gate. This step runs after the import inside
//   rebuild.mjs, so a rebuild produces the same exam facts the live site had.
//
// WHAT IT WILL NOT DO
//   It never overwrites a value that is already there. If the live row and
//   the blueprint disagree, the disagreement is reported and a person
//   decides; this tool's job is to fill gaps, not to arbitrate them.
//
// Usage:
//   node tools/apply-exam-logistics.mjs                    # apply to data/lms.db
//   node tools/apply-exam-logistics.mjs --db=data/x.db     # apply to a file
//   node tools/apply-exam-logistics.mjs --dry-run          # report only
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const arg = (name) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : null;
};
const TARGET = path.resolve(arg('db') || process.env.LMS_DB_PATH || path.join('data', 'lms.db'));
const DRY = process.argv.includes('--dry-run');

const contracts = JSON.parse(fs.readFileSync(path.join('seed', 'raw', 'EXAM_CONTRACTS.json'), 'utf8'));
const db = new DatabaseSync(TARGET);

// What each contract says the exam is, mapped onto the column it belongs in.
// A null contract value means the examining body publishes nothing, and
// publishes nothing into the column: NULL is the honest answer, not a zero.
const fieldOf = (c) => ({
  passing_scale: Number.isFinite(c?.logistics?.scale) ? c.logistics.scale : null,
  item_types: Array.isArray(c?.logistics?.itemTypes) && c.logistics.itemTypes.length
    ? JSON.stringify(c.logistics.itemTypes)
    : null,
  exam_url: typeof c?.examUrl === 'string' && c.examUrl.trim() ? c.examUrl.trim() : null,
  scenario_share: Number.isFinite(c?.style?.scenarioShare) ? c.style.scenarioShare : null,
  item_count: Number.isFinite(c?.logistics?.items) ? c.logistics.items : null,
  duration_minutes: Number.isFinite(c?.logistics?.minutes) ? c.logistics.minutes : null,
});

const has = (v) => v !== null && v !== undefined && v !== '' && v !== '[]';

const filled = [];
const disagreed = [];
const rows = db.prepare('SELECT id, passing_scale, item_types, exam_url, scenario_share, item_count, duration_minutes FROM exams').all();
const byId = new Map(rows.map((r) => [r.id, r]));

let contractsApplied = 0;
for (const [id, contract] of Object.entries(contracts)) {
  const row = byId.get(id);
  if (!row) continue; // a contract for an exam the catalogue does not list
  contractsApplied += 1;
  const want = fieldOf(contract);
  for (const [column, value] of Object.entries(want)) {
    if (!has(value)) continue;
    if (has(row[column])) {
      // Both a value and a contract value exist. Equal is fine; different is
      // a fact-mismatch for a person, never a silent overwrite.
      const same = column === 'item_types'
        ? row[column] === value
        : String(row[column]) === String(value);
      if (!same) disagreed.push({ id, column, live: row[column], contract: value });
      continue;
    }
    filled.push({ id, column, value });
    if (!DRY) db.prepare(`UPDATE exams SET ${column} = ? WHERE id = ?`).run(value, id);
  }
}
db.close();

const byColumn = {};
for (const f of filled) byColumn[f.column] = (byColumn[f.column] || 0) + 1;
console.log(`exams in ${path.basename(TARGET)}:      ${rows.length}`);
console.log(`contracts that matched an exam:  ${contractsApplied}`);
console.log(`fields filled:                   ${filled.length}${Object.keys(byColumn).length ? ` (${Object.entries(byColumn).map(([k, v]) => `${k}: ${v}`).join(', ')})` : ''}`);
for (const f of filled.slice(0, 12)) console.log(`  ${f.id}.${f.column} = ${String(f.value).slice(0, 60)}`);
if (filled.length > 12) console.log(`  … and ${filled.length - 12} more`);

if (disagreed.length) {
  console.log(`\n${disagreed.length} fact-mismatch(es) between the live row and the blueprint - NOT changed:`);
  for (const d of disagreed) console.log(`  ${d.id}.${d.column}: live=${String(d.live).slice(0, 40)} blueprint=${String(d.contract).slice(0, 40)}`);
  console.log('  A person decides these. Nothing was overwritten.');
}

if (DRY) console.log('\nDry run. Nothing was written.');
