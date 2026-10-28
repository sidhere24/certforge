// Rebuild a complete database from the files in seed/, in the one order that
// produces what the live site serves.
//
// WHY THIS EXISTS
//   `node seed/build-seed.js --force` on its own does not rebuild the library.
//   It imports the catalog, the master suite, the course files, the Pearson
//   case studies and the trap flashcards. Three later steps were run by hand
//   when the content was written and never wired in:
//
//     tools/insert-case-studies.mjs    18 case studies from seed/raw/case-studies.json
//     tools/build-exam-domains.mjs     source keys + 722 domains across 135 exams
//     tools/build-flashcards.mjs       the Recall deck, ~13,250 cards
//
//   A rebuild that skipped them produced 10 case studies instead of 18, 16
//   domains instead of 704 and 16 flashcards instead of 13,250, while looking
//   successful. This command is the rebuild.
//
//   A fourth step was added on 2026-10-28 for the same reason:
//
//     tools/apply-exam-logistics.mjs   item_types / exam_url / scenario_share
//                                      from EXAM_CONTRACTS.json
//
//   Those three facts exist only in the blueprint of record, not in the
//   catalogue, so a rebuild reset them to NULL and the pages that show them
//   went quiet. `check-rebuild` compares exam id sets only, so the loss was
//   invisible to the gate.
//
// SAFETY
//   A force rebuild replaces content. If the target database already holds
//   user accounts, this command refuses unless --yes is passed, because every
//   learner's progress table is emptied by the rebuild. On a fixture or a fresh
//   path it runs without the flag.
//
// Usage:
//   node seed/rebuild.mjs                     # rebuild data/lms.db (refuses if it has users)
//   node seed/rebuild.mjs --db=data/test.db   # rebuild a specific file
//   node seed/rebuild.mjs --db=data/test.db --yes
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const arg = (name) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : null;
};
const TARGET = path.resolve(arg('db') || process.env.LMS_DB_PATH || path.join('data', 'lms.db'));
const YES = process.argv.includes('--yes');

if (fs.existsSync(TARGET)) {
  let users = 0;
  try {
    const db = new DatabaseSync(TARGET, { readOnly: true });
    users = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    db.close();
  } catch {
    users = 0; // no users table yet - a fresh file
  }
  if (users > 0) {
    console.error(`Refusing to rebuild ${TARGET}: it holds ${users} user account(s).`);
    console.error('A force rebuild empties learner progress. Pass --yes only if that is intended,');
    console.error('or point the rebuild at a separate file with --db=<path>.');
    process.exit(1);
  }
}

const env = { ...process.env, LMS_DB_PATH: TARGET };
const steps = [
  ['seed/build-seed.js', ['--force']],
  ['tools/insert-case-studies.mjs', []],
  ['tools/build-exam-domains.mjs', []],
  ['tools/build-flashcards.mjs', []],
  ['tools/apply-exam-logistics.mjs', []],
];

console.log(`Rebuilding ${TARGET} from seed/\n`);
for (const [tool, args] of steps) {
  console.log(`— node ${tool} ${args.join(' ')}`.trimEnd());
  execFileSync(process.execPath, [tool, ...args], { env, stdio: 'inherit' });
}

const db = new DatabaseSync(TARGET, { readOnly: true });
const count = (t) => db.prepare(`SELECT COUNT(*) AS n FROM ${t}`).get().n;
const rows = [
  ['exams', count('exams')],
  ['courses', count('courses')],
  ['modules', count('modules')],
  ['lessons', count('lessons')],
  ['tasks', count('lesson_tasks')],
  ['labs', count('lesson_labs')],
  ['questions', count('questions')],
  ['flashcards', count('flashcards')],
  ['case studies', count('case_studies')],
  ['domains', count('exam_domains')],
  ['habits', count('habits')],
];
db.close();

console.log('\nRebuilt:');
for (const [label, n] of rows) console.log(`  ${label.padEnd(14)} ${n}`);
console.log(`\n${TARGET} is ready.`);
