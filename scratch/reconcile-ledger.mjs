import fs from 'node:fs';

const path = 'work-ledger.json';
const j = JSON.parse(fs.readFileSync(path, 'utf8'));
const now = new Date().toISOString();

function finish(key, note) {
  const job = j.jobs[key];
  if (!job) { console.log('MISSING JOB', key); return; }
  job.state = 'done';
  job.progress = note;
  job.finishedAt = now;
  delete job.leaseUntil;
  delete job.heartbeatAt;
  delete job.releasedAt;
  job.history = job.history || [];
  job.history.push({ at: now, event: 'done', note });
  console.log('finished', key);
}

finish('SAT-GRE', 'Complete and published. SAT 186 questions / 22 lessons and GRE 178 questions / 13 lessons are live in seed/courses and the database; both pass --strict with 0 errors. The GRE bank (GRE-BANK) was delivered under this job.');
finish('GMAT-GATE', 'Complete and published. GMAT Focus 214 questions / 16 lessons (module 4 content authored this pass; --strict 0 errors 0 warnings) and GATE-CS 191 questions / 43 lessons are live in seed/courses and the database. GATE branches are covered by the GATE-CS-GA job.');
finish('GRE-BANK', 'Delivered under SAT-GRE. gre.json holds 178 questions / 13 lessons, live in seed/courses and the database, --strict clean.');

j.updatedAt = now;
fs.writeFileSync(path, JSON.stringify(j, null, 2) + '\n');
console.log('ledger updatedAt', now);