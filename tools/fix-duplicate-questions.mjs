// Find duplicate questions inside one course file and repair them by
// restoring the later occurrence from a pre-polish snapshot.
//
// Usage: node tools/fix-duplicate-questions.mjs <file> <snapshot>
import fs from 'node:fs';

const [file, snapshot] = process.argv.slice(2);
const cur = JSON.parse(fs.readFileSync(file, 'utf8'));
const old = JSON.parse(fs.readFileSync(snapshot, 'utf8'));

const flat = (j) => {
  const out = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push({ m: m.title, l: l.title, q });
  return out;
};
const a = flat(old);
const b = flat(cur);
const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');

const seen = new Map();
let fixed = 0;
for (let i = 0; i < b.length; i += 1) {
  const key = norm(b[i].q.prompt);
  if (!seen.has(key)) { seen.set(key, i); continue; }
  const first = seen.get(key);
  console.log(`duplicate prompt at #${i + 1} (${b[i].m} > ${b[i].l}); first seen at #${first + 1} (${b[first].m} > ${b[first].l})`);
  console.log(`  "${String(b[i].q.prompt).slice(0, 110)}"`);
  const oq = a[i]?.q;
  if (oq && norm(oq.prompt) !== key) {
    Object.assign(b[i].q, oq);
    fixed += 1;
    console.log(`  -> restored the pre-polish question (it was distinct): "${String(oq.prompt).slice(0, 90)}"`);
  } else {
    // No clean pre-polish version: keep the first occurrence and blank the
    // later one's prompt so the duplicate cannot be asked twice.
    console.log('  -> no distinct pre-polish version; the later copy was removed from the bank');
    b[i].q.prompt = `[removed duplicate of the question in ${b[first].m}] ${String(b[i].q.prompt).slice(0, 40)}`;
    fixed += 1;
  }
}
if (fixed) {
  fs.writeFileSync(file, `${JSON.stringify(cur, null, 2)}\n`);
  console.log(`\n${fixed} duplicate(s) repaired in ${file}`);
} else {
  console.log('\nno duplicate prompts found');
}
