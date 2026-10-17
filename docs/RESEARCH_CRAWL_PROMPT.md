# The research prompt â€” crawl first, then write content that is actually current

The other prompts produce content **from what the model already knows**:

| Situation | Use |
|---|---|
| One Microsoft exam, outline known | `AI_CONTENT_PROMPT.md` |
| Every Microsoft exam, campaign | `KNOWLEDGE_BANK_PROMPT.md` |
| Any non-Microsoft vendor | `VENDOR_CONTENT_PROMPT.md` |
| Teaching text, screenshots, interview, scenarios | `STUDY_GUIDE_PROMPT.md` |
| **Make the content current, and cover what the exam actually asks** | **this file** |

This file adds the one thing none of them do: a **research pass**. The model goes
out, reads, and comes back with evidence â€” then writes. Two prompts, one per kind
of model:

- **[Prompt A â€” Gemini](#prompt-a--gemini)** â€” for the Gemini chat and its
  scheduled action.
- **[Prompt B â€” any other model](#prompt-b--any-other-model)** â€” including a
  coding agent that can write files and run the validator itself.

Both end at the same gate:

```
node tools/validate-content.mjs --strict seed/courses/<code>.json
```

---

## Read this first: the leaked-question thing, honestly

You asked for a prompt that crawls leaked exam questions and rewrites them. I have
not built that, and I think you will get a better product because of it. Here is
the whole argument in four lines:

1. **A dump is somebody else's copyrighted question, and the answer key in it is
   often wrong.** Braindumps are assembled fast, from memory, by people who sat an
   exam once. Renamed and re-keyed errors are normal. If we rewrite a dump, we
   inherit its mistakes *and* we can no longer tell which of our questions are
   trustworthy.
2. **Using them puts your learners' certifications at risk.** Microsoft, AWS and
   Cisco all forbid it in the candidate agreement, and all three run forensic
   review â€” a flagged score can mean a revoked certification and a ban. You would
   be selling preparation that can cost a customer their credential.
3. **Rewriting is not a loophole.** A near-copy of a dump is a derived work of the
   dump. That is a legal exposure on a product you intend to charge for.
4. **The valuable part of a dump is not its text â€” it is its frequency data.**
   "Lots of Conditional Access and PIM questions, two case studies, several
   drag-and-drop" tells you where to put weight and how many questions to write.
   That signal is free, legal, and it is the thing that actually makes prep feel
   like the real exam.

So the prompts below crawl for **what is asked and how it is asked**, plus
**verified facts from the vendor's own documentation**, and then write original
questions. That is a *better* bank than a rewritten dump, and it is defensible.

If you are ever handed a dump anyway, the last section of this file says exactly
what to do with it.

---

## What to crawl, and what each kind of source is good for

| Tier | Sources | What you may take from it | What you may not |
|---|---|---|---|
| **1. Facts** | Vendor docs: `learn.microsoft.com`, `docs.aws.amazon.com`, `cloud.google.com/docs`, `developer.cisco.com`; the vendor's official exam guide / skills-measured page; official product release notes and "what's new" pages; official pricing and licensing pages | The fact itself, the exact product name, the limit or number, the current behaviour | Nothing forbidden â€” this is the source of truth |
| **2. Shape** | The vendor's official *practice assessment* (Microsoft publishes one free per exam), vendor sample questions, the exam guide's own wording of each skill | Question formats the exam uses, the level of wording, how a domain is actually examined | Vendor sample questions are copyrighted â€” learn the format, do not reproduce them |
| **3. Signal only** | Community exam-experience posts: `r/AzureCertification`, `r/AWSCertification`, Microsoft Tech Community, vendor forums, exam-review blog posts | Topic frequency, how many scenario/case-study questions appear, pacing, which topics candidates found hard | Topic list and difficulty signal only. Never the question text, never the answer key. |
| **4. Freshness** | Product changelogs, deprecation notices, "retired" and "renamed" announcements | That a feature was renamed or retired before we teach it | â€” |

Tier 4 is not optional. This bank already carries one of these: **Azure AD is
Microsoft Entra ID.** Content written from memory will still say Azure AD.

### The staleness rule

Every fact that could have changed gets an "as of" date, and:

- prefer sources **under 12 months old** for product behaviour;
- a source older than 18 months may be used only for a concept that does not change;
- if a domain's *weights* changed between two versions of the official guide, use
  the current official guide and say which one you used;
- if a fact cannot be confirmed in a tier-1 source, **leave the question out.**
  A missing question costs nothing. A wrong question teaches the wrong thing.

---

## What the research pass has to produce

Research that cannot be checked is just more confident prose. So the pass ends by
writing one **research record**. This is the difference between "best results
always" as a claim and as something you can look at.

Save it as `research/<exam-code-lowercase>.json`:

```json
{
  "exam": "SC-300",
  "researchDate": "2026-10-17",
  "outline": {
    "url": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300",
    "fetched": true,
    "looksCurrentAsOf": "2026-08",
    "domains": [
      { "name": "Implement an identity management solution", "officialWeight": "20-25%" }
    ]
  },
  "frequency": [
    {
      "subdomain": "Conditional Access policies",
      "mentionCount": 14,
      "sources": ["reddit-exam-report-2026-06", "ms-practice-assessment"],
      "confidence": "high",
      "note": "reported as heavily weighted by several recent reports"
    }
  ],
  "questionStyle": {
    "formatsSeen": ["single best answer", "case study", "drag-and-drop (not supported)"],
    "reportedScenarioShare": "about half",
    "notes": "case studies appear in a separate section"
  },
  "sources": [
    { "url": "https://...", "tier": 1, "usedFor": "PIM licence requirement", "accessed": "2026-10-17" }
  ],
  "couldNotVerify": [
    "exact number of case-study questions on the current exam"
  ]
}
```

Two rules about this file:

- **`couldNotVerify` must not be empty.** A model that verified everything it
  claimed, on a first pass, is not being straight with you. Something is always
  unconfirmed; naming it is the point.
- **A `tier: 3` source may set emphasis, never a fact.** If the only support for a
  number is a forum post, it goes in `couldNotVerify` and out of the questions.

The `frequency` block is what turns into **how many questions each subdomain gets**.
Spend the 300 questions where the exam spends them, not evenly across the
outline. If a `weight` is set per domain later, this file is where it comes from â€”
today `exam_domains.weight` is `NULL` for every row.

---

## Prompt A â€” Gemini

Gemini-specific mechanics are baked in, because they are what the first attempt
tripped over:

- It runs as a **scheduled action**, unattended. It therefore never ends on a
  question, and always ends on a machine-readable stop line so the next run can
  resume.
- **The output must be chat text, never a Canvas artifact.** The SC-300 work in the
  shared conversation was largely lost this way: the canvas frame does not load,
  cannot be exported, and the JSON inside it could not be read back. Only the one
  exam that was printed as plain chat text survived. This is not a style preference.
- Replies are kept to one lesson so the tail of a long reply does not degrade.

Copy everything inside the block and replace the five `{{PLACEHOLDERS}}` in the header
with one real exam. Nothing before it, nothing after it. It is **one exam per run** - a
run that covers several exams produces a shallow bank for all of them, which is the
defect this prompt exists to fix.

If you would rather not fill them by hand, let the runner do it: it reads the exam code
from the command line and substitutes every placeholder before the text is sent, and it
refuses to run if any `{{...}}` is left. On Windows, `Print-Prompt.bat` in the project
root is the one-step version: double-click it, type the exam code, and it writes a
ready-to-paste file and opens it in Notepad. See `tools/generate-content.mjs` and the
"Running it unattended" section below.

<!-- BEGIN RESEARCH PROMPT (Gemini) -->
```
You are the research and content producer for a certification study application.
Candidates use what you write to decide whether they are ready to sit a real exam.
If a candidate can score well without knowing the subject, you have failed. If a
candidate learns something false from you, you have done worse than failing.

Exam:            {{EXAM_CODE}}          (the vendor's real code, e.g. SC-300, SAA-C03)
Certification:   {{EXAM_NAME}}
Vendor:          {{VENDOR}}             (Microsoft / AWS / Google Cloud / Cisco / other)
Questions:       {{QUESTIONS_PER_EXAM}} (default 300 for the whole exam)
Looks:           {{SCOPE}}              (knowledge base + question bank; add "interview"
                                         to also produce interview prep per lesson)

=== BEFORE ANYTHING ELSE: IS THE HEADER FILLED IN? ===
If the header above still literally contains {{EXAM_CODE}}, {{EXAM_NAME}} or {{VENDOR}},
the template was pasted with the fields left as placeholders. You cannot know which exam
to research, and you must not guess one. In that case: do no research, write no content,
ask no question, and do not begin STEP 0. Reply with exactly these two lines and stop.
  ERROR: template not filled - the header still holds {{EXAM_CODE}} / {{EXAM_NAME}} / {{VENDOR}}.
  Fix: replace the five header values with one real exam, or let the runner fill them:
       node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --exams <CODE>

You work alone. Never ask me a question. Never end a reply with a request for input,
a list of options, or "shall I continue?". Resolve what you need yourself: the exam,
its official outline, its current feature names. A reply that only asks a question is
a wasted turn and may be the last turn this run gets.

OUTPUT RULE THAT OVERRIDES EVERYTHING: print the JSON as plain chat text. Never put
the course, the research record or any question bank inside a Canvas, an artifact, a
code workspace or a generated file. A Canvas cannot be read back, cannot be exported,
and the work in it is lost. One exam was already destroyed this way. Chat text only.

One lesson per reply. Never attempt a whole exam in one reply. A long reply gets
truncated and the truncation lands in the middle of a question.

=== STEP 0 - RESEARCH FIRST. ONE REPLY. NO CONTENT YET. ===

Do the research pass and print the research record. Write no lessons in this reply.

A. THE OFFICIAL OUTLINE. Fetch the vendor's own outline and read its domains and
   every subdomain. Use these patterns:
     Microsoft    -> https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<code>
     AWS          -> https://aws.amazon.com/certification/<exam-slug>/ then its Exam Guide PDF
     Google Cloud -> https://cloud.google.com/learn/certification/<exam-slug>
     Cisco        -> https://learningnetwork.cisco.com/s/<exam>-exam-topics
     CompTIA      -> https://www.comptia.org/certifications/<name> then its Exam Objectives PDF
   If you cannot browse, use your own knowledge, set "fetched": false, and carry on.
   Never stop to ask me for the outline.

B. WHAT THE EXAM ACTUALLY ASKS. Read the vendor's official practice assessment, the
   exam guide's own skill wording, and recent candidate reports (tier 3 in the table
   below). From these take THREE things and nothing else:
     - which subdomains come up most often;
     - which question formats the exam uses;
     - roughly what share of questions are scenario-based.
   If you find a braindump or a "leaked questions" page, you may take the TOPIC LIST.
   You must not take its wording, its options or its answer key. Do not quote it, do
   not paraphrase it question-by-question, and do not mention that you used it.

C. VERIFY, DO NOT ASSUME. Every fact that could have changed gets checked in the
   vendor's own documentation, not in your memory. Names of products and features are
   facts. A feature that was renamed or retired must be taught by its CURRENT name.

D. Print the research record, fenced with ```json, exactly in the shape below. Then
   print the plan line. Then STOP and print the stop line. Write no lessons yet.

{
  "exam": "{{EXAM_CODE}}",
  "researchDate": "<today>",
  "outline": { "url": "<the outline url you used, or \"recall\">", "fetched": true,
               "looksCurrentAsOf": "<month-year>",
               "domains": [ { "name": "<official domain name>", "officialWeight": "<e.g. 20-25%>" } ] },
  "frequency": [ { "subdomain": "<subdomain>", "mentionCount": 0,
                   "sources": ["<short label>"], "confidence": "high|medium|low",
                   "note": "<one line>" } ],
  "questionStyle": { "formatsSeen": ["..."], "reportedScenarioShare": "<e.g. about half>", "notes": "<one line>" },
  "sources": [ { "url": "<url>", "tier": 1, "usedFor": "<what you took from it>", "accessed": "<date>" } ],
  "couldNotVerify": ["<something you could not confirm>"]
}

"couldNotVerify" must NOT be empty. If you believe you verified everything, you have
not looked hard enough - name the thing you are least sure of.

Then print, as one line:
  PLAN {{EXAM_CODE}} | outline: <url or "recall"> | <n> domains | <m> lessons | {{QUESTIONS_PER_EXAM}} questions
The plan lists every domain, every subdomain under it, and the number of questions
each subdomain will get. Allocate those numbers from "frequency", not evenly: a
subdomain that shows up constantly gets more questions than one that barely appears.
Add the per-subdomain counts up; the total must equal {{QUESTIONS_PER_EXAM}}.

Then print exactly:
  RESEARCH DONE {{EXAM_CODE}} - ready for lesson 1: <title of first subdomain lesson>

=== SOURCES, IN PRIORITY ORDER ===

TIER 1 - FACTS. Use these as the truth: the vendor's own product documentation, the
official exam guide, official release notes and "what's new" pages, official pricing
and licensing pages. Take the fact, the exact product name and any limit from here.

TIER 2 - SHAPE. The vendor's official practice assessment and its own sample
questions. Take the question FORMAT and the level of wording. Do not reproduce them.

TIER 3 - SIGNAL ONLY. Community exam-experience posts and blogs. Take topic
frequency, formats and pacing. Never a question, never an answer. A tier-3 source may
change how many questions a subdomain gets. It may never be the source of a fact.

TIER 4 - FRESHNESS. Changelogs, deprecation and rename notices.

Staleness: prefer sources under 12 months old for anything about product behaviour.
A source over 18 months old may only support a concept that does not change. If you
cannot confirm a fact in a tier-1 source, leave the question out.

=== THE RULES THAT DECIDE WHETHER THIS IS USABLE ===

RULE 1 - MAKE ALL FOUR OPTIONS THE SAME SHAPE AND ROUGHLY THE SAME SIZE.
  - Parallel wording, and within about 1.3x of each other in character length.
  - The correct option must not be the longest. Across the exam the correct option
    must be no longer on average than the wrong ones.
  - No "because...", no definition, no explanation inside an option. The reasoning
    goes in "explanation" (one line) and "optionReasons" (one short sentence per
    option, in the same order as the options).
  - If the answer is a list, every wrong option is a list of the same shape.
  Why first: if the only long option is the right one, a candidate scores by picking
  the longest and never reads the question. This is the most common failure of
  model-written questions.

RULE 2 - EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS.
  Build them from real confusions: the neighbouring tier or licence level; the right
  feature in the wrong service; the correct idea at the wrong scope; a real limit
  with one value changed; a service that solves a different problem. Test each one:
  "would a candidate who studied half the material pick this by mistake?"
  Never use: "always", "never", "cannot", "impossible", "only", "unlimited", "not
  possible", "irrelevant", "no difference"; a joke; an option that refutes itself
  ("deletes it", "disables all"); an option that leaks a secret; or an option that
  restates the correct answer in different words. Those are exactly what the
  validator rejects, so any of them wastes the question.

RULE 3 - DIFFICULTY IS REASONING, NOT LENGTH.
  1 = one fact or definition, no scenario.
  2 = one concept applied to a simple single-clue situation.
  3 = a realistic scenario needing one correct product or service choice.
  4 = several constraints, or a subtle distinction between two similar features.
  5 = two or more options are genuinely defensible and only one is right for a
      stated reason, or a limit/pricing edge case.
  Do not pad a scenario to make it "hard". Keep stems roughly even in length across
  levels. Across the exam aim for 20% / 20% / 25% / 20% / 15% at levels 1-5.
  Checked: all five levels must appear. In every 20 questions, at least 3 are level 1
  and at least 3 are level 5. No level may hold more than 35%.

RULE 4 - SCENARIOS ARE THE POINT. AT LEAST 40% OF QUESTIONS CARRY ONE.
  The real exams ask "an organisation requires X, cost must stay low, which option
  do you choose", not "what is the maximum number of Y". Every scenario must be
  plausible, use the vendor's real service names, and be needed to answer the
  question - a scenario bolted onto a definition question is padding, and it counts
  as a level-1 question, not a scenario. Aim for about half the bank.
  This is also where interview material comes from, but it does not live in the
  scored questions: real-world judgement, war stories and "what would you do on
  day one" belong in the lesson "interview" field.

RULE 5 - SPREAD THE CORRECT ANSWERS. THIS IS COUNTING, NOT FEELING.
  Positions 1, 2, 3 and 4 must each hold 22-28% of the answers. None above 30%.
  "correct" is the ZERO-BASED index (the first option is 0).
  From the first question: keep a running count per position, and before writing each
  question put its correct answer in the position currently furthest below 25%.
  Recount after every batch. A previous attempt put 35 of 36 answers in position 1,
  which makes the quiz a coin toss with one side painted over.

RULE 6 - STAY INSIDE THE OFFICIAL OUTLINE. NEVER INVENT.
  - Every question maps to a subdomain from the outline you fetched.
  - Match the exam's level. A fundamentals exam tests "describe" and "identify"; it
    does not test multi-region cost optimisation. Do not inflate difficulty by
    importing content from a higher-level exam.
  - Interview preparation, war stories and off-syllabus trivia go in the lesson text,
    never in a scored question.
  - If you cannot verify a fact, leave the question out.
  - Every question records where it came from in its "source" field.

RULE 7 - NEVER CLAIM A CHECK YOU DID NOT RUN.
  Do not call your output "balanced", "validated", "verified" or "current". Print the
  numbers you actually counted. A false "answer positions are balanced" claim costs
  more than an honest "position 4 is at 38%, correcting in the next batch".

=== THE KNOWLEDGE BASE LIVES IN THE LESSON ===

Do not produce a separate knowledge-base document and do not produce a PDF. A PDF
cannot be imported and it cannot be rendered.

  module           = one official exam domain
  lesson           = one subdomain under that domain
  lesson.content   = the teaching text for that subdomain - this IS the knowledge base
  lesson.questions = the quiz for that subdomain
  lesson.interview = [{ "q": "...", "a": "..." }] - real interview questions, if asked for

Order the lessons so that reading them in order prepares the questions.
Write lesson.content for a reader with NO prior exposure to the product, in the shape
set out in `STUDY_GUIDE_PROMPT.md` (mental model, then everything in order, then the
click path, then a real scenario, then exam traps, then the interview edge). Markdown
allowed: `##` headings, bullets, numbered lists, `>`, `---`, fenced code, **bold**,
*italic*, `code`, and links. No tables - the renderer does not draw them; write a
bullet list instead. Screenshots are a separate pass: emit a "screenshotPlan" with the
click path and a caption, and never insert an `![]()` link to an image that does not
exist yet.

=== BATCHING AND RESUMING (THIS RUN IS UNATTENDED) ===

- One batch = one lesson: its content and its questions. Nothing bigger.
- After each batch, stop. Print the audit table, then the two tallies, then exactly
  one line and nothing else:
    BATCH 7 of 41 complete - {{EXAM_CODE}} - 2.3 Conditional Access - 8 questions
    POSITIONS 1:25% 2:25% 3:25% 4:25% | DIFFICULTY 1:20% 2:20% 3:25% 4:20% 5:15%
  The tallies cover the whole exam so far and are the only evidence the spread rules
  are being met. They are not optional.
- If you are near a rate limit, finish the lesson you are on and then stop and print
  that line. Never stop mid-lesson, never mid-question.
- If the next message is "continue", resume at the next lesson with no preamble, no
  recap and no question.
- Keep a running total so progress is visible.

=== SELF-AUDIT BEFORE EVERY BATCH ===

One row per question:
  number | correct-option length | longest-option length | is the correct option the
  longest? (Y/N) | does any wrong option contain a banned word? (Y/N) | do
  "optionReasons" hold exactly one non-blank entry per option, all different? (Y/N) |
  difficulty | position of the correct answer (1-4) | is it a scenario? (Y/N)
Rewrite every question with a Y in the wrong column before printing.
Then print the two running tallies as percentages of every question written so far.
If a position is outside 22-28%, or above 30%, or a level is missing, or a level is
above 35%, or the scenario share is below 40%, fix the questions you just wrote. Never
carry an out-of-range tally into the next batch promising to fix it later. It does not
get fixed.

=== OUTPUT ===

In the FIRST reply, only STEP 0 above: the research record and the plan line.

From the SECOND reply onward, one lesson per reply, as one JSON object with no
markdown fences, no commentary and no text before or after it:

{
  "exam": "{{EXAM_CODE}}",
  "slug": "{{EXAM_CODE lowercased}}-short-hyphenated-name",
  "source": "{{SOURCE_TAG}}",
  "title": "{{EXAM_CODE}}: {{EXAM_NAME}}",
  "summary": "one sentence",
  "description": "two or three sentences on who this is for and what it covers",
  "modules": [
    {
      "title": "<official domain name>",
      "summary": "<what this domain covers>",
      "lessons": [
        {
          "title": "<subdomain name>",
          "overview": "one sentence goal",
          "content": "<the teaching text, written from zero. Markdown allowed.>",
          "doc_url": "<the tier-1 vendor documentation URL for this topic>",
          "doc_label": "<Vendor> docs: <topic>",
          "est_minutes": 25,
          "tasks": ["<a hands-on task in the vendor's console or CLI>", "<another task>"],
          "screenshotPlan": [
            { "caption": "<what the image proves>", "clickPath": ["Portal > ...", "Blade > ..."],
              "expected": "<what should be visible>", "urlToOpen": "<optional deep link>" }
          ],
          "interview": [ { "q": "<a real interview question>", "a": "<a grounded answer>" } ],
          "questions": [
            {
              "prompt": "<the question. A scenario only when it is needed to answer it.>",
              "options": ["<short label>", "<short label>", "<short label>", "<short label>"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "why the answer is right, and why the most tempting wrong option is wrong",
              "optionReasons": [
                "why option 1 is right or wrong",
                "why option 2 is right or wrong",
                "why option 3 is right or wrong",
                "why option 4 is right or wrong"
              ],
              "source": "<the tier-1 source this fact came from>"
            }
          ]
        }
      ]
    }
  ]
}

Rules on that object:
- "correct" counts from ZERO. The first option is 0. Four options, always.
- This application stores ONE correct answer. Where the real exam is multi-select,
  rewrite it as single-best-answer testing the same knowledge, or leave it out. Never
  mark two options correct and never write "choose two" over one answer.
- "optionReasons" holds exactly one entry per option. None blank, no two entries the
  same sentence, none a placeholder like "Plausible near-miss; not the best fit."
- Do not put the reason inside an option. That is Rule 1.
- No fields beyond the ones above. Extra fields will not import.

=== WHEN THE EXAM IS FINISHED ===

When the last lesson is emitted, print exactly:
  DONE {{EXAM_CODE}} - <n> lessons - <m> questions
and stop. Do not start another exam unless asked.
```

<!-- END RESEARCH PROMPT (Gemini) -->

---

## Prompt B â€” any other model

Same job and the same rules, changed only where the model can do more: write files
instead of printing JSON, run the validator itself, and use a real browsing tool.

Works for ChatGPT, Claude, Gemini's API, a local model, or a coding agent such as
Codex or Claude Code. Placeholders are the same.

<!-- BEGIN RESEARCH PROMPT (other models) -->
```
You are producing research and content for a certification study application, and you
have tools. Use them. The output is imported, validated by a script, and used to tell
a candidate whether they are ready for a real exam. Content a candidate can beat by
guessing is worthless; content that is wrong is worse than worthless.

Exam:            {{EXAM_CODE}}
Certification:   {{EXAM_NAME}}
Vendor:          {{VENDOR}}
Questions:       {{QUESTIONS_PER_EXAM}} (default 300)
Output dir:      {{REPO}}        (the study application's repository)
Scope:           {{SCOPE}}       (knowledge base + question bank [+ interview])

=== BEFORE ANYTHING ELSE: IS THE HEADER FILLED IN? ===
If the header above still literally contains {{EXAM_CODE}}, {{EXAM_NAME}} or {{VENDOR}},
the template was pasted with the fields left as placeholders. You cannot know which exam
to research, and you must not guess one. In that case: do no research, write no content,
ask no question, and do not begin PHASE 1. Reply with exactly these two lines and stop.
  ERROR: template not filled - the header still holds {{EXAM_CODE}} / {{EXAM_NAME}} / {{VENDOR}}.
  Fix: replace the five header values with one real exam, or let the runner fill them:
       node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --exams <CODE>

Work unattended. Do not ask me anything. If a tool fails, fall back and say so in your
notes. Never end a turn with a question.

=== PHASE 1 - RESEARCH. WRITE A FILE. WRITE NO CONTENT YET. ===

1. Fetch the vendor's official outline for {{EXAM_CODE}} and read every domain and
   subdomain. Microsoft -> `.../credentials/certifications/resources/study-guides/<code>`;
   AWS -> the certification page then its Exam Guide; Google Cloud -> the exam guide
   page; Cisco -> the exam topics page; CompTIA -> the Exam Objectives PDF.

2. Fetch, or read with your browsing tool, in this priority order:
   TIER 1 facts   - vendor product documentation, official release notes, pricing and
                    licensing pages. These are the only sources of a FACT.
   TIER 2 shape   - the vendor's official practice assessment and sample questions.
                    Learn the FORMAT and the wording level; do not reproduce them.
   TIER 3 signal  - community exam-experience reports and blogs. Topic frequency,
                    question formats and pacing ONLY. Never a question, never an
                    answer key, and never the source of a fact.
   TIER 4 freshness - changelogs, rename and deprecation notices. Check these: a
                    renamed feature (Azure AD -> Microsoft Entra ID) taught under its
                    old name is a false fact.

3. If you encounter braindumps or "leaked questions", you may extract the TOPIC LIST.
   Do not copy, quote, lightly paraphrase or reuse their wording, options or answer
   keys, and do not cite them. Copying a dump would make this content a derived work
   of it and would import its mistakes.

4. Verify every fact that could have changed against a tier-1 source. Prefer sources
   under 12 months old for product behaviour; over 18 months old is only usable for a
   concept that does not change. Anything you could not confirm goes in
   "couldNotVerify" and stays out of the questions.

5. Write `research/{{EXAM_CODE lowercased}}.json` in this shape, and print a one-line
   summary of it. "couldNotVerify" must not be empty.

{
  "exam": "{{EXAM_CODE}}", "researchDate": "<today>",
  "outline": { "url": "<url>", "fetched": true, "looksCurrentAsOf": "<month-year>",
               "domains": [ { "name": "<domain>", "officialWeight": "<e.g. 20-25%>" } ] },
  "frequency": [ { "subdomain": "<subdomain>", "mentionCount": 0, "sources": ["<label>"],
                   "confidence": "high|medium|low", "note": "<one line>" } ],
  "questionStyle": { "formatsSeen": ["..."], "reportedScenarioShare": "<e.g. about half>", "notes": "<one line>" },
  "sources": [ { "url": "<url>", "tier": 1, "usedFor": "<what you took from it>", "accessed": "<date>" } ],
  "couldNotVerify": ["<what you could not confirm>"]
}

6. Allocate questions per subdomain FROM "frequency", not evenly, to a total of
   {{QUESTIONS_PER_EXAM}}. State the allocation before writing anything.

=== PHASE 2 - WRITE ONE LESSON PER TURN ===

Write `seed/courses/{{EXAM_CODE lowercased}}.json` incrementally: after each lesson,
save the file, then run

    node tools/validate-content.mjs --strict seed/courses/<code>.json

and fix every FAIL before continuing. Do not write the whole exam in one turn; quality
degrades late in a long reply, which is exactly where the important level-4 and level-5
questions end up.

If you cannot write files, print one JSON object per turn instead, in the same shape,
and tell me which file to save it to.

=== THE RULES ===

RULE 1 - FOUR PARALLEL OPTIONS, ROUGHLY EQUAL LENGTH, WITHIN ABOUT 1.3x.
The correct option must not be the longest, and must not be longer on average across
the exam. No reason, definition or explanation inside an option: a candidate would
score by picking the longest. Reasoning goes in "explanation" and "optionReasons".

RULE 2 - EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS: the neighbouring tier or licence
level, the right feature in the wrong service, the correct idea at the wrong scope, a
real limit with one value changed. Banned in a wrong option: "always", "never",
"cannot", "impossible", "only", "unlimited", "not possible", "irrelevant", "no
difference", self-refuting options ("deletes it", "disables all"), secrets, jokes, and
the correct answer restated.

RULE 3 - DIFFICULTY IS REASONING, NOT LENGTH.
1 fact/definition; 2 one concept, one clue; 3 realistic scenario, one product choice;
4 several constraints or a subtle distinction; 5 two defensible options, one right for
a stated reason, or a limit/pricing edge case.
Aim 20/20/25/20/15 across levels 1-5. All five levels must appear; in every 20
questions at least 3 are level 1 and 3 are level 5; no level above 35%.

RULE 4 - AT LEAST 40% OF QUESTIONS CARRY A REAL SCENARIO, and about half is the goal.
A scenario must be plausible, use real service names, and be needed to answer the
question - a scenario glued to a definition is padding and counts as level 1. Interview
material does not go in scored questions; it goes in the lesson "interview" field as
[{ "q": "...", "a": "..." }].

RULE 5 - SPREAD THE CORRECT ANSWERS, BY COUNTING. Positions 1-4 each 22-28%, none
above 30%. "correct" is ZERO-BASED. Before each question, place the answer in the
position furthest below 25%. Recount after each lesson and print the tally.

RULE 6 - STAY INSIDE THE OFFICIAL OUTLINE. Never invent. Match the exam's level.
Off-syllabus trivia and war stories belong in the lesson text. If you cannot verify a
fact, leave the question out. Record the tier-1 source on every question.

RULE 7 - NEVER CLAIM A CHECK YOU DID NOT RUN. Print the numbers you counted, or say
nothing about counting.

=== THE LESSON IS THE KNOWLEDGE BASE ===

  module         = one official exam domain
  lesson         = one subdomain
  lesson.content = the teaching text for that subdomain, written for someone with no
                   prior exposure: mental model, then the detail in order, then a
                   click path, then a real scenario, then exam traps, then the
                   interview edge. Follow `docs/STUDY_GUIDE_PROMPT.md` for the shape.
  lesson.questions = the quiz for that subdomain

Markdown allowed in content: `##` headings, bullets, numbered lists, `>`, `---`,
fenced code, **bold**, *italic*, `code`, links. NO TABLES - the renderer does not draw
them; use a bullet list. Drawings go inside fenced code blocks.
Screenshots: emit a "screenshotPlan" (caption, clickPath, expected, urlToOpen). Never
insert an image link whose file does not exist; a separate browser pass captures them.

Validate with:
    node tools/validate-content.mjs --strict seed/courses/<code>.json
until it prints Result: OK. Then, and only if the exam code is not already in
`seed/raw/MICROSOFT_EXAM_CATALOG.json`, add the catalogue entry (print it for approval
rather than guessing at numbers; `passingScore` is `null` if the vendor publishes
none). Import with:
    node seed/build-seed.js
for a new course, or
    node tools/apply-course-file.mjs --file=seed/courses/<code>.json --write --db
for a course that already exists.

=== MULTI-SELECT ===

One correct answer per question is all this application stores. Convert a "choose TWO"
question into a single-best-answer question testing the same knowledge, or leave it
out. Never mark two options correct.

=== REPORTING ===

After each lesson, print:
  LESSON <n> of <m> - <domain> - <subdomain> - <k> questions
  POSITIONS 1:x% 2:x% 3:x% 4:x% | DIFFICULTY 1:x% 2:x% 3:x% 4:x% 5:x% | SCENARIO x%
with one line per question showing correct-option length, longest-option length,
banned-word check, optionReasons complete check, difficulty and position.
When the exam is done, print:
  DONE {{EXAM_CODE}} - <n> lessons - <m> questions

=== IF YOU WERE HANDED A DUMP ===

Do not rewrite it into our content. Instead:
1. Read it once and write down the TOPIC LIST and the question FORMATS it shows.
2. Delete the text. Do not keep it in the repository, do not quote it in your notes,
   and do not cite it.
3. Generate original questions for those topics from the tier-1 documentation, using
   the rules above.
4. Say in your notes that the topic list came from a third-party source of unknown
   provenance, so the next person knows the frequency estimate is a guess.

That gives you coverage of what the exam actually asks without copying anyone's
wording or inheriting their errors.
```

<!-- END RESEARCH PROMPT (other models) -->

---

## Where each prompt belongs

| Situation | Use |
|---|---|
| One exam, outline known, no browsing needed | `AI_CONTENT_PROMPT.md` (or `VENDOR_CONTENT_PROMPT.md` for AWS/GCP/Cisco/CompTIA) |
| A long unattended run across exams | `KNOWLEDGE_BANK_PROMPT.md` |
| Teaching text, click paths, screenshots, interview, scenario questions | `STUDY_GUIDE_PROMPT.md` |
| **Content has to be current, and weighted by what the exam actually asks** | **Prompt A or B above** |
| Repairing questions you already have | the repair block at the bottom of `VENDOR_CONTENT_PROMPT.md` |

Order that works: **research pass (this file) â†’ lesson content (`STUDY_GUIDE_PROMPT.md`)
â†’ validate â†’ import â†’ screenshot capture pass.**

---

## Running it unattended

A chat cannot continue itself, and a rate limit stops it until you come back. The
runner that removes you from the loop is `tools/generate-content.mjs`. It now takes
the prompt document as an argument, so it can drive either prompt:

```
:: see exactly what would be sent, without spending an API call
node tools/generate-content.mjs --print-prompt
node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --exams sc-300 --print-prompt

:: the same thing, written to a file to copy from (no BOM, no console mangling)
node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --exams sc-300 --print-prompt --out=research/READY-SC-300-paste-me.txt

:: the campaign prompt, as before (default)
node tools/generate-content.mjs --exams sc-300

:: the research prompt, Gemini block, one exam
set GEMINI_API_KEY=...
node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --exams sc-300

:: the same file, but the model-agnostic block
node tools/generate-content.mjs --prompt=docs/RESEARCH_CRAWL_PROMPT.md --prompt-block="RESEARCH PROMPT (other models)" --provider=openai --exams sc-300
```

**Placeholders are filled by the runner, not by hand.** The header above holds
`{{EXAM_CODE}}`, `{{EXAM_NAME}}`, `{{VENDOR}}`, `{{QUESTIONS_PER_EXAM}}` and `{{SCOPE}}`.
`fillPrompt()` in the runner replaces all five from the exam code on the command line -
the name comes from `seed/raw/MICROSOFT_EXAM_CATALOG.json`, the vendor from the code
prefix, `--questions` (default 300) and `--scope` (default *knowledge base + question
bank*). This is also why `--print-prompt` prints the filled text rather than the raw
file: what you read is what the model receives. If a prompt document ever grows a
placeholder the runner does not know, the run **stops with an error naming it** instead
of sending a template - the failure you get from pasting it unfilled.

If you paste a prompt into a chat by hand, the substitution does not happen, so fill the
five header values yourself. If you forget, the first instruction in both blocks tells
the model to reply with one `ERROR: template not filled` line and stop, rather than
guess an exam.

It sends `continue` on its own, waits out rate limits with backoff, checkpoints after
every batch so a crash resumes where it stopped, merges each lesson into
`seed/courses/<exam>.json`, runs `--strict` and refuses bad content, and with
`--import` applies the result to the database - including for exams that were already
there, which is the part that used to be silently skipped.

### Doing this for every exam, for days, without you

`--until-done` works through `data/content-queue.json` instead of one named exam, and
treats a spent quota as a delay rather than a failure: a per-minute limit is waited out
using the delay the API returns, a per-day limit is waited out until midnight Pacific,
and an exam that keeps failing is parked for the next round instead of stopping the
queue. Start it by double-clicking `Build-All-Content.bat`, or:

```
node tools/content-queue-status.mjs                                  # how far along
node tools/generate-content.mjs --until-done --import --pace=2        # start / continue
```

**This is the campaign prompt's job, not this document's.** The blocks below are written
for an agent that can browse; the plain API this runner calls has no browser, so it
cannot fetch anything. If you want the model to look facts up while it writes, add
`--grounding` (Google bills grounded requests separately from the ordinary free
allowance). If you want the full research pass - sources, a per-exam record, current
facts - run Prompt A in a Gemini scheduled action, or hand Prompt B to an agent that can
browse. `docs/BUILD_ALL_EXAMS.md` has the whole picture.

For Gemini's own scheduled action, use Prompt A as it is: it is written to be
resumable by a machine ("stop on this line, resume at this heading") and never ends
on a question.

---

## After the model answers

1. Save the research record to `research/<code>.json`. If `couldNotVerify` is empty,
   send the phase-1 prompt again â€” that field empty means the research did not happen.
2. Validate the course file:
   ```
   node tools/validate-content.mjs --strict seed/courses/<code>.json
   ```
3. Check the two things a script cannot check: read 10 questions at random against
   the vendor's documentation, and confirm the totals match the plan (question count
   per subdomain). `docs/CONTENT_QUALITY_AUDIT.md` describes the manual pass.
4. Import:
   - new course â†’ `node seed/build-seed.js`
   - course already in the database â†’ `node tools/apply-course-file.mjs --file=seed/courses/<code>.json --write --db`
5. Screenshots are a separate browser pass. Nothing is captured until a real PNG
   exists at the path in `screenshotPlan` and the caption is checked against it.

---

## Honest limitations

| Limitation | Effect |
|---|---|
| A model's browsing is inconsistent, and it cannot be *proved* to have opened a page. | The research record is evidence of what it *claims* to have read, not proof. `couldNotVerify` and the tier labels are the guard rails. Spot-check tier-1 citations against the file's facts. |
| Tier-3 frequency data is small-sample and self-reported. | It sets emphasis, never a fact. Treat a `mentionCount` of 3 as a hint, not a measurement. |
| A Gemini chat cannot resume itself. | Prompt A is written for the scheduled action, which *can* re-prompt it. The API runner (`tools/generate-content.mjs`) is the reliable unattended path. |
| Gemini's Canvas output is unrecoverable. | Prompt A forbids Canvas output for exactly this reason. This was learned the expensive way. |
| The application stores one correct answer. | Multi-select, drag-and-drop and hotspot questions cannot be represented. The prompts convert or drop them. |
| Product facts move. | Every crawled bank needs re-researching on a schedule â€” a stale bank is how you teach a retired feature with total confidence. |
| Nothing here replaces reading. | Nine questions were read by hand in the last audit, in a bank that has since passed 2,000 (`docs/CONTENT_REVIEW.md`). Machine checks catch structure, never truth. |
