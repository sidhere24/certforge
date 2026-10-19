# Kilo task — NVIDIA: Nemotron 3 Super (120B) → polish `md-102`

Paste the block below into Kilo with the **NVIDIA: Nemotron 3 Super** model
selected. One turn = one lesson (short turns survive provider drops).

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

This is one of the two largest Microsoft banks we have: 390 questions across 13
lessons, and the questions are currently flat recall items (prompts average
about 95 characters). Your job is to turn them into real exam vignettes
WITHOUT changing what is being asked.

Do ONE lesson per turn, then stop:
  EXAM:  MD-102
  FILE:  C:\CertForge\seed\courses\md-102.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson: prompt, option wording,
  explanation, the four optionReasons.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value. If you are
  unsure whether an option is correct, leave that question exactly as it is.
- Never touch module/lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, top-level keys, any other file, or
  data\content-queue*.json.
- Keep the key term of the correct answer (the service, setting or concept).
  Do not expand "Jitter" into a definition that never says "jitter".
- Targets: prompt 200-280 characters, explanation 200-260 characters, each
  optionReason 95-120 characters, and the correct option within 0.95-1.15 of
  the distractors' average length.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against the CURRENT Microsoft Learn documentation for the
  MD-102 skills measured. No leaked exam material.
- Work in chunks of 5-8 questions, writing the file back after every accepted
  chunk. A chunk that misses the rules keeps its original questions - that is
  the safety net working, not a failure.

Before reporting, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\md-102.json --strict
  node tools\gold-check.mjs seed\courses\md-102.json

Report: both outputs, the before -> after metrics for the lesson you did
(prompt avg, explanation avg, reason avg, correct-vs-distractor length ratio),
how many questions you rewrote, and anything you could not do.

Do not run git commands. Do not touch any file other than the exam file.
```

**Lesson order for this exam** (4 modules, 13 lessons):

1. `Prepare infrastructure for devices` → 1.1, 1.2, 1.3
2. `Manage and maintain devices` → 2.1, 2.2, 2.3, 2.4
3. `Protect devices` → 3.1, 3.2, 3.3
4. `Manage compliance and security` → 4.1, 4.2

To list the exact titles in `C:\CertForge`:
```
node -e "const j=require('./seed/courses/md-102.json');j.modules.forEach(m=>console.log(m.title,'|',m.lessons.map(l=>l.title).join(' / ')))"
```

Say *"continue with the next lesson"* after each turn.
