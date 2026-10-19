# Content Polish Spec — upgrade agent-built banks to AZ-104 gold texture

One exam per agent. Read this, then polish the assigned course file only.
Goal: keep the bank **factually identical and gate-clean**, but give it the depth
and texture of the gold standard (`seed/courses/az-104.json`).

## 0. Truthfulness and scope — the rules that matter most

**Only the quiz text may change.** You may rewrite a question's `prompt`,
`options`, `explanation` and `optionReasons`. You may **not** change:

- module titles, lesson titles, lesson `overview`, lesson `content`
- `tasks`, `interview`, `screenshotPlan`, `doc_url`, `doc_label`, `est_minutes`
- the `source` field, the `exam`/`slug`/`title`/`summary`/`description` keys
- the flashcards (`seed/raw/EXAM_TRAP_FLASHCARDS.json`) - never touch them
- any other course file

**A polished question must still test exactly what it tested before.** You are
making the *presentation* exam-realistic, not changing what is being asked:

- Keep the same fact, concept, command, limit or decision as the subject.
- Keep the same question intent - if the original asked "which setting enforces
  MFA for admins", the polished version must still ask that, with a real-world
  situation wrapped around it.
- **Never change which option is correct**, and never introduce a fact the
  original did not have. Elaborating a correct answer ("Workload Identity" ->
  "Through Workload Identity, which binds the pod to a Google identity") is fine;
  replacing the answer with a different fact is not.
- If you are unsure what the original meant, keep the original wording. A
  conservative question is better than an invented one.

**Every question must remain answerable from the vendor's official objectives.**
- Check the current official exam guide (vendor site) for the domain the
  question belongs to. The question must still sit inside that domain.
- Verify any product name, command, default, limit or behaviour you mention
  against the vendor's current documentation. Do not write from memory, and do
  not invent features, defaults or behaviour.
- If a question cannot be verified against the official objectives and the
  vendor docs, leave that question's wording alone and say so in your report.

**Exam-dump-derived banks** (content imported from a real exam dump, e.g.
AZ-104): the wording is authentic, so a rewrite must **not lose the original
meaning** - the same requirement, the same answer, expressed in exam prose.
Do not add facts the original item did not have, and do not go looking for
other leaked material to "improve" the bank. Where the vendor's official
objectives and documentation are the source, use those.

## 1. Texture targets (do not undershoot)

| Metric | Target (do not undershoot) |
|---|---|
| Prompt length (avg) | **200–280c** — most items ≥180c; short one-liners are a FAILURE |
| Scenario-grounding ("you need…", "your company…", situational) | **40%+ of items** — each item should read like a real exam vignette |
| `explanation` (avg length) | **200–260c** — WHY the answer is right, plus why the top distractors fail |
| `optionReasons` per option | **95–120c**, still 1-per-option, aligned, unique; keep `Correct:`/`Wrong:` prefixes |
| Correct-vs-distractor length ratio | 0.95–1.15 average — never a give-away in either direction |
| Answer position spread | leave as-is (must stay ~25% per slot) |
| `difficulty` labels | leave as-is |
| Options per question, `correct` index | leave as-is — never change which option is correct |

**Do not stop at a partial polish.** If you are running low on context, polish as many
lessons as you can and leave the file valid JSON — but a file whose average prompt is
still under 120c is NOT polished and will be sent back. Verify your own averages
before reporting. Write the file after every lesson so a stopped session still keeps
the work it finished.

## Method

0. **Save after every lesson.** Write the file back to disk as soon as a lesson
   is polished, not at the end. A session that runs out of room half way
   through must still leave the finished lessons on disk. Never report a lesson
   as done before it is written.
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
