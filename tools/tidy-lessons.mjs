// The tidy-up pass.
//
// Three things went wrong while the content was being written by the model,
// and they are all visible on the page:
//
// 1. The page shows a summary line above the content, and the content often
//    started with the same sentence again ("## In one line" saying exactly
//    what the summary said). The reader read it twice.
//
// 2. The key-terms list is assembled by merging several passes, and each
//    pass numbered its own list from 1. The result was "1, 2, 3, 1, 1, 2, 1".
//
// 3. Some lessons ended with a run of dozens of blank lines.
//
// This fixes all three, everywhere, without touching a single fact.
//
// Usage: node tools/tidy-lessons.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');

let dupRemoved = 0;
let renumbered = 0;
let blanksTrimmed = 0;
let files = 0;

const similar = (a, b) => {
  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const x = norm(a);
  const y = norm(b);
  if (!x || !y) return false;
  if (x === y) return true;
  // The first sentence is often the same sentence with a different ending.
  const first = (s) => s.split(/(?<=[.!?])\s/)[0];
  return first(x) === first(y);
};

for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const p = path.join(COURSES, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  let changed = false;

  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      const before = String(l.content || '');

      // 1. drop a "In one line" that repeats the summary
      const overview = String(l.overview || '').trim();
      let content = before;
      if (overview) {
        content = content.replace(
          /^##\s*In one line\s*\n+([\s\S]*?)(?=\n##\s|\n*$)/i,
          (whole, body) => (similar(body.trim(), overview) ? '' : whole),
        );
        content = content.replace(/^\s+/, '');
      }

      // 2. renumber the key-terms list, which several passes each numbered
      const section = content.match(/##\s*key terms[\s\S]*?(?=\n##\s|\n*$)/i);
      if (section) {
        const lines = section[0].split('\n');
        const head = lines[0];
        const items = lines.slice(1).filter((l) => l.trim());
        const renumberedItems = items.map((l, i) => l.replace(/^\s*\d+[.)]\s*/, `${i + 1}. `));
        const rebuilt = [head, ...renumberedItems].join('\n');
        if (rebuilt !== section[0]) {
          content = content.replace(section[0], rebuilt);
          renumbered += 1;
        }
      }

      // 3. runs of blank lines
      const trimmed = content.replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '');
      if (trimmed !== content) blanksTrimmed += 1;

      if (trimmed !== before) {
        l.content = trimmed;
        changed = true;
      }
      if (overview && similar(String(l.content || '').slice(0, 300), overview)) dupRemoved += 1;
    }
  }

  if (changed) {
    files += 1;
    if (!DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
  }
}

console.log(`${DRY ? 'would change' : 'changed'} ${files} file(s)`);
console.log(`duplicate summaries removed: ${dupRemoved}`);
console.log(`key-terms lists renumbered : ${renumbered}`);
console.log(`blank-line runs trimmed   : ${blanksTrimmed}`);
