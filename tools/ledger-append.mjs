import fs from 'node:fs';
const f = 'docs/KNOWLEDGE_BANK_PROGRESS.md';
let t = fs.readFileSync(f, 'utf8');
t += [
  '',
  '- MODEL PLAN (user chose: split by role; deepseek/step/nemotron/inclusion evaluated with a real bake-off). tools/model-bakeoff.mjs ran the SAME 8-question task against 10 models and scored them mechanically: deepseek-v4.1-flash-1017 = perfect schema, ratio 1.03, $0.0034/8Q; glm-flash-latest (JSON mode) = perfect schema, $0.0003/8Q (cheapest by 10x) but ratio 1.33; step-3.5 = format slips, 63% scenario, 372c explanations; nemotron-3-super and ling-3.1 = plan preamble, no JSON; gemini-3.8-flash = 402 on the workspace key.',
  '- CREDIT TRUTH: the OpenRouter key shows limit $100 / spend $0.19 / remaining $99.81, but the ACCOUNT reports total_credits $0. The $100 is a key-level cap, not funded balance - paid models are refused once the account balance is gone. A $10 top-up both funds the account and raises the free tier from 50 to 1000 requests/day.',
  '- NEW POLISH PIPELINE: tools/polish-exam.mjs does the polishing with the contract in code - chunks of 5-8 questions, a hard check that the correct index / difficulty / count never move, Correct:/Wrong: prefixes auto-fixed by index, a correct option that lost its key term is restored from the original, banned absolute words in options rejected, a chunk that fails keeps its original questions, the file is written after every accepted chunk. reasoning effort is forced to minimal because MiniMax M3.1 Flash otherwise reasons 60-70K tokens and returns nothing.',
  '- Small batch verified: ccst-net, 4 lessons -> prompt 102->220c, explanation 195->235c, reason 90->110c, ratio ~1.0, validator 0/0, answer key 172/172 intact (130 identical, 42 reworded, 0 moved).',
  '- KILO PROMPT: docs/KILO_POLISH_PROMPT.md - a drop-in prompt for Kilo (MiniMax / Nemotron 3.5 Super VL / Beam 1.0 / Glyph Cluster) with the same contract, the same three verification commands, the work order (worst giveaway first) and the retired exams excluded.',
  '- tools/verify-polish-answers.mjs now separates "the answer moved" (fatal) from "the answer was reworded but kept its substance" (expected), using token overlap.',
  '',
].join('\n');
fs.writeFileSync(f, t);
console.log('ledger updated');
