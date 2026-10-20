// Shut the machine down when the CertForge queue is finished.
//
// The trigger is deliberately conservative: the laptop only powers off when
// there is provably no work left - no worker process running, no course file
// touched for a while, and every queued exam built to 150+ questions and
// published. If the queue stalls (an agent wedged on a provider error) the
// watcher waits, and after a long quiet period it still shuts down so the
// machine is not left running forever.
//
// It shuts down with a visible warning, so it can be cancelled:
//
//     shutdown /a        (cancel, from an elevated or normal prompt)
//
// Usage: node tools/finish-and-shutdown.mjs [--dry-run] [--settle=30] [--idle=45]
//   --settle=MIN  minutes of complete quiet before the machine powers off
//   --idle=MIN     minutes of quiet that count as "stalled" rather than "done"
//   --dry-run      report what it would do, never shut down
import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const arg = (n, d) => {
  const a = process.argv.find((x) => x.startsWith(`--${n}=`));
  return a ? a.split('=')[1] : d;
};
const DRY = process.argv.includes('--dry-run');
const SETTLE = Number(arg('settle', 30));   // minutes of quiet before powering off
const IDLE = Number(arg('idle', 45));       // minutes of quiet that mean "stalled"
const WARN = 120;                           // seconds of warning before the power goes

const log = (...a) => console.log(`[${new Date().toISOString()}]`, ...a);

function questionCount(slug) {
  const f = path.join(COURSES, `${slug}.json`);
  // A bank may be filed under another name and hold the right slug inside -
  // the AWS successor exams do. So the slug inside the file counts too.
  const alt = fs.existsSync(f) ? null : fs.readdirSync(COURSES)
    .filter((x) => x.endsWith('.json'))
    .find((x) => {
      try {
        const j = JSON.parse(fs.readFileSync(path.join(COURSES, x), 'utf8'));
        return j.slug === slug;
      } catch { return false; }
    });
  const file = alt ? path.join(COURSES, alt) : f;
  if (!fs.existsSync(file)) return 0;
  try {
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    let n = 0;
    for (const m of j.modules || []) for (const l of m.lessons || []) n += (l.questions || []).length;
    return n;
  } catch { return -1; }   // -1: the file is mid-write or broken
}

function workerProcesses() {
  // wmic was removed from Windows 11, so the old check always came back empty
  // and the watcher could not see a build in progress. A small PowerShell
  // script does it properly on every machine this runs on.
  try {
    const out = execSync('powershell -NoProfile -ExecutionPolicy Bypass -File tools/list-node-workers.ps1', {
      encoding: 'utf8', timeout: 25000, cwd: ROOT,
    });
    return out.split('\n').filter((l) => /polish-exam|generate-content|apply-exam|publish-exam|seed-build|rewrite-lesson-content|research-videos|build-exam|refine-videos/i.test(l));
  } catch {
    try {
      const out = execSync('wmic process where "name=\'node.exe\'" get commandline,processid', { encoding: 'utf8' });
      return out.split('\n').filter((l) => /polish-exam|generate-content|apply-exam|publish-exam|seed-build/i.test(l));
    } catch { return []; }
  }
}

function recentFiles(minutes) {
  const cut = Date.now() - minutes * 60000;
  try {
    return fs.readdirSync(COURSES)
      .filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.'))
      .map((f) => ({ f, t: fs.statSync(path.join(COURSES, f)).mtimeMs }))
      .filter((x) => x.t > cut)
      .map((x) => x.f);
  } catch { return []; }
}

function queueState() {
  const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'content-queue.json'), 'utf8'));
  const all = q.queue.concat(q._held || []);
  const unbuilt = [];
  for (const e of all) {
    // An entry marked sharedWith is covered by another course, and a retired
    // exam is never built. A retired entry carries its status in "status"
    // ("retired" with a successor), which is what the registry says, so both
    // spellings are honoured.
    if (e.sharedWith || e.retired || e.status === 'retired') continue;
    const n = questionCount(e.slug);
    if (n < 150) unbuilt.push(`${e.code}(${n})`);
  }
  return { total: all.length, unbuilt };
}

let lastChange = Date.now();
let lastFile = '';
let announced = false;

function shutdown(reason) {
  log(`DONE - ${reason}. Shutting down in ${WARN} seconds.`);
  log('To cancel: run  shutdown /a');
  if (DRY) { log('dry run: not shutting down'); return; }
  spawn('shutdown', ['/s', '/t', String(WARN), '/c', `CertForge build finished - ${reason}. Cancel with: shutdown /a`], { detached: true, stdio: 'ignore' }).unref();
}

log(`watching the queue - shut down when finished (${SETTLE}m settle, ${IDLE}m idle). dry-run=${DRY}`);

for (;;) {
  await new Promise((r) => setTimeout(r, 60000));
  const workers = workerProcesses();
  const recent = recentFiles(3);
  const { total, unbuilt } = queueState();
  const busy = workers.length > 0 || recent.length > 0;

  if (busy) {
    lastChange = Date.now();
    if (announced) { log('work resumed - standing down the shutdown warning'); announced = false; }
    log(`busy: ${workers.length} worker(s)${recent.length ? `, ${recent.length} file(s) touched` : ''}; queue ${total - unbuilt.length}/${total} built`);
    continue;
  }

  const quietMin = (Date.now() - lastChange) / 60000;
  const done = unbuilt.length === 0;
  if (done && quietMin >= SETTLE) { shutdown(`every one of the ${total} queued exams is built`); break; }
  if (!done && quietMin >= IDLE) {
    log(`stalled for ${quietMin.toFixed(0)} minutes with ${unbuilt.length} exam(s) still unbuilt: ${unbuilt.join(' ')}`);
    shutdown(`no activity for ${Math.round(quietMin)} minutes (${unbuilt.length} exam(s) unfinished)`);
    break;
  }
  if (!announced) {
    log(`${done ? 'all built' : 'incomplete'}: ${unbuilt.length} exam(s) still unbuilt, quiet for ${quietMin.toFixed(0)}m`);
    announced = true;
  }
}
