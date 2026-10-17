# Content Format — how to add new exams safely

This is the contract for exam content. Anything that follows it imports cleanly.
Anything that does not is **rejected with a reason**, instead of quietly
corrupting the database.

You do not need to be technical to use this. Follow three steps.

---

## How it works

1. **Generate** — copy the prompt from **[`AI_CONTENT_PROMPT.md`](./AI_CONTENT_PROMPT.md)**
   into a fresh Gemini / ChatGPT / Claude conversation.
2. **Save** — put the result as one `.json` file in `seed/courses/`.
   One file per exam. Name it after the exam, e.g. `sc-300.json`.
3. **Check** — run:

   ```
   node tools/validate-content.mjs --strict seed/courses/sc-300.json
   ```

   For anything a **model** wrote, always use `--strict`. It blocks content a
   student could beat by guessing, not just content that is malformed. Naming the
   file limits the run to that one file, so the rest of the library cannot fail
   it.

   If it says `Result: OK`, you are safe. If it lists `[FAIL]` lines, fix those
   and run it again. Then restart the app, which imports new files automatically.

   Run it with no filename and no `--strict` to check the whole library at once,
   with quality problems reported as warnings rather than failures.

---

## The five rules that matter most

### 1. `correct` counts from **ZERO**, not one

This is the single most common mistake, and it is the one that silently breaks
an exam. `0` means the **first** option.

```json
"options": ["Patching the hypervisor", "Physical security", "Protecting data", "Patching the runtime"],
"correct": 2
```

`correct: 2` here is **"Protecting data"** — the third option, because counting
starts at 0. If you mean the first option, write `0`. To mean the last, write `3`.

### 2. Always four options

Four choices per question, matching the real Microsoft exams.

### 3. Vary where the answer sits

If most answers are option 2, students pass by always picking B. The validator
warns you when this happens. Aim for a roughly even spread.

If a file arrives with the answers bunched up, you do not have to redo it by
hand. Run:

```
node tools/rebalance-answers.mjs          # shows what it would change
node tools/rebalance-answers.mjs --write  # applies it
```

It moves each correct answer to a balanced position and carries the answer
itself along with it, along with the matching explanation reason, so nothing is
ever re-labelled. It refuses to write if any safety check fails.

### 4. Make the wrong answers as detailed as the right one

If the correct answer is always the longest, students spot it without knowing
the subject. Wrong answers should be genuine, plausible mistakes — not obviously
shorter.

### 5. Every question needs a `difficulty` from 1 to 5

| Value | Meaning | Example |
|---|---|---|
| 1 | Recall | "What does SSO stand for?" |
| 2 | Understanding | "Why does Zero Trust remove the network perimeter?" |
| 3 | Application | "An alert shows DCSync traffic — which tool investigates it?" |
| 4 | Analysis | "Given these three signals, which control applies first?" |
| 5 | Judgement | "Two controls both satisfy policy — which is best practice?" |

---

## The template — start from this

Every exam file looks like this. Replace the content, keep the shape.

```json
{
  "exam": "SC-300",
  "slug": "sc-300-identity-access-administrator",
  "source": "authored",
  "title": "SC-300: Identity and Access Administrator",
  "summary": "One sentence describing the course.",
  "description": "Two or three sentences on who this is for and what it covers.",
  "modules": [
    {
      "title": "Implement identities in Microsoft Entra",
      "summary": "What this module covers.",
      "lessons": [
        {
          "title": "Manage users and groups",
          "overview": "One sentence on the lesson goal.",
          "content": "The teaching text. Markdown is supported - see \"What the lesson renderer supports\" below.",
          "est_minutes": 25,
          "doc_url": "https://learn.microsoft.com/en-us/entra/identity/",
          "doc_label": "Microsoft Learn: Entra ID",
          "tasks": [
            "Create a user in Entra ID from memory",
            "Assign a licence through group membership"
          ],
          "interview": [
            {
              "q": "A team wants every new hire to get the right access automatically. How would you design that?",
              "a": "Use a **dynamic group** with a membership rule on the user attribute that already distinguishes the team, for example `department`.\n\n- The rule runs on its own, so nobody has to remember to add the new hire.\n- Access is granted to the group once, and the group is the thing that changes.\n\nThe trade-off: a bad attribute in the source system silently puts someone in the wrong group, so the attribute is now part of your access-control path and has to be governed.",
              "why": "Tests whether you know a membership rule from an access grant, and whether you can name the risk of automating it."
            }
          ],
          "questions": [
            {
              "prompt": "Which object grants access through group membership rather than direct assignment?",
              "options": [
                "A dynamic group",
                "A security group",
                "An administrative unit",
                "A service principal"
              ],
              "correct": 1,
              "explanation": "A security group is assigned access; membership then grants it. Dynamic groups are a membership rule, not a grant mechanism.",
              "difficulty": 2
            }
          ]
        }
      ]
    }
  ]
}
```

### Required in every file

| Field | Notes |
|---|---|
| `exam` | Must be one of the codes listed below — otherwise the course is unreachable |
| `slug` | Unique across all files, lowercase, hyphens |
| `title`, `summary`, `description` | Plain text |
| `modules` | At least one, each with `title` and at least one `lesson` |

### Required in every lesson

`title`, `overview`, `content`, `tasks` (a list), `questions` (a list).

### Optional, but the reason people come back: `interview`

A list of `{ "q": ..., "a": ..., "why": ... }`. It renders as an **Interview prep**
panel under the lesson, with the answer behind a "Show a strong answer" toggle.
`q` and `a` are required by the validator; `why` is optional and is shown as
"What they are testing".

This is how the app serves people preparing for an interview on the same material
they are being examined on. Aim for 3-5 entries per lesson, written as an
interviewer actually speaks, with `a` in full Markdown.

```json
"interview": [
  {
    "q": "A team wants every new hire to get the right access automatically. How would you design that?",
    "a": "Use a **dynamic group** with a membership rule on the attribute that already distinguishes the team.",
    "why": "Tests whether you know a membership rule from an access grant."
  }
]
```

### Required in every question

`prompt`, `options` (2 or more, 4 recommended), `correct`, `explanation`,
`difficulty`.

### Optional, but recommended: `optionReasons`

`explanation` is one sentence about the right answer. `optionReasons` is a list of
one sentence **per option**, position-aligned with `options`. The app prints each
one under its own option in the quiz review, which is what turns the review from
"the answer was B" into "B is right, and here is what each of the other three got
wrong."

```json
{
  "prompt": "Which object grants access through group membership rather than direct assignment?",
  "options": ["A dynamic group", "A security group", "An administrative unit", "A service principal"],
  "correct": 1,
  "explanation": "A security group is assigned access; membership then grants it.",
  "difficulty": 2,
  "optionReasons": [
    "A dynamic group is a membership rule, not a way to grant access.",
    "A security group is assigned access directly; its membership then inherits that access.",
    "An administrative unit scopes administration, it does not grant access to a resource.",
    "A service principal is an identity for an application, not a way to grant user access."
  ]
}
```

The list must hold exactly as many entries as `options` — the validator **fails**
if it does not, because a shifted list would explain the wrong option — and no
entry may be blank. `explanation` stays required: it is shown on its own when a
question has no `optionReasons`, and beside them when it says something the correct
option's note does not. Write the sentence itself; the legacy banks carry
`CORRECT:` / `WRONG:` prefixes from their original conversion and the importer
strips those, but new content does not need them.

---

## What the lesson renderer supports

`overview` and `content` are rendered as a safe subset of Markdown. Everything is
escaped first, then this subset is re-introduced, so no author text can inject
markup. Write only what is in this table — anything else shows up as literal
characters.

| You write | You get |
|---|---|
| `## Heading` | a heading (`#` is the biggest, `###` a sub-heading) |
| `- item` or `* item` | a bulleted list |
| `1. item` | a numbered list |
| `> text` | a quote block |
| `---` | a horizontal rule |
| a fenced ` ``` ` block | a code block |
| `**bold**`, `*italic*`, `` `code` `` | styled text |
| `[label](https://…)` | a link that opens in a new tab |
| `![caption](/assets/screenshots/…)` | an image, shown as a caption under it |

**Not supported:** tables, nested lists, raw HTML, and images from anywhere other
than `https:` or `/assets/`. A paragraph that contains nothing but one image is
rendered as a figure with the alt text as its caption.

> Screenshots are a two-step job. A text model cannot screenshot a live portal, so
> it writes the click-path walkthrough and a `screenshotPlan`, and a
> browser-capable agent captures the real images afterwards. See
> **[`STUDY_GUIDE_PROMPT.md`](./STUDY_GUIDE_PROMPT.md)**.

---

## Exam codes you can use

A course whose `exam` is not in this list is **orphaned** — it exists but no
student can ever find it by exam. The validator blocks that.

| Code | Certification |
|---|---|
| `ALL` | Security & Enterprise Admin Multi-Track Suite |
| `AZ-900` | Azure & AI Fundamentals |
| `SC-300` | Identity and Access Administrator Associate |
| `SC-500` | Cloud and AI Security Engineer Associate |
| `SC-200` | Security Operations Analyst Associate |
| `SC-401` | Information Protection and Compliance Administrator |
| `SC-900` | Security, Compliance, and Identity Fundamentals |
| `SC-100` | Cybersecurity Architect Expert |
| `MS-102` | Microsoft 365 Administrator Expert |
| `MD-102` | Endpoint Administrator Associate |
| `MS-700` | Teams Administrator Associate |
| `MS-721` | Collaboration Communications Systems Engineer |
| `MB-230` | Dynamics 365 Customer Service Functional Consultant |

> To add a brand-new exam, first add it to
> `seed/raw/MICROSOFT_EXAM_CATALOG.json`, then write the course file.

---

## What the validator checks

The validator reads **everything that feeds the database**, not just the course
files you write. It also checks the shared question banks in `seed/raw/`, which
hold roughly 140 further questions. Nothing is left unchecked.

**Blocking errors** — must be fixed before content can be imported:

- the file is valid JSON
- `exam` exists in the catalogue
- `slug` is present and unique
- every question has a `prompt`
- every question has at least two usable options, with no blank or duplicate options
- **every `correct` is a whole number inside the range of its options**
- `difficulty`, when present, is a whole number from 1 to 5
- a reason list (the per-option "why") is the same length as its options, and no
  note in it is blank
- an `interview` entry has both a `q` and an `a` (the field itself is optional)
- no duplicate question anywhere across all exams

**Quality failures** — these block the run only when you pass `--strict`. They
describe questions a student can answer **without knowing the subject**, which is
the failure mode of every AI-generated bank:

- the correct answer is the longest option, or correct options average more than
  1.5x the length of the distractors — *a student can score by picking the longest
  option and never reading the question*
- more than 30% of questions carry a distractor nobody would pick (an absolute
  such as "never" / "cannot", or an option that refutes itself)
- "difficulty" tracks length instead of reasoning — level 5 is mostly just longer
  than level 1
- more than half the answers sit in one position, making the quiz guessable
- `difficulty` is missing, so difficulty-based quizzes cannot work

**Warnings** — worth fixing, will not block you:

- missing `explanation`
- two options sharing one reason, which usually means one of them is wrong
- missing `overview`, `content` or `tasks`
- one difficulty level holding most of the questions

---

## The prompt to give the model

The generation prompt lives in its own file, because it is the part you copy and
paste most often: **[`AI_CONTENT_PROMPT.md`](./AI_CONTENT_PROMPT.md)**.

That file contains the full prompt, a worked good-vs-bad example the model can
copy, the exact JSON shape, and a shorter follow-up prompt for **repairing
questions you already have**.

For building **every** exam, one after another — the knowledge base and the
question bank together — use **[`KNOWLEDGE_BANK_PROMPT.md`](./KNOWLEDGE_BANK_PROMPT.md)**
instead. It has a Gemini version and a model-agnostic version, and it explains
what the first attempt at that job got wrong.

For the **teaching text, screenshots, interview prep and scenario questions** — the
study-guide half of the product — use
**[`STUDY_GUIDE_PROMPT.md`](./STUDY_GUIDE_PROMPT.md)**. It has a Gemini version, a
model-agnostic version, and the capture pass that turns a `screenshotPlan` into real
images.

---

## Adding a new exam, step by step

1. Ask the model for the content using the prompt in
   [`AI_CONTENT_PROMPT.md`](./AI_CONTENT_PROMPT.md).
2. Save its answer as `seed/courses/<exam-code>.json` (lowercase, e.g. `sc-300.json`).
3. Run `node tools/validate-content.mjs --strict seed/courses/<exam-code>.json`.
4. Fix anything marked `[FAIL]`, and re-run until it reports `Result: OK`.
5. Run `node seed/build-seed.js`. New courses are added; existing student
   progress is never touched.
6. Open the app and confirm the new exam appears.

> **Only ever add files.** Never edit or delete an existing course file to
> "fix" something — the seeder matches courses by `slug`, and a changed slug
> creates a duplicate instead of an update.
