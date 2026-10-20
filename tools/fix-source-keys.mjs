// The source keys have to be unique ACROSS exams, not only inside a file.
//
// Every course file numbered its lessons d1s1, d2s1, ... - which is fine
// inside one bank and fatal across them: exam_domains rows for AWS, Google,
// Cisco, Oracle, SAP, Red Hat and Snowflake all held the key "d1s1", so a
// SC-300 answer was credited to every one of those exams at once, and the
// same lesson showed up in seven readiness panels.
//
// The keys now carry the exam code: "SC-300-d1s1".
//
// Usage: node tools/fix-source-keys.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DRY = process.argv.includes('--dry-run');

let changed = 0;
for (const f of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json') && !x.includes('.baseline.') && !x.includes('.pristine.')).sort()) {
  const p = path.join(COURSES, f);
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const exam = String(j.exam || '').toUpperCase();
  let touched = false;
  (j.modules || []).forEach((m, mi) => {
    (m.lessons || []).forEach((l, li) => {
      // The module INDEX, not its position field: several files have no
      // position on their modules, which produced keys like "AI-102-d0s1"
      // for every module in the file.
      const want = `${exam}-d${mi + 1}s${li + 1}`;
      if (l.source_key !== want) {
        l.source_key = want;
        touched = true;
      }
    });
  });
  if (touched) {
    changed += 1;
    if (!DRY) fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n');
  }
}
console.log(`${DRY ? 'would change' : 'changed'} ${changed} course file(s)`);

// The database rows that point at the old keys have to be rebuilt, so the
// next domain build picks the new ones up.
if (!DRY) {
  const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
  db.exec('DELETE FROM exam_domains');
  console.log('exam_domains cleared - tools/build-exam-domains.mjs rebuilds them from the files');
  db.close();
}
