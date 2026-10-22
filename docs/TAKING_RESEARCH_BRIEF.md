# The brief: how each examination is actually taken

Every examination on this site has a contract — the blueprint of record, in
`seed/raw/EXAM_CONTRACTS.json`. A contract says what is examined: the
sections, the weights, the number of items, the time, the pass mark where the
body publishes one.

A contract does **not** say how the examination is actually taken, and that is
a real gap. A candidate who has practised 170 written questions has not been
told that the exam is a timed test-centre session with a fixed order and no
back button, or that it is an untimed online practice exam, or that a quarter
of it is a hands-on lab. The blueprint should say so.

## What to research, for each examination

Use the examining body's **own** website: the exam page, the exam-day or
candidate-policy page, the sample-item or item-type page, and the FAQ. Not a
training provider, not an aggregator, not a forum.

For each examination, report:

| field | what it is |
|---|---|
| `delivery` | where and how the candidate sits the exam: a test centre, a live online proctored session, an online proctored home session, a written paper, an untimed practice exam |
| `session` | how the session is put together: any orientation or tutorial time, the exam time itself, any review time at the end, and how the clock behaves during a break |
| `items` | what the candidate actually meets: the item types in their hands (multiple choice, multiple select, case study, performance based, simulation, constructed response, essay, fill in the blank, numeric), and anything about how the items are presented (one at a time, in sections, in a pool) |
| `navigation` | whether an answered question can be changed, whether the candidate can move back and forth, whether unanswered questions are flagged |
| `marking` | how the paper is scored: scaled or raw, negative marking or not, partial credit or not, whether some items count for more |
| `materials` | what the candidate may bring, what is provided, what is collected at the end |
| `proctor` | the proctoring or identity checks, where the body publishes them |
| `note` | one or two sentences on anything else the body publishes that changes how a candidate should prepare: a cut-off score, a language the exam is offered in, a calculator rule, an accommodation |

## The rules

1. **Only what the body publishes.** If the body does not publish something,
   the value is `null` and the note says so. A null is a question to answer; a
   number from memory is a lie the site would repeat.
2. **Quote, do not paraphrase, the numbers.** If the body says "approximately
   165 minutes", say 165. If the body says "up to 90 questions", say that.
3. **Give the source.** Every fact comes from a page on the body's own domain.
   Put those pages in `sources` with a name for each.
4. **If the page cannot be read, say so** in the note for that examination. Do
   not fill it in from elsewhere.

## The style note

The style note is how *our* questions should read for that examination, and it
is currently the same sentence for every exam in a family. Make it specific:
what the items in this exam look like, how the body words them, what a
candidate has to be able to do in the time, and the trap that catches people in
*this* exam. Two or three sentences. Do not repeat the vendor's domain list
back — the domains are already recorded.

```json
"style": {
  "scenarioShare": 35,
  "promptChars": [180, 260],
  "explanationChars": [200, 280],
  "reasonChars": [95, 120],
  "notes": "What the items in this exam look like, and the trap that catches people in it."
}
```

`scenarioShare` is the percentage of questions that should be set in a
workplace scenario rather than a bare question. `promptChars`, `explanationChars`
and `reasonChars` are the length bands for the question, the explanation and
each option's reason. Use `null` where the body gives nothing to work from and
say so in the notes.

## Where to write it

Write **one file** for your group:

```
C:\CertForge\seed\raw\staged\TAKING.<group>.json
```

with this shape:

```json
{
  "EXAM-CODE": {
    "taking": {
      "delivery": "...",
      "session": "...",
      "items": "...",
      "navigation": "...",
      "marking": "...",
      "materials": "...",
      "proctor": null,
      "note": "..."
    },
    "style": { "scenarioShare": 35, "promptChars": [180, 260], "explanationChars": [200, 280], "reasonChars": [95, 120], "notes": "..." },
    "sources": { "examDay": "https://...", "examPage": "https://..." },
    "checkedAt": "2026-10-22"
  }
}
```

The examination codes are the keys of `seed/raw/EXAM_CONTRACTS.json` — read
that file and take the codes from it. Do not edit `seed/raw/EXAM_CONTRACTS.json`
itself: another agent may be writing to it at the same time. Write only your
staged file.

## The ledger

```
node tools\work.mjs claim TAKING-<group> --model=default --note="the taking research for <group>"
node tools\work.mjs heartbeat TAKING-<group> --progress="..."
node tools\work.mjs done TAKING-<group> --file="C:\CertForge\seed\raw\staged\TAKING.<group>.json"
```

## Before you report

- Every examination in your list is in the file, or has a note saying why not.
- Every number in the file came from a page on the body's own domain.
- The staged file is valid JSON and parses.

Report: how many examinations you wrote, how many you could not read the
official page for, and the two or three findings that most change how a
candidate should prepare.
