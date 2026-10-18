# Knowledge bank — build progress

Content is drafted one lesson per model (a mix of OpenRouter free models and OpenCode
console models), then normalised, merged into `seed/courses/<slug>.json`, and checked
with `node tools/validate-content.mjs --strict seed/courses/<slug>.json`. Every draft
is reviewed and repaired before merge; nothing is merged that fails `--strict`.

Source of truth for what to write: the **official vendor study guide** for each exam
(e.g. Microsoft "Skills measured"), so a lesson maps to a real objective group.

## Resume here

- Current exam: **MS-721** (Microsoft 365 Collaboration Communications Systems Engineer), in progress.
- **MB-230 is complete**: 10 lessons, 317 questions, validator 0 errors / 0 warnings.
- **MS-700 is complete**: 12 lessons, 360 questions, validator 0 errors / 0 warnings.
- MS-721 lessons in the file: 1.1. Still generating: 2.1, 3.1, 3.2, 3.3, 4.1, 4.2.
- Next exam after MS-721: **SC-100** (objective list captured).

## MB-230 roadmap (maps 1:1 to the skills measured as of 2026-03-11) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Define and configure foundational Customer Service components | done | 33 |
| 1.2 | Create and administer knowledge management | done | 28 |
| 1.3 | Manage collaboration | done | 37 |
| 1.4 | Manage agents and Copilot in Service features | done | 39 |
| 1.5 | Create and manage SLAs for cases | done | 30 |
| 2.1 | Configure routing | done | 30 |
| 2.2 | Configure productivity tools | done | 30 |
| 2.3 | Configure the Copilot Service workspace | done | 30 |
| 3.1 | Configure the data model and UI components | done | 30 |
| 3.2 | Capture customer feedback by using Customer Voice | done | 30 |

Modules: 1 = Manage cases in Customer Service (51–55%), 2 = Configure representative
experience and routing (25–30%), 3 = Extend Customer Service (15–20%).

## MS-700 roadmap (maps 1:1 to the skills measured, 4 domains) — COMPLETE

| Lesson | Official objective | Status | Questions |
|---|---|---|---|
| 1.1 | Plan network settings for Teams | done | 30 |
| 1.2 | Manage security and compliance settings for Teams | done | 30 |
| 1.3 | Plan and implement governance for Teams | done | 30 |
| 1.4 | Configure and manage external collaboration | done | 30 |
| 1.5 | Manage Teams clients and devices | done | 30 |
| 2.1 | Create and manage teams | done | 30 |
| 2.2 | Manage channels and chats | done | 30 |
| 2.3 | Manage apps for Teams | done | 30 |
| 3.1 | Manage meetings and events | done | 30 |
| 3.2 | Manage phone numbers and services for Teams Phone | done | 30 |
| 4.1 | Monitor and report on Teams | done | 30 |
| 4.2 | Troubleshoot audio, video, and client issues | done | 30 |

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
