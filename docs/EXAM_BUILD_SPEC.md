# Exam build spec (fan-out brief)

You are one of several agents building the CertForge knowledge bank. Build **exactly
one exam file** and nothing else. Work inside `C:\CertForge`.

## Deliverable

Rewrite the placeholder question bank for your assigned exam at:

```
C:\CertForge\seed\courses\<file>.json
```

The file already exists with the right top-level keys (`exam`, `slug`, `source`,
`title`, `summary`, `description`, `modules`). **Keep those keys.** Replace only
`modules`, and make it match the shape of an already-built exam such as
`C:\CertForge\seed\courses\az-104.json`. Read that file first — it is the template.

## Structure

```
modules: [ { title: "Domain N: <official domain name>", summary: "", lessons: [ ... ] } ]
lesson:  { title, overview, content, doc_url, doc_label, est_minutes,
           tasks[3], interview[{q,a}, x3], screenshotPlan[{caption,whatToShow,source}, x2],
           questions[ ... ] }
question:{ prompt, options[4], correct, difficulty, explanation, optionReasons[4], source }
```

- One module per official exam domain (see `data/content-queue.json` and the vendor
  study guide). One lesson per objective group inside the domain.
- `content` is markdown built from the vendor's documented facts only.
- `doc_url` / `doc_label` point at the official vendor documentation page.
- Aim for **20–30 questions per lesson**.

## Question rules (the validator enforces these)

1. **4 options of the same shape and similar length.** The correct option must NOT
   be the longest or the most detailed. Put the reasoning in `explanation`, never in
   the option text.
2. **Spread the correct index** roughly evenly across 0..3 (no slot above ~30%).
3. **`difficulty` 1–5 on every question**, spread across the lesson (aim for roughly
   30% level 1, 38% level 2, 22% level 3, 10% level 4 — a bank that is 80% one level
   fails selection).
4. **Every question needs `explanation` and a 4-entry `optionReasons`** aligned 1:1
   with `options`. Use `"Correct: ..."` for the right one and `"Wrong: ..."` for each
   distractor. No empty and no duplicated notes.
5. **No giveaway distractors**: never "never", "always", "cannot", "impossible",
   "unlimited", "no limit", "irrelevant", or options that refute themselves.
6. **No duplicate prompts** within the file or against other built exams in
   `seed/courses/` (the validator checks across files).

## Verify before you finish

```
cd C:\CertForge
node tools/validate-content.mjs --strict seed/courses/<file>.json
```

You are done only when it prints `Result: OK (0 errors, ...)`. If it reports
blocking failures, fix the questions and run it again.

## Hard constraints

- Do **not** edit any file other than your assigned course file (plus optional
  scratch files under `C:\Users\HP\AppData\Local\Temp\opencode\`).
- Do **not** run `git` commands, do not commit, do not delete other files.
- Write UTF-8 JSON. Pretty-print with two spaces.

## Report back (one short block)

```
exam: <CODE>
file: seed/courses/<file>.json
questions: <n>
validator: Result: OK ... (or the blocking reason if you could not finish)
```
