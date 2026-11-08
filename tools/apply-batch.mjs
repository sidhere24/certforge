// Apply a question batch: node tools/apply-batch.mjs <batch.mjs> <seed/courses/<file>.json>
// Seed stage appends question objects under each lesson keyed by source_key;
// DB stage inserts rows for those same lessons. Both stages are idempotent
// (prompt-dedupe), and additive only — nothing existing is removed or changed.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';

const batchArg = process.argv[2] || 'seed/batches/okta-gap-batch1.mjs';
const fileArg = process.argv[3] || 'seed/courses/okta-ocp.json';

// batch file is a JS module: export const BATCH = {...}
const { BATCH } = await import(pathToFileURL(path.resolve(batchArg)).href);

const FILE = fileArg.endsWith('.json') ? fileArg : `seed/courses/${fileArg}.json`;
const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));

function checkedQuestion(q, where) {
  const prompt = q.prompt ?? q.q;
  const options = Array.isArray(q.options) ? q.options : [];
  const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);
  if (typeof prompt !== 'string' || prompt.trim() === '') throw new Error(`${where}: missing prompt`);
  if (options.length < 2) throw new Error(`${where}: needs >=2 options`);
  if (!Number.isInteger(correct) || correct < 0 || correct >= options.length) throw new Error(`${where}: bad correct`);
  const difficulty = Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5 ? q.difficulty : 3;
  if ((q.optionReasons || []).length !== options.length) throw new Error(`${where}: optionReasons must match options`);
  return { prompt, options, correct, difficulty };
}

const byKey = new Map();
for (const mod of data.modules || []) for (const les of mod.lessons || []) {
  byKey.set(les.source_key, les);
}

let added = 0;
for (const [key, items] of Object.entries(BATCH)) {
  const les = byKey.get(key);
  if (!les) throw new Error(`seed: no lesson with source_key ${key}`);
  les.questions = les.questions || [];
  for (const q of items) {
    const v = checkedQuestion(q, `batch ${key}`);
    if (les.questions.some((x) => x.prompt === v.prompt)) continue;
    les.questions.push({
      prompt: v.prompt,
      options: v.options,
      correct: v.correct,
      difficulty: v.difficulty,
      explanation: q.explanation || '',
      optionReasons: q.optionReasons || [],
      source: q.source || '',
    });
    added++;
  }
}
console.log('added to seed:', added);
fs.writeFileSync(FILE, JSON.stringify(data, null, 2) + '\n');

const db = new DatabaseSync('data/lms.db');
db.exec('PRAGMA foreign_keys = ON');
let dbAdded = 0;
const lessonId = db.prepare('SELECT id FROM lessons WHERE source_key = ? ORDER BY id LIMIT 1');
const exists = db.prepare('SELECT id FROM questions WHERE lesson_id = ? AND prompt = ?');
const maxPos = db.prepare('SELECT COALESCE(MAX(position),0) m FROM questions WHERE lesson_id = ?');
const ins = db.prepare(`INSERT INTO questions(lesson_id, position, prompt, options, correct_index, correct_indices, difficulty, explanation, option_reasons, source, topic)
  VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
for (const [key, items] of Object.entries(BATCH)) {
  const row = lessonId.get(key);
  if (!row) { console.log('DB: no lesson for', key); continue; }
  let pos = maxPos.get(row.id).m;
  for (const q of items) {
    if (exists.get(row.id, q.prompt)) continue;
    pos += 1;
    ins.run(row.id, pos, q.prompt, JSON.stringify(q.options), q.correct, JSON.stringify([]), q.difficulty,
      q.explanation || '', JSON.stringify(q.optionReasons || []), q.source || '', key);
    dbAdded++;
  }
}
console.log('added to live DB:', dbAdded);
