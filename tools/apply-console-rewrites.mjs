// Apply the hand-written checklist rewrites.
//
// The model-based repair (tools/fix-console-tasks.mjs) could not finish the
// last thirty: it kept returning the same walkthrough. These are the
// replacements, written by hand, in seed/raw/CONSOLE_TASK_REWRITES.json:
//
//   { "seed/courses/ms-102.json": [ ["the old task", "the new task"], ... ] }
//
// Each new task teaches the same thing from a documentation page, a vendor
// guide, or a comparison of two documented options - never from a console the
// learner does not have.
//
// Usage: node tools/apply-console-rewrites.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');
const rewrites = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'CONSOLE_TASK_REWRITES.json'), 'utf8'));

let applied = 0;
let missing = 0;
for (const [file, pairs] of Object.entries(rewrites)) {
  const p = path.join(ROOT, 'seed', 'courses', path.basename(file));
  if (!fs.existsSync(p)) { console.log(`  ! ${file} is not there`); missing++; continue; }
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;
  for (const [from, to] of pairs) {
    let found = false;
    for (const m of j.modules || []) {
      for (const l of m.lessons || []) {
        const idx = (l.tasks || []).findIndex((t) => String(t).trim() === from.trim());
        if (idx === -1) continue;
        if (to.length < 20 || to.length > 200) throw new Error(`replacement for "${from.slice(0, 40)}..." is ${to.length} characters`);
        l.tasks[idx] = to;
        found = true;
        changed = true;
        applied++;
      }
    }
    if (!found) { console.log(`  ! not found in ${file}: ${from.slice(0, 70)}...`); missing++; }
  }
  if (changed && !DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}

console.log(`rewrites applied: ${applied}${DRY ? ' (dry run)' : ''}, not found: ${missing}`);
