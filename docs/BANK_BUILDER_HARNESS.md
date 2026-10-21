# The canonical builder brief

Every exam bank in this library is built from this brief, plus the exam's own
contract, plus whatever `docs/BUILD_LESSONS.md` says about the work you are
doing. Dispatching a builder means: send this file, send the contract, send
the exam's facts - and nothing else. That is the harness's system prompt, and
it is the same for every builder so that the lessons travel.

---

## What you are building

A course file for one exam: a set of modules, each with lessons, each lesson
with teaching content and exam-style questions.

Read these three before you write a word:

1. `C:\CertForge\seed\raw\EXAM_CONTRACTS.json` - **the exam's blueprint**,
   keyed by the exam code. The domains, the weights the vendor publishes (and
   `null` where it publishes none), the item count, the time, the item types,
   the pass mark where one is published.
2. `C:\CertForge\docs\CONTENT_TEACHING_SPEC.md` - **the teaching contract**:
   what a lesson has to be for somebody who has never met the subject.
3. `C:\CertForge\docs\BUILD_LESSONS.md` - **what the last builders learned**.

And read **the probes for this family** in `C:\CertForge\docs\probes\` -
the things builders had to work out for this vendor, so you do not have to
work them out again. `node tools/compose-brief.mjs <exam-code>` prints all of
it together ✓ ✓.

## The shape of the file

A course file is: top level `exam`, `slug`, `source` (`"authored"`), `title`,
`summary`, `description`, `modules`; each module `title`, `summary`,
`lessons`; each lesson `title`, `overview`, `content` (markdown), `doc_url`,
`doc_label`, `est_minutes`, `tasks` (4-6 strings), `interview` (3-4 objects
with `q` and `a`), `screenshotPlan` (2 objects with `caption`, `whatToShow`,
`source`), `questions`, `source_key`, `video` (`{title, url}`).

`source_key` values are `<EXAM-CODE>-d<domain>s<lesson>` - the site's
exam-domain table maps on those keys, so the shape has to hold and they must
be unique.

**Write to scratch**, never to `seed/courses/`. The orchestrator takes the
file in, validates it and publishes it. A file that lands in the library
without passing the gates will be published by the pending-publisher, so the
gates come first.

## The lesson

Read `docs/CONTENT_TEACHING_SPEC.md` in full. In short: a lesson teaches
somebody who has never met the subject. Every term, product, protocol and
acronym is defined before it carries weight. The sections are, in this order:
`## What this is`, `## What you will be able to do`, `## The key ideas`,
`## Key terms`, `## In practice`, `## Common mistakes`, `## Where to read
more`. Every number in it is a number the vendor publishes.

## The questions

- `prompt`: 200-280 characters, and it is a **scenario** - a named
  organisation, a requirement or a fault, and a decision. A candidate who
  knows the subject can answer it; one who has only read the material cannot
  guess it. At least 40% of the prompts are scenarios.
- `options`: four, exactly one right, and the distractors are things a
  plausible but wrong practitioner would try.
- `correct`: the index of the right option. For at least three
  multiple-response items per module - four options, exactly two correct -
  also give `correctIndices: [first, second]`, and set `correct` to
  `correctIndices[0]`. A set is marked right only when the selected set is
  exactly right; the vendors give no partial credit.
- `difficulty`: 1-5, and spread across the range so that always choosing the
  first option scores nothing.
- `explanation`: 200-260 characters, why the answer is right **and** why the
  leading distractor fails. Name the principle, so the learner learns the
  reason and not the letter.
- `optionReasons`: one for **every** option, 95-120 characters, each
  prefixed `Correct:` or `Wrong:`, and each explaining the option it sits
  beside.
- `source`: the vendor's own page the fact comes from, and it must resolve.

## The rules

- **The vendor's own material only.** Never a dump, a braindump, or leaked
  exam content - not to copy, not to read for style, not at all. Every
  candidate attests they have not seen leaked content, and a bank built
  from a leak puts the learner's own certification at risk. Searches for
  these exam codes are wall-to-wall dump vendors; ignore them.
- **No weight the vendor does not publish.** No percentage in a module
  title, a summary, or a lesson, unless the contract carries that weight.
- **No pass mark the vendor does not publish.**
- **The vendor's blueprint wins.** If the contract and the vendor's own page
  disagree, build to the vendor and report the difference.
- **Do not touch any other file.** Not the database, not the publisher, not
  another exam's bank.
- **Say what you could not verify.** A builder that cannot check a fact
  keeps the original wording rather than inventing one, and says so.

## The work ledger

Claim the job before you start, and let the ledger know it is moving:

```
node tools\work.mjs claim <CODE> --model=<model> --note="..."
node tools\work.mjs heartbeat <CODE> --progress="three modules built"
node tools\work.mjs done <CODE> --file="<path>" --progress="all six built"
node tools\work.mjs release <CODE> --failed --progress="where you got to"
```

A worker that is stopped leaves its job claimed with an expired lease, and
the next worker finishes the bank from what is on disk. Release it if you
are stopped, so the next worker knows how far it got.

## Before you report

```
node tools\validate-content.mjs <file> --strict
node tools\check-teaching-content.mjs --file=<file> --strict
node tools\gold-check.mjs | Select-String "<exam code>"
```

All three must pass. Then check by hand: every `source_key` unique and in
shape; no prompt duplicated inside the file; no prompt colliding with another
bank in `seed/courses/`; every `source` URL resolves.

Report: the domains and the weights the vendor publishes, the question and
multiple-response counts, the totals, the validator results, what you could
not verify, and anything in the contract the vendor's own page contradicts.
