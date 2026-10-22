# GCP-AGENTIC-ARCH — Professional Certificate in Agentic Architect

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

- **Exam code:** GCP-AGENTIC-ARCH
- **Course slug:** gcp-agentic-architect
- **Examining body:** Google Cloud
- **The bank has 164 questions and needs 6 more.**

## The published blueprint

Domain 1: Building agents using low-code tools (~13%)
Domain 2: Using coding agents for application development (~17%)
Domain 3: Developing custom agents (~33%)
Domain 4: Evaluating and deploying agentic workflows (~22%)
Domain 5: Securing and governing agentic workflows (~15%)

## Where the facts come from

- the examination page: https://cloud.google.com/certification/agentic-architect

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
6 questions across the lessons in proportion to how much of the syllabus each
one covers, and give every lesson at least one question.

- GCP-AGENTIC-ARCH-d1s1 — 1.1 Configuring agentic workflows and behaviour with low-code tools   (domain: Domain 1: Building agents using low-code tools (~13%))
- GCP-AGENTIC-ARCH-d1s2 — 1.2 Connecting enterprise and multimodal data to Gemini Enterprise   (domain: Domain 1: Building agents using low-code tools (~13%))
- GCP-AGENTIC-ARCH-d1s3 — 1.3 Designing the conversation, the hand-over and the standing instruction   (domain: Domain 1: Building agents using low-code tools (~13%))
- GCP-AGENTIC-ARCH-d2s1 — 2.1 Giving a coding agent its tools, its skills and a sandbox   (domain: Domain 2: Using coding agents for application development (~17%))
- GCP-AGENTIC-ARCH-d2s2 — 2.2 Customising coding agents for enterprise workflows   (domain: Domain 2: Using coding agents for application development (~17%))
- GCP-AGENTIC-ARCH-d2s3 — 2.3 Connecting a coding agent to its tools, and keeping the blast radius small   (domain: Domain 2: Using coding agents for application development (~17%))
- GCP-AGENTIC-ARCH-d2s4 — 2.4 Running the coding agent in a sandbox, and controlling what it may change   (domain: Domain 2: Using coding agents for application development (~17%))
- GCP-AGENTIC-ARCH-d3s1 — 3.1 Designing and building agentic workflows in code   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s2 — 3.2 Sessions, memory and the skills an agent is given   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s3 — 3.3 Integrating enterprise domain knowledge and agent permissions   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s4 — 3.4 Orchestrating and coordinating agentic workflows   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s5 — 3.5 Choosing the model, and shaping the agent around it   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s6 — 3.6 Grounding the agent: retrieval, embeddings and reranking   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d3s7 — 3.7 Designing the hand-offs: sequential, parallel and graph workflows   (domain: Domain 3: Developing custom agents (~33%))
- GCP-AGENTIC-ARCH-d4s1 — 4.1 Evaluating agents in development and in production   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%))
- GCP-AGENTIC-ARCH-d4s2 — 4.2 Deploying and scaling production workloads   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%))
- GCP-AGENTIC-ARCH-d4s3 — 4.3 Building the test set, and the pipeline that keeps testing it   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%))
- GCP-AGENTIC-ARCH-d4s4 — 4.4 Choosing the runtime, and finding the fault in a live agent   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%))
- GCP-AGENTIC-ARCH-d5s1 — 5.1 Configuring agent security and governance   (domain: Domain 5: Securing and governing agentic workflows (~15%))
- GCP-AGENTIC-ARCH-d5s2 — 5.2 Implementing secure agent behaviour and execution   (domain: Domain 5: Securing and governing agentic workflows (~15%))
- GCP-AGENTIC-ARCH-d5s3 — 5.3 Following one request through the secure path   (domain: Domain 5: Securing and governing agentic workflows (~15%))

## What to hand back

The JSON object, exactly as specified above, with 6 questions in it. Nothing
else except the two short lines of self-check at the end.
