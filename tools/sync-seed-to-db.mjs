// Bring the live database back in line with the seed banks after a content
// repair, without rebuilding the database and without losing learner progress.
//
// Matching is by course slug + module title + lesson title + a normalised
// prompt. The normal form removes the old "scenario booklet" sentence and
// punctuation, so a question whose prompt was cleaned up still matches the row
// that was imported before the cleanup. A row is only updated when exactly one
// seed question matches it.
//
// Quarantined questions are deleted from the database by the same normalised
// key, because a withheld question must not stay live just because its old
// prompt differed by a trailing sentence.
//
// Usage:
//   node tools/sync-seed-to-db.mjs            # dry run
//   node tools/sync-seed-to-db.mjs --apply    # write the live database
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const QUARANTINE = path.join(ROOT, 'data', 'question-review', 'quarantine.json');
const APPLY = process.argv.includes('--apply');

const norm = (s) => {
  const cleaned = String(s || '')
    .toLowerCase()
    .replace(/the scenario booklet is open (?:in front of|beside) you[^.]*\.?/g, ' ')
    // Authoring filler removed from the seed banks after some courses were
    // already imported. Stripping it here as well lets an old database prompt
    // still match the cleaned question, so the row is updated rather than
    // reported as unmatched.
    .replace(/consider the change window and select the best documented option\.?/g, ' ')
    .replace(/select the option that best matches the documented service behavior and limits\.?/g, ' ')
    .replace(/in one line for the design review\.?/g, ' ')
    .replace(/the note goes out on monday\.?/g, ' ')
    .replace(/the policy has to be checked\.?/g, ' ')
    .replace(/here,?\s*the answer goes into [^.]*\.?/g, ' ')
    .replace(/this reflects the documented microsoft[^.]*\.?/g, ' ')
    .replace(/you need to select the option that correctly addresses this requirement for your tenant\.?/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // The text repair removed repeated sentences from the seed banks after some
  // courses had already been imported, so the database still holds prompts like
  // "The decision has to hold up... The decision has to hold up...". Collapse a
  // repeated sentence before comparing, otherwise those rows never match their
  // cleaned seed question and stay stale forever.
  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const unique = sentences.filter((sentence, i) => sentence.trim() && sentences.findIndex((x) => x.trim() === sentence.trim()) === i);
  return unique.join(' ')
    .replace(/[^a-z0-9+#]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const banks = [];
for (const file of fs.readdirSync(COURSES).filter((f) => f.endsWith('.json'))) {
  banks.push({ file, bank: JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8')) });
}

const db = new DatabaseSync(DB_PATH);
const rows = db.prepare(`
  SELECT c.slug, m.title AS module_title, l.title AS lesson_title,
         q.id, q.position, q.prompt, q.options, q.correct_index, q.correct_indices,
         q.explanation, q.option_reasons, q.difficulty, q.source
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
`).all();
const dbMap = new Map();
for (const row of rows) {
  const key = `${row.slug}\u0000${row.module_title}\u0000${row.lesson_title}\u0000${norm(row.prompt)}`;
  if (!dbMap.has(key)) dbMap.set(key, []);
  dbMap.get(key).push(row);
}

const updates = [];
const unmatched = [];
for (const { file, bank } of banks) {
  for (const mod of bank.modules || []) {
    for (const lesson of mod.lessons || []) {
      for (const q of lesson.questions || []) {
        const key = `${bank.slug}\u0000${mod.title}\u0000${lesson.title}\u0000${norm(q.prompt)}`;
        const list = dbMap.get(key) || [];
        if (list.length !== 1) {
          unmatched.push({ file, module: mod.title, lesson: lesson.title, prompt: q.prompt, matches: list.length });
          continue;
        }
        const row = list[0];
        const multi = Array.isArray(q.correctIndices) && q.correctIndices.length
          ? [...new Set(q.correctIndices.map(Number).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b)
          : [];
        const correctIndex = multi.length ? multi[0] : Number(q.correct);
        const options = JSON.stringify(q.options || []);
        // The seed format labels each reason "Correct:" or "Wrong:" so the
        // authoring tools can check the key. The database and the review view
        // do not need that label - the section headings already say which
        // options are right - so store the sentence only.
        const stripLabel = (r) => String(r)
          .replace(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)\s*[:.\-–—]?\s*/i, '')
          .trim();
        const reasons = JSON.stringify((q.optionReasons || q.r || []).map(stripLabel));
        const correctIndices = multi.length ? JSON.stringify(multi) : '[]';
        const changes = {};
        if (row.prompt !== q.prompt) changes.prompt = q.prompt;
        if (row.options !== options) changes.options = options;
        if (row.correct_index !== correctIndex) changes.correct_index = correctIndex;
        if ((row.correct_indices || null) !== correctIndices) changes.correct_indices = correctIndices;
        if (row.explanation !== (q.explanation || '')) changes.explanation = q.explanation || '';
        if (row.option_reasons !== reasons) changes.option_reasons = reasons;
        if (row.difficulty !== (q.difficulty ?? 3)) changes.difficulty = q.difficulty ?? 3;
        if ((row.source || '') !== (q.source || 'authored')) changes.source = q.source || 'authored';
        if (Object.keys(changes).length) updates.push({ id: row.id, changes, key: `${file} > ${lesson.title}` });
      }
    }
  }
}

// Questions that were withheld in the seed but whose old prompt still exists in
// the database because a text cleanup changed the prompt after import.
const quarantineDeletes = [];
if (fs.existsSync(QUARANTINE)) {
  const items = JSON.parse(fs.readFileSync(QUARANTINE, 'utf8'));
  for (const item of items) {
    const key = `${item.slug}\u0000${item.moduleTitle}\u0000${item.lessonTitle}\u0000${norm(item.question?.prompt)}`;
    const list = dbMap.get(key) || [];
    for (const row of list) quarantineDeletes.push({ id: row.id, prompt: row.prompt });
  }
}

console.log(`seed questions: ${banks.reduce((n, b) => n + (b.bank.modules || []).reduce((m, mod) => m + (mod.lessons || []).reduce((l, lesson) => l + (lesson.questions || []).length, 0), 0), 0)}`);
console.log(`database rows: ${rows.length}`);
console.log(`matched rows to update: ${updates.length}`);
console.log(`unmatched seed questions: ${unmatched.length}`);
console.log(`quarantined rows still in database: ${quarantineDeletes.length}`);
if (unmatched.length) {
  for (const u of unmatched.slice(0, 8)) console.log(`  unmatched ${u.file} > ${u.lesson} (${u.matches} rows): ${String(u.prompt).slice(0, 80)}`);
}
if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to update and delete in the live database.');
  process.exit(0);
}
if (!updates.length && !quarantineDeletes.length) process.exit(0);

console.log('\nBacking up the database...');
const backup = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'backup.mjs')], { cwd: ROOT, encoding: 'utf8' });
process.stdout.write(backup);

const columns = ['prompt', 'options', 'correct_index', 'correct_indices', 'explanation', 'option_reasons', 'difficulty', 'source'];
const updateSql = `UPDATE questions SET ${columns.map((c) => `${c} = ?`).join(', ')} WHERE id = ?`;
const update = db.prepare(updateSql);
const remove = db.prepare('DELETE FROM questions WHERE id = ?');
let updated = 0;
let deleted = 0;
db.exec('BEGIN');
try {
  for (const u of updates) {
    const values = columns.map((c) => (c in u.changes ? u.changes[c] : null));
    // For a partial change, read the row once and write every column, so the
    // statement does not null out fields the repair did not touch.
    if (Object.keys(u.changes).length !== columns.length) {
      const current = db.prepare('SELECT * FROM questions WHERE id = ?').get(u.id);
      for (let i = 0; i < columns.length; i += 1) {
        if (!(columns[i] in u.changes)) values[i] = current[columns[i]];
      }
    }
    update.run(...values, u.id);
    updated += 1;
  }
  for (const d of quarantineDeletes) { remove.run(d.id); deleted += 1; }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\ndatabase rows updated: ${updated}`);
console.log(`quarantined rows deleted: ${deleted}`);
