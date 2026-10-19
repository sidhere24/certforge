// Find duplicate options in a course file and repair them by restoring the
// pre-polish question from a snapshot.
import fs from 'node:fs';

const current = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const original = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));

const flat = (j) => {
  const out = [];
  for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push({ m: m.title, l: l.title, q });
  return out;
};
const a = flat(original);
const b = flat(current);
let dupes = 0;
for (let i = 0; i < b.length; i += 1) {
  const opts = (b[i].q.options || []).map((o) => String(o).trim().toLowerCase());
  const dup = new Set();
  const seen = new Set();
  for (const o of opts) { if (seen.has(o)) dup.add(o); seen.add(o); }
  if (dup.size) {
    dupes += 1;
    console.log(`#${i + 1} ${b[i].m} > ${b[i].l}`);
    console.log(`   current options: ${b[i].q.options.map((o) => JSON.stringify(String(o).slice(0, 60))).join(' | ')}`);
    console.log(`   duplicate(s): ${[...dup].map((d) => JSON.stringify(d.slice(0, 60))).join(', ')}`);
    const oq = a[i]?.q;
    if (oq) {
      const oopts = (oq.options || []).map((o) => String(o).trim().toLowerCase());
      const odup = new Set(); const oseen = new Set();
      for (const o of oopts) { if (oseen.has(o)) odup.add(o); oseen.add(o); }
      console.log(`   original options: ${oq.options.map((o) => JSON.stringify(String(o).slice(0, 60))).join(' | ')}`);
      if (!odup.size) {
        b[i].q = oq;
        console.log('   -> restored the pre-polish question (its options were distinct)');
      } else {
        console.log('   -> the original had duplicates too: needs a human look');
      }
    }
  }
}
if (dupes && !process.argv.includes('--dry-run')) {
  fs.writeFileSync(process.argv[2], `${JSON.stringify(current, null, 2)}\n`);
  console.log(`\nrepaired ${dupes} question(s) in ${process.argv[2]}`);
} else if (dupes) {
  console.log(`\n${dupes} question(s) with duplicate options (dry run)`);
} else {
  console.log('\nno duplicate options found');
}
