// ===========================================================================
//  How far along is the unattended content build?
//
//      node tools/content-queue-status.mjs
//
//  Reads data/content-queue.json (what is queued) and data/content-queue-state.json
//  (what has happened), and prints one line per exam. Nothing is changed; safe to run
//  at any time, including while the build is running.
//
//  Exit code 0 when every exam is built, 1 when work remains. Build-All-Content.bat
//  uses that to know when to stop.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const QUEUE = path.join(ROOT, 'data', 'content-queue.json');
const STATE = path.join(ROOT, 'data', 'content-queue-state.json');
const COURSES = path.join(ROOT, 'seed', 'courses');

if (!fs.existsSync(QUEUE)) {
  console.log('Nothing is queued yet. Create the queue with:');
  console.log('  node tools/init-content-queue.mjs');
  process.exit(2);
}

const spec = JSON.parse(fs.readFileSync(QUEUE, 'utf8'));
const queue = Array.isArray(spec) ? spec : spec.queue;
let state = { exams: {} };
if (fs.existsSync(STATE)) {
  try { state = JSON.parse(fs.readFileSync(STATE, 'utf8')); } catch { /* report as unknown */ }
}

// Count what is really in the file now, rather than trusting the state file: the two
// can disagree if a file was edited or removed by hand.
function questionsNow(slug) {
  const f = path.join(COURSES, `${slug}.json`);
  if (!fs.existsSync(f)) return 0;
  try {
    const def = JSON.parse(fs.readFileSync(f, 'utf8'));
    return (def.modules || []).flatMap((m) => m.lessons || [])
      .reduce((n, l) => n + (l.questions || []).length, 0);
  } catch { return -1; }
}

const rows = queue.map((e) => {
  const code = String(e.code).toUpperCase();
  const slug = e.slug || code.toLowerCase();
  const st = state.exams?.[code] || {};
  return {
    code,
    slug,
    name: e.name || code,
    replace: Boolean(e.replace),
    status: st.status || 'not started',
    attempts: st.attempts || 0,
    lastError: st.lastError || '',
    before: st.questionsAtStart ?? e.questions ?? 0,
    now: questionsNow(slug),
  };
});

const done = rows.filter((r) => r.status === 'done');
const running = rows.filter((r) => r.status === 'in-progress');
const pending = rows.filter((r) => r.status !== 'done' && r.status !== 'in-progress');

console.log('');
console.log(`  ${done.length} of ${rows.length} exams built`
  + `${running.length ? `, 1 in progress` : ''}`
  + `${pending.length ? `, ${pending.length} still to go` : ''}.`);
console.log(`  Started: ${state.startedAt ? new Date(state.startedAt).toLocaleString() : 'not yet'}`);
console.log(`  Updated: ${state.updatedAt ? new Date(state.updatedAt).toLocaleString() : 'never'}`);
if (!state.updatedAt) console.log('  (no state file yet - the build has not been run from the queue)');
console.log('');

// Only the unfinished ones matter, and only the first screenful, or the output is
// useless on a console.
console.log('   code       was  now  tries  what happened');
for (const r of pending.slice(0, 25)) {
  const warn = r.attempts >= 5 ? '  <- parked' : '';
  console.log(`   ${r.code.padEnd(10)} ${String(r.before).padStart(3)}  ${String(r.now).padStart(3)}  `
    + `${String(r.attempts).padStart(5)}  ${r.status}${r.lastError ? `: ${r.lastError.slice(0, 60)}` : ''}${warn}`);
}
if (pending.length > 25) console.log(`   ... and ${pending.length - 25} more`);
if (running.length) {
  console.log('');
  for (const r of running) console.log(`   working on ${r.code} (${r.now} question(s) in the file so far)`);
}
console.log('');
console.log(`  Queue file: data/content-queue.json`);
console.log(`  Log folder: logs/   (the newest generate-*.log is the current run)`);

if (pending.length + running.length === 0) {
  console.log('\n  Everything is built.\n');
  process.exit(0);
}
process.exit(1);
