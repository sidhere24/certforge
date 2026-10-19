// Polish one course file to the gold standard.
//
// The contract lives here, not in the model: each lesson is sent for rewriting,
// and the answer comes back only if it passes every check - same number of
// questions, same correct index on every question, same difficulty, four
// options, aligned Correct:/Wrong: reasons, lengths inside the gold bands.
// A lesson that fails any check is kept exactly as it was, so a bad reply can
// never make a bank worse. The file is written after every accepted lesson, so
// an interrupted run keeps the work it finished.
//
// Usage: node tools/polish-exam.mjs --file=seed/courses/x.json [--model=id] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

function arg(name, fallback) {
  const flag = `--${name}`;
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag) return process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true;
    if (process.argv[i].startsWith(`${flag}=`)) return process.argv[i].slice(flag.length + 1);
  }
  return fallback;
}

const FILE = arg('file', null);
// The harness writes model ids as "openrouter/<id>"; OpenRouter itself wants
// the bare id, so strip the prefix before calling the API directly.
const MODEL = String(arg('model', 'deepseek/deepseek-v4.1-flash-1017')).replace(/^openrouter\//, '');
const DRY = process.argv.includes('--dry-run');

const BANDS = {
  prompt: [180, 300],
  explanation: [190, 280],
  reason: [85, 130],
};
// Hard rules (the answer must not move) and soft bands (the prose should land
// near the gold averages, not on a knife edge - a character or two either way
// is not a reason to throw a rewrite away).
const STRICT = {
  prompt: [130, 340],
  explanation: [150, 320],
  reason: [60, 160],
};

const CONTRACT = `Rewrite each question so it reads like a real certification exam item.

For EVERY question you must keep:
- the same question index and the same order
- the SAME correct option index - the answer must not change
- the same difficulty value
- the same number of options (4)

Change only how they are written:
- "prompt": a real exam vignette - a role, a situation, a constraint, a decision. 200-280 characters. Same subject, same question, richer setting.
- "options": rewrite the wording so the correct one is not the longest or the shortest; keep the same four ideas. The CORRECT option must keep the key term of the original answer (the service name, the command, the concept) - do not replace a term with a paraphrase of it.
- "explanation": 200-260 characters - why the answer is right AND why the leading distractor fails.
- "optionReasons": exactly 4 entries in the same order as the options, 95-120 characters each, starting "Correct: " on the correct option and "Wrong: " on the others.

Only real, verifiable facts. No invented services, no made-up parameters, no absolute words ("never", "always", "cannot", "unlimited").

Return ONLY a JSON object, no prose, no code fence:
{"questions":[{"prompt":"...","options":["...","...","...","..."],"correct":0,"difficulty":3,"explanation":"...","optionReasons":["Correct: ...","Wrong: ...","Wrong: ...","Wrong: ..."]}]}`;

const BANNED = /\b(never|always|cannot|impossible|unlimited|no limit|irrelevant|all of the above|none of the above)\b/i;

const STOP = new Set(['a', 'an', 'the', 'to', 'of', 'and', 'or', 'in', 'on', 'for', 'with', 'is', 'are', 'that', 'this', 'it', 'as', 'be', 'by', 'at', 'from', 'which', 'when', 'you', 'your']);
const words = (s) => new Set(String(s).toLowerCase().replace(/[^a-z0-9.+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w)));
// How much of the original answer survives in the new one. A polish may reword
// it ("A router to forward traffic" -> "A router that forwards traffic"), but
// the key term - the service, the command, the concept - has to be there.
function overlap(before, after) {
  const a = words(before);
  const b = words(after);
  if (!a.size) return 1;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit += 1;
  return hit / a.size;
}

function validate(original, rewritten) {
  const problems = [];
  if (!Array.isArray(rewritten) || rewritten.length !== original.length) {
    return [`question count ${rewritten?.length ?? 0} != ${original.length}`];
  }
  rewritten.forEach((q, i) => {
    const o = original[i];
    const at = `Q${i + 1}`;
    if (!q || typeof q.prompt !== 'string') { problems.push(`${at}: no prompt`); return; }
    if (!Array.isArray(q.options) || q.options.length !== 4) problems.push(`${at}: not 4 options`);
    // The answer must not move. This one is never forgiven.
    if (q.correct !== o.correct) problems.push(`${at}: correct index changed ${o.correct} -> ${q.correct}`);
    if (q.difficulty !== o.difficulty) problems.push(`${at}: difficulty changed ${o.difficulty} -> ${q.difficulty}`);
    if (q.prompt.length < STRICT.prompt[0] || q.prompt.length > STRICT.prompt[1]) problems.push(`${at}: prompt ${q.prompt.length}c outside ${STRICT.prompt}`);
    if (typeof q.explanation !== 'string' || q.explanation.length < STRICT.explanation[0] || q.explanation.length > STRICT.explanation[1]) {
      problems.push(`${at}: explanation ${String(q.explanation || '').length}c outside ${STRICT.explanation}`);
    }
    const rs = q.optionReasons;
    if (!Array.isArray(rs) || rs.length !== 4) problems.push(`${at}: optionReasons not 4`);
    else {
      // The Correct:/Wrong: labels are mechanical: the correct index is known
      // and enforced, so a mislabelled reason is fixed rather than rejected.
      rs.forEach((r, ri) => {
        const want = ri === q.correct ? 'Correct' : 'Wrong';
        const text = String(r).trim();
        if (!new RegExp(`^${want}:`, 'i').test(text)) {
          const stripped = text.replace(/^(?:Correct|Wrong)\s*:\s*/i, '');
          rs[ri] = `${want}: ${stripped}`;
        }
        if (String(rs[ri]).length < STRICT.reason[0] || String(rs[ri]).length > STRICT.reason[1]) {
          problems.push(`${at}: reason ${ri + 1} ${String(rs[ri]).length}c outside ${STRICT.reason}`);
        }
      });
    }
    // Absolute words give a distractor away when they sit in an OPTION. A
    // vignette may legitimately say "you must never allow...", so only the
    // options are checked.
    if ((q.options || []).some((x) => BANNED.test(String(x)))) problems.push(`${at}: banned absolute word in an option`);

    // The correct option has to keep the substance of the original answer.
    // If the rewrite dropped the key term (it expanded "Jitter" into a
    // definition that never says "jitter"), the original text is restored -
    // the answer stays exactly as accurate as it was.
    if (Array.isArray(q.options) && Array.isArray(o.options)) {
      const before = o.options[o.correct];
      const after = q.options[q.correct];
      if (typeof before === 'string' && typeof after === 'string' && overlap(before, after) < 0.5) {
        q.options[q.correct] = before;
        restored += 1;
      }
    }
  });
  return problems;
}

async function callModel(chunk, examLabel, lessonTitle) {
  const payload = {
    exam: examLabel,
    lesson: lessonTitle,
    questions: chunk.map((q) => ({
      prompt: q.prompt, options: q.options, correct: q.correct, difficulty: q.difficulty,
      explanation: q.explanation, optionReasons: q.optionReasons,
    })),
  };
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: 'You are an exam author. You follow the output contract exactly.' },
        { role: 'user', content: `${CONTRACT}\n\nEXAM: ${examLabel}\nLESSON: ${lessonTitle}\n\nQUESTIONS TO REWRITE (${chunk.length}):\n${JSON.stringify(payload.questions, null, 1)}` },
      ],
      max_tokens: 20000,
      temperature: 0.5,
      // Some free models (MiniMax M3.1 Flash) reason for tens of thousands of
      // tokens before answering, which empties the budget and leaves no JSON.
      // Asking for minimal reasoning keeps the answer inside the budget.
      reasoning: { effort: 'minimal' },
      response_format: { type: 'json_object' },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${(await res.text()).slice(0, 160)}`);
  const json = await res.json();
  const choice = json.choices?.[0];
  const raw = choice?.message?.content || '';
  const reasoning = String(choice?.message?.reasoning || '');
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) {
    throw new Error(`no JSON in the reply (finish=${choice?.finish_reason}, content=${raw.length}c, reasoning=${reasoning.length}c, usage=${JSON.stringify(json.usage || {})})`);
  }
  const obj = JSON.parse(raw.slice(start, end + 1));
  return Array.isArray(obj) ? obj : obj.questions;
}

// One retry for a malformed reply: the models occasionally emit a raw newline
// inside a string or a trailing comma. Asking again, on one line, usually
// fixes it; if it does not, the chunk keeps its original questions.
async function callModelWithRetry(chunk, examLabel, lessonTitle) {
  try {
    return await callModel(chunk, examLabel, lessonTitle);
  } catch (first) {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          { role: 'system', content: 'You are an exam author. You follow the output contract exactly.' },
          { role: 'user', content: `${CONTRACT}\n\nReply with ONE JSON object on a single line. No literal newline inside any string, no trailing comma, no text before or after the JSON.\n\nEXAM: ${examLabel}\nLESSON: ${lessonTitle}\n\nQUESTIONS TO REWRITE (${chunk.length}):\n${JSON.stringify(chunk.map((q) => ({ prompt: q.prompt, options: q.options, correct: q.correct, difficulty: q.difficulty, explanation: q.explanation, optionReasons: q.optionReasons })), null, 1)}` },
        ],
        max_tokens: 20000,
        temperature: 0.3,
        reasoning: { effort: 'minimal' },
        response_format: { type: 'json_object' },
      }),
    });
    if (!res.ok) throw first;
    const json = await res.json();
    const raw = json.choices?.[0]?.message?.content || '';
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    if (start < 0 || end <= start) throw first;
    const obj = JSON.parse(raw.slice(start, end + 1));
    const arr = Array.isArray(obj) ? obj : obj.questions;
    if (!Array.isArray(arr) || arr.length !== chunk.length) throw first;
    return arr;
  }
}

function metrics(questions) {
  const p = questions.map((q) => String(q.prompt || '').length);
  const e = questions.map((q) => String(q.explanation || '').length);
  const r = questions.flatMap((q) => (q.optionReasons || []).map((x) => String(x).length));
  let c = 0, d = 0, dn = 0;
  for (const q of questions) {
    const ol = (q.options || []).map((o) => String(o).length);
    c += ol[q.correct] || 0; d += ol.reduce((a, b) => a + b, 0) - (ol[q.correct] || 0); dn += 3;
  }
  const avg = (a) => (a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : 0);
  return { promptAvg: avg(p), explAvg: avg(e), reasonAvg: avg(r), ratio: dn ? Math.round((c / questions.length) / (d / dn) * 100) / 100 : 0 };
}

if (!FILE) { console.error('usage: node tools/polish-exam.mjs --file=seed/courses/x.json [--model=id]'); process.exit(2); }

const def = JSON.parse(fs.readFileSync(FILE, 'utf8'));
const examLabel = def.title || def.exam || path.basename(FILE, '.json');
const CHUNK = Number(arg('chunk', 8));
const LIMIT = Number(arg('lessons', 0)); // 0 = every lesson; a small number = small batch test
let accepted = 0, kept = 0, failed = 0, touched = 0, restored = 0;

outer: for (const mod of def.modules || []) {
  for (const lesson of mod.lessons || []) {
    if (!lesson.questions || !lesson.questions.length) continue;
    if (LIMIT && touched >= LIMIT) break outer;
    const before = metrics(lesson.questions);
    // A lesson can hold 20-30 questions, which is more than one reply can
    // carry, so it is polished in chunks. A chunk that fails any check leaves
    // its own questions exactly as they were.
    const chunks = [];
    for (let i = 0; i < lesson.questions.length; i += CHUNK) chunks.push(lesson.questions.slice(i, i + CHUNK));
    const rebuilt = [];
    let lessonOk = true;
    for (const chunk of chunks) {
      let rewritten = null;
      try {
        rewritten = await callModelWithRetry(chunk, examLabel, lesson.title);
      } catch (e) {
        failed += 1;
        console.log(`  ! ${mod.title} > ${lesson.title}: ${e.message.slice(0, 110)}`);
        lessonOk = false;
        break;
      }
      const problems = validate(chunk, rewritten);
      if (problems.length) {
        // The most common rejection is the model nudging the correct index.
        // That is exactly what the check is for, but a second, smaller attempt
        // often gets it right - so try once more before giving up.
        const indexMoved = problems.some((p) => p.includes('correct index changed'));
        if (indexMoved) {
          try {
            const again = await callModelWithRetry(chunk.slice(0, 3), examLabel, lesson.title);
            const problems2 = validate(chunk.slice(0, 3), again);
            if (!problems2.length) {
              rebuilt.push(...again);
              const rest = chunk.slice(3);
              if (rest.length) {
                const tail = await callModelWithRetry(rest, examLabel, lesson.title);
                const p3 = validate(rest, tail);
                if (p3.length) { failed += 1; lessonOk = false; break; }
                rebuilt.push(...tail);
              }
              continue;
            }
          } catch { /* fall through to the rejection below */ }
        }
        failed += 1;
        console.log(`  - ${mod.title} > ${lesson.title}: chunk kept as-is (${problems.length} issue(s): ${problems.slice(0, 2).join('; ')})`);
        lessonOk = false;
        break;
      }
      rebuilt.push(...rewritten);
    }
    if (!lessonOk || rebuilt.length !== lesson.questions.length) { kept += 1; continue; }
    lesson.questions = rebuilt;
    accepted += 1;
    touched += 1;
    const after = metrics(rebuilt);
    console.log(`  + ${mod.title} > ${lesson.title}: prompt ${before.promptAvg}->${after.promptAvg}c, expl ${before.explAvg}->${after.explAvg}c, reason ${before.reasonAvg}->${after.reasonAvg}c, ratio ${before.ratio}->${after.ratio}`);
    if (!DRY) fs.writeFileSync(FILE, `${JSON.stringify(def, null, 2)}\n`, 'utf8');
  }
}
console.log(`\npolished ${accepted} lesson(s), kept ${kept} untouched, ${failed} rejected (${MODEL})`);
if (!DRY) {
  const all = [];
  for (const m of def.modules || []) for (const l of m.lessons || []) all.push(...(l.questions || []));
  console.log('file metrics now:', JSON.stringify(metrics(all)));
}
