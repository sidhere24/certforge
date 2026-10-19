# Kilo polish prompt — CertForge knowledge bank

Copy the block below into Kilo (it runs in the project folder `C:\CertForge`).
Kilo will polish **one exam per turn**, in the order given, and stop after each
one so you can check the result before the next.

Your four free models (MiniMax M3.1 Flash, Nemotron 3.5 Super VL, Beam 1.0,
Glyph Cluster) can each take a different exam in parallel — the contract below
is the same for all of them, and the verification is what decides whether a
bank was actually improved.

---

## THE PROMPT (copy everything between the lines)

```
You are polishing certification exam banks in the CertForge project (C:\CertForge).

TARGET: polish the exam file named below, and NOTHING else.

  C:\CertForge\seed\courses\<EXAM>.json

Read these two files first, they are the contract:
  C:\CertForge\docs\CONTENT_POLISH_SPEC.md   (the full spec)
  C:\CertForge\docs\EXAM_BUILD_SPEC.md       (structure and truthfulness rules)

WHAT "GOLD" MEANS (measured against the reference bank az-104.json):
  prompt        200-280 characters, at most 40% under 180 characters
  scenario      40%+ of questions read as a real exam vignette
  explanation   200-260 characters
  optionReasons 95-120 characters, one per option, aligned with the options
  length ratio  correct option length within 0.95-1.15 of the distractors
  (the correct option must not stand out by being longer OR shorter)

RULES - these are not negotiable:
1. Only the quiz text may change. Never change: module titles, lesson titles,
   lesson overview, lesson content, tasks, interview pairs, screenshotPlan,
   doc_url, doc_label, est_minutes, the exam/slug/title/summary/description keys,
   or the `source` field. The curriculum is already correct and factual - it is
   not yours to touch.
2. Never change WHICH option is correct. Keep the same correct index on every
   question, the same question order, the same question count, and the same
   difficulty value. You are making the prose exam-realistic, not rewriting the
   test. Elaborating a correct answer's wording is fine; replacing the answer
   with a different fact is not.
3. Every fact must be verifiable against the vendor's current official
   documentation for that exam's objectives. Do not invent services, commands,
   parameters, limits or behaviours. If you cannot verify a detail, keep the
   original wording for that question.
4. No absolute words in prompts or options: never, always, cannot, impossible,
   unlimited, no limit, irrelevant, all of the above, none of the above.
5. Do not use leaked exam material (braindumps, "exam dumps", re-uploaded exam
   PDFs, question channels). Build from the official objectives and the vendor
   documentation only. Never copy items from a vendor's own practice assessment
   either - use those only to match style and difficulty.
6. Work in chunks of 5-8 questions (a whole lesson can be longer than one
   reply can carry). Write the file back to disk after every accepted chunk, so
   an interrupted run keeps the work it finished.
7. If a chunk fails any check, keep those questions exactly as they were. A
   partial rewrite is better than a broken one, and a bank must never get
   worse. Report the failure and move on.
8. Touch nothing else: no other course file, no data/content-queue.json, no
   data/content-queue-state.json, no seed/raw/*, no flashcards, no git commands.

VERIFY BEFORE YOU CLAIM DONE (run these yourself):
  cd C:\CertForge
  node tools\validate-content.mjs seed\courses\<EXAM>.json --strict
      -> must print "Result: OK (0 errors, 0 warnings)"
  node tools\gold-check.mjs seed\courses\<EXAM>.json
      -> must print GOLD
  node tools\verify-polish-scope.mjs --git seed/courses\<EXAM>.json
      -> must print "PASS: only quiz text changed"
If any of these fail, fix what you can and report honestly what you could not.

REPORT BACK, briefly:
  exam: <CODE>
  file: seed/courses/<EXAM>.json
  questions: <n>
  before -> after: prompt avg, explanation avg, reason avg, length ratio
  validator: Result: OK (0 errors, 0 warnings)   [or the blocking reason]
  scope check: PASS                                [or the violation]
  anything you could not verify, and what you left unchanged
```

---

## WORK ORDER (paste one exam per turn, or hand Kilo the list)

Start with the worst offenders — the biggest length-ratio giveaway first, since
that is the one a learner can exploit:

| # | Exam | Why first |
|---|---|---|
| 1 | `aws-solutions-architect-associate` | length ratio 1.43 - the correct option is visibly longer |
| 2 | `md-102` | 390 Q, prompts ~92c, needs the full gold treatment |
| 3 | `ms-102` | 359 Q, ~201c - nearly there, finish it |
| 4 | `ccnp-ent` | 215 Q, prompts ~109c, ratio 1.15 |
| 5 | `gcp-pcs` | 224 Q, prompts ~143c, ratio 0.88 |
| 6 | `ccnp-cyb` | 358 Q, prompts ~64c |
| 7 | `sc-500` | 364 Q, prompts ~89c |
| 8 | `sc-200` | 269 Q, prompts ~74c, ratio 1.18 |
| 9 | `az-900` | 335 Q, prompts ~79c, ratio 1.25 |
| 10 | `ccst-net` | 172 Q, prompts ~88c |
| 11-31 | `aws-ccp`, `aws-developer-associate`, `aws-solutions-architect-professional`, `aws-ai-practitioner`, `ccie-ent`, `ccnp-dc`, `ccnp-sec`, `dp-203`, `gcp-adp`, `gcp-cdl`, `gcp-pca`, `gcp-pcde`, `gcp-pcne`, `gcp-wsa`, `mb-230`, `ms-203`, `ms-700`, `ms-721`, `or-sql-071`, `pl-300`, `sc-100`, `sc-401` | standard backlog |

**Do NOT polish** `ai-102`, `az-204`, `az-500` — those exams are retired by
Microsoft and are kept only for legacy learners; new effort goes elsewhere.

## AFTER A BATCH

Tell me the exam code and I will run the same three checks independently,
compare the metrics before/after, and publish the result to the live site
(`tools/publish-exam.mjs --file=... --sync`).
