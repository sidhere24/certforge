// What does a bank not yet match about its exam?
//
// The contract says what the real exam is: how many items, how long, what
// kinds of item, how deep, and what share of the marks sit in each domain.
// This compares that with what we have built, and says what is missing.
//
// Usage: node tools/audit-exam-contracts.mjs [--exam=AZ-104] [--verbose]
import fs from 'node:fs';
import path from 'node:path';

import { all, get } from '../src/db.js';

const ROOT = process.cwd();
const arg = (n, d = null) => {
  const f = `--${n}`;
  const i = process.argv.indexOf(f);
  if (i >= 0) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
  const j = process.argv.findIndex((a) => a.startsWith(`${f}=`));
  return j >= 0 ? process.argv[j].slice(f.length + 1) : d;
};
const ONLY = arg('exam', null);
const VERBOSE = process.argv.includes('--verbose');

const SCENARIO = /\b(company|organization|organisation|deploy|deployment|migration|migrate|you need|you must|you have|you are|your team|requirement|requirements|design|scenario|according to|based on|configuration|cost|reported|noticed|review|change window|regulator|audit|incident|policy|deadline|customer|tenant|environment|cluster|dashboard|report)\b/i;

const contractsFile = path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json');
if (!fs.existsSync(contractsFile)) {
  console.log('no contracts file yet - run tools/build-exam-contracts.mjs first');
  process.exit(0);
}
const contracts = JSON.parse(fs.readFileSync(contractsFile, 'utf8'));

// The bank, per exam, from the live database: the questions, the domain each
// belongs to, and the source key.
const exams = all(`SELECT id, short_code, vendor, item_count, duration_minutes, item_types,
                         passing_scale, scenario_share, passing_score
                    FROM exams ORDER BY vendor, short_code`);

function questionsFor(examId) {
  return all(
    `SELECT q.prompt, q.options, q.correct_index, l.source_key, l.title AS lesson
       FROM questions q
       JOIN lessons l ON l.id = q.lesson_id
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
      WHERE c.exam_id = ? AND c.published = 1`, examId);
}

// The domain each source key belongs to, from the exam's own domains.
function domainMap(examId) {
  const rows = all('SELECT label, weight, sections FROM exam_domains WHERE exam_id = ? ORDER BY position', examId);
  const map = new Map();
  for (const r of rows) {
    for (const s of JSON.parse(r.sections || '[]')) map.set(s, { label: r.label, weight: r.weight });
  }
  return { map, rows };
}

const gaps = [];
for (const exam of exams) {
  if (ONLY && exam.id !== ONLY && exam.short_code !== ONLY) continue;
  const contract = contracts[exam.id];
  const qs = questionsFor(exam.id);
  const { map, rows } = domainMap(exam.id);
  const notes = [];

  if (!contract) {
    notes.push({ kind: 'no contract', detail: 'nothing published has been recorded for this exam yet' });
  } else {
    const l = contract.logistics || {};
    // 1. the item types the exam has and we do not
    const types = (l.itemTypes || []).map((t) => String(t).toLowerCase());
    const wantsMultiple = types.some((t) => t.includes('multiple response') || t.includes('multiple select'));
    const hasMultiple = qs.some((q) => {
      let set = [];
      try { set = JSON.parse(q.correct_indices || '[]'); } catch { set = []; }
      return Array.isArray(set) && set.length > 1;
    });
    if (wantsMultiple && !hasMultiple) {
      notes.push({ kind: 'item types', detail: 'the exam has multiple-response items; every question in the bank is single-select' });
    }
    if (types.some((t) => t.includes('case study')) && !get('SELECT COUNT(*) n FROM case_studies WHERE exam_id = ?', exam.id).n) {
      notes.push({ kind: 'item types', detail: 'the exam has case studies; this bank has none' });
    }
    if (types.some((t) => t.includes('ordering') || t.includes('matching'))) {
      notes.push({ kind: 'item types', detail: `the exam has ${types.filter((t) => t.includes('ordering') || t.includes('matching')).join(' and ')} items; the bank has none` });
    }
    // 2. how deep the exam is, against how deep the bank is
    const want = Number(l.scenarioShare);
    if (Number.isFinite(want)) {
      const got = qs.length ? qs.filter((q) => SCENARIO.test(q.prompt)).length / qs.length : 0;
      if (Math.abs(got - want) > 0.15) {
        notes.push({ kind: 'depth', detail: `the exam runs about ${Math.round(want * 100)}% scenario items; the bank is ${Math.round(got * 100)}%` });
      }
    }
    // 3. the size of the exam, against the size of the bank
    if (Number.isFinite(l.items) && qs.length < l.items) {
      notes.push({ kind: 'size', detail: `the exam has ${l.items} items; the bank has ${qs.length}` });
    }
    // 4. the marks: does each domain carry its share of the questions?
    if (rows.length) {
      for (const d of rows) {
        const m = /(\d{1,2})\s*(?:[-–—]\s*(\d{1,2}))?\s*%/.exec(String(d.weight || ''));
        if (!m) continue;
        const lo = Number(m[1]);
        const hi = m[2] ? Number(m[2]) : lo;
        const want2 = ((lo + hi) / 2) / 100;
        const got2 = qs.filter((q) => map.get(q.source_key)?.label === d.label).length;
        const have = qs.length ? got2 / qs.length : 0;
        if (want2 > 0 && Math.abs(have - want2) > 0.12) {
          notes.push({ kind: 'marks', detail: `"${d.label}" carries ${lo}${m[2] ? '-' + hi : ''}% of the exam; the bank gives it ${Math.round(have * 100)}%` });
        }
      }
    }
  }

  if (notes.length) gaps.push({ exam, notes, questions: qs.length });
}

if (!gaps.length) {
  console.log('every bank matches the published shape of its exam');
  process.exit(0);
}

gaps.sort((a, b) => b.notes.length - a.notes.length);
console.log(`${gaps.length} exam(s) do not yet match the published shape:\n`);
for (const g of gaps) {
  console.log(`${String(g.exam.short_code).padEnd(12)} ${g.questions} questions`);
  for (const n of g.notes) console.log(`   ${n.kind.padEnd(11)} ${n.detail}`);
  if (VERBOSE) console.log('');
}
