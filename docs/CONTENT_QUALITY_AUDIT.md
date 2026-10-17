# Per-option notes and the answer-index audit

Record of the work that closed the public quality gap, and of the two genuine
wrong-answer defects it uncovered. Written to be read by whoever picks this up
next, including a future content author.

---

## 1. The gap

Every public exam page carries a sample block that said:

> 6 real questions from this course, with every option explained.
> All AZ-900 practice questions follow this format.

For **13 of 53 courses that sentence was false**. The AWS courses and
`security-enterprise-admin-suite` carried per-option notes (`option_reasons`),
but all nine hand-authored Microsoft courses did not — their questions had only
the one-line summary `explanation`. A visitor could see "every option explained",
count the notes on screen, and find one. That is the worst kind of content bug: a
claim that is checkable and wrong.

Measured scope: **172 questions across 12 courses**, of which 160 sat on the 9
indexable (public) pages.

| Course | Questions without notes |
| --- | --- |
| sc-900 | 48 |
| sc-200 | 44 |
| az-900 | 17 |
| sc-300 | 12 |
| sc-401 | 9 |
| md-102 | 8 |
| ms-102 | 8 |
| sc-500 | 8 |
| sc-100 | 6 |
| mb-230, ms-700, ms-721 | 4 each (noindex) |

---

## 2. Why the fix is not "edit the seed file and re-seed"

`seed/build-seed.js` is additive: `topUp()` skips any course whose slug already
exists (`if (get('SELECT id FROM courses WHERE slug = ?', def.slug)) continue;`).
So editing a course file changes nothing in a live database. The only other path,
`--force`, deletes `lesson_progress`, `quiz_attempts`, `enrollments`, `activity`
and `task_progress` — it would have destroyed the learner's progress to fix a
copy problem.

The mechanism already existed and was simply unused for this purpose:
**`tools/resync-questions.mjs`** pushes edited question text into an existing
database, matching on the prompt (prompts are unique; the validator enforces it),
and refuses any change that would move which option is correct.

### The pipeline

```
seed/option-reasons/<course>.json     authored prose, one entry per question
        |
        v  node tools/set-option-reasons.mjs --write
seed/courses/<course>.json            "optionReasons" injected into each question
        |
        v  node tools/resync-questions.mjs --write --reasons-only
live database                         questions.option_reasons updated in place
```

`tools/set-option-reasons.mjs` (new) exists so the notes are written and reviewed
as prose, and the JSON plumbing — escaping, key order, a stale key — is never done
by hand. It **refuses**, rather than guesses:

* a key matching no question, or more than one
* a reason list whose length is not the option count
* a list with no `Correct:` entry, or more than one
* **a `Correct:` entry that does not sit at the stored answer index** — the single
  worst content bug possible, because it teaches the wrong answer with confidence

That last check is what made the two defects in §4 impossible to author past.

`tools/resync-questions.mjs` gained two opt-in scopes while doing this work:

* `--reasons-only` — apply only `option_reasons`; never options, answer index,
  difficulty or summary. Safe to run while another author is rewriting a different
  course in the same database (15 such in-flight changes were present and were
  correctly left alone).
* `--only "<prompt prefix>"` and `--allow-answer-change` — see §4. An answer move
  requires the caller to name the questions explicitly; a blanket move is refused
  at startup.

---

## 3. The audit that fell out of it

Writing a note for every option means reading every option, which is how the
defects below were found. Two mechanical scans were run first, over all **1,024
real questions** (the 610 vendor-template questions are noindex clones of one
another and were excluded):

1. **Explanation-vs-answer scan.** Scores each option against its own question's
   explanation. 54 candidates, **53 false positives** — the explanations
   deliberately *name* the distractors ("IAM policies grant them", "instance store
   is single-AZ"), which is good writing, not a defect.
2. **Mirror-pair scan.** Finds options that are word-for-word reversals of each
   other (the pattern that hides an inverted answer). 33 hits, all legitimate
   (Plan 1 vs Plan 2, TXT vs MX, "15 minutes" vs "1 hour").

Neither scan found a defect on its own. Careful reading did. **The honest lesson:
the scans are a net for one failure mode, not a substitute for reading.**

---

## 4. Two wrong answer indices — found and fixed

Both shipped on public pages. Both are the same failure: the question's own
explanation describes the correct option while a different option is marked.

### md-102 #1486

```
Q: A device must have BitLocker enabled and OS version >= 10.0.19045 to be
   compliant. Which Intune feature enforces this?
   A) Configuration profile with device restrictions
   B) Compliance policy with device conditions        <- correct
   C) Security baseline with hardening rules          <- was marked
E: "Compliance policies evaluate and report device state; integration with CA
    can restrict access."
```

A compliance policy with device conditions is what marks a device compliant;
a security baseline applies recommended settings and has no minimum-OS
compliance condition. Fixed `correct` 2 -> 1.

### sc-401 #1575

```
Q: Which is the difference between a retention policy and a retention label?
   A) Policies apply to locations; labels to items    <- correct
   B) Labels apply to locations; policies to items    <- was marked
E: "A policy scopes at sites/mailboxes; a label declares retention on a
    per-item basis with optional records management."
```

A retention **policy** scopes to locations; a retention **label** applies to
items. The marked answer was the exact reversal.

**Independent corroboration:** `sc-900` #1544 asks the same question and marks
option A — the same statement this fix restores. Two courses, one question,
disagreeing; the majority and the explanation both pointed the same way.

### The mechanism, and why it is scoped

Fixing the file alone would have been wrong: the database and the file would
disagree forever, so `resync-questions.mjs` would report a **phantom conflict on
every future run**, which is exactly how a real conflict gets ignored.

So an answer move is now expressible, but only when the caller says so *and* names
the question:

```
node tools/resync-questions.mjs --write --allow-answer-change --only "<prompt prefix>"
```

`--allow-answer-change` without `--only` exits with an error. Every applied move
is printed with both option texts. Without this, the 73 pre-existing refused
conflicts in `aws-developer-associate.json` would have been applied in the same
run — the opposite of what the safety check is for.

---

## 5. The durable guard

Fixing the data does not stop the claim from going false again — the knowledge
bank is still to be imported, and it may arrive with summary-only explanations.

So the sentence is now **derived from the data**, never hard-coded:

* `courseOptionNoteCoverage(courseId)` in `src/queries.js` measures how many of a
  course's questions carry a complete, aligned, non-blank note list.
* `src/publicExam.js` renders *"with every option explained"* only when
  `complete` is true, and *"with the answer explained"* otherwise.
* `tools/seo-check.mjs` restates the rule independently from the database and
  asserts the page wording matches it, plus that a claimed-annotated sample really
  carries a note on every option.

Verified honestly:

* both branches render, checked directly rather than assumed;
* all 9 Microsoft pages: database complete, claim matches, 24 notes rendered
  (the 4 AWS pages were already complete);
* the new assertion was made to **fail** on purpose (a noindex template forced
  into the indexable set — it has notes but can never render the claim), named
  the offending course, and was then reverted to 81 passed / 0 failed.

The claim and the content can no longer disagree: whichever way the data goes, the
page follows.

---

## 6. What this does not cover

* **The 40 vendor templates.** They carry placeholder notes
  (`"Plausible near-miss; not the best fit."`) on cloned questions, and are
  `noindex,follow` so they publish no samples and make no claim. They are the
  knowledge bank's job, not this one's.
* **`optionReasons` quality is not machine-checked, only presence.** The validator
  proves a list is aligned and non-blank; it cannot prove a note is *true*. Two of
  172 were wrong answers, found by reading. Reading remains the check.
* **`aws-solutions-architect-associate.json` still has 6 blocking duplicates** of
  `aws-ccp.json` questions, so the validator reports
  `NOT SAFE TO SEED (6 blocking)`. All six are in that one file, which another
  content author is writing; none is in the files touched here. **Deliberately left
  alone** — the decision was to let that author resolve them against their own SAA
  content rather than have a second writer invent SAA questions inside their file.
  The six, for that author:

  | # | prompt | duplicated from |
  | --- | --- | --- |
  | m1 l2 q5 | Which service detects threats by analyzing VPC flow logs, CloudTrail and DNS logs? | aws-ccp |
  | m2 l1 q4 | Which load balancer operates at Layer 7 and supports path-based routing? | aws-ccp |
  | m3 l2 q3 | Which EC2 instance family is optimized for memory-intensive workloads? | aws-ccp |
  | m3 l3 q15 | Which database is best for a data warehouse with petabyte-scale analytics? | aws-ccp |
  | m3 l4 q5 | Which connectivity option provides a dedicated private line with consistent latency? | aws-ccp |
  | m3 l4 q6 | Which service connects multiple VPCs and on-premises networks in a hub-and-spoke topology? | aws-ccp |

* **The leaked-reasoning option was repaired** (decision: repair the option, leave
  the duplicates). In `aws-solutions-architect-associate.json`, the option
  `"EBS with Multi-AZ? no—EBS is single-AZ; use RDS Multi-AZ or EFS"` is now
  `"Amazon EBS volume replicated across Availability Zones"` — the same wrong idea,
  stated as a distractor rather than as reasoning. The correct answer never moved
  (still option C, `Amazon EFS (Multi-AZ)`), the per-option note `"EBS is single-AZ."`
  still applies, and the live row #682 was updated with a scoped
  `resync-questions.mjs --write --only "…"` so no other in-flight change was touched.
