import fs from 'node:fs';
// 1. repair the file: a literal backslash-n was appended after the JSON
const f = 'seed/courses/az-900.json';
const raw = fs.readFileSync(f, 'utf8');
const cleaned = raw.replace(/\\n\s*$/, '\n');
try {
  const j = JSON.parse(cleaned);
  fs.writeFileSync(f, cleaned);
  let q = 0; for (const m of j.modules || []) for (const l of m.lessons || []) q += (l.questions || []).length;
  console.log(`az-900.json repaired: valid JSON, ${q} questions`);
} catch (e) {
  console.log('could not repair by stripping: ' + e.message.slice(0, 90));
}

// 2. fix the source of the bug: the write calls that append a literal \\n
let s = fs.readFileSync('tools/polish-exam.mjs', 'utf8');
const before = (s.match(/\\\\n/g) || []).length;
s = s.replace(/\\\\n/g, '\\n');
fs.writeFileSync('tools/polish-exam.mjs', s);
console.log(`polish-exam.mjs: fixed ${before} literal \\n write(s)`);
