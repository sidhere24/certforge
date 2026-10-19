# Kilo polish — per-lesson task (one turn = one lesson)

The whole-exam version (docs/KILO_POLISH_PROMPT.md) is right for a model that
can hold the job, but a long turn can get dropped by the provider (a "499" is
the request being closed mid-flight). This variant does **one lesson per turn**:
short, resumable, and each turn ends with the file already written.

Give Kilo this, with `LESSON` set to a single lesson:

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

Do ONE lesson of this exam, then stop:
  EXAM:  <exam code, e.g. CCNP-ENT>
  FILE:  C:\CertForge\seed\courses\<exam>.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson. Change the prompt, the option
  wording, the explanation and the four optionReasons.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value.
- Never touch module titles, lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, or any top-level key. Never touch another
  file, and never touch data\content-queue*.json.
- Keep the key term of the correct answer (the service, command or concept).
  Do not expand "Jitter" into a definition that never says "jitter".
- Length targets: prompt 200-280 characters, explanation 200-260 characters,
  each optionReason 95-120 characters, and the correct option must be within
  0.95-1.15 of the distractors' average length.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against the vendor's current documentation. No leaked exam
  material.
- Work in chunks of 5-8 questions. Write the file back after every chunk you
  accept. If a chunk does not meet the rules, leave those questions as they
  are and continue with the next chunk.

Before reporting, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\<exam>.json --strict
  node tools\gold-check.mjs seed\courses\<exam>.json

Report: the two outputs, the before -> after metrics for the lesson you did
(prompt avg, explanation avg, reason avg, length ratio), how many questions you
rewrote, and anything you could not do.

Do not run git commands. Do not touch any file other than the exam file.
```

## Work order (one turn each)

| Exam | Lesson order |
|---|---|
| `aws-solutions-architect-associate` | Design Secure Architectures (1-3) → Design Resilient (4-5) → High-Performing (6-10) → Cost-Optimized (11-14) |
| `ms-102` | 1.1-1.3 → 2.1-2.3 → 3.1-3.4 → 4.1-4.2 |
| `md-102` | 1.1-1.3 → 2.1-2.4 → 3.1-3.3 → 4.1-4.2 |
| `ccnp-ent` | 1.x → 2.x → 3.x (14 lessons) |

When a model finishes a lesson, ask for the next one. Every few turns, say
"continue with the next lesson" — a fresh turn is safer than a long one.

**Note for the MiniMax model specifically:** if it offers a thinking/reasoning
setting, set it to low or minimal. Left at default it reasons for 60-70K tokens
and returns an empty reply, which looks like a failure but is not one.
