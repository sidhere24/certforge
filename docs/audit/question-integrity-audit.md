# The accuracy audit of the whole bank, October 2026

The brief was "audit every question for truthfulness and accuracy and fix
everything". This note records what that actually covered, what was repaired,
what was withheld, and what no automated check can promise. It is deliberately
blunt about the last part.

The bank at the end of the run: **32,373 questions in 146 seed files**, of which
**29,993** are live database rows. The difference is explained under *Residual
risk*.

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
32,373 seed and 29,993 live questions, including the rule that a reason labelled
`Correct:` must sit on the keyed option.

## Product defects the audit exposed

Three were not content bugs at all:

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

## Residual risk, stated plainly

* **No gate proves a fact is true.** An item that is internally consistent and
  confidently wrong passes every check here. The ~951 `explanation_points_elsewhere`
  warnings are where such an item would most likely hide.
* **5,529 keys were restored from the reference commit, not re-derived** from
  subject-matter reasoning. That is the strongest available evidence for those
  items, but it is inheritance, not verification.
* **2,576 items are withheld**, so some exams are shorter than the blueprint.
* **2,532 seed questions have no database row**. They are published only after a
  later seed run; until then they are not what a learner sees.
* **99 lessons fail the teaching gate** (`docs/audit/teaching.log`: 2,365 checked,
  2,266 pass). Those are prose gaps, not answer errors.
* **8 transposition candidates need a figure** the bank does not carry, so they
  were left alone rather than guessed at.
* **Free-model review was tried and abandoned.** The workers wrote nothing that
  could be trusted, and their output is not part of any repair here.

## Re-running the audit

```
node tools/validate-content.mjs --all --strict
node tools/check-question-consistency.mjs
node tools/audit-question-bank.mjs --json=docs/audit/question-audit.json
node tools/sweep-bank-defects.mjs
node tools/detect-key-transpositions.mjs --json=docs/audit/key-transpositions.json
node tools/check-numeric-key-contradictions.mjs --json=docs/audit/numeric-key-contradictions.json
node tools/check-multi-render.mjs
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
