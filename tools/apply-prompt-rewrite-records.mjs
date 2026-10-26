// Publish the repaired questions whose prompt text itself changed.
//
// tools/sync-seed-to-db.mjs matches a seed question to its database row by a
// normalised prompt, so it can follow a cleanup that only deletes filler. It
// cannot follow a rewrite that adds "Select two." or replaces a stub prompt.
// Those items are recorded in docs/audit/*-repair*.json with their old and new
// text, so this tool uses the old prompt to find the row and writes the current
// seed question into it.
//
// It refuses to write if a row is missing (the question may be seed-only) or if
// the old prompt matches more than one row. Rows already holding the new prompt
// are left alone.
//
// Usage:
//   node tools/apply-prompt-rewrite-records.mjs            # dry run
//   node tools/apply-prompt-rewrite-records.mjs --apply    # write
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const APPLY = process.argv.includes('--apply');

const RECORDS = [
  'docs/audit/flagged-item-repair.json',
  'docs/audit/weak-candidate-repair.json',
  'docs/audit/other-transposition-repair.json',
  'docs/audit/scratch-repair-record.json',
  'docs/audit/meta-text-repair.json',
  'docs/audit/sweep-defect-repair.json',
];

// Same normal form as tools/sync-seed-to-db.mjs, so either tool finds the same
// row for the same question.
const norm = (s) => {
  const cleaned = String(s || '')
    .toLowerCase()
    .replace(/the scenario booklet is open (?:in front of|beside) you[^.]*\.?/g, ' ')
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
  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const unique = sentences.filter((sentence, i) => sentence.trim() && sentences.findIndex((x) => x.trim() === sentence.trim()) === i);
  return unique.join(' ')
    .replace(/[^a-z0-9+#]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

const stripLabel = (r) => String(r)
  .replace(/^(correct|right|true|wrong|incorrect|false)(?=\s*[:.\-–—]\s|\s*$)\s*[:.\-–—]?\s*/i, '')
  .trim();

// Load the seed banks once.
const seed = new Map();
for (const file of fs.readdirSync(path.join(ROOT, 'seed', 'courses')).filter((f) => f.endsWith('.json'))) {
  const bank = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'courses', file), 'utf8'));
  for (const m of bank.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) {
    seed.set(`${bank.slug}\u0000${m.title}\u0000${l.title}\u0000${norm(q.prompt)}`, { file, slug: bank.slug, module: m.title, lesson: l.title, q });
  }
}

// Collect unique prompt rewrites from every record file.
const rewrites = [];
const seen = new Set();
for (const file of RECORDS) {
  if (!fs.existsSync(path.join(ROOT, file))) continue;
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
  const items = data.items || data.itemFixes || [];
  for (const item of items) {
    if (!item.before || !item.after) continue;
    const beforePrompt = item.before.prompt;
    const afterPrompt = item.after.prompt || beforePrompt;
    if (!beforePrompt || norm(beforePrompt) === norm(afterPrompt)) continue;
    const key = `${item.file}\u0000${norm(beforePrompt)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    rewrites.push({ file: item.file, beforePrompt, afterPrompt });
  }
}

const db = new DatabaseSync(DB_PATH);
const rows = db.prepare(`
  SELECT c.slug, m.title AS module_title, l.title AS lesson_title,
         q.id, q.prompt, q.options, q.correct_index, q.correct_indices,
         q.explanation, q.option_reasons
    FROM questions q
    JOIN lessons l ON l.id = q.lesson_id
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
`).all();
const byOld = new Map();
const byNew = new Map();
for (const row of rows) {
  const base = `${row.slug}\u0000${row.module_title}\u0000${row.lesson_title}`;
  const oldKey = `${base}\u0000${norm(row.prompt)}`;
  if (!byOld.has(oldKey)) byOld.set(oldKey, []);
  byOld.get(oldKey).push(row);
  byNew.set(oldKey, row);
}
const slugOf = (file) => {
  const bank = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'courses', file), 'utf8'));
  return bank.slug;
};

const plan = [];
const skipped = [];
const failures = [];
for (const rewrite of rewrites) {
  const slug = slugOf(rewrite.file);
  const item = [...seed.values()].find((s) => s.file === rewrite.file && s.slug === slug && norm(s.q.prompt) === norm(rewrite.afterPrompt));
  if (!item) { failures.push(`${rewrite.file}: no seed item for the new prompt "${rewrite.afterPrompt.slice(0, 80)}"`); continue; }
  const oldKey = `${item.slug}\u0000${item.module}\u0000${item.lesson}\u0000${norm(rewrite.beforePrompt)}`;
  const matches = byOld.get(oldKey) || [];
  if (!matches.length) {
    // Already updated, or the question never had a database row.
    skipped.push(`${rewrite.file} | ${rewrite.beforePrompt.slice(0, 70)}`);
    continue;
  }
  if (matches.length !== 1) { failures.push(`${rewrite.file}: old prompt matches ${matches.length} rows`); continue; }
  const row = matches[0];
  const q = item.q;
  const multi = Array.isArray(q.correctIndices) && q.correctIndices.length
    ? [...new Set(q.correctIndices.map(Number).filter((n) => Number.isInteger(n)))].sort((a, b) => a - b)
    : [];
  const desired = {
    prompt: q.prompt,
    options: JSON.stringify(q.options || []),
    correct_index: multi.length ? multi[0] : Number(q.correct),
    correct_indices: multi.length ? JSON.stringify(multi) : '[]',
    explanation: q.explanation || '',
    option_reasons: JSON.stringify((q.optionReasons || q.r || []).map(stripLabel)),
  };
  const changes = Object.entries(desired).filter(([k, v]) => row[k] !== v).map(([k]) => k);
  plan.push({ file: rewrite.file, id: row.id, changes, desired, oldPrompt: row.prompt, newPrompt: q.prompt });
}

if (failures.length) {
  console.error('REFUSING TO WRITE:');
  for (const f of failures) console.error('  ' + f);
  process.exit(1);
}

console.log(`rewrites found: ${rewrites.length}`);
console.log(`rows to update: ${plan.filter((p) => p.changes.length).length}`);
for (const p of plan) {
  console.log(`  ${p.file} | row ${p.id} | ${p.changes.length ? p.changes.join(',') : 'already current'}`);
}
console.log(`rows not found (already current or seed-only): ${skipped.length}`);
if (!APPLY) { console.log('\nDry run. Re-run with --apply to write.'); process.exit(0); }

const backup = execFileSync(process.execPath, ['tools/backup.mjs'], { encoding: 'utf8' });
process.stdout.write(backup);

const update = db.prepare(`
  UPDATE questions
     SET prompt = ?, options = ?, correct_index = ?, correct_indices = ?,
         explanation = ?, option_reasons = ?
   WHERE id = ?
`);
db.exec('BEGIN');
try {
  for (const p of plan) {
    if (!p.changes.length) continue;
    update.run(p.desired.prompt, p.desired.options, p.desired.correct_index, p.desired.correct_indices, p.desired.explanation, p.desired.option_reasons, p.id);
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`updated ${plan.filter((p) => p.changes.length).length} row(s)`);
