# tools/

Operational scripts. This folder is a working archive, not a curated library:
most files are one-offs from a particular content pass, and a handful are the
supported set that CI, the deploy and the daily workflow depend on.

## The supported set

| Tool | What it does |
| --- | --- |
| `apply-course-file.mjs` | Merge an `incoming/` course file into `seed/courses/` (dry run by default). |
| `apply-labs.mjs` | Attach a lab batch to seed lessons by `source_key`. |
| `publish-lab.mjs` | Push a seed file's labs into a live database. |
| `publish-exam.mjs` | Publish one course into a live database without reseeding. |
| `export-course-to-seed.mjs` | Pull a live course back into `seed/courses/`. |
| `validate-content.mjs` | The content gate (`--strict` in CI). |
| `gold-check.mjs` | The gold-quality measure. |
| `check-teaching-content.mjs` | The teaching gate: does a lesson actually teach? |
| `smoke.mjs` | The end-to-end HTTP suite (`npm test`). |
| `security.mjs` | CSRF, headers, rate limits, approval gate (`npm run test:security`). |
| `test-study-engines.mjs` | Unit checks for SM-2, the week plan, pacing and cadence. |
| `unit/*.test.mjs` | `node:test` suites for scoring, readiness, pricing and the study plan. |
| `backup.mjs` | A consistent snapshot with `VACUUM INTO`. |
| `restore-drill.mjs` | Restore the newest snapshot to a scratch file and prove it is usable. |
| `seed-parity.mjs` | Compare a fresh seed build with a target database. |
| `build-flashcards.mjs` | Rebuild the Recall deck in an existing database. |
| `build-exam-domains.mjs` | Rebuild exam domains from the real courses. |
| `lab-candidates.mjs` | Classify lessons that could become labs (ready / draft / author) and optionally emit draft batches. |
| `clear-stale.ps1` | Kill a stale server before starting a new one (Windows). |
| `install-service.ps1` | Install the logon-triggered service tasks (Windows, admin). |

CI runs `smoke.mjs`, `security.mjs` and `validate-content.mjs`; the deploy
scripts live in `deploy/`.

## Everything else

`legacy/` holds retired one-offs (exam-specific fixers, old migrations). A
script that is not in the table above may still be the only copy of a useful
repair, so nothing is deleted - but do not assume it is maintained. When a
one-off is done with its job, move it into `legacy/` rather than leaving it
next to the supported set.
