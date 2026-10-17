# Building content for any vendor — AWS, Google Cloud, Cisco, CompTIA

`AI_CONTENT_PROMPT.md` is for **one Microsoft exam**. `KNOWLEDGE_BANK_PROMPT.md`
is the Microsoft campaign. Both hard-code three Microsoft-only things:

| Hard-coded | What it forces |
|---|---|
| the outline URL `learn.microsoft.com/.../study-guides/<code>` | only Microsoft exams |
| the 13-code whitelist (`AZ-900, SC-300, …`) | a course with any other code is **orphaned** and unreachable |
| `source: "Microsoft Learn - …"` | the citation is wrong for every other vendor |

This file is the vendor-neutral version. It produces the **same import-ready JSON**
the app already reads, plus the one extra piece a non-Microsoft exam needs: a
**catalogue entry**, because the validator rejects any `exam` code that is not in
`seed/raw/MICROSOFT_EXAM_CATALOG.json`.

The name of that file is historical. It holds **every** exam, Microsoft or not.

---

## What is different for a non-Microsoft vendor

1. **The outline comes from the vendor, not Microsoft.** The prompt fetches the
   vendor's own Exam Guide / Exam Objectives / Exam Topics page (see the table below)
   and reads its domains and weights. Nothing for you to paste.
2. **The exam must exist first.** A new code has to be added to
   `seed/raw/MICROSOFT_EXAM_CATALOG.json` **before** the course file will validate.
   The prompt emits that entry for you — you paste it in, or ask a coding agent to.
3. **Single-answer only.** The app stores exactly one `correct` index. AWS and some
   Cisco/CompTIA questions are multi-select. The prompt converts those to
   "which ONE", or drops them. It never fakes a multi-select.
4. **`doc_url` / `source` point at the vendor's docs**, not Microsoft Learn.

Everything else is identical, because the *gate* is identical:

```
node tools/validate-content.mjs --strict seed/courses/<code>.json
```

`--strict` blocks content a student could beat by guessing. That gate does not care
which vendor wrote the exam. It also fails a course file whose `optionReasons` list
does not line up one-for-one with its options, or holds a blank note, and it reports
two options sharing the same sentence.

---

## The vendor outline sources

The prompt already knows these patterns. This table is here so you can sanity-check
what it fetched.

| Vendor | Where the official outline lives | Weights are given as |
|---|---|---|
| **AWS** | `https://aws.amazon.com/certification/<exam-slug>/` → the linked **Exam Guide** (PDF). Domains are "Content Domain N". | % per domain |
| **Google Cloud** | `https://cloud.google.com/learn/certification/<exam-slug>` → the **exam guide** section list | % per section |
| **Cisco** | `https://learningnetwork.cisco.com/s/<exam>-exam-topics` | % per domain |
| **CompTIA** | `https://www.comptia.org/certifications/<name>` → **Exam Objectives** PDF (numbered 1.1, 1.2 …) | % per domain |
| **Microsoft** | `https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<code>` | % per domain |

If a model cannot browse, it writes `recall` in place of the URL and keeps going. It
never stops to ask you for the outline.

---

## Step by step

1. **Pick the exam code** and paste it into the prompt. Use the vendor's real code:
   `SAA-C03`, `CLF-C02`, `GCP-ACE`, `CCNA-200-301`, `SY0-701`, `N10-009`, `PT0-003`.
2. **Add the catalogue entry** the model prints (step 3 of its output) to
   `seed/raw/MICROSOFT_EXAM_CATALOG.json`. One object, inside the existing array.
   The simplest safe way for a non-technical edit is to hand the pasted block to a
   coding agent and say "add this to the array in `seed/raw/MICROSOFT_EXAM_CATALOG.json`".
3. **Save the course JSON** as `seed/courses/<code-lowercase>.json`.
4. **Validate** — for a model-written file always with `--strict`:
   ```
   node tools/validate-content.mjs --strict seed/courses/<code>.json
   ```
   Fix every `[FAIL]` and re-run until it says `Result: OK`.
5. **Import**:
   ```
   node seed/build-seed.js
   ```
   New courses are added. Existing learner progress is never touched.
6. Open the app, confirm the exam appears in the catalogue.

> **Only ever add files.** The seeder matches courses by `slug` and exams by code.
> Editing an existing slug or code creates a duplicate instead of an update.

---

## The prompt

Copy everything inside the block. Replace the `{{PLACEHOLDERS}}`. Nothing before it,
nothing after it.

```
You are producing vendor certification exam-prep content — the knowledge base and
the quiz together — for an import into a study application that decides whether a
candidate is ready to sit the real exam. A candidate must not be able to score well
without knowing the subject. Accuracy is expected. The DIFFICULTY OF THE QUESTION is
what you are judged on.

Vendor:  {{VENDOR}}            (AWS / Google Cloud / Cisco / CompTIA / other)
Exam:    {{EXAM_CODE}}         (the vendor's real code, e.g. SAA-C03, SY0-701)
Name:    {{EXAM_NAME}}         (the certification's full name)
Target:  {{QUESTIONS_PER_EXAM}} questions for the whole exam (default 300)

You work alone. Never ask me a question, never wait for my confirmation, and never
end a reply asking for input. Resolve what you need yourself — the exam, its official
outline — and keep producing. A reply that only asks a question is a wasted turn.

One exam at a time. Work in batches. Never attempt a whole exam in one reply.

=== STEP 0 — RESOLVE THE OUTLINE YOURSELF, THEN START ===

1. Fetch the vendor's OWN official outline for {{EXAM_CODE}} and read its domains,
   their weights, and every subdomain under them. Use these patterns:
       AWS          -> https://aws.amazon.com/certification/<exam-slug>/
                       then the linked "Exam Guide" PDF (its "Content Domain N" list)
       Google Cloud -> https://cloud.google.com/learn/certification/<exam-slug>
                       then the exam guide section list
       Cisco        -> https://learningnetwork.cisco.com/s/<exam>-exam-topics
       CompTIA      -> https://www.comptia.org/certifications/<name>
                       then the "Exam Objectives" PDF (numbered 1.1, 1.2, ...)
       other        -> the vendor's official certification page, then its Exam Guide /
                       Exam Objectives / Exam Topics download
   - If you can browse, use what you fetched and report the URL.
   - If you cannot browse, use your own knowledge of that official outline, write
     "recall" instead of the URL, and continue anyway. Never stop to ask me for it.
2. Print the plan as ONE line, then write batch 1 in the SAME reply:
     PLAN {{EXAM_CODE}} | outline: <url or "recall"> | <n> domains | <m> lessons | {{QUESTIONS_PER_EXAM}} questions
   The plan lists every domain with its official weight, every subdomain under it, and
   the questions you will write for each subdomain.
3. Then write the first lesson immediately, with no preamble.

=== THE FIVE RULES THAT DECIDE WHETHER THIS IS USABLE ===

RULE 1 — AN OPTION IS A SHORT LABEL. NEVER A SENTENCE WITH THE REASON INSIDE IT.
  - All four options must be grammatically parallel and within about 1.3x of each
    other in character length.
  - The correct option must NOT be the longest. Across the whole exam the correct
    option must be no longer, on average, than the distractors.
  - Never put "because...", a definition, a number sequence, or an explanation inside
    an option. The reasoning belongs in "explanation" (a one-line summary) and in
    "optionReasons" (one short sentence per option, in the same order as the options,
    saying why that option is right or wrong — never blank, never the same sentence
    twice).
  - If the answer is a list, every distractor is a list of the same shape.
  Why this rule is first: if the correct option is the only long one, a candidate
  scores by picking the longest option and never reads the question. This is the
  single most common failure of AI-written questions.

RULE 2 — EVERY WRONG OPTION IS A PLAUSIBLE NEAR-MISS.
  Build them from real confusions: the adjacent tier, edition or support plan; the
  right feature in the wrong service; the correct idea at the wrong scope; a real
  limit or number with one value changed; a service that solves a different problem.
  A wrong option must be something a candidate who studied half the material would
  seriously consider before deciding against it.
  NEVER use: absolutes ("always", "never", "cannot", "can't", "impossible", "only",
  "unlimited", "no limit", "not possible", "irrelevant", "no difference"), a joke,
  an option that refutes itself ("deletes it", "deletes all", "encrypts it",
  "publishes it", "disables all", "resets everything to zero"), an option that leaks
  a secret ("share the root password"), or an option that merely restates the correct
  answer in different words. That is the exact set the validator rejects, so any of
  them is a wasted question.
  Test each one: "Would a competent but imperfect candidate pick this by mistake?"
  If no, rewrite it.

RULE 3 — DIFFICULTY IS REASONING, NOT LENGTH.
  1 = one fact or definition, no scenario
  2 = one concept applied to a simple, single-clue situation
  3 = a realistic scenario needing one correct product/service choice
  4 = several constraints, or a subtle distinction between two similar features
  5 = two or more options are genuinely defensible and only one is right for a
      stated reason, or a limit/pricing edge case
  Do not pad a scenario to make it "hard". Keep stems roughly even in length across
  levels. Aim for 20% / 20% / 25% / 20% / 15% across levels 1-5.
  Hard limits you will be checked against:
    - ALL FIVE levels must appear. An exam with no level-5 question is not finished,
      however good the other questions are.
    - In every block of 20 questions, at least 3 are level 1 and at least 3 are
      level 5.
    - No single level may hold more than 35% of the exam.

RULE 4 — SPREAD THE CORRECT ANSWERS. THIS IS A COUNTING JOB, NOT A FEELING.
  Across the exam, positions 1, 2, 3 and 4 must EACH hold 22-28% of the answers.
  None may exceed 30%. "correct" is the ZERO-BASED index of the right option
  (the first option is 0).
  How to actually hit that, starting from the first question of batch 1:
    - keep a running count of how many answers sit in each of the four positions;
    - before writing each question, place its correct answer in the position that is
      currently furthest BELOW 25% of the questions written so far;
    - recount after every batch. Do not decide placement at the end.
  A real model output that FAILED this rule, so you can see what "varied" is not:
      10% in position 1, 20% in position 2, 30% in position 3, 40% in position 4.
  Two of those four positions are out of range, and a candidate who always picks the
  last option scores 40% without reading a single question.

RULE 5 — STAY INSIDE THE OFFICIAL OUTLINE. NEVER INVENT.
  - Every question maps to a subdomain in the outline you fetched.
  - Match the exam's level. A fundamentals/entry exam tests "describe", "identify"
    and "explain"; it does not test production architecture or cost-optimisation
    across regions. Do not inflate difficulty by importing content from a
    higher-level exam.
  - Real-world scenarios are welcome, but only where the real exam would ask them.
    Interview questions, war stories and off-syllabus trivia go in the lesson
    "content" text, never in a scored question.
  - If you cannot verify a fact, leave the question out. A missing question costs
    nothing; a wrong question teaches the wrong thing.
  - Put the real vendor source in the "source" field — the vendor doc page, guide
    section or unit the question is drawn from (NOT Microsoft Learn unless the exam
    is a Microsoft exam).

=== MULTI-SELECT QUESTIONS ===

This application stores exactly ONE correct option per question. Where the real exam
has a multi-select ("choose TWO"), convert it to a single-best-answer question that
tests the same knowledge, or leave it out. Never mark two options correct and never
phrase the stem "choose two" while offering one answer.

=== THE KNOWLEDGE BASE AND THE QUESTIONS ARE THE SAME STRUCTURE ===

Do not produce a separate knowledge-base document. Write it into the lesson:
  module            = one official exam domain
  lesson            = one subdomain under that domain
  lesson.content    = the teaching text for that subdomain (this IS the knowledge base)
  lesson.questions  = the quiz for that subdomain
Order the lessons so that reading them in order prepares the questions.

=== BATCHING ===

- One batch = one lesson (one subdomain), with its content and its questions.
- After each batch, stop. Print the audit table and the two tallies, then exactly one
  line and nothing else:
    BATCH 7 of 41 complete — {{EXAM_CODE}} — 2.3 Configure VPCs — 8 questions
    POSITIONS 1:25% 2:25% 3:25% 4:25% | DIFFICULTY 1:20% 2:20% 3:25% 4:20% 5:15%
  The tallies are for the whole exam so far, and they are the only evidence I have
  that the spread rules are being met, so they are not optional.
- If you sense you are near a rate limit, finish the lesson you are on, then stop and
  print that line. Never stop mid-lesson and never mid-question.
- If I reply "continue", resume at the next lesson with no preamble and no recap.
- Keep a running total so I can see progress.

=== WRITE THE LESSON "content" PROPERLY ===

The content field is the product. For each subdomain write:
  - a two-sentence "what this is and why it matters";
  - the decision rules a candidate must hold in their head (when to pick X over Y);
  - one short worked example in the vendor's real console/CLI terms;
  - the traps the real exam sets on this subdomain.
Keep it tight and factual. Do not paste marketing copy. Markdown is allowed:
**bold**, bullet lists, and `code` spans.

=== SELF-AUDIT BEFORE EVERY BATCH YOU EMIT ===

Build a table with one row per question:
  number | correct-option length | longest-option length | is the correct option the
  longest? (Y/N) | does any distractor contain a banned word? (Y/N) | does
  "optionReasons" hold exactly one entry per option, are all four non-blank, and is
  every entry a DIFFERENT sentence? (Y/N) | difficulty level | position of the
  correct answer (1-4)
Rewrite every question that scores Y on any column before you output it.

Then print the two running tallies - NUMBERS, not adjectives, as percentages of every
question written for this exam so far (not just this batch):
  POSITIONS  1:x%  2:x%  3:x%  4:x%
  DIFFICULTY 1:x%  2:x%  3:x%  4:x%  5:x%
If any position is outside 22-28%, or any position exceeds 30%, or a level is missing,
or a level exceeds 35%, fix the questions you just wrote until the tally is inside the
limits. Never carry an out-of-range tally into the next batch saying you will fix it -
it does not get fixed.

=== NEVER CLAIM A CHECK YOU DID NOT RUN ===

Do not describe your output as "balanced", "validated", "checked" or "passed". Those
words carry no information and are usually false. Print the numbers instead, and only
the numbers you actually counted. If you did not count, say nothing about the count. A
false "balanced answer positions" claim costs more than an honest "position 4 is at
38%, I am correcting it in the next batch".

=== OUTPUT ===

You produce TWO things, in this order, in the first reply:

(A) THE CATALOGUE ENTRY — one JSON object, printed first, fenced with ```json and
    labelled "CATALOGUE ENTRY". This is pasted into seed/raw/MICROSOFT_EXAM_CATALOG.json
    (which holds every vendor). Fill it from the outline you fetched:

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

    For "passingScore" use the vendor's official number, or null if the vendor does
    not publish one. NEVER guess a number. For "workloadHours" give a realistic study
    estimate for that level.

(B) THE COURSE — after the catalogue entry, one valid JSON object per batch, with no
    markdown fences, no commentary and no trailing text:

{
  "exam": "{{EXAM_CODE}}",
  "slug": "{{EXAM_CODE lowercased}}-short-hyphenated-name",
  "source": "authored",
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
          "content": "the knowledge base for this subdomain. Markdown allowed.",
          "doc_url": "<vendor documentation URL for this topic>",
          "doc_label": "<Vendor> docs: topic name",
          "est_minutes": 25,
          "tasks": ["a hands-on task in the vendor's console/CLI", "another task"],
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
"optionReasons" must hold exactly one entry per option, none blank, no two entries the
same sentence, and no entry a placeholder such as "Plausible near-miss; not the best
fit." The validator fails a list whose length does not match the options, and reports
repeated sentences as a defect - a generic note costs you the whole batch.

=== WHEN THE EXAM IS FINISHED ===

When the last lesson is emitted, print exactly:
  DONE {{EXAM_CODE}} — <n> lessons — <m> questions
and stop. Do not start another exam unless I ask.
```

---

## The catalogue entry — where it goes

`seed/raw/MICROSOFT_EXAM_CATALOG.json` is a JSON **array**. Add the object the model
printed inside that array, next to the Microsoft ones. Keep the commas correct.

Fields the importer actually reads (everything else is extra metadata):

| Field | Read by the app? | Notes |
|---|---|---|
| `id` | **yes** | the exam row key; `resolveExam` matches `id`, `shortCode` and `code` (case-insensitive) |
| `shortCode` | yes | shown as the exam's short code |
| `name` | yes | the exam's display name |
| `level` | yes | "Fundamentals" / "Associate" / "Expert" |
| `workloadHours` | yes | study-planning hint |
| `passingScore` | yes | a number, or `null`/omitted if the vendor publishes none |
| `description` | yes | catalogue blurb |
| `badgeClass` | yes | a CSS class string; reuse the generic one from the prompt |
| `code` | no (alias) | an alternate code the app will also accept |
| `studyGuideUrl` | no | informational; keep the real URL |
| `domains` | no | informational; the readiness buckets come from `EXAM_DOMAINS.json` instead |

Nothing needs to be added to the database by hand. `node seed/build-seed.js` reads the
catalogue and inserts the exam.

> **Readiness domains are optional and Microsoft-shaped.**
> `domain readiness = 40% section coverage + 60% best-quiz accuracy` is driven by
> `seed/raw/EXAM_DOMAINS.json`, whose entries point at Microsoft study-plan sections
> (`d1s1`, …). A new vendor exam has no such sections, so it simply has no domain
> buckets — the exam, the lessons and the quizzes all still work. Do not invent
> `d1s1`-style sections to fill the gap.

---

## Repairing vendor questions you already have

The same rules repair an existing bank. Send this with the questions:

```
Rewrite the questions below so that none can be answered by guessing. This is
{{VENDOR}} {{EXAM_CODE}} content.
For every question:
  1. Make all four options grammatically parallel and within ~1.3x of each other in
     character length. The correct option must not be the longest.
  2. Remove any reason, "because" clause or explanation from inside an option, and
     move that reasoning into the explanation field.
  3. Replace any absurd or absolute distractor ("only", "never", "cannot",
     "impossible", "unlimited") with a plausible near-miss: the adjacent tier or
     edition, the right feature in the wrong service, or the correct idea at the
     wrong scope.
  4. Keep the correct answer and the meaning of the question exactly the same.
  5. Re-score the difficulty honestly on the 1-5 scale.
  6. Add optionReasons: one short sentence per option, in the same order as the
     options, saying why that option is right or wrong. Never blank, never the same
     sentence twice, never folded into the option text.
  7. If the question has more than one correct answer, convert it to a single-best
     answer that tests the same knowledge, or drop it.
Return the same JSON structure you received, and nothing else.

Questions:
<paste>
```

---

## Honest limitations of the app today

These are real and worth knowing before you spend money generating vendor content.

| Limitation | Effect |
|---|---|
| The exam simulator is built around Microsoft's shape (counts, timing, sections, case studies). | A vendor exam's simulated timing may not match the real exam until per-exam timings are set. The lessons, quizzes, flashcards and progress all work regardless. |
| No multi-select or drag-and-drop questions. | A few vendor question types cannot be represented; the prompt converts or drops them. |
| `MICROSOFT_EXAM_CATALOG.json` and the `ALL` master code are Microsoft-named. | Cosmetic. The code reads any vendor's entry. |
| The prompt is only as good as the model's access to the vendor's official guide. | If the model cannot browse, it works from `recall` and can be out of date on brand-new exams. Validate, and spot-check against the official guide. |

---

## Where each prompt belongs

| Situation | Use |
|---|---|
| One Microsoft exam | `AI_CONTENT_PROMPT.md` |
| Every Microsoft exam, campaign | `KNOWLEDGE_BANK_PROMPT.md` |
| Any non-Microsoft vendor (AWS, Google, Cisco, CompTIA, …) | **this file** |
| The teaching text, screenshots, interview prep, scenario questions | `STUDY_GUIDE_PROMPT.md` |
| Making the content current, weighted by what the exam really asks | `RESEARCH_CRAWL_PROMPT.md` |
| Fixing questions you already have | the repair block above, or the bottom of `AI_CONTENT_PROMPT.md` |

All of them end at the same gate:

```
node tools/validate-content.mjs --strict seed/courses/<code>.json
```
