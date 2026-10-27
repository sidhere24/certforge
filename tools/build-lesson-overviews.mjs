// Give a thin lesson overview a real outcome sentence.
//
// WHY
//   104 lesson overviews are under 12 words. Many are keyword tags - "CIA,
//   authentication, authorisation, accountability." - which tell a first-time
//   learner nothing about what they will be able to do. Thirty-nine of those
//   lessons already carry a "What you will be able to do" list, written by the
//   lesson author.
//
// HOW THE TEXT IS WRITTEN
//   The overview keeps its own keyword line and gains one sentence built only
//   from that lesson's outcome bullets: "You will be able to name ..., explain
//   ..., and describe ...". The bullets are verbatim apart from the leading
//   capital and the joining punctuation, so no claim is added.
//
// WHAT IT DOES NOT DO
//   Lessons with no outcome list are left alone. Their overview is either a
//   complete short sentence ("Implement time intelligence in a Microsoft Fabric
//   semantic model.") or a deliberate keyword tag; padding them would repeat
//   the body that appears directly below.
//
// SAFETY
//   - Only an overview under 12 words is touched, and only when the lesson has
//     at least one outcome bullet.
//   - Seed course files are updated where they exist and their own overview is
//     also thin; the live lessons table is updated for every lesson. A seed
//     file that disagrees for another reason is reported, not overwritten.
//   - Dry run by default; a second --apply run reports zero changes.
//
// Usage:
//   node tools/build-lesson-overviews.mjs            # dry run
//   node tools/build-lesson-overviews.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean);
const isThin = (s) => !String(s || '').trim() || words(s).length < 12;

// The first three outcome bullets are enough for a lead; more turns the
// overview into the checklist that already appears below it.
function outcomes(content) {
  const body = String(content || '');
  const section = body.match(/^#{1,6}\s+What you will be able to do\s*$([\s\S]*?)(?=^#{1,6}\s|$(?![\s\S]))/m);
  if (!section) return [];
  return section[1].split('\n')
    .map((line) => line.trim())
    .filter((line) => /^[-*]\s+/.test(line))
    .map((line) => line.replace(/^[-*]\s+/, '').replace(/[.\s]+$/, '').trim())
    .filter(Boolean)
    .slice(0, 3);
}

function lowerFirst(s) {
  // Leave an acronym or a proper name alone.
  if (/^[A-Z]{2}/.test(s)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function joinList(items) {
  const xs = items.filter(Boolean);
  if (!xs.length) return '';
  if (xs.length === 1) return xs[0];
  if (xs.length === 2) return `${xs[0]} and ${xs[1]}`;
  return `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`;
}

function overviewWithOutcomes(overview, content) {
  const bullets = outcomes(content);
  if (!bullets.length) return '';
  const lead = String(overview || '').trim();
  const sentence = `You will be able to ${joinList(bullets.map(lowerFirst))}.`;
  if (!lead) return sentence;
  return `${lead}${/[.!?]$/.test(lead) ? ' ' : '. '}${sentence}`;
}

const db = new DatabaseSync(path.join('data', 'lms.db'));
const rows = db.prepare(`
  SELECT l.id, l.title, l.overview, l.content, m.title AS module, c.slug
    FROM lessons l
    JOIN modules m ON m.id = l.module_id
    JOIN courses c ON c.id = m.course_id
   ORDER BY c.slug, m.position, m.id, l.position, l.id
`).all();

const plan = [];
for (const row of rows) {
  if (!isThin(row.overview)) continue;
  const text = overviewWithOutcomes(row.overview, row.content);
  if (!text || words(text).length < 12) continue;
  plan.push({ ...row, text });
}

console.log(`lessons: ${rows.length}; under 12 words with an outcome list: ${plan.length}`);
const ALL = process.argv.includes('--all');
for (const p of (ALL ? plan : plan.slice(0, 40))) {
  console.log(`\n${p.slug} / ${p.module} / ${p.title}`);
  console.log(`  was: ${JSON.stringify(p.overview)}`);
  console.log(`  new: ${p.text}`);
}
if (!ALL && plan.length > 40) console.log(`\n... and ${plan.length - 40} more.`);

if (!APPLY) {
  console.log('\nDry run. Re-run with --apply to write seed and database.');
  db.close();
  process.exit(0);
}

// Seed first, so a rebuild produces the same text.
const seedFiles = new Map();
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.json')).sort()) {
  const full = path.join(DIR, f);
  const bank = JSON.parse(fs.readFileSync(full, 'utf8'));
  seedFiles.set(bank.slug, { full, bank });
}

const drift = [];
let seeded = 0;
for (const p of plan) {
  const entry = seedFiles.get(p.slug);
  if (!entry) continue;
  const mod = (entry.bank.modules || []).find((m) => m.title === p.module);
  const lesson = mod && (mod.lessons || []).find((l) => l.title === p.title);
  if (!lesson) {
    drift.push(`${p.slug} / ${p.module} / ${p.title} (lesson is not in the seed file)`);
    continue;
  }
  if (!isThin(lesson.overview)) {
    drift.push(`${p.slug} / ${p.title} (seed overview differs and is not thin)`);
    continue;
  }
  lesson.overview = p.text;
  seeded += 1;
  fs.writeFileSync(entry.full, JSON.stringify(entry.bank, null, 2) + '\n', 'utf8');
}

db.exec('BEGIN');
try {
  const setOverview = db.prepare('UPDATE lessons SET overview = ? WHERE id = ?');
  for (const p of plan) setOverview.run(p.text, p.id);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\nwrote ${seeded} seed overview(s) and ${plan.length} database row(s).`);
for (const d of drift) console.log(`  KEPT LIVE ${d}`);
