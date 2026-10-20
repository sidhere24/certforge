// Where every exam stands.
//
// This is the pick-up point. If a session is cut short - a rate limit, a
// reboot, a lost context - this tool says, for every exam in the build
// plan, what exists and what is missing, and what the next step is. Nothing
// here needs a model or a network: it reads the repository and the database.
//
// Usage:
//   node tools/build-status.mjs              (the whole plan)
//   node tools/build-status.mjs --todo       (only what is not built yet)
//   node tools/build-status.mjs --exam=CISM  (one exam)
import fs from 'node:fs';

const contracts = JSON.parse(fs.readFileSync('seed/raw/EXAM_CONTRACTS.json', 'utf8'));
const catalog = JSON.parse(fs.readFileSync('seed/raw/MICROSOFT_EXAM_CATALOG.json', 'utf8'));
const queue = JSON.parse(fs.readFileSync('data/content-queue.json', 'utf8'));
const { all, get } = await import('../src/db.js');

const liveCourses = new Map();
for (const r of all(`SELECT c.id AS slug, c.exam_id, c.slug, c.title, c.published,
    COUNT(q.id) AS questions,
    SUM(CASE WHEN q.correct_indices <> '[]' THEN 1 ELSE 0 END) AS multi
  FROM courses c JOIN modules m ON m.course_id = c.id JOIN lessons l ON l.module_id = m.id
  LEFT JOIN questions q ON q.lesson_id = l.id
  GROUP BY c.id`)) liveCourses.set(r.exam_id, r);

const liveExams = new Map();
for (const r of all('SELECT id, short_code, name, vendor, status, passing_score, passing_scale FROM exams')) liveExams.set(r.id, r);

const files = new Map();
for (const f of fs.readdirSync('seed/courses').filter((x) => x.endsWith('.json'))) {
  try {
    const j = JSON.parse(fs.readFileSync(`seed/courses/${f}`, 'utf8'));
    if (j.exam) files.set(j.exam, { file: f, slug: j.slug, questions: (j.modules || []).flatMap((m) => m.lessons || []).flatMap((l) => l.questions || []).length });
  } catch { /* a file being written right now */ }
}

const wanted = process.argv.find((a) => a.startsWith('--exam='))?.split('=')[1];
const todoOnly = process.argv.includes('--todo');

const rows = [];
for (const entry of queue.queue || []) {
  const code = entry.code;
  // The queue's code may be the vendor's short code; the contracts are keyed
  // by our exam id. The catalogue is the bridge.
  const catalogEntry = catalog.find((e) => e.id === code
    || e.code === code
    || String(e.shortCode || '').toLowerCase() === String(code).toLowerCase());
  const id = catalogEntry?.id || code;
  const contract = contracts[id];
  const resolvedCode = id;
  const file = files.get(resolvedCode);
  const live = liveCourses.get(resolvedCode);
  const examRow = liveExams.get(resolvedCode);
  const state = live && live.questions > 0 ? 'live'
    : file && file.questions >= 100 ? 'built'
      : file ? 'partial'
        : contract ? 'planned' : 'queued';
  rows.push({
    code: resolvedCode, name: entry.name || catalogEntry?.name || code, vendor: entry.vendor || catalogEntry?.vendor || '?',
    state, contract: Boolean(contract), catalog: Boolean(catalogEntry),
    file: file?.file || null, fileQuestions: file?.questions || 0,
    liveQuestions: live?.questions || 0, multi: live?.multi || 0,
    published: live ? Boolean(live.published) : false,
    slug: live?.slug || file?.slug || null,
    examRow: examRow ? `${examRow.status}${examRow.passing_score ? `, pass ${examRow.passing_score}/${examRow.passing_scale}` : ''}` : 'no exam row',
  });
}

const MARK = { live: 'LIVE', built: 'BUILT', partial: 'PART', planned: 'PLAN', queued: 'QUEUE' };
const list = wanted ? rows.filter((r) => r.code === wanted || r.code.toLowerCase() === String(wanted).toLowerCase()) : (todoOnly ? rows.filter((r) => r.state !== 'live') : rows);

console.log(`the build plan: ${rows.length} exams\n`);
const counts = rows.reduce((a, r) => { a[r.state] = (a[r.state] || 0) + 1; return a; }, {});
console.log(`  live ${counts.live || 0} | built but not published ${counts.built || 0} | partial ${counts.partial || 0} | planned ${counts.planned || 0} | queued ${counts.queued || 0}\n`);

for (const r of list) {
  const problems = [];
  if (!r.contract && r.state !== 'live') problems.push('no contract');
  if (r.state === 'live' && !r.contract) problems.push('live but no contract');
  if (r.state === 'live' && !r.published) problems.push('unpublished');
  if (r.state === 'partial') problems.push(`${r.fileQuestions} questions only`);
  if (r.state === 'live' && r.multi === 0) problems.push('no multiple-response items');
  console.log(`  ${MARK[r.state]} ${r.code.padEnd(22)} ${String(r.vendor).padEnd(14)} ${String(r.liveQuestions || r.fileQuestions).padStart(4)}Q ${r.multi ? `${r.multi} multi` : '        '}  ${r.name.slice(0, 44).padEnd(46)} ${problems.join('; ')}`);
}

const todo = rows.filter((r) => r.state !== 'live');
if (todo.length) {
  console.log(`\n${todo.length} to go. For each: read the contract, build the bank, validate, publish.`);
  console.log('The contracts carry the vendor\'s published blueprint; the queue carries the plan.');
}
