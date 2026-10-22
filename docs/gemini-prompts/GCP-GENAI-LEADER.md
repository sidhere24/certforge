# GCP-GENAI-LEADER — Google Cloud Generative AI Leader

You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## The shape of the answer

Return **only** a JSON object, no prose before or after it, in exactly this shape:

```json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
```

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, and every question in the lesson list below used at least once.

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** GCP-GENAI-LEADER
- **Course slug:** gcp-generative-ai-leader
- **Examining body:** Google Cloud
- **The bank has 161 questions and needs 9 more.**

## The published blueprint

Domain 1: Fundamentals of gen AI (~30%)
Domain 2: Google Cloud’s gen AI offerings (~35%)
Domain 3: Techniques to improve gen AI model output (~20%)
Domain 4: Business strategies for a successful gen AI solution (~15%)

## Where the facts come from

- the examination page: https://cloud.google.com/certification/generative-ai-leader

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
9 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- GCP-GENAI-LEADER-d1s1 — 1.1 What generative AI is, and what it is not   (domain: Domain 1: Fundamentals of gen AI (~30%))
- GCP-GENAI-LEADER-d1s2 — 1.2 Data readiness: what a model can actually learn from   (domain: Domain 1: Fundamentals of gen AI (~30%))
- GCP-GENAI-LEADER-d1s3 — 1.3 The five layers of the generative AI landscape   (domain: Domain 1: Fundamentals of gen AI (~30%))
- GCP-GENAI-LEADER-d1s4 — 1.4 Google’s foundation models: Gemini, Gemma, Imagen and Veo   (domain: Domain 1: Fundamentals of gen AI (~30%))
- GCP-GENAI-LEADER-d2s1 — 2.1 Why Google Cloud for generative AI   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%))
- GCP-GENAI-LEADER-d2s2 — 2.2 Prebuilt generative AI for the business: the Gemini app, Gemini Enterprise and Workspace   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%))
- GCP-GENAI-LEADER-d2s3 — 2.3 Search and the Customer Engagement Suite   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%))
- GCP-GENAI-LEADER-d2s4 — 2.4 Building with AI: the platform, Model Garden, AutoML and RAG   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%))
- GCP-GENAI-LEADER-d2s5 — 2.5 What agent tooling is for: extensions, functions, data stores and plugins   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%))
- GCP-GENAI-LEADER-d3s1 — 3.1 What foundation models get wrong, and how to fix it   (domain: Domain 3: Techniques to improve gen AI model output (~20%))
- GCP-GENAI-LEADER-d3s2 — 3.2 Prompt engineering: the techniques and when each one pays   (domain: Domain 3: Techniques to improve gen AI model output (~20%))
- GCP-GENAI-LEADER-d3s3 — 3.3 Grounding: three kinds of source, and the settings that shape the answer   (domain: Domain 3: Techniques to improve gen AI model output (~20%))
- GCP-GENAI-LEADER-d4s1 — 4.1 Making the business case and adopting gen AI   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%))
- GCP-GENAI-LEADER-d4s2 — 4.2 Secure AI: the framework and the controls   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%))
- GCP-GENAI-LEADER-d4s3 — 4.3 Responsible AI: transparency, privacy, fairness and accountability   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%))

## What to hand back

The JSON object, exactly as specified above, with 9 questions in it. Nothing
else except the two short lines of self-check at the end.
