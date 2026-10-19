import fs from 'node:fs';
import path from 'node:path';
const HOME = process.env.USERPROFILE || process.env.HOME;
const KEY = fs.readFileSync(path.join(HOME, '.certforge', 'openrouter.key'), 'utf8').trim();

const prompt = 'Return ONLY this JSON object, with no thinking and no other text: {"questions":[{"prompt":"A platform team must rotate database credentials every 30 days and never store them in code. Which service should they use?","options":["AWS Secrets Manager","AWS KMS","AWS CloudTrail","AWS Config"],"correct":0,"difficulty":2,"explanation":"Secrets Manager rotates credentials on a schedule.","optionReasons":["Correct: it rotates and stores secrets","Wrong: KMS manages keys","Wrong: CloudTrail logs API calls","Wrong: Config evaluates rules"]}]}';

for (const eff of ['minimal', 'none', 'low', 'no-param']) {
  const body = {
    model: 'minimax/minimax-m3.1-flash:free',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 4000,
    temperature: 0.4,
    response_format: { type: 'json_object' },
  };
  if (eff !== 'no-param') body.reasoning = { effort: eff };
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  if (!res.ok) { console.log(`effort=${eff} -> HTTP ${res.status} ${raw.slice(0, 110).replace(/\s+/g, ' ')}`); continue; }
  const j = JSON.parse(raw);
  const m = j.choices?.[0]?.message || {};
  console.log(`effort=${eff} -> finish=${j.choices?.[0]?.finish_reason} content=${(m.content || '').length}c reasoning=${String(m.reasoning || '').length}c outTok=${j.usage?.completion_tokens || 0}`);
}
