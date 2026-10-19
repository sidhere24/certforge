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

## Truthfulness — every question must trace to the official objectives

- Build only from the **vendor's current official objectives** ("Skills measured"
  on the vendor's exam guide) and its current documentation. Where our seed
  catalog is stale, the vendor's live guide wins.
- Never write a question from memory, and never invent a product name, command,
  default, limit or behaviour. If you cannot verify it, leave it out.
- Every question must sit inside the official domain its module is named after,
  and must be answerable from that domain's objectives.
- The `source` field points at the official document the fact came from.
- The lesson `content`, `tasks`, `interview` and `screenshotPlan` are curriculum:
  they must state only vendor-documented facts, and they must not contradict the
  quiz for the same objective.
- Flashcards (`seed/raw/EXAM_TRAP_FLASHCARDS.json`) are not yours to edit.

### Sources you may use (and sources you may not)

**Use these - they are published by the vendor for exactly this purpose:**

- The official exam guide and its "Skills measured" / task statements. Write
  questions that test the same *task* the guide names, and mirror its verbs
  ("design", "implement", "choose", "recommend", "troubleshoot", "plan").
- The vendor's **free official practice assessment** and sample questions
  (Microsoft Learn practice assessment, AWS Skill Builder sample questions,
  Cisco's free practice questions). They show the real item style, the level of
  detail and what the distractors look like.
- The vendor's current product documentation, pricing and limits pages, release
  notes and architecture guidance.
- The vendor's own certification guide PDF, which lists the domains and their
  weights.

**Do not use these:**

- Leaked exam content: braindumps, "exam dumps", "real questions" sites,
  re-uploaded exam PDFs, Telegram or Discord question channels, or a question
  bank copied from a training provider. It is stolen material, it is usually out
  of date, and copying it into the product would make CertForge a copyright
  problem and a certification-fraud problem.
- If you come across such material while researching, do not copy from it, do
  not paraphrase it, and do not mention it in your report. Build the question
  from the official objective and the official documentation instead - that is
  where the authoritative wording lives.

When a vendor's own practice questions are available, use them to check the
**style and difficulty** of what you wrote, never to copy items.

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

## Gold standard — BUILD TO THIS, DO NOT WRITE FLAT RECALL ITEMS

`seed/courses/az-104.json` is the reference bank, not just the schema template.
A build that clears the validator but reads like a flashcard set will be sent
back for a full rewrite, so build it right the first time.

| Measure | Required |
|---|---|
| **Prompt length** | **200–280 characters** for every question, minimum 180c. A 60-character "What is X?" item is a FAILURE. |
| **Scenario grounding** | **40%+ of items** must read like a real exam vignette: a role ("you are the platform engineer"), a situation, a constraint, a decision to make. The other items still need full sentences and specific context. |
| **`explanation`** | **200–260 characters.** Say *why* the answer is right and why the leading distractor fails. Never restate the option. |
| **`optionReasons`** | **95–120 characters each**, one per option, aligned, with `Correct:` / `Wrong:` prefixes. |
| **Correct-vs-distractor length ratio** | 0.95–1.15 across the file. The correct option must not stand out by being longer *or* shorter. |
| **Factual density** | Name the actual product, command, setting or limit. Generic filler is a FAILURE. |
| **Vendor accuracy** | Facts verified against the vendor's current documentation, not memory. Where our seed catalog is stale, the vendor's live exam guide wins. |

Example of the required prompt shape (role, situation, constraint, decision):

> A retail company runs 40 microservices on GKE across two regions and must
> cut its monthly egress bill by roughly a third without changing application
> code. The platform team can change networking and deployment configuration
> but not the services themselves. Which change has the greatest effect on
> egress cost?

A bad prompt for the same content: "What is the most cost-effective way to
reduce egress costs in GKE?"

**Before you report, measure your own file** and fix it if it falls short:

```
node -e "const fs=require('fs');const j=JSON.parse(fs.readFileSync('seed/courses/<file>.json','utf8'));const qs=[];for(const m of j.modules)for(const l of m.lessons)for(const q of l.questions)qs.push(q);let p=0,e=0,r=0,c=0,d=0;for(const q of qs){p+=q.prompt.length;if(q.explanation)e+=q.explanation.length;r+=(q.optionReasons||[]).reduce((a,x)=>a+String(x).length,0)/4;const ol=q.options.map(o=>o.length);c+=ol[q.correct];d+=ol.reduce((a,b)=>a+b,0)-ol[q.correct];}console.log('prompt avg',Math.round(p/qs.length),'explanation avg',Math.round(e/qs.length),'reason avg',Math.round(r/qs.length),'ratio',((c/qs.length)/(d/(3*qs.length))).toFixed(2));"
```

Targets: prompt avg 200–280, explanation avg 200–260, reason avg 95–120, ratio 0.95–1.15.

## Verify before you finish

```
cd C:\CertForge
node tools/validate-content.mjs --strict seed/courses/<file>.json
```

You are done only when it prints `Result: OK (0 errors, ...)`. If it reports
blocking failures, fix the questions and run it again.

Then check the gold-standard measures with the one-liner in the gold-standard
section above and report them with your result. A file that passes the validator
but misses the gold measures is **not finished** - it goes back for a full
rewrite, and a rewrite costs more than writing it right the first time.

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
gold: prompt avg <n>c | explanation avg <n>c | reason avg <n>c | ratio <n>
```
