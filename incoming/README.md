# incoming/

Material produced **outside** this repository, waiting to be brought in.

Nothing in here is live. A file here becomes content only after it is converted to
the seed format and applied with the tools named below. Keeping the raw source
next to the converted file is deliberate: when a lesson text looks wrong later,
the original is one folder away.

## Rules for this folder

1. Keep the **raw** export. Do not hand-edit it — if it is wrong, replace it and
   say where the new copy came from.
2. Convert raw → seed format with a script committed beside the raw file, so the
   step can be re-run instead of remembered.
3. Apply it with `tools/apply-course-file.mjs` (dry run first, always):
   - `node tools/apply-course-file.mjs --file=incoming/<vendor>/<file>.json`
   - `... --write` merges it into `seed/courses/<slug>.json`
   - `... --write --db` also inserts the new modules, lessons, tasks and questions
   - `... --write --db --update-content` additionally refreshes a lesson whose
     incoming text is longer than the stored one
4. Never paste a price, a date or a statistic into content from here without a
   source. A generator that is confident is not the same as a generator that is
   right.

## gemini/

| File | What it is |
| --- | --- |
| `raw/share-transcript.txt` | Full text of the shared Gemini conversation (275 KB), captured 2026-10-17 from the share page with the browser's own downloads. Unedited. |
| `raw/share-user-prompts.txt` | The prompts and persona blocks from that conversation, in order. |
| `raw/gemini-sc-300-bank.json` | The one exam the conversation actually emitted as JSON: SC-300. |
| `convert.mjs` | Raw → seed format: tables to bullets, ASCII diagrams into fenced code, answer reasons normalised, module titles made unique inside the existing SC-300 course. |
| `sc-300.incoming.json` | The converted, ready-to-apply definition. |

### What the conversation did and did not contain

The share is a long prompt-engineering session for a certification dashboard. It
promised a "Master Knowledge Base and 300-Question bank" per exam, but the only
exam delivered as text was **SC-300: 12 lessons and 36 questions** — not 300.
The other exams (AZ-104, SC-900 and the rest of the queue) live only inside the
Gemini "canvas" artifact, whose frame fails to load (`chrome-error://`) and is
cross-origin, so they could not be read. Only the prose in the transcript was
recoverable.

Two things were changed deliberately while converting, and nothing else:

- **Answer positions.** In the source, 35 of 36 correct answers sat in option 1.
  That is not a quiz, it is a coin toss with one side painted over. The converter
  keeps every answer's text, explanation and per-option reason, and only moves
  which slot each one occupies, targeting the positions the SC-300 file already
  used least. The merged course now sits at 25% per option.
- **Module titles.** The source re-used names the live SC-300 course already has,
  so the four incoming modules are suffixed "in depth" to keep the sidebar
  readable.

Lessons arrived with no study tasks. Every other lesson in this bank has them and
the checklist drives the "all tasks done" completion rule, so twelve checklists
were written for these lessons in `convert.mjs` (`TASKS`). They are hands-on
actions derived from each lesson's own text; they are not copied from Gemini.

### Honesty note

This content is **AI-authored and not vendor-reviewed**. The SC-300 lessons read
accurately against Microsoft's own documentation for the areas spot-checked
(Administrative Units, Restricted Management AUs, Connect Sync vs Cloud Sync,
managed identities), but only a sample was read. Difficulty levels sit at 2-4
with nothing at 1 or 5, which is a property of the source and was left alone
rather than invented.
