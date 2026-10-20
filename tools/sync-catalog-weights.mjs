// Bring the exam catalogue's domain weights up to date.
//
// The catalogue carries the vendor's domain weights. When a bank is rebuilt
// against a newer blueprint - Cisco moved 350-501 and 350-801 to new
// versions - the weights in the catalogue are the OLD ones, and the
// "Skills measured" panel then shows a number that does not match the
// lesson titles beside it.
//
// A bank whose module titles carry a weight was built from the vendor's live
// exam guide, so the title is the newer fact. This copies those weights into
// the catalogue, in order, and leaves every other catalogue entry alone.
//
// Usage: node tools/sync-catalog-weights.mjs [--dry-run]
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

const DRY = process.argv.includes('--dry-run');
const CATALOG = 'seed/raw/MICROSOFT_EXAM_CATALOG.json';
const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const db = new DatabaseSync('data/lms.db');

// The exams whose vendor publishes no domain weights at all. A weight in a
// module title for one of these is a leftover from an older blueprint, not a
// vendor number, and copying it into the catalogue would publish a number
// nobody published.
const contracts = JSON.parse(fs.readFileSync('seed/raw/EXAM_CONTRACTS.json', 'utf8'));
const noPublishedWeights = new Set(Object.entries(contracts)
  .filter(([, c]) => Array.isArray(c.domains) && c.domains.length && c.domains.every((d) => d.weight == null))
  .map(([id]) => id));

let changed = 0;
for (const entry of catalog) {
  if (noPublishedWeights.has(entry.id)) continue;
  const rows = db.prepare(`SELECT m.title FROM modules m JOIN courses c ON c.id = m.course_id
                             WHERE c.exam_id = ? AND c.published = 1 ORDER BY m.position, m.id`).all(entry.id);
  if (!rows.length) continue;
  const weights = rows.map((r) => {
    const m = /\(?\s*(\d{1,2})\s*(?:[-–—]\s*(\d{1,2}))?\s*%/.exec(String(r.title || ''));
    if (!m) return null;
    return m[2] ? `${m[1]}–${m[2]}%` : `${m[1]}%`;
  });
  // Only when every domain carries one: a partial set cannot be paired.
  if (weights.some((w) => !w)) continue;
  const domains = entry.domains || [];
  if (domains.length !== weights.length) continue;
  let touched = false;
  domains.forEach((d, i) => {
    if (d.weight !== weights[i]) {
      console.log(`  ${entry.id}: "${String(d.name).slice(0, 44)}" ${d.weight} -> ${weights[i]}`);
      d.weight = weights[i];
      touched = true;
    }
  });
  if (touched) changed += 1;
}

if (!DRY && changed) fs.writeFileSync(CATALOG, JSON.stringify(catalog, null, 2) + '\n');
console.log(`catalogue entries updated: ${changed}${DRY ? ' (dry run)' : ''}`);
db.close();
