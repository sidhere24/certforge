// Does each bank still match the blueprint the vendor publishes?
//
// The vendors change their blueprints - Cisco moved 350-801 and 350-701 to
// new versions in 2026, and AWS replaces a certification outright now and
// then. A bank built on the old blueprint is still good content, but it is
// preparing the learner for an exam that no longer exists.
//
// This compares the bank's modules with the domains in the contract, and
// reports the exams whose published domains are not covered.
//
// Usage: node tools/audit-blueprints.mjs [--exam=CCNP-SEC]
import fs from 'node:fs';
import path from 'node:path';

const arg = (n, d = null) => {
  const f = `--${n}`;
  const i = process.argv.indexOf(f);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${f}=`));
  return j >= 0 ? process.argv[j].slice(f.length + 1) : d;
};
const ONLY = arg('exam', null);

const ROOT = process.cwd();
const contractFile = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
if (!fs.existsSync(contractFile)) {
  console.log('no contracts file yet - run tools/build-exam-contracts.mjs first');
  process.exit(0);
}
const contracts = JSON.parse(fs.readFileSync(contractFile, 'utf8'));
const dir = path.join(ROOT, 'seed', 'courses');

// Two names are the same domain when one is the other with the punctuation
// and the small words normalised away: "Secure Service Edge" and
// "Domain 4: Secure Service Edge" are one domain, and "Workloads &
// Scheduling" is "Workloads and Scheduling".
function norm(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/^domain\s*\d+[:.]\s*/, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(and|the|of|to|in|for|with|a|an)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

let checked = 0;
let stale = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  if (ONLY && j.exam !== ONLY && j.slug !== ONLY) continue;
  const c = contracts[j.exam];
  if (!c || !Array.isArray(c.domains) || !c.domains.length) continue;
  checked += 1;
  const have = j.modules.map((m) => norm(m.title));
  const missing = c.domains
    .map((d) => String(d.name || ''))
    .filter((w) => {
      const n = norm(w);
      if (!n) return false;
      return !have.some((h) => h === n || h.includes(n) || n.includes(h));
    });
  if (!missing.length) continue;
  stale += 1;
  console.log(`${f}  (${j.exam})`);
  console.log('   the bank has  :', j.modules.map((m) => m.title.slice(0, 44)).join(' | '));
  console.log('   the vendor has:', c.domains.map((d) => String(d.name).slice(0, 44)).join(' | '));
  console.log('   NOT COVERED   :', missing.map((m) => m.slice(0, 70)).join(' | '));
  if (c.notes) console.log('   the vendor says:', String(c.notes).slice(0, 300));
  console.log('');
}
console.log(`${checked} bank(s) checked against a published blueprint; ${stale} do not cover every published domain.`);
