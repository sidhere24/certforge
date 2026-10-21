// Does every built bank still match its blueprint of record?
//
// The contract (seed/raw/EXAM_CONTRACTS.json) is the blueprint of record: the
// vendor's own domains, in the vendor's own words, with the weights the
// vendor publishes. A bank is built against that blueprint. When the two
// drift apart - a contract rewritten, a bank built on an older outline - the
// site serves a bank that claims to follow a blueprint it does not follow.
//
// This check compares the module titles of every built bank with the domains
// of its contract: is every domain in the contract taught by a module, and
// does the module carry the weight the vendor publishes?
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

// A weight in a module title: "(16%)", "16%", "16-20%", "16 to 20%".
const WEIGHT = /\(\s*(?:≤|<=)\s*\d+(?:\.\d+)?\s*%|\(\s*\d+(?:\.\d+)?\s*(?:-|–|—|to)\s*\d+(?:\.\d+)?\s*%|\(\s*\d+(?:\.\d+)?\s*%|\d+(?:\.\d+)?\s*(?:-|–|—|to)\s*\d+(?:\.\d+)?\s*%|\d+(?:\.\d+)?\s*%/i;

// "Domain 3: Security Architecture and Engineering (13%)" -> "security architecture and engineering"
const clean = (s) => {
  let t = String(s || '');
  const wm = t.match(WEIGHT);
  if (wm) t = t.slice(0, wm.index);          // drop the weight and anything after it
  t = t.replace(/^\s*domain\s+\d+(?:\.\d+)?\s*[:.\-]?\s*/i, '');
  t = t.replace(/^\s*(?:[A-Za-z+]*\s*)?core\s*\d+(?:\.\d+)?\s*domain\s*\d+(?:\.\d+)?\s*[:.\-]?\s*/i, '');
  t = t.replace(/^\s*\d+\s*[.)]\s*/, '');     // leading numbering
  t = t.replace(/&/g, ' and ');
  t = t.replace(/[^\p{L}\p{N}]+/gu, ' ');
  // A vendor writes "Information System Auditing Process" and another writes
  // "Information Systems Auditing Process" for the same domain, so the
  // comparison is blind to a trailing plural.
  return t.trim().toLowerCase().split(' ').map((w) => (w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w)).join(' ');
};

// The weight a module title carries, if any.
const weightOf = (s) => {
  const m = String(s || '').match(WEIGHT);
  if (!m) return null;
  return m[0].replace(/[()\s]/g, '').replace(/[–—]/g, '-').replace(/to/i, '-');
};

// Weights are compared as numbers: "25-30%" and "30%" are not the same claim.
// A tilde is the vendor's way of saying "about this much", and it is kept.
const sameWeight = (a, b) => {
  if (!a || !b) return true;
  const num = (w) => w.replace(/~/g, '').replace(/≤/g, '').replace(/<=/g, '').replace('%', '').split('-').map(Number);
  const [x] = num(a); const [y] = num(b);
  if (a.includes('-') && b.includes('-')) return num(a).join('-') === num(b).join('-');
  if (a.includes('-') || b.includes('-')) return false;
  return Math.abs(x - y) < 0.001;
};

const contracts = JSON.parse(fs.readFileSync(CONTRACTS, 'utf8'));
const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).sort();

let checked = 0;
let drifted = 0;
const problems = [];
const notes = [];

for (const file of files) {
  let bank;
  try {
    bank = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8'));
  } catch (err) {
    problems.push({ file, problem: `not valid JSON: ${err.message}` });
    continue;
  }
  const examId = bank.exam;
  const contract = contracts[examId];
  if (!contract) {
    problems.push({ file, examId, problem: 'no contract for this exam' });
    continue;
  }
  checked += 1;

  const modules = bank.modules || [];
  const moduleNames = modules.map((m) => clean(m.title));

  const missing = [];
  const weightDrift = [];
  for (const d of contract.domains || []) {
    const want = clean(d.name);
    if (!want) continue;
    // A module teaches the domain when its name matches, or when the
    // contract's name is contained in it ("asset security" in "asset security
    // and information lifecycle").
    const hit = modules.find((m, i) => moduleNames[i] === want
      || moduleNames[i].includes(want) || want.includes(moduleNames[i]));
    if (!hit) { missing.push(d.name); continue; }
    const got = weightOf(hit.title);
    const wantWeight = d.weight ? String(d.weight).trim().replace(/[–—]/g, '-') : null;
    if (wantWeight && got && !sameWeight(wantWeight, got)) {
      weightDrift.push(`${d.name}: contract ${wantWeight}, module ${got}`);
    } else if (wantWeight && !got) {
      notes.push(`${examId}: ${d.name} carries no weight in the module title (the contract says ${wantWeight}).`);
    }
  }

  const extra = modules
    .map((m, i) => ({ title: m.title, name: moduleNames[i] }))
    .filter(({ name }) => name && !(contract.domains || []).some((d) => {
      const want = clean(d.name);
      return want && (name === want || name.includes(want) || want.includes(name));
    }))
    .map(({ title }) => title);

  if (missing.length || weightDrift.length) {
    drifted += 1;
    problems.push({ file, examId, missing, weightDrift, extra });
  } else if (extra.length) {
    notes.push(`${examId}: ${extra.length} module(s) beyond the contract: ${extra.slice(0, 3).join(' | ')}`);
  }
}

// The site's own claim about the blueprint lives in exam_domains, not in the
// bank file: that is what the exam page prints and what the mock is drawn
// from. If the contract and the live rows disagree, the site is showing a
// weight the blueprint of record does not carry.
let liveDrift = 0;
try {
  const { all } = await import('../src/db.js');
  for (const [examId, contract] of Object.entries(contracts)) {
    const rows = all('SELECT label, weight FROM exam_domains WHERE exam_id = ?', examId);
    if (!rows.length) continue;
    for (const d of contract.domains || []) {
      const want = d.weight ? String(d.weight).trim().replace(/[–—]/g, '-') : null;
      if (!want) continue;
      const row = rows.find((r) => {
        const label = clean(r.label);
        return label === clean(d.name) || label.startsWith(`${clean(d.name)} `);
      });
      if (!row) continue;
      const got = row.weight ? String(row.weight).trim().replace(/[–—]/g, '-') : null;
      if (!got) continue;
      const norm = (w) => w.replace(/~/g, '').replace(/%/g, '');
      if (norm(got) !== norm(want)) {
        liveDrift += 1;
        notes.push(`${examId}: the site shows "${d.name}" at ${got} but the contract says ${want}`);
      }
    }
  }
} catch { /* the database may not be readable from here */ }

for (const p of problems) {
  if (p.problem) {
    console.log(`  ${(p.file || '').padEnd(36)} ${p.problem}`);
    continue;
  }
  console.log(`  ${p.examId}  (${p.file})`);
  for (const m of p.missing) console.log(`      contract domain with no module: ${m}`);
  for (const w of p.weightDrift) console.log(`      weight drift:                   ${w}`);
  if (p.extra?.length) console.log(`      modules beyond the contract:    ${p.extra.join(' | ')}`);
}
if (notes.length) {
  console.log('\n  notes (not failures):');
  for (const n of notes) console.log(`    - ${n}`);
}

console.log(`\n${checked} bank(s) checked against their contracts, ${drifted} with drift.`);
if (STRICT && (drifted || problems.some((p) => p.problem))) {
  console.log('The blueprint and the bank do not agree.');
  process.exit(1);
}
