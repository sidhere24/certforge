// Publish the banks whose new content is on disk but not yet live.
//
// WHY
//   A bank is edited on disk and then published. If that second step is
//   forgotten the site keeps serving the old bank, and nothing says so: the
//   lesson pages look fine, the exam still has questions, and the change is
//   invisible until somebody notices that the new content never arrived.
//
//   This tool finds the gap. For every course file on disk it compares the
//   bank with what the database is serving - the question count and, when
//   the exam has them, the multiple-response items - and publishes the ones
//   the site is behind on.
//
// SAFETY
//   A file is only published once it has stopped changing. A bank that is
//   being written right now is not final, and publishing a half-written file
//   is worse than publishing nothing.
//
//   The publisher itself refuses a bank that is mostly a copy of another one,
//   and the strict validator runs before anything is published.
//
// Usage:
//   node tools/publish-pending.mjs              (publish what is behind)
//   node tools/publish-pending.mjs --dry-run    (list it, publish nothing)
//   QUIET_MINUTES=10 node tools/publish-pending.mjs
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

import { all } from '../src/db.js';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\//, '')), '..');
const COURSES = path.join(ROOT, 'seed', 'courses');
const QUIET_MINUTES = Number(process.env.QUIET_MINUTES || 4);
const DRY = process.argv.includes('--dry-run');

// What the site is serving, keyed by the course's slug.
const live = new Map();
for (const r of all(`SELECT c.slug, c.exam_id, COUNT(q.id) n,
      SUM(CASE WHEN q.correct_indices <> '[]' THEN 1 ELSE 0 END) multi
    FROM courses c JOIN modules m ON m.course_id = c.id JOIN lessons l ON l.module_id = m.id
    LEFT JOIN questions q ON q.lesson_id = l.id
    GROUP BY c.slug`)) live.set(r.slug, r);

// The live fingerprints: a hash of the prompts the site is serving, per slug.
const livePrints = new Map();
for (const r of all(`SELECT c.slug, q.prompt FROM courses c JOIN modules m ON m.course_id = c.id
    JOIN lessons l ON l.module_id = m.id JOIN questions q ON q.lesson_id = l.id`)) {
  if (!livePrints.has(r.slug)) livePrints.set(r.slug, []);
  livePrints.get(r.slug).push(r.prompt);
}

// The live domain rows: the labels the learner sees and the lessons each one
// covers. A bank whose modules or lessons changed has to be republished even
// when the number of questions did not.
const liveDomains = new Map();
for (const r of all(`SELECT c.slug, d.label, d.sections FROM exam_domains d
    JOIN courses c ON c.exam_id = d.exam_id AND c.published = 1`)) {
  if (!liveDomains.has(r.slug)) liveDomains.set(r.slug, []);
  liveDomains.get(r.slug).push({ label: r.label, sections: JSON.parse(r.sections || '[]').sort() });
}

// The shape of a bank on disk: its domain labels and the lessons under each.
function shapeOf(def) {
  return (def.modules || []).map((m) => ({
    label: m.title,
    sections: (m.lessons || []).map((l) => l.source_key).filter(Boolean).sort(),
  }));
}

// A fingerprint of a bank's questions, so a bank that was rewritten is
// recognised as different from the one the site is serving even when the
// number of questions has not moved.
function fingerprint(prompts) {
  const sorted = [...prompts].sort();
  let h = 5381;
  for (const p of sorted) {
    const s = String(p);
    for (let i = 0; i < s.length; i += 1) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  }
  return `${sorted.length}:${h.toString(16)}`;
}

function sameShape(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return a.every((x, i) => x.label === b[i].label
    && x.sections.length === b[i].sections.length
    && x.sections.every((s, j) => s === b[i].sections[j]));
}

const pending = [];
for (const name of fs.readdirSync(COURSES).filter((x) => x.endsWith('.json'))) {
  const file = path.join(COURSES, name);
  const ageMin = (Date.now() - fs.statSync(file).mtimeMs) / 60000;
  if (ageMin < QUIET_MINUTES) continue;
  let def;
  try { def = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { continue; }
  const questions = (def.modules || []).flatMap((m) => m.lessons || []).flatMap((l) => l.questions || []);
  if (!questions.length) continue;
  const multi = questions.filter((q) => Array.isArray(q.correctIndices) && q.correctIndices.length > 1).length;
  const row = live.get(def.slug);
  if (!row) {
    // A brand new exam: there is no live course yet, and this is its first
    // publish.
    pending.push({ name, slug: def.slug, exam: def.exam, onDisk: questions.length, live: 0, multiOnDisk: multi, multiLive: 0 });
    continue;
  }
  const sameSize = Number(row.n) === questions.length && Number(row.multi) === multi;
  const sameDomains = sameShape(shapeOf(def), liveDomains.get(def.slug));
  const sameContent = fingerprint(questions.map((q) => q.prompt)) === fingerprint(livePrints.get(def.slug) || []);
  if (sameSize && sameDomains && sameContent) continue;
  pending.push({ name, slug: def.slug, exam: def.exam, onDisk: questions.length, live: Number(row.n), multiOnDisk: multi, multiLive: Number(row.multi) });
}

if (!pending.length) {
  console.log('nothing to publish: every bank on disk is what the site is serving');
  process.exit(0);
}

for (const p of pending) {
  console.log(`  ${p.name.padEnd(42)} ${String(p.exam).padEnd(12)} questions ${p.live} -> ${p.onDisk}   multiple-response ${p.multiLive} -> ${p.multiOnDisk}`);
}
if (DRY) { console.log('\n(dry run - nothing was published)'); process.exit(0); }

// Nothing goes live that has not passed the validator and the teaching gate.
// A bank with a corrupt answer set is worse than a bank that is a day late,
// and so is a lesson a learner cannot learn from: the teaching gate checks
// that the lesson defines the terms it uses and stays inside the length
// ceiling, and a bank that fails it does not belong on the site.
const files = [];
for (const p of pending) {
  const full = path.join(ROOT, 'seed', 'courses', p.name);
  const v = spawnSync(process.execPath, ['tools/validate-content.mjs', full, '--strict'], { cwd: ROOT, encoding: 'utf8' });
  if (!/Result: OK/.test(v.stdout || '')) {
    console.log(`  ! ${p.name} does not pass the validator - not published:`);
    for (const line of (v.stdout || '').split('\n').filter((l) => l.includes('[FAIL]'))) console.log(`      ${line.trim()}`);
    continue;
  }
  const t = spawnSync(process.execPath, ['tools/check-teaching-content.mjs', `--file=${full}`, '--strict'], { cwd: ROOT, encoding: 'utf8' });
  if (!/failing: 0/.test(t.stdout || '')) {
    console.log(`  ! ${p.name} does not pass the teaching gate - not published:`);
    for (const line of (t.stdout || '').split('\n').filter((l) => /failing:/.test(l) || /^   /.test(l)).slice(0, 6)) console.log(`      ${line.trim()}`);
    continue;
  }
  files.push(path.join('seed', 'courses', p.name));
}
if (!files.length) { console.log('  nothing passed the gates, so nothing was published'); process.exit(0); }

const res = spawnSync(process.execPath, ['tools/publish-many.mjs', ...files], { cwd: ROOT, encoding: 'utf8', timeout: 3600000 });
const out = `${res.stdout || ''}${res.stderr || ''}`;
for (const line of out.split('\n')) {
  if (/rebuilt|replaced|refus|error|domains:|flashcard|weights/i.test(line)) console.log(line);
}
