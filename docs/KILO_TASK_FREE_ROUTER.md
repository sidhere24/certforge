# Kilo task — OpenRouter Free Models Router → BUILD a new exam (`SAP-ACT`)

Paste the block below into Kilo with the **OpenRouter Free Models Router**
selected. The router picks whichever free model has capacity, so keep the
turns short and the instructions precise.

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\EXAM_BUILD_SPEC.md - it is the contract for building a
bank, and C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the texture targets
(prompt 200-280 characters, 40%+ scenario-grounded, explanation 200-260
characters, optionReasons 95-120 characters, correct option within 0.95-1.15 of
the distractors' average length).

BUILD this exam, one domain per turn:
  EXAM:  SAP-ACT
  FILE:  C:\CertForge\seed\courses\sap-act.json
  (create it; the file does not exist yet)

Turn 1: work out the current official objectives for SAP Activate Project
Manager from SAP Learning (learning.sap.com/certifications) and write the
module list - one module per official domain, with the weight of each - then
stop and report the plan.

Turn 2 onwards: build ONE module (one domain) per turn: its lessons, each
lesson's overview, markdown content from documented SAP facts, doc_url and
doc_label pointing at official SAP documentation, 3 tasks, 3 interview Q&As, 2
screenshot plans, and 20-30 exam-style questions per lesson.

Rules:
- 150+ questions for the exam in total, each question with 4 options of
  similar length, one correct index, difficulty 1-5, an explanation, and four
  aligned optionReasons with Correct:/Wrong: prefixes.
- Facts verified against SAP's current documentation. No invented SAP
  terminology, no made-up configuration steps.
- The file must stay valid JSON and keep the top-level keys
  (exam, slug, source, title, summary, description, modules) with
  slug = "sap-act".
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

**After the exam is finished**, the checks to run are the same two commands,
and the report should include the question count and the gold-check line.
