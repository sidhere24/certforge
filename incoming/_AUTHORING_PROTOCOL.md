# Authoring protocol — GATE previous-year-style question batches

Read this file fully before writing anything.

## What you are producing

One JSON file per GATE branch, containing **three lessons**:

1. **Technical** — the branch's own subject, exam-style.
2. **General Aptitude & Reasoning** — quantitative aptitude, series, ratios, logic.
3. **English** — grammar, vocabulary, sentence correction.

15–18 questions total (roughly 8–10 technical, 4–5 aptitude, 3 English).

These are **authored** questions written in the exam's style. Never claim they are
verbatim reproductions of a past paper, and never reference a specific year as the
source.

## File shape

```json
{
  "slug": "gate-XX",
  "exam": "GATE-XX",
  "source": "authored",
  "title": "GATE <Branch Name>",
  "modules": [
    {
      "title": "Previous Year Questions - GATE XX (Part 1)",
      "lessons": [
        {
          "title": "Previous Year Questions - GATE XX Technical (Part 1)",
          "overview": "One sentence.",
          "content": "Two or three sentences on what the lesson covers.",
          "est_minutes": 18,
          "tasks": [
            "Attempt each question, then verify against the explanation",
            "For a wrong answer, state why each distractor is wrong"
          ],
          "questions": [
            {
              "prompt": "...",
              "options": ["...", "...", "...", "..."],
              "correct": 0,
              "difficulty": 2,
              "explanation": "Two or three sentences containing the actual reasoning or calculation.",
              "optionReasons": ["Correct: ...", "Incorrect: ...", "Incorrect: ...", "Incorrect: ..."]
            }
          ]
        }
      ]
    }
  ]
}
```

## Non-negotiable rules

1. **Four options per question.** All distinct, all non-empty strings. No duplicates.
2. **`optionReasons` has exactly four entries**, position-aligned with `options`.
3. **Exactly one reason starts with `"Correct:"`**, and its array index equals
   `correct`. All others start with `"Incorrect:"`. A wrong key ships a wrong answer
   to a learner — this is the rule that matters most.
4. **Do the arithmetic twice.** If the true answer is not among your four options,
   fix the options. Never fudge the key to fit a broken option list.
5. **No hedging text.** Never write "wait", "hmm", "let me recompute", "actually"
   or similar mid-thought inside an explanation or reason. Clean final prose only.
6. **One defensible answer only.** If two options could both be argued correct,
   rewrite the question.
7. **No duplicate prompts.** Read the branch's existing seed file first and avoid
   repeating any prompt.
8. **Difficulty** is an integer 1–5. Use mostly 2–3, some 4.

## Verification (required — do not skip)

From `C:\CertForge`:

```
node tools/check-answer-key-alignment.mjs --require-labels incoming/<file>.json
```

It must print `Result: OK`. If it reports failures, fix the file and run it again
until it passes.

Then confirm the JSON parses:

```
node -e "JSON.parse(require('fs').readFileSync('incoming/<file>.json','utf8')); console.log('valid')"
```

## Forbidden

- Do **not** run `tools/apply-course-file.mjs`.
- Do **not** modify anything under `seed/` or `data/`.
- Do **not** touch the database (the shared instance has real learner data).
- Do **not** create or edit any file other than your one assigned file.

## Report back

- the file path
- total question count
- the gate's `Result:` line
- one line naming the technical topics you covered
