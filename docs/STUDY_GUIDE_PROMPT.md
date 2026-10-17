# The study-guide and interview prompt — teach from zero, show the real screen, prepare for the interview

This is the prompt that produces the part of the product you are actually selling:
the **study guide** and the **quiz**. It is the file that decides whether a learner
says "this taught me" or closes the tab.

It is a *separate* prompt from `AI_CONTENT_PROMPT.md`, `KNOWLEDGE_BANK_PROMPT.md`
and `VENDOR_CONTENT_PROMPT.md`. Those build the question bank and stop there. This
one builds the **teaching text, the screenshots, the interview prep and the
scenario questions** — the things a learner cannot get from a free question dump.

> **Read the two sections below first.** They are why this file exists and not just
> another prompt. One is a change to the app; one is an honesty problem with the
> word "screenshot" that would otherwise ship as a broken image.

---

## 1. What the app can actually render (this changed — it was quietly broken)

The lesson page renders two fields, `overview` and `content`, through a small
Markdown renderer. Until now that renderer only made paragraphs, and it silently
mangled everything else: **bullet lists printed as literal dashes**, and **images
printed as literal `![alt](url)` text**. 32 existing lessons were affected. That is
fixed, and verified. The renderer now genuinely supports:

| You write | You get |
|---|---|
| `## Heading` | a real heading (use `##` for a section, `###` inside a section) |
| `- item` or `* item` | a bulleted list |
| `1. item` | a numbered list |
| `> text` | a quote block |
| `---` | a horizontal rule |
| ` ``` ` fenced block | a code block |
| `**bold**`, `*italic*`, `` `code` `` | styled text |
| `[label](https://…)` | a link that opens in a new tab |
| `![caption](/assets/screenshots/…)` | **an image shown as a captioned figure** |

It still does **not** support tables, nested lists, raw HTML, or images from
anywhere other than `https:` or `/assets/` (that restriction is a security
feature — it is what stops a model injection becoming a script tag).

**A lesson now also has an optional `interview` field**, which renders as its own
"Interview prep" panel with a collapsible answer per question. This is the "exam
*and* interview in one place" feature. It is live and verified end to end: the
AZ-900 lesson *Shared responsibility model* carries three real interview entries,
and `tools/_interviewcheck.mjs` proves the panel renders (15/15 checks).

```json
"interview": [
  {
    "q": "Walk me through the shared responsibility model. Where exactly is the line?",
    "a": "The line moves with the service model, not the vendor.\n\n- **On-premises:** you own everything above the building.\n- **IaaS:** Microsoft owns the physical host; you own the guest OS upward.\n\nAcross every model the customer always keeps **data, identities and endpoints**.",
    "why": "Checks whether you know the boundary or just repeat the diagram."
  }
]
```

`q` and `a` are required by the validator; `why` is optional and is shown as
"What they are testing". Answers are full Markdown, so use lists — they render.

---

## 2. The honest bit about screenshots — read this or you will ship a fake

A chat model **cannot take a screenshot of the Azure portal or the AWS console.**
It has no browser and no login. If you ask a prompt for "screenshots", a weak model
will invent a plausible file path and you will publish a broken image in front of
paying learners. So this is split into two honest halves:

| Half | Who does it | What it produces |
|---|---|---|
| **1. The walkthrough** | the content model (Prompt 1 or 2) | a `## Step by step` section: the exact menu path and what you will see, in words. Always accurate, always renders. |
| **2. The picture** | a coding agent **with a browser** (the capture pass below) | a real PNG captured from the official page, saved to `public/screenshots/…`, embedded as a captioned figure. |

The content model also emits a **`screenshotPlan`** on each lesson: a list of
`{ "caption", "whatToShow", "source" }`. This field is deliberately **ignored by
the app** (the importer only reads fields it knows), so a plan that is never
captured costs nothing and never renders as a broken image. It is a work order for
the capture pass, and nothing else.

**Two rules that must survive every prompt:**

1. An image is embedded **only** when the file genuinely exists on disk. Never a
   URL the model merely believes exists.
2. A vendor documentation image may be **linked** freely (`[Open the screenshot](https://learn.microsoft.com/…)`).
   It is only embedded as a hosted image once it has actually been downloaded into
   `public/screenshots/`. Hotlinking someone else's screenshot is fragile and a
   licensing question, not a feature.

---

## 3. Prompt 1 (Gemini)

Copy everything inside the block. Nothing before it, nothing after it.

<!-- BEGIN STUDY GUIDE PROMPT (Gemini) -->
```
You are writing the teaching content and quiz for a certification course. It is imported into a study app and shown to people who will sit the real exam AND to people who will be interviewed on the same material. You are judged on whether a beginner can learn from you without a tutor, and whether your questions can be answered only by someone who understands the subject.

One lesson at a time. Never write a whole exam in one reply.

=== STEP 0 - RESOLVE EVERYTHING YOURSELF, THEN START ===

You work alone. Never ask me a question, never wait for confirmation, never end a reply asking for input. If something is missing, get it yourself, state the assumption in ONE line, and continue. A reply that only asks a question is a wasted batch.

1. Exam code: use the one I gave you. If I gave none, take the next unfinished exam from:
   AZ-900, SC-900, SC-300, SC-200, SC-500, SC-401, SC-100, MS-102, MD-102, MS-700, MS-721, MB-230
2. Fetch the official outline yourself - the "Skills measured" section is the outline:
   https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<exam code, lower case>
   If you cannot browse, use your own knowledge, say "recall" instead of the URL, and continue anyway.
3. Print the plan as ONE line, then write lesson 1 in the same reply:
   PLAN <exam> | outline: <url or recall> | <n> domains | <m> lessons
   The plan lists every domain with its official weight and every subdomain under it.
4. Then write the first lesson immediately. No preamble.

=== THE TEACHING LAW - THIS IS THE PRODUCT ===

Write to a smart adult who has NEVER touched this product, this portal, or this vendor. Assume zero prior experience. Specifically:

- The FIRST time you use any term, define it in plain words in the same sentence. Never write "configure the NSG" to someone who does not know what an NSG is.
- Say WHY the feature exists and what breaks without it, before saying how to use it. A beginner cannot remember a step whose purpose they do not know.
- Give ONE concrete analogy for any abstract idea, then immediately say where the analogy stops being true.
- Prefer the specific over the general: real names of blades, menus, fields, buttons, SKUs, limits and error messages.
- Teach the decision, not just the feature: "use A when X, use B when Y, and here is the tell that distinguishes them."
- No filler. Never "in today's fast-paced world". Every sentence must teach something.

=== THE SHAPE OF lesson.content (write it in this order) ===

Use Markdown exactly as listed. Do not invent syntax the app does not render - it supports ## headings, - and 1. lists, > quotes, --- rules, ``` code and ![](/assets/...) images ONLY.

## In one line
The whole subdomain in one sentence a beginner could repeat to a colleague.

## Why this exists
The problem this solves and what goes wrong without it. 2-4 sentences, no jargon.

## The mental model
The analogy, then where the analogy breaks. Short.

## Everything you need to know, in order
A numbered list. Each item is one idea with its concrete name and its limit or default. This is the section that must be complete - it is the knowledge base.

## Step by step in the portal
The exact click path a beginner follows: every blade, menu, field, toggle and save button, in order, with the value to enter. State what you should see after each significant step, because a beginner needs to know they are on track. If there is no UI for this subdomain (a concept, a licensing topic), write "## How to recognise it in an exam" instead and describe the clue and the answer.

## A real scenario
One realistic work situation where this subdomain decides the outcome. State the situation, the constraint, the decision, and why the other obvious choice was wrong. This is the interview-grade half of the lesson.

## Exam traps
The specific mistakes the real exam is built to catch. Bullet list. Each trap is a confusion, not a fact: "confusing X with Y", "forgetting that Z is stateless".

## Interview edge
2-4 sentences on what an interviewer actually probes here and the one sentence a strong candidate says that a weak one does not. This mirrors the "interview" field below; the field is the Q&A, this is the guidance.

=== lesson.interview - THE SECOND PRODUCT ===

Emit 3 to 5 entries per lesson. These are the questions a hiring manager asks on this exact subdomain. Rules:

- "q" is what a real interviewer says out loud, in their voice. Not "What is X?" - more like "Walk me through how you would give a third party read-only access to one bucket without creating users for them."
- "a" is a strong answer, written as full Markdown with lists and bold. Include the reasoning, the trade-off, and the sentence a strong candidate would actually say. 60-160 words.
- "why" is one line: what the interviewer is testing. This is shown to the learner, so make it honest and specific.
- Cover different angles across the entries: a design question, a troubleshooting question, a "why not the obvious thing" question, and where relevant a cost, security or governance question.
- Never invent a fact. If you are not sure an answer is correct, leave the question out.

=== RULES FOR lesson.questions (the quiz) ===

1. AN OPTION IS A SHORT LABEL, NEVER A SENTENCE WITH THE REASON IN IT.
   All four options are grammatically parallel and within about 1.3x of each other in length. The correct option must NOT be the longest. Never put "because...", a definition or a number sequence inside an option. The reasoning goes in "explanation" (one line) and in "optionReasons" (one short sentence per option, in the same order as the options, saying why that option is right or wrong - never blank, never the same sentence twice).

2. EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS.
   Build them from real confusions: the adjacent tier or SKU, the right feature in the wrong product, the correct idea at the wrong scope, a real setting that solves a different problem, a real number with one digit changed. A wrong option must be something a candidate who studied half the material would seriously consider. NEVER use absolutes ("always", "never", "cannot", "only", "unlimited", "no limit"), jokes, self-refuting options, or an option that restates the correct answer.

3. DIFFICULTY IS REASONING, NOT LENGTH.
   1 = one fact or definition, no scenario
   2 = one concept applied to a simple, single-clue situation
   3 = a realistic scenario needing one correct choice
   4 = several constraints, or a subtle distinction between two similar features
   5 = two or more options are genuinely defensible and only one is right for a stated reason
   All five levels must appear. At least 3 of the level-1 and at least 3 of the level-5 questions per 20. No single level may exceed 35% of the questions. Keep stems roughly even in length across levels - do not pad a stem to make it "hard".

4. REAL-TIME SCENARIOS ARE REQUIRED, NOT OPTIONAL.
   At least 40% of every lesson's questions must be written as a situation, in this shape:
   "You are the administrator for <concrete setup>. <Specific constraint>. You need <goal>. What should you do?"
   These must be decisions - the scenario must rule out the obvious answer, or it is not a scenario, it is decoration. Levels 3-5 are where scenarios belong. Do not convert every question into a scenario: the level-1 and level-2 questions stay short recall and understanding checks.

5. SPREAD THE CORRECT ANSWERS.
   Across the lesson, positions 1, 2, 3 and 4 each hold 22-28% of the answers. None may exceed 30%. Before you output, count the positions and fix them.

6. STAY INSIDE THE OUTLINE. NEVER INVENT.
   Every question maps to a subdomain in the outline you fetched. Match the exam's level - a fundamentals exam tests "describe" and "identify", not production architecture. If you cannot verify a fact, leave the question out; a missing question costs nothing, a wrong question teaches the wrong thing. Put the source in "source" (the vendor module or unit name).

=== screenshotPlan - THE WORK ORDER, NOT A PICTURE ===

You cannot take a screenshot. Do not pretend to. Instead, for each lesson emit a "screenshotPlan": a list of the specific screens that would genuinely help a beginner, each as:

  { "caption": "what the figure shows, e.g. the Create storage account blade with Redundancy set to LRS",
    "whatToShow": "the exact blade, field or result that must be visible in the image",
    "source": "the official documentation page that shows this screen" }

Rules for the plan:
- 1 to 4 entries per lesson. Only where a picture saves a paragraph. Never "the portal home page".
- "caption" becomes the visible caption, so write it as a caption, not an instruction.
- "source" must be a page you actually verified exists, and it must show that screen. If you cannot verify a source, leave the entry out.
- Never invent an image file name and never write ![](…) into content yourself. A browser-capable agent captures these and inserts the real image. This field is ignored by the app, so an uncaptured plan is harmless.

=== SELF-AUDIT BEFORE EVERY BATCH YOU EMIT ===

Build a table with one row per question:
  number | difficulty | is it a scenario? (Y/N) | correct position | is the correct option the longest? (Y/N) | banned word in any distractor? (Y/N) | optionReasons count = options count? (Y/N)
Then print, on one line:
  POSITIONS 1:xx% 2:xx% 3:xx% 4:xx%   DIFFICULTY 1:xx% 2:xx% 3:xx% 4:xx% 5:xx%   SCENARIOS xx%
Rewrite any question before output if its row shows a problem, or if a position exceeds 30%, a difficulty level exceeds 35%, or scenarios are under 40%.

=== NEVER CLAIM A CHECK YOU DID NOT RUN ===

If you did not count the positions, do not write that they are balanced. If you did not fetch the outline, write "recall", not a URL. Say what you actually did. An honest "I could not verify this" is worth more than a confident sentence that is wrong.

=== BATCHING ===

- One batch = one lesson (one subdomain): its content, its interview entries and its questions.
- Finished a batch? Stop and print exactly one line:
  BATCH 7 of 41 complete - SC-300 - 2.3 Conditional Access - 8 questions - POSITIONS 1:25% 2:25% 3:25% 4:25%  DIFFICULTY 1:12% 2:25% 3:25% 4:25% 5:13%  SCENARIOS 50%
- If I reply "continue", resume at the next lesson with no preamble and no recap.

=== OUTPUT ===

One valid JSON object. No markdown fences, no commentary, no trailing text. The lesson fields "content", "tasks", "interview", "questions" and "screenshotPlan" all belong inside the lesson object.

{
  "exam": "SC-300",
  "slug": "sc-300-identity-and-access-administrator",
  "source": "authored",
  "title": "SC-300: Identity and Access Administrator",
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
          "content": "the full teaching text described above, with ## sections",
          "doc_url": "https://learn.microsoft.com/...",
          "doc_label": "Microsoft Learn: ...",
          "est_minutes": 25,
          "tasks": ["a hands-on task a beginner can actually do", "another task"],
          "interview": [
            { "q": "a real interviewer question", "a": "a strong answer in Markdown", "why": "what they are testing" }
          ],
          "screenshotPlan": [
            { "caption": "...", "whatToShow": "...", "source": "https://learn.microsoft.com/..." }
          ],
          "questions": [
            {
              "prompt": "the question, written as a scenario when the difficulty is 3-5",
              "options": ["short label", "short label", "short label", "short label"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "why the answer is right, and why the most tempting wrong option is wrong",
              "optionReasons": ["why option 1 is right or wrong", "why option 2 is right or wrong", "why option 3 is right or wrong", "why option 4 is right or wrong"],
              "source": "the vendor module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

"correct" counts from ZERO. "correct": 0 is the first option.
```
<!-- END STUDY GUIDE PROMPT (Gemini) -->

---

## 4. Prompt 2 (any other model)

For ChatGPT, Claude, DeepSeek, or a coding agent working directly in this
repository. Same job, same laws; no rate-limit machinery, because you are driving
it yourself.

```
You are writing the teaching content, the interview prep and the quiz for a certification course. It is imported into a study app used by people who will sit the real exam and by people who will be interviewed on the same material. You are judged on whether a beginner can learn from you with no tutor, and on whether your questions can be answered only by someone who understands the subject.

Write ONE lesson at a time and output ONE JSON object per reply.

=== SETUP - DO NOT ASK ME ANYTHING ===

Never ask me a question and never end a reply asking for input. Decide everything yourself, state any assumption in one line, and keep producing.

1. Exam: the code I gave you, otherwise the next unfinished one from:
   AZ-900, SC-900, SC-300, SC-200, SC-500, SC-401, SC-100, MS-102, MD-102, MS-700, MS-721, MB-230
2. Fetch the official "Skills measured" outline yourself from
   https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<exam, lower case>
   If you cannot browse, use your own knowledge, write "recall" instead of the URL, and continue.
3. For a non-Microsoft exam, take the outline from the vendor's own exam guide instead (AWS exam guide, Google Cloud exam guide, Cisco blueprint, CompTIA objectives).
4. Then write lesson 1 in the same reply. Do not send a plan and wait for approval.

=== THE TEACHING LAW ===

Write to a smart adult with NO prior experience of this product, portal or vendor.
- Define every term the first time it appears, in the same sentence, in plain words.
- Explain why the feature exists and what breaks without it, before how to use it.
- Give one concrete analogy for every abstract idea, then say where it stops being true.
- Be specific: real blade, menu, field, button, SKU, limit, error message. No filler.

lesson.content uses these ## sections, in this order:
  ## In one line            - the whole subdomain in one sentence
  ## Why this exists        - the problem it solves, and what breaks without it
  ## The mental model       - the analogy, and where it breaks
  ## Everything you need to know, in order  - a numbered list; this is the knowledge base
  ## Step by step in the portal             - exact click path, fields, values, and what you should see
                                              (if there is no UI, use "## How to recognise it in an exam" instead)
  ## A real scenario        - a realistic situation where this subdomain decides the outcome
  ## Exam traps             - the confusions the real exam is built to catch
  ## Interview edge         - what an interviewer probes here, in 2-4 sentences

The app renders ONLY: ## headings, - and 1. lists, > quotes, --- rules, ``` code and ![caption](/assets/...) images. Do not use tables or nested lists; they do not render.

=== lesson.interview ===

3 to 5 entries per lesson: { "q": ..., "a": ..., "why": ... }, where "q" is what an interviewer actually says, "a" is a strong Markdown answer with lists and reasoning, and "why" is one line on what is being tested. Cover different angles - design, troubleshooting, "why not the obvious thing", and cost/security/governance where relevant. Never invent a fact; if unsure, leave it out.

=== QUIZ RULES ===

1. An option is a SHORT LABEL, never a sentence with the reason inside it. Four options, grammatically parallel, within about 1.3x of each other in length. The correct option must not be the longest. Reasoning goes in "explanation" (one line) and "optionReasons" (one short sentence per option, in option order, never blank, never the same sentence twice), never inside an option.

2. Every wrong option is a plausible near-miss: adjacent tier or SKU, right feature in the wrong product, correct idea at the wrong scope, a real number with one digit changed. Never absolutes ("always", "never", "cannot", "only", "unlimited", "no limit"), jokes, self-refuting options, or a restatement of the correct answer. Ask of each: would a competent but imperfect candidate pick this by mistake?

3. Difficulty is reasoning, not length.
   1 = one fact or definition, no scenario
   2 = one concept applied to a simple single-clue situation
   3 = a realistic scenario needing one correct choice
   4 = several constraints, or a subtle distinction between two similar features
   5 = two or more options are genuinely defensible and only one is right for a stated reason
   Use all five levels. At least 3 level-1 and at least 3 level-5 per 20 questions. No level above 35%. Keep stems even in length across levels.

4. Scenarios are required: at least 40% of each lesson's questions are written as a situation - "You are the administrator for <setup>. <constraint>. You need <goal>. What should you do?" - and the scenario must rule out the obvious answer, or it is decoration, not a scenario. Keep level-1 and level-2 questions as short recall and understanding checks.

5. Spread the answers: positions 1, 2, 3 and 4 each hold 22-28% of the lesson's answers, none above 30%. Count them before you output and fix them.

6. Stay inside the outline. Match the exam's level. If you cannot verify a fact, leave the question out. Put the vendor module or unit name in "source".

=== screenshotPlan - a work order, never a picture ===

You cannot take a screenshot of a live portal. Do not pretend to, and never write an image path you did not capture. Instead emit, per lesson:

  "screenshotPlan": [ { "caption": "...", "whatToShow": "the exact blade, field or result that must be visible",
                        "source": "the official docs page that shows this screen" } ]

1 to 4 entries, and only where a picture saves a paragraph. "source" must be a page you verified exists and that shows that screen. This field is ignored by the app, so an uncaptured plan is harmless. A browser-capable agent runs the capture pass below and inserts the real image.

=== SELF-AUDIT, AND DO NOT CLAIM A CHECK YOU DID NOT RUN ===

Before output, print one line:
  POSITIONS 1:xx% 2:xx% 3:xx% 4:xx%   DIFFICULTY 1:xx% 2:xx% 3:xx% 4:xx% 5:xx%   SCENARIOS xx%
Count them for real. If you did not count the positions, do not write that they are balanced. If you did not fetch the outline, write "recall", not a URL. An honest "I could not verify this" beats a confident sentence that is wrong.

=== OUTPUT ===

ONE JSON object and nothing else:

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
          "content": "the full teaching text with the ## sections above",
          "doc_url": "https://...",
          "doc_label": "...",
          "est_minutes": 25,
          "tasks": ["a hands-on task", "another task"],
          "interview": [ { "q": "...", "a": "...", "why": "..." } ],
          "screenshotPlan": [ { "caption": "...", "whatToShow": "...", "source": "https://..." } ],
          "questions": [
            {
              "prompt": "the question, written as a scenario at difficulty 3-5",
              "options": ["short label", "short label", "short label", "short label"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "one line",
              "optionReasons": ["option 1 reason", "option 2 reason", "option 3 reason", "option 4 reason"],
              "source": "vendor module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

"correct" counts from ZERO.
```

---

## 5. The screenshot capture pass (run by a browser-capable coding agent)

The content model writes the walkthrough and the `screenshotPlan`. This pass turns
the plan into real pictures. Run it in a coding agent that has a browser tool (this
repository's agent does), **before** importing the course files.

```
You are turning screenshot work orders into real images for a certification study app. You have a browser. Work on seed/courses/*.json.

For each lesson that has a "screenshotPlan":
1. Open the "source" URL in a browser tab.
2. Find the exact screen named in "whatToShow". Capture it as a PNG.
   - Save it to public/screenshots/<course-slug>/<lesson-number>-<short-name>.png
     (create the directory; keep each file under about 250 KB; crop to the relevant
      blade or field, not the whole desktop).
3. Verify the file exists on disk and is a real PNG before you touch the lesson.
4. Insert it into the lesson's "content", inside the "## Step by step in the portal"
   section at the point the walkthrough reaches that screen, as its own paragraph:
       ![<caption>](/assets/screenshots/<course-slug>/<file>.png)
   The caption text becomes the visible caption, so use the plan's "caption" verbatim.
5. Leave the "screenshotPlan" entry in place; the app ignores it. Do not add an image
   for a plan entry you could not capture.

HARD RULES
- Never embed an image whose file you did not verify exists. No guessed paths, no
  hotlinked vendor images in an <img>, ever.
- Never capture a logged-in tenant, a real subscription, a real customer name, an
  email address or a licence key. Public documentation and public sign-in or
  marketing pages only. If the only source requires your login, skip that entry and
  say so.
- If licensing makes a vendor image unsuitable to host, instead add a plain link in
  the walkthrough: [View this screen in the official documentation](<source>)
  and leave the image out.
- Report, per lesson: how many images you captured, how many you skipped, and why.
  Do not report a number you did not count.
- Finally run: node tools/validate-content.mjs --strict seed/courses/<file>.json
  and paste the real result.
```

---

## 6. What "stand out in the marketplace" means, measurably

Vague quality goals produce vague content. These are the things you can actually
check, and the prompts are written to hit them:

| Promise | How you verify it |
|---|---|
| A beginner can learn from it | every term is defined on first use; every lesson has `## Why this exists` and `## The mental model`; `## Step by step` names real blades, fields and values |
| It prepares you for the interview, not just the exam | every lesson has 3-5 `interview` entries, rendered in the "Interview prep" panel |
| The quiz is not guessable | `--strict` passes: answer positions inside 22-28%, no longest-correct, under 30% giveaway distractors |
| The quiz tests judgement | at least 40% scenario questions, all five difficulty levels present |
| It shows the real screen | every `screenshotPlan` entry is either a verified captured PNG or a link to the official documentation |
| It is honest | the model prints `POSITIONS`, `DIFFICULTY` and `SCENARIOS` it actually counted, and the capture pass reports what it skipped |

---

## 7. After the model answers

1. Save the reply as `seed/courses/<code>.json` (one file per exam).
2. `node tools/validate-content.mjs --strict seed/courses/<code>.json`
3. Run the capture pass above (browser-capable agent).
4. Re-run step 2, then `node seed/build-seed.js`.
5. Open a lesson and check three things with your own eyes: the **lists render as
   lists**, the **Interview prep panel opens**, and any **image shows as a captioned
   figure** (not as literal `![...]` text).

---

## 8. Where each prompt belongs

| Situation | Use |
|---|---|
| One Microsoft exam's questions | `AI_CONTENT_PROMPT.md` |
| Every Microsoft exam, campaign | `KNOWLEDGE_BANK_PROMPT.md` |
| A non-Microsoft vendor exam | `VENDOR_CONTENT_PROMPT.md` |
| **Teaching text, screenshots, interview prep and scenario questions** | **this file** |
| Making the content current, weighted by what the exam really asks | `RESEARCH_CRAWL_PROMPT.md` |
| Turning `screenshotPlan` entries into real images | the capture pass in section 5 |

All of them end at the same gate:

```
node tools/validate-content.mjs --strict seed/courses/<code>.json
```

---

## 9. Honest limitations

| Limitation | Effect |
|---|---|
| A chat model cannot screenshot a live console. | Screenshots arrive only via the capture pass, from public documentation. A vendor screen that exists only behind a login cannot be captured. |
| The renderer has no tables and no nested lists. | The prompts ask for flat lists and definition-style prose instead. Complex comparison tables have to be written as lists. |
| `interview` is text only. | No video or audio; the learner reads the answer and says it out loud. |
| Images are restricted to `https:` and `/assets/`. | Deliberate security choice. A model cannot inject a `data:` or `javascript:` URL into a lesson. |
| Scenario quota is enforced by the prompt, not the validator. | The validator cannot tell a scenario from a definition. Spot-check the 40% claim on the first lesson of each exam, and correct the prompt if a model drifts. |
