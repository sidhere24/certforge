# What the last builders learned

This file is the harness's memory. It is not a log of what happened - it is
the set of things that are **true now**, each of them earned by a failure or
a discovery. A builder reads it before it starts, so the tenth builder does
not make the first builder's mistake.

Keep it short and true. A line that is no longer true is worse than a
missing line: it will be believed.

---

## Read the feedback before you build

A gate only catches what it can see. A learner who reads a question and knows
the answer is wrong is a source of truth the gates do not have, and the
reporting path is where that truth arrives:

```
node tools/feedback-report.mjs             the open reports
node tools/feedback-report.mjs --exam=CISM just one exam
node tools/feedback-report.mjs --all      everything, closed included
```

The most-reported things come first ✓ - a question reported four times is a
question that is wrong four times ✓ ✓.

When you fix one, publish the bank ✓ ✓ and then mark the report fixed from
the queue at `/admin/feedback` ✓ ✓. A report that is fixed but not closed
gets looked at again ✓ ✗ ✓.

## The blueprint always comes from the vendor

- The contract in `seed/raw/EXAM_CONTRACTS.json` is a **record of what the
  vendor publishes**, not what we remember. Several have been wrong:
  - CompTIA Linux+ **XK0-005 was retired on 13 January 2026**; XK0-006 is
    current, with five domains (23/20/18/17/22) and 90 questions.
  - **AWS Security Specialty is SCS-C03**; SCS-C02 was withdrawn on 1
    December 2025.
  - **The Professional Cloud DevOps Engineer is Google's**, and there was
    never a Duo-branded exam: Cisco retired the Duo Level Up programme in
    January 2025, so **no Duo bank exists** - a bank for a credential nobody
    can sit is worse than no bank.
  - **PMI's PMP outline changed in 2026**: People 33 / Process 41 /
    Business Environment 26, organised as Domains, Tasks and Enablers, 180
    questions in 240 minutes. The CAPM has **four** domains, not three.
  - **SHRM's blueprint is six domains** now - Organization, People,
    Leadership, Business, Interpersonal, Workplace - not the old seven.
  - **ACRP no longer publishes a "CCRP"**; the credential is ACRP Certified
    Professional, 125 questions in 180 minutes, a 600/800 scaled mark.
  - **LFCS publishes five areas with weights** and a 67% pass mark; the four
    "System Administration" areas in our contract were from a pre-2023 draft
    and appear nowhere on the Linux Foundation's site.
  - **Okta has two Administrator exams** and the Professional exam is six
    performance-based use cases, not a written item count.

- **When the vendor and the contract disagree, the vendor wins** and the
  contract is corrected. Say so in the report.

## The weights are the vendor's or they are absent

A percentage in a module title is a claim about the vendor's blueprint. If
the vendor does not publish a weight, the module carries **no percentage**
and the contract records `null`. The site's check fails any bank that shows
a weight nobody published.

The same for a pass mark: record it only where the body publishes one, and
with the scale it is on. A scaled score is not a percentage of the questions.

## The shapes that bite

- **A lesson's `notes` is one block of text**, not a list. A builder that
  writes an array there fails the publish with a SQLite binding error.
- **`correctIndices` must name two different options**, and `correct` must be
  `correctIndices[0]`.
- **The per-option reasons are position-aligned with the options.** A
  builder that writes them in a different order produces a question that
  explains the wrong option - and the validator only catches it when the
  `Correct:` prefix disagrees with the key. Check them by hand.
- **The answer key must be spread.** A key with 74% of the answers in slot
  one is a quiz a learner can pass by always choosing the first option.
- **Every term a lesson uses must be defined in that lesson**, under its
  own key terms heading. The check looks for a bold run with the term
  followed by a dash or a colon.
- **The publisher's rebuild path writes the course title, the summary and
  the description** - a bank that moves to a different exam takes its name
  with it.
- **The rebalancer moves the options, so it must move the correct set and
  the reasons with them.** It did not, for a while, and every
  multiple-response item in a rebalanced bank silently lost its second
  correct answer.

## Working here

- **The ledger is the recovery mechanism.** Claim the job before starting,
  heartbeat while it moves, release it if you are stopped. A worker that
  dies leaves the job claimed with an expired lease, and `work.mjs recover`
  lists it with the note it left.
- **The model can run out of quota mid-job.** That is a reason to change
  model, not to lose the work: the bank is on disk, and the next worker
  finishes it.
- **Write to scratch, not to `seed/courses/`.** The orchestrator takes the
  file in, validates it, and publishes it. A file that lands in
  `seed/courses/` without passing the gates will be published by the
  pending-publisher, so the gates come first.
- **Publish one file at a time.** A batch publish that fails halfway leaves
  the site serving two versions of a bank.
