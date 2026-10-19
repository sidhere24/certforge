// Head-to-head bake-off, take 2: the same exam-writing task, the same 8
// questions, every candidate model, scored mechanically. Raw output is kept
// so a failure can be seen rather than guessed at.
//
// Usage: node tools/model-bakeoff.mjs [--only id,id] [--out file.json]
import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const OUT = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : 'C:/Users/HP/AppData/Local/Temp/opencode/bakeoff2.json';

const ALL = [
  { id: 'deepseek/deepseek-v4.1-flash-1017', in: 0.15, out: 0.60, cache: 0.003 },
  { id: 'nvidia/nemotron-3-super-120b-a12b', in: 0.08, out: 0.45, cache: 0.05 },
  { id: 'stepfun/step-3.5-flash', in: 0.10, out: 0.30, cache: 0.04 },
  { id: 'inclusionai/ling-3.1-flash', in: 0.075, out: 0.225, cache: 0.015 },
  { id: '~z-ai/glm-flash-latest', in: 0.048, out: 0.16, cache: 0.006 },
  { id: 'google/gemini-3.8-flash', in: 0.825, out: 4.125, cache: 0 },
];
const only = process.argv.includes('--only')
  ? process.argv[process.argv.indexOf('--only') + 1].split(',')
  : null;
const MODELS = only ? ALL.filter((m) => only.some((o) => m.id.includes(o))) : ALL;

const TASK = `Write 8 exam questions for a certification prep bank.

Exam: AWS Certified AI Practitioner (AIF-C01).
Domain: "AI/ML services and use cases" - AWS ML services, model deployment options, responsible use.

Requirements for every question:
1. "prompt": a realistic exam vignette - a role (e.g. "you are a machine learning engineer on the platform team"), a situation, a constraint and a decision to make. 200-280 characters.
2. "options": exactly 4 options of similar length (within about 30% of each other). The correct option must not be longer or shorter than the distractors.
3. "correct": the index (0-3) of the correct option. Exactly one.
4. "explanation": 200-260 characters - why the answer is right AND why the leading distractor fails.
5. "optionReasons": exactly 4 entries, same order as the options, each 95-120 characters, starting "Correct: " for the correct option and "Wrong: " for the others.
6. "difficulty": 1-5, spread across the eight questions.
7. Only real, current AWS facts - no invented services, no made-up parameters.

Return ONLY a JSON object of this exact shape, with no text before or after it:
{"questions":[{"prompt":"...","options":["...","...","...","..."],"correct":0,"difficulty":3,"explanation":"...","optionReasons":["Correct: ...","Wrong: ...","Wrong: ...","Wrong: ..."]}]}`;

const SCENARIO = /\b(you|your|team|company|organization|tenant|department|client|customer|audit|requirement|budget|deadline|incident|review|platform|needs to|must)\b/i;

async function call(model) {
  const t0 = Date.now();
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: model.id,
      messages: [{ role: 'user', content: TASK }],
      max_tokens: 12000,
      temperature: 0.6,
    }),
  });
  const raw = await res.text();
  if (!res.ok) return { model: model.id, error: `${res.status} ${raw.slice(0, 200)}` };
  let json;
  try { json = JSON.parse(raw); } catch { return { model: model.id, error: 'bad envelope: ' + raw.slice(0, 120) }; }
  const choice = json.choices?.[0];
  return {
    model: model.id,
    seconds: Math.round((Date.now() - t0) / 1000),
    promptTokens: json.usage?.prompt_tokens || 0,
    completionTokens: json.usage?.completion_tokens || 0,
    finish: choice?.finish_reason,
    raw: choice?.message?.content || '',
    reasoning: choice?.message?.reasoning || '',
  };
}

function extract(raw) {
  // Some models wrap the JSON in prose or a code fence; find the outermost object.
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) return { error: 'no JSON object in the reply' };
  try { return { obj: JSON.parse(raw.slice(start, end + 1)) }; } catch (e) { return { error: 'JSON parse: ' + e.message.slice(0, 60) }; }
}

function score(r, price) {
  const s = {
    model: r.model, seconds: r.seconds, finish: r.finish,
    promptTokens: r.promptTokens, completionTokens: r.completionTokens,
    jsonValid: false, questions: 0, promptAvg: 0, promptMin: 0, scenarioPct: 0, explAvg: 0,
    reasonAvg: 0, keysOk: false, fourOptions: false, correctSpread: '', lenRatio: 0,
    difficultySpread: '', cost: 0, note: '',
  };
  if (r.error) { s.note = r.error; return s; }
  const ex = extract(r.raw);
  if (ex.error) { s.note = ex.error; s.rawHead = r.raw.slice(0, 200); return s; }
  const arr = Array.isArray(ex.obj) ? ex.obj : (ex.obj.questions || ex.obj.exams || null);
  if (!Array.isArray(arr) || !arr.length) { s.note = 'no questions array; keys=' + Object.keys(ex.obj || {}).join(','); s.rawHead = r.raw.slice(0, 200); return s; }
  s.jsonValid = true;
  s.questions = arr.length;
  const q = arr.filter((x) => x && typeof x.prompt === 'string' && Array.isArray(x.options));
  s.promptAvg = Math.round(q.reduce((a, x) => a + x.prompt.length, 0) / q.length);
  s.promptMin = Math.min(...q.map((x) => x.prompt.length));
  s.scenarioPct = Math.round((q.filter((x) => SCENARIO.test(x.prompt)).length / q.length) * 100);
  const exps = q.map((x) => String(x.explanation || '').length);
  s.explAvg = exps.length ? Math.round(exps.reduce((a, b) => a + b, 0) / exps.length) : 0;
  const reasons = q.flatMap((x) => x.optionReasons || []);
  s.reasonAvg = reasons.length ? Math.round(reasons.reduce((a, r) => a + String(r).length, 0) / reasons.length) : 0;
  s.fourOptions = q.every((x) => x.options.length === 4);
  s.keysOk = q.every((x) => {
    const rs = x.optionReasons || [];
    return rs.length === 4
      && Number.isInteger(x.correct) && x.correct >= 0 && x.correct < 4
      && Number.isInteger(x.difficulty) && x.difficulty >= 1 && x.difficulty <= 5
      && typeof x.explanation === 'string' && x.explanation.length > 0
      && rs.every((r, i) => new RegExp(`^${i === x.correct ? 'Correct' : 'Wrong'}:`, 'i').test(String(r).trim()));
  });
  const spread = [0, 0, 0, 0];
  q.forEach((x) => { if (x.correct >= 0 && x.correct < 4) spread[x.correct] += 1; });
  s.correctSpread = spread.join('/');
  let cLen = 0, dLen = 0, dN = 0;
  for (const x of q) {
    const ol = x.options.map((o) => String(o).length);
    cLen += ol[x.correct] || 0; dLen += ol.reduce((a, b) => a + b, 0) - (ol[x.correct] || 0); dN += 3;
  }
  s.lenRatio = dN ? Math.round((cLen / q.length) / (dLen / dN) * 100) / 100 : 0;
  const dif = {};
  q.forEach((x) => { dif[x.difficulty] = (dif[x.difficulty] || 0) + 1; });
  s.difficultySpread = Object.keys(dif).sort().map((k) => `${k}:${dif[k]}`).join(' ');
  s.cost = Math.round(((r.promptTokens * price.in) + (r.completionTokens * price.out)) / 1e6 * 1e4) / 1e4;
  s.sample = q[0] ? { prompt: q[0].prompt.slice(0, 150), options: q[0].options.map((o) => String(o).slice(0, 60)) } : null;
  return s;
}

const results = [];
for (const m of MODELS) {
  process.stdout.write(`${m.id} ... `);
  try {
    const r = await call(m);
    const s = score(r, m);
    results.push(s);
    console.log(s.note ? `ISSUE: ${s.note}` : `${s.questions} Q, ${s.completionTokens} tok, $${s.cost}`);
  } catch (e) {
    results.push({ model: m.id, note: e.message });
    console.log('ERROR ' + e.message.slice(0, 70));
  }
}
fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
console.log('\nmodel'.padEnd(38) + 'Q'.padStart(3) + 'prompt'.padStart(8) + 'scn'.padStart(5) + 'expl'.padStart(6) + 'rsn'.padStart(5) + 'ratio'.padStart(7) + 'keys'.padStart(5) + 'cost$'.padStart(8) + 'sec'.padStart(5) + '  note');
for (const s of results) {
  console.log(
    s.model.replace('openrouter/', '').padEnd(38)
    + String(s.questions || 0).padStart(3)
    + String(s.promptAvg || 0).padStart(8)
    + String(s.scenarioPct || 0).padStart(5)
    + String(s.explAvg || 0).padStart(6)
    + String(s.reasonAvg || 0).padStart(5)
    + String(s.lenRatio || 0).padStart(7)
    + String(s.keysOk ? 'ok' : 'BAD').padStart(5)
    + String(s.cost ?? '?').padStart(8)
    + String(s.seconds ?? '?').padStart(5)
    + '  ' + (s.note || '').slice(0, 40));
}
console.log('\nraw results: ' + OUT);
