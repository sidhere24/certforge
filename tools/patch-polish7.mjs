// 1) Write-time repair: after the polisher writes a file, any question with two
//    identical options is restored from the baseline, then the file is checked
//    again. The per-question guard should prevent this, but a repair that
//    cannot fail is worth more than a guard we cannot fully explain.
import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

const anchor = "  if (dupes.length) {";
if (!s.includes('restored the duplicated-option questions')) {
  const block = `  if (dupes.length) {
    // Repair rather than just report: a question with two identical options is
    // broken, so it goes back to the baseline wording.
    const fixed = repairDuplicates(def, baseline);
    if (fixed) {
      console.log(\\\`   repaired \\\${fixed} question(s) with duplicated options from the baseline\\\`);
      fs.writeFileSync(FILE, \\\`\\\${JSON.stringify(def, null, 2)}\\\\n\\\`, 'utf8');
    }`;
  s = s.replace(anchor, block);

  const helper = `
// Restore questions whose options are duplicated, from the baseline copy.
function repairDuplicates(def, baseline) {
  if (!baseline) return 0;
  const flat = (j) => {
    const out = [];
    for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push(q);
    return out;
  };
  const now = flat(def);
  const then = flat(baseline);
  let fixed = 0;
  now.forEach((q, i) => {
    const seen = new Set();
    let dup = false;
    for (const o of q.options || []) {
      const key = String(o).trim().toLowerCase();
      if (seen.has(key)) { dup = true; break; }
      seen.add(key);
    }
    if (!dup) return;
    const o = then[i];
    if (!o || !Array.isArray(o.options)) return;
    const oseen = new Set();
    for (const opt of o.options) {
      const key = String(opt).trim().toLowerCase();
      if (oseen.has(key)) return; // the baseline is broken too - leave it alone
      oseen.add(key);
    }
    Object.assign(q, o);
    fixed += 1;
  });
  return fixed;
}

`;
  s = s.replace('function metrics(questions) {', helper + 'function metrics(questions) {');
  fs.writeFileSync(p, s);
  console.log('polish-exam.mjs: write-time duplicate repair added');
} else {
  console.log('write-time repair already present');
}
