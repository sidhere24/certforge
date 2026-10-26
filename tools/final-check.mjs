// The end-to-end check.
//
// Everything that has to be true before the site can be called finished:
// the content gate, the strict validator, the gold measure, the duplicate
// scan, the case studies, the database consistency, the live pages, the
// blueprint of record, and the answer-key gate (which can fail the run).
//
// Usage: node tools/final-check.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');

function run(cmd, args, opts = {}) {
  try {
    return execFileSync(cmd, args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e9, ...opts });
  } catch (e) {
    return (e.stdout || '') + (e.stderr || '');
  }
}

const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.') && !f.includes('.pristine.')).sort();

console.log('=== 1. the teaching gate (every lesson) ===');
const gate = run(process.execPath, ['tools/check-teaching-content.mjs']);
const gateLine = (gate.match(/lessons checked:.*/) || ['(no summary)'])[0];
console.log(`  ${gateLine.trim()}`);

console.log('\n=== 2. the strict validator (every course file) ===');
const val = run(process.execPath, ['tools/validate-content.mjs', '--all', '--strict']);
const valLines = (val.split('\n').filter((l) => /Result:|NOT SAFE/.test(l)).slice(-2) || []).map((l) => `  ${l.trim()}`);
console.log(valLines.join('\n') || '  (no summary line)');
const failing = (val.split('\n').filter((l) => /^\s*\[FAIL\]/.test(l)).map((l) => l.trim()));
if (failing.length) console.log(`  files with blocking errors: ${[...new Set(failing)].join(', ')}`);

console.log('\n=== 3. the gold measure ===');
const gold = run(process.execPath, ['tools/gold-check.mjs', '--all']);
const goldLines = gold.split('\n').filter((l) => /GOLD|at gold|below gold/i.test(l)).slice(-3);
console.log(goldLines.map((l) => `  ${l.trim()}`).join('\n') || '  (no summary)');

console.log('\n=== 4. duplicated options, anywhere ===');
const dup = run(process.execPath, ['tools/scan-duplicate-options.mjs']);
console.log(`  ${(dup.split('\n').filter((l) => /duplicated options|question\(s\)/.test(l)).pop() || '').trim()}`);

console.log('\n=== 5. the case studies ===');
const cs = run(process.execPath, ['tools/check-case-studies.mjs']);
console.log(`  ${(cs.match(/case studies:.*/) || ['(no summary)'])[0].trim()}`);

console.log('\n=== 6. the database ===');
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
const q = (sql) => db.prepare(sql).get();
console.log(`  courses: ${q('SELECT COUNT(*) n FROM courses').n} (published ${q('SELECT COUNT(*) n FROM courses WHERE published = 1').n})`);
console.log(`  lessons: ${q('SELECT COUNT(*) n FROM lessons').n}`);
console.log(`  questions: ${q('SELECT COUNT(*) n FROM questions').n}`);
console.log(`  flashcards: ${q('SELECT COUNT(*) n FROM flashcards').n}`);
console.log(`  labs: ${q('SELECT COUNT(*) n FROM lesson_labs').n}`);
console.log(`  exams: ${q('SELECT COUNT(*) n FROM exams').n} | with a vendor: ${q("SELECT COUNT(*) n FROM exams WHERE vendor <> 'Other'").n}`);
console.log(`  exam domains: ${q('SELECT COUNT(*) n FROM exam_domains').n} | with a weight: ${q('SELECT COUNT(*) n FROM exam_domains WHERE weight IS NOT NULL').n}`);
console.log(`  lessons with a video: ${q("SELECT COUNT(*) n FROM lessons WHERE video_url IS NOT NULL AND video_url <> ''").n}`);
console.log(`  lessons with a source key: ${q("SELECT COUNT(*) n FROM lessons WHERE source_key IS NOT NULL AND source_key <> ''").n}`);
const broken = q('SELECT COUNT(*) n FROM questions q JOIN lessons l ON l.id=q.lesson_id WHERE q.correct_index < 0 OR q.correct_index > 3').n;
console.log(`  questions with an out-of-range answer index: ${broken}`);
db.close();

console.log('\n=== 7. the live site ===');
const SITE = process.env.SITE_URL || 'http://127.0.0.1:3000';
for (const url of ['/', '/catalog', '/vendors', '/lessons/760', '/lessons/760/quiz', '/practice/SC-300', '/flashcards', '/exam', '/progress']) {
  const out = run('curl', ['-s', '-o', 'NUL', '-w', '%{http_code}', `${SITE}${url}`], { shell: true });
  const code = String(out).trim().split('\n').pop();
  console.log(`  ${String(code).padStart(3)}  ${url}`);
}

console.log('\n=== 8. the blueprint of record ===');
const bp = run(process.execPath, ['tools/check-blueprint.mjs']);
const bpLines = bp.split('\n').filter((l) => /checked against|contract domain|weight drift|no contract/.test(l));
console.log(bpLines.map((l) => `  ${l.trim()}`).join('\n') || '  (no summary)');

console.log('\n=== 9. question consistency (the answer-key gate) ===');
const consistency = spawnSync(process.execPath, ['tools/check-question-consistency.mjs'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1e9 });
const consistencyOut = `${consistency.stdout || ''}${consistency.stderr || ''}`;
const consistencyLines = consistencyOut.split('\n').filter((l) => /checked |blocking consistency/.test(l));
console.log(consistencyLines.map((l) => `  ${l.trim()}`).join('\n') || '  (no summary)');
if (consistency.status !== 0) {
  // A learner must never meet a prompt that asks for two answers behind a
  // single-answer key, so this is the one section that fails the whole run.
  process.exitCode = 1;
  for (const line of consistencyOut.split('\n').filter((l) => /^\s{2}\S/.test(l)).slice(0, 20)) {
    console.log(`  ${line.trim()}`);
  }
}

