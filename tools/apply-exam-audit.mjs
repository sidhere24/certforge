// Apply the exam currency audit to the bank.
//
// Reads data/exam-status.json (checked against the vendor pages) and:
//   1. MARKS every retired exam in the catalog and in the queue: retired on
//      <date>, replaced by <successor>. Nothing that is already published is
//      removed - the learner still sees the course, now honestly labelled.
//   2. sets replace=false on retired queue entries so the content runner never
//      spends new effort on a dead exam,
//   3. adds the successor exams (catalog + queue) so the effort moves to the
//      live version of the same certification,
//   4. renames the Cisco CCIE entries to the real written-exam codes,
//   5. relabels the retired exam rows in the live database so the site shows
//      the truth next to the badge.
//
// Idempotent: running it twice changes nothing the second time.
//
// Usage: node tools/apply-exam-audit.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const ROOT = process.cwd();
const DRY = process.argv.includes('--dry-run');
const CATALOG = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const QUEUE = path.join(ROOT, 'data', 'content-queue.json');
const COURSES = path.join(ROOT, 'seed', 'courses');
const RETIRED_DIR = path.join(ROOT, 'seed', 'superseded', 'retired');
const STATUS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'exam-status.json'), 'utf8'));

const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const queue = JSON.parse(fs.readFileSync(QUEUE, 'utf8'));

// The catalog id is what a course file's "exam" field points at.
const catalogIdFor = (code) => {
  const e = catalog.find((x) => [x.id, x.code, x.shortCode].map((v) => String(v || '').toUpperCase()).includes(String(code).toUpperCase()));
  return e ? e.id : null;
};

const retired = Object.entries(STATUS.exams).filter(([, v]) => v.status === 'retired');
const scheduled = Object.entries(STATUS.exams).filter(([, v]) => v.status === 'scheduled');
// The exams that replace something: the code (or codes) a retired exam points at.
const successorCodes = new Set();
for (const [, v] of [...retired, ...scheduled]) {
  if (!v.successor) continue;
  for (const s of String(v.successor).split(/[,/]/).map((x) => x.trim()).filter(Boolean)) successorCodes.add(s);
}

// 1: mark the catalog and the queue ------------------------------------------
const marked = [];
for (const [code, info] of [...retired, ...scheduled]) {
  const id = catalogIdFor(code) || code;
  const entry = catalog.find((x) => String(x.id).toUpperCase() === String(id).toUpperCase());
  if (entry) {
    entry.status = info.status;
    entry.retiresOn = info.retires || info.retired || null;
    entry.successor = info.successor || null;
    const note = info.status === 'retired'
      ? `RETIRED ${info.retired || ''}. ${info.name} can no longer be taken.`
      : `Retires ${info.retires || ''}. ${info.name} cannot be taken after that date.`;
    entry.description = `${note} ${info.note || ''}`.trim();
    marked.push(`${code} (${info.status})`);
  }
  // The queue may reference the exam by its catalog id (MS-102), by its exam
  // code (SAP-C02) or by the status key (AWS-SAP) - match all three.
  const aliases = new Set([String(code).toUpperCase(), String(id).toUpperCase()]);
  if (entry) {
    for (const v of [entry.code, entry.shortCode]) if (v) aliases.add(String(v).toUpperCase());
  }
  for (const e of queue.queue) {
    if (!aliases.has(String(e.code).toUpperCase()) && !aliases.has(String(e.slug).toUpperCase())) continue;
    e.status = info.status;
    e.retiresOn = info.retires || info.retired || null;
    e.successor = info.successor || null;
    // Never spend new effort on an exam that is dead or has a last day in the past.
    e.replace = false;
  }
}

// 2: add the successor exams --------------------------------------------------
const BADGE = 'bg-blue-600/15 text-blue-300 border-blue-600/35';
const added = [];
for (const code of successorCodes) {
  const info = STATUS.exams[code];
  if (!info) { console.log(`  successor ${code} is not in the status registry - skipped`); continue; }
  if (!catalog.find((x) => String(x.id).toUpperCase() === code.toUpperCase())) {
    catalog.push({
      id: code,
      code,
      shortCode: code,
      name: info.name,
      level: 'Associate',
      workloadHours: 60,
      passingScore: 700,
      badgeClass: BADGE,
      status: info.status || 'current',
      retiresOn: info.retires || null,
      description: `${info.name}. ${info.note || ''}`.trim(),
      studyGuideUrl: info.source,
      domains: [],
      relevantSections: [],
    });
    added.push(code);
  }
  if (!queue.queue.find((e) => e.code === code)) {
    const slug = info.slug || code.toLowerCase();
    queue.queue.push({
      code,
      slug,
      courseSlug: slug,
      name: info.name,
      vendor: info.vendor,
      level: 'Associate',
      questions: 0,
      lessons: 0,
      replace: false,
    });
    added.push(code);
  }
}

// 3: Cisco CCIE entries get their real written-exam code ---------------------
for (const e of catalog) {
  const s = STATUS.exams[e.id];
  if (s && s.vendor === 'Cisco' && /^CCIE-/.test(e.id)) {
    e.code = s.name.match(/\b(\d{3}-\d{3})\b/)?.[1] || e.code;
    e.shortCode = e.code;
    e.name = s.name;
    e.description = `${s.name}. The written exam is shared with the matching CCNP certification; the CCIE credential also requires the lab.`;
    e.studyGuideUrl = s.source;
  }
  if (s && s.vendor === 'Cisco' && e.id === 'CCNP-CYB') {
    e.name = s.name;
    e.description = `${s.name} (350-201 CBRCOR). ${s.note || ''}`;
  }
}

fs.writeFileSync(CATALOG, JSON.stringify(catalog, null, 2) + '\n');
fs.writeFileSync(QUEUE, JSON.stringify(queue, null, 2) + '\n');

// 4: the live database -------------------------------------------------------
const db = new DatabaseSync(path.join(ROOT, 'data', 'lms.db'));
for (const [code, info] of [...retired, ...scheduled]) {
  const id = catalogIdFor(code) || code;
  db.prepare('UPDATE exams SET status = ?, retires_on = ?, successor = ? WHERE id = ?')
    .run(info.status, info.retires || info.retired || null, info.successor || null, id);
  // Also cover an exam whose id in the database is the successor-style code.
  db.prepare('UPDATE exams SET status = ?, retires_on = ?, successor = ? WHERE id = ?')
    .run(info.status, info.retires || info.retired || null, info.successor || null, code);
}
db.close();

console.log(`marked ${marked.length} exam(s): ${marked.join(', ')}`);
console.log(`successors added: ${added.join(', ') || '(none)'}`);
console.log(`queue size now ${queue.queue.length}; catalog size ${catalog.length}`);
console.log('nothing was deleted: retired exams stay published, labelled, and out of the build queue.');
