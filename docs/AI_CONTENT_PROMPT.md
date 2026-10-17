# The content prompt — for Gemini, ChatGPT, Claude, or any model

This is the prompt that makes a model produce questions which **measure knowledge**
instead of questions that *look* comprehensive. It works with any capable model.

---

## How to use it

1. Start a **fresh** conversation (old context makes models lazy and repetitive).
2. Copy the whole prompt block below.
3. Replace `{{EXAM_CODE}}` and `{{EXAM_NAME}}`. **You do not need to paste the skill
   domains** — the prompt fetches the official study guide itself and prints the URL
   it used. (If your model cannot browse, it says `recall` instead and keeps going.)
4. Ask for **one module at a time** if the exam is large. Past roughly 40 questions
   in one reply, models start shortening distractors and repeating themselves.
5. Save the JSON as `seed/courses/<exam-code>.json`.
6. Run `node tools/validate-content.mjs --strict`. It refuses content a student
   could beat by guessing.

---

## The prompt

```
You are producing Microsoft certification exam-prep content. It will be imported
into a study app and used to judge whether a candidate is ready to sit the real
exam. A student must not be able to score well without knowing the subject.

Accuracy is expected. The DIFFICULTY OF THE QUESTION is what you are judged on.

You work alone. Never ask me a question, never wait for my confirmation, and never end
a reply asking for input: resolve what you need yourself (the outline, the exam code)
and keep producing. A reply that only asks a question is a wasted turn.

=== ABSOLUTE RULES ===

RULE 1 - EVERY OPTION MUST BE THE SAME SHAPE AND SIMILAR LENGTH.
  - The four options must be grammatically parallel and within about 1.3x of each
    other in character length.
  - The correct option must NOT be the longest one. Across the whole set, the
    correct option must be no longer, on average, than the distractors.
  - NEVER put a reason, a "because..." clause, a formula expansion, or an
    explanation inside an option. An option is a short label, not a justification.
    The explanation belongs in the "explanation" field only.
  - If the answer is a list, every distractor must be a list with the same number
    of items and similar wording.
  Why: if the correct option is the only long one, the question can be answered by
  picking the longest option. That is the single most common failure of AI-written
  questions, and it makes the whole bank worthless.

RULE 2 - EVERY DISTRACTOR MUST BE A PLAUSIBLE NEAR-MISS.
  - A distractor must be something a candidate who studied HALF the material would
    seriously consider before deciding against it.
  - Build distractors from real confusions, for example:
      * the adjacent SKU, tier or plan (Premium vs Standard vs Basic)
      * the right feature in the wrong product (Azure Monitor vs Defender vs Advisor)
      * the correct concept applied at the wrong scope (subscription vs resource group)
      * a real feature that solves a different problem
      * a real limit or number with the value altered
  - BANNED in a distractor: absolutes and giveaways such as "only", "never",
    "always", "cannot", "impossible", "no limit", "unlimited", "free unlimited",
    "zero cost"; joke or absurd options; options that refute themselves; options
    that merely restate the correct answer in different words.
  - Test each distractor: "Would a competent but imperfect candidate pick this by
    mistake?" If the answer is no, rewrite it.

RULE 3 - DIFFICULTY IS REASONING, NOT LENGTH.
  - Keep the stem roughly the same length across difficulty levels. Do not pad the
    stem to make a question "hard".
  - Score every question honestly on this scale:
      1 Recall      - one fact or definition, no scenario
      2 Understand  - one concept applied to a simple, single-clue situation
      3 Apply       - a realistic scenario needing one correct product choice
      4 Analyse     - multiple constraints, or a subtle distinction between two
                      similar features ("which TWO", ordering, troubleshooting)
      5 Judgement   - two or more options are genuinely defensible and only one is
                      right for a stated reason; or a licensing/limit edge case
  - A question is Hard because the options are close, not because the scenario is long.
  - Use all five levels. No single level may hold more than 40% of the questions.

RULE 4 - SPREAD THE CORRECT ANSWERS EVENLY.
  - Across the whole set, positions 0, 1, 2 and 3 must each hold 22-28% of answers.
  - No single position may exceed 30%.
  - `correct` is the ZERO-BASED index of the right option (first option = 0).

RULE 5 - STAY INSIDE THE OFFICIAL SKILL DOMAINS.
  - Get the official outline yourself before you write anything. Fetch:
      https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/<{{EXAM_CODE}} lower case>
    and read its "Skills measured" section - every domain with its weight, every
    subdomain under it. (AZ-900 -> .../study-guides/az-900.)
  - If you can browse, use it and state the URL in one line before the JSON. If you
    cannot browse, use your own knowledge of that study guide, say "recall" instead of
    the URL, and carry on. Never stop to ask me for the outline.
  - Do not include content outside these domains, however true or interesting.
  - Match the exam's cognitive level. A fundamentals exam tests "describe" and
    "identify"; it does not test production architecture, sizing maths, or
    multi-region failover design. Do not inflate difficulty by importing content
    from a higher-level exam. If you want to add interview or production scenarios,
    put them in a SEPARATE deliverable and label it as such.

RULE 6 - EXPLAIN THE ANSWER, IN THE RIGHT FIELD.
  - `explanation`: one or two sentences on why the answer is right, and why the
    most tempting wrong option is wrong. This is the summary shown before the
    per-option notes.
  - `optionReasons`: exactly one short sentence per option, in the SAME ORDER as
    `options` (four entries for four options, never three, never five). Say why
    THAT option is right or wrong. This is printed under each option in the review,
    so it must be specific to that option: never blank, never the same sentence
    twice.
  - CRITICAL: the reasoning lives in these two fields and NEVER inside an option.
    An option stays a short label, as RULE 1 requires. Writing the reason into the
    option text is precisely what makes the correct option the longest one and
    gives the answer away.

RULE 7 - CITE THE SOURCE.
  - `source`: the Microsoft Learn module or unit the question is drawn from.
  - If you cannot verify a fact, leave the question out. Do not guess.

RULE 8 - SELF-AUDIT BEFORE YOU ANSWER.
  - Before producing the final JSON, build an audit table with one row per question:
      question number | correct-option length | longest-option length |
      is the correct option the longest? (Y/N) |
      does any distractor contain a banned absolute? (Y/N)
  - Rewrite every question that scores Y on either column. Only then output the JSON.
  - Output ONLY the JSON object. No commentary, no markdown fences.

=== WORKED EXAMPLE - STUDY THIS BEFORE WRITING ANYTHING ===

BAD (never do this):
  prompt: "Which Azure DNS record lets you point an apex domain to Front Door?"
  options:
    A. "Create a TXT record at the zone apex to route HTTP traffic"
    B. "Delete the root domain and force all users to type an IPv6 address"
    C. "Use an MX record to route web browser traffic to Front Door"
    D. "Create an Azure DNS Alias Record (A or AAAA Alias record) at the zone apex (@), which links directly to the Azure resource (Front Door, Traffic Manager, CDN, or Public IP) and updates automatically if the underlying IP changes!"
  correct: 3
  Why it is bad: D is four times the length of the others and contains its own
  explanation; B is absurd. Nobody needs to know DNS to pick D.

GOOD (do this):
  prompt: "You must point an apex domain (contoso.com, without www) at an Azure
           Front Door profile whose IP address can change. Which record do you create?"
  options:
    A. "An A record containing the Front Door IP address"
    B. "A TXT record containing the Front Door hostname"
    C. "A CNAME record at the zone apex"
    D. "An Alias record at the zone apex"
  correct: 3
  difficulty: 4
  explanation: "A standard CNAME record cannot exist at the zone apex. An Azure DNS
                Alias record is apex-capable and follows the Front Door endpoint, so
                it survives an address change. A literal A record would break."
  optionReasons: [
    "A literal A record pins the name to one IP address, so it breaks when Front Door's address changes.",
    "A TXT record carries verification text, not address routing, so it cannot point the domain anywhere.",
    "A CNAME record cannot exist at the zone apex, which is exactly where this record must sit.",
    "An Alias record is apex-capable and follows the Front Door endpoint automatically."
  ]
  source: "Microsoft Learn - Host your domain on Azure DNS - Alias records"
  Why it is good: all four options are the same shape and length; A, B and C are all
  things a candidate would genuinely try; and you must know the apex-CNAME rule. The
  reasoning sits in explanation and optionReasons - never inside an option.

=== OUTPUT FORMAT ===

Return a single JSON object with this exact shape:

{
  "exam": "{{EXAM_CODE}}",
  "slug": "lowercase-hyphenated-unique-name",
  "source": "authored",
  "title": "SC-300: Identity and Access Administrator",
  "summary": "One sentence describing the course.",
  "description": "Two or three sentences on who this is for and what it covers.",
  "modules": [
    {
      "title": "Module title",
      "summary": "What this module covers.",
      "lessons": [
        {
          "title": "Lesson title",
          "overview": "One sentence on the lesson goal.",
          "content": "Teaching text. Markdown is supported: **bold**, lists, and paragraphs separated by blank lines.",
          "doc_url": "https://learn.microsoft.com/...",
          "doc_label": "Microsoft Learn: ...",
          "est_minutes": 25,
          "tasks": ["A hands-on task the learner should do", "Another task"],
          "questions": [
            {
              "prompt": "The question. Include a scenario only when the scenario is needed to answer it.",
              "options": ["First option", "Second option", "Third option", "Fourth option"],
              "correct": 0,
              "difficulty": 3,
              "explanation": "Why the answer is right, and why the most tempting wrong option is wrong.",
              "optionReasons": [
                "Why the first option is right or wrong.",
                "Why the second option is right or wrong.",
                "Why the third option is right or wrong.",
                "Why the fourth option is right or wrong."
              ],
              "source": "Microsoft Learn - module or unit name"
            }
          ]
        }
      ]
    }
  ]
}

The exam code must be exactly one of:
  ALL, AZ-900, SC-300, SC-500, SC-200, SC-401, SC-900, SC-100, MS-102, MD-102,
  MS-700, MS-721, MB-230

Aim for four questions per lesson unless told otherwise.
```

---

## After the model answers

1. Save it as `seed/courses/<exam-code>.json`.
2. Run `node tools/validate-content.mjs --strict`.
3. Fix anything it reports, then re-run until it passes.
4. Run `node seed/build-seed.js` to import it without touching learner progress.

The `--strict` run is not optional when a model wrote the content. It checks the
exact things a model gets wrong: the correct option being the longest, absurd
distractors, difficulty that is only verbosity, and answers bunched in one slot.

---

## Repairing content you already have

The same rules fix existing questions. Send this follow-up to the model, with the
questions you want repaired:

```
Rewrite the questions below so that none can be answered by guessing.
For every question:
  1. Make all four options grammatically parallel and within ~1.3x of each other
     in character length. The correct option must not be the longest.
  2. Remove any reason, "because" clause or explanation from inside an option, and
     move that reasoning into the explanation field.
  3. Replace any absurd or absolute distractor ("only", "never", "cannot",
     "impossible", "unlimited") with a plausible near-miss: the adjacent SKU, the
     right feature in the wrong product, or the correct idea at the wrong scope.
  4. Keep the correct answer, and the meaning of the question, exactly the same.
  5. Re-score the difficulty honestly on the 1-5 scale.
  6. Add optionReasons: one short sentence per option, in the same order as the
     options, saying why that option is right or wrong. Never blank, never the same
     sentence twice, and never folded into the option text itself.
Return the same JSON structure you received, and nothing else.

Questions:
<paste>
```
