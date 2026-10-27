// Bring the live exam registry in step with the catalogue, but only for exams
// that have a blueprint contract.
//
// WHY
//   The registry is not the catalogue: an exam is registered only when
//   `seed/raw/EXAM_CONTRACTS.json` records its published blueprint. That is what
//   keeps every "current exam" page backed by a vendor document instead of an
//   assumption. The catalogue also names 16 entries that are deliberately not
//   registered: two aliases (AI-900 -> MS-AI-901, CCNA-200-301 -> CCNA) and 14
//   exams whose courses are published but whose contract has not been authored
//   yet. Each is marked `registered: false` with its reason.
//
// WHAT IT DOES
//   1. Inserts a catalogue exam that has a contract and is not registered yet.
//   2. For a live course with no exam, resolves the exam named by its seed file
//      and sets it - but only when that exam is registered.
//   3. Deletes the duplicate exam named by --drop-duplicate, but only when no
//      table references it.
//   4. Removes a registered exam that the catalogue marks `registered: false`
//      and no contract backs, returning its course to the unregistered state.
//      Anything else that points at it (content, learner history) keeps it.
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
const contracts = JSON.parse(fs.readFileSync(path.join('seed', 'raw', 'EXAM_CONTRACTS.json'), 'utf8'));
const contracted = new Set(Object.keys(contracts));
const coursesDir = path.join('seed', 'courses');

const registered = new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
const aliases = catalog.filter((e) => e.registered === false).map((e) => e.id);
const missing = catalog.filter((e) => e.registered !== false && !registered.has(e.id) && contracted.has(e.id));
const noContract = catalog.filter((e) => e.registered !== false && !registered.has(e.id) && !contracted.has(e.id));

console.log(`catalogue entries: ${catalog.length}`);
console.log(`excluded in the catalogue: ${aliases.length}`);
console.log(`exams to register: ${missing.length}`);
for (const e of missing) console.log(`  ${e.id}: ${e.name}`);
if (noContract.length) {
  console.log(`not registered because no contract exists (${noContract.length}):`);
  for (const e of noContract) console.log(`  ${e.id}: ${e.name}`);
}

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

// The other direction of the same invariant. An exam registered by an earlier
// run, before the contract rule existed, is not backed by a blueprint. The
// catalogue now marks each one `registered: false`; this removes the registry row
// and returns its course to the unregistered state. A row that something other
// than a course points at is reported and kept, because deleting it would orphan
// learner history or content.
const stale = [...registered].filter((id) => {
  const entry = catalog.find((e) => e.id === id);
  return entry && entry.registered === false && !contracted.has(id);
});
const staleRefs = new Map();
for (const id of stale) {
  let refs = 0;
  const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all().map((r) => r.name);
  for (const t of tables) {
    // courses is cleared below. exam_domains is derived from the courses and is
    // rebuilt by tools/build-exam-domains.mjs, so it does not pin an exam.
    if (t === 'courses' || t === 'exam_domains') continue;
    const cols = db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
    if (!cols.includes('exam_id')) continue;
    refs += db.prepare(`SELECT COUNT(*) AS n FROM ${t} WHERE exam_id = ?`).get(id).n;
  }
  staleRefs.set(id, refs);
}
const removable = stale.filter((id) => staleRefs.get(id) === 0);
console.log(`\nregistered but not backed by a contract: ${stale.length}`);
for (const id of stale) {
  const courses = db.prepare('SELECT slug FROM courses WHERE exam_id = ?').all(id).map((r) => r.slug);
  console.log(`  ${id}: ${courses.length} course(s)${staleRefs.get(id) ? `, ${staleRefs.get(id)} other reference(s), kept` : ''}`);
  for (const s of courses) console.log(`    ${s} -> (no exam)`);
}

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
  // Clear the course's exam before removing the row so the result does not
  // depend on the foreign-key pragma being on.
  const clearExam = db.prepare('UPDATE courses SET exam_id = NULL WHERE exam_id = ?');
  for (const id of removable) {
    clearExam.run(id);
    db.prepare('DELETE FROM exams WHERE id = ?').run(id);
  }
  if (DROP && dropRefs === 0) db.prepare('DELETE FROM exams WHERE id = ?').run(DROP);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}
console.log(`\nregistered ${missing.length}, re-pointed ${repoint.length}, unregistered ${removable.length}`
  + `${DROP && dropRefs === 0 ? `, dropped ${DROP}` : ''}.`);
db.close();
