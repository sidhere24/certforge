// Write a real introduction for every module that has none, or has a stub.
//
// WHY
//   113 modules opened with no introduction at all, and another 120 had a
//   fragment such as "Threat hunting, defending and security ops." or a
//   generator's note such as "Domain objectives for Network design at weight
//   30%." A first-time learner lands on the module page with no statement of
//   what the module is for.
//
// HOW THE TEXT IS WRITTEN
//   Only from the module's own lessons and questions. The introduction is
//   deliberately structural rather than paraphrased: it names the lesson range,
//   the number of lessons and the practice the module carries. That keeps it
//   grammatical for every module, and it cannot invent a fact about the exam or
//   the subject. The lessons themselves (and their own overviews) do the
//   teaching; this line tells the learner what they are walking into.
//
//   A module keeps its existing one-line summary when it has one, because that
//   line was written about the subject; the new sentence is appended to it.
//   Generated meta-text ("Domain objectives for ... at weight 30%") is dropped,
//   not kept.
//
//   Six modules are signposts for a retired or shared exam. They have no
//   questions and one lesson, and their lesson text always has the same three
//   sections, so they get a signpost sentence instead of a lesson list.
//
// SAFETY
//   - Only a module whose summary is empty or under 12 words is touched. A
//     written introduction is never overwritten.
//   - Seed course files are updated where they exist and their own summary is
//     also thin; the live modules table is updated for every module, including
//     the database-only courses. A seed file that disagrees for another reason
//     is reported, not overwritten.
//   - Dry run by default; a second --apply run reports zero changes.
//
// Usage:
//   node tools/build-module-intros.mjs            # dry run
//   node tools/build-module-intros.mjs --apply
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const APPLY = process.argv.includes('--apply');
const DIR = path.join('seed', 'courses');
const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean);
const isThin = (s) => !String(s || '').trim() || words(s).length < 12;

// A summary a generator wrote about the bank rather than the subject.
const META = /^(domain objectives?\b.*|domain\s+\d+\s*:.*|objectives\b.*|covers?\b.*\bat weight\b.*|this module\b.*)/i;

const COUNT = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

// Lesson titles are labels, so they are quoted rather than glued into a
// sentence. Strip any quote mark a title already carries so the pair is clean.
function quote(title) {
  return `\u201c${String(title || '').replace(/[\u201c\u201d"]/g, "'").trim()}\u201d`;
}

function arc(lessons) {
  const n = lessons.length;
  const count = COUNT[n] || String(n);
  const noun = n === 1 ? 'lesson' : 'lessons';
  const titles = n === 1
    ? quote(lessons[0].title)
    : n === 2
      ? `${quote(lessons[0].title)} and ${quote(lessons[1].title)}`
      : `from ${quote(lessons[0].title)} to ${quote(lessons[n - 1].title)}`;
  return `${count} ${noun}, ${titles}`;
}

function practice(lessons, questions) {
  if (!questions) return '';
  const setPerLesson = lessons.length > 1 && lessons.every((l) => l.questions > 0);
  return `, with ${questions} practice question${questions === 1 ? '' : 's'}${setPerLesson ? ', one set per lesson' : ''}`;
}

const SIGNPOST = 'Where the preparation for this certification lives now: which course to continue with instead, and what happened to the material that used to be here.';

// An introduction this tool wrote on an earlier run. A module that is still
// under 12 words must be regenerated, not prefixed with its own old sentence.
const GENERATED = /(?:^|\. )(?:One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|\d+) lessons?, (?:from |\u201c)/;

// The first sentence of the lesson's own overview, as a coverage clause. Used
// only when the structural sentence is still too short to orient a learner.
// "This lesson explains how to ..." is stripped so the clause follows "It
// covers"; nothing is added that the lesson does not already say.
function coverSentence(lesson) {
  let s = String(lesson.overview || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  const stop = s.search(/[.!?](\s|$)/);
  if (stop > 0) s = s.slice(0, stop);
  s = s.replace(/^(This lesson explains how to|This lesson explains|This lesson teaches you to|This lesson teaches|This lesson shows how to|This lesson covers|This lesson introduces|In this lesson,? you will learn to|You will learn to|You will learn)\s+/i, '');
  s = s.replace(/[.:;,\s]+$/, '').trim();
  if (words(s).length < 4) return '';
  if (/^[A-Z][a-z]/.test(s)) s = s.charAt(0).toLowerCase() + s.slice(1);
  return `It covers ${s}.`;
}

function introduction(module, lessons, questions) {
  const signpost = lessons.length === 1
    && questions === 0
    && /^what happened to this course$/i.test(String(module.title || '').trim());
  if (signpost) return SIGNPOST;

  const raw = String(module.summary || '').trim();
  const existing = META.test(raw) || GENERATED.test(raw) ? '' : raw;
  const sentence = `${arc(lessons)}${practice(lessons, questions)}.`;
  let text = !existing
    ? sentence
    : `${existing}${/[.!?]$/.test(existing) ? ' ' : '. '}${sentence}`;

  // A one-lesson module with a short title clears the structural sentence in
  // fewer than 12 words, which is exactly what the audit calls a thin
  // introduction. Add the lesson's own coverage line rather than boilerplate.
  if (words(text).length < 12) {
    const cover = coverSentence(lessons[0]);
    if (cover) text = `${text} ${cover}`;
  }
  return text;
}

const db = new DatabaseSync(path.join('data', 'lms.db'));
const modules = db.prepare(`
  SELECT m.id, m.title, m.summary, c.slug
    FROM modules m JOIN courses c ON c.id = m.course_id
   ORDER BY c.slug, m.position, m.id
`).all();

const plan = [];
for (const m of modules) {
  if (!isThin(m.summary)) continue;
  const lessons = db.prepare('SELECT id, title, overview FROM lessons WHERE module_id = ? ORDER BY position, id').all(m.id)
    .map((l) => ({ ...l, questions: db.prepare('SELECT COUNT(*) AS n FROM questions WHERE lesson_id = ?').get(l.id).n }));
  if (!lessons.length) continue;
  const questions = lessons.reduce((n, l) => n + l.questions, 0);
  const text = introduction(m, lessons, questions);
  if (!text || new Set(words(text)).size < 4) continue;
  plan.push({ id: m.id, slug: m.slug, title: m.title, old: m.summary, text, lessons: lessons.length, questions });
}

console.log(`modules: ${modules.length}; needing an introduction: ${plan.length}`);
const ALL = process.argv.includes('--all');
const show = ALL ? plan : plan.slice(0, 40);
for (const p of show) {
  console.log(`\n${p.slug} / ${p.title}  (${p.lessons} lessons, ${p.questions} questions)`);
  console.log(`  was: ${p.old ? JSON.stringify(p.old) : '(empty)'}`);
  console.log(`  new: ${p.text}`);
}
if (plan.length > show.length) console.log(`\n... and ${plan.length - show.length} more.`);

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

const bySlug = new Map();
for (const p of plan) {
  if (!bySlug.has(p.slug)) bySlug.set(p.slug, []);
  bySlug.get(p.slug).push(p);
}

const drift = [];
let seeded = 0;
for (const [slug, items] of bySlug) {
  const entry = seedFiles.get(slug);
  if (!entry) continue;
  let changed = false;
  for (const item of items) {
    const target = (entry.bank.modules || []).find((x) => x.title === item.title);
    if (!target) {
      drift.push(`${slug} / ${item.title} (module is not in the seed file)`);
      continue;
    }
    if (!isThin(target.summary)) {
      drift.push(`${slug} / ${item.title} (seed summary differs and is not thin)`);
      continue;
    }
    target.summary = item.text;
    changed = true;
    seeded += 1;
  }
  if (changed) fs.writeFileSync(entry.full, JSON.stringify(entry.bank, null, 2) + '\n', 'utf8');
}

db.exec('BEGIN');
try {
  const setModule = db.prepare('UPDATE modules SET summary = ? WHERE id = ?');
  for (const p of plan) setModule.run(p.text, p.id);
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
} finally {
  db.close();
}
console.log(`\nwrote ${seeded} seed module introduction(s) and ${plan.length} database row(s).`);
for (const d of drift) console.log(`  KEPT LIVE ${d}`);
