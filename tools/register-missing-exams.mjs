// Bring the live exam registry in step with the catalogue: register exams that
// have a published course but no exam row, re-point the courses that were left
// orphaned, and drop an unreferenced duplicate.
//
// WHY
//   177 exams were registered live while the catalogue names 192. Two are
//   aliases (already marked `registered: false` in the catalogue). The other 14
//   are real exams whose courses are published: AZ-140, AZ-400, AZ-700, AZ-800,
//   AZ-801, CT-DATA-PLUS, DCA, DP-420, DP-600, DP-700, GH-300, GH-FOUNDATIONS,
//   NCA-GENL and PL-400. Their courses had `exam_id` NULL, so the course page
//   hid the timed-mock button and the exam page did not exist. MS-AZ-900 is a
//   second registry row for Azure Fundamentals with no course, content or
//   history pointing at it.
//
// WHAT IT DOES
//   1. Inserts every catalogue exam that is not an alias and not registered.
//   2. For a live course with no exam, resolves the exam named by its seed file
//      and sets it. A course whose exam is still absent (the legacy AI-900 one)
//      is reported and left alone.
//   3. Deletes the duplicate exam named by --drop-duplicate, but only when no
//      table references it.
//
// SAFETY
//   - Dry run unless --apply.
//   - Never deletes a course, question or learner row.
//   - A second run changes nothing.
//
// Usage:
//   node tools/register-missing-exams.mjs                                  # dry run
//   node tools/register-missing-exams.mjs --apply --drop-duplicate=MS-AZ-900
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const dropArg = process.argv.find((a) => a.startsWith('--drop-duplicate='));
const DROP = dropArg ? dropArg.slice('--drop-duplicate='.length) : null;

const db = new DatabaseSync(process.env.LMS_DB_PATH || path.resolve('data', 'lms.db'));
const catalog = JSON.parse(fs.readFileSync(path.join('seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const coursesDir = path.join('seed', 'courses');

const registered = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
const aliases = catalog.filter((e) => e.registered === false).map((e) => e.id);
const missing = catalog.filter((e) => e.registered !== false && !registered.has(e.id));

console.log(`catalogue entries: ${catalog.length}`);
console.log(`aliases excluded: ${aliases.join(', ') || '(none)'}`);
console.log(`exams to register: ${missing.length}`);
for (const e of missing) console.log(`  ${e.id}: ${e.name}`);

// Codes the catalogue uses, so a course file resolves exactly as the builder does.
const codeToId = new Map();
for (const e of catalog) {
  if (e.registered === false) continue;
  for (const code of [e.id, e.shortCode, e.code]) {
    if (code) codeToId.set(String(code).toLowerCase(), e.id);
  }
}
for (const e of missing) registered.add(e.id);

const orphanCourses = db.prepare('SELECT id, slug, exam_id FROM courses WHERE exam_id IS NULL ORDER BY slug').all();
// A seed file is named after the exam as often as after the slug (az-140.json
// holds the course with slug az-140-azure-virtual-desktop-specialty), so index
// by the slug inside the file.
const seedBySlug = new Map();
for (const f of fs.readdirSync(coursesDir).filter((x) => x.endsWith('.json'))) {
  const bank = JSON.parse(fs.readFileSync(path.join(coursesDir, f), 'utf8'));
  const slug = bank.slug || path.basename(f, '.json');
  seedBySlug.set(slug, bank);
}
const repoint = [];
const unresolved = [];
for (const c of orphanCourses) {
  const bank = seedBySlug.get(c.slug);
  if (!bank) { unresolved.push(`${c.slug} (no seed file)`); continue; }
  const wanted = codeToId.get(String(bank.exam || '').toLowerCase());
  if (!wanted || !registered.has(wanted)) { unresolved.push(`${c.slug} (exam ${bank.exam || '(none)'} not registered)`); continue; }
  repoint.push({ id: c.id, slug: c.slug, exam: wanted });
}
console.log(`\norphaned courses to re-point: ${repoint.length}`);
for (const r of repoint) console.log(`  ${r.slug} -> ${r.exam}`);
if (unresolved.length) console.log(`left without an exam:\n  ${unresolved.join('\n  ')}`);

let dropRefs = 0;
if (DROP) {
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
  for (const t of tables) {
    const cols = db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
    if (!cols.includes('exam_id')) continue;
    dropRefs += db.prepare(`SELECT COUNT(*) AS n FROM ${t} WHERE exam_id = ?`).get(DROP).n;
  }
  console.log(`\nduplicate ${DROP}: ${dropRefs} reference(s) across all tables${registered.has(DROP) ? ', registered' : ', not registered'}`);
}

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write.');
  db.close();
  process.exit(0);
}

const insertExam = db.prepare(`
  INSERT INTO exams(id, short_code, name, level, workload_hours, passing_score, description,
                    badge_class, position, status, retires_on, successor, vendor, item_count, duration_minutes)
  VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
const setCourseExam = db.prepare('UPDATE courses SET exam_id = ? WHERE id = ?');

db.exec('BEGIN');
try {
  let position = db.prepare('SELECT COALESCE(MAX(position), -1) AS p FROM exams').get().p;
  for (const e of missing) {
    position += 1;
    insertExam.run(e.id, e.shortCode || e.code || e.id, e.name || e.code || e.id, e.level || null,
      e.workloadHours ?? null, e.passingScore ?? null, e.description || '', e.badgeClass || null, position,
      e.status || 'current', e.retiresOn || null, e.successor || null, e.vendor || 'Other',
      e.itemCount ?? null, e.durationMinutes ?? null);
  }
  for (const r of repoint) setCourseExam.run(r.exam, r.id);
  if (DROP && dropRefs === 0) db.prepare('DELETE FROM exams WHERE id = ?').run(DROP);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}
console.log(`\nregistered ${missing.length}, re-pointed ${repoint.length}${DROP && dropRefs === 0 ? `, dropped ${DROP}` : ''}.`);
db.close();
