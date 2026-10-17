// ===========================================================================
//  Write authored per-option notes into the seed course files.
//
//  The notes are authored in seed/option-reasons/<course>.json (one entry per
//  question, keyed by a unique prompt prefix) and injected here into
//  seed/courses/<course>.json as the "optionReasons" field the seeder and
//  tools/resync-questions.mjs already understand.
//
//  This is deliberately a separate step from authoring: it means the notes can
//  be reviewed as prose before any JSON is touched, and it means the JSON
//  plumbing (escaping, ordering, dropping stale keys) is never done by hand.
//
//  Refused, never guessed:
//    * a key that matches no question, or more than one
//    * a reason list whose length is not the option count
//    * a list with no "Correct:" entry, or more than one
//    * a "Correct:" entry that does not sit at the stored answer index
//      - the single worst content bug possible, because it teaches the wrong
//        answer with full confidence
//
//  Usage:
//      node tools/set-option-reasons.mjs                 # check every file
//      node tools/set-option-reasons.mjs --write         # write the seed files
//      node tools/set-option-reasons.mjs az-900.json     # one file, check it
//
//  Read-only unless --write is passed.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SEED = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'seed');
const SRC_DIR = path.join(SEED, 'option-reasons');
const COURSES_DIR = path.join(SEED, 'courses');
const WRITE = process.argv.includes('--write');
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));

if (!fs.existsSync(SRC_DIR)) {
  console.error(`No authored notes found at ${SRC_DIR}`);
  process.exit(2);
}

const files = fs.readdirSync(SRC_DIR).filter((f) => f.endsWith('.json')).sort();
const selected = only.length ? files.filter((f) => only.includes(f)) : files;

if (!selected.length) {
  console.error(`No authored note file matched: ${only.join(', ')}`);
  process.exit(2);
}

let problems = 0;
let totalInjected = 0;

for (const f of selected) {
  const src = JSON.parse(fs.readFileSync(path.join(SRC_DIR, f), 'utf8'));
  const courseFile = src.course || f;
  const coursePath = path.join(COURSES_DIR, courseFile);

  if (!fs.existsSync(coursePath)) {
    console.log(`\n${f}  ->  seed/courses/${courseFile}  MISSING COURSE FILE`);
    problems++;
    continue;
  }

  const raw = fs.readFileSync(coursePath, 'utf8');
  const def = JSON.parse(raw);

  // Flatten in file order so a prefix cannot silently match a question in a
  // different lesson than intended.
  const flat = [];
  for (const m of def.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) flat.push({ q, lesson: l.title, module: m.title });
    }
  }

  const entries = Object.entries(src.reasons || {});
  const issues = [];
  let injected = 0;
  let already = 0;

  for (const [key, reasons] of entries) {
    const matches = flat.filter(({ q }) => String(q.prompt || '').startsWith(key));

    if (matches.length === 0) { issues.push(`NO MATCH   "${key}"`); continue; }
    if (matches.length > 1) {
      issues.push(`AMBIGUOUS  "${key}" matches ${matches.length} questions`);
      continue;
    }

    const { q, lesson } = matches[0];
    const options = Array.isArray(q.options) ? q.options : [];
    const correct = Number.isInteger(q.correct) ? q.correct : Number(q.correct_index);

    if (!Array.isArray(reasons) || reasons.length !== options.length) {
      issues.push(`LENGTH     "${key}" has ${Array.isArray(reasons) ? reasons.length : 'no'} notes for ${options.length} options`);
      continue;
    }
    if (reasons.some((r) => !String(r || '').trim())) {
      issues.push(`BLANK      "${key}" has an empty note`);
      continue;
    }

    const correctAt = reasons.findIndex((r) => /^correct:\s*/i.test(String(r)));
    const correctCount = reasons.filter((r) => /^correct:\s*/i.test(String(r))).length;
    if (correctCount !== 1) {
      issues.push(`CORRECT    "${key}" has ${correctCount} "Correct:" notes; exactly one is required`);
      continue;
    }
    if (correctAt !== correct) {
      const L = 'ABCDEFGH';
      issues.push(`WRONG SLOT "${key}" puts Correct: at ${L[correctAt]} but the stored answer is ${L[correct]}`);
      continue;
    }
    if (reasons.some((r) => !/^(correct|wrong):\s*/i.test(String(r)))) {
      issues.push(`PREFIX     "${key}" has a note without a Correct:/Wrong: prefix`);
      continue;
    }

    const current = JSON.stringify(q.optionReasons || []);
    if (current === JSON.stringify(reasons)) { already++; injected++; continue; }

    q.optionReasons = reasons;
    injected++;
    void lesson;
  }

  const missing = flat.filter(({ q }) => {
    const opts = Array.isArray(q.options) ? q.options.length : 0;
    const r = Array.isArray(q.optionReasons) ? q.optionReasons : [];
    return !(r.length === opts && r.every((x) => String(x || '').trim()));
  });

  console.log(`\n${f}  ->  seed/courses/${courseFile}`);
  console.log(`  questions in file   : ${flat.length}`);
  console.log(`  authored entries    : ${entries.length}`);
  console.log(`  notes to write      : ${injected - already}`);
  console.log(`  already in place    : ${already}`);
  console.log(`  questions still bare: ${missing.length}`);
  for (const i of issues) console.log(`  ! ${i}`);
  for (const { q, lesson } of missing.slice(0, 12)) {
    console.log(`    bare: [${lesson}] ${String(q.prompt).slice(0, 64)}`);
  }
  if (missing.length > 12) console.log(`    ... and ${missing.length - 12} more`);
  problems += issues.length;
  totalInjected += injected;

  if (WRITE && !issues.length) {
    const next = JSON.stringify(def, null, 2);
    if (next !== raw) {
      fs.writeFileSync(coursePath, next, 'utf8');
      console.log(`  written (${raw.length} -> ${next.length} bytes)`);
    } else {
      console.log('  already byte-identical; not rewritten');
    }
  }
}

console.log(`\nentries applied: ${totalInjected}`);
if (problems) console.log(`problems: ${problems}`);
console.log(WRITE ? 'Write mode.' : 'Check mode. Re-run with --write to update the seed files.');

// A refused entry is a hard failure: it must be fixed before write, never skipped.
process.exit(problems ? 1 : 0);
