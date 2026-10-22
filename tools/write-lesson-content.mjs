// Write the teaching content for the lessons that have questions but no body.
//
// A question bank is not a course. A lesson needs an overview, a teaching
// section, the things the learner will be able to do, a set of tasks, the
// interview pairs that turn the material into a conversation, and a plan for
// the screenshots. The teaching gate checks for them, and they are what makes
// a bank a course.
//
//   node tools/write-lesson-content.mjs <bank.json> <plan.json>
//
// The plan is [{ "module": "...", "key": "GRE-d2s1", "title": "...", "source": "https://..." }]
import fs from 'node:fs';

const BANK = process.argv[2];
const PLAN = process.argv[3];
const MODEL = process.argv[4] || 'poolside/laguna-s-2.1:free';

const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const plan = JSON.parse(fs.readFileSync(PLAN, 'utf8'));
const bank = JSON.parse(fs.readFileSync(BANK, 'utf8'));

const RULES = `You are writing the teaching content for one lesson of a GRE General Test course at CertForge, an exam-preparation site. The learner reads this before they practise, and the practice questions in the same lesson are set on exactly this material.

## What to produce

Return ONLY a JSON object, no prose before it:

\`\`\`json
{
  "overview": "two or three sentences, plain, saying what this lesson is about and why it is on the examination",
  "content": "the lesson body in markdown",
  "notes": "a markdown bullet list of the things worth remembering",
  "est_minutes": 40,
  "tasks": ["three or four things the learner does, each one an instruction, not a topic"],
  "interview": [
    { "q": "a question an interviewer would ask", "a": "the answer", "why": "why the answer is the one" }
  ],
  "screenshotPlan": [
    { "caption": "a short caption", "whatToShow": "what the screenshot should show", "source": "the URL it comes from" }
  ]
}
\`\`\`

## The shape of the lesson body

The "content" field is markdown with these headings, in this order:

\`\`\`
## What this is
Two or three paragraphs: what this part of the examination measures, what the learner is being asked to do, and the thing about it that people get wrong.

## What you will be able to do
A bullet list of five or six things, each starting with a verb, each saying something the learner can actually do afterwards.

## The key ideas
The ideas themselves, each under a bold heading. Explain the reasoning, and show the short worked example that settles it. Use plain words. Do not use jargon without saying what it means.

## A worked example
One example, worked all the way through, with the reasoning shown.

## Common traps
The mistakes candidates make here, and what to do instead.

## Checklist
A bullet list of the checks the learner should run through their own answers.
\`\`\`

The "notes" field is a markdown bullet list - five to eight short lines, each one a fact or a rule worth remembering. The "tasks" are things the learner does, written as instructions: "Take any two-price purchase and compute the true average cost per unit, then compare it with the plain mean of the two prices."

The "interview" is three or four pairs. The "q" is what an interviewer would ask, the "a" is the full answer with the reasoning, and the "why" says why that is the answer and not the other one. The "screenshotPlan" is one or two entries pointing at the examining body's own page for this topic.

Write about **this lesson's topic only**. Everything in the body must be something the practice questions in the lesson actually test.

**Before you answer:** read the practice questions below and make sure the teaching covers every one of them, and that nothing in the body contradicts an answer key.`;

async function callModel(prompt) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge content' },
    body: JSON.stringify({ model: MODEL, messages: [{ role: 'user', content: prompt }], temperature: 0.3 }),
    signal: AbortSignal.timeout(600000),
  });
  const body = await res.json();
  if (body.error) throw new Error(`${body.error.code || ''} ${body.error.message || ''}`.slice(0, 200));
  return { text: String(body.choices?.[0]?.message?.content || ''), cost: Number(body.usage?.cost || 0) };
}

function parseObject(text) {
  const cleaned = text.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
  const start = cleaned.indexOf('{');
  if (start < 0) throw new Error('no object in the reply');
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = start; i < cleaned.length; i += 1) {
    const c = cleaned[i];
    if (inString) {
      if (escaped) { escaped = false; continue; }
      if (c === '\\') { escaped = true; continue; }
      if (c === '"') inString = false;
      continue;
    }
    if (c === '"') { inString = true; continue; }
    if (c === '{') depth += 1;
    else if (c === '}') { depth -= 1; if (depth === 0) return JSON.parse(cleaned.slice(start, i + 1)); }
  }
  throw new Error('the object never closed');
}

const findLesson = (moduleTitle, sourceKey) => {
  for (const m of bank.modules || []) {
    if (m.title !== moduleTitle) continue;
    for (const l of m.lessons || []) if (l.source_key === sourceKey) return l;
  }
  return null;
};

let spent = 0;
for (const item of plan) {
  const lesson = findLesson(item.module, item.key);
  if (!lesson) { console.log(`  ${item.key}: not in the bank`); continue; }
  if (lesson.content && String(lesson.content).length > 500) { console.log(`  ${item.key}: already has content`); continue; }

  const questions = (lesson.questions || []).map((q) => {
    const right = Array.isArray(q.correctIndices) ? q.correctIndices : [q.correct];
    return `- ${q.prompt}\n  options: ${(q.options || []).join(' | ')}\n  answer: ${right.map((i) => String.fromCharCode(65 + i)).join(',')}`;
  }).join('\n');

  const prompt = `${RULES}

---

# This lesson

- **Lesson:** ${item.key} — ${item.title}
- **Source page for the screenshots:** ${item.source}

The practice questions in this lesson, which the teaching must cover exactly:

${questions}`;

  let ok = false;
  for (let attempt = 1; attempt <= 3 && !ok; attempt += 1) {
    try {
      const { text, cost } = await callModel(prompt);
      spent += cost;
      const parsed = parseObject(text);
      const content = String(parsed.content || '');
      if (content.length < 400) throw new Error('the lesson body is too short');
      if (!/## What you will be able to do/.test(content)) throw new Error('the body has no learning outcomes');
      if (!/## Checklist/.test(content)) throw new Error('the body has no checklist');

      lesson.overview = String(parsed.overview || '').trim();
      lesson.content = content;
      lesson.notes = String(parsed.notes || '').trim();
      lesson.est_minutes = Number(parsed.est_minutes || 40);
      lesson.tasks = (parsed.tasks || []).map((t) => String(t).trim()).filter(Boolean);
      lesson.interview = (parsed.interview || []).map((i) => ({
        q: String(i.q || '').trim(),
        a: String(i.a || '').trim(),
        why: String(i.why || '').trim(),
      })).filter((i) => i.q && i.a);
      lesson.screenshotPlan = (parsed.screenshotPlan || []).map((s) => ({
        caption: String(s.caption || '').trim(),
        whatToShow: String(s.whatToShow || '').trim(),
        source: String(s.source || item.source).trim(),
      })).filter((s) => s.caption);
      lesson.doc_url = item.source;
      lesson.doc_label = item.docLabel || 'The examining body’s own page on this topic';

      console.log(`  ${item.key}: content ${content.length} characters, ${lesson.tasks.length} tasks, ${lesson.interview.length} interview pairs`);
      ok = true;
      fs.writeFileSync(BANK, `${JSON.stringify(bank, null, 2)}\n`);
    } catch (e) {
      console.log(`  ${item.key}: attempt ${attempt} failed - ${String(e.message || e).slice(0, 110)}`);
      if (attempt === 3) break;
    }
  }
}

fs.writeFileSync(BANK, `${JSON.stringify(bank, null, 2)}\n`);
console.log(`\n  the model cost $${spent.toFixed(6)}`);
