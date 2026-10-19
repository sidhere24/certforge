// ===========================================================================
//  Publish every built exam to the live site, then make sure the running
//  server actually shows it.
//
//  Usage:  node tools/publish-all.mjs [--min-questions=150]
//
//  What it does
//    1. For every seed/courses/*.json that clears the question bar:
//         - creates the course if it is new,
//         - refreshes it (replace mode) if it is already live and no learner
//           progress depends on it,
//         - falls back to the additive apply (apply-course-file.mjs) when
//           learner progress blocks a replace, so nothing is ever lost.
//    2. Retires the old doubled-slug twin courses so an exam is not listed
//       twice.
//    3. Checks the running site. If the server is serving a stale snapshot it
//       restarts the LMS through the sanctioned script (tools/restart-lms.ps1)
//       and checks again.
//
//  Always run:  node tools/backup-db.mjs   first.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');

function arg(name, fallback) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
    if (process.argv[i].startsWith(`${flag}=`)) return process.argv[i].slice(flag.length + 1);
  }
  return fallback;
}
const MIN = Number(arg('min-questions', 150));

function sh(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: ROOT, encoding: 'utf8' });
  return { status: r.status, out: `${r.stdout || ''}${r.stderr || ''}` };
}

function questionsIn(file) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  return (j.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
}

const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).sort()
  .map((f) => path.join(COURSES, f)).filter((f) => questionsIn(f) >= MIN);

// A rebuilt file sometimes keeps the old doubled slug it inherited from the
// placeholder. The database keys on the slug inside the file, so normalise
// first - otherwise the content lands on the retired twin course.
const norm = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'normalize-course-slugs.mjs'), '--write'], { cwd: ROOT, encoding: 'utf8' });
if (norm.stdout && /rewritten/.test(norm.stdout)) {
  console.log('slug normalisation:');
  console.log(norm.stdout.split('\n').filter((l) => /->/.test(l)).map((l) => '  ' + l.trim()).join('\n'));
}

console.log(`publishing ${files.length} course file(s) with >= ${MIN} questions\n`);

let created = 0, replaced = 0, unchanged = 0, refused = 0, additive = 0;
for (const f of files) {
  const rel = path.relative(ROOT, f);
  const r = sh(process.execPath, [path.join(ROOT, 'tools', 'publish-exam.mjs'), `--file=${rel}`, '--replace']);
  const line = (r.out.split('\n').find((l) => /created|replaced|already|refusing/.test(l)) || '').trim();
  if (/created/.test(line)) { created += 1; console.log(`  ${line}`); }
  else if (/replaced/.test(line)) { replaced += 1; console.log(`  ${line}`); }
  else if (/refusing/.test(line)) {
    refused += 1;
    const a = sh(process.execPath, [path.join(ROOT, 'tools', 'apply-course-file.mjs'), `--file=${rel}`, '--write', '--db']);
    const hits = (a.out.split('\n').filter((l) => /now holds|questions$/.test(l)).pop() || '').trim();
    additive += 1;
    console.log(`  ~ additive (learner progress protected): ${hits || 'applied'}`);
  } else { unchanged += 1; }
}

console.log('\nretiring duplicate twin courses...');
sh(process.execPath, [path.join(ROOT, 'tools', 'publish-exam.mjs'), '--retire-doubled']);

// ---- is the site serving the new content? ---------------------------------
function siteCourseCount() {
  try {
    const r = spawnSync('powershell', ['-NoProfile', '-Command',
      "(Invoke-WebRequest -Uri 'http://127.0.0.1:3000/catalog' -UseBasicParsing -TimeoutSec 20).Content"], { encoding: 'utf8' });
    const m = (r.stdout || '').match(/\/courses\/[a-zA-Z0-9\-.]+/g) || [];
    return new Set(m).size;
  } catch { return -1; }
}

const before = siteCourseCount();
console.log(`\nsite lists ${before} course link(s) before the check`);
if (before >= 0 && before < files.length) {
  console.log('the server is serving a stale snapshot - restarting the LMS...');
  sh('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', path.join(ROOT, 'tools', 'restart-lms.ps1')]);
  const after = siteCourseCount();
  console.log(`site now lists ${after} course link(s)`);
}

console.log(`\ncreated: ${created} | refreshed: ${replaced} | unchanged: ${unchanged} | additive: ${additive} | protected by progress: ${refused}`);
