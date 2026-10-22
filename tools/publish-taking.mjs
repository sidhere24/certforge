// Bring the "how the examination is taken" research all the way in.
//
//   node tools/publish-taking.mjs
//
// It merges the staged research into the contracts, checks every examination
// whose numbers the pages do not carry, and reports what is still missing.
// The flagged ones are listed rather than published: a number the page does
// not support has to be looked at before it goes on a page a candidate reads
// to decide whether they are ready.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const ROOT = 'C:/CertForge';
const contractsFile = `${ROOT}/seed/raw/EXAM_CONTRACTS.json`;

console.log('--- merging the staged research ---');
execFileSync(process.execPath, [`${ROOT}/tools/merge-taking.mjs`, '--apply'], { stdio: 'inherit' });

console.log('\n--- checking the numbers against the pages ---');
let out = '';
try {
  out = execFileSync(process.execPath, [`${ROOT}/tools/verify-taking.mjs`], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
} catch (e) {
  out = String(e.stdout || '') + String(e.stderr || '');
}
console.log(out);

const contracts = JSON.parse(fs.readFileSync(contractsFile, 'utf8'));
const withTaking = Object.entries(contracts).filter(([, c]) => c.taking);
const without = Object.entries(contracts).filter(([, c]) => !c.taking);
console.log(`\n${withTaking.length} examinations have the panel; ${without.length} do not.`);
if (without.length) {
  const byVendor = {};
  for (const [exam, c] of without) {
    const v = c.vendor || '?';
    if (!byVendor[v]) byVendor[v] = [];
    byVendor[v].push(exam);
  }
  for (const [v, exams] of Object.entries(byVendor).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`  ${String(exams.length).padStart(3)}  ${v}: ${exams.join(', ')}`);
  }
}
