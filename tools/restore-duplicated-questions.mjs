// Restore questions whose options the polish duplicated, using the pre-polish
// snapshot. The pre-polish question is verified to have distinct options
// before it is put back.
import fs from 'node:fs';

const [file, snapshot] = process.argv.slice(2);
const cur = JSON.parse(fs.readFileSync(file, 'utf8'));
const old = JSON.parse(fs.readFileSync(snapshot, 'utf8'));

const flat = (j) => {
  const out = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push(q);
  return out;
};
const hasDup = (q) => {
  const seen = new Set();
  for (const o of q.options || []) {
    const k = String(o).trim().toLowerCase();
    if (seen.has(k)) return true;
    seen.add(k);
  }
  return false;
};

const a = flat(old);
const b = flat(cur);
let restored = 0;
b.forEach((q, i) => {
  if (!hasDup(q)) return;
  const oq = a[i];
  if (!oq || hasDup(oq)) { console.log(`  #${i + 1}: no clean pre-polish version - needs a human look`); return; }
  Object.assign(q, oq);
  restored += 1;
  console.log(`  #${i + 1}: restored the pre-polish question (options: ${(oq.options || []).map((o) => JSON.stringify(String(o).slice(0, 40))).join(' | ')})`);
});
if (restored) fs.writeFileSync(file, `${JSON.stringify(cur, null, 2)}\n`);
console.log(`\n${restored} question(s) restored in ${file}`);
