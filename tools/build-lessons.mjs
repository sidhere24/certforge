// A bank builder that calls OpenRouter directly.
//
// The subagent tier ran out part-way through the GRE, and the questions that
// had been written were saved. This drives the same job without a subagent:
// it asks the model for one lesson at a time, checks what came back, and
// writes it into the bank.
//
//   node tools/build-lessons.mjs <bank.json> <plan.json>
//
// The plan is a list of lessons to write:
//
//   { "exam": "GRE", "slug": "gre", "lessons": [
//       { "module": "Domain 2: Verbal Reasoning", "key": "GRE-d2s1",
//         "title": "2.1 Reading comprehension: main idea and purpose", "count": 19,
//         "brief": "what these questions should test" } ] }
import fs from 'node:fs';

const BANK = process.argv[2];
const PLAN = process.argv[3];
// The models. Free tier only, and more than one: the free providers
// rate-limit separately, so a rotation keeps the work going when one of them
// says 429. The order is fastest first.
const MODELS = [
  'poolside/laguna-s-2.1:free',
  'nvidia/nemotron-3-ultra-550b-a55b:free',
  'dots-studio/dots-3-note-preview:free',
  'minimax/minimax-m3.1-flash:free',
];
const MODEL = process.argv[4] || MODELS[0];

const key = process.env.OPENROUTER_API_KEY;
if (!key) { console.error('no OPENROUTER_API_KEY'); process.exit(2); }

const plan = JSON.parse(fs.readFileSync(PLAN, 'utf8'));
const bank = JSON.parse(fs.readFileSync(BANK, 'utf8'));

const RULES = `You are writing **original practice questions** for CertForge, an exam-preparation site. Your work goes into a live question bank that learners are marked against.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a brain dump, or a memory of someone else's questions. If a question feels like you have seen it before, write a different one.
2. **Every wrong option gets a reason that says why it is wrong *for this question*.** "Incorrect" is not a reason. "Wrong: the passage says the survey covered only two of the four clinics, and this option treats it as all four" is a reason.
3. **The right option's reason starts with "Correct:"** and says why it is right.
4. **The explanation** says why the answer is right and gives the reasoning, in two or three sentences. It does not repeat the question.
5. **The answer key is spread across the four options.** No option may hold more than about 40% of the key across your batch.
6. **The arithmetic is checked.** For any question with numbers, work out every option by hand, longhand, and confirm that exactly one is right. The reason for a numeric option shows the working that produces it. If you cannot do a calculation reliably, write a different question.
7. **At least three of the questions in the batch are multiple-response** (more than one correct option). For those, "c" is an array like [0, 2].
8. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs two things at once, 5 needs the scenario worked through.
9. **No filler.** If you cannot make a question harder, make it different.

## The shape of the answer

Return **only** a JSON array, no prose before it:

\`\`\`json
[
  {
    "p": "the question, as one string",
    "o": ["first option", "second option", "third option", "fourth option"],
    "c": 0,
    "d": 3,
    "e": "why the answer is right, and the reasoning behind it",
    "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
    "s": "the URL of the page you took the facts from"
  }
]
\`\`\`

"c" is the index of the correct option, counting from zero; an array for a multiple-response question.
"r" has one entry per option, in the same order as "o". The right one starts with "Correct:", the others with "Wrong:".

**Before you answer, check your own work:** every numeric option worked out longhand, exactly one right answer in every single-response item, the key spread across the four options, and no question that repeats one of the questions already in the bank (they are listed below, cut short).

Then, after the JSON, one short line saying how many you wrote and how many you hand-checked.`;

async function callModel(prompt, model = MODEL) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://certforge.local', 'X-Title': 'CertForge bank builder' },
    body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }], temperature: 0.4, max_tokens: 16000 }),
    signal: AbortSignal.timeout(600000),
  });
  const body = JSON.parse(await res.text());
  if (body.error) {
    const err = new Error(`${body.error.code || ''} ${body.error.message || ''}`.slice(0, 200));
    err.code = body.error.code || '';
    err.status = res.status;
    throw err;
  }
  return {
    text: String(body.choices?.[0]?.message?.content || ''),
    cost: Number(body.usage?.cost || 0),
    finish: body.choices?.[0]?.finish_reason || '',
  };
}

// The free providers rate-limit. A pause and a retry is cheaper than
// losing the lesson.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseQuestions(text) {
  const cleaned = text.replace(/```json\s*/i, '').replace(/```\s*$/, '').trim();
  // The JSON array at the start, with the brackets inside strings ignored.
  const start = cleaned.indexOf('[');
  if (start < 0) throw new Error('no array in the reply');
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
    if (c === '[') depth += 1;
    else if (c === ']') { depth -= 1; if (depth === 0) return JSON.parse(cleaned.slice(start, i + 1)); }
  }

  // The reply was cut off. Take the objects that are complete: a truncated
  // answer is not a failure, the questions that did arrive are good, and the
  // rest can be asked for again.
  const body = cleaned.slice(start + 1);
  const objects = [];
  let objStart = 0;
  let objDepth = 0;
  let objString = false;
  let objEscape = false;
  for (let i = 0; i < body.length; i += 1) {
    const c = body[i];
    if (objString) {
      if (objEscape) { objEscape = false; continue; }
      if (c === '\\') { objEscape = true; continue; }
      if (c === '"') objString = false;
      continue;
    }
    if (c === '"') { objString = true; continue; }
    if (c === '{') { if (objDepth === 0) objStart = i; objDepth += 1; continue; }
    if (c === '}') {
      objDepth -= 1;
      if (objDepth === 0) {
        try { objects.push(JSON.parse(body.slice(objStart, i + 1))); } catch { /* not one */ }
      }
    }
  }
  if (!objects.length) throw new Error('the array never closed and nothing was salvageable');
  return objects;
}

const findModule = (title) => {
  let m = (bank.modules || []).find((x) => x.title === title);
  if (!m) { m = { title, lessons: [] }; bank.modules = bank.modules || []; bank.modules.push(m); }
  return m;
};

let spent = 0;
let written = 0;

for (const lesson of plan.lessons) {
  const module = findModule(lesson.module);
  const existing = module.lessons.find((l) => l.source_key === lesson.key);
  const have = (existing?.questions || []).length;
  if (have >= lesson.count) { console.log(`  ${lesson.key}: already has ${have}, skipping`); continue; }

  const already = [];
  for (const m of bank.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) already.push(`${l.source_key}: ${String(q.prompt).replace(/\s+/g, ' ').slice(0, 110)}`);
    }
  }

  const prompt = `${RULES}

---

# What to write

**${lesson.title}** — ${lesson.brief}

Write **${lesson.count - have}** questions on this one topic. The lesson already holds
${have}, so the total should be ${lesson.count}.

Every question in this lesson is about the same topic, so they must not repeat each
other: vary the angle, the numbers, the wording of the prompt and the trap.

The questions already in the bank, cut short, so you do not repeat them:

${already.map((a) => `- ${a}`).join('\n')}`;

  let ok = false;
  for (let attempt = 1; attempt <= 8 && !ok; attempt += 1) {
    // A rate-limited provider is skipped for this attempt: the free
    // providers limit separately, so the next one is usually free.
    const model = MODELS[(attempt - 1) % MODELS.length];
    try {
      const { text, cost } = await callModel(prompt, model);
      spent += cost;
      const items = parseQuestions(text);
      if (!items.length) throw new Error('no questions in the reply');

      // Check them here, before they touch the bank.
      const good = [];
      let dropped = 0;
      for (const it of items) {
        const p = String(it.p || '').trim();
        const o = (it.o || []).map((x) => String(x).trim());
        const r = (it.r || []).map((x) => String(x).trim());
        const raw = it.c;
        // A multiple-response item carries the first correct index in
        // "correct" and the whole list in "correctIndices".
        const multiple = Array.isArray(raw);
        const indices = (multiple ? raw : [raw]).map(Number);
        if (!p || o.length < 2) { dropped += 1; continue; }
        // Four options is the house shape.
        if (o.length !== 4) { dropped += 1; continue; }
        if (r.length !== o.length) { dropped += 1; continue; }
        if (!r.some((x) => x.startsWith('Correct:'))) { dropped += 1; continue; }
        if (!r.some((x) => x.startsWith('Wrong:'))) { dropped += 1; continue; }
        if (!indices.length || indices.some((i) => !Number.isInteger(i) || i < 0 || i > 3)) { dropped += 1; continue; }
        const question = {
          prompt: p,
          options: o,
          correct: multiple ? indices[0] : indices[0],
          difficulty: it.d ?? 3,
          explanation: String(it.e || '').trim(),
          optionReasons: r,
          source: String(it.s || '').trim(),
        };
        if (multiple) question.correctIndices = indices;
        good.push(question);
      }
      if (!good.length) throw new Error('every question failed the shape check');

      // The lesson, and the question count.
      let target = existing;
      if (!target) {
        target = { source_key: lesson.key, title: lesson.title, questions: [], tasks: [], interview: [], screenshot_plan: [] };
        module.lessons.push(target);
      }
      target.questions = (target.questions || []).concat(good);
      written += good.length;
      console.log(`  ${lesson.key}: +${good.length} questions (${target.questions.length} in the lesson)${dropped ? `, ${dropped} dropped` : ''}`);
      ok = true;

      // Write it out after every lesson, so a kill loses nothing.
      fs.writeFileSync(BANK, `${JSON.stringify(bank, null, 2)}\n`);
    } catch (e) {
      const rateLimited = /429|terminated|fetch failed|ECONNRESET|Provider returned/i.test(String(e.message || e));
      console.log(`  ${lesson.key}: attempt ${attempt} on ${model.split('/')[1]} failed - ${String(e.message || e).slice(0, 90)}`);
      if (attempt === 8) break;
      // A rate limit needs a longer pause than a bad answer.
      await sleep(rateLimited ? 12000 : 4000);
    }
  }
}

fs.writeFileSync(BANK, `${JSON.stringify(bank, null, 2)}\n`);
console.log(`\n  ${written} questions written; the model cost $${spent.toFixed(4)}`);
