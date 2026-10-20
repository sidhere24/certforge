// Apply hand-written text rewrites to the course files.
//
// The same shape as apply-console-rewrites.mjs, but for any text: a list of
// [old, new] pairs per course file. Used for the option reasons that were
// cut off mid-sentence and for the checklist items that needed a console.
//
//   seed/raw/TRUNCATED_REASON_REWRITES.json
//   seed/raw/CONSOLE_TASK_REWRITES.json
//
// The pairs are matched exactly, so a rewrite can never land on the wrong
// question. A pair that matches nothing is reported, not skipped quietly.
//
// Usage: node tools/apply-text-rewrites.mjs <file.json> [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const arg = process.argv.find((a) => !a.startsWith('--') && a.endsWith('.json'));
const DRY = process.argv.includes('--dry-run');
if (!arg) {
  console.error('usage: apply-text-rewrites.mjs <rewrites.json> [--dry-run]');
  process.exit(2);
}
const rewrites = JSON.parse(fs.readFileSync(path.isAbsolute(arg) ? arg : path.join(ROOT, arg), 'utf8'));

let applied = 0;
let missing = 0;
for (const [file, pairs] of Object.entries(rewrites)) {
  const p = path.join(ROOT, 'seed', 'courses', path.basename(file));
  if (!fs.existsSync(p)) { console.log(`  ! ${file} is not there`); missing++; continue; }
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;
  for (const [from, to] of pairs) {
    let found = 0;
    const walk = (node) => {
      if (Array.isArray(node)) {
        for (let i = 0; i < node.length; i++) {
          const x = node[i];
          if (typeof x === 'string' && x.trim() === from.trim()) {
            node[i] = to;
            found++;
            changed = true;
          } else if (x && typeof x === 'object') {
            walk(x);
          }
        }
        return;
      }
      if (!node || typeof node !== 'object') return;
      for (const key of Object.keys(node)) {
        const v = node[key];
        if (typeof v === 'string' && v.trim() === from.trim()) {
          node[key] = to;
          found++;
          changed = true;
        } else if (v && typeof v === 'object') {
          walk(v);
        }
      }
    };
    walk(j);
    if (!found) { console.log(`  ! not found in ${file}: ${from.slice(0, 70)}...`); missing++; }
    else applied += found;
  }
  if (changed && !DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
}

console.log(`rewrites applied: ${applied}${DRY ? ' (dry run)' : ''}, not found: ${missing}`);
