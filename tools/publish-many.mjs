// Publish a set of course files, then rebuild what depends on them.
//
// The publisher works one file at a time, and after a batch of banks change
// the exam domains, the domain weights and the flashcard deck all have to be
// rebuilt. Doing that by hand is how a stale weight survives a rebuild.
//
// Usage: node tools/publish-many.mjs seed/courses/a.json seed/courses/b.json
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const ROOT = process.cwd();
const files = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!files.length) {
  console.error('usage: publish-many.mjs <file...>');
  process.exit(2);
}

function run(args, label) {
  console.log(`\n=== ${label} ===`);
  execFileSync(process.execPath, args, { cwd: ROOT, stdio: 'inherit' });
}

for (const file of files) {
  const full = path.isAbsolute(file) ? file : path.join(ROOT, file);
  run(['tools/publish-exam.mjs', `--file=${path.relative(ROOT, full)}`, '--rebuild'], `publish ${path.basename(file)}`);
}

run(['tools/build-exam-domains.mjs'], 'the exam domains');
run(['tools/publish-domain-weights.mjs'], 'the domain weights');
run(['tools/weights-from-titles.mjs'], 'the weights from the module titles');
run(['tools/sync-catalog-weights.mjs'], 'the catalogue weights');
run(['tools/build-flashcards.mjs'], 'the flashcard deck');
console.log('\ndone');
