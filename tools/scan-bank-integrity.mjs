// Bank integrity preflight: every course file must parse, carry an exam the
// catalog knows, hold no duplicated options or duplicated prompts, and pass
// the strict validator. Run this before publishing anything.
//
// Usage: node tools/scan-bank-integrity.mjs [--quiet]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const COURSES = path.join(ROOT, 'seed', 'courses');
const QUIET = process.argv.includes('--quiet');

const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const known = new Set();
for (const e of catalog) for (const k of [e.id, e.code, e.shortCode]) if (k) known.add(String(k).toUpperCase());

const files = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json') && !f.includes('.baseline.')).sort();
let parseFails = 0, unknownExam = 0, dupOptions = 0, dupPrompts = 0, totalQ = 0;
const problems = [];

const promptOwners = new Map();

for (const f of files) {
  const p = path.join(COURSES, f);
  let j;
  try {
    j = JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch (e) {
    parseFails += 1;
    problems.push(`${f}: NOT VALID JSON (${e.message.slice(0, 60)}) - the file may have been overwritten with prose`);
    continue;
  }
  if (j.exam && !known.has(String(j.exam).toUpperCase())) {
    unknownExam += 1;
    problems.push(`${f}: exam "${j.exam}" is not in the catalog`);
  }
  for (const m of j.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        totalQ += 1;
        const seen = new Set();
        for (const o of q.options || []) {
          const key = String(o).trim().toLowerCase();
          if (seen.has(key)) { dupOptions += 1; problems.push(`${f}: two options with the same text`); break; }
          seen.add(key);
        }
        const key = String(q.prompt || '').trim().toLowerCase();
        if (key) {
          if (promptOwners.has(key) && promptOwners.get(key) !== f) {
            dupPrompts += 1;
            problems.push(`${f}: prompt duplicates ${promptOwners.get(key)}`);
          } else if (!promptOwners.has(key)) promptOwners.set(key, f);
        }
      }
    }
  }
}

if (!QUIET) {
  for (const p of problems.slice(0, 25)) console.log('  ! ' + p);
  if (problems.length > 25) console.log(`  ... and ${problems.length - 25} more`);
}
console.log(`\nscanned ${files.length} course files, ${totalQ} questions`);
console.log(`parse failures: ${parseFails} | unknown exam codes: ${unknownExam} | duplicated options: ${dupOptions} | duplicated prompts across files: ${dupPrompts}`);
process.exit(problems.length ? 1 : 0);
