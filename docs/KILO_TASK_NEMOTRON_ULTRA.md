# Kilo task — NVIDIA: Nemotron 3 Ultra → polish `aws-solutions-architect-associate`

Paste the block below into Kilo with this model selected. One turn = one lesson
(short turns survive provider drops; a 270-question exam in one turn does not).

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

This exam is the one with the worst giveaway in the whole bank: the CORRECT
option is systematically longer than the distractors (length ratio 1.43), so a
learner can score well without knowing the subject. Fixing that is the point of
this job.

Do ONE lesson per turn, then stop:
  EXAM:  AWS-SAA
  FILE:  C:\CertForge\seed\courses\aws-solutions-architect-associate.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson: prompt, option wording,
  explanation, the four optionReasons.
- The four options of a question must end up within about 30% of each other in
  length, and the correct one must not be the longest or the shortest.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value.
- Never touch module/lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, top-level keys, any other file, or
  data\content-queue*.json.
- Keep the key term of the correct answer (the service, feature, or concept).
- Targets: prompt 200-280 characters, explanation 200-260 characters, each
  optionReason 95-120 characters.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against the CURRENT AWS documentation for the exam objectives
  (the exam version is SAA-C03). No leaked exam material.
- Work in chunks of 5-8 questions, writing the file back after each accepted
  chunk. A chunk that misses the rules keeps its original questions.

Before reporting, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\aws-solutions-architect-associate.json --strict
  node tools\gold-check.mjs seed\courses\aws-solutions-architect-associate.json

Report: both outputs, the before -> after metrics for the lesson you did
(prompt avg, explanation avg, reason avg, correct-vs-distractor length ratio),
how many questions you rewrote, and anything you could not do.

Do not run git commands. Do not touch any file other than the exam file.
```

**Lesson order for this exam** (14 lessons, 4 modules):

1. `Design Secure Architectures` → lessons 1, 2, 3
2. `Design Resilient Architectures` → lessons 4, 5
3. `Design High-Performing Architectures` → lessons 6, 7, 8, 9, 10
4. `Design Cost-Optimized Architectures` → lessons 11, 12, 13, 14

Say *"continue with the next lesson"* after each turn.

**The check that matters most for this one:** after every turn, look at the
`ratio` number in the gold-check output. It should move from **1.43 toward
0.95-1.15**. If it is still above 1.15, the options are still too lopsided and
that lesson needs another pass.
