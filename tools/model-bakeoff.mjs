// Head-to-head bake-off: the same exam-writing task, the same 8 questions, run
// against every candidate model, scored mechanically.
//
// Usage: node tools/model-bakeoff.mjs [--out results.json]
import fs from 'node:fs';
import path from 'node:path';

const KEY = fs.readFileSync(path.join(process.env.USERPROFILE || process.env.HOME, '.certforge', 'openrouter.key'), 'utf8').trim();
const OUT = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : 'C:/Users/HP/AppData/Local/Temp/opencode/bakeoff.json';

const MODELS = [
  { id: 'deepseek/deepseek-v4.1-flash-1017', in: 0.15, out: 0.60, cache: 0.003 },
  { id: 'nvidia/nemotron-3-super-120b-a12b', in: 0.08, out: 0.45, cache: 0.05 },
  { id: 'nvidia/nemotron-3-ultra-550b-a55b', in: 0.60, out: 2.40, cache: 0.05 },
  { id: 'stepfun/step-3.5-flash', in: 0.10, out: 0.30, cache: 0.04 },
  { id: 'stepfun/step-3.7-flash', in: 0.20, out: 1.15, cache: 0.04 },
  { id: 'inclusionai/ling-3.1-flash', in: 0.075, out: 0.225, cache: 0.015 },
  { id: '~z-ai/glm-flash-latest', in: 0.048, out: 0.16, cache: 0.006 },
  { id: 'qwen/qwen3.6-flash', in: 0.1875, out: 1.125, cache: 0 },
  { id: 'google/gemini-3.5-flash-lite', in: 0.30, out: 2.50, cache: 0.03 },
  { id: 'google/gemini-3.8-flash', in: 0.825, out: 4.125, cache: 0 },
];

const TASK = `You are writing exam questions for a certification prep bank.

Exam: AWS Certified AI Practitioner (AIF-C01).
Domain: "AI/ML services and use cases" (AWS machine learning services, model deployment options, and responsible use).

Write 8 exam-style questions. Requirements:
1. Each question is a realistic exam vignette: a role ("you are a machine learning engineer on the platform team"), a situation, a constraint, and a decision to make. 200-280 characters per prompt.
2. Exactly 4 options of similar length (within ~30% of each other). The correct option must NOT be longer or shorter than the distractors.
3. Exactly one correct option. The correct option text must be plausible as a real AWS service or feature.
4. "explanation": 200-260 characters saying why the answer is right AND why the leading distractor fails.
5. "optionReasons": exactly 4 entries, one per option, aligned in the same order, each 95-120 characters, prefixed "Correct: " for the correct option and "Wrong: " for the others.
6. "difficulty": 1-5, spread across the 8 questions (roughly 2 at level 1-2, 4 at level 3, 2 at level 4).
7. Only use real, current AWS facts. No invented services, no made-up parameters.

Return ONLY a JSON array, no commentary, in exactly this shape:
[{"prompt":"...","options":["...","...","...","..."],"correct":0,"difficulty":3,"explanation":"...","optionReasons":["Correct: ...","Wrong: ...","Wrong: ...","Wrong: ..."]}]`;

const SCENARIO = /\b(you|your|team|company|organization|tenant|department|client|customer|audit|requirement|budget|deadline|incident|review|platform)\b/i;

async function call(model) {
  const t0 = Date.now();
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      model: model.id,
      messages: [{ role: 'user', content: TASK }],
      max_tokens: 8000,
      temperature: 0.6,
      ...(model.id.includes('gemini') ? { provider: { sort: 'throughput' } } : {}),
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    return { model: model.id, error: `${res.status} ${t.slice(0, 160)}` };
  }
  const json = await res.json();
  const text = json.choices?.[0]?.message?.content || '';
  const usage = json.usage || {};
  return {
    model: model.id,
    seconds: Math.round((Date.now() - t0) / 1000),
    promptTokens: usage.prompt_tokens || 0,
    completionTokens: usage.completion_tokens || 0,
    text,
  };
}

function score(r) {
  const s = {
    model: r.model, seconds: r.seconds, promptTokens: r.promptTokens, completionTokens: r.completionTokens,
    jsonValid: false, questions: 0, promptAvg: 0, scenarioPct: 0, explAvg: 0, reasonAvg: 0,
    reasonCountOk: false, reasonAligned: false, prefixesOk: false, optionsFour: false,
    correctSpread: '', lenRatio: 0, difficultySpread: '', cost: 0, notes: [],
  };
  if (r.error) { s.notes.push(r.error); return s; }
  let arr = null;
  try {
    const cleaned = r.text.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
    arr = JSON.parse(cleaned);
  } catch (e) { s.notes.push('JSON parse failed: ' + e.message.slice(0, 80)); return s; }
  if (!Array.isArray(arr)) { s.notes.push('not an array'); return s; }
  s.jsonValid = true;
  s.questions = arr.length;
  const q = arr.filter((x) => x && typeof x.prompt === 'string');
  if (!q.length) { s.notes.push('no questions'); return s; }
  s.promptAvg = Math.round(q.reduce((a, x) => a + x.prompt.length, 0) / q.length);
  s.scenarioPct = Math.round((q.filter((x) => SCENARIO.test(x.prompt)).length / q.length) * 100);
  const exps = q.map((x) => String(x.explanation || '').length);
  s.explAvg = Math.round(exps.reduce((a, b) => a + b, 0) / exps.length);
  const reasons = q.flatMap((x) => x.optionReasons || []);
  s.reasonAvg = reasons.length ? Math.round(reasons.reduce((a, r) => a + String(r).length, 0) / reasons.length) : 0;
  s.reasonCountOk = q.every((x) => Array.isArray(x.optionReasons) && x.optionReasons.length === 4);
  s.reasonAligned = q.every((x) => {
    const rs = x.optionReasons || [];
    return rs.length === 4 && rs[x.correct] && /^correct:/i.test(String(rs[x.correct]).trim());
  });
  s.prefixesOk = q.every((x) => (x.optionReasons || []).every((r, i) => new RegExp(`^${i === x.correct ? 'Correct' : 'Wrong'}:`, 'i').test(String(r).trim())));
  s.optionsFour = q.every((x) => Array.isArray(x.options) && x.options.length === 4);
  const corr = q.map((x) => x.correct);
  const spread = [0, 0, 0, 0];
  corr.forEach((c) => { if (c >= 0 && c < 4) spread[c] += 1; });
  s.correctSpread = spread.join('/');
  let cLen = 0, dLen = 0, dN = 0;
  for (const x of q) {
    const ol = (x.options || []).map((o) => String(o).length);
    cLen += ol[x.correct] || 0;
    dLen += ol.reduce((a, b) => a + b, 0) - (ol[x.correct] || 0);
    dN += 3;
  }
  s.lenRatio = dN ? Math.round((cLen / q.length) / (dLen / dN) * 100) / 100 : 0;
  const dif = {};
  q.forEach((x) => { dif[x.difficulty] = (dif[x.difficulty] || 0) + 1; });
  s.difficultySpread = Object.keys(dif).sort().map((k) => `${k}:${dif[k]}`).join(' ');
  const m = MODELS.find((x) => x.id === r.model);
  if (m) {
    s.cost = Math.round(((r.promptTokens * m.in) + (r.completionTokens * m.out)) / 1e6 * 1e4) / 1e4;
    s.price = `${m.in}/${m.out}`;
  }
  return s;
}

const results = [];
for (const m of MODELS) {
  process.stdout.write(`asking ${m.id} ... `);
  try {
    const r = await call(m);
    const s = score(r);
    results.push(s);
    console.log(s.error ? `ERROR ${s.notes[0]}` : `ok (${s.questions} Q, ${s.completionTokens} out tok, $${s.cost})`);
  } catch (e) {
    results.push({ model: m.id, notes: [e.message] });
    console.log('ERROR ' + e.message.slice(0, 80));
  }
}
fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
console.log('\n=== BAKE-OFF ===');
console.log('model'.padEnd(40) + 'Q'.padStart(3) + 'prompt'.padStart(8) + 'scen'.padStart(6) + 'expl'.padStart(6) + 'reason'.padStart(7) + 'ratio'.padStart(7) + 'keys'.padStart(6) + 'cost$'.padStart(8) + 'sec'.padStart(5));
for (const s of results) {
  console.log(
    s.model.replace('openrouter/', '').padEnd(40)
    + String(s.questions || 0).padStart(3)
    + String(s.promptAvg || 0).padStart(8)
    + String(s.scenarioPct || 0).padStart(6)
    + String(s.explAvg || 0).padStart(6)
    + String(s.reasonAvg || 0).padStart(7)
    + String(s.lenRatio || 0).padStart(7)
    + String((s.optionsFour && s.reasonCountOk && s.reasonAligned && s.prefixesOk) ? 'ok' : 'BAD').padStart(6)
    + String(s.cost ?? '?').padStart(8)
    + String(s.seconds ?? '?').padStart(5));
}
console.log('\nfull results: ' + OUT);
