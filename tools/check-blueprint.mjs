// Does every built bank still match its blueprint of record?
//
// The contract (seed/raw/EXAM_CONTRACTS.json) is the blueprint of record: the
// vendor's own domains, in the vendor's own words, with the weights the
// vendor publishes. A bank is built against that blueprint. When the two
// drift apart - a contract rewritten, a bank built on an older outline - the
// site serves a bank that claims to follow a blueprint it does not follow.
//
// This check compares the module titles of every built bank with the domains
// of its contract and reports the difference.
//
// Usage:
//   node tools/check-blueprint.mjs           (report)
//   node tools/check-blueprint.mjs --strict  (non-zero exit when there is drift)

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const CONTRACTS = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
const STRICT = process.argv.includes('--strict');

// "Domain 3: Security Architecture and Engineering (13%)" -> "security architecture and engineering"
const normalise = (s) => String(s || '')
  .replace(/^\s*domain\s+\d+\s*[:.\-]\s*/i, '')
  .replace(/\s*\(\s*\d+\s*%\s*\)\s*$/, '')
  .replace(/\s*\(\s*\d+\s*-\s*\d+\s*%\s*\)\s*$/, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
  .toLowerCase();

// The weight a module title carries, if any.
const titleWeight = (s) => {
  const m = String(s || '').match(/(\d+(?:\.\d+)?)\s*%/);
  return m ? `${m[1]}%` : null;
};

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).sort();

let checked = 0;
let drifted = 0;
const report = [];

for (const file of files) {
  let bank;
  try {
    bank = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8'));
  } catch (err) {
    report.push({ file, problem: `not valid JSON: ${err.message}` });
    continue;
  }
  const examId = bank.exam;
  const contract = contracts[examId];
  if (!contract) {
    report.push({ file, examId, problem: 'no contract for this exam' });
    continue;
  }
  checked += 1;

  const modules = bank.modules || [];
  const moduleNames = modules.map((m) => normalise(m.title));
  const domainNames = (contract.domains || []).map((d) => normalise(d.name));

  const missing = domainNames.filter((d) => d && !moduleNames.includes(d));
  const extra = moduleNames.filter((m) => m && !domainNames.includes(m));

  // Weights: the module title and the contract should carry the same number.
  const weightDrift = [];
  for (const d of contract.domains || []) {
    const want = d.weight ? String(d.weight).trim() : null;
    if (!want) continue;
    const hit = modules.find((m) => normalise(m.title) === normalise(d.name));
    if (!hit) continue;
    const got = titleWeight(hit.title);
    if (got && got !== want) weightDrift.push(`${d.name}: contract ${want}, module ${got}`);
  }

  if (missing.length || extra.length || weightDrift.length) {
    drifted += 1;
    report.push({ file, examId, missing, extra, weightDrift });
  }
}

for (const r of report) {
  if (r.problem) {
    console.log(`  ${(r.file || '').padEnd(34)} ${r.problem}`);
    continue;
  }
  console.log(`  ${r.examId}  (${r.file})`);
  for (const m of r.missing) console.log(`      contract domain with no module: ${m}`);
  for (const e of r.extra) console.log(`      module not in the contract:     ${e}`);
  for (const w of r.weightDrift) console.log(`      weight drift:                   ${w}`);
}

console.log(`\n${checked} bank(s) checked against their contracts, ${drifted} with drift.`);
if (STRICT && drifted) {
  console.log('The blueprint and the bank do not agree.');
  process.exit(1);
}
