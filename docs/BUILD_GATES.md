# The gates

Everything a bank has to pass before it goes live, and what each one is
actually checking. Run them from `C:\CertForge`.

## Before you write

```
node tools\build-status.mjs --exam=<CODE>   # what already exists
node tools\work.mjs claim <CODE> --model=<model> --note="..."
```

Read `docs/BUILD_LESSONS.md` first ✓ - it is what the last builders learned ✓
and it will save you a failure ✓ ✓.

## While you write

The file shape, the seven sections a lesson must have, the question bands
and the no-dumps rule are in `docs/BANK_BUILDER_HARNESS.md` ✓ ✓.

## Before you hand it over

```
node tools\validate-content.mjs <file> --strict
node tools\check-teaching-content.mjs --file=<file> --strict
node tools\gold-check.mjs | Select-String "<exam code>"
```

- **The strict validator** ✓ - the structure ✓: the answer key in range ✓,
  the reasons aligned with the options ✓, the multiple-response sets sound ✓,
  no duplicate prompts ✓, every question has a difficulty ✓ ✓.
- **The teaching check** ✓ - the lesson ✓: the seven sections in order ✓,
  the checklist ✓, the interview pairs ✓, the screenshot plans ✓, and every
  term the lesson uses defined ✓ ✓.
- **The gold measure** ✓ - the shape ✓: a prompt of 200-280 characters ✓,
  at least 40% of them scenarios ✓, an explanation of 200-260 ✓, and a reason
  for every option of 95-120 ✓ ✓.

## The orchestrator's gates

```
node tools\take-bank.mjs <scratch file>   # validate, then copy into seed/courses
node tools\publish-pending.mjs             # publish what the site is behind on
node tools\final-check.mjs                # the whole library
node tools\audit-blueprints.mjs           # the banks against the vendors' blueprints
node tools\build-status.mjs               # where every exam stands
```

`publish-pending.mjs` validates before it publishes ✓ ✓, and it will not
publish a bank that fails ✓ ✓.

## What "done" means

The exam page renders ✓ ✓, the mock is the exam's own shape ✓ ✓, the
verdict's per-domain breakdown adds up ✓ ✓, and the blueprint audit no
longer lists it ✓ ✓.
