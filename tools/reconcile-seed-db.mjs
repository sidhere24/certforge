// ===========================================================================
//  Reconcile the live database against the content files.
//
//  Three long-standing problems this resolves:
//    1. DRIFT   - DB correct_index (or options) differ from the seed file. The
//                 seed is treated as authoritative ONLY when that seed question
//                 passes the alignment check (its Correct-labelled reason sits on
//                 the keyed option). A question whose seed fails is reported and
//                 left alone; propagating it would move a known-bad key into the
//                 live database.
//    2. STALE   - DB rows whose prompt no longer exists in any content file.
//    3. DUPLICATE - the same prompt authored in more than one content file.
//
//  Usage:
//    node tools/reconcile-seed-db.mjs                  # report only
//    node tools/reconcile-seed-db.mjs --write          # apply drift fixes
//    node tools/reconcile-seed-db.mjs --write --delete-stale
//    node tools/reconcile-seed-db.mjs --json=out.json
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const DB_PATH = process.env.LMS_DB_PATH || path.join(ROOT, 'data', 'lms.db');
const WRITE = process.argv.includes('--write');
const DELETE_STALE = process.argv.includes('--delete-stale');
const JSON_OUT = (process.argv.find((a) => a.startsWith('--json=')) || '').split('=')[1] || '';

const LABEL = /^(incorrect|correct|right|wrong|true|false)(?=\s*[:.,]\s|\s+[-–—]\s|\s*$)/i;
const isCorrectLabel = (l) => l === 'correct' || l === 'right' || l === 'true';
const STRIP = /^(incorrect|correct|right|wrong|true|false)\s*[:.,\-–—]\s*/i;

const labelOf = (r) => { const m = String(r).trim().match(LABEL); return m ? m[1].toLowerCase() : ''; };

// Does this seed question's own reason agree with its key?
function seedSelfConsistent(q) {
  const reasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
  if (!reasons.length) return { ok: true, why: 'no reasons to check' };
  const labels = reasons.map(labelOf);
  const marked = labels.map((l, i) => (isCorrectLabel(l) ? i : -1)).filter((i) => i >= 0);
  const multi = Array.isArray(q.correctIndices) ? q.correctIndices.filter((n) => Number.isInteger(n)).sort((a, b) => a - b) : [];
  // A multi-response item legitimately carries several Correct-labelled reasons.
  // Treating that as a defect reported 40 phantom failures on 2026-11-24.
  if (multi.length > 1) {
    const same = marked.length === multi.length && marked.every((v, i) => v === multi[i]);
    return same ? { ok: true, why: 'multi-answer, consistent' } : { ok: false, why: `correctIndices [${multi}] vs correct labels [${marked}]` };
  }
  const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (!marked.length && !labels.some(Boolean)) return { ok: true, why: 'unlabelled prose' };
  if (marked.length !== 1) return { ok: false, why: `${marked.length} correct-labelled reasons` };
  if (marked[0] !== key) return { ok: false, why: `reason marks ${String.fromCharCode(65 + marked[0])}, key marks ${String.fromCharCode(65 + key)}` };
  return { ok: true, why: 'consistent' };
}

// prompt -> seed question (+ which file it came from, + duplicate count)
const seed = new Map();
const duplicates = new Map();
for (const f of fs.readdirSync(COURSES).filter((n) => n.endsWith('.json'))) {
  let def;
  try { def = JSON.parse(fs.readFileSync(path.join(COURSES, f), 'utf8')); } catch { continue; }
  for (const mod of def.modules || []) for (const lesson of mod.lessons || []) for (const q of lesson.questions || []) {
    const prompt = String(q.prompt ?? q.q ?? '');
    if (!prompt) continue;
    if (seed.has(prompt)) {
      if (!duplicates.has(prompt)) duplicates.set(prompt, [seed.get(prompt).file]);
      duplicates.get(prompt).push(f);
    } else {
      seed.set(prompt, { q, file: f, lesson: lesson.title || '' });
    }
  }
}

const db = new DatabaseSync(DB_PATH);
const rows = db.prepare('SELECT id, prompt, options, correct_index, explanation, option_reasons FROM questions ORDER BY id').all();

const drift = [];
const stale = [];
const skipped = [];

for (const r of rows) {
  const hit = seed.get(r.prompt);
  if (!hit) { stale.push(r); continue; }
  const { q, file } = hit;
  const key = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  const wantOptions = JSON.stringify(q.options || []);
  if (key === r.correct_index && wantOptions === r.options) continue;

  const check = seedSelfConsistent(q);
  if (!check.ok) { skipped.push({ row: r, file, why: check.why }); continue; }

  const reasons = Array.isArray(q.optionReasons) && q.optionReasons.length === (q.options || []).length
    ? JSON.stringify(q.optionReasons.map((x) => String(x).replace(STRIP, '').trim()))
    : '[]';
  drift.push({ id: r.id, prompt: r.prompt, from: r.correct_index, to: key, file, options: wantOptions, explanation: q.explanation || '', reasons });
}

console.log(`seed questions: ${seed.size} | db questions: ${rows.length}`);
console.log(`drift (key/options differ) : ${drift.length}`);
console.log(`  ...of which skipped      : ${skipped.length}  (seed fails its own alignment check)`);
console.log(`stale rows (prompt absent) : ${stale.length}`);
console.log(`duplicate prompts          : ${duplicates.size}`);

if (duplicates.size) {
  console.log('\nDUPLICATE PROMPTS — one must be removed or rewritten:\n');
  for (const [prompt, files] of [...duplicates].slice(0, 20)) {
    console.log(`  ${prompt.slice(0, 70)}`);
    console.log(`     ${files.join('  +  ')}`);
  }
}

if (skipped.length) {
  console.log('\nSKIPPED DRIFT — the content file itself is inconsistent, so it is not propagated:\n');
  for (const s of skipped.slice(0, 12)) console.log(`  #${s.row.id} ${s.row.prompt.slice(0, 60)}\n     ${s.file}: ${s.why}`);
}

if (!WRITE) {
  if (JSON_OUT) fs.writeFileSync(path.join(ROOT, JSON_OUT), JSON.stringify({ drift, stale: stale.map((r) => r.id), duplicates: [...duplicates] }, null, 1), 'utf8');
  console.log('\nDry run. Add --write (and --delete-stale to remove orphaned rows).\n');
  process.exit(0);
}

const upd = db.prepare('UPDATE questions SET options = ?, correct_index = ?, explanation = ?, option_reasons = ? WHERE id = ?');
db.exec('BEGIN IMMEDIATE');
try {
  for (const d of drift) upd.run(d.options, d.to, d.explanation, d.reasons, d.id);
  let deleted = 0;
  if (DELETE_STALE) {
    const del = db.prepare('DELETE FROM questions WHERE id = ?');
    for (const r of stale) { del.run(r.id); deleted += 1; }
  }
  db.exec('COMMIT');
  console.log(`\nupdated ${drift.length} drifted question(s)`);
  console.log(`deleted ${deleted} stale row(s)${DELETE_STALE ? '' : ' (use --delete-stale)'}`);
} catch (e) {
  db.exec('ROLLBACK');
  console.error('rolled back:', e.message);
  process.exit(1);
}
db.close();
