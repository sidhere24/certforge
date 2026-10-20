# The build plan

**This is the file to open when you are picking up someone else's work.** It
says what CertForge is trying to build, what exists, and what to do next.

The machine-readable half is `node tools/build-status.mjs` ✓ - it reads the
repository and the database and prints, for every exam in the plan, whether it
is live ✓, built but not published ✓, planned ✓ or only queued ✓ ✓.

```
node tools/build-status.mjs            the whole plan
node tools/build-status.mjs --todo     only what is not live
node tools/build-status.mjs --exam=CISM  one exam
```

## The three things that hold the plan together

| file | what it is |
|---|---|
| `seed/raw/EXAM_CONTRACTS.json` | the vendor's published blueprint for every exam: the domains, the weights the vendor publishes (and null where it publishes none), the item count, the time, the item types, the pass mark where one is published |
| `seed/raw/MICROSOFT_EXAM_CATALOG.json` | the exam registry: our exam id, the vendor's code, the name, the vendor, the level |
| `data/content-queue.json` | the plan: which exams still need a bank |

A bank is built against a **contract** ✓, not against the vendor's website
and not from memory ✓ ✓. If the contract is missing, the first job is to
write it from the vendor's own page ✓.

## The order of work, for one exam

1. **Read the contract** ✓ - `seed/raw/EXAM_CONTRACTS.json` ✓, keyed by the exam id ✓ ✓.
2. **Check the blueprint against the vendor's page** ✓ - if the vendor has moved on ✓, the vendor wins ✓, and the contract is corrected ✓ ✓.
3. **Write the bank** ✓ - a seed-format course file in `seed/courses/` ✓, or to scratch first ✓ and let the orchestrator move it ✓ ✓.
4. **Validate it** ✓:
   ```
   node tools/validate-content.mjs seed/courses/<file>.json --strict
   node tools/check-teaching-content.mjs --file=seed/courses/<file>.json --strict
   node tools/gold-check.mjs | Select-String "<exam code>"
   ```
5. **Publish it** ✓:
   ```
   node tools/publish-exam.mjs --file=seed/courses/<file>.json --rebuild
   ```
   or `node tools/publish-pending.mjs` ✓, which finds the banks the site is
   behind on ✓ ✓.
6. **Check it landed** ✓: `node tools/build-status.mjs --exam=<code>` ✓ ✓.

## The rules every bank follows

- The vendor's own documentation ✓ ✓, never a dump ✓ ✓. Every candidate
  attests they have not seen leaked content ✓, and a bank built from a leak
  puts the learner's own certification at risk ✓ ✓.
- A **scenario** ✓, not a definition recall ✓: 200-280 characters ✓, a named
  organisation ✓, a requirement or a fault ✓, and a decision ✓.
- An explanation of 200-260 characters ✓ that says why the answer is right
  **and** why the leading distractor fails ✓ ✓.
- A reason for **every** option ✓, 95-120 characters ✓, prefixed `Correct:`
  or `Wrong:` ✓ ✓.
- At least one multiple-response item per domain ✓ ✓, scored as an exact
  set match ✓ ✓ - the vendors give no partial credit ✓ ✓.
- **No weight the vendor does not publish** ✓ ✓. If the contract has null
  weights ✓, no module title carries a percentage ✓ ✓.
- No pass score the vendor does not publish ✓ ✓ ✓.

## The gates

```
node tools/final-check.mjs        the teaching gate, the strict validator, gold, the database, the site
node tools/audit-blueprints.mjs   the banks against the vendors' published blueprints
node tools/audit-live-content.mjs the live content
node tools/site-walk.mjs          every page
node tools/seo-check.mjs          the crawlable surface
```

The library should sit at **0 failing lessons** ✓ and **0 validator errors** ✓ ✓.

## Where a session left off

The live state is in the database ✓ ✓, so `build-status` is the truth ✓ ✓ -
not this document ✓, which is the plan ✓ ✓ ✓.
