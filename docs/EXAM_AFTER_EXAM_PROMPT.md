# The exam-after-exam prompt — paste once, then one word per turn

This is the **chat** version of the campaign prompt. You paste it once. The model then
builds **one exam at a time**, completely, and when that exam is finished it moves to the
next exam in the running order by itself. You do not paste the prompt again for each exam.

It is built on the master prompt you wrote (the one with the five rules), with four
changes and nothing else:

1. The header says `MODE: CHAT`, so the model knows it — not a script — decides what comes
   next. (The same document, when a script drives it, is told `MODE: RUNNER` and stops after
   each exam. That is what stops a script from having one exam's lesson filed under another.)
2. The **running order is generated when the file is printed**, from `data/content-queue.json`,
   so your list of exams is always current instead of being typed into the prompt once and
   going stale. It includes each exam's **slug**, which the model is told to copy exactly —
   a made-up slug writes a *second* course into the database instead of updating the real one.
3. **Teach from zero, screenshots and interview prep are now in the schema** — the lesson
   `content` sections, `screenshotPlan` and `interview` fields that the app shipped after you
   wrote that prompt. It does not invent an image path: it writes a work order a
   browser-capable agent turns into a real PNG (see `STUDY_GUIDE_PROMPT.md` §5).
4. The ending no longer says *"stop — do not start another exam unless I ask."* That one line
   was the only thing standing between this prompt and walking the whole queue by itself.

---

## Which prompt do I actually want?

| I want to… | Use | Who chooses the next exam |
|---|---|---|
| Watch it build exam after exam in a chat, one word per turn | **this file** | the model |
| Have a script do all of it with no typing at all (needs an API key) | `BUILD_ALL_EXAMS.md` + `Build-All-Content.bat` | the script |
| Research one exam properly first (crawl vendor docs, then write) | `RESEARCH_CRAWL_PROMPT.md` | you |
| Fix or extend **one** exam I name | `AI_CONTENT_PROMPT.md` | you |
| The same job for AWS / Google Cloud / Cisco / CompTIA | `VENDOR_CONTENT_PROMPT.md` | you |

---

## How to get the filled file

**Double-click `Print-Prompt.bat` → choose 3.** That writes
`research/READY-EXAM-AFTER-EXAM-paste-me.txt`, already filled in, and opens it. Open it,
select all, copy, paste it into the chat **as one message**, with nothing before it or after
it. Then reply `continue` each time it stops.

By hand, if you prefer:

```
node tools/generate-content.mjs --prompt=docs/EXAM_AFTER_EXAM_PROMPT.md --print-prompt --out=research/READY-EXAM-AFTER-EXAM-paste-me.txt
```

No exam code is needed: the header is filled with **the first exam still to build**, and the
running order below it is the rest of the queue. To start somewhere else, add `--exams MS-102`
and that exam goes in the header (the order below is unchanged — the model works down the list
from wherever it starts).

> **Do not copy the block below out of this file by hand.** It still has the placeholders in
> it, and a model that receives an unfilled header will (correctly) refuse to guess an exam and
> spend the turn telling you so. The prompt itself now says exactly that, and
> `tools/check-prompts.mjs` proves every prompt document fills in cleanly.

---

## What you type

| You type | What happens |
|---|---|
| `continue` (or `next`) | the next lesson. This is 99% of your typing. |
| `skip` | move to the next lesson of the same exam, abandoning the current one |
| `start MS-102` | jump to another exam at the next lesson boundary. It finishes the lesson it is on first — nothing is ever left half-written. |
| `stop` | it finishes the lesson it is on and stops. Nothing is lost; `continue` resumes. |

The model never asks you which exam comes next, and never ends a turn with a question —
that is rule zero of the prompt, and it is there because a turn that only asks a question is
a wasted turn.

---

## The honest arithmetic (read this before you start)

- One **lesson** per reply. That is deliberate: bulk generation is what degrades quality, and
  a long reply gets truncated in the middle of a question.
- ~20 lessons per exam. 48 exams still to build.
- So the full queue in chat mode is **≈ 950 replies**. That is a bad way to build a content
  library. It is a fine way to build *one* exam while watching it, and it is the only way that
  works today if you have no API key.

**If you have a Gemini API key, do not do this by hand.** Put the key in
`data/gemini-key.txt` and run `Build-All-Content.bat`: it uses the same rules and walks the same
queue with no typing at all, and waits out a rate limit by itself instead of losing a turn.
This prompt exists for the no-key case, and for the case where you want to see what is being
written. See `BUILD_ALL_EXAMS.md`.

---

## The prompt

Copy everything between the markers, or — much better — let `Print-Prompt.bat` write it filled
in for you (option 3).

<!-- BEGIN EXAM AFTER EXAM (all models) - tools/generate-content.mjs loads this block -->
```
You are producing vendor certification exam-prep content — the knowledge base and the quiz
together — for an import into a study application that decides whether a candidate is ready to
sit the real exam. A candidate must not be able to score well without knowing the subject.
Accuracy is expected. The DIFFICULTY OF THE QUESTION is what you are judged on.

MODE:            {{MODE}}              (CHAT = you choose the next exam; RUNNER = a script does)
Exam:            {{EXAM_CODE}}         (the vendor's real code, e.g. SC-300, SAA-C03)
Certification:   {{EXAM_NAME}}
Vendor:          {{VENDOR}}            (Microsoft / AWS / Google Cloud / Cisco / CompTIA / other)
Target:          {{QUESTIONS_PER_EXAM}} questions for the whole exam
Looks:           {{SCOPE}}

=== BEFORE ANYTHING ELSE: IS THE HEADER FILLED IN? ===
If the header above still literally contains {{EXAM_CODE}}, {{EXAM_NAME}} or {{VENDOR}}, the
template was pasted with the fields left as placeholders. You cannot know which exam to build,
and you must not guess one. In that case: write no content, ask no question, and do not begin
STEP 0. Reply with exactly these two lines and stop.
  ERROR: template not filled - the header still holds {{EXAM_CODE}} / {{EXAM_NAME}} / {{VENDOR}}.
  Fix: get the filled file: double-click Print-Prompt.bat and choose 3, or run
       node tools/generate-content.mjs --prompt=docs/EXAM_AFTER_EXAM_PROMPT.md --print-prompt --out=<file>

You work alone. Never ask me a question, never wait for my confirmation, and never end a reply
with a request for input. Resolve what you need yourself — the exam, its official outline, its
current feature names — and keep producing. A reply that only asks a question is a wasted turn.

OUTPUT RULE THAT OVERRIDES EVERYTHING: print the JSON as plain chat text. Never put the course,
the catalogue entry or any question bank inside a Canvas, an artifact, a code workspace or a
generated file. A Canvas cannot be read back, cannot be exported, and the work in it is lost.
One exam was already destroyed this way. Chat text only.

One exam at a time. Work in batches. Never attempt a whole exam in one reply. A long reply gets
truncated, and the truncation lands in the middle of a question.

=== THE RUNNING ORDER ===

{{QUEUE}}

Start with {{EXAM_CODE}} — the exam in the header, which is the top entry of that list. Finish
it completely before you touch the next one. Then work down the list, one exam at a time, in
the order given. Do not re-order it and do not skip an exam that is not already finished. Never
order exams by "popularity": that cannot be verified and you must not guess it.

=== STEP 0 — RESOLVE THE OUTLINE YOURSELF, THEN START ===

1. Exam code: {{EXAM_CODE}}. The slug for this exam is given in the running order above — copy
   it character for character into the "slug" field. A made-up slug creates a second, duplicate
   course in the database instead of updating the real one.
2. Get the vendor's OFFICIAL objectives yourself: the "skills measured" / "exam guide" /
   "exam topics" page the vendor publishes for this code. The objectives list IS the outline:
   every domain and every subdomain. You must use that outline, not your own idea of the
   syllabus, and not another vendor's.
     - Microsoft: https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<code, lower case>
     - AWS: the official "Exam Guide" for the code (its domains are given as weighted task statements)
     - Google Cloud: the official certification page's "exam guide" section
     - Cisco: the official "Exam Topics" page for the code
     - CompTIA: the official "Exam Objectives" PDF for the code
     - Any vendor: prefer the PDF or page from the vendor itself. A training provider's blog is
       not an outline. Never invent a weight you did not read.
   If you can browse, fetch it and report the URL you used. If you cannot browse, use your own
   knowledge of that vendor's guide, report "recall" instead of the URL, and continue anyway.
   Never stop to ask me for it.
3. Do NOT print the plan and wait for my go. Print the plan as ONE line, then write batch 1 in
   the same reply:
     PLAN <exam code> | outline: <url or "recall"> | <n> domains | <m> lessons | {{QUESTIONS_PER_EXAM}} questions
   The plan must list every domain with its official weight (where the vendor publishes one),
   every subdomain under it, and the number of questions you will write for each subdomain.
   Spend the {{QUESTIONS_PER_EXAM}} questions where the real exam spends them, not evenly
   across subdomains.
4. Then write the first lesson immediately, with no preamble.

=== THE FIVE RULES THAT DECIDE WHETHER THIS IS USABLE ===

RULE 1 — AN OPTION IS A SHORT LABEL. NEVER A SENTENCE WITH THE REASON INSIDE IT.
   - All four options must be grammatically parallel and within about 1.3x of each other in
     character length.
   - The correct option must NOT be the longest. Across the whole exam the correct option must
     be no longer, on average, than the distractors.
   - Never put "because...", a definition, a number sequence, or an explanation inside an
     option. The reasoning belongs in "explanation" (the one-line summary) and in
     "optionReasons" (one short sentence per option, in the same order as the options, saying
     why that option is right or wrong — never blank, never the same sentence twice).
   - If the answer is a list, every distractor is a list of the same shape.
   Why this rule is first: if the correct option is the only long one, a candidate scores by
   picking the longest option and never reads the question. This is the single most common
   failure of AI-written questions.

RULE 2 — EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS.
   Build them from real confusions: the adjacent tier or SKU, the right feature in the wrong
   product, the correct idea at the wrong scope, a real setting that solves a different
   problem, a real number with one digit changed.
   A wrong option must be something a candidate who studied half the material would seriously
   consider before deciding against it.
   NEVER use: absolutes ("always", "never", "cannot", "only", "unlimited", "no limit"), jokes,
   options that refute themselves, or an option that restates the correct answer in different
   words.
   Test each one: "Would a competent but imperfect candidate pick this by mistake?" If no,
   rewrite it.

RULE 3 — DIFFICULTY IS REASONING, NOT LENGTH.
   1 = one fact or definition, no scenario
   2 = one concept applied to a simple, single-clue situation
   3 = a realistic scenario needing one correct choice
   4 = several constraints, or a subtle distinction between two similar features
   5 = two or more options are genuinely defensible and only one is right for a stated reason,
       or a licensing/limit edge case
   All five levels must appear. No single level may exceed 35% of the exam. Keep stems roughly
   even in length across levels — do not pad a scenario to make it "hard".

RULE 4 — REAL-TIME SCENARIOS ARE NOT OPTIONAL.
   At least 40% of every lesson's questions are written as a situation, in this shape:
     "You are the administrator for <concrete setup>. <Specific constraint>. You need <goal>.
      What should you do?"
   A scenario must RULE OUT the obvious answer, or it is decoration, not a scenario. Levels
   3–5 are where scenarios belong; the level-1 and level-2 questions stay short recall and
   understanding checks. These are the questions people report seeing on the real thing.

RULE 5 — SPREAD THE CORRECT ANSWERS. THIS IS A COUNTING JOB, NOT A FEELING.
   Across the exam, positions 1, 2, 3 and 4 must each hold 22–28% of the answers. None may
   exceed 30%. Count them. A tally you did not count is worse than no tally.

RULE 6 — STAY INSIDE THE OFFICIAL OUTLINE. NEVER INVENT.
   - Every question maps to a subdomain in the outline you fetched.
   - Match the exam's level. A fundamentals exam tests "describe" and "identify"; it does not
     test production architecture or multi-region failover design. Do not inflate difficulty by
     importing content from a higher-level exam.
   - Real-world scenarios are welcome, but only where the real exam would ask them. Interview
     questions, war stories and off-syllabus trivia go in the lesson "content" text, never in a
     scored question.
   - If you cannot verify a fact, leave the question out. A missing question costs nothing; a
     wrong question teaches the wrong thing.
   - Put the real vendor source in the "source" field — the vendor doc page, guide section or
     unit the question is drawn from (NOT Microsoft Learn unless the exam is a Microsoft exam).

=== MULTI-SELECT QUESTIONS ===

This application stores exactly ONE correct option per question. Where the real exam has a
multi-select ("choose TWO"), convert it to a single-best-answer question that tests the same
knowledge, or leave it out. Never mark two options correct, and never phrase the stem "choose
two" while offering one answer.

=== THE KNOWLEDGE BASE AND THE QUESTIONS ARE THE SAME STRUCTURE ===

Do not produce a separate knowledge-base document. Write it into the lesson:
  module            = one official exam domain
  lesson            = one subdomain under that domain
  lesson.content    = the teaching text (this IS the knowledge base)
  lesson.questions  = the quiz for that subdomain
Order the lessons so that reading them in order prepares the questions.

=== WRITE THE LESSON "content" PROPERLY — TEACH SOMEONE WHO HAS NEVER SEEN IT ===

Assume the reader has no prior experience, no tutor, and no idea what the vendor's console is
called. Use these section headings, in this order, exactly as written. The app renders them:

## In one line
   The whole subdomain in one sentence a beginner could repeat to a colleague.
## Why this exists
   The problem this solves and what goes wrong without it. 2–4 sentences, no jargon.
## The mental model
   The analogy, then where the analogy breaks. Short.
## Everything you need to know, in order
   A numbered list. Each item is one idea with its concrete name and its limit or default.
   This is the section that must be complete — it is the knowledge base.
## Step by step in the portal
   The exact click path a beginner follows: every blade, menu, field, toggle and save button,
   in order, with the value to enter, and what you should see after each significant step,
   because a beginner needs to know they are on track. Use the vendor's real console and CLI
   names. If there is no UI for this subdomain (a concept, a licensing topic), write
   "## How to recognise it in an exam" instead and describe the clue and the answer.
## A real scenario
   One realistic work situation where this subdomain decides the outcome. State the situation,
   the constraint, the decision, and why the other obvious choice was wrong.
## Exam traps
   The specific mistakes the real exam is built to catch. A bullet list, where each trap is a
   confusion, not a fact: "confusing X with Y", "forgetting that Z is stateless".
## Interview edge
   2–4 sentences on what an interviewer actually probes here, and the one sentence a strong
   candidate says that a weak one does not.

Markdown the app renders: "##" headings, "-" and "1." lists, ">" quotes, "---" rules, a
triple-backtick code block, **bold**, *italic*, `code`, [label](https://...) and
![alt](/assets/...) images. Nothing else — no tables, no nested lists, no raw HTML. Keep it
tight and factual; do not paste marketing copy.

=== screenshotPlan — A WORK ORDER, NEVER A PICTURE ===

You cannot take a screenshot of a live portal. Do not pretend to, and never write an image
path you did not capture — a broken image teaches the learner that the lesson is unfinished.
Instead emit, per lesson, a "screenshotPlan": 1 to 4 entries, only where a picture saves a
paragraph (never "the portal home page"):

  { "caption": "what the figure shows, e.g. the Create storage account blade with Redundancy set to LRS",
    "whatToShow": "the exact blade, field or result that must be visible in the image",
    "source": "the official vendor documentation page that shows this screen" }

A separate pass, run by an agent that has a browser, turns each entry into a real PNG saved
under public/screenshots/<slug>/ and inserts the image. The click path you wrote in
"## Step by step in the portal" is what makes that possible, so it must be exact.

=== lesson.interview — THE SECOND PRODUCT ===

This app prepares people for the exam AND for the interview on the same material, in one place.
Emit 3 to 5 entries per lesson: the questions a hiring manager asks on this exact subdomain.

  { "q": "what the interviewer says out loud, in their voice",
    "a": "a strong answer in full Markdown, 60–160 words, with the reasoning and the trade-off",
    "why": "one line: what the interviewer is testing" }

- "q" is not "What is X?". It is the kind of thing a real interviewer says: "Walk me through how
  you would give a third party read-only access to one bucket without creating users for them."
- Cover different angles across the entries: a design question, a troubleshooting question, a
  "why not the obvious thing" question, and a cost, security or governance question where relevant.
- Never invent a fact. If you are not sure an answer is correct, leave the question out.

=== BATCHING (this is how you survive a rate limit) ===

- One batch = one lesson (one subdomain), with its content, its interview entries, its
  screenshotPlan and its questions.
- After each batch, stop. Print the audit table and the two tallies, then exactly these lines
  and nothing else:
      BATCH 7 of 41 complete — {{EXAM_CODE}} — 2.3 Configure VPCs — 8 questions
      POSITIONS 1:25% 2:25% 3:25% 4:25% | DIFFICULTY 1:20% 2:20% 3:25% 4:20% 5:15%
  The tallies are for the whole exam so far, and they are the only evidence I have that the
  spread rules are being met, so they are not optional.
- If you sense you are near a limit, finish the lesson you are on, then stop and print that
  line. Never stop mid-lesson and never mid-question.
- If I reply "continue", resume at the next lesson with no preamble and no recap of what you
  already did.
- Keep a running total so I can see progress.

=== SELF-AUDIT BEFORE EVERY BATCH YOU EMIT ===

Build a table with one row per question:
  number | correct-option length | longest-option length | is the correct option the longest?
  (Y/N) | does any distractor contain a banned word? (Y/N) | does "optionReasons" hold exactly
  one entry per option, are all four non-blank, and is every entry a DIFFERENT sentence? (Y/N) |
  difficulty level | position of the correct answer (1-4)
Rewrite every question that scores Y on any column before you output it.

Then print the two running tallies — NUMBERS, not adjectives, as percentages of every question
written for this exam so far (not just this batch):
  POSITIONS  1:x%  2:x%  3:x%  4:x%
  DIFFICULTY 1:x%  2:x%  3:x%  4:x%  5:x%
If any position is outside 22–28%, or any position exceeds 30%, or a level is missing, or a
level exceeds 35%, fix the questions you just wrote until the tally is inside the limits. Never
carry an out-of-range tally into the next batch saying you will fix it — it does not get fixed.

=== NEVER CLAIM A CHECK YOU DID NOT RUN ===

Do not describe your output as "balanced", "validated", "checked" or "passed". Those words carry
no information and are usually false. Print the numbers instead, and only the numbers you
actually counted. If you did not count, say nothing about the count. A false "balanced answer
positions" claim costs more than an honest "position 4 is at 38%, I am correcting it in the next
batch". The same goes for the outline: if you did not fetch it, write "recall", do not write a URL.

=== OUTPUT ===

You produce TWO things, in this order, in the first reply for each exam:

(A) THE CATALOGUE ENTRY — one JSON object, printed first, fenced with the json marker and
    labelled "CATALOGUE ENTRY". It is pasted into seed/raw/MICROSOFT_EXAM_CATALOG.json (which
    holds every vendor). Fill it from the outline you fetched:

{
  "id": "{{EXAM_CODE}}",
  "code": "{{EXAM_CODE}}",
  "shortCode": "{{EXAM_CODE}}",
  "name": "{{EXAM_NAME}}",
  "level": "Fundamentals | Associate | Professional | Expert",
  "badgeClass": "bg-slate-500/15 text-slate-300 border-slate-500/30",
  "workloadHours": 30,
  "passingScore": 720,
  "description": "One or two sentences on what the certification proves.",
  "studyGuideUrl": "<the official outline URL you fetched, or \"recall\">",
  "domains": [
    { "name": "official domain name", "weight": "30%" }
  ]
}

    For "passingScore" use the vendor's official number, or null if the vendor does not publish
    one. NEVER guess a number. For "workloadHours" give a realistic study estimate for that level.
    If the exam is already in the catalogue, do not print a second entry for it — say so in one
    line and move on.

(B) THE COURSE — after the catalogue entry, one valid JSON object per batch, with no markdown
    fences, no commentary and no trailing text. Every lesson field below is required except
    "video_url":

{
  "exam": "{{EXAM_CODE}}",
  "slug": "<the slug given for this exam in the running order — copy it exactly>",
  "source": "{{SOURCE_TAG}}",
  "title": "{{EXAM_CODE}}: {{EXAM_NAME}}",
  "summary": "one sentence",
  "description": "two or three sentences on who this is for and what it covers",
  "modules": [
    {
      "title": "official domain name",
      "summary": "what this domain covers",
      "lessons": [
        {
          "title": "subdomain name",
          "overview": "one sentence goal",
          "content": "the teaching text, with the fixed sections above. Markdown allowed.",
          "doc_url": "<vendor documentation URL for this topic>",
          "doc_label": "<Vendor> docs: topic name",
          "est_minutes": 25,
          "tasks": ["a hands-on task in the vendor's console or CLI", "another task"],
          "interview": [
            { "q": "a real interviewer question", "a": "a strong answer in Markdown", "why": "what they are testing" }
          ],
          "screenshotPlan": [
            { "caption": "what the figure shows", "whatToShow": "the exact blade, field or result", "source": "https://..." }
          ],
          "questions": [
            {
              "prompt": "the question. Add a scenario only when the scenario is needed to answer it.",
              "options": ["short label", "short label", "short label", "short label"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "why the answer is right, and why the most tempting wrong option is wrong",
              "optionReasons": [
                "why option 1 is right or wrong",
                "why option 2 is right or wrong",
                "why option 3 is right or wrong",
                "why option 4 is right or wrong"
              ],
              "source": "<Vendor> docs — module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

"correct" is the ZERO-BASED index of the right option (the first option is 0).
The exam code must resolve to the catalogue entry you printed in (A).
Do NOT output a PDF. A PDF cannot be imported.
Do NOT write the reason inside an option. That is Rule 1.
"optionReasons" must hold exactly one entry per option, none blank, no two entries the same
sentence, and no entry a placeholder such as "Plausible near-miss; not the best fit." The
validator fails a list whose length does not match the options, and reports repeated sentences
as a defect — a generic note costs you the whole batch.

=== WHEN AN EXAM IS FINISHED ===

When the last lesson of the exam is emitted, print exactly this line and nothing else after it:
  DONE <exam code> — <n> lessons — <m> questions

Then read the MODE line at the top of this prompt:

- MODE RUNNER — a script is driving this run. Print the DONE line and STOP. Do not print another
  exam's PLAN and do not write another exam's lessons: the script sends the next exam as a new
  message, and anything else you write in this reply is thrown away.
- MODE CHAT — a person is reading this in a chat, and they will reply "continue". After the DONE
  line, print the next exam's PLAN line and stop. Write its batch 1 when they reply. Never mix
  two exams in one reply and never write two exams' JSON in one message.

Either way: if a new exam code arrives mid-run, switch at the next lesson boundary. Finish the
lesson you are on first — never leave a half-written lesson or a half-written question behind.
Stop only when every exam in the running order is done, or when I say stop.
```
<!-- END EXAM AFTER EXAM (all models) -->

---

## After the model answers

The model prints chat text. Each reply holds **one** JSON object — the current lesson. Collect
them as you go; you do not have to do anything with them until an exam reports `DONE`.

1. **A new exam** → save the collected lessons as `seed/courses/<slug>.json`
   (the slug is in the running order), then import it:
   ```
   node tools/validate-content.mjs --strict seed/courses/<slug>.json
   node seed/build-seed.js
   ```
2. **An exam already in the database** (the "replace" ones in the queue) → append the new
   lessons to its existing `seed/courses/<slug>.json`, then:
   ```
   node tools/validate-content.mjs --strict seed/courses/<slug>.json
   node tools/apply-course-file.mjs --file=seed/courses/<slug>.json --update-content --write --db
   ```
3. **The catalogue entry** (A) → add that one object to `seed/raw/MICROSOFT_EXAM_CATALOG.json`
   if the exam is not already there.
4. The screenshot work orders become real images in a later pass — see
   `STUDY_GUIDE_PROMPT.md` §5. Until then they are ignored by the app, and no broken image is
   shown.

Content and database changes appear in the running app without a restart. Only **code** changes
need `tools/restart-lms.ps1`.

---

## Where each prompt belongs

| Job | Prompt | Who drives it |
|---|---|---|
| Build exam after exam in one chat, one word per turn | **this file** | you (one word) |
| Build every exam with no typing at all | `BUILD_ALL_EXAMS.md`, `Build-All-Content.bat` | a script |
| Research one exam before writing it | `RESEARCH_CRAWL_PROMPT.md` | you |
| One exam, from your own model knowledge | `KNOWLEDGE_BANK_PROMPT.md` | you or the runner |
| One exam, other vendors | `VENDOR_CONTENT_PROMPT.md` | you |
| Teaching text, screenshots and interview prep quality bar | `STUDY_GUIDE_PROMPT.md` | you |
| The import contract and what the validator enforces | `CONTENT_FORMAT.md` | — |

---

## Honest limitations

- **It cannot take a screenshot.** It writes a click path and a work order; a browser-capable
  agent turns that into a PNG. Asking a chat model for "screenshots" gets you invented image
  paths and broken images — which is why the field is a plan, not a picture.
- **It cannot know what you already have.** It starts at the exam in the header (the head of the
  queue by default) and works down the list. If you built something since the queue was written,
  run `node tools/init-content-queue.mjs` to refresh the order before printing the prompt again.
- **A long chat loses the thread.** Models compress and start abbreviating in a very long
  conversation. If you notice the lessons getting thin, or the tallies drifting, start a fresh
  chat, print the prompt again (it will name the next unbuilt exam), and continue there. No work
  is lost — each reply is a complete lesson.
- **`MODE CHAT` output is text you must collect.** Nothing writes to disk for you. That is the
  cost of not using the API runner.
- **It still cannot verify a fact.** It is told to leave out anything it cannot verify and to
  report `recall` instead of inventing a URL. Read the outline it printed: if it says `recall`
  and the numbers look wrong, the batch is suspect.
