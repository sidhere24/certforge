// One pass mark, one place.
//
// The contract (seed/raw/EXAM_CONTRACTS.json) is the blueprint of record: it
// carries the number the vendor publishes, and where the vendor publishes
// none it says so. The catalogue (seed/raw/MICROSOFT_EXAM_CATALOG.json) is
// the registry the site reads. When the two disagree the site shows the
// wrong number - and the readiness verdict, which is the thing being sold,
// is measured against it.
//
// So the contract wins, and this tool carries its number across: into the
// registry, into the database, and it prints every number it changed so the
// change is on the record.
//
// Usage:
//   node tools/sync-pass-marks.mjs            (report only)
//   node tools/sync-pass-marks.mjs --apply

import fs from 'node:fs';
import path from 'node:path';

import { all, get, run } from '../src/db.js';

const ROOT = process.cwd();
const CONTRACTS = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const CATALOG = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const APPLY = process.argv.includes('--apply');

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));
const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const byId = new Map(catalog.map((e) => [e.id, e]));

const changes = [];
const conflicts = [];
let touched = 0;

for (const [id, c] of Object.entries(contracts)) {
  const l = c.logistics || {};
  const mark = Number.isFinite(l.passMark) ? l.passMark : null;
  const scale = Number.isFinite(l.scale) ? l.scale : null;
  if (mark === null && scale === null) continue;      // the vendor publishes none

  const entry = byId.get(id);
  if (!entry) continue;                                // not in the registry yet

  const oldMark = entry.passingScore ?? null;
  const oldScale = entry.passingScale ?? null;
  const newMark = mark ?? oldMark;                     // a scale alone does not erase a number
  const newScale = scale;

  if (oldMark === newMark && oldScale === newScale) continue;

  if (oldMark !== null && Number(oldMark) !== Number(newMark)) {
    conflicts.push(`${id}: registry said ${oldMark}${oldScale ? '/' + oldScale : ''}, the contract says ${newMark}${newScale ? '/' + newScale : ''}`);
  }
  changes.push({ id, oldMark, oldScale, newMark, newScale });
  touched += 1;

  if (APPLY) {
    entry.passingScore = newMark;
    entry.passingScale = newScale;
  }
}

if (APPLY) {
  fs.writeFileSync(CATALOG, `${JSON.stringify(catalog, null, 2)}\n`);

  // The database is what the site reads. Carry the number there too, so the
  // page, the verdict and the registry all say the same thing.
  let rows = 0;
  for (const ch of changes) {
    const row = get('SELECT id FROM exams WHERE id = ?', ch.id);
    if (!row) continue;
    run('UPDATE exams SET passing_score = ?, passing_scale = ? WHERE id = ?', ch.newMark, ch.newScale, ch.id);
    rows += 1;
  }
  console.log(`  ${rows} exam row(s) updated in the database`);
}

for (const ch of changes) {
  const was = `${ch.oldMark ?? '—'}${ch.oldScale ? '/' + ch.oldScale : ''}`;
  const now = `${ch.newMark ?? '—'}${ch.newScale ? '/' + ch.newScale : ''}`;
  console.log(`  ${ch.id.padEnd(20)} ${was.padEnd(12)} -> ${now}`);
}
if (conflicts.length) {
  console.log('\n  the registry and the contract disagreed - the contract won:');
  for (const c of conflicts) console.log(`    ${c}`);
}
console.log(`\n${touched} pass mark(s) ${APPLY ? 'changed' : 'would change'}.`);
