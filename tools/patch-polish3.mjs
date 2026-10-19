import fs from 'node:fs';
const p = 'tools/polish-exam.mjs';
let s = fs.readFileSync(p, 'utf8');

// 1) add a post-write self-scan for duplicated options
const anchor = "  console.log('file metrics now:', JSON.stringify(metrics(all)));";
if (!s.includes('duplicated options in the file you just wrote')) {
  const check = `  console.log('file metrics now:', JSON.stringify(metrics(all)));
  // Self-check the file that was just written: a question with two identical
  // options is broken, and it must never reach the site.
  const dupes = [];
  all.forEach((q, i) => {
    const seen = new Set();
    for (const o of q.options || []) {
      const key = String(o).trim().toLowerCase();
      if (seen.has(key)) { dupes.push({ i, text: String(o).slice(0, 60) }); break; }
      seen.add(key);
    }
  });
  if (dupes.length) {
    console.log(\\\`\\n!! \\\${dupes.length} question(s) have two identical options (duplicated options in the file you just wrote):\\\`);
    for (const d of dupes) console.log(\\\`   #\\\${d.i + 1} "\\\${d.text}"\\\`);
    console.log('   repair: node tools\\\\restore-duplicated-questions.mjs <file> <pre-polish snapshot>');
  }`;
  s = s.replace(anchor, check);
  fs.writeFileSync(p, s);
  console.log('post-write duplicate scan added to polish-exam.mjs');
} else {
  console.log('post-write scan already present');
}
