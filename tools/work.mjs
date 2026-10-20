// ===========================================================================
//  The work ledger.
//
//  WHY
//    Work is dispatched to agents that run for a long time, on a model that
//    can run out of quota, on a machine that can reboot. When one of them
//    dies, the work it was doing is still on disk - a bank half written, a
//    lesson list half done - and nobody knows which worker had what.
//
//    So every job is claimed in a ledger before it starts, with a lease. A
//    worker that dies stops heartbeating, its lease expires, and the job
//    returns to the queue with a note of how far it got. The next worker
//    picks it up and finishes it.
//
//    The ledger is the difference between "the agent died" and "the work
//    died". The agent always dies.
//
//  USAGE
//    node tools/work.mjs claim <exam-code> [--model=<model>] [--note=...]
//        Take a job. Fails if another worker holds it and the lease is live.
//
//    node tools/work.mjs heartbeat <exam-code> [--progress=<text>]
//        Say the work is still moving. Extends the lease.
//
//    node tools/work.mjs release <exam-code> [--progress=<text>] [--failed]
//        Give the job back. Use --failed when the worker died.
//
//    node tools/work.mjs report
//        The whole ledger: what is claimed, what is done, what is free.
//
//    node tools/work.mjs recover
//        List the jobs whose lease has expired - the ones a dead worker was
//        holding. These are the ones to re-dispatch.
//
//    node tools/work.mjs done <exam-code> [--file=<path>]
//        Mark a job finished.
// ===========================================================================
import fs from 'node:fs';
import path from 'node:path';

const LEDGER = 'data/work-ledger.json';
const LEASE_MINUTES = Number(process.env.WORK_LEASE_MINUTES || 45);

const arg = (name) => {
  const found = process.argv.find((a) => a.startsWith(`--${name}=`));
  return found ? found.slice(name.length + 3) : null;
};
const has = (name) => process.argv.includes(`--${name}`);
const cmd = process.argv[2];
const code = process.argv[3];

let ledger = { jobs: {} };
if (fs.existsSync(LEDGER)) {
  try { ledger = JSON.parse(fs.readFileSync(LEDGER, 'utf8')); } catch { ledger = { jobs: {} }; }
}
if (!ledger.jobs) ledger.jobs = {};

const now = () => new Date().toISOString();
const minutesSince = (stamp) => (stamp ? (Date.now() - Date.parse(stamp)) / 60000 : Infinity);

function save() {
  ledger.updatedAt = now();
  fs.writeFileSync(LEDGER, `${JSON.stringify(ledger, null, 2)}\n`);
}

function job(code) {
  return ledger.jobs[code] || null;
}

switch (cmd) {
  case 'claim': {
    if (!code) { console.error('usage: work.mjs claim <exam-code> [--model=...] [--note=...]'); process.exit(2); }
    const existing = job(code);
    if (existing && existing.state === 'claimed' && minutesSince(existing.leaseUntil) < LEASE_MINUTES) {
      console.error(`  ${code} is held by ${existing.model || 'another worker'} until ${existing.leaseUntil}`);
      process.exit(1);
    }
    ledger.jobs[code] = {
      state: 'claimed',
      model: arg('model') || existing?.model || 'unknown',
      note: arg('note') || existing?.note || '',
      progress: existing?.progress || '',
      attempts: (existing?.attempts || 0) + 1,
      claimedAt: now(),
      leaseUntil: new Date(Date.now() + LEASE_MINUTES * 60000).toISOString(),
      file: existing?.file || null,
      history: [...(existing?.history || []), { at: now(), event: existing ? 'reclaimed' : 'claimed', model: arg('model') || 'unknown' }],
    };
    save();
    console.log(`  claimed ${code} (attempt ${ledger.jobs[code].attempts}) - the lease runs to ${ledger.jobs[code].leaseUntil}`);
    break;
  }
  case 'heartbeat': {
    const j = job(code);
    if (!j) { console.error(`  ${code} is not in the ledger`); process.exit(1); }
    j.leaseUntil = new Date(Date.now() + LEASE_MINUTES * 60000).toISOString();
    j.heartbeatAt = now();
    if (arg('progress')) j.progress = arg('progress');
    save();
    console.log(`  ${code} is alive (lease to ${j.leaseUntil})${j.progress ? ` - ${j.progress}` : ''}`);
    break;
  }
  case 'release': {
    const j = job(code);
    if (!j) { console.error(`  ${code} is not in the ledger`); process.exit(1); }
    j.state = has('failed') ? 'failed' : 'open';
    j.leaseUntil = null;
    j.releasedAt = now();
    if (arg('progress')) j.progress = arg('progress');
    j.history.push({ at: now(), event: has('failed') ? 'failed' : 'released', note: j.progress });
    save();
    console.log(`  ${code} is back in the queue${j.progress ? ` - ${j.progress}` : ''}`);
    break;
  }
  case 'done': {
    const j = job(code);
    if (!j) { console.error(`  ${code} is not in the ledger`); process.exit(1); }
    j.state = 'done';
    j.leaseUntil = null;
    j.finishedAt = now();
    if (arg('file')) j.file = arg('file');
    if (arg('progress')) j.progress = arg('progress');
    j.history.push({ at: now(), event: 'done', note: j.progress });
    save();
    console.log(`  ${code} is done${j.file ? ` - ${j.file}` : ''}`);
    break;
  }
  case 'recover': {
    const dead = Object.entries(ledger.jobs)
      .filter(([, j]) => (j.state === 'claimed' && minutesSince(j.leaseUntil) > 0) || j.state === 'failed')
      .map(([code, j]) => ({ code, model: j.model, attempts: j.attempts, progress: j.progress, file: j.file, leaseUntil: j.leaseUntil, why: j.state === 'failed' ? 'the worker failed or was rate limited' : 'the worker stopped heartbeating' }));
    if (!dead.length) { console.log('  nothing to recover: every claimed job still holds a live lease'); break; }
    console.log(`  ${dead.length} job(s) were abandoned by a worker that stopped heartbeating:`);
    for (const d of dead) {
      console.log(`    ${d.code.padEnd(22)} model ${String(d.model).padEnd(24)} attempts ${d.attempts}  ${d.why}`);
      if (d.progress) console.log(`       progress: ${d.progress}`);
      if (d.file) console.log(`       the work is on disk: ${d.file}`);
    }
    console.log('\n  Re-dispatch these. If the model was the problem, use a different one.');
    break;
  }
  case 'report': {
    const jobs = Object.entries(ledger.jobs);
    const byState = jobs.reduce((a, [, j]) => { a[j.state] = (a[j.state] || 0) + 1; return a; }, {});
    console.log(`the work ledger: ${jobs.length} job(s)  |  claimed ${byState.claimed || 0}  open ${byState.open || 0}  failed ${byState.failed || 0}  done ${byState.done || 0}\n`);
    for (const [code, j] of jobs) {
      const live = j.state === 'claimed' && minutesSince(j.leaseUntil) < LEASE_MINUTES;
      console.log(`  ${String(j.state).toUpperCase().padEnd(8)} ${code.padEnd(22)} ${String(j.model).padEnd(24)} attempt ${j.attempts}  ${live ? `lease to ${j.leaseUntil}` : (j.state === 'claimed' ? 'LEASE EXPIRED' : '')}  ${j.progress || ''}`);
    }
    break;
  }
  default:
    console.error('usage: work.mjs <claim|heartbeat|release|done|report|recover> [exam-code]');
    process.exit(2);
}
