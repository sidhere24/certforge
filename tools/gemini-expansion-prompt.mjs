// A prompt for Gemini, per examination that is short of questions.
//
// The examinations with fewer questions than the target are listed with the
// lessons they need questions for, so the model writes into the right place
// and the questions arrive in the shape the bank builder expects.
//
// One prompt is written per examination, not per lesson: the same prompt can
// be pasted again and again, each time bringing back a fresh batch, and the
// ingester drops anything that repeats what is already in the bank.
//
//   node tools/gemini-expansion-prompt.mjs                 (write every prompt)
//   node tools/gemini-expansion-prompt.mjs OKTA-OCA AZ-204 (write two)
//   node tools/gemini-expansion-prompt.mjs --list          (show the gaps)
//   node tools/gemini-expansion-prompt.mjs --target=300    (a different target)
//
// The prompts land in docs/gemini-prompts/<EXAM-ID>.md. Paste one into
// Google AI Studio, take the JSON it returns, and drop it in
// data/inbox/<EXAM-ID>.json for the orchestrator to place and check.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\//, '')), '..');
const OUT = path.join(ROOT, 'docs', 'gemini-prompts');

// The floor. The older banks on this site run from 250 to 460 questions; the
// newer ones stopped at 170, which is thin for a mock that draws from the
// bank and thinner for a learner who has seen the bank before.
const TARGET = Number((process.argv.find((a) => a.startsWith('--target=')) || '').split('=')[1] || 300);
// How many questions one response should carry. Gemini can hold far more
// than this, but a response that is too long gets truncated, and a truncated
// JSON file is a wasted round.
const BATCH = Number((process.argv.find((a) => a.startsWith('--batch=')) || '').split('=')[1] || 40);

const contracts = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'EXAM_CONTRACTS.json'), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'raw', 'MICROSOFT_EXAM_CATALOG.json'), 'utf8'));
const catList = catalog.exams || catalog;

// --- the published banks, and how short each one is ---------------------------

const banks = [];
for (const file of fs.readdirSync(path.join(ROOT, 'seed', 'courses'))) {
  if (!file.endsWith('.json')) continue;
  let def;
  try { def = JSON.parse(fs.readFileSync(path.join(ROOT, 'seed', 'courses', file), 'utf8')); } catch { continue; }
  const count = (def.modules || []).reduce((a, m) => a + (m.lessons || []).reduce((b, l) => b + (l.questions || []).length, 0), 0);
  if (count >= TARGET) continue;
  banks.push({ file, def, count, gap: TARGET - count });
}
banks.sort((a, b) => b.gap - a.gap);

if (process.argv.includes('--list')) {
  console.log(`${banks.length} published banks below ${TARGET} questions`);
  for (const b of banks) console.log(`  ${String(b.count).padStart(4)}Q  +${String(b.gap).padStart(3)}  ${b.def.exam}`);
  console.log(`\n${banks.reduce((a, b) => a + b.gap, 0)} questions in all`);
  process.exit(0);
}

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const wanted = only.length ? banks.filter((b) => only.includes(b.def.exam)) : banks;

// --- the master prompt --------------------------------------------------------

const master = `You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## How much to write

**Write ${BATCH} questions.** That is the most that fits in one answer without being cut
off. Write more if you can keep them good — but never at the cost of the checks below.
Spread them across the lessons: every lesson in the list below should get at least one, and
the lessons with more syllabus in them should get more.

## The shape of the answer

Return **only** a JSON object, no prose before it, in exactly this shape:

\`\`\`json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
\`\`\`

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, every lesson covered, and no question that repeats one of the questions already
in the bank (they are listed below, cut short — do not write the same question again).

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.`;

// --- the per-examination card -------------------------------------------------

const cards = [];
for (const bank of wanted) {
  const exam = bank.def.exam;
  const contract = contracts[exam] || {};
  const entry = catList.find((e) => e.id === exam || e.code === exam) || {};
  const lessons = [];
  const existing = [];
  for (const m of bank.def.modules || []) {
    for (const l of m.lessons || []) {
      lessons.push({
        key: l.source_key,
        title: l.title,
        domain: m.title,
        have: (l.questions || []).length,
      });
      for (const q of l.questions || []) {
        existing.push(`${l.source_key}: ${String(q.prompt || '').replace(/\s+/g, ' ').slice(0, 110)}`);
      }
    }
  }
  const blueprint = (contract.domains || []).map((d) => `${d.name}${d.weight ? ` (${d.weight})` : ''}`).join('\n');
  const sources = Object.entries(contract.sources || {}).map(([k, v]) => `- ${k}: ${v}`).join('\n') || `- the examination page: ${contract.examUrl || entry.studyGuideUrl || 'the examining body\'s own site'}`;
  const taking = contract.taking
    ? Object.entries(contract.taking)
      .filter(([, v]) => v)
      .map(([k, v]) => `- ${k}: ${v}`)
      .join('\n')
    : null;

  cards.push({
    exam,
    slug: bank.def.slug,
    name: entry.name || bank.def.title || exam,
    body: contract.vendor || entry.vendor || 'the examining body',
    have: bank.count,
    need: bank.gap,
    blueprint,
    sources,
    taking,
    lessons,
    existing,
    file: bank.file,
  });
}

fs.mkdirSync(OUT, { recursive: true });
for (const card of cards) {
  const lessonLines = card.lessons.map((l) => `- ${l.key} — ${l.title}   (domain: ${l.domain}; ${l.have} questions already)`).join('\n');
  const existingBlock = card.existing.length
    ? `\n## The questions already in the bank\n\nDo not write these again. They are cut short so you can see the angle each one takes.\n\n${card.existing.map((e) => `- ${e}`).join('\n')}\n`
    : '';
  const doc = `# ${card.exam} — ${card.name}

${master}

---

# This examination

- **Exam code:** ${card.exam}
- **Course slug:** ${card.slug}
- **Examining body:** ${card.body}
- **The bank has ${card.have} questions. The floor is ${TARGET}, so it needs ${card.need} more — this round should bring ${Math.min(BATCH, card.need)}.**

## The published blueprint

${card.blueprint || '- the body publishes no domain list for this examination'}
${card.taking ? `\n## How the real examination is taken\n\n${card.taking}\n` : ''}
## Where the facts come from

${card.sources}

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

${lessonLines}
${existingBlock}
## What to hand back

The JSON object, exactly as specified above, with ${Math.min(BATCH, card.need)} questions in
it. Nothing else except the two short lines of self-check at the end.
`;
  fs.writeFileSync(path.join(OUT, `${card.exam}.md`), doc);
}

console.log(`${cards.length} prompt(s) written to docs/gemini-prompts/ (target ${TARGET}, ${BATCH} per round)`);
for (const c of cards) console.log(`  ${c.exam.padEnd(18)} ${String(c.have).padStart(4)}Q  +${c.need}`);
