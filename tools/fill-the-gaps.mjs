// Fill the question gaps, unattended.
//
// The site is short of questions: most banks were built to 170 and the older
// ones run to 460, and a bank of 170 is thin for a mock that draws from it.
// This walks the banks that are short, writes the questions with the free
// models, checks them, and publishes what passes.
//
// It is safe to stop and start: the work is written to disk after every
// lesson, a lesson that already has its questions is skipped, and nothing is
// published until both gates pass.
//
//   node tools/fill-the-gaps.mjs                 (run until everything is done)
//   node tools/fill-the-gaps.mjs --target=300    (a different floor)
//   node tools/fill-the-gaps.mjs --only=OKTA-OCA (one bank)
//   node tools/fill-the-gaps.mjs --publish        (publish what passed)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = 'C:/CertForge';
const COURSES = path.join(ROOT, 'seed', 'courses');
const SCRATCH = 'C:/Users/HP/AppData/Local/Temp/opencode';

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=')[1] : fallback;
};
const TARGET = Number(arg('target', 300));
const ONLY = arg('only', null);
const PUBLISH = process.argv.includes('--publish');
const MAX_LESSONS = Number(arg('max-lessons', 6));

// The banks, and how short each one is.
function banks() {
  const out = [];
  for (const file of fs.readdirSync(COURSES)) {
    if (!file.endsWith('.json')) continue;
    let def;
    try { def = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8')); } catch { continue; }
    const count = (def.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
    if (count >= TARGET) continue;
    out.push({ file, def, count, gap: TARGET - count });
  }
  out.sort((a, b) => b.gap - a.gap);
  return ONLY ? out.filter((b) => b.def.exam === ONLY) : out;
}

// A plan for one bank: the lessons that need questions, and what they are about.
function planFor(bank) {
  const plan = { exam: bank.def.exam, slug: bank.def.slug, lessons: [] };
  for (const m of bank.def.modules || []) {
    for (const l of m.lessons || []) {
      const have = (l.questions || []).length;
      if (have >= TARGET) continue;
      plan.lessons.push({
        module: m.title,
        key: l.source_key,
        title: l.title,
        count: TARGET,
        brief: `Questions on the same material as this lesson, which is about ${l.title.toLowerCase()}. The lesson already holds ${have} questions, so write ${TARGET - have} more, each on a different angle from the ones already there.`,
      });
    }
  }
  return plan;
}

const work = banks();
console.log(`${work.length} banks below ${TARGET} questions; ${work.reduce((a, b) => a + b.gap, 0)} to write\n`);

if (!work.length) { console.log('nothing to do'); process.exit(0); }

// Take the lessons from the biggest gaps first, and do a few at a time so
// that a long run makes progress on more than one bank.
const queue = [];
for (const bank of work) {
  const plan = planFor(bank);
  if (!plan.lessons.length) continue;
  queue.push({ bank, plan });
}
console.log(`${queue.length} banks have lessons to write\n`);

let lessonsDone = 0;
for (const { bank, plan } of queue) {
  if (lessonsDone >= MAX_LESSONS) break;
  const planFile = `${SCRATCH}/plan-${bank.def.exam}.json`;
  const workFile = `${SCRATCH}/work-${bank.def.exam}.json`;
  fs.writeFileSync(planFile, JSON.stringify(plan, null, 2));
  // Start from the bank as it is on disk, so a run picks up where the last
  // one stopped.
  fs.copyFileSync(path.join(COURSES, bank.file), workFile);

  console.log(`--- ${bank.def.exam}: ${bank.count} questions, ${bank.gap} to write, ${plan.lessons.length} lessons`);
  const run = spawnSync(process.execPath, [`${ROOT}/tools/build-lessons.mjs`, workFile, planFile], {
    encoding: 'utf8', maxBuffer: 64 * 1024 * 1024,
  });
  const output = String(run.stdout || '') + String(run.stderr || '');
  for (const line of output.split('\n').filter((l) => l.trim())) console.log(`   ${line}`);
  lessonsDone += plan.lessons.length;

  // The duplicates the model leaves behind, and the answer key it skews.
  const dedupe = spawnSync(process.execPath, [`${SCRATCH}/dedupe.mjs`, workFile], { encoding: 'utf8' });
  console.log(`   ${String(dedupe.stdout || '').trim()}`);

  // The answer key, balanced. The rebalancer moves the answer without
  // changing its text, and it is refused if it would break anything. It
  // works on the bank in place, so the new questions go back first.
  const original = `${SCRATCH}/original-${bank.file}`;
  fs.copyFileSync(path.join(COURSES, bank.file), original);
  fs.copyFileSync(workFile, path.join(COURSES, bank.file));
  spawnSync(process.execPath, [`${ROOT}/tools/rebalance-answers.mjs`, '--write', `--only=${bank.file}`], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });

  // The gates, on the bank in place, before anything is published.
  const again = spawnSync(process.execPath, [`${ROOT}/tools/validate-content.mjs`, path.join(COURSES, bank.file), '--strict'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  const teachingAgain = spawnSync(process.execPath, [`${ROOT}/tools/check-teaching-content.mjs`, `--file=${path.join(COURSES, bank.file)}`, '--strict'], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  const good = /Result: OK/.test(again.stdout) && /failing: 0/.test(teachingAgain.stdout);
  console.log(`   in place: ${good ? 'both gates pass' : 'they do not pass'}`);
  if (!good) {
    for (const line of String(again.stdout).split('\n').filter((l) => /FAIL/.test(l)).slice(0, 6)) console.log(`     ${line.trim()}`);
    // Put the original back rather than leave a bank that does not pass.
    fs.copyFileSync(original, path.join(COURSES, bank.file));
    console.log('     the original bank has been put back');
  }
}

if (PUBLISH) {
  console.log('\n--- publishing what passed ---');
  const publish = spawnSync(process.execPath, [`${ROOT}/tools/publish-pending.mjs`], {
    encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, env: { ...process.env, QUIET_MINUTES: '0' },
  });
  for (const line of String(publish.stdout || '').split('\n').filter((l) => /rebuilt|questions \d+ ->/.test(l)).slice(0, 20)) console.log(`   ${line.trim()}`);
}
