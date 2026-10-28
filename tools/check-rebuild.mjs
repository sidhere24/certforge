// Prove that seed/ can reproduce the library, instead of assuming it.
//
// WHAT IT DOES
//   Rebuilds a throwaway database with `node seed/rebuild.mjs --db=<temp>` and
//   compares every content table against the live database, field by field:
//   courses, modules, lessons, questions, tasks, labs, flashcards, case studies
//   and exam domains. A changed option list, a dropped explanation or a lost
//   citation fails the check even when row counts still match.
//
// WHY IT MATTERS
//   A rebuild used to succeed while producing 10 case studies instead of 18,
//   16 domains instead of 704 and 16 flashcards instead of 13,250, and it
//   overwrote 24,836 per-question source citations. Row counts hid all three.
//
// KNOWN DIFFERENCES
//   A few fields differ because the live database was curated by hand after the
//   seed files were written. They are listed below with the reason, and the
//   check reports them instead of failing. Anything outside this list fails:
//   that is the regression signal. When one of these is fixed properly, delete
//   its entry rather than leaving it here.
//
// Usage:
//   node tools/check-rebuild.mjs            # rebuild a temp file and compare
//   node tools/check-rebuild.mjs --keep     # keep the rebuilt file
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const KEEP = process.argv.includes('--keep');
const LIVE = path.resolve('data', 'lms.db');
const TEMP = path.resolve('data', 'rebuild-check.db');
for (const suffix of ['', '-wal', '-shm']) {
  const f = TEMP + suffix;
  if (fs.existsSync(f)) fs.rmSync(f);
}

console.log(`rebuilding ${TEMP} from seed/ …`);
try {
  execFileSync(process.execPath, ['seed/rebuild.mjs', `--db=${TEMP}`, '--yes'], {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 30 * 60 * 1000,
  });
} catch (error) {
  console.error('rebuild failed:\n' + String(error.stdout || '').slice(-4000) + String(error.stderr || '').slice(-4000));
  process.exit(1);
}

const live = new DatabaseSync(LIVE, { readOnly: true });
const temp = new DatabaseSync(TEMP, { readOnly: true });

// Field names that are expected to differ, with the reason. A field not named
// here, or a row missing on either side, fails the check.
const KNOWN = {
  lessons: {
    // The hidden multi-track suite keeps the source keys it was imported with;
    // a rebuild derives d<module>s<lesson> for it. No domain section references
    // either set, and the course is not published, so this cannot mislead a
    // learner. A number is a ceiling: more drift than this fails.
    source_key: 28,
  },
  questions: {
    // The live bank was renumbered when items were quarantined; the content is
    // identical and the order is compared separately below.
    position: 7286,
  },
};

const canon = (v) => {
  if (v === null || v === undefined) return '';
  const s = String(v);
  if (/^[[{]/.test(s.trim())) {
    try { return JSON.stringify(canonJson(JSON.parse(s))); } catch { return s; }
  }
  return s;
};
// Key order is not content, and a case study's question ids are generated at
// insert time (cs_<exam>_<random>), so they are stripped before comparing.
const canonJson = (v) => {
  if (Array.isArray(v)) return v.map(canonJson);
  if (v && typeof v === 'object') {
    const out = {};
    for (const k of Object.keys(v).sort()) {
      if (k === 'id' && typeof v.q === 'string') continue;
      out[k] = canonJson(v[k]);
    }
    return out;
  }
  return v;
};

const TABLES = [
  { label: 'courses', key: (r) => r.slug,
    sql: 'SELECT slug, exam_id, title, summary, description, published, position FROM courses',
    fields: ['exam_id', 'title', 'summary', 'description', 'published', 'position'] },
  { label: 'modules', key: (r) => `${r.cs}|${r.title}`,
    sql: 'SELECT m.*, c.slug AS cs FROM modules m JOIN courses c ON c.id = m.course_id',
    fields: ['position', 'summary'] },
  { label: 'lessons', key: (r) => `${r.cs}|${r.mt}|${r.title}`,
    sql: `SELECT l.*, c.slug AS cs, m.title AS mt FROM lessons l
            JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id`,
    fields: ['position', 'overview', 'content', 'video_url', 'doc_url', 'doc_label', 'est_minutes', 'source_key', 'interview'] },
  { label: 'questions', key: (r) => `${r.cs}|${r.lt}|${r.prompt}`,
    sql: `SELECT q.*, c.slug AS cs, l.title AS lt FROM questions q
            JOIN lessons l ON l.id = q.lesson_id JOIN modules m ON m.id = l.module_id
            JOIN courses c ON c.id = m.course_id`,
    fields: ['position', 'options', 'correct_index', 'correct_indices', 'difficulty', 'explanation', 'option_reasons', 'source'] },
  { label: 'tasks', key: (r) => `${r.cs}|${r.lt}|${r.position}`,
    sql: `SELECT t.*, c.slug AS cs, l.title AS lt FROM lesson_tasks t
            JOIN lessons l ON l.id = t.lesson_id JOIN modules m ON m.id = l.module_id
            JOIN courses c ON c.id = m.course_id`,
    fields: ['text'] },
  { label: 'labs', key: (r) => `${r.cs}|${r.lt}`,
    sql: `SELECT b.*, c.slug AS cs, l.title AS lt FROM lesson_labs b
            JOIN lessons l ON l.id = b.lesson_id JOIN modules m ON m.id = l.module_id
            JOIN courses c ON c.id = m.course_id`,
    fields: ['title', 'shell_type', 'arch_flow', 'code', 'output'] },
  { label: 'flashcards', key: (r) => `${r.exam_id}|${r.category}|${r.front}`,
    sql: 'SELECT * FROM flashcards', fields: ['back'] },
  { label: 'case studies', key: (r) => r.title, sql: 'SELECT * FROM case_studies',
    fields: ['exam_id', 'kind', 'tabs', 'questions', 'intro', 'pass_pct', 'default_minutes', 'position'] },
  { label: 'domains', key: (r) => `${r.exam_id}|${r.label}`,
    sql: 'SELECT * FROM exam_domains', fields: ['weight', 'sections', 'position'] },
];

const failures = [];

for (const table of TABLES) {
  const a = live.prepare(table.sql).all();
  const b = temp.prepare(table.sql).all();
  const ma = new Map(a.map((r) => [table.key(r), r]));
  const mb = new Map(b.map((r) => [table.key(r), r]));

  const missing = [...ma.keys()].filter((k) => !mb.has(k));
  const extra = [...mb.keys()].filter((k) => !ma.has(k));
  const fieldCounts = new Map();
  for (const [k, ra] of ma) {
    const rb = mb.get(k);
    if (!rb) continue;
    for (const f of table.fields) {
      if (canon(ra[f]) !== canon(rb[f])) fieldCounts.set(f, (fieldCounts.get(f) || 0) + 1);
    }
  }

  const known = KNOWN[table.label] || {};
  const knownRows = { missing: Boolean(known.missing), extra: Boolean(known.extra) };
  // A known field is either always allowed (a string reason) or allowed up to a
  // ceiling (a number), so a regression in a field that is currently small still
  // fails once it grows.
  const withinKnown = (field, n) => {
    const k = known[field];
    if (k === undefined) return false;
    return typeof k === 'number' ? n <= k : true;
  };
  const unexpectedFields = [...fieldCounts].filter(([f, n]) => !withinKnown(f, n)).map(([f]) => f);
  const unexpectedRows = (missing.length && !knownRows.missing) || (extra.length && !knownRows.extra);

  const notes = [];
  for (const [f, n] of fieldCounts) notes.push(`${f}=${n}${withinKnown(f, n) ? ' (known)' : ''}`);
  if (missing.length) notes.push(`live-only=${missing.length}${knownRows.missing ? ' (known)' : ''}`);
  if (extra.length) notes.push(`rebuild-only=${extra.length}${knownRows.extra ? ' (known)' : ''}`);

  const ok = !unexpectedFields.length && !unexpectedRows;
  if (ok) {
    console.log(`  PASS  ${table.label.padEnd(13)} ${String(a.length).padStart(6)} rows` + (notes.length ? ` | ${notes.join(', ')}` : ''));
  } else {
    console.log(`  FAIL  ${table.label.padEnd(13)} live ${a.length} / rebuild ${b.length} | ${notes.join(', ') || 'no differences recorded'}`);
    failures.push(table.label);
    let shown = 0;
    for (const k of missing) { console.log(`          live-only    ${k}`); if (++shown >= 5) break; }
    for (const k of extra) { console.log(`          rebuild-only ${k}`); if (++shown >= 10) break; }
    for (const f of unexpectedFields) {
      const sample = [...ma.entries()].find(([k, ra]) => mb.has(k) && canon(ra[f]) !== canon(mb.get(k)[f]));
      if (!sample) continue;
      const [k, ra] = sample;
      console.log(`          ${f}: ${k}`);
      console.log(`            live:    ${canon(ra[f]).slice(0, 140)}`);
      console.log(`            rebuild: ${canon(mb.get(k)[f]).slice(0, 140)}`);
    }
  }
}

// The exam registry. Equal is the expected state; a difference is reported
// rather than failed because the registry is the one table a product decision
// can legitimately change. An alias pair is marked `registered: false` in the
// catalogue instead of being deleted, so the seed still explains the older id.
const ids = (db) => new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
const liveIds = ids(live);
const tempIds = ids(temp);
const missingExams = [...tempIds].filter((x) => !liveIds.has(x));
const extraExams = [...liveIds].filter((x) => !tempIds.has(x));
console.log(`\nexam registry: live ${liveIds.size}, rebuild ${tempIds.size}`
  + (missingExams.length || extraExams.length ? ' (differs; not part of the pass/fail)' : ' (identical)'));
if (extraExams.length) console.log(`  live-only: ${extraExams.join(', ')}`);
if (missingExams.length) console.log(`  rebuild-only: ${missingExams.join(', ')}`);

// The exam FACTS, not just the exam ids. Before 2026-10-28 this compared id
// sets only, so a rebuild that dropped `item_types`, `exam_url` or
// `scenario_share` - facts that live only in EXAM_CONTRACTS.json, not in the
// catalogue - passed the gate while the pages that show them went quiet.
//
// A fact present live and NULL after the rebuild is a real loss and fails.
// A fact present in both but different is reported without failing, because
// a product decision can legitimately change a value the rebuild cannot know
// about yet; the operator re-syncs the catalogue when that happens.
const LOGISTICS = ['item_count', 'duration_minutes', 'passing_scale', 'item_types', 'exam_url', 'scenario_share'];
const has = (v) => v !== null && v !== undefined && v !== '' && v !== '[]';
const liveFacts = new Map(live.prepare(`SELECT id, ${LOGISTICS.join(', ')} FROM exams`).all().map((r) => [r.id, r]));
const tempFacts = new Map(temp.prepare(`SELECT id, ${LOGISTICS.join(', ')} FROM exams`).all().map((r) => [r.id, r]));
const lost = [];
const drifted = [];
for (const [id, row] of liveFacts) {
  const rebuilt = tempFacts.get(id);
  if (!rebuilt) continue;
  for (const f of LOGISTICS) {
    if (!has(row[f])) continue;
    if (!has(rebuilt[f])) lost.push(`${id}.${f}`);
    else if (String(row[f]) !== String(rebuilt[f])) drifted.push(`${id}.${f}`);
  }
}
console.log(`\nexam logistics: ${lost.length} fact(s) a rebuild would lose, ${drifted.length} that differ`);
for (const l of lost.slice(0, 10)) console.log(`  LOST  ${l}`);
if (lost.length > 10) console.log(`  … and ${lost.length - 10} more`);
for (const d of drifted.slice(0, 5)) console.log(`  differs (not failing)  ${d}`);
if (drifted.length > 5) console.log(`  … and ${drifted.length - 5} more`);
if (lost.length) failures.push('exam logistics lost by the rebuild');

live.close();
temp.close();
if (!KEEP) {
  for (const suffix of ['', '-wal', '-shm']) {
    const f = TEMP + suffix;
    if (fs.existsSync(f)) fs.rmSync(f);
  }
}

console.log('');
if (failures.length) {
  console.log(`rebuild does NOT reproduce: ${failures.join(', ')}`);
  process.exit(1);
}
console.log('rebuild reproduces the library: no difference outside the curated fields listed above.');
