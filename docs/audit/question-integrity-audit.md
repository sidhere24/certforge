# The accuracy audit of the whole bank, October 2026

The brief was "audit every question for truthfulness and accuracy and fix
everything". This note records what that actually covered, what was repaired,
what was withheld, and what no automated check can promise. It is deliberately
blunt about the last part.

The bank at the end of the run: **32,373 questions in 153 seed files**, of which
**32,513** are live database rows. The 140-row difference is the hidden
multi-track suite, which a rebuild reproduces from `seed/raw/`.

## Why this is not a line-by-line factual review

Reading 32,373 questions and verifying each against a vendor document would take
one expert several years, and the free-model review that was tried first was
rate-limited into uselessness (`data/queue-shards/*` workers) and could not be
trusted as an oracle. So the audit worked the other way round: search for the
classes of defect that make an item **unanswerable, self-contradictory, or
unfair**, and repair or withhold every one of them. That is a real audit of
mechanical integrity. It is not a guarantee that every stated fact is true; a
confident, internally consistent, wrong sentence survives all of it (see
*Residual risk*).

Where a defect needed a judgement about the subject matter, the rule was to
**not guess**: withhold the item, keep it in `data/question-review/quarantine.json`
with the reason, and leave the exam short rather than pass off a broken question
as a practice one.

## The starting corruption

A library-wide rewriting run on 23 October (`9f42ff9`) moved answer keys and
option reasons in bulk. `72b10be` is the last verified-good reference. The repair
is recorded in `key-restore-dry*.log`, `key-restore-apply.log` and
`reason-realign-apply.md`:

| Work | Items | What it did |
| ---- | ----: | ----------- |
| Key + reason-order restoration | 5,529 | put the reference key back and the reasons back in reference order |
| Keyed-wrong option dropped | 105 | an option whose own reason says "Wrong:" cannot be in the key |
| Reason realignment | 317 | moved each reason onto the option it describes, only when the mapping was bijective, unique and landed `Correct:` on the key |
| Key/reason contradiction | 368 repaired, 445 withheld | the explanation arbitrated; a repair was only allowed when the sentence landing on the key was a positive assertion |

The restore deliberately did **not** use the "explanation exception" (it is
opt-in and was off for the applied run), so no key was changed on the strength
of an explanation alone.

## What else was found, by class

| Class | Items | Where |
| ----- | ----: | ----- |
| Transposed keys, GMAT | 41 | `docs/audit/gmat-key-repair.json` |
| Transposed keys, other exams | 11 | `docs/audit/other-transposition-repair.json` |
| Weak-question candidates confirmed | 16 | `docs/audit/weak-candidate-repair.json` |
| Flagged items confirmed | 15 | `docs/audit/flagged-item-repair.json` |
| Arithmetic/ratio error (Beacon Books) | 1 | `docs/audit/beacon-book-repair.json` |
| Authoring scratch chatter | 12 | `docs/audit/scratch-repair-record.json` |
| Authoring filler ("This aligns with the documented…") | 379 fields, 1,136 reasons | `docs/audit/filler-strip-record.json` |
| Meta-text ("documented Microsoft…", "Consider the change window…") | 932 items | `docs/audit/meta-text-repair.json` |
| Structural sweep | 10 items in 6 files | `docs/audit/sweep-defect-repair.json` |

A **transposed key** is the corruption that reads as a factual error: the prompt,
the options and the explanations are all intact, but the key index points at the
wrong option and the reasons have travelled with it. The detector
(`tools/detect-key-transpositions.mjs`) is a **review list, never an applier**,
because the same shape is produced by a perfectly good item whose reasons are
ordered differently. Every one of the 52 repairs was verified item by item
against the prompt's own arithmetic or the vendor's published rule.

**Filler and meta-text** are sentences that assert nothing about the subject:
"This aligns with the documented approach", "This reflects the documented
Microsoft guidance", "Consider the change window". They were removed rather than
rewritten, because rewriting invents a claim the author did not make. Where a
reason became empty after the strip, it was rewritten to state the actual
distinction or the item was withheld.

## The structural sweep

`tools/sweep-bank-defects.mjs` (new) checks the nine classes that the existing
gates did not:

1. two options inside one item with identical text
2. two questions in one bank with an identical prompt
3. an explanation that names option letters and never names the keyed one
4. an explanation that says "the correct answer is X" for a different X
5. an option count outside 2–6
6. an empty option
7. a reason count that does not match the option count
8. an empty reason, a placeholder ("..."), or "No reason provided"
9. two reasons inside one item with identical text

It found 12 defects on its first run, all in class 9 plus one `Correct: ...`
placeholder pair. The repairs in `docs/audit/sweep-defect-repair.json` include a
real B/C reason swap in okta-ocp (`matches()` vs `length()`) and a group of
distractors all sharing "Order doesn't matter", which argued for the keyed
answer rather than against each distractor. The sweep now reports **0 defects
across 32,373 questions**, and it exits non-zero on any finding so it can be run
as a gate.

## What is withheld

`data/question-review/quarantine.json` holds **2,576 records across 129 files**.
They are not deleted: each one carries the item and the reason it failed, so a
later reviewer can repair it without re-deriving why it was pulled.

| Reason code | Records |
| ----------- | ------: |
| `pick_mismatch` | 1,834 |
| `reason_key_contradiction` | 636 |
| `all_that_apply_single_key` | 62 |
| `explanation_letter_mismatch` | 28 |
| `reasons_key_mismatch` | 12 |
| `placeholder_text` | 3 |
| `orphan_db_row` | 3 |
| `scenario_booklet_reference` | 3 |
| `duplicate_option` | 1 |

`pick_mismatch` is the biggest class: a prompt that asks for two things with a
key that names one. Where the keyed option *itself* enumerated the two things
("Both A and B"), the item was kept and downgraded to a presentational warning —
1,039 of those survive as `pick_mismatch_presentational`. The rest were withheld.

These exams are therefore **thinner than their blueprints**. The catalogue
counts only live questions, so the shortfall is visible rather than hidden.

## What the surviving warnings mean

`tools/audit-question-bank.mjs` reports **2,019 warnings, 0 blocking**:

| Warning | Count | Why it is not blocking |
| ------- | ----: | ---------------------- |
| `pick_mismatch_presentational` | 1,039 | single-choice item whose keyed option enumerates the requested pair |
| `explanation_points_elsewhere` | 951 | the explanation covers the objective but does not name every option |
| `truncated_option` | 19 | option text ends mid-clause; readable, not ambiguous |
| `all_none_of_above` | 7 | a legitimate exam format |
| `answer_slot_skew` | 3 | key distribution in one small bank |

`tools/validate-content.mjs --all --strict` reports **0 errors, 6 warnings**: in
each, harder items are longer (1.9x–2.8x), which is normal exam style.

`tools/check-numeric-key-contradictions.mjs` flags **11** items in 6 files where
a number in the explanation disagrees with the keyed option. All 11 were read and
are false positives of the pattern (percentages of a different quantity, a
sequence position, a unit conversion in the option itself). They are left as
warnings, not "fixed", because changing them would break correct items.

`tools/check-question-consistency.mjs` reports **0 blocking errors** across
32,373 seed and 32,513 live questions, including the rule that a reason labelled
`Correct:` must sit on the keyed option.

## Product defects the audit exposed

Four were not content bugs at all:

* **"Select two" rendered as radio buttons.** The onboarding diagnostic graded
  with `Number(body[q<id>])` against `correct_index`, so a multiple-response
  item was both rendered and marked wrong. It now renders checkboxes named
  `q<id>[]` with a "Select N" hint and grades through `chosenFor` +
  `isAnswerRight`. Proved end to end with the Sable Books item (row `100057`,
  key `[0,2]`): one of two → 0/1, both → 1/1, wrong pair → 0/1.
* **A lesson quiz could render zero questions and store a 0/0 attempt.** A
  lesson whose exam has no published free slice (the bundled `ALL` course, a
  draft course) was filtered down to nothing, then graded as an empty paper. The
  meter now applies only when there is a free slice to apply, an empty paper is
  refused, and `tools/smoke.mjs` proves a paid-only question cannot be graded by
  a hand-built POST.
* **A non-existent "scenario booklet" reference.** The phrase was removed
  everywhere and replaced with "the exam's project scenario", plus a note that
  CertForge practice items are standalone.
* **A course with no exam row borrowed every other exam's case studies.** The
  course page asked for the case studies of `exam_id`; when that was NULL the
  query returned all 17 instead of none, so 15 courses claimed "This exam uses
  case studies" and listed SC-300, MS-102 and the rest. The same page asserted
  "Passing score: Not published by the vendor" without an exam record to read
  that from - false for AZ-700, whose vendor publishes 700. Both blocks now stop
  at the missing exam record: no case studies, and no claim about a pass mark.
  Verified on the live pages for AZ-700, DCA and CCNA (Cisco genuinely publishes
  none, so that row stays).

## Prose-quality work, 2026-10-27

The sections above concern answer keys and item structure. This section records
a separate pass over the prose of courses, modules and lessons. It is about
spelling, spacing, duplication and readability. It does not verify any fact, and
it does not change any answer key.

### The prose gate

`tools/audit-library-prose.mjs` is the gate. Its mechanical rules are: missing
space, doubled word, space before punctuation, unclosed bold, mojibake,
placeholders and control characters. They live in one shared module,
`tools/lib/prose-rules.mjs`, so the audit and the repair tool
(`tools/repair-prose-defects.mjs`) cannot disagree about what a defect is.

The rules are code-aware. Fenced and inline code, dotted identifiers
(CamelCase or PascalCase, two or more dots, a trailing `)]}`), ratio and `:Z`
notation, tables and HTML comments are masked with a U+0001 sentinel rather than
blanked to spaces, so masked text cannot join two neighbouring words into a false
match.

Two rules are worth stating because they decide what counts as an error:

* **A technical repeat is not a prose error.** `CLASS class`, `SET LOCKS locks`,
  `WITH KEY`, `three three-week`, `kubeadm kubeadm.sha256` and
  `Cloud Build build` are allowlisted. Doubled-word repair is restricted to an
  explicit reviewed list, so the repair tool never removes a word the allowlist
  has not been checked against.
* **Unclosed bold is checked line by line, with headings kept**, so a stray `**`
  in one line cannot be paired with one many lines later.

The audit also reports **clarity notes**. These are not errors and do not fail
the gate: long sentences (over 40 words), lesson bodies missing a "house shape"
section, undefined acronyms, wordy phrases and thin overviews. A new
`clarity:duplicate-overview` check flags two lessons in one course that share the
same overview paragraph, compared after whitespace and case normalisation and per
course.

### What was repaired

The repairs were applied batch by batch. The figures below are the real counts.

| Work | Items | Notes |
| ---- | ----: | ----- |
| Mechanical prose repairs | 40 across 16 course files | applied to the seed and to the live database |
| Reviewed context fixes | 8 | each read in context before it was applied |
| Lessons published | 37 | a second run of `tools/repair-prose-defects.mjs` made 0 repairs and published 0 |
| Duplicate course descriptions replaced | 16 | 10 in the seed, 6 database-only (including AWS-ANS and five CCIE signposts) |
| Module introductions written | 233 | 225 seed modules and 233 live rows; second run has 0 to do |
| Thin lesson overviews replaced | 39 | 39 in the seed, 39 in the database |
| Duplicate lesson overviews | 1 pair | the DP-600 pair; re-run of `tools/fix-lesson-overview-duplicates.mjs` reports 0 |

**Module introductions.** 233 modules had no introduction or a stub. The method
is deliberately structural, not a paraphrase: each introduction names the lesson
range, the lesson count and the practice volume, for example
`Four lessons, from “1.1 …” to “1.4 …”, with 44 practice questions, one set per lesson.`
A paraphrase of the existing text was tried first and produced mixed grammar, so
it was not used. Generated meta-text such as
`Domain objectives for Network design at weight 30%.` is dropped, not kept. Six
signpost modules (AZ-500 and five CCIE) get one fixed, accurate sentence instead.
The 233 live rows match the 233 seed modules: the 8 that once existed only in
the database (the AWS-ANS and six signpost courses) were exported to
`seed/courses/`.

**Lesson overviews.** 39 thin keyword-tag overviews were replaced with
`You will be able to …` sentences built from that lesson's own "What you will be
able to do" bullets, so no new claim was introduced. The **63 remaining thin
overviews were read and deliberately left**: each is either a complete short
sentence or a deliberate keyword tag in a lesson with no outcome list, and
padding them would repeat the body directly below. They remain counted as
clarity notes (see *Prose gate state* below).

**Duplicate overviews.** The one DP-600 pair now has distinct leads derived from
each lesson's own content, written by `tools/fix-lesson-overview-duplicates.mjs`.

**Booklet publishing.** `tools/sync-booklets.mjs` now compares every field and
deep-compares tabs and questions, so it is idempotent: a re-run prints
`= unchanged` and reports 0 would change.

### Prose gate state, measured 2026-10-27

Catalogue scanned: 176 registered exams, 154 courses, 777 modules, 2,402 lessons.

| Measure | Start of this work | 2026-10-27 |
| ------- | -----------------: | ---------: |
| `tools/audit-library-prose.mjs` errors | 112 | **0** |
| Clarity notes | 3,955 | **3,681** |

The 3,681 clarity notes break down as:

| Clarity note | Count |
| ------------ | ----: |
| Long sentence (over 40 words) | 2,052 |
| Lesson body not in house shape | 856 |
| Undefined acronym | 544 |
| Wordy phrase | 166 |
| Thin overview | 63 |

**These are queued, not fixed.** Each one needs a judgement about the subject
matter: whether a long sentence can be split without losing a condition, whether
an acronym is already known to the course's reader, whether a missing section
has anything true to say. A mechanical rewrite would risk exactly the mixed
grammar and invented claims the module-introduction work avoided. The gate
reports them so that they stay visible; it does not fail on them.

### Other gates, same date

| Gate | Result |
| ---- | ------ |
| `tools/validate-content.mjs --all --strict` | 0 errors, 6 warnings (difficulty and wording correlation; not exploitable by a student) |
| `tools/check-question-consistency.mjs` | 0 blocking |
| `tools/sweep-bank-defects.mjs` | 0 defects across 32,373 questions in 153 files |
| `tools/detect-key-transpositions.mjs` | 0 candidates; 8 need a human because the figure evidence is incomplete |
| `tools/check-numeric-key-contradictions.mjs` | 11 candidates, all previously reviewed false positives |
| `tools/audit-question-bank.mjs` | 2,019 warnings, 0 blocking (1,039 `pick_mismatch_presentational`, 951 `explanation_points_elsewhere`, 19 `truncated_option`, 7 `all_none_of_above`, 3 `answer_slot_skew`) |
| `tools/check-multi-render.mjs` | exits 0 |
| `tools/check-booklet.mjs` | passes: 1 booklet, 16 questions, 2 multi-answer, 8 documents |
| `tools/smoke.mjs` | 120 passed, 0 failed |
| `tools/security.mjs` | 15 passed, 0 failed |
| `tools/first-run.mjs` | 7 of 7 pass, run against a throwaway empty database on port 3100 |
| `tools/check-rebuild.mjs` | passes: nine content tables match field for field; 176 exams either side |

`tools/first-run.mjs` refuses to run against the live database, by design, so it
was run against a throwaway empty database. That database was deleted afterwards.

`node seed/build-seed.js` leaves the catalogue unchanged: 176 exams, 154 courses,
777 modules, 2,402 lessons, 10,259 tasks, 29 labs, 32,513 questions, 13,250
flashcards, 18 case studies, 704 domains, 5 habits and 44 users.

The bank tools above scan the seed course files (32,373 questions in 153 files); the
live table holds 32,513. The 140-row difference is the hidden multi-track suite,
which is built from `seed/raw/STUDY_PLAN.json` and `SECTION_ENRICHMENTS.json`
rather than from a course file, so a rebuild reproduces it even though it is not
part of the per-file count. The scenario booklet contributes none: its 16
questions live in `case_studies.questions` and none of them appear in the
`questions` table. There is no orphaned or duplicated content.

### Reproducibility, 2026-10-27

A rebuild used to report success while producing a different library: 10 case
studies instead of 18, 16 domains instead of 704, 16 flashcards instead of
13,250, 1,575 researched lesson videos dropped and 24,836 per-question source
citations overwritten. Counting rows in the rebuilt file hid every one of those.
Two commands now make the claim testable:

```
node seed/rebuild.mjs --db=<path>     # the rebuild: seed -> case studies -> domains -> flashcards
node tools/check-rebuild.mjs          # rebuild a throwaway file and compare it with the live one
```

`seed/rebuild.mjs` refuses to rebuild a database that holds user accounts unless
`--yes` is passed, because a force rebuild empties every progress table.
`check-rebuild.mjs` compares nine content tables field by field, so a changed
option list or a lost explanation fails even when the row count still matches. It
now passes: the two remaining differences are listed below and neither is visible
to a learner.

What had to be fixed for the rebuild to be honest:

* **Seven courses existed only in the database.** The AWS-ANS bank (12 questions)
  and the AZ-500/CCIE notice pages were exported to `seed/courses/`, and the
  importer learned to honour `published: 0`, so a deliberately hidden course is
  not put back on the shelf.
* **Per-question citations were discarded on import.** The importer now keeps the
  item's own `source`; the 2,312 live rows that had been flattened to `authored`
  were backfilled from the seed, and the 192 `ai-gemini` labels became `authored`.
* **Researched videos were never imported.** Course files store them as a `video`
  object, and the importer only read `video_url`, so a rebuild lost 1,575 videos.
  It now reads both, and the 69 researched videos that were in the seed but had
  never reached the live page were backfilled.
* **Four live case-study edits were absent from the raw file.** They were
  backported, and `tools/sync-case-studies.mjs` keeps the file in step.
* **Presentation order was not in the seed.** Catalogue `position` is now written
  into each course file, the hidden suite is recorded in
  `seed/raw/SITE_SETTINGS.json`, and the six signpost lessons keep position 0.
* **The exam registry had drifted.** The invariant is that an exam is registered
  only when `seed/raw/EXAM_CONTRACTS.json` holds its published blueprint. Two
  catalogue entries are aliases (`AI-900` -> `MS-AI-901`, `CCNA-200-301` -> `CCNA`)
  and are marked `registered: false` rather than deleted, so the older id is still
  explained. Fourteen more have published courses but no contract: AZ-140, AZ-400,
  AZ-700, AZ-800, AZ-801, CT-DATA-PLUS, DCA, DP-420, DP-600, DP-700, GH-300,
  GH-FOUNDATIONS, NCA-GENL and PL-400. Registering them was tried and reverted:
  `tools/audit-library-prose.mjs` failed with 13 `no-contract` errors, which is the
  gate doing its job. They are now marked `registered: false` with that reason, the
  live rows were removed and their courses returned to `exam_id` NULL. The
  unreferenced duplicate `MS-AZ-900` was dropped. Live and a rebuild both hold
  **176 exams**.
  The cost is 15 courses with no exam row: the 14 above plus the legacy `ai-900`
  course, which is a duplicate of `ms-azure-ai-fundamentals`. Those course pages
  still teach, but they show no exam page, no blueprint-derived domains and no
  timed mock. The fix is to author a contract from the vendor's published
  blueprint, then run `node tools/register-missing-exams.mjs --apply`. That is a
  content job, not a mechanical one, so it is recorded rather than rushed.
* **The domain builder wrote source keys to the seed but not to the database.**
  A module whose live lessons had no key was skipped. It now writes the derived
  key (`d<module>s<lesson>`) to the live lesson too, and the 51 missing keys are
  filled. Their courses are currently unregistered, so no live domain depends on
  them yet; the point is that the key exists when a contract is authored.

Two differences remain, both recorded in `tools/check-rebuild.mjs` with their
reason and a ceiling that fails the check if they grow:

| Field | Rows | Why it is allowed |
| ----- | ---- | ----------------- |
| lesson `source_key` | 28 | the hidden multi-track suite keeps its import-time keys; no domain section references either set |
| question `position` | 7,286 | the live bank was renumbered when items were quarantined; content is identical and order drift is reported separately |

A number in the check is a ceiling, not a blanket exemption: more drift than the
number fails. When one of these is fixed properly, its entry should be deleted
rather than left in the list.

### Four more exams registered, 2026-10-28

The registry invariant is that an exam is registered only when
`seed/raw/EXAM_CONTRACTS.json` holds its published blueprint. Four exams had a
published course and a catalogue row but no contract, so their pages carried no
"how the real exam is taken" block and no blueprint of record:

| Exam | What the research found and changed |
| ---- | ----------------------------------- |
| **CT-DATA-PLUS** (DA0-002) | CompTIA's Exam details block gives 90 questions / 90 minutes / 675 on a 100–900 scale; the FAQ on the same page says 720, and the conflict is recorded rather than resolved silently. DA0-001 (V1) retired 2026-04-14 and must never be built. |
| **AZ-800** | **Retired 2026-09-30** (exam page banner; the study guide gives the time, 5:00 PM CST). Successor AZ-802. The catalogue called it current and used a credential name Microsoft never published; it now carries Microsoft's own exam name and the five published skill areas (measured as of January 21, 2026). |
| **AZ-801** | **Retired 2026-09-30**, successor AZ-802. Microsoft's two pages disagree on two weights (study guide 15–20% / 15–20% vs exam page 10–15% / 20–25%); the study guide is the blueprint of record and the conflict is in the contract notes. |
| **DP-700** | The study guide is headed "Skills measured as of October 19, 2026" and publishes **three** domains at 30–35% each; the site's four-domain list was the launch-era outline. The exam page publishes the 100-minute duration, which the catalogue now carries. |

Microsoft publishes no item count, no per-exam item-type list and (for AZ-800/
AZ-801) no per-exam duration, so those fields are null: a blank is correct and an
invented number is not. The retired pair are registered as `status: "retired"`
with `retiresOn` and `successor`, so their pages show the retirement banner and
link AZ-802, and their courses were re-pointed to them deliberately — a learner
arriving on the old code gets told the code is dead rather than finding a
missing page. The catalogue's `registered: false` count went from 16 to 12; the
remaining entries are two aliases and ten exams whose contracts are still
unreviewed proposals.

The full research for each exam is archived at
`docs/research/exam-contracts-2026-10-28/`; the public `notes` on the contract
are a condensed version of it. Registry went 176 → 180 exams; the four courses
were re-pointed and `tools/build-exam-domains.mjs` rebuilt 722 domains across
135 exams. Gates after the change: `check-rebuild` PASS (180 = 180 identical),
`check-blueprint` 141 banks (6 drifts, all pre-existing notice-page courses),
`audit-library-prose` 0 errors, `validate-content --all --strict` 0 errors,
`check-question-consistency` 0 blocking, `check-multi-render` exit 0,
`check-booklet` pass, `sweep-bank-defects` 0, `smoke` 120/120.

### The honest line on every practice surface, 2026-10-28

The expansion plan promises one sentence, verbatim, wherever a learner answers
practice questions. It existed on the public exam page only — and there in the
wrong wording ("the certification body" instead of "the relevant examining
body"). It is now a single helper, `honestLine()` in `src/components.js`, so the
wording cannot drift, and it renders on: the public access note, the practice
index (signed in and signed out), the practice runner and review, the lesson quiz
runner and review, the mock runner and verdict, the onboarding diagnostic, the
booklet and case-study runners and reviews, the drill runner and its result, the
scenario-booklet index, and the readiness and simulator index pages. Proved by
signed-in HTTP probes of all 17 surfaces, not by reading the code.

### Product defects the audit exposed, 2026-10-28

* **`src/publicExam.js` labels a house estimate "Vendor study estimate."**
  `workloadHours` is a house estimate on every catalogue row (Microsoft, like
  every other body, publishes no study-hour figure), so the row attributes a
  number to the vendor that no vendor published. **Fixed 2026-10-28**: the row
  is now "Suggested study time" and a note under the key-facts table says in
  words that it is CertForge's own estimate and not one the examining body
  publishes. Swept across all 152 published course pages: no page carries the
  note without the figure, and no page still carries the old label.
* **A force rebuild loses the contract logistics.** `seed/rebuild.mjs` rebuilds
  `exams` from the catalogue and does not re-apply the contract's
  `passing_scale`, `item_types` or `exam_url`; `check-rebuild` compares exam id
  sets only, so the loss is invisible to the gate. **Fixed 2026-10-28.** Three
  parts:
  - `seed/build-seed.js` now inserts `passing_scale`, which the catalogue has
    carried on 84 entries and the insert was dropping.
  - `tools/apply-exam-logistics.mjs` is a new step inside `rebuild.mjs` that
    re-applies `item_types`, `exam_url` and `scenario_share` (and fills any
    gap in `item_count` / `duration_minutes`) from `EXAM_CONTRACTS.json`. Those
    three facts exist in no other file, so a rebuild was setting 168 of them
    to NULL while every gate passed. It fills gaps and never overwrites: where
    the live row and the blueprint disagree it reports a fact-mismatch and
    changes nothing.
  - `tools/check-rebuild.mjs` now compares the six logistics fields as well as
    the id set, so this class of loss fails the gate instead of hiding behind
    an identical row count. Verified: a full rebuild now reports **0 facts
    lost, 0 differing**.
* **`exams.scenario_share` was written in two different units.** The column is
  `REAL` and nothing reads it, so no page was ever wrong — but it held 43 rows
  as a percentage (40, 45, 55 …, the unit `TAKING_RESEARCH_BRIEF.md`
  specifies), 9 as a fraction (0.69 … 0.98) and 3 as zero. A `1` is
  uninterpretable — one per cent or all of it — and a `0` asserts that an
  examining body publishes a zero scenario share, which is a claim no body
  made. `tools/repair-scenario-share.mjs` normalised all 52 rows to the
  blueprint's units in one explicit pass: 32 corrected, and where the contract
  publishes nothing the column is NULL rather than zero. It is a separate tool
  on purpose — `apply-exam-logistics.mjs` fills gaps and never overwrites,
  which is right for facts a vendor publishes, but a unit error is not a fact
  anyone corrected and should not be repaired silently on every rebuild.
* **Microsoft's own AZ-801 pages contradict each other** on two domain weights,
  and the AZ-800/AZ-801 exam pages contradict themselves on retirement
  ("Retirement date: none" beside a retired banner). The site follows the
  banner and the study guide and says so in the contract notes; nothing on the
  site can make those pages agree.

### Payments: the five money defects, 2026-10-28

`docs/PAYMENTS_AND_PARTNER_ROUTES.md` §3 listed five defects that could lose
money or grant access twice. All five are fixed. The specification is the
runbook; what landed is recorded there under a status block, because two
pieces differ from it deliberately.

* **A referral credit was destroyed by opening a checkout.**
  `consumeReferralCredit()` ran while the order was being *created*, so an
  order that was never paid took money the learner had already earned and
  gave nothing back. Credits are now **reserved** by the order that asks for
  them (`referral_credits.reserved_order_id`), spent only inside the
  settlement transaction, and released by `setOrderStatus()` the moment the
  order stops being payable. The learner can see a held credit on the
  referral page rather than finding it missing.
* **`orders.external_id` held two unrelated facts.** It carried the referral
  code *and* was the slot for a provider payment id, so connecting a provider
  would have overwritten the attribution. Attribution now lives in
  `orders.referral_code`, backfilled from the `ref:` history; `provider`,
  `provider_payment_id`, `provider_session_id` and `provider_event_id` are
  columns of their own; `external_id` is kept as history and is no longer
  written with codes.
* **The admin Grant button granted twice.** `settleOrder()` returned early on
  an already-paid order, and the route granted an entitlement
  unconditionally after it, so a double-click minted a second entitlement for
  the same order. `fulfillOrder(orderId, event)` now does the mark-paid, the
  credit spend, the discount record, the entitlement and the referral rewards
  in **one** `BEGIN IMMEDIATE` transaction, and both the admin button and the
  webhook call it. `grantEntitlement()` additionally refuses a second
  entitlement for the same (order, user). Verified over HTTP: three clicks,
  one entitlement; the fourth is told the order was already paid.
* **A webhook could not have reached a handler at all.** `server.js` parsed
  every POST and enforced CSRF on all of them, but a provider signs the raw
  bytes and carries no session token. `readRawBody()` was added and exactly
  `/webhooks/stripe` and `/webhooks/razorpay` are exempt — matched exactly, so
  a trailing slash, a sub-path or a different case still requires a token.
  `src/routes/webhooks.js` verifies the HMAC over those bytes *before* it
  parses or reads an order, rejects a replay outside a five-minute window,
  acknowledges (200) an event it will not act on rather than making the
  provider retry it for days, and settles through `fulfillOrder()`.
* **The one-time referral rate was spent by an abandoned order.**
  `recordDiscountApplication()` fired at order creation, so creating and
  closing a checkout used up the learner's first-purchase rate. The order now
  stores what was quoted (`discount_minor`, `discount_percent`) and the rate
  is recorded inside the settlement transaction, against money actually
  taken.

Two of these were found by writing the test rather than by reading the code,
and one was found by a probe after the tests were green: the order route
referenced `reserveCreditIds` where the variable was `reservedCreditIds`.
Because the route wrapped `createOrder()` in a bare `catch` that redirected
to `/pricing`, every order silently failed and nothing looked wrong. The
catch is now narrow enough that only the reservation failure it was written
for is handled; any other error surfaces as a 500. A broad catch around
money code hides bugs instead of fixing them.

Gates after the change: `test-referral.mjs` 25/25 (assertions 7–10 cover
reservation, the first-purchase rate, triple settlement and the attribution
columns), `smoke.mjs` 120/120, `check-multi-render`, `check-question-consistency`
and `sweep-bank-defects` all clean, and the 17-surface honest-line probe
still passes.

### Blocked, not done

* No domain has been purchased and no mail provider account exists.
* `LMS_PUBLIC_URL` is unset, so canonical URLs point at `127.0.0.1` and nothing is
  indexable.
* No payment provider is connected; orders are granted by an administrator.

## Residual risk, stated plainly

* **No gate proves a fact is true.** An item that is internally consistent and
  confidently wrong passes every check here. The ~951 `explanation_points_elsewhere`
  warnings are where such an item would most likely hide.
* **5,529 keys were restored from the reference commit, not re-derived** from
  subject-matter reasoning. That is the strongest available evidence for those
  items, but it is inheritance, not verification.
* **2,576 items are withheld**, so some exams are shorter than the blueprint.
* **No seed question lacks a database row.** The 140 rows that are live but not in
  a seed file belong to the hidden multi-track suite, which a rebuild builds from
  `seed/raw/STUDY_PLAN.json`; they are not missing content.
* **99 lessons fail the teaching gate** (`docs/audit/teaching.log`: 2,365 checked,
  2,266 pass). Those are prose gaps, not answer errors.
* **8 transposition candidates need a figure** the bank does not carry, so they
  were left alone rather than guessed at.
* **Free-model review was tried and abandoned.** The workers wrote nothing that
  could be trusted, and their output is not part of any repair here.
* **No full expert factual review has been done** of the 32,513 questions or the
  2,402 lessons, and none is claimed. The prose gate checks form, not truth.
* **3,681 prose clarity notes are queued** (2,052 long sentences, 856 lesson
  bodies missing a house-shape section, 544 undefined acronyms, 166 wordy
  phrases, 63 thin overviews). They are not errors and none has been fixed
  beyond the repairs listed under *Prose-quality work, 2026-10-27*.
* **2,019 non-blocking bank warnings remain**, as broken down above, and 11
  numeric key candidates are retained as reviewed false positives.
* **Two fields do not reproduce exactly**, both recorded with a ceiling in
  `tools/check-rebuild.mjs`: 28 source keys in the hidden multi-track suite, and
  the order of 7,286 questions whose content is identical (see
  *Reproducibility, 2026-10-27*). Everything else in nine content tables matches
  field for field.

## Re-running the audit

```
node tools/validate-content.mjs --all --strict
node tools/check-question-consistency.mjs
node tools/audit-question-bank.mjs --json=docs/audit/question-audit.json
node tools/sweep-bank-defects.mjs
node tools/detect-key-transpositions.mjs --json=docs/audit/key-transpositions.json
node tools/check-numeric-key-contradictions.mjs --json=docs/audit/numeric-key-contradictions.json
node tools/check-multi-render.mjs
node tools/check-booklet.mjs
node tools/check-rebuild.mjs
node tools/audit-library-prose.mjs
node tools/smoke.mjs http://127.0.0.1:3000
node tools/security.mjs http://127.0.0.1:3000
```

`tools/security.mjs` now flips the registration mode to `approval` for its
approval checks and restores it afterwards (including the "no stored row" case),
because a gate that is only tested when it happens to be switched on is not
tested. `tools/first-run.mjs` now checks the product's actual contract — the
first-run admin shortcut is opt-in (`LMS_FIRST_USER_IS_ADMIN`) — by checking the
page's promise first and then the database against that promise, so drift between
them fails the run.
