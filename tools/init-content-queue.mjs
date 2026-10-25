// ===========================================================================
//  Builds data/content-queue.json - the list of exams the endless runner works
//  through, in the order it will work through them.
//
//  Run it once:   node tools/init-content-queue.mjs
//  Re-run it:     safe. It keeps the status of exams already built, and only
//                 rewrites the order and the notes about each exam.
//
//  The order: exams that are not built yet come first, Microsoft before the other
//  vendors, and inside that the one holding the least real content first. The reason:
//  an exam holding 4 questions is live in the app right now and looks broken to anyone
//  who opens it, so it is worth fixing before an exam that is merely thinner than it
//  should be. Exams already built sink to the bottom and are skipped automatically.
//
//  Two flags per exam matter later:
//    replace: true   the file holds placeholder content - every answer in the same
//                    position, which is the fingerprint of generated filler. The
//                    runner archives the file to seed/superseded/ and starts fresh
//                    rather than adding real lessons next to the placeholder ones.
// ===========================================================================

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { vendorFor, vendorCode, primaryCode } from './exam-codes.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOGUE = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const COURSES = path.join(ROOT, 'seed', 'courses');
const OUT = path.join(ROOT, 'data', 'content-queue.json');

// The floor for "this exam has been built". Must match --done-at in
// tools/generate-content.mjs, which is what actually enforces it.
const DONE_AT = Number(process.env.CONTENT_DONE_AT || 150);
// The share of correct answers that may sit in one option slot before the file is
// treated as filler. Matches MAX_ANSWER_SLOT_SHARE in src/queries.js.
const FILLER_SHARE = 0.85;

function levelRank(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('fundamental')) return 0;
  if (l.includes('associate')) return 1;
  if (l.includes('professional') || l.includes('expert')) return 2;
  if (l.includes('specialty')) return 3;
  if (l.includes('suite')) return 9;
  return 4;
}

function readCatalogue() {
  const raw = JSON.parse(fs.readFileSync(CATALOGUE, 'utf8'));
  return Array.isArray(raw) ? raw : Object.values(raw);
}

function measure(file) {
  const def = JSON.parse(fs.readFileSync(path.join(COURSES, file), 'utf8'));
  const lessons = (def.modules || []).flatMap((m) => m.lessons || []);
  const questions = lessons.flatMap((l) => l.questions || []);
  const slot = [0, 0, 0, 0];
  for (const q of questions) if (Number.isInteger(q.correct)) slot[q.correct] += 1;
  const biggest = questions.length ? Math.max(...slot) / questions.length : 0;
  return {
    slug: file.replace(/\.json$/, ''),
    courseSlug: def.slug || file.replace(/\.json$/, ''),
    exam: def.exam || '',
    title: def.title || def.slug || file,
    questions: questions.length,
    lessons: lessons.length,
    slot,
    replace: questions.length >= 6 && biggest >= FILLER_SHARE,
  };
}

const exams = fs.readdirSync(COURSES).filter((f) => f.endsWith('.json')).map(measure);
const byVendorCode = new Map(exams.map((e) => [vendorCode(e.exam), e]));

const rows = [];
const unmatchedSeed = new Set(exams.map((e) => e.slug));

for (const c of readCatalogue()) {
  const code = primaryCode(c.code);
  if (c.shortCode === 'ALL' || code === 'ALL') continue;      // a marketing bundle, not an exam
  const seed = byVendorCode.get(code);
  if (!seed) {
    console.log(`  no seed file for ${code.padEnd(10)} ${String(c.name).slice(0, 60)}`);
    continue;
  }
  unmatchedSeed.delete(seed.slug);
  rows.push({
    code,
    slug: seed.slug,
    courseSlug: seed.courseSlug,
    name: c.name || code,
    vendor: vendorFor(code),
    level: c.level || '',
    questions: seed.questions,
    lessons: seed.lessons,
    replace: seed.replace,
    rank: levelRank(c.level),
  });
}

for (const slug of unmatchedSeed) {
  const seed = exams.find((e) => e.slug === slug);
  rows.push({
    code: vendorCode(seed.exam) || slug.toUpperCase(),
    slug,
    courseSlug: seed.courseSlug,
    name: seed.title,
    vendor: vendorFor(seed.exam),
    level: '',
    questions: seed.questions,
    lessons: seed.lessons,
    replace: seed.replace,
    rank: 4,
    notInCatalogue: true,
  });
}

// Carry forward registrar rows: exams a register-*.mjs tool queued while no
// course file exists for them yet (a brand-new exam starts file-less). Without
// this, re-running this script during a build would silently un-register every
// pending new exam. A row without the pending flag is NOT carried: rows whose
// course file was deliberately removed (retired exams, revoked placeholders)
// stay out, exactly as the removal intended.
const previous = (() => {
  try { return JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { return null; }
})();
const carried = [];
for (const e of [
  ...((previous && Array.isArray(previous.queue)) ? previous.queue : []),
  ...((previous && Array.isArray(previous._held)) ? previous._held : []),
]) {
  if (!e.pending || !e.code) continue;
  const code = primaryCode(String(e.code));
  if (rows.some((r) => String(r.code).toUpperCase() === String(e.code).toUpperCase())) continue;
  if (byVendorCode.get(code)) continue; // a course file now exists - the normal queue covers it
  rows.push({
    code,
    slug: e.slug || code.toLowerCase(),
    courseSlug: e.courseSlug || code.toLowerCase(),
    name: e.name || code,
    vendor: e.vendor || vendorFor(code),
    level: e.level || '',
    questions: 0,
    lessons: 0,
    replace: false,
    rank: 0,
    pending: true,
  });
  carried.push(code);
}

const vendorOrder = { Microsoft: 0, AWS: 1, 'Google Cloud': 2, Cisco: 3, other: 4 };
rows.sort((a, b) => (Number(a.questions >= DONE_AT) - Number(b.questions >= DONE_AT))
  || (vendorOrder[a.vendor] ?? 9) - (vendorOrder[b.vendor] ?? 9)
  || a.questions - b.questions
  || a.code.localeCompare(b.code));

const spec = {
  _readme: [
    'The exams the content runner builds, in order. Written by tools/init-content-queue.mjs.',
    'Run them all with: Build-All-Content.bat   (or: node tools/generate-content.mjs --until-done)',
    `An exam counts as built once its file holds ${DONE_AT}+ questions, or the model says it is done.`,
    'status/replace are read by the runner; everything else is information for a human.',
    'pending: true marks an exam registered for its first build that has no course file yet.',
    'Those rows survive re-runs of this script until their file exists.',
    'Re-order by moving lines. Delete a line to leave that exam alone.',
  ],
  doneAt: DONE_AT,
  generatedAt: new Date().toISOString(),
  queue: rows.map((r) => ({
    code: r.code,
    slug: r.slug,
    courseSlug: r.courseSlug,
    name: r.name,
    vendor: r.vendor,
    level: r.level,
    questions: r.questions,
    lessons: r.lessons,
    replace: r.replace,
    pending: r.pending,
  })),
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(`${OUT}.tmp`, `${JSON.stringify(spec, null, 2)}\n`, 'utf8');
fs.renameSync(`${OUT}.tmp`, OUT);

console.log(`\n${rows.length} exam(s) queued -> ${path.relative(ROOT, OUT)}\n`);
console.log('  #  code       vendor        q  lessons  replace  name');
rows.forEach((r, i) => {
  console.log(`  ${String(i + 1).padStart(2)}  ${r.code.padEnd(10)} ${r.vendor.padEnd(13)} `
    + `${String(r.questions).padStart(3)}  ${String(r.lessons).padStart(4)}     ${r.replace ? 'yes' : ' - '}     ${String(r.name).slice(0, 52)}`);
});

const built = rows.filter((r) => r.questions >= DONE_AT);
const filler = rows.filter((r) => r.replace);
console.log(`\n  already built (${DONE_AT}+ questions): ${built.length}  ${built.map((r) => `${r.code}(${r.questions})`).join(', ') || 'none'}`);
console.log(`  placeholder content to be replaced : ${filler.length}`);
console.log(`  to build                           : ${rows.length - built.length}`);
console.log(`\n  Estimate, and it is an estimate: ${rows.length - built.length} exam(s) at roughly 20 model`);
console.log('  calls each is about ' + ((rows.length - built.length) * 20) + ' calls. If a free key allows 100 a day,');
console.log('  that is about ' + Math.ceil(((rows.length - built.length) * 20) / 100) + ' days of continuous running. Your quota may differ.');
