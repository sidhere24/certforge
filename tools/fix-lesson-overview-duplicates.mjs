// Give two lessons in the same course their own overview.
//
// WHY
//   Both DP-600 lessons opened with the same sentence, "Design and plan
//   deployment of a Microsoft Fabric analytics solution." A learner scanning
//   the module saw two different lesson titles and the same lead under each, so
//   the page gave no reason to open one rather than the other. The prose audit
//   now reports this class as clarity:duplicate-overview.
//
// WHAT IT WRITES
//   A lead built from each lesson's own body: the design lesson covers workload
//   mapping, the lakehouse choice, deployment and governance; the pipelines
//   lesson covers stages, environments, Git/Azure DevOps and approval checks.
//   Nothing is claimed that the paragraph below does not already say.
//
// SAFETY
//   The old sentence is matched exactly before anything is written, so a lesson
//   that has since been rewritten is reported, not overwritten. Seed and the
//   live database are updated together; a second run changes nothing.
//
// Usage:
//   node tools/fix-lesson-overview-duplicates.mjs            # dry run
//   node tools/fix-lesson-overview-duplicates.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const SLUG = 'dp-600-fabric-analytics-engineer';
const OLD = 'Design and plan deployment of a Microsoft Fabric analytics solution.';
const FIXES = [
  {
    module: 'Plan and deploy analytics solutions',
    lesson: 'Analytics solution design and deployment',
    text: 'Map the workload from source to consumption, choose a lakehouse for curated data, then plan stages, deployment and governance.',
  },
  {
    module: 'Plan and deploy analytics solutions',
    lesson: 'Deployment pipelines and environments',
    text: 'Move Fabric artifacts between Development, Test and Production stages, with Git or Azure DevOps, separate environments and approval checks.',
  },
];

const db = new DatabaseSync(path.join('data', 'lms.db'));
const course = db.prepare('SELECT id FROM courses WHERE slug = ?').get(SLUG);
if (!course) throw new Error(`course ${SLUG} is not in the database`);

const plan = [];
const report = [];
for (const fix of FIXES) {
  const row = db.prepare(`
    SELECT l.id, l.overview
      FROM lessons l JOIN modules m ON m.id = l.module_id
     WHERE m.course_id = ? AND m.title = ? AND l.title = ?
  `).get(course.id, fix.module, fix.lesson);
  if (!row) {
    report.push(`MISSING ${fix.module} / ${fix.lesson}`);
    continue;
  }
  if (String(row.overview || '').trim() !== OLD) {
    report.push(`KEPT ${fix.lesson}: overview is not the duplicated sentence`);
    continue;
  }
  plan.push({ ...fix, id: row.id });
}

console.log(`fixes to apply: ${plan.length}`);
for (const p of plan) {
  console.log(`\n${p.module} / ${p.lesson}`);
  console.log(`  was: ${OLD}`);
  console.log(`  new: ${p.text}`);
}
for (const r of report) console.log(`  ${r}`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write seed and database.');
  db.close();
  process.exit(0);
}
if (!plan.length) {
  console.log('nothing to do.');
  db.close();
  process.exit(0);
}

// Seed first, so a rebuild produces the same text.
const seedPath = path.join('seed', 'courses', 'dp-600.json');
const bank = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
let seeded = 0;
for (const p of plan) {
  const mod = (bank.modules || []).find((m) => m.title === p.module);
  const lesson = mod && (mod.lessons || []).find((l) => l.title === p.lesson);
  if (!lesson) {
    report.push(`SEED MISSING ${p.module} / ${p.lesson}`);
    continue;
  }
  lesson.overview = p.text;
  seeded += 1;
}
fs.writeFileSync(seedPath, JSON.stringify(bank, null, 2) + '\n', 'utf8');

db.exec('BEGIN');
try {
  const update = db.prepare('UPDATE lessons SET overview = ? WHERE id = ?');
  for (const p of plan) update.run(p.text, p.id);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\nwrote ${seeded} seed overview(s) and ${plan.length} database row(s).`);
for (const r of report) console.log(`  ${r}`);
