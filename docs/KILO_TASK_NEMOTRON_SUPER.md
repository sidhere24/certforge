# Kilo task — NVIDIA: Nemotron 3 Super → polish `ms-102`

Paste the block below into Kilo with this model selected. One turn = one
lesson.

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

This bank is already close to the target (prompts average about 201 characters),
so your job is the last mile: finish the lessons that are still under 180
characters and deepen the explanations and per-option reasons.

Do ONE lesson per turn, then stop:
  EXAM:  MS-102
  FILE:  C:\CertForge\seed\courses\ms-102.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson: prompt, option wording,
  explanation, the four optionReasons.
- If a lesson is already at the target, say so and move to the next one.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value.
- Never touch module/lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, top-level keys, any other file, or
  data\content-queue*.json.
- Keep the key term of the correct answer (the service, setting or concept).
- Targets: prompt 200-280 characters, explanation 200-260 characters, each
  optionReason 95-120 characters, and the correct option within 0.95-1.15 of the
  distractors' average length.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against the CURRENT Microsoft Learn documentation for the
  MS-102 skills measured (the English exam was updated in April 2026 - use the
  current study guide). No leaked exam material.
- Work in chunks of 5-8 questions, writing the file back after each accepted
  chunk. A chunk that misses the rules keeps its original questions.

Before reporting, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\ms-102.json --strict
  node tools\gold-check.mjs seed\courses\ms-102.json

Report: both outputs, the before -> after metrics for the lesson you did, how
many questions you rewrote, and anything you could not do.

Do not run git commands. Do not touch any file other than the exam file.
```

**Lesson order for this exam** (4 modules, 13 lessons):

1. `Deploy and manage a Microsoft 365 tenant` → 1.1, 1.2, 1.3
2. `Implement and manage Microsoft Entra identity and access` → 2.1, 2.2, 2.3
3. `Manage security and threats by using Microsoft Defender XDR` → 3.1, 3.2, 3.3, 3.4
4. `Manage compliance by using Microsoft Purview` → 4.1, 4.2

**One caution:** MS-102 retires on 30 November 2026. Keep the content faithful
to the current study guide, and do not remove anything that a candidate sitting
the exam before that date would still need.
