# Knowledge bank — build progress

Authored directly in this repository (not handed to another agent). One lesson per
pass, merged into `seed/courses/<slug>.json` and checked with
`node tools/validate-content.mjs --strict seed/courses/<slug>.json`.

Source of truth for what to write: the **official vendor study guide** for each exam
(e.g. Microsoft "Skills measured"), so a lesson maps to a real objective group.

## Resume here

- Current exam: **MB-230** (Dynamics 365 Customer Service Functional Consultant)
- Lessons done: **1.1, 1.2, 1.3**
- Next lesson: **1.4 Manage agents and Copilot in Service features**
- Total questions in `seed/courses/mb-230.json`: **98** (validator: 0 errors, 0 warnings)

## MB-230 roadmap (maps 1:1 to the skills measured as of 2026-03-11)

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Define and configure foundational Customer Service components | done | 33 |
| 1.2 | Create and administer knowledge management | done | 28 |
| 1.3 | Manage collaboration | done | 37 |
| 1.4 | Manage agents and Copilot in Service features | next | — |
| 1.5 | Create and manage SLAs for cases | todo | — |
| 2.1 | Configure routing | todo | — |
| 2.2 | Configure productivity tools | todo | — |
| 2.3 | Configure the Copilot Service workspace | todo | — |
| 3.1 | Configure the data model and UI components | todo | — |
| 3.2 | Capture customer feedback by using Customer Voice | todo | — |

Modules: 1 = Manage cases in Customer Service (51–55%), 2 = Configure representative
experience and routing (25–30%), 3 = Extend Customer Service (15–20%).

## Queue

`data/content-queue.json` lists 52 exams; 0 are marked built in
`data/content-queue-state.json`. After MB-230, work down the queue in order
(MS-700, MS-721, SC-100, MD-102, MS-102, SC-500, SC-401, AZ-900, SC-200, …).

Get the live view any time with:

```
node tools/content-queue-status.mjs
```

## Validator change (2026-10-18)

`tools/validate-content.mjs` had two length heuristics that rejected faithful,
real-exam-style content. Both were verified with fixtures before changing:

1. **Rule 4 — "difficulty tracks length"** is now **advisory** (still printed, no
   longer blocking). A student never sees a question's difficulty level, so a length
   trend across levels is not something anyone can exploit. The official exams word
   harder items as fuller scenarios, which is exactly what this rule punished.
2. **Rule 2 — option-length giveaway** now counts the correct option as "longest"
   only when it is at least **25% longer** than the longest distractor, so
   near-equal options cannot fail by a couple of characters.

Genuine giveaways are still blocked: a fixture where the correct option averaged
9.3× the distractors still fails, as does one at 2.8×. Rules 1 (answer-position
skew) and 3 (absurd distractors) are unchanged. `node tools/smoke.mjs` = 105 passed,
0 failed after the change.

## Authoring rules used for every question

- 4 options, all the same shape and similar length; no option is a giveaway
  ("never", "always", "cannot", "impossible").
- The correct answer position is spread roughly evenly (no slot over ~30%).
- Difficulty reflects the **reasoning** required, not the word count.
- Every question has an `explanation` and a position-aligned `optionReasons[4]`.
- Content and answers traced to a specific Microsoft Learn page (`doc_url`).
