// Take the questions Gemini wrote and put them into the bank.
//
// The prompts in docs/gemini-prompts/ ask for a JSON object per examination.
// Drop what comes back into data/inbox/<EXAM-ID>.json and run this.
//
//   node tools/ingest-gemini.mjs                (every file in the inbox)
//   node tools/ingest-gemini.mjs OKTA-OCA      (one file)
//
// It places the questions by the lesson source key the prompt asked for, and
// it refuses anything it cannot place or cannot check. It writes the bank; it
// does not publish it. Publishing is a separate step, on purpose.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\//, '')), '..');
const INBOX = path.join(ROOT, 'data', 'inbox');
const COURSES = path.join(ROOT, 'seed', 'courses');

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!fs.existsSync(INBOX)) {
  console.log(`  no inbox at ${INBOX}`);
  process.exit(0);
}
const files = fs.readdirSync(INBOX).filter((f) => f.endsWith('.json')).sort()
  .filter((f) => !only.length || only.includes(path.basename(f, '.json')));

if (!files.length) {
  console.log('  nothing to ingest');
  process.exit(0);
}

const report = [];

for (const file of files) {
  let payload;
  try { payload = JSON.parse(fs.readFileSync(path.join(INBOX, file), 'utf8')); }
  catch (e) { console.log(`${file}: not valid JSON (${e.message.slice(0, 60)})`); continue; }

  // Two shapes are accepted: the object the prompt asks for, and the flat
  // array that came out of an earlier session.
  const questions = Array.isArray(payload) ? payload : (payload.questions || []);
  const exam = payload.exam || path.basename(file, '.json');
  const slug = payload.slug;

  if (!questions.length) { console.log(`${file}: no questions in it`); continue; }

  // The bank to write into: the course file whose exam code is this one.
  // The file is named after the slug, not the exam code, so the banks are
  // indexed by the code they carry inside.
  let bankFile = null;
  for (const candidate of fs.readdirSync(COURSES)) {
    if (!candidate.endsWith('.json')) continue;
    try {
      const def = JSON.parse(fs.readFileSync(path.join(COURSES, candidate), 'utf8'));
      if (def.exam === exam) { bankFile = candidate; break; }
      if (slug && def.slug === slug) { bankFile = candidate; break; }
    } catch { /* not a bank */ }
  }
  if (!bankFile) {
    console.log(`${file}: no bank file for "${exam}"${slug ? ` (${slug})` : ''}`);
    report.push({ file, exam, placed: 0, refused: questions.length, why: 'no bank file' });
    continue;
  }
  const bankPath = path.join(COURSES, bankFile);
  const bank = JSON.parse(fs.readFileSync(bankPath, 'utf8'));

  const lessons = new Map();
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) lessons.set(l.source_key, l);
  }

  let placed = 0;
  let refused = 0;
  const spread = {};
  const seen = new Set();
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        seen.add(String(q.prompt || q.p || '').replace(/\s+/g, ' ').trim().toLowerCase());
      }
    }
  }

  for (const q of questions) {
    const key = q.k || q.source_key;
    const lesson = key ? lessons.get(key) : null;
    if (!lesson) { refused += 1; continue; }
    const prompt = String(q.p || q.prompt || '').trim();
    if (!prompt || !Array.isArray(q.o || q.options) || (q.o || q.options).length < 2) { refused += 1; continue; }
    const normalised = prompt.replace(/\s+/g, ' ').trim().toLowerCase();
    if (seen.has(normalised)) { refused += 1; continue; }
    seen.add(normalised);

    const reasons = (q.r || q.optionReasons || []).map((r) => String(r || '').trim());
    const options = (q.o || q.options).map((o) => String(o).trim());
    const raw = q.c != null ? q.c : q.correct;
    // A multiple-response question carries the first correct index in
    // "correct" and the whole list in "correctIndices".
    const multiple = Array.isArray(raw);
    const correct = multiple ? raw.map(Number) : raw;
    for (const c of (multiple ? correct : [correct])) {
      spread[c] = (spread[c] || 0) + 1;
    }
    const question = {
      prompt,
      options,
      correct: multiple ? correct[0] : correct,
      difficulty: q.d ?? q.difficulty ?? 3,
      explanation: String(q.e || q.explanation || '').trim(),
      optionReasons: reasons,
      source: String(q.s || q.source || '').trim(),
    };
    if (multiple) question.correctIndices = correct;
    lesson.questions = lesson.questions || [];
    lesson.questions.push(question);
    placed += 1;
  }

  if (!placed) { console.log(`${file}: nothing placed (${refused} refused)`); report.push({ file, exam, placed: 0, refused, why: 'nothing placed' }); continue; }

  fs.writeFileSync(bankPath, `${JSON.stringify(bank, null, 2)}\n`);
  const total = Object.values(spread).reduce((a, b) => a + b, 0);
  const worst = total ? Math.max(...Object.values(spread)) / total : 1;
  console.log(`${file}: ${placed} placed, ${refused} refused -> ${bankFile}`);
  console.log(`   the new key spread is ${Object.entries(spread).map(([k, v]) => `${k}:${v}`).join(' ')} (the worst slot holds ${(worst * 100).toFixed(0)}%)`);
  report.push({ file, exam, placed, refused, spread });
}

// The gates, on every bank that was touched.
const touched = [...new Set(report.filter((r) => r.placed).map((r) => r.file))];
if (touched.length) {
  console.log('\n  the gates:');
  for (const t of touched) {
    const bankFile = t.replace(/\.json$/, '');
    const v = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'validate-content.mjs'), path.join(COURSES, bankFile)], { encoding: 'utf8' });
    const verdict = /Result: OK/.test(v.stdout) ? 'validator OK' : 'VALIDATOR FAILED';
    const t2 = spawnSync(process.execPath, [path.join(ROOT, 'tools', 'check-teaching-content.mjs'), `--file=${path.join(COURSES, bankFile)}`], { encoding: 'utf8' });
    const teaching = /failing: 0/.test(t2.stdout) ? 'teaching pass' : 'TEACHING FAILED';
    console.log(`   ${bankFile}: ${verdict}, ${teaching}`);
    if (/FAILED/.test(verdict + teaching)) {
      console.log('   the bank is written but it does not pass: it must not be published until it does');
    }
  }
}
console.log('\n  to publish what passed: node tools/publish-pending.mjs');
