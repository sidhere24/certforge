// Take 3: can the cheap models be made contract-compliant by the way we ask?
// Two framings are tried against each cheap model:
//   A. strict JSON mode (response_format json_object)
//   B. plan-first, like the content runner asks ("print the PLAN line, then the JSON")
import fs from 'node:fs';
import path from 'node:path';

const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

const MODELS = [
  { id: '~z-ai/glm-flash-latest', in: 0.048, out: 0.16 },
  { id: 'stepfun/step-3.5-flash', in: 0.10, out: 0.30 },
];

const RULES = `Requirements for every question:
1. "prompt": a realistic exam vignette - a role, a situation, a constraint and a decision to make. 200-280 characters.
2. "options": exactly 4 options of similar length (within about 30% of each other). The correct option must not be longer or shorter than the distractors.
3. "correct": the index (0-3) of the correct option. Exactly one.
4. "explanation": 200-260 characters - why the answer is right AND why the leading distractor fails.
5. "optionReasons": exactly 4 entries, same order as the options, each 95-120 characters, starting "Correct: " for the correct option and "Wrong: " for the others.
6. "difficulty": 1-5, spread across the eight questions.
7. Only real, current AWS facts - no invented services, no made-up parameters.`;

const SHAPE = `{"questions":[{"prompt":"...","options":["...","...","...","..."],"correct":0,"difficulty":3,"explanation":"...","optionReasons":["Correct: ...","Wrong: ...","Wrong: ...","Wrong: ..."]}]}`;

const FRAMINGS = {
  jsonmode: {
    body: (m) => ({
      model: m.id,
      messages: [{ role: 'user', content: `Exam: AWS Certified AI Practitioner (AIF-C01). Domain: AI/ML services and use cases.\n\nWrite EXACTLY 8 exam questions.\n\n${RULES}\n\nReturn ONLY a JSON object of exactly this shape, no prose, no code fence:\n${SHAPE}` }],
      max_tokens: 8000, temperature: 0.6,
      response_format: { type: 'json_object' },
    }),
  },
  planfirst: {
    body: (m) => ({
      model: m.id,
      messages: [{ role: 'user', content: `Exam: AWS Certified AI Practitioner (AIF-C01). Domain: AI/ML services and use cases.\n\nWrite EXACTLY 8 exam questions.\n\n${RULES}\n\nReply in this shape and nothing else:\nPLAN AIF-C01 | 8 questions\n<one JSON object of exactly this shape>\n${SHAPE}` }],
      max_tokens: 8000, temperature: 0.6,
    }),
  },
};

const SCENARIO = /\b(you|your|team|company|organization|tenant|department|client|customer|audit|requirement|budget|deadline|incident|review|platform|needs to|must)\b/i;

async function run(model, framing) {
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(FRAMINGS[framing].body(model)),
  });
  if (!res.ok) return { error: `${res.status} ${(await res.text()).slice(0, 120)}` };
  const json = await res.json();
  const raw = json.choices?.[0]?.message?.content || '';
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  if (start < 0 || end <= start) return { error: 'no JSON object', rawHead: raw.slice(0, 160) };
  let obj;
  try { obj = JSON.parse(raw.slice(start, end + 1)); } catch (e) { return { error: 'parse: ' + e.message.slice(0, 50), rawHead: raw.slice(0, 160) }; }
  const arr = Array.isArray(obj) ? obj : (obj.questions || []);
  const q = arr.filter((x) => x && typeof x.prompt === 'string' && Array.isArray(x.options));
  if (!q.length) return { error: 'no questions in the reply', rawHead: raw.slice(0, 160) };
  const keysOk = q.every((x) => {
    const rs = x.optionReasons || [];
    return rs.length === 4 && Number.isInteger(x.correct) && x.correct >= 0 && x.correct < 4
      && Number.isInteger(x.difficulty) && x.difficulty >= 1 && x.difficulty <= 5
      && typeof x.explanation === 'string' && x.explanation.length > 0
      && rs.every((r, i) => new RegExp(`^${i === x.correct ? 'Correct' : 'Wrong'}:`, 'i').test(String(r).trim()));
  });
  const promptAvg = Math.round(q.reduce((a, x) => a + x.prompt.length, 0) / q.length);
  const explAvg = Math.round(q.reduce((a, x) => a + String(x.explanation || '').length, 0) / q.length);
  const reasons = q.flatMap((x) => x.optionReasons || []);
  const reasonAvg = reasons.length ? Math.round(reasons.reduce((a, r) => a + String(r).length, 0) / reasons.length) : 0;
  const scen = Math.round((q.filter((x) => SCENARIO.test(x.prompt)).length / q.length) * 100);
  let cLen = 0, dLen = 0, dN = 0;
  for (const x of q) { const ol = x.options.map((o) => String(o).length); cLen += ol[x.correct] || 0; dLen += ol.reduce((a, b) => a + b, 0) - (ol[x.correct] || 0); dN += 3; }
  const ratio = dN ? Math.round((cLen / q.length) / (dLen / dN) * 100) / 100 : 0;
  return {
    count: arr.length, questions: q.length, keysOk, promptAvg, scen, explAvg, reasonAvg, ratio,
    cost: Math.round(((json.usage?.prompt_tokens || 0) * model.in + (json.usage?.completion_tokens || 0) * model.out) / 1e6 * 1e4) / 1e4,
    out: json.usage?.completion_tokens || 0,
  };
}

console.log('model'.padEnd(30) + 'framing'.padEnd(12) + 'Q'.padStart(4) + 'prompt'.padStart(8) + 'scn'.padStart(5) + 'expl'.padStart(6) + 'rsn'.padStart(5) + 'ratio'.padStart(7) + 'keys'.padStart(5) + 'cost$'.padStart(8) + '  note');
for (const m of MODELS) {
  for (const f of Object.keys(FRAMINGS)) {
    process.stdout.write(`${m.id.split('/')[1]} ${f} ... `);
    try {
      const r = await run(m, f);
      console.log(r.error
        ? `ERROR ${r.error}`
        : `${String(r.questions).padStart(3)} ${String(r.promptAvg).padStart(8)} ${String(r.scen).padStart(5)} ${String(r.explAvg).padStart(6)} ${String(r.reasonAvg).padStart(5)} ${String(r.ratio).padStart(7)} ${(r.keysOk ? 'ok' : 'BAD').padStart(5)} ${String(r.cost).padStart(8)}`);
    } catch (e) { console.log('ERROR ' + e.message.slice(0, 60)); }
  }
}
