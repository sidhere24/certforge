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
const BASELINE_ARG = (() => {
  const flag = '--baseline';
  for (let i = 0; i < process.argv.length; i += 1) {
    if (process.argv[i] === flag && process.argv[i + 1]) return process.argv[i + 1];
    if (process.argv[i].startsWith(flag + '=')) return process.argv[i].slice(flag.length + 1);
  }
  return null;
})();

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
  explanation: [150, 340],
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
function keyTokens(s) {
  const STOPW = new Set(['a','an','the','to','of','and','or','in','on','for','with','is','are','that','this','it','as','be','by','at','from','which','when','you','your','not','no','so','if','can','will','each','other','most','also','than','then','there','these','those','been','being','does','do','use','used','using','into','out','one','two','new','same','only','more','less','such','both','all','any','how','what','why','where','while','after','before','because','about','over','under','between','during','through','per','via','yet','still','even','much','many','some','every','must','should','would','could','may','might','need','make','get','set','run','call','provide','allow','help','mean','based','given','first','second','third','last','next','current','old','good','best','better','large','small','high','low','fast','slow','easy','hard','simple','complex','different','similar','various','several','few','another','own','etc','way','time','point','case','part','end','side','fact','reason','result','value','state','level','type','kind','form','order','number','level']);
  return String(s || '').toLowerCase().replace(/[^a-z0-9+#-]+/g, ' ').split(/\s+/).filter((w) => w && !STOPW.has(w) && w.length > 2);
}

function overlap(before, after) {
  const a = words(before);
  const b = words(after);
  if (!a.size) return 1;
  let hit = 0;
  for (const w of a) if (b.has(w)) hit += 1;
  return hit / a.size;
}

// A question is judged on its own. A chunk is not thrown away because one
// question in it was a near-miss: the good questions are kept, the one that
// failed keeps its original wording.
function questionIssues(original, q, i) {
  const o = original[i];
  const issues = [];
  if (!q || typeof q.prompt !== 'string') return ['no prompt'];
  if (!Array.isArray(q.options) || q.options.length !== 4) issues.push('not 4 options');
  if (q.correct !== o.correct) issues.push(`correct index changed ${o.correct} -> ${q.correct}`);
  if (q.difficulty !== o.difficulty) issues.push(`difficulty changed ${o.difficulty} -> ${q.difficulty}`);
  if (q.prompt.length < STRICT.prompt[0] || q.prompt.length > STRICT.prompt[1]) issues.push(`prompt ${q.prompt.length}c outside ${STRICT.prompt}`);
  if (typeof q.explanation !== 'string' || q.explanation.length < STRICT.explanation[0] || q.explanation.length > STRICT.explanation[1]) {
    issues.push(`explanation ${String(q.explanation || '').length}c outside ${STRICT.explanation}`);
  }
  const rs = q.optionReasons;
  if (!Array.isArray(rs) || rs.length !== 4) issues.push('optionReasons not 4');
  else {
    rs.forEach((r, ri) => {
      const want = ri === q.correct ? 'Correct' : 'Wrong';
      const text = String(r).trim();
      if (!new RegExp(`^${want}:`, 'i').test(text)) {
        const stripped = text.replace(/^(?:Correct|Wrong)\s*:\s*/i, '');
        rs[ri] = `${want}: ${stripped}`;
      }
      if (String(rs[ri]).length < STRICT.reason[0] || String(rs[ri]).length > STRICT.reason[1]) {
        issues.push(`reason ${ri + 1} ${String(rs[ri]).length}c outside ${STRICT.reason}`);
      }
    });
  }
  if ((q.options || []).some((x) => BANNED.test(String(x)))) issues.push('banned absolute word in an option');
  // Two options with the same text is a broken question - the learner would
  // have two right answers or none. The validator catches it, but only after
  // the file is written, so it is caught here first.
  const optSeen = new Set();
  for (const o of q.options || []) {
    const key = String(o).trim().toLowerCase();
    if (optSeen.has(key)) { issues.push('two options have the same text'); break; }
    optSeen.add(key);
  }
  // The correct option has to keep the substance of the original answer. If the
  // rewrite dropped the key term (it expanded "Jitter" into a definition that
  // never says "jitter"), the original text is restored. The question itself
  // is still fine afterwards, so this is a repair, not a rejection.
  if (Array.isArray(q.options) && Array.isArray(o.options)) {
    const before = o.options[o.correct];
    const after = q.options[q.correct];
    if (typeof before === 'string' && typeof after === 'string' && overlap(before, after) < 0.5) {
      q.options[q.correct] = before;
      restored += 1;
    }
  }
  return issues;
}

// Already at the target? Then leave it alone, so a second run only picks up
// the questions that still need work.
// A question only counts as finished when it also reads like an exam item:
// a role, a situation, a constraint - not a bare recall question.
const SCENARIO_MARKER = /\b(you|your|company|organization|team|tenant|customer|department|administrator|engineer|analyst|consultant|architect|manager|developer|student|client|auditor|reviewer|manager|operator|owner)\b/i;

function alreadyGood(q) {
  if (!q || typeof q.prompt !== 'string') return false;
  if (q.prompt.length < 180) return false;
  if (String(q.explanation || '').length < 190) return false;
  const rs = q.optionReasons || [];
  if (rs.length !== 4) return false;
  if (rs.some((r) => String(r).length < 90)) return false;
  if (!SCENARIO_MARKER.test(String(q.prompt || ''))) return false;
  return true;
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

async function callModelWithRetry(chunk, examLabel, lessonTitle) {
  // A free-model key is a shared resource: it can answer 429 mid-run. Wait it
  // out rather than losing the lesson.
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    try {
      return await callModel(chunk, examLabel, lessonTitle);
    } catch (e) {
      const msg = String(e.message || '');
      if (attempt < 4 && /429|rate limit|too many requests/i.test(msg)) {
        const wait = 20 + attempt * 15;
        console.log(`      (rate limited - waiting ${wait}s and retrying)`);
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      throw e;
    }
  }
  throw new Error('rate limited after 4 attempts');
}

// One retry for a malformed reply: the models occasionally emit a raw newline
// inside a string or a trailing comma. Asking again, on one line, usually
// fixes it; if it does not, the chunk keeps its original questions.
async function callModelRetryJson(chunk, examLabel, lessonTitle) {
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


// The answer key must keep pointing at the same thing. If the model reworded
// the correct option into a DIFFERENT concept (an HSRP "Active" state became
// "Standby state"), the original text is restored - the question, the
// explanation and the answer key were all written for the original wording.
function restoreDriftedAnswers(def, baseline) {
  if (!baseline) return 0;
  const flat = (j) => {
    const out = [];
    for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push(q);
    return out;
  };
  const now = flat(def);
  const then = flat(baseline);
  let restored = 0;
  now.forEach((q, i) => {
    const o = then[i];
    if (!o || !Array.isArray(q.options) || !Array.isArray(o.options)) return;
    const before = o.options[o.correct];
    const after = q.options[q.correct];
    if (typeof before !== 'string' || typeof after !== 'string') return;
    if (before.trim() === after.trim()) return;
    if (overlap(before, after) < 0.5) {
      // The decisive test: does the question now CONTRADICT itself? The
      // explanation names the old answer while the option says something else
      // ("Active" in the explanation, "Standby state" as the option) - that is
      // broken, and the baseline wording is restored. If the explanation names
      // the NEW answer, the rewrite is consistent and legitimate: the model
      // re-framed the question around the same fact, and that stays.
      const expl = String(q.explanation || '').toLowerCase();
      const oldNamed = keyTokens(before).some((t) => expl.includes(t));
      const newNamed = keyTokens(after).some((t) => expl.includes(t));
      if (oldNamed && !newNamed) {
        q.options[q.correct] = before;
        restored += 1;
        console.log(`      restored a self-contradicting answer: "${after.slice(0, 50)}" -> "${before.slice(0, 50)}"`);
      }
    }
  });
  return restored;
}


// Restore questions whose options are duplicated, from the baseline copy.
function repairDuplicates(def, baseline) {
  if (!baseline) return 0;
  const flat = (j) => {
    const out = [];
    for (const m of j.modules || []) for (const l of m.lessons || []) for (const q of l.questions || []) out.push(q);
    return out;
  };
  const now = flat(def);
  const then = flat(baseline);
  let fixed = 0;
  now.forEach((q, i) => {
    const seen = new Set();
    let dup = false;
    for (const o of q.options || []) {
      const key = String(o).trim().toLowerCase();
      if (seen.has(key)) { dup = true; break; }
      seen.add(key);
    }
    if (!dup) return;
    const o = then[i];
    if (!o || !Array.isArray(o.options)) return;
    const oseen = new Set();
    for (const opt of o.options) {
      const key = String(opt).trim().toLowerCase();
      if (oseen.has(key)) return; // the baseline is broken too - leave it alone
      oseen.add(key);
    }
    Object.assign(q, o);
    fixed += 1;
  });
  return fixed;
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
// The baseline is what the correct options are compared against. Use an
// explicit --baseline when the file on disk has already been altered, otherwise
// snapshot it now so a later pass can still tell what the original said.
const baselinePath = BASELINE_ARG
  ? (path.isAbsolute(BASELINE_ARG) ? BASELINE_ARG : path.join(process.cwd(), BASELINE_ARG))
  : path.join(process.cwd(), 'incoming', 'work', 'baselines', path.basename(FILE) + '.baseline.json');
let baseline = null;
// The pristine copy: the file as it was BEFORE any polish. The per-run
// baseline can itself contain a broken question from an earlier run, and the
// repair must never restore from a broken source.
const pristinePath = path.join(process.cwd(), 'incoming', 'work', 'baselines', path.basename(FILE) + '.pristine.json');
let pristine = null;
if (fs.existsSync(pristinePath)) {
  try { pristine = JSON.parse(fs.readFileSync(pristinePath, 'utf8')); } catch { pristine = null; }
} else {
  try {
    fs.mkdirSync(path.dirname(pristinePath), { recursive: true });
    fs.copyFileSync(FILE, pristinePath);
    pristine = JSON.parse(fs.readFileSync(pristinePath, 'utf8'));
  } catch { /* not fatal */ }
}
if (fs.existsSync(baselinePath)) {
  try { baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8')); } catch { baseline = null; }
}
if (!baseline && !BASELINE_ARG) {
  try {
    fs.mkdirSync(path.dirname(baselinePath), { recursive: true });
    fs.writeFileSync(baselinePath, fs.readFileSync(FILE, 'utf8'));
    baseline = JSON.parse(fs.readFileSync(baselinePath, 'utf8'));
    console.log(`baseline snapshot: ${baselinePath}`);
  } catch { /* not fatal */ }
}
const examLabel = def.title || def.exam || path.basename(FILE, '.json');
const CHUNK = Number(arg('chunk', 8));
const LIMIT = Number(arg('lessons', 0)); // 0 = every lesson; a small number = small batch test
let accepted = 0, kept = 0, failed = 0, touched = 0, restored = 0, polishedQuestion = 0, keptQuestion = 0;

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
      // Questions already at the target are left alone, so a second run only
      // works on what is still missing.
      const todo = chunk.filter((q) => !alreadyGood(q));
      if (!todo.length) { rebuilt.push(...chunk); continue; }
      let rewritten = null;
      try {
        rewritten = await callModelRetryJson(todo, examLabel, lesson.title);
      } catch (e) {
        failed += 1;
        console.log(`  ! ${mod.title} > ${lesson.title}: ${e.message.slice(0, 110)}`);
        lessonOk = false;
        break;
      }
      if (!Array.isArray(rewritten) || rewritten.length !== todo.length) {
        failed += 1;
        console.log(`  - ${mod.title} > ${lesson.title}: chunk kept as-is (wrong number of questions)`);
        lessonOk = false;
        break;
      }
      // Per question: keep the rewrite where it passes every check, keep the
      // original where it does not. One near-miss question never costs a whole
      // chunk - it just costs that one question.
      let t = 0;
      chunk.forEach((originalQ) => {
        if (alreadyGood(originalQ)) { rebuilt.push(originalQ); return; }
        const candidate = rewritten[t];
        t += 1;
        const issues = questionIssues(todo, candidate, t - 1);
        if (!issues.length) {
          rebuilt.push(candidate);
          polishedQuestion += 1;
        } else {
          rebuilt.push(originalQ);
          keptQuestion += 1;
          console.log(`      kept the original: ${issues.slice(0, 2).join('; ')}`);
        }
      });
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
  // Self-check the file that was just written: a question with two identical
  // options is broken, and it must never reach the site.
  const dupes = [];
  all.forEach((q, i) => {
    const seen = new Set();
    for (const o of q.options || []) {
      const key = String(o).trim().toLowerCase();
      if (seen.has(key)) { dupes.push({ i, text: String(o).slice(0, 60) }); break; }
      seen.add(key);
    }
  });
  if (dupes.length) {
    // Repair rather than just report: a question with two identical options is
    // broken, so it goes back to the baseline wording.
    const fixed = repairDuplicates(def, pristine || baseline);
    if (fixed) {
      console.log(`   repaired ${fixed} question(s) with duplicated options from the baseline`);
      fs.writeFileSync(FILE, `${JSON.stringify(def, null, 2)}\n`, 'utf8');
    }
    console.log(`\n!! ${dupes.length} question(s) have two identical options (duplicated options in the file you just wrote):`);
    for (const d of dupes) console.log(`   #${d.i + 1} "${d.text}"`);
    console.log('   repair: node tools\\restore-duplicated-questions.mjs <file> <pre-polish snapshot>');
  }
}
