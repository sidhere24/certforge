// The weights the site shows come from the exam_domains rows, and those rows
// were written with whatever the module titles happened to carry. Where a bank
// carried no weight, the site showed a weight that came from nowhere.
//
// The contract is the blueprint of record: the vendor's own domains with the
// vendor's own weights. This copies those weights onto the live rows, so the
// "Skills measured" panel on an exam page shows the number the vendor
// publishes.
//
// Usage:
//   node tools/sync-domain-weights.mjs            (report)
//   node tools/sync-domain-weights.mjs --apply
import fs from 'node:fs';
import path from 'node:path';

import { all, get, run } from '../src/db.js';

const ROOT = process.cwd();
const CONTRACTS = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const APPLY = process.argv.includes('--apply');

const clean = (s) => String(s || '')
  .replace(/\s*\(\s*~?\s*\d+(?:\.\d+)?\s*(?:-|–|—|to)\s*\d+(?:\.\d+)?\s*%\s*\)\s*$/, '')
  .replace(/\s*\(\s*~?\s*\d+(?:\.\d+)?\s*%\s*\)\s*$/, '')
  .replace(/^\s*domain\s+\d+(?:\.\d+)?\s*[:.\-]?\s*/i, '')
  .replace(/^\s*(?:[A-Za-z+]*\s*)?core\s*\d+(?:\.\d+)?\s*domain\s*\d+(?:\.\d+)?\s*[:.\-]?\s*/i, '')
  .replace(/^\s*\d+\s*[.)]\s*/, '')
  .replace(/&/g, ' and ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
  .toLowerCase()
  .split(' ').map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' ');

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));

let changed = 0;
let matched = 0;
const unmatched = [];

for (const [examId, contract] of Object.entries(contracts)) {
  const domains = contract.domains || [];
  if (!domains.length) continue;
  const rows = all('SELECT id, label, weight FROM exam_domains WHERE exam_id = ?', examId);
  if (!rows.length) continue;

  for (const d of domains) {
    if (!d.weight) continue;
    const want = String(d.weight).trim().replace(/[–—]/g, '-');
    const row = rows.find((r) => {
      const label = clean(r.label);
      return label === clean(d.name) || label.startsWith(`${clean(d.name)} `);
    });
    if (!row) { unmatched.push(`${examId}: "${d.name}"`); continue; }
    matched += 1;
    const got = row.weight ? String(row.weight).trim().replace(/[–—]/g, '-') : null;
    const norm = (w) => w.replace(/~/g, '').replace(/%/g, '');
    if (got && norm(got) === norm(want)) continue;
    changed += 1;
    console.log(`  ${examId.padEnd(20)} ${String(row.label).slice(0, 44).padEnd(46)} ${(got || '—').padEnd(8)} -> ${want}`);
    if (APPLY) run('UPDATE exam_domains SET weight = ? WHERE id = ?', want, row.id);
  }
}

console.log(`\n${matched} domain(s) matched, ${changed} weight(s) ${APPLY ? 'changed' : 'would change'}.`);
if (unmatched.length) {
  console.log(`  ${unmatched.length} contract domain(s) have no module with that name:`);
  for (const u of unmatched.slice(0, 10)) console.log(`    ${u}`);
}
