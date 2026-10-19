# Kilo task — OpenRouter Free Models Router → polish `ms-102`

Paste the block below into Kilo with the **OpenRouter Free Models Router**
selected. The router picks whichever free model has capacity, so keep the
turns short and the instructions precise.

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

This bank is the closest to the target: prompts average about 201 characters,
so the work is the last mile - finish the lessons still under 180 characters
and deepen the explanations and the per-option reasons.

Do ONE lesson per turn, then stop:
  EXAM:  MS-102
  FILE:  C:\CertForge\seed\courses\ms-102.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson: prompt, option wording,
  explanation, the four optionReasons.
- If a lesson already meets the target, say so and move to the next one.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value.
- Never touch module/lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, top-level keys, any other file, or
  data\content-queue*.json.
- Keep the key term of the correct answer (the service, setting or concept).
- Targets: prompt 200-280 characters, explanation 200-260 characters, each
  optionReason 95-120 characters, and the correct option within 0.95-1.15 of
  the distractors' average length.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against the CURRENT Microsoft Learn documentation for the
  MS-102 skills measured (the English exam was updated in April 2026 - use the
  current study guide). No leaked exam material.
- Work in chunks of 5-8 questions, writing the file back after every accepted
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

**Caution:** MS-102 retires on 30 November 2026 - keep it faithful to the
current study guide and do not remove anything a candidate sitting the exam
before that date would still need.

---

# NEXT JOB for the same model: BUILD `SAP-ACT`

When the polish above is done, use the same model to construct a new exam:

```
Work on the real project at C:\CertForge (absolute paths only).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md - it is the contract for building a
bank - and C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the texture targets
(prompt 200-280 characters, 40%+ scenario-grounded, explanation 200-260
characters, optionReasons 95-120 characters, correct option within 0.95-1.15 of
the distractors' average length).

BUILD this exam, one module per turn:
  EXAM:  SAP-ACT
  FILE:  C:\CertForge\seed\courses\sap-act.json
  (create it; it does not exist yet)

Turn 1: work out the current official objectives for SAP Activate Project
Manager from SAP Learning (learning.sap.com/certifications) and write the
module list - one module per official domain, with the weight of each - then
stop and report the plan.

Turn 2 onwards: build ONE module (one domain) per turn: its lessons, each
lesson's overview, markdown content from documented SAP facts, doc_url and
doc_label pointing at official SAP documentation, 3 tasks, 3 interview Q&As, 2
screenshot plans, and 20-30 exam-style questions per lesson.

Rules:
- 150+ questions for the exam in total, each with 4 options of similar length,
  one correct index, difficulty 1-5, an explanation, and four aligned
  optionReasons with Correct:/Wrong: prefixes.
- Facts verified against SAP's current documentation. No invented SAP
  terminology, no made-up configuration steps.
- The file must stay valid JSON and keep the top-level keys (exam, slug,
  source, title, summary, description, modules) with slug = "sap-act".
- Write the file back after every module you finish, so an interrupted run
  keeps its work.
- Never touch any other file, never touch data\content-queue*.json, and do not
  run git commands.

After each turn, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\sap-act.json --strict
  node tools\gold-check.mjs seed\courses\sap-act.json

Report the two outputs, the metrics so far, and how many questions you have
written.
```
