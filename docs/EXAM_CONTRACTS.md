# The exam contract

*What each real exam is, so our practice can be the same shape.*

## Why this exists

A mock that does not look like the exam is not a rehearsal of the exam. The
real thing has a known shape: how many questions, how long, what kinds of
item, how deep, and what the distractors look like. Every one of those facts
is **published by the vendor** for exactly this purpose, and the exam's own
sample questions and practice assessments show the item-writing style in the
vendor's own words.

This file records that shape per exam. It is the brief every question-writing
agent works to, and it is what the mock uses to size itself.

## The rules for filling it in

1. **Only the vendor's own published material.** The exam page, the study
   guide, the exam guide PDF, the certification page, the vendor's practice
   assessment, the vendor's sample questions.
2. **Never a dump, a braindump, or leaked exam content.** Not to copy, not
   to read for style, not at all. The reason is not squeamishness: every
   vendor requires candidates to attest that they have not seen leaked
   content, and all of them reserve the right to **revoke a certification**
   for someone who did. A bank derived from a leak puts that risk on the
   learner who trusts us, and it would end the referral and self-hosted
   licence business at the same time - the testing centres and academies that
   would send us learners are the ones exposed.
3. **A fact that is not published stays null.** Do not estimate an item count
   or a duration. A wrong number in a contract is worse than no number: the
   mock is sized from it.
4. **Record where each fact came from**, so it can be re-checked later.

## The shape of a contract

```json
{
  "AZ-104": {
    "vendor": "Microsoft",
    "examUrl": "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-104",
    "logistics": {
      "items": 50,
      "minutes": 100,
      "passMark": 700,
      "scale": 1000,
      "itemTypes": ["multiple choice", "case study", "multiple response"]
    },
    "domains": [
      { "name": "Manage Azure identities and governance", "weight": "20-25%" }
    ],
    "style": {
      "scenarioShare": 0.6,
      "promptChars": [200, 280],
      "explanationChars": [200, 260],
      "reasonChars": [95, 120],
      "notes": "How the vendor's own sample questions are written."
    },
    "sources": {
      "studyGuide": "https://learn.microsoft.com/...",
      "sampleQuestions": "https://learn.microsoft.com/...",
      "practiceAssessment": "https://learn.microsoft.com/..."
    },
    "checkedAt": "2026-10-20",
    "notes": "Anything a question writer should know about this exam."
  }
}
```

## The fields, and what they are for

| Field | What it is | What it is used for |
|---|---|---|
| `logistics.items` | how many questions the real exam has | the size of the mock |
| `logistics.minutes` | the time limit | the clock on the mock, and the pace |
| `logistics.passMark` / `scale` | the vendor's pass mark, and the scale it is on | the verdict, and the "gap" column |
| `logistics.itemTypes` | single choice, multiple response, ordering, matching, case study | which kinds of item the bank needs |
| `domains` + `weight` | the domains and their shares | the blueprint the mock is drawn to |
| `style.scenarioShare` | how much of the real exam is scenario-based | how much of our bank should be vignettes |
| `style.promptChars` etc. | the length bands the vendor's own items sit in | the writing brief |
| `style.notes` | what the vendor's sample questions look like | the voice of the bank |
| `sources` | where each fact came from | re-checking, and proving the bank is original |

## Where it lives

`seed/raw/EXAM_CONTRACTS.json` - one object per exam id, keyed the same way as
`data/exam-status.json` and the `exams` table.

`tools/audit-exam-contracts.mjs` reports what is missing, what a bank does
not yet match, and what the mock would be sized.

`tools/build-exam-contracts.mjs` turns the file into the mock's plan: the
item count, the clock, and the item mix.
