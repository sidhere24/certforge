# Scenario booklets

A scenario booklet is the long-form exam format: the candidate reads a project
pack (business case, organisation, plan, registers, progress report, lessons),
then answers a set of questions that can only be resolved from those documents.
It is different from a case study, which is short enough to hold in one screen
and usually has one decision per item.

## What exists

| Exam | Booklet | Documents | Questions | Pass mark |
|---|---|---|---|---|
| PRINCE2 Project Management Practitioner (Version 7), `PE-PRINCE2-PRAC` | Tern: Northbay Ferries ticket replacement | 8 | 16 | 60% |

The pass mark is the published PRINCE2 Practitioner pass score (60%), not a
CertForge invention. The booklet is 16 questions, not a full 56-question mock;
it is a rehearsal of the format, not a replacement for the official sample
papers.

## What the blueprint says, and what it does not

The PeopleCert exam page for PRINCE2 Practitioner (Version 7) publishes:

- 56 questions and sub-questions, worth 70 marks
- 150 minutes
- open book
- minimum pass score 60%

The earlier contract note said "All 70 questions". That was wrong: 70 is the
mark total, not the question count. The note has been corrected in
`seed/raw/EXAM_CONTRACTS.json`, and the booklet does not claim a live question
count. The official sample papers present a project scenario followed by a set
of questions, which is why the format is rehearsed here.

No other exam in the blueprint of record describes one shared booklet.
`PE-PRINCE2-FDN` uses short per-item scenarios (about 40% of items), and the
AWS, Azure, Microsoft and other banks use per-item scenario stems. Those are
case-study or scenario-stem formats, not booklets, so no booklet was invented
for them.

## What it is not

- Not an official PeopleCert product.
- Not a past paper, a live paper, or a prediction of the live paper.
- Not a copy of the PeopleCert scenario booklet, if one is supplied on the day.
- Not a source of framework trivia that the pack or the stable PRINCE2 structure
  does not support.

Every question is answerable from the eight documents plus the stable PRINCE2
structure: seven principles, seven practices, seven processes, the management
products, the tolerance types, the risk responses (avoid, reduce, transfer,
accept) and the issue types (request for change, off-specification,
problem/concern). Where the pack gives a number (a tolerance, a forecast, a
budget), the item turns on that number.

## How it is built

Data lives in `seed/raw/SCENARIO_BOOKLETS.json` and is loaded into
`case_studies` with:

- `kind = 'booklet'` (existing rows default to `'case'`)
- `intro` — the honesty notice shown above the pack
- `pass_pct` — 60 for this booklet
- `default_minutes` — 45 for this booklet

The simulator is shared with case studies: `/exam/booklet` lists the packs and
`/exam/booklet/:id` renders one. The first booklet for an exam is free; further
booklets are part of that exam's Sprint Pack. Case studies keep their own 20%
free share and are metered separately, so one product cannot consume the
other's free allowance.

Multi-answer items are rendered as checkboxes (`q<number>[]`), graded by
`isAnswerRight()` with no partial credit, and reviewed through the same
`reviewOptions()` renderer as the question bank. A "select two" item is wrong
unless the selected set matches the key exactly.

## Authoring rules

1. **The pack is the source.** Every keyed option must be supported by a named
   document and, where possible, a named number, owner or date. If the pack
   does not contain the fact, the item is rewritten or dropped.
2. **Stable framework facts only.** The item may also rely on the published
   PRINCE2 structure (the principles, practices, processes, product purposes
   and response types). It may not rely on an unpublished statistic or a
   vendor's internal practice.
3. **Textbook-correct is not enough.** At least one distractor should be a
   statement that is true in general but wrong for this project, because that
   is the trap the live exam uses.
4. **Exercise the formats.** Each booklet needs at least one "select two"
   item. This one also has an assertion/reason item and a matching-style row.
5. **Spread the key.** Single-answer keys are rotated across the four option
   slots without changing the text; explanations refer to content, not to
   letters.
6. **Say what it is.** The intro and the hub both state that the pack is an
   original mock, not official material.

## Publishing and checks

```powershell
node tools/sync-booklets.mjs            # dry run: show what would change
node tools/sync-booklets.mjs --apply    # publish the edited booklet
node tools/check-booklet.mjs            # seed + database + scorer gate
```

`sync-booklets.mjs` matches by exam and position, tries an exact title first,
and refuses to write if the seed is structurally broken. `check-booklet.mjs`
re-checks the database against the seed and proves that the shared scorer
accepts the key and rejects a distractor, including the multi-answer path.
`tools/smoke.mjs` covers the rendered page and a perfect submitted paper.

## Current gaps

- One booklet, one exam. PRINCE2 Practitioner is the only exam in the blueprint
  of record with a shared scenario; more should be added only when the
  examining body publishes that format.
- The booklet is 16 items, not 56. A second and third pack would give a learner
  more than one project to reason about without pretending to be a full mock.
- The pack is text-only. A future version could add a product breakdown
  structure or a product flow diagram as a document, but only if the questions
  can be answered from it without hidden assumptions.
