# Content Polish Spec — upgrade agent-built banks to AZ-104 gold texture

One exam per agent. Read this, then polish the assigned course file only.
Goal: keep the bank **factually identical and gate-clean**, but give it the depth
and texture of the gold standard (`seed/courses/az-104.json`).

## Gold-standard targets (measured on az-104.json)

| Metric | Target |
|---|---|
| Prompt length (avg / share ≥180c) | 180–260c / most items |
| Scenario-grounding ("you need…", "your company…", situational) | 35–50% of items |
| `explanation` (avg length) | 180–250c — WHY the answer is right, plus why the top distractors fail |
| `optionReasons` per option | 90–115c, still 1-per-option, aligned, unique; keep `Correct:`/`Wrong:` prefixes |
| Correct-vs-distractor length ratio | 0.95–1.15 average — never a give-away in either direction |
| Answer position spread | leave as-is (must stay ~25% per slot) |
| `difficulty` labels | leave as-is |
| Options per question, `correct` index | leave as-is — never change which option is correct |

## Method

1. Read the assigned course file. Plan module by module.
2. Rewrite **one lesson at a time** to bound context: enrich prompts into realistic
   scenario form (grounded in the vendor's official objectives for that domain),
   deepen explanations, rebalance option lengths. Preserve every correct answer's
   identity — extending a distractor or the correct option is fine, changing the
   mapping is not.
3. Facts first: when unsure, check the vendor's current official docs/domains —
   do not write from memory. Keep prompts vendor-accurate.
4. Never introduce duplicate prompts — in-file or against any other file in
   `seed/courses/` (they will be checked).
5. Do NOT touch `data/content-queue.json`, `data/content-queue-state.json`, other
   exam files, or the seed catalogs.

## Validation (run these yourself, report honestly)

```
node tools/validate-content.mjs seed/courses/<file>.json --strict
```
Must end with `0 errors, 0 warning(s)`. Then report: exam, question count,
explanation avg, per-option reason avg, correct-vs-distractor ratio, prompt avg,
and the validator result.
