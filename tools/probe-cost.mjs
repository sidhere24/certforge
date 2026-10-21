// What does a call actually cost, on the free models and on the paid ones?
//
// The budget is $10 and the point is to spend as little of it as possible
// while getting the most thinking done, so the price of a call has to be
// known before the panel is run, not afterwards.
import fs from 'node:fs';

const key = process.env.OPENROUTER_API_KEY;
const probe = 'Reply with exactly: PROBE OK';

const models = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
    'qwen/qwen3.8-max-prime',
    'google/gemini-4-argon',
    'qwen/qwen3.8-omni-flash',
    'deepseek/deepseek-v4.1-flash-1017',
    'qwen/qwen3.8-max-prime:free',
    'stepfun/step-3.7-flash',
    'z-ai/glm-flash-latest',
    'inclusionai/ling-3.1-flash',
  ];

for (const model of models) {
  const started = Date.now();
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://certforge.local',
        'X-Title': 'CertForge audit panel',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: probe }],
        max_tokens: 16,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      console.log(`${model.padEnd(42)} HTTP ${res.status}  ${String(data?.error?.message || '').slice(0, 90)}`);
      continue;
    }
    const u = data.usage || {};
    const cost = u.cost ?? data.cost ?? null;
    console.log(
      `${model.padEnd(42)} ok  ${String(Date.now() - started).padStart(6)}ms  in ${u.prompt_tokens ?? '?'} out ${u.completion_tokens ?? '?'}`
      + `  cost ${cost === null ? 'not reported' : `$${Number(cost).toFixed(6)}`}`,
    );
  } catch (err) {
    console.log(`${model.padEnd(42)} failed: ${err.message}`);
  }
}
