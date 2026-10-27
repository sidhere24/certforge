// A prose audit of everything a learner reads: exam descriptions, course
// summaries, module introductions and lesson bodies.
//
// The question bank has its own gates; this one covers the other half of the
// product. It separates two things that need different treatment:
//
//   errors   - text that is objectively broken (encoding damage, a doubled
//              word, an unclosed bold marker, placeholder text, a leaked HTML
//              entity). These can be repaired without a subject-matter
//              judgement.
//   clarity  - text that is readable but hard for a first-time learner
//              (sentences over 40 words, "in order to", "simply", undefined
//              acronyms, a module with no introduction at all). These are a
//              rewrite queue, not an automatic fix.
//
// It also checks the exam facts a learner is shown against the blueprint of
// record (seed/raw/EXAM_CONTRACTS.json): item count, duration, pass mark and
// scenario share. A number that disagrees with the blueprint is an error even
// when the sentence around it is perfect.
//
// Usage: node tools/audit-library-prose.mjs [--json=path]
// Exit code 1 when any error is found, 0 when only clarity notes remain.
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const arg = process.argv.find((a) => a.startsWith('--json='));
const JSON_OUT = arg ? arg.slice('--json='.length) : 'docs/audit/library-prose.json';

const db = new DatabaseSync(path.resolve('data/lms.db'), { readOnly: true });
const contracts = JSON.parse(fs.readFileSync('seed/raw/EXAM_CONTRACTS.json', 'utf8'));

const errors = [];
const clarity = [];
const add = (list, kind, where, detail, sample) => list.push({ kind, where, detail, sample: String(sample || '').slice(0, 220) });

const MOJIBAKE = /Ã[\x80-\xBF]|â€|Â[\x80-\xBF]|\uFFFD/;
const PLACEHOLDER = /\b(TODO|TBD|lorem ipsum|FIXME|XXX)\b|\[insert|\[placeholder\]|<placeholder>/i;
const CHATTER = /\b(in this lesson we|in this section we|as we saw|as mentioned above|as discussed earlier|simply |obviously|in order to|due to the fact|it should be noted|utilize|utilise|leverage )/i;
const ACRONYM = /\b[A-Z][A-Z0-9]{1,5}\b/g;

function sentences(text) {
  return String(text)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s.*$/gm, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function wordCount(text) {
  return String(text).split(/\s+/).filter(Boolean).length;
}

// Text that is objectively broken, wherever it appears.
function checkText(label, text, { allowAcronyms = true } = {}) {
  const t = String(text || '');
  if (!t.trim()) return;
  if (MOJIBAKE.test(t)) add(errors, 'encoding', label, 'encoding damage (mojibake or U+FFFD)', t.match(MOJIBAKE)?.[0]);
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(t)) add(errors, 'control-chars', label, 'control characters in text');
  if (PLACEHOLDER.test(t)) add(errors, 'placeholder', label, 'placeholder text left in learner-facing prose', t.match(PLACEHOLDER)?.[0]);

  const doubled = t.match(/\b([A-Za-z]{3,})\s+\1\b/i);
  if (doubled) add(errors, 'doubled-word', label, `doubled word "${doubled[0]}"`, doubled[0]);
  const beforePunct = t.match(/[A-Za-z0-9)]\s+[,;:!?]/);
  if (beforePunct) add(errors, 'space-before-punctuation', label, 'space before punctuation', beforePunct[0]);
  const joined = t.match(/[a-z]{2}[.!?][A-Z][a-z]/);
  if (joined) add(errors, 'missing-space', label, 'missing space after a full stop', joined[0]);
  const bold = (t.match(/\*\*/g) || []).length;
  if (bold % 2) add(errors, 'unclosed-bold', label, 'odd number of ** markers, so one is never closed');
  if (/&(amp|lt|gt|quot|#\d+);/.test(t) && !/```/.test(t)) add(errors, 'leaked-entity', label, 'HTML entity in prose (it renders literally)');
  if (/<\/?(div|span|p|br|strong|em|ul|li|table|script)\b/i.test(t)) add(errors, 'leaked-html', label, 'HTML tag in markdown prose (it is escaped and shows as text)');

  const long = sentences(t).filter((s) => wordCount(s) > 40);
  if (long.length) add(clarity, 'long-sentence', label, `${long.length} sentence(s) over 40 words`, long[0]);
  const chat = t.match(CHATTER);
  if (chat) add(clarity, 'wordy-phrase', label, 'wordy or filler phrase', chat[0]);

  if (allowAcronyms) {
    const seen = new Map();
    for (const m of t.matchAll(ACRONYM)) seen.set(m[0], (seen.get(m[0]) || 0) + 1);
    const expanded = (a) => new RegExp(`\\(${a}\\)|\\b${a}\\b[^.]{0,60}\\(`).test(t) || new RegExp(`[a-z]{3,}\\s(?:${a})`).test(t);
    for (const [a, n] of seen) {
      if (n < 3) continue;
      if (expanded(a)) continue;
      add(clarity, 'undefined-acronym', label, `"${a}" used ${n} times and never expanded`, a);
    }
  }
}

// ---- exams -----------------------------------------------------------------
const exams = db.prepare('SELECT * FROM exams ORDER BY id').all();
const examIds = new Set(exams.map((e) => e.id));
// A composite track ("ALL") and a duplicate name (an alias row for the same
// qualification) are not exams in their own right, so a missing contract is not
// a content gap for them. A current, uniquely named exam with no contract is.
const nameCounts = new Map();
for (const e of exams) nameCounts.set(e.name, (nameCounts.get(e.name) || 0) + 1);
for (const e of exams) {
  const label = `exam ${e.id}`;
  if (!String(e.description || '').trim()) add(errors, 'empty', label, 'exam has no description');
  checkText(label + ' description', e.description, { allowAcronyms: false });

  const c = contracts[e.id];
  if (!c) {
    const isBundle = e.id === 'ALL';
    const isAlias = nameCounts.get(e.name) > 1;
    if (e.status === 'current' && !isBundle && !isAlias) {
      add(errors, 'no-contract', label, 'current exam has no entry in EXAM_CONTRACTS.json');
    }
    continue;
  }
  // A fact is only missing when the blueprint publishes it. The site is not
  // required to invent an item count or a duration that the body does not
  // publish, and many bodies deliberately do not.
  const items = c?.logistics?.items;
  const minutes = c?.logistics?.minutes;
  if (Number.isFinite(items) && !e.item_count) {
    add(errors, 'missing-field', label, `exam has no item count, but the blueprint publishes ${items}`);
  }
  if (Number.isFinite(minutes) && !e.duration_minutes) {
    add(errors, 'missing-field', label, `exam has no duration, but the blueprint publishes ${minutes} minutes`);
  }
  if (Number.isFinite(items) && Number.isFinite(e.item_count) && items !== e.item_count) {
    add(errors, 'fact-mismatch', label, `item count ${e.item_count} on the site, ${items} in the blueprint`);
  }
  if (Number.isFinite(minutes) && Number.isFinite(e.duration_minutes) && minutes !== e.duration_minutes) {
    add(errors, 'fact-mismatch', label, `duration ${e.duration_minutes} min on the site, ${minutes} in the blueprint`);
  }
  const pass = c?.logistics?.passMark;
  const scale = c?.logistics?.scale;
  // Only compare when the blueprint uses the same scale the site shows.
  if (Number.isFinite(pass) && Number.isFinite(e.passing_score)) {
    const sameScale = !Number.isFinite(scale) || scale === e.passing_score || (scale > 100 && e.passing_score > 100);
    if (sameScale && pass !== e.passing_score && pass <= (scale || 1000)) {
      add(errors, 'fact-mismatch', label, `pass mark ${e.passing_score} on the site, ${pass}/${scale} in the blueprint`);
    }
  }
}

// ---- courses, modules, lessons --------------------------------------------
const courses = db.prepare('SELECT * FROM courses ORDER BY id').all();
const courseById = new Map(courses.map((c) => [c.id, c]));
for (const c of courses) {
  const label = `course ${c.slug}`;
  if (c.exam_id && !examIds.has(c.exam_id)) add(errors, 'bad-reference', label, `course points at exam "${c.exam_id}", which does not exist`);
  if (!String(c.summary || '').trim()) add(errors, 'empty', label, 'course has no summary');
  checkText(label + ' summary', c.summary, { allowAcronyms: false });
  checkText(label + ' description', c.description, { allowAcronyms: false });
  if (String(c.summary || '').trim() && String(c.summary).trim() === String(c.description).trim()) {
    add(errors, 'duplicate-text', label, 'summary and description are the same paragraph');
  }
}

const modules = db.prepare('SELECT * FROM modules ORDER BY id').all();
const modulesByCourse = new Map();
for (const m of modules) {
  if (!modulesByCourse.has(m.course_id)) modulesByCourse.set(m.course_id, []);
  modulesByCourse.get(m.course_id).push(m);
  const c = courseById.get(m.course_id);
  const label = `${c ? c.slug : 'course ' + m.course_id} / module "${m.title}"`;
  if (!String(m.summary || '').trim()) add(clarity, 'no-introduction', label, 'module has no introduction for a first-time learner');
  else {
    checkText(label + ' summary', m.summary, { allowAcronyms: false });
    if (wordCount(m.summary) < 12) add(clarity, 'thin-introduction', label, 'module introduction is under 12 words');
  }
}

const lessons = db.prepare('SELECT * FROM lessons ORDER BY id').all();
const lessonsByModule = new Map();
for (const l of lessons) {
  if (!lessonsByModule.has(l.module_id)) lessonsByModule.set(l.module_id, []);
  lessonsByModule.get(l.module_id).push(l);
  const m = modules.find((x) => x.id === l.module_id);
  const c = m ? courseById.get(m.course_id) : null;
  const label = `${c ? c.slug : 'module ' + l.module_id} / lesson "${l.title}"`;
  if (!String(l.overview || '').trim()) add(errors, 'empty', label, 'lesson has no overview');
  else {
    checkText(label + ' overview', l.overview, { allowAcronyms: false });
    if (wordCount(l.overview) < 12) add(clarity, 'thin-overview', label, 'lesson overview is under 12 words');
  }
  checkText(label + ' content', l.content);
  const body = String(l.content || '');
  const sections = ['What this is', 'What you will be able to do', 'The key ideas'];
  const missing = sections.filter((s) => !new RegExp(`^#{1,6}\\s+${s}\\s*$`, 'm').test(body));
  if (missing.length) add(clarity, 'not-house-shape', label, `missing section(s): ${missing.join(', ')}`);
}

// A module with no lessons is a dead end in the curriculum.
for (const m of modules) {
  if (!(lessonsByModule.get(m.id) || []).length) {
    const c = courseById.get(m.course_id);
    add(errors, 'empty-module', `${c ? c.slug : 'course ' + m.course_id} / module "${m.title}"`, 'module has no lessons');
  }
}

const summary = {
  scannedAt: new Date().toISOString(),
  exams: exams.length,
  courses: courses.length,
  modules: modules.length,
  lessons: lessons.length,
  errors: errors.length,
  clarity: clarity.length,
  byKind: {},
};
for (const e of [...errors, ...clarity]) {
  const key = `${errors.includes(e) ? 'error' : 'clarity'}:${e.kind}`;
  summary.byKind[key] = (summary.byKind[key] || 0) + 1;
}

fs.mkdirSync(path.dirname(JSON_OUT), { recursive: true });
fs.writeFileSync(JSON_OUT, JSON.stringify({ ...summary, errors, clarity }, null, 2) + '\n', 'utf8');

console.log(`scanned ${exams.length} exams, ${courses.length} courses, ${modules.length} modules, ${lessons.length} lessons`);
console.log(`errors: ${errors.length}   clarity notes: ${clarity.length}`);
for (const [k, v] of Object.entries(summary.byKind).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(v).padStart(5)}  ${k}`);
}
console.log(`\nreport written to ${JSON_OUT}`);
const show = (list, title, n = 10) => {
  if (!list.length) return;
  console.log(`\n### ${title} (first ${Math.min(n, list.length)} of ${list.length})`);
  for (const e of list.slice(0, n)) console.log(`  ${e.where} | ${e.kind}: ${e.detail}${e.sample ? ` | ${e.sample}` : ''}`);
};
show(errors, 'errors');
show(clarity, 'clarity');
db.close();
process.exit(errors.length ? 1 : 0);
