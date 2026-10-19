# Kilo task — NVIDIA: Nemotron 3 Nano Omni → polish `ccnp-ent`

Paste the block below into Kilo with this model selected. One turn = one
lesson. This is a smaller model, so the turns are deliberately small: if a
lesson has 20+ questions, split it into chunks of 5.

```
Work on the real project at C:\CertForge (absolute paths only - ignore your
own local folder).

Read C:\CertForge\docs\CONTENT_POLISH_SPEC.md for the contract.

Do ONE lesson per turn, then stop:
  EXAM:  CCNP-ENT
  FILE:  C:\CertForge\seed\courses\ccnp-ent.json
  LESSON: <the exact lesson title>

Rules for this turn:
- Rewrite ONLY the questions of that one lesson: prompt, option wording,
  explanation, the four optionReasons.
- Never change which option is correct (same index on every question), the
  question order, the question count, or the difficulty value.
- Never touch module/lesson titles, overview, content, tasks, interview,
  screenshotPlan, doc_url, source, top-level keys, any other file, or
  data\content-queue*.json.
- Keep the key term of the correct answer (the protocol, command, or concept).
- Targets: prompt 200-280 characters, explanation 200-260 characters, each
  optionReason 95-120 characters, and the correct option within 0.95-1.15 of the
  distractors' average length.
- No absolute words in any option (never, always, cannot, impossible,
  unlimited, all of the above, none of the above).
- Facts verified against Cisco's CURRENT documentation for the 350-401 ENCOR
  objectives. No leaked exam material.
- Work in chunks of 5 questions, writing the file back after each accepted
  chunk. A chunk that misses the rules keeps its original questions - that is
  fine and expected; a rejected chunk is not a failure, it is the safety net.

Before reporting, run:
  cd /d C:\CertForge
  node tools\validate-content.mjs seed\courses\ccnp-ent.json --strict
  node tools\gold-check.mjs seed\courses\ccnp-ent.json

Report: both outputs, the before -> after metrics for the lesson you did, how
many questions you rewrote, and anything you could not do.

Do not run git commands. Do not touch any file other than the exam file.
```

**Lesson order for this exam** (7 modules, 14 lessons) — run `node -e "const j=require('./seed/courses/ccnp-ent.json');j.modules.forEach((m,i)=>console.log(i+1,m.title,'|',m.lessons.map(l=>l.title).join(' / ')))"` in `C:\CertForge` to list the exact lesson titles, then work down the list.

**Note:** the "Correct:"/"Wrong:" prefixes on the option reasons are
mechanical — the correct index is fixed, so if a prefix lands on the wrong
option, the grader fixes it, but the content must still be the model's own
words.
