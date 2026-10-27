// Prove that seed/ can reproduce the library, instead of assuming it.
//
// WHAT IT DOES
//   Rebuilds a throwaway database with `node seed/rebuild.mjs --db=<temp>` and
//   compares every content table against the live database: courses, modules,
//   lessons, questions, tasks, labs, flashcards, case studies and exam domains.
//   Rows are compared in full, not by count, so a changed option list or a
//   dropped explanation fails the check even when the totals still match.
//
// WHY IT MATTERS
//   A rebuild used to succeed while producing 10 case studies instead of 18,
//   16 domains instead of 704 and 16 flashcards instead of 13,250. Counting
//   rows in the rebuilt file would not have caught a lesson that lost its
//   content, so the comparison is per row.
//
// WHAT IS NOT A FAILURE
//   The `exams` table is reported separately. The live registry was curated by
//   hand (16 catalog entries are not in it, and MS-203 is marked current rather
//   than retired); that is a product decision recorded in the audit, not content
//   drift. Everything else must match exactly.
//
// Usage:
//   node tools/check-rebuild.mjs            # rebuild a temp file and compare
//   node tools/check-rebuild.mjs --keep     # keep the rebuilt file for inspection
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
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

const TABLES = [
  {
    label: 'courses',
    sql: 'SELECT slug, exam_id, title, summary, description, published FROM courses ORDER BY slug',
    key: (r) => r.slug,
  },
  {
    label: 'modules',
    sql: `SELECT c.slug AS course, m.position, m.title, m.summary
            FROM modules m JOIN courses c ON c.id = m.course_id ORDER BY c.slug, m.position, m.title`,
    key: (r) => `${r.course} #${r.position} ${r.title}`,
  },
  {
    label: 'lessons',
    sql: `SELECT c.slug AS course, m.position AS module_position, l.position, l.title, l.overview, l.content,
                 l.video_url, l.doc_url, l.doc_label, l.est_minutes, l.source_key, l.interview
            FROM lessons l JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
           ORDER BY c.slug, m.position, l.position, l.title`,
    key: (r) => `${r.course} / ${r.module_position} / ${r.position} ${r.title}`,
  },
  {
    label: 'questions',
    // Position is not part of the compared payload. The live bank was renumbered
    // when items were quarantined, so ordering can differ while the question
    // itself is identical; order drift is reported separately below.
    sql: `SELECT c.slug AS course, m.position AS module_position, l.position AS lesson_position,
                 q.prompt, q.options, q.correct_index, q.correct_indices, q.difficulty,
                 q.explanation, q.option_reasons, q.source
            FROM questions q JOIN lessons l ON l.id = q.lesson_id
            JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
           ORDER BY c.slug, m.position, l.position, q.position, q.prompt`,
    key: (r) => `${r.course} / ${r.module_position}.${r.lesson_position} ${String(r.prompt).slice(0, 60)}`,
  },
  {
    label: 'tasks',
    sql: `SELECT c.slug AS course, l.title AS lesson, t.position, t.text
            FROM lesson_tasks t JOIN lessons l ON l.id = t.lesson_id
            JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
           ORDER BY c.slug, l.title, t.position`,
    key: (r) => `${r.course} / ${r.lesson} #${r.position}`,
  },
  {
    label: 'labs',
    sql: `SELECT c.slug AS course, l.title AS lesson, b.title, b.shell_type, b.arch_flow, b.code, b.output
            FROM lesson_labs b JOIN lessons l ON l.id = b.lesson_id
            JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id
           ORDER BY c.slug, l.title`,
    key: (r) => `${r.course} / ${r.lesson}`,
  },
  {
    label: 'flashcards',
    sql: 'SELECT exam_id, category, front, back FROM flashcards ORDER BY exam_id, category, front',
    key: (r) => `${r.exam_id} | ${r.category} | ${r.front}`,
  },
  {
    label: 'case studies',
    sql: `SELECT exam_id, title, kind, tabs, questions, intro, pass_pct, default_minutes, position
            FROM case_studies ORDER BY title`,
    key: (r) => r.title,
  },
  {
    label: 'domains',
    sql: 'SELECT exam_id, label, weight, sections, position FROM exam_domains ORDER BY exam_id, position, label',
    key: (r) => `${r.exam_id} | ${r.label}`,
  },
];

const digest = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 12);

// Compare meaning, not storage noise: a NULL and an empty string are the same
// absence, and two JSON blobs with the same keys in a different order are the
// same data. Anything else is compared byte for byte.
const sortKeys = (v) => {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])]));
  }
  return v;
};
const canon = (v) => {
  if (v === null || v === undefined) return '';
  const s = String(v);
  if (/^[[{]/.test(s.trim())) {
    try { return JSON.stringify(sortKeys(JSON.parse(s))); } catch { return s; }
  }
  return s;
};
const canonical = (row) => JSON.stringify(Object.fromEntries(
  Object.entries(row).map(([k, v]) => [k, canon(v)]),
));
const rowsOf = (db, sql) => db.prepare(sql).all().map(canonical);
const failed = [];

for (const table of TABLES) {
  const a = rowsOf(live, table.sql);
  const b = rowsOf(temp, table.sql);
  const ha = digest(a.join('\n'));
  const hb = digest(b.join('\n'));
  if (ha === hb) {
    console.log(`  PASS  ${table.label.padEnd(13)} ${String(a.length).padStart(6)} rows, ${ha}`);
    continue;
  }
  failed.push(table.label);
  console.log(`  FAIL  ${table.label.padEnd(13)} live ${a.length} rows / rebuild ${b.length} rows`);

  const mapOf = (rows) => {
    const m = new Map();
    for (const r of rows) m.set(table.key(JSON.parse(r)), r);
    return m;
  };
  const ma = mapOf(a);
  const mb = mapOf(b);
  const show = (tag, key, value) => console.log(`          ${tag} ${key} :: ${String(value).slice(0, 150)}`);
  let shown = 0;
  for (const [key, row] of ma) {
    if (!mb.has(key)) { show('live-only ', key, row); shown += 1; } else if (mb.get(key) !== row) { show('changed   ', key, row); shown += 1; }
    if (shown >= 8) break;
  }
  for (const [key, row] of mb) {
    if (!ma.has(key)) { show('rebuild-only', key, row); shown += 1; }
    if (shown >= 12) break;
  }
}

// Question order: the live bank was renumbered when items were quarantined, so
// the same question can sit at a different position. Reported, not failed: the
// content is what matters, but the drift is worth knowing.
{
  const order = (db) => {
    const m = new Map();
    for (const r of db.prepare(`
      SELECT c.slug AS course, l.position AS lesson_position, q.position, q.prompt
        FROM questions q JOIN lessons l ON l.id = q.lesson_id
        JOIN modules m ON m.id = l.module_id JOIN courses c ON c.id = m.course_id`).all()) {
      m.set(`${r.course}|${r.lesson_position}|${r.prompt}`, r.position);
    }
    return m;
  };
  const a = order(live);
  const b = order(temp);
  let drift = 0;
  for (const [k, v] of a) if (b.has(k) && b.get(k) !== v) drift += 1;
  if (drift) console.log(`\nquestion order: ${drift} question(s) sit at a different position in the rebuild (content identical)`);
}

// The exam registry is curated by hand in the live database; report, do not fail.const ids = (db) => new Set(db.prepare('SELECT id FROM exams').all().map((r) => r.id));
const liveIds = ids(live);
const tempIds = ids(temp);
const missing = [...tempIds].filter((x) => !liveIds.has(x));
const extra = [...liveIds].filter((x) => !tempIds.has(x));
console.log(`\nexam registry: live ${liveIds.size}, rebuild ${tempIds.size}`);
if (extra.length) console.log(`  live-only (would be lost by a rebuild): ${extra.join(', ')}`);
if (missing.length) console.log(`  rebuild-only (catalog entries not in the live registry): ${missing.join(', ')}`);

live.close();
temp.close();
if (!KEEP) {
  for (const suffix of ['', '-wal', '-shm']) {
    const f = TEMP + suffix;
    if (fs.existsSync(f)) fs.rmSync(f);
  }
}

console.log('');
if (failed.length) {
  console.log(`rebuild does NOT reproduce: ${failed.join(', ')}`);
  process.exit(1);
}
console.log('rebuild reproduces every content table exactly.');
