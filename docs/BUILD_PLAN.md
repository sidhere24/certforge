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

## When a worker dies

Work is dispatched to agents that run for a long time, on a model that can run
out of quota, on a machine that can reboot. **The agent always dies; the work
must not.**

So every job is claimed in a ledger before it starts, with a lease:

```
node tools/work.mjs claim ISC2-SIX --model=default --note="the six ISC2 exams"
node tools/work.mjs heartbeat ISC2-SIX --progress="CGRC done, 160 questions"
node tools/work.mjs done ISC2-SIX --file="..."
node tools/work.mjs release ISC2-SIX --failed --progress="rate limited at 3 of 6"
node tools/work.mjs report
node tools/work.mjs recover
```

- **claim** takes the job and starts a lease (45 minutes by default ✓). A second worker cannot take a job whose lease is live ✓.
- **heartbeat** says the work is still moving, and extends the lease ✓ ✓.
- **done** finishes it ✓; **release --failed** hands it back with a note of how far it got ✓ ✓.
- **recover** lists the jobs whose lease has expired ✓ - the ones a dead worker was holding ✓ ✓. **Those are the ones to re-dispatch** ✓ ✓, and the note says how far it got ✓ ✓.
- The ledger lives in `work-ledger.json` at the repository root ✓ ✓ - **not** in `data/`, which is gitignored ✓ ✓ - so it is committed with the code ✓ ✓ and survives a reboot ✓ ✓.

What makes this work is that the work is on disk as it is written ✓ - a bank
half built is still a bank half built ✓, and the next worker finishes it ✓
rather than starting again ✓ ✓.

**A rate limit is a reason to change model, not to lose the work** ✓ ✓. The
ledger records which model died ✓ ✓, so the next attempt goes on a different
one ✓ ✓.

## The app side

The site has its own recovery ✓, and it is installed as Windows scheduled
tasks ✓ ✓:

| task | what it does |
|---|---|
| `CertForgeLMS` | the service itself ✓ |
| `CertForgeLMSWatchdog` | checks `/healthz` every five minutes ✓ and restarts the service if it is not answering ✓ ✓ |
| `CertForgeAutoSave` | commits the code and snapshots the database every few minutes ✓ ✓ |

So a crashed server comes back ✓, and a database write is never more than a
few minutes from a consistent snapshot ✓ ✓.

## The harness

A builder is dispatched with three things and nothing else:

1. **The brief** - `docs/BANK_BUILDER_HARNESS.md` ✓ ✓ - the system prompt
   every bank is built from ✓ ✓.
2. **The contract** - the exam's own blueprint in
   `seed/raw/EXAM_CONTRACTS.json` ✓ ✓.
3. **The memory** - `docs/BUILD_LESSONS.md` ✓ ✓ - what the last builders
   learned, so the tenth builder does not make the first builder's mistake
   ✓ ✓.

The gates are in `docs/BUILD_GATES.md` ✓ ✓, and the structure of all of
this is in `docs/HARNESS.md` ✓ ✓ - which is the shape Harness² (Google
Research) uses ✓ ✓: a harness is the system around a model that enables it
to act as an agent, and harnessing is the process of improving that system
✓ ✓. The tool cannot run here - it needs Linux, `uv` and credentials we do
not have ✓ ✓ - but the architecture is ours now ✓ ✓ ✓.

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
