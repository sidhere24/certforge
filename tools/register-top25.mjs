// Register the top-25 demand additions in the runner's queue.
//
// The catalogue rows were appended by tools/add-top25-exams.mjs. Sixteen of them
// are genuinely new exams and have no course file yet, so init-content-queue.mjs
// cannot see them (it only queues exams that already have a seed course file).
// The sanctioned path is the register-*.mjs one: give the runner each new exam
// as a queue row, and it builds the file from scratch the way it built every
// other exam that did not exist the first time.
//
//   node tools/register-top25.mjs
//
// Idempotent: running it again changes nothing. It refuses every code that the
// currency registry marks retired, so a dead exam can never enter this queue.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { vendorFor } from './exam-codes.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const QUEUE = path.join(ROOT, 'data', 'content-queue.json');
const CATALOGUE = path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json');
const REGISTRY = path.join(ROOT, 'data', 'exam-status.json');
const COURSES = path.join(ROOT, 'seed', 'courses');

// Demand order, mirroring the order the rows were appended to the catalogue.
// AZ-400 is the one scheduled exam: an exam with a last day may be built only
// while that date stands, so it sits behind AI-900 and gets the date checked
// again the day it is built (registry discipline, see data/exam-status.json).
const NEW = [
  'AI-900', 'AZ-400', 'AZ-700', 'DP-700', 'DP-420', 'DP-600', 'AZ-140',
  'AZ-800', 'AZ-801', 'PL-400', 'GH-300', 'DA0-002', '200-301',
  'GH-900', 'DCA', 'NCA-GENL',
];

const cat = JSON.parse(fs.readFileSync(CATALOGUE, 'utf8'));
const registry = JSON.parse(fs.readFileSync(REGISTRY, 'utf8'));
const q = JSON.parse(fs.readFileSync(QUEUE, 'utf8'));
q._held = q._held || [];

const qCodes = () => new Set([...q.queue, ...q._held].map((e) => String(e.code).toUpperCase()));
const onDisk = (code) => fs.existsSync(path.join(COURSES, `${code.toLowerCase()}.json`));

let added = 0;
const refused = [];
const fresh = [];
for (const code of NEW) {
  const entry = cat.find((c) => [c.id, c.code, c.shortCode].some((v) => String(v || '').toUpperCase() === code));
  if (!entry) { refused.push(`${code}: not in the catalogue`); continue; }
  const reg = registry.exams[Object.keys(registry.exams).find((k) => k.toUpperCase() === code) || ''];
  if (reg && reg.status === 'retired') { refused.push(`${code}: registry says retired - the runner must not build it`); continue; }
  if (onDisk(code)) { refused.push(`${code}: a course file already exists - leave it to the normal queue`); continue; }
  if (qCodes().has(code)) {
    // Repair older registrations that predate the pending flag.
    const existingRow = q.queue.find((e) => String(e.code).toUpperCase() === code);
    if (existingRow && !existingRow.pending) existingRow.pending = true;
    refused.push(`${code}: already in the queue${existingRow ? ' (pending flag added)' : ''}`);
    continue;
  }
  fresh.push({
    code,
    slug: code.toLowerCase(),
    courseSlug: code.toLowerCase(),
    name: entry.name,
    vendor: vendorFor(code),
    level: entry.level || '',
    questions: 0,
    lessons: 0,
    replace: false,
    // The flag init-content-queue.mjs carries across its re-runs, so re-running
    // the queue builder during a build never un-registers these exams.
    pending: true,
  });
}

// Kept in NEW's demand order even though each new row goes to the head.
q.queue = fresh.concat(q.queue);

fs.writeFileSync(`${QUEUE}.tmp`, JSON.stringify(q, null, 2) + '\n', 'utf8');
fs.renameSync(`${QUEUE}.tmp`, QUEUE);

for (const r of refused) console.log(`  skipped ${r}`);
console.log(`registered ${added} new exam(s) at the head of the queue; queue is now ${q.queue.length} row(s), ${q._held.length} held`);
