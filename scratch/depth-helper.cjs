// Reusable depth-work helper.
// Usage:
//   node scratch/depth-helper.cjs prompts <slug>            -> list existing prompts (one per line)
//   node scratch/depth-helper.cjs dupes <slug> <incoming>   -> report duplicate prompts in incoming vs seed + internal
//   node scratch/depth-helper.cjs info <slug>               -> max depth part, total questions, module summary
const fs = require('fs');
const path = require('path');

const [, , cmd, slug, incoming] = process.argv;
const file = path.join('seed', 'courses', `${slug}.json`);
const def = JSON.parse(fs.readFileSync(file, 'utf8'));

function eachQ(d, fn) {
  for (const m of d.modules || [])
    for (const l of m.lessons || [])
      for (const q of l.questions || []) fn(q, l, m);
}

const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
if (cmd === 'info') {
  let max = 0;
  for (const m of def.modules) {
    const mm = (m.title || '').match(/Depth \(Part (\d+)\)/);
    if (mm) max = Math.max(max, parseInt(mm[1]));
  }
  let q = 0;
  eachQ(def, () => q++);
  console.log('slug:', def.slug, 'exam:', def.exam, 'maxDepth:', max, 'questions:', q);
  for (const m of def.modules) {
    let lq = 0;
    for (const l of m.lessons) lq += (l.questions || []).length;
    console.log('  ' + (m.title || '') + ' | ' + m.lessons.length + ' lessons, ' + lq + ' q');
  }
} else if (cmd === 'prompts') {
  eachQ(def, (q) => console.log(q.prompt));
} else if (cmd === 'dupes') {
  const existing = new Set();
  eachQ(def, (q) => existing.add(norm(q.prompt)));
  const neu = JSON.parse(fs.readFileSync(incoming, 'utf8'));
  const seen = new Set();
  let total = 0, vsSeed = 0, internal = 0;
  eachQ(neu, (q) => {
    total++;
    const k = norm(q.prompt);
    if (existing.has(k)) { vsSeed++; console.log('DUP(vs seed): ' + q.prompt); }
    if (seen.has(k)) { internal++; console.log('DUP(internal): ' + q.prompt); }
    seen.add(k);
  });
  console.log('incoming questions:', total, 'vs-seed dups:', vsSeed, 'internal dups:', internal);
}