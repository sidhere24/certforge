// The weights a learner sees must be the weights the vendor publishes.
//
// A module title that says "25%" when the vendor says "25-30%" is a claim we
// cannot check. A module title that says "18%" when the vendor says "~18%" is
// the same claim with a tilde dropped. And a module title with no weight at
// all hides the blueprint from the person reading it.
//
// This tool takes the weight from the contract - the blueprint of record -
// and puts it in the module title, in the shape the title already uses.
//
// Usage:
//   node tools/sync-module-titles.mjs            (report)
//   node tools/sync-module-titles.mjs --apply

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const CONTRACTS = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const APPLY = process.argv.includes('--apply');

// A weight in a module title. Only a parenthesised weight is treated as the
// weight: "Domain 3: Security Architecture (13%)". A bare number in a title
// ("Windows Server 2019") is not a weight and must never be rewritten.
const WEIGHT = /\(\s*(?:≤|<=)\s*\d+(?:\.\d+)?\s*%\s*\)|\(\s*\d+(?:\.\d+)?\s*(?:[-–—]|to)\s*\d+(?:\.\d+)?\s*%\s*\)|\(\s*\d+(?:\.\d+)?\s*%\s*\)/i;

const clean = (s) => String(s || '')
  .replace(/\s*\(\s*\d+(?:\.\d+)?\s*(?:-|–|—|to)\s*\d+(?:\.\d+)?\s*%\s*\)/gi, ' ')
  .replace(/\s*\(\s*\d+(?:\.\d+)?\s*%\s*\)/gi, ' ')
  .replace(/^\s*domain\s+\d+\s*[:.\-]?\s*/i, '')
  .replace(/^\s*(?:[A-Za-z+]*\s*)?core\s*\d+\s*domain\s*\d+\s*[:.\-]?\s*/i, '')
  .replace(/^\s*\d+\s*[.)]\s*/, '')
  .replace(/&/g, ' and ')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
  .toLowerCase();

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).sort();

let changed = 0;
const report = [];

for (const file of files) {
  const p = path.join(COURSES, file);
  const bank = JSON.parse(fs.readFileSync(p, 'utf8'));
  const contract = contracts[bank.exam];
  if (!contract) continue;

  let touched = 0;
  for (const m of bank.modules || []) {
    const title = String(m.title || '');
    const name = clean(title);
    if (!name) continue;
    const domain = (contract.domains || []).find((d) => {
      const want = clean(d.name);
      return want && (name === want || name.includes(want) || want.includes(name));
    });
    if (!domain || !domain.weight) continue;

    const want = String(domain.weight).trim().replace(/[–—]/g, '-');
    const has = WEIGHT.test(title);
    const got = has ? (title.match(WEIGHT) || [''])[0].replace(/[()\s]/g, '').replace(/[–—]/g, '-').replace(/to/i, '-') : null;
    const same = got && got.replace(/%$/, '') === want.replace(/%$/, '');

    // A title with no weight makes no claim, so it is left alone. A title
    // with the wrong weight makes a claim we cannot check, so it is fixed.
    if (!has) continue;
    if (same) continue;

    // Rewrite the weight in place, keeping the shape of the title.
    let next;
    if (has) {
      next = title.replace(WEIGHT, `(${want})`);
    } else {
      const prefix = title.match(/^\s*domain\s+\d+\s*:\s*/i);
      next = prefix ? `${prefix[0]}${title.slice(prefix[0].length).trim()} (${want})` : `${title.trim()} (${want})`;
    }
    m.title = next;
    touched += 1;
    report.push(`${bank.exam.padEnd(20)} ${got ? got.padEnd(8) : '(none)'.padEnd(8)} -> ${want.padEnd(8)}  ${next.slice(0, 70)}`);
  }

  if (touched) {
    changed += 1;
    if (APPLY) fs.writeFileSync(p, `${JSON.stringify(bank, null, 2)}\n`);
  }
}

for (const r of report) console.log('  ' + r);
console.log(`\n${changed} bank file(s) ${APPLY ? 'updated' : 'would change'} (${report.length} module title(s)).`);
