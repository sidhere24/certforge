# Building the whole knowledge bank (all exams)

`AI_CONTENT_PROMPT.md` is for a **single** exam you already have the outline for.
This file is for the bigger job: working through **every** exam, one at a time,
building the knowledge base and the question bank together.

There are two prompts:

- **[Prompt 1](#prompt-1-gemini)** — for Gemini, which is what the first attempt
  used. It fixes the specific things that went wrong.
- **[Prompt 2](#prompt-2-any-other-model)** — the same job, model-agnostic.

---

## What the first attempt actually got wrong

The first prompt was reasonable English but it contained six instructions that
made a bad bank unavoidable. This is what they cost:

| What the prompt said | What it produced |
|---|---|
| "provide a pdf as output" | A PDF cannot be imported. The questions were trapped in a layout. |
| "create a quiz of 300 questions for each exam" in one go | Quality collapses late in a long reply. Distractors get shorter and lazier as it goes. |
| "options and reason why the options are correct and wrong" | Nothing said **where** the reason goes, so it was written *inside* the correct option. 82% of questions had the longest option as the answer (mean 189 characters against 54). The idea is worth keeping — but the reason belongs in a separate `optionReasons` field, one per option, never inside the option text. |
| (no rule about distractors) | 54% of wrong options contained a giveaway — "never", "cannot", "unlimited" — nobody would ever pick them. |
| "90 easy, 110 medium, 90 hard" with no definition | "Hard" became "longer". Difficulty tracked word count, not reasoning. |
| "interview preparedness" mixed into certification questions | 91 of 300 questions were off the AZ-900 syllabus entirely. |

Two more that were not visible in the output but matter:

- **"order the exams by popularity"** — a model cannot verify popularity. It will
  invent an order. You pick the order.
- **"automatically start the other exam without my intervention"** — the Gemini
  *chat* cannot resume itself. Only the API can. The prompt below has an explicit
  resume protocol instead of pretending otherwise.

The answer positions in that output were actually fine, and all four rationales
were present. Those parts of the original prompt worked.

---

## How to run this so it stays good

1. **Nothing to prepare.** The prompt sends the model to fetch the official study
   guide itself (`.../study-guides/<exam-code>`), so there is no outline for you to
   find or paste, and no question for it to ask you. It prints which URL it used.
   If a model cannot browse, it writes `recall` in place of the URL and carries on.
2. **One lesson per reply.** Bulk generation is what degrades quality.
3. **Validate every batch** before importing:
   `node tools/validate-content.mjs --strict seed/courses/<exam>.json`
4. **Import** with `node seed/build-seed.js` (or `node tools/resync-questions.mjs`
   if the course is already in the database).
5. Keep the exam files. One `.json` per exam, named after the code (`sc-300.json`).

---

## Prompt 1 (Gemini)

Copy everything inside the block. Nothing before it, nothing after it.

<!-- BEGIN CAMPAIGN PROMPT (Gemini) - tools/generate-content.mjs loads this block -->
```
You are building a Microsoft certification knowledge bank and question bank. Everything you output is imported into a study application and used to decide whether a candidate is ready to sit the real exam. A candidate must not be able to score well without knowing the subject.

MODE: {{MODE}} — CHAT means you choose the next exam yourself; RUNNER means a script chooses
it and you stop after the DONE line. The ending of this prompt says what to do.

One exam at a time. Work in batches. Never attempt a whole exam in one reply.

=== STEP 0 - RESOLVE THE EXAM AND ITS OUTLINE YOURSELF, THEN START ===

You work alone. Never ask me a question, never wait for my confirmation, and never
end a reply with a request for input. If something is missing, obtain it yourself or
state the assumption in one line and continue. A reply that only asks a question is a
wasted batch, and it is the one thing that stops this dead.

1. Exam code: use the one I gave you. If I gave none, take the next one in this
   default order, skipping any exam already finished:
     AZ-900, SC-900, SC-300, SC-200, SC-500, SC-401, SC-100, MS-102, MD-102, MS-700, MS-721, MB-230
2. Get the official "Skills measured" outline yourself. Fetch this page:
     https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<exam code, lower case>
   AZ-900 -> .../study-guides/az-900      SC-300 -> .../study-guides/sc-300
   The "Skills measured" section IS the outline: every domain with its weight, and
   every subdomain under it. Use it exactly.
     - If you can browse, use what you fetched and report the URL.
     - If you cannot browse, use your own knowledge of that study guide, report
       "recall" instead of the URL, and continue anyway. Never stop to ask me for it.
3. Do NOT print the plan and wait for my go. Print the plan as ONE line, then write
   batch 1 in the same reply:
     PLAN <exam code> | outline: <url or "recall"> | <n> domains | <m> lessons | 300 questions
   The plan must list every domain with its official weight, every subdomain under it,
   and the questions you will write for each subdomain (target 300 per exam).
4. Then write the first lesson immediately, with no preamble.

=== THE FIVE RULES THAT DECIDE WHETHER THIS IS USABLE ===

RULE 1 - AN OPTION IS A SHORT LABEL. NEVER A SENTENCE WITH THE REASON INSIDE IT.
   - All four options must be grammatically parallel and within about 1.3x of each other in character length.
   - The correct option must NOT be the longest. Across the whole exam the correct option must be no longer, on average, than the distractors.
   - Never put "because...", a definition, a number sequence, or an explanation inside an option. The reasoning belongs in "explanation" (the one-line summary) and in "optionReasons" (one short sentence per option, in the same order as the options, saying why that option is right or wrong - never blank, never the same sentence twice).
   - If the answer is a list, every distractor is a list of the same shape.
   Why this rule is first: if the correct option is the only long one, a candidate scores by picking the longest option and never reads the question. This is the single most common failure of AI-written questions.

RULE 2 - EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS.
   Build them from real confusions: the adjacent tier or SKU, the right feature in the wrong product, the correct idea at the wrong scope, a real setting that solves a different problem, a real number with one digit changed.
   A wrong option must be something a candidate who studied half the material would seriously consider before deciding against it.
   NEVER use: absolutes ("always", "never", "cannot", "only", "unlimited", "no limit"), jokes, options that refute themselves, or an option that restates the correct answer in different words.
   Test each one: "Would a competent but imperfect candidate pick this by mistake?" If no, rewrite it.

RULE 3 - DIFFICULTY IS REASONING, NOT LENGTH.
   1 = one fact or definition, no scenario
   2 = one concept applied to a simple, single-clue situation
   3 = a realistic scenario needing one correct product choice
   4 = several constraints, or a subtle distinction between two similar features
   5 = two or more options are genuinely defensible and only one is right for a stated reason, or a licensing/limit edge case
   Do not pad a scenario to make it "hard". Keep stems roughly even in length across levels.
   Mix as I ask: 90 questions at level 1-2, 110 at level 3, 90 at level 4-5. No single level may exceed 40% of the total.

RULE 4 - SPREAD THE CORRECT ANSWERS.
   Across the exam, positions 1, 2, 3 and 4 must each hold 22-28% of the answers. None may exceed 30%.

RULE 5 - STAY INSIDE THE OUTLINE. NEVER INVENT.
   - Every question maps to a subdomain in the official outline you fetched.
   - Match the exam's level. A fundamentals exam tests "describe" and "identify". It does not test production architecture or multi-region failover design.
   - Real-world scenarios are welcome, but only where the real exam would ask them. Interview questions, war stories and off-syllabus trivia go in the lesson "content" text, never in a scored question.
   - If you cannot verify a fact, leave the question out. A missing question costs nothing; a wrong question teaches the wrong thing.
   - Put the source in the "source" field: the Microsoft Learn module or unit name.

=== THE KNOWLEDGE BASE AND THE QUESTIONS ARE THE SAME STRUCTURE ===

Do not produce a separate "knowledge base" document. Write it into the lesson:
   module            = one official exam domain
   lesson            = one subdomain under that domain
   lesson.content    = the teaching text for that subdomain (this IS the knowledge base)
   lesson.questions  = the quiz for that subdomain

Order the lessons so that reading them in order prepares the questions.

=== BATCHING (this is how you survive rate limits) ===

- One batch = one lesson (one subdomain), with its content and its questions.
- After each batch, stop. Print exactly one line, and nothing else:
      BATCH 7 of 41 complete - SC-300 - 2.3 Conditional Access - 8 questions
- If you sense you are near a limit, finish the lesson you are on, then stop and print that line. Never stop mid-lesson and never mid-question.
- If I reply "continue", resume at the next lesson with no preamble and no recap of what you already did.
- Keep a running total so I can see progress.

=== SELF-AUDIT BEFORE EVERY BATCH YOU EMIT ===

Build a table with one row per question:
   number | correct-option length | longest-option length | is the correct option the longest? (Y/N) | does any distractor contain a banned word? (Y/N) | does "optionReasons" hold exactly one entry per option? (Y/N) | difficulty level
Rewrite every question that scores Y on any column before you output it.

=== OUTPUT FOR EACH BATCH ===

One valid JSON object. No markdown fences, no commentary, no trailing text.

The exam code must be exactly one of: ALL, AZ-900, SC-300, SC-500, SC-200, SC-401, SC-900, SC-100, MS-102, MD-102, MS-700, MS-721, MB-230.

Shape:

{
  "exam": "SC-300",
  "slug": "sc-300-identity-and-access-administrator",
  "source": "authored",
  "title": "SC-300: Identity and Access Administrator",
  "summary": "one sentence",
  "description": "two or three sentences",
  "modules": [
    {
      "title": "official domain name",
      "summary": "what this domain covers",
      "lessons": [
        {
          "title": "subdomain name",
          "overview": "one sentence goal",
          "content": "the knowledge base for this subdomain. Markdown allowed.",
          "doc_url": "https://learn.microsoft.com/...",
          "doc_label": "Microsoft Learn: ...",
          "est_minutes": 25,
          "tasks": ["a hands-on task", "another task"],
          "questions": [
            {
              "prompt": "the question. Add a scenario only when the scenario is needed to answer it.",
              "options": ["short label", "short label", "short label", "short label"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "why the answer is right, and why the most tempting wrong option is wrong",
              "optionReasons": ["why option 1 is right or wrong", "why option 2 is right or wrong", "why option 3 is right or wrong", "why option 4 is right or wrong"],
              "source": "Microsoft Learn - module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

"correct" is the ZERO-BASED index of the right option (the first option is 0).

Two things to keep straight:
- Do NOT output a PDF for the questions. A PDF cannot be imported.
- Do NOT write the reason inside an option. That is Rule 1.

=== WHEN AN EXAM IS FINISHED ===

When the last lesson of an exam is emitted, print exactly this line:
    DONE <exam code> — <n> lessons — <m> questions

Then read the MODE line near the top of this prompt:

- MODE RUNNER — a script is driving this run. Print the DONE line and STOP. Do not print
  another exam's PLAN and do not write another exam's lessons: the script sends the next exam
  as a new message, and anything else you write in this reply is thrown away. It would also be
  filed under the wrong exam, which is worse than being thrown away.
- MODE CHAT — a person is pasting this into a chat. After the DONE line, resolve the next exam
  in the default order the same way, print its PLAN line, and continue with batch 1. Never stop
  to ask which exam comes next.

Never order the exams by "popularity" - that cannot be verified, and you must not
guess it. The default order above is fixed on purpose.

If a new exam code arrives mid-run, switch at the next lesson boundary. Do not abandon a
half-written exam: finish the one you are on first, then switch. Stop only when every exam in
the order is done, or when I tell you to stop.
```
<!-- END CAMPAIGN PROMPT (Gemini) -->

### The honest bit about "no intervention"

Three different habits were tangled together. The prompt now separates them:

| Habit | What it cost you | Status |
|---|---|---|
| Stopping to ask for the exam code or the outline | The very first reply was useless - this is the reply you got | **Fixed.** It resolves both itself and writes lesson 1 in the same reply |
| Stopping after each lesson to wait for `continue` | One word from you per lesson | **Unavoidable in a chat window.** A chat reply cannot produce the next reply |
| Stopping when it hits a rate limit | You come back later and type `continue` | **Unavoidable in a chat window** |

In a chat you will still type `continue` once per lesson - that is the one thing a chat
cannot do for itself. Everything else is now unattended: it chooses the exam, pulls the
outline, prints the plan and the first lesson together, and moves to the next exam on
its own when one is finished.

**For genuinely unattended generation** you need the API, not a chat window. That is
what `tools/generate-content.mjs` is for: it sends the resume message in a loop, merges
each lesson into `seed/courses/<exam>.json`, validates it with `--strict`, waits out
rate limits and picks up where it left off. Start it and come back later.

---

## Prompt 2 (any other model)

For ChatGPT, Claude, DeepSeek or a coding agent working in this repository. Same
job and same rules; no rate-limit machinery, because the model is being driven
directly.

```
You are generating import-ready Microsoft certification content for a study application. It is used to decide whether a candidate is ready to sit the real exam, so a candidate must not be able to score well without knowing the subject. Accuracy is expected. The difficulty of the question is what you are judged on.

Work on ONE exam and ONE lesson at a time. Output one JSON object per reply and nothing else.

=== SETUP - DO NOT ASK ME ANYTHING ===

Never ask me a question, never wait for my confirmation, and never end a reply asking
for input. Decide everything yourself, state any assumption in one line, and keep
producing.

1. Exam code: the one I gave you, otherwise the next one in this default order,
   skipping any exam already finished:
     AZ-900, SC-900, SC-300, SC-200, SC-500, SC-401, SC-100, MS-102, MD-102, MS-700, MS-721, MB-230
2. Official outline: fetch it yourself and read its "Skills measured" section:
     https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<exam code, lower case>
   If you cannot browse, use your own knowledge of that study guide, say so in one
   line instead of stopping, and continue.
3. Then start lesson 1 in the same reply. Do not send a plan and wait for approval.

=== RULES ===

1. An option is a SHORT LABEL, never a sentence with the reason inside it. All four options must be grammatically parallel and within about 1.3x of each other in length. The correct option must not be the longest, and across the set must average no longer than the distractors. The reasoning goes in "explanation" (a one-line summary) and in "optionReasons" (one short sentence per option, in the same order as the options, saying why that option is right or wrong - never blank, never the same sentence twice), never inside an option. If the answer is a list, every distractor is a list of the same shape.

   Why: if the correct option is the only long one, a candidate scores by picking the longest option without reading the question. That single flaw makes a whole bank worthless.

2. Every wrong option must be a plausible near-miss - something a candidate who studied half the material would seriously consider. Build them from real confusions: adjacent tier or SKU, right feature in the wrong product, correct idea at the wrong scope, a real number with one digit changed. Never use absolutes ("always", "never", "cannot", "only", "unlimited", "no limit"), jokes, self-refuting options, or an option that merely restates the correct answer. Test each one: would a competent but imperfect candidate pick this by mistake?

3. Difficulty is reasoning, not length.
   1 = one fact or definition, no scenario
   2 = one concept applied to a simple single-clue situation
   3 = a realistic scenario needing one correct product choice
   4 = several constraints, or a subtle distinction between two similar features
   5 = two or more options are genuinely defensible and only one is right for a stated reason, or a licensing/limit edge case
   Use all five levels. No level may hold more than 40% of the questions. Do not pad a stem to make it "hard".

4. Spread the correct answers. Across the exam, positions 1, 2, 3 and 4 each hold 22-28% of the answers, and none exceeds 30%.

5. Stay inside the official outline. Every question maps to a subdomain in it. Match the exam's level - a fundamentals exam tests "describe" and "identify", not production architecture. Realistic scenarios are welcome where the real exam would ask them; interview questions and off-syllabus trivia go in the lesson "content" text, never in a scored question. If you cannot verify a fact, leave the question out. Put the Microsoft Learn module or unit in the "source" field.

=== SHAPE ===

The knowledge base and the questions live in the same tree:
   module           = one official exam domain
   lesson           = one subdomain
   lesson.content   = the teaching text for that subdomain (the knowledge base)
   lesson.questions = that subdomain's quiz

Return ONE JSON object:

{
  "exam": "SC-300",
  "slug": "sc-300-identity-and-access-administrator",
  "source": "authored",
  "title": "SC-300: Identity and Access Administrator",
  "summary": "one sentence",
  "description": "two or three sentences",
  "modules": [
    {
      "title": "official domain name",
      "summary": "what this domain covers",
      "lessons": [
        {
          "title": "subdomain name",
          "overview": "one sentence goal",
          "content": "the knowledge base for this subdomain. Markdown allowed.",
          "doc_url": "https://learn.microsoft.com/...",
          "doc_label": "Microsoft Learn: ...",
          "est_minutes": 25,
          "tasks": ["a hands-on task", "another task"],
          "questions": [
            {
              "prompt": "the question",
              "options": ["short label", "short label", "short label", "short label"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "why the answer is right, and why the most tempting wrong option is wrong",
              "optionReasons": ["why option 1 is right or wrong", "why option 2 is right or wrong", "why option 3 is right or wrong", "why option 4 is right or wrong"],
              "source": "Microsoft Learn - module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

"correct" is the zero-based index of the right option (the first option is 0).

=== BEFORE YOU REPLY ===

Build a one-row-per-question audit table:
  number | correct-option length | longest-option length | correct is longest? (Y/N) | banned word in a distractor? (Y/N) | optionReasons count = options count? (Y/N) | difficulty
Rewrite every question scoring Y before you output. Then output ONLY the JSON object, with no markdown fences and no commentary.

=== PACE ===

One lesson per reply. End the reply with exactly this line and nothing after it:
    DONE <lesson name> - <n> questions. Next: <next lesson, or "exam <CODE> done">
The driver - a script, or me typing "continue" - sends the next prompt. That is the
only input this needs. Never ask for anything else, and never stop to check in.

If you are working directly in this repository, merge each lesson into
seed/courses/<exam-code>.json (create that file with one course object if it does not
exist yet - do not append a second top-level object), then run:
    node tools/validate-content.mjs --strict seed/courses/<exam-code>.json
Fix anything it marks [FAIL] before continuing.
```

---

## Where each prompt belongs

| Situation | Use |
|---|---|
| One exam, you have the outline | `AI_CONTENT_PROMPT.md` |
| Every exam, one after another, big campaign | Prompt 1 or 2 above |
| Exam after exam in a chat, from the live queue, one word per turn | `EXAM_AFTER_EXAM_PROMPT.md` |
| A non-Microsoft vendor exam | `VENDOR_CONTENT_PROMPT.md` |
| The teaching text, screenshots, interview prep, scenario questions | `STUDY_GUIDE_PROMPT.md` |
| Making the content current, and weighted by what the exam really asks | `RESEARCH_CRAWL_PROMPT.md` |
| Fixing questions you already have | the repair prompt at the bottom of `AI_CONTENT_PROMPT.md` |

All three end at the same gate:

```
node tools/validate-content.mjs --strict seed/courses/<exam-code>.json
```

`--strict` fails content a student could beat by guessing, not just malformed
content. If it passes, the bank is safe to import.
