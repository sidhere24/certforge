# LEARNING_SCIENCE.md — how to teach, for CertForge

*An evidence-based contract for the person (or model) who writes a CertForge lesson.*

This document is the **why** behind
[`CONTENT_TEACHING_SPEC.md`](CONTENT_TEACHING_SPEC.md), which is the **what**. The
teaching spec says "define every term on first use" and "one lesson, one job".
This document says what the research says that makes those rules true, and — more
importantly — what the research says that the teaching spec *does not yet say*.

Everything quantitative below is sourced. Effect sizes are given with the
comparison condition, because an effect size without one is marketing. Where the
literature is contested or thin, that is said explicitly rather than smoothed
over. Sources are listed as plain URLs at the end.

---

## 0. The learner, and the one constraint that drives every decision

CertForge's learner (from `CONTENT_TEACHING_SPEC.md` §0):

- a working professional, studying alone, in the evening;
- studying for a certification they need for a job or a contract;
- **no prior exposure to this exam's subject** — many are studying this subject
  for the first time in their lives;
- some general IT literacy and the vocabulary of their own job;
- a phone or a laptop and **about 20 minutes**;
- **no access to the product console and no budget for one**.

Every rule below is downstream of that. In particular:

1. **The learner has no schema.** Novices do not have the cognitive structures
   that let an expert skim a manual. Cognitive Load Theory (Sweller) and
   Willingham's "usable knowledge" principle say the same thing from two
   directions: without prior domain knowledge, a learner cannot decode jargon,
   cannot find the relevant part of a long page, and cannot tell a plausible
   statement from a true one. This is the single most important fact about the
   CertForge audience, and it is why almost every other lesson in this
   repository that assumes a working practitioner is wrong for this audience.
2. **The learner has ~20 minutes.** This is not a constraint to apologise for; it
   is a design input. A 20-minute sitting is a *good* unit of study if it is
   spaced (§2.1) and if it ends in retrieval (§6). It is a bad unit if it is
   massed or if it ends in "read the summary again".
3. **The learner has no console.** This makes simulated and narrated practice
   non-negotiable (§7), and it rules out the "just try it" advice that most
   vendor documentation gives.

Willingham's summary of the same point is the one to keep in your head:
human thinking is slow and unreliable, content knowledge is a prerequisite for
thinking skills, and practice is how you buy the mental "room" to think. For a
first-time learner on a 20-minute clock, that means: **facts first, then the
decision, then practice.**

---

## 1. The evidence at a glance

| Technique | Effect size (and comparison) | Source |
|---|---|---|
| Practice testing / retrieval practice | **g = 0.61** (fixed-effects, 272 effect sizes, 118 articles, 15,427 participants) vs. non-retrieval study conditions; **g = 0.51** vs. restudy alone; **g = 0.93** vs. no-activity/filler | Adesope, Trevisan & Sundararajan (2017) |
| Practice testing in real classrooms | **d = 0.56** (72 effect sizes, 19 publications, psychology courses) | Schwieren, Barenberg & Dutke (2017) |
| Frequent classroom testing | **d ≈ 0.23** (35 classroom studies); gains grow with frequency but with diminishing returns | Bangert-Drowns, Kulik & Kulik (1991) |
| Distributed practice (spacing) | Robust across 839 assessments / 317 experiments / 184 articles; spaced > massed at every retention interval tested | Cepeda et al. (2006) |
| Spacing, optimal gap | Optimal gap ≈ **20–40% of a 1-week** retention delay, falling to **5–10% of a 1-year** delay | Cepeda et al. (2008) |
| Interleaving (vs. blocking) | **d = 0.68** in a direct replication; learners *systematically mispredict* which condition helps them | Kornell & Bjork (2008); Birnbaum et al. (2012) |
| Self-explanation prompts | **g = 0.55** (69 effect sizes, 5,917 participants) | Bisra et al. (2018) |
| Generation (produce vs. read) | **d = 0.40** overall (445 effect sizes, 86 studies); incidental learning **0.65** vs. intentional **0.32** | Bertsch et al. (2007) |
| Worked examples (novices) | Better learning, lower mental effort, faster acquisition, better transfer than problem-solving first; **effect reverses for experts** (expertise reversal) | Sweller & Cooper (1985); Sweller et al. (1998); Kalyuga et al. (2001) |
| Dual coding (words + graphics) | **d = 1.67** (multimedia principle, Mayer 2017); **g = 0.68** in a 2025 meta-analysis | Mayer (2017); also 2025 EER meta-analysis |
| Coherence / removing seductive detail | **d = 0.70** (Mayer 2017); **g = 1.00** for "removing seductive detail" in the 2025 meta-analysis; seductive details cost **d = 0.27** retention, **0.65** transfer | Mayer (2017); Rey (2012); Sundararajan & Adesope (2020) |
| Segmenting (user-paced chunks) | **d = 0.70** in Mayer (2017), but only **g = 0.19 (n.s.)** in the 2025 meta-analysis — contested | Mayer (2017); 2025 EER meta-analysis |
| Redundancy (don't duplicate narration as text) | **d = 0.87** | Mayer (2017) |
| Pretesting (answer before reading) | **Pretesting > posttesting** on 5-min and 48-h criterial tests across 5 experiments (n = 1,573) | Pan & Sana (2021) |
| Formative assessment | Frequently quoted **0.4–0.7**, but the range is contested (only 42 usable effect sizes found in a later review) | Black & Wiliam (1998); Dunn & Mulvenon (2009) |
| Mastery learning | Positive across **108 controlled evaluations**; stronger for weaker students; costs instructional time | Kulik, Kulik & Bangert-Drowns (1990) |
| Implementation intentions (if–then plans) | **d = 0.65** (94 tests, 8,461 participants), CI [.60, .70] | Gollwitzer & Sheeran (2006) |
| Gamification → learning outcomes | **r = 0.31**, CI [.11, .47] (small); effect larger on **extrinsic** than intrinsic motivation | Sailer & Homner (2019); Kurnaz & Koçtürk (2025) |
| Autonomy support → self-determined motivation | Competence > autonomy > relatedness as predictors; teacher autonomy support > parental | Bureau et al. (2022) |
| Concrete tangible rewards → intrinsic motivation | Expected tangible rewards undermine intrinsic motivation when perceived as controlling | Deci, Koestner & Ryan (1999) |

**What the table means for a certification product.** The three biggest levers
for CertForge learners are, in order: (1) **retrieval practice** — every lesson
ends in questions the learner must answer from memory, not recognise;
(2) **spacing** — the same concept must come back days later, not be
re-read in the same sitting; (3) **worked examples before practice** — a
first-time learner cannot problem-solve their way into a schema, they must
be shown one. Everything else is decoration on top of those three.

Note what is *not* in the table: learning styles (Willingham 2018 — the belief
is common, the effect is nil), and "learning styles" tailoring should not
appear in a CertForge lesson.

---

## 2. Q1 — What is the unit of learning, and how long is a sitting?

### 2.1 The unit of learning is a **schema**, not a fact and not a task

The research does not talk about "facts" as units of learning; it talks about
**schemas** — organised mental structures that let a person handle a class of
situations. Sweller's cognitive load theory is the standard account: a schema
is a chunk, and chunks are the unit of working memory. A learner with no
schema in the subject sees thousands of unconnected items. A learner with a
schema sees one item and knows what to do with it.

This maps onto Bloom's revised taxonomy (Anderson & Krathwohl, 2001), which is
more useful than the original pyramid because it has **two independent
dimensions**:

- **Knowledge type**: factual, conceptual, procedural, metacognitive.
- **Cognitive process**: remember, understand, apply, analyse, evaluate, create.

Certification exams are not primarily factual-knowledge exams. That is why
MCQ items are hard: they require you to *apply* a *concept* to an *unfamiliar
scenario*, or to *analyse* two near-identical services and pick the one that
differs. So a CertForge lesson that teaches only facts is teaching the wrong
thing, and a lesson that teaches only procedures leaves the learner unable to
choose.

**The limit of Bloom.** The revised taxonomy is a *classification* instrument,
not a developmental staircase. Anderson and Krathwohl explicitly describe the
hierarchy as "relaxed" — mastery of "remember" is **not** a strict
prerequisite for mastery of "apply". So do not build a course as a ladder
where every concept must be "mastered" before the next. And do not use Bloom
verbs as a substitute for a learning objective: a verb in a table cell is not
an outcome.

**The right unit, stated plainly:**

> **One CertForge lesson = one concept, anchored to one concrete worked
> example, ending in one decision the learner can now make correctly.**

Not:
- a single fact (too small — a fact with no schema is inert; it does not
  survive a scenario question);
- a whole task or workflow (too large — a task's intrinsic load exceeds what
  a novice can hold, and you cannot segment a task you cannot see);
- a vendor feature list (not a concept; a list is not a mental model).

**Concrete consequences of "one concept":**

- The lesson's title is a concept, not a noun. "Conditional Access policies" is
  a concept. "Setting up MFA" is a task. "Microsoft Entra ID" is a product.
  Only the first is a lesson title.
- A concept lesson must include the **boundary**: what the concept is *not*, and
  which adjacent concept it gets confused with. The confusion pair is the
  examinable part.
- Facts belong *inside* a concept lesson, as the evidence for the concept —
  not as their own lessons. A lesson that is a list of vendor limits has no
  schema and will not transfer.
- Skills (procedural knowledge — "how do I create a storage account") are a
  different unit: a **procedure**, taught as worked example → completion →
  fading (Renkl & Atkinson; Ward & Sweller), with the worked example fully
  worked for a true novice and progressively less complete as the learner
  improves. Because CertForge learners have no console, the procedure is
  *narrated and simulated*; see §7.

**Mastery learning, carefully.** Kulik, Kulik & Bangert-Drowns (1990) found
mastery programs positive across 108 controlled evaluations, **stronger for
weaker students**, but with two costs: mastery programs may **increase time on
task**, and the effect on standardised test outcomes was smaller than the
effect on criterion tests (Slavin's reanalysis put the standardised-test gain
at ~0.27). For CertForge this means: **mastery gates are dangerous for a
self-study product with a 20-minute budget and no deadline**, because a learner
who fails a quiz gets sent back to re-read, and re-reading is the one thing
that does not work (§6.1). If CertForge gates on mastery, the retry path must
lead to *different practice*, not to the same page again.

### 2.2 How long is a sitting, and what belongs in it?

There is no clean primary literature on "optimal study session length" for
adults studying technical material. What exists:

- **Spacing is the real finding, not session length.** Cepeda et al. (2006):
  across 839 assessments in 317 experiments, spaced presentations beat massed
  ones at *every* retention interval, and the optimal gap between study
  opportunities **grows with the retention interval** (under a minute → ISIs
  under a minute; six months or more → ISIs of at least a month). Cepeda et al.
  (2008) make the same point as a "temporal ridgeline": the optimal gap is
  roughly 20–40% of a one-week delay, and only 5–10% of a one-year delay.
- **The IES Practice Guide's operationalisation** (Pashler et al., 2007,
  Recommendation 1): expose each main element of the material **on at least two
  occasions, separated by at least several weeks — and preferably several
  months.**
- **Systematic beats self-regulated breaks.** In a 2023 study of real study
  sessions, students who took pre-determined breaks (6 min after 24 min, or
  3 min after 12 min) completed the same work in less time with higher
  concentration and motivation than students who chose their own break times,
  who instead took longer sessions with more fatigue and distraction.
- **Ericsson's constraint on effortful practice**: deliberate practice is
  taxing, and people can sustain only about four hours of it a day without
  burnout.
- **Skill learning, spaced:** the classic finding the Learning Scientists
  repeat — practising a new skill **1 hour once a day** produced better
  results than **2 hours twice a day**, and the fastest person in the
  twice-a-day group took *two hours longer* than the slowest in the once-a-day
  group.

**Recommendation for CertForge:**

| | |
|---|---|
| One lesson (read + think) | **5–8 minutes** |
| One "sitting" | **20–40 minutes of focused work** = 2–4 lessons *plus* a retrieval quiz, or one lesson plus a longer mixed review |
| Minimum viable sitting | **5 minutes** — one lesson and three questions. A learner who has a bad day should still be able to do the minimum, and the minimum must be worth doing |
| Spacing between exposures to the same concept | **Days.** The first re-exposure within 2–7 days; the IES-recommended "several weeks to several months" re-exposure before the exam |
| Spacing between the *same kind* of problem type | Interleaved (§6.4), not blocked |

Do not build a session-length feature around a magic number like "Pomodoro
25". The Pomodoro is a reasonable default, and the break research above
supports *systematic* breaks over ad-hoc ones, but the evidence-backed
quantity is the **gap between exposures**, not the length of the block.

### 2.3 The backward-design frame (UbD) and the "content-first vs production-first" question

Wiggins & McTighe's backward design asks three questions in order: (1) desired
results, (2) acceptable evidence, (3) learning experiences. For a
certification product, "acceptable evidence" is not a teacher's judgement — it
is the **published exam objective and weight**. That makes backward design
unusually easy and unusually valuable: the exam blueprint *is* the Stage-1
artifact, and the question bank *is* the Stage-2 artifact.

The slogan to keep or drop: **"content-first" versus "production-first."**

- *Content-first* (cover the chapter, then test) is the default and it is
  what most generated content does.
- *Production-first* (decide the performance, then gather the content needed
  to perform) is the UbD answer and it is the right one **for a certification
  product**, because the exam defines the performance. A lesson that exists
  because it was in the vendor's feature list, and which the exam never
  tests, is content-first and is a waste of the learner's 20 minutes.
- The synthesis for CertForge: **backward-design the unit (exam objective →
  evidence → lesson), forward-write the lesson (concept → example → practice).**
  Backward design at the unit level, forward narrative at the lesson level.
  A lesson that is not traceable to a weighted exam objective should not ship.

---

## 3. Q2 — How should a lesson be structured for a first-time learner?

### 3.1 The evidence-based order

Cognitive Load Theory says the lesson must first remove **extraneous load**
(waste), then support **essential load** (mental representation of the
content), then create **generative processing** (making sense of it). Mayer's
multimedia principles operationalise that for a page:

1. **Pre-training** (d = 0.46): teach the key terms and the *shape* of the
   idea before the lesson that uses it. For CertForge this is the "Key terms"
   block — but see §5 for how to write it.
2. **Segmenting** (d = 0.70 in Mayer 2017; **g = 0.19, n.s., in the 2025
   meta-analysis** — contested, so use it for structure, not as a claim): break
   the lesson into user-paced pieces with visible boundaries.
3. **Worked example before problem** (Sweller & Cooper 1985): for a novice,
   **show a fully worked solution, then a completion task, then a
   free problem** — the "fading" sequence (Ward & Sweller; Renkl & Atkinson).
   For a true beginner, put the worked example *first*.
4. **Self-explanation** (g = 0.55, Bisra et al. 2018): prompt the learner to
   explain *why* each step was taken, in their own words, as they go.
5. **Retrieval** (g = 0.61, Adesope et al. 2017): end with questions answered
   from memory.

### 3.2 What goes first — the "what / how / why" order

There is a specific, well-supported order for teaching a *concept* to a
novice, and it is the one the CertForge teaching spec already implies. Let us
name it precisely:

**WHAT (the concept and its boundary) → HOW (a concrete worked example) →
WHY (the mechanism, the reason the vendor designed it that way, the contrast
with the adjacent concept) → PRACTICE (retrieval).**

Why this order:

- **WHAT first, because the learner has no schema to hang it on.** A worked
  example shown before the learner knows what the thing is is uninterpretable
  — this is not just a style preference, it is the split-attention/expertise
  problem (Tarmizi & Sweller 1988; Ward & Sweller 1990). *However*: a
  **pretest** before WHAT is a genuine alternative. Pan & Sana (2021) found
  pretesting outperformed posttesting on criterial tests 5 minutes and 48
  hours later across five experiments (n = 1,573), and Sana et al. (2021) found
  pretests make novices attend to deeper structure rather than surface
  features. The IES guide lists pre-questions as Recommendation 5a. So the
  CertForge variant of "what first" is: **two pre-questions the learner
  answers (and probably gets wrong) before the prose** — this is cheap, it is
  the "prequest" step, and it is the single most under-used high-value move
  available to a lesson page.
- **HOW second, because a concrete instance is what a schema is built
  from.** Sweller: for novices, a worked example reduces extraneous load and
  lets them build a schema; problem-solving first forces "weak strategies"
  (trial-and-error, means-ends analysis) that consume working memory and do
  not produce schemas.
- **WHY third, because why-questions need something to hang on.** Nebel (2020):
  elaboration works when the learner has background knowledge to elaborate
  *from*; for true novices, "why" questions must come **after** a concrete
  example, not before. Pashler et al. (2007, Rec. 7, "Strong" evidence):
  ask deep explanatory questions — *What caused Y? How did X occur? What if?
  How does X compare to Y?* — **after students have acquired a basic set of
  knowledge** on the topic.
- **PRACTICE last, and the questions are not optional.** The lesson is not
  finished at the end of the prose; it is finished when the learner has
  retrieved the content from memory.

### 3.3 The concrete page shape

Aligns with `CONTENT_TEACHING_SPEC.md` §1 and adds the two missing pieces
(pre-questions, and a "why" beat):

```
[2 pre-questions, answered before the prose, with immediate feedback]

## What this is          <- WHAT: the concept, in plain words
## What you will be able to do
## The key ideas         <- WHAT/HOW: the concept, its boundary, the contrast
## Key terms             <- pre-training: the vocabulary, defined
## In practice           <- HOW: one concrete worked example, narrated
## Why it works this way  <- WHY: the mechanism, the design rationale, the trap
## Common mistakes       <- the misconception surface, named
## What to do next       <- the retrieval block (questions) + the next action
```

Two deviations from the current spec, both evidence-driven:

- **Add pre-questions.** Two questions at the top of the page, answered before
  reading, with feedback that explains rather than just marks. Pan & Sana
  (2021); IES Rec. 5a. Cost: one component and two questions.
- **Add a "Why it works this way" beat**, or fold the mechanism into
  "The key ideas". A certification learner needs to *discriminate* between two
  similar services; the mechanism is what makes the discrimination
  possible. This is also where the "common mistake" gets its reason.

### 3.4 Worked examples: how to write one for a product with no console

A worked example must show **the decision**, not just the clicks. For a
no-console learner the "example" is a *narrated scenario with real values*:

> **In practice:** A support engineer must grant a contractor access to one
> customer's invoices for 30 days, and must be able to remove the access on day
> 31 without deleting the contractor's account. The customer's tenant is
> `contoso`; the contractor's identity provider is `fabrikam`. The correct
> object is an **Application Role assignment scoped to a Resource Group**,
> because the scope is the unit that can be revoked...

Note the properties of that example: real names, real values, a goal that
requires *choosing between* two things, and a decision that can be judged
right or wrong. Compare with the failure mode:

> **In practice:** In the portal, go to IAM, then Assignments, then Add
> assignment, then choose a role, then click Save.

That is a *procedure* with no decision, no conceptual content, and nothing the
exam can ask about. It is also impossible for our learner to execute. Rule:
**the worked example must contain a decision, and the decision must be
defensible from the prose.** A worked example is the thing that transfers.

---

## 4. Q3 — How long should the prose be, and how many ideas?

### 4.1 Length

The teaching spec sets 900–5,000 characters, target 1,800–3,200. That is
approximately **300–550 words**. At an adult technical reading speed of
200–250 wpm that is **1.5–2.5 minutes of reading**; add the pre-questions,
the questions, and the checklist and a lesson is a **5–10 minute** unit of
work. That fits a 20-minute sitting with room for one or two other lessons.

The reason the cap exists is not "concision is nice" — it is **segmenting**
and **extraneous load**:

- Mayer's coherence principle: extraneous material should be excluded
  (d = 0.70). Seductive details — interesting but irrelevant content — cost
  d = 0.27 on retention and **d = 0.65 on transfer** (Rey 2012; Sundararajan &
  Adesope 2020). A lesson padded with vendor history, pricing, or marketing
  context is *actively* costing transfer, not merely wasting time.
- Sweller: extraneous load consumes working memory that could have been
  spent on the schema. Every unnecessary sentence is taken from the learner's
  20 minutes and their working-memory budget.

So: **a lesson over 5,000 characters is not "too long" in the editorial
sense — it is two lessons, and the split will improve learning.** Keep the
cap, and split rather than compress.

### 4.2 How many distinct ideas

There is no single published "X ideas per page" number; the closest thing is
Mayer's **segmenting** principle (d = 0.70 in 2017; contested in the 2025
meta-analysis at g = 0.19 n.s.) and Sweller's point that **elemental
processing** (one element per step) beats **meaningful processing** for
novices.

The operational rule that follows, and that CertForge should encode:

> **One lesson = one concept = one decision. Two competing concepts, in one
> lesson, is two lessons.**

Concretely, the failure mode to avoid is a lesson that says "X and Y are
different because ...". A lesson that says "X is this. Y is *that*, which is
different, because ..." is fine — the second clause is the *boundary* of the
first concept, not a second concept. If the learner has to hold two
independent schemas at once, that is two lessons.

The **segmenting** also applies to the *reader's* ability to know where they
are: headings, one idea per section, a short paragraph per idea, and — for a
mobile reader — a visible "you are here" (the "What you will be able to do"
list is that).

### 4.3 What "3–5 learning outcomes" should actually be

`CONTENT_TEACHING_SPEC.md` says three to five concrete outcomes, each
beginning with a verb. Good — but the verbs should sit at **"apply"** in the
revised Bloom taxonomy, not at "remember" and not at "create":

- ❌ "List the four types of ..." (remember) — the exam won't ask for a list,
  and a list is not a schema.
- ✅ "Choose between a **managed identity** and a **service principal** for a
  workload that runs unattended" (apply) — that is an exam-shaped outcome.
- ❌ "Design a zero-trust architecture for a regulated bank" (create) — out of
  scope, unfalsifiable, and unteachable in 5 minutes.
- ✅ "Say which of these two is the reason an access review is required, and
  why the other one is not" (analyse).

---

## 5. Q4 — What should a technical term do on first use?

This is the rule the teaching spec calls R1, and it is the rule with the
strongest support in this whole document — because the CertForge learner is
by definition a novice, and a novice who meets an undefined term cannot
recover the thread.

### 5.1 The patterns that work

| Pattern | Example | Why it works |
|---|---|---|
| **Definition inside the sentence, at first use** | "a **TXT record** is a DNS record that holds a text value, which is how a domain registrar asks you to prove you own the domain" | No forward reference. The learner never has to hold an undefined variable. |
| **Appositive (rename-in-place) for a product or feature** | "**Microsoft Entra ID** (formerly Azure AD) is the cloud directory that holds identities, groups and apps for one organisation" | Names the concept and its history in one clause, at zero extra load. |
| **Expand acronyms on first use, then use the short form** | "multifactor authentication (MFA)" | Reduces character load; the short form is the exam's short form. |
| **Glossary as a *lookup* aid, never as the definition site** | "Key terms" block at the end | The definition must appear in the sentence *and* in the glossary. The glossary is for retrieval later, not for first exposure. |
| **Bold the term on first use** | "**conditional access policy**" | Visual signalling (Mayer's signalling principle, d = 0.46). |
| **Immediately contrast the confusing neighbour** | "…which is different from an **access package**: an access package bundles entitlements for people, a policy evaluates conditions for a user" | Boundary conditions are what exam distractors are built from. |
| **Pre-train the term before the idea that needs it** | "Key terms" appears *before* "The key ideas" | Mayer's **pre-training** principle (d = 0.46): learners who already know the key terms and the basic categories of the material learn the material better. |

### 5.2 The patterns that fail

- **"As you know…" / "obviously" / "simply"** — assumes a schema the learner
  does not have. This is the single most common failure in vendor
  documentation and AI-generated lessons.
- **The dictionary aside**: "*TXT record* — see the glossary." The learner has
  to leave the sentence to get the word they need to finish the sentence.
  This is a forward reference and it is the same error as a footnote.
- **Unexplained jargon in the title or heading.** The heading is the first
  thing read; if it contains an undefined term, the whole lesson starts with a
  hole.
- **Defining a term by pointing at the vendor's marketing copy.** That is not
  a definition; it is an advertisement. The vendor's own words are acceptable
  for *naming* a feature; the *explanation* must be yours.
- **Defining a term only in a later lesson.** Forward references across
  lessons are a fact of a course, not a defect — but the *first* lesson that
  needs the term must define it, and the current spec's automated check
  ("a term the lesson uses from the exam's key-term list is used but never
  defined") is the right mechanism.
- **Redundant re-definition.** Mayer's **redundancy** principle (d = 0.87):
  once the term is defined, do not define it again in a different way three
  paragraphs later; the second definition is interference. (Note: this
  principle is about *duplicating information across media* — narration plus
  identical on-screen text — but the underlying claim, that duplicating the
  same content in two places costs more than it adds, is the one to respect
  in prose too.)

### 5.3 A worked contrast (good vs. bad)

Bad (the "as you know" pattern):

> Configure conditional access so that it applies to the risky sign-in
> detection. Obviously this will require you to set up a policy with the
> appropriate grant controls and the relevant session controls, and to
> associate the policy with the users in scope.

Good:

> A **conditional access policy** is a rule that the identity service
> evaluates *at sign-in time*: it reads the sign-in's conditions — where the
> user is, what device they are on, whether the sign-in looks risky — and then
> **grants**, **blocks**, or **challenges** (asks for a second factor).
>
> Two terms get confused here, so keep them apart:
> - a **policy** evaluates conditions and decides;
> - a **grant control** is one of the actions the policy can take
>   ("block access", "require multifactor authentication", "allow access").
>
> In practice: a contractor in Germany on a personal phone must not be able to
> sign in at all, but the same contractor on a managed laptop in the office
> must be able to. You express that as **one policy with two conditions and
> two grant controls**, not as two policies.

What the good version does: defines the term in the sentence, separates the
confusable pair, gives a concrete scenario with real consequences, and shows
the *shape* of the answer (one policy, two branches) so the learner can
reconstruct it under a different scenario.

---

## 6. Q5 — What makes an explanation stick?

### 6.1 Rank the devices, with the evidence

**Do use:**

| Device | Evidence | What it must do |
|---|---|---|
| **Worked example** (fully worked, then completion, then independent) | Sweller & Cooper (1985); Sweller et al. (1998); segmentation reduces mental effort (Tarmizi & Sweller) | Contain a *decision*, not a click-path. See §3.4. |
| **Concrete example → abstract principle** | Gentner, Loewenstein & Thompson (2003): comparing two structurally similar cases produced 2–3× more strategy use in a later negotiation than analysing them separately; "students frequently misunderstand and fail to remember bare presentations of abstract principles" | Two concrete instances, then the shared principle. One instance is an anecdote, not a principle. |
| **Dual coding** (words + a purposeful diagram) | Mayer's multimedia principle d = 1.67; g = 0.68 in the 2025 meta-analysis | The graphic must **add** a representation, not repeat the prose. If the text says the same thing as the picture, it is redundancy (d = 0.87 against). |
| **Self-explanation prompt** | Bisra et al. (2018), g = 0.55 | "Why did you take that step?" — a prompt the learner answers in their own words, with a model answer available. |
| **Generation** (learner produces something) | Bertsch et al. (2007), d = 0.40 (incidental 0.65, intentional 0.32) | Make them write the sentence, not tick that they read it. |
| **Contrast with the confusing neighbour** | Discriminative-contrast is the mechanism behind interleaving's benefit (Kornell & Bjork 2008; Birnbaum et al. 2012) | A side-by-side "X vs Y" table is worth more than two paragraphs of description. |
| **"Common mistake" callout** | Errorful learning + corrective feedback is beneficial (Metcalfe 2017); errors committed with high confidence are corrected *more* readily, and "corrective feedback, including analysis of the reasoning leading up to the mistake, is crucial" | Name the misconception, explain *why* it is wrong, and say what the learner would believe if they fell for it. |

**Be careful with:**

| Device | The catch |
|---|---|
| **Analogy** | A "double-edged sword" (Glynn 1989). It can create misconceptions that are *harder to detect* than the ones it fixes. It can also be inaccessible to learners who don't know the source domain. Use Glynn's **Teaching-With-Analogies** protocol (§6.2). |
| **Seductive detail** (interesting but irrelevant) | Costs d = 0.27 retention / 0.65 transfer. If the detail doesn't change what the learner would *do*, cut it. |
| **Humor, anecdote, vendor story** | Fine as a *carrier* of a point; fatal as a *substitute* for a point. |
| **"Learning styles" tailoring** | No effect (Willingham 2018). Don't offer a visual/audio toggle and imply it changes how well the content teaches. |
| **Long lists** | A list is not a schema. A list of 12 service tiers teaches nothing transferable; a contrast of two teaches the discriminating feature. |

### 6.2 Analogy: the exact protocol, and the exact failure mode

Glynn's Teaching-With-Analogies (TWA) model is the evidence-based protocol.
An analogy is well-formed only if it has all of these:

1. **Target first.** Introduce the unfamiliar concept before the analogy.
2. **Activate the source.** The analogue must be something the learner
   *already* knows.
3. **Map the features explicitly.** Say which part of A corresponds to which
   part of B. Unmapped analogies transfer the wrong features.
4. **Name the limits.** Say where the analogy breaks. *This step is the one
   content teams skip* — in an analysis of 141 analogies in Turkish elementary
   science textbooks, 86 (61%) were rated "moderate", i.e. missing one or two
   of the TWA elements, and the most common missing element was the
   limitation step.
5. **State the relationship** ("X is like A, **because** …").
6. **Return to the target.** Finish on the real concept, not the metaphor.

**Where analogies mislead:**

- The source domain may be unfamiliar to the learner (a "key ring" analogy
  for a KMS fails for someone who has never used one).
- The learner **over-extends** the analogy: features of the source that do not
  map get imported into the target. Classic: "the brain is like a computer"
  → the learner concludes the brain has a CPU clock speed.
- The learner **under-extends**: the analogy's structure becomes the target's
  structure, so they can only reason about cases that resemble the source.
- **Multiple analogies are not a safety net.** Harrison & Treagust (2006):
  using several analogies can actually *undo* the benefit of one well-chosen
  analogy. One good analogy with an explicit limitation beats three evocative
  ones.

**The CertForge rule:** at most one analogy per concept, always with an
explicit limitation, and it must be re-anchored to the vendor's model before
the section ends. In the teaching spec this is already R2 ("The analogy is a
bridge, not the destination") — this section supplies the mechanism.

### 6.3 Diagrams: when they earn their place

A diagram is dual coding only if it **represents something the words do not**:
structure, sequence, topology, before/after, a decision tree, a request flow.
A diagram that lists the same items as the prose is redundancy (d = 0.87
against) and should be deleted.

For a certification product the highest-value diagrams are:

- **A decision tree for the confusion pair** ("Which one do I need? A →
  B → choose"). This is *transfer* material.
- **A sequence diagram** for a request flow (with real payloads).
- **A before/after or state diagram** for a lifecycle.

And the "coherence" trap: an architecture diagram with 40 boxes where 5
matter is a seductive detail at the level of the whole page. Put the 5 boxes
in the diagram and describe the other 35 in a sentence, or nowhere.

### 6.4 "Common mistake" callouts — how to write one

The spec already says "two to five things learners get wrong, each with the
reason it is wrong." The research adds three requirements:

1. **The mistake must be a real, common misconception**, not "some people
   forget this". If you cannot name the misconception, you do not have one.
2. **Explain the mechanism of the error.** Metcalfe (2017): "corrective
   feedback, including analysis of the reasoning leading up to the mistake, is
   crucial." Say *why the wrong belief is attractive* — that is what makes it
   stick in reverse.
3. **Do not leak live exam material.** The spec's R5 already forbids this.

Format that works:

> **Common mistake: treating a policy as a plan.**
> A policy *evaluates* conditions at sign-in and returns allow/block/challenge.
> A plan *states* a target state and a schedule for reaching it. They are
> different objects with different owners and different lifecycles, and the
> exam's "which object do I create" question is testing exactly that
> distinction.

---

## 7. Q6 — How should practice be woven in?

### 7.1 The testing effect is the single strongest lever

**The finding.** Adesope, Trevisan & Sundararajan (2017) meta-analysed 272
independent effect sizes from 118 articles (15,427 participants):

- practice tests beat **all** non-testing learning conditions:
  overall **g = 0.61** (fixed-effects; g = 0.70 random-effects);
- vs. **restudy / rereading** (the realistic comparison): **g = 0.51** —
  the authors note this "is arguably the most accurate indicator of the
  benefits of retrieval practice, particularly for everyday application of
  students' study habits";
- vs. **no activity or filler**: g = 0.93;
- **feedback amplifies the effect**;
- the effect is **robust across formats, ages, settings, and outcome
  constructs**.

In real classrooms: Schwieren et al. (2017) found d = 0.56 across 72 effect
sizes in psychology courses. Frequent classroom testing: d ≈ 0.23
(Bangert-Drowns, Kulik & Kulik 1991), with gains growing but at a decreasing
rate as test frequency rises.

**The counter-intuitive part (Bjork's "desirable difficulties").** Conditions
that make *performance during learning* feel worse often make *retention
later* better. Massed study feels better and retains worse. Rereading feels
better and retains worse. Blocking practice feels better and discriminates
worse. Learners systematically mispredict which condition helps them: in
Kornell & Bjork (2008) participants rated blocking as more helpful *after*
scoring better on the interleaved test; in Morehead et al. (2016) only **16%
of college students** correctly identified interleaved practice as the more
effective one; 72% preferred the less effective blocked practice.

**The design implication that scares people:** a CertForge lesson that ends
with a question the learner *fails* is doing its job. If the learner gets
everything right on the first try, the question was too easy to be a
retrieval attempt. Do not make the first try a "warm-up" the learner can
coast through.

### 7.2 How many questions, and where

The IES Practice Guide (Pashler et al., 2007) is the best operational source
and it is unusually concrete:

- **Recommendation 5a: use pre-questions to introduce a new topic** — require
  students to answer the questions *before* introducing the topic. (Low
  evidence, but consistent with Pan & Sana 2021.)
- **Recommendation 5b: use quizzes to re-expose students to key content** —
  retrieval practice *and* spaced exposure. (**Strong** evidence.)
- **Recommendation 6a: teach delayed judgment of learning** — help students
  learn what they actually know vs. what they feel they know. (Low
  evidence, high cost of getting wrong.)
- **Recommendation 6b: use tests to identify content that needs more study.**
  (Low evidence.)
- **Recommendation 7: ask deep explanatory questions.** (**Strong** evidence.)

**Recommended CertForge pattern per lesson:**

| When | What | How many |
|---|---|---|
| Before the prose | **Pre-questions** (attempt, then feedback) | 2 |
| After the "In practice" beat | **Retrieval questions on the concept** — must be answered from memory, closed-book | 3–5 |
| Mixed with adjacent lessons | **Interleaved review questions** (see §7.4) | 2–3 |
| Days later | **Spaced re-exposure** — the same concept, a different angle, a different item | 2–3 |

Three to five retrieval questions per lesson matches the scale of a lesson
(1 concept, 1 decision): enough to sample the decision's discriminating
features, few enough to answer in 60–90 seconds. The teaching spec's
`est_minutes` rule already budgets one minute per question — keep it.

**Question format.** Multiple choice is acceptable and is what the exam
uses — but the research is clear that the *feedback* carries the learning,
not the format. Note the tension and resolve it deliberately:

- In the lab, **short-answer / free recall** produces larger effects than
  multiple choice, because MC recognition can be driven by surface features.
  But the exam is multiple choice.
- Therefore: **make the learner produce the answer before choosing it.**
  "Write the one-line rule in your own words, then pick the option" is a
  generation event (d = 0.40) *and* a retrieval event (g = 0.51–0.61) *and*
  it rehearses the exam format.
- Where the platform allows, add a **"type the answer"** field to at least
  some questions. A learner who cannot type the answer cannot retrieve it.

### 7.3 Immediate feedback, and *why* the wrong answers are wrong

**Timing.** Butler, Karpicke & Roediger (2007): **delayed feedback produced
superior final test performance** relative to immediate feedback, because
delaying the feedback spaces the presentation of the information; and the
*type* of feedback did not matter — "answer-until-correct" (let the learner
keep answering until they find it) produced equivalent performance to showing
the correct answer. (Note this was for learning from the *answer*; for
learning from the *explanation*, see below.)

**Content.** This is the part most products get wrong. Right/wrong feedback is
much weaker than feedback that explains:

- Cavanagh et al. (2020), "Beyond right or wrong", compared three feedback
  types on formative MCQs (n = 64 medical students): simple right/wrong;
  **response-oriented** (brief explanation of why each option is right or
  wrong); and **conceptually focused** (discussion of the underlying
  principle). Response-oriented and conceptually focused feedback were
  **superior to right/wrong on both near and far transfer**, in both immediate
  and one-week retention. On far transfer after an incorrect answer, the
  conceptual-feedback vs. right/wrong difference was a **medium effect
  (Cohen's D = 0.6)**.
- Metcalfe (2017): "corrective feedback, including analysis of the reasoning
  leading up to the mistake, is crucial."

**So the "explanation of distractors" is not a nice-to-have — it is where a
meaningful share of the learning happens.** The best format for it:

> **You chose: "a Resource Group"**
> ❌ A resource group is an *organisational* container. It does not have its
> own identities, so it cannot hold a role assignment.
> ✅ The right object is the **Subscription**: it has its own identity and can
> hold role assignments.
> 💡 The distinguishing question to memorise: *which object in this hierarchy
> has an identity?* Only Subscription and Resource Group do; Management Group
> does not.

Elements of that format, each tied to something:

| Element | Why |
|---|---|
| **Name the learner's specific wrong answer** | "Response-contingent" feedback beats generic feedback; it addresses the specific error, not the topic. |
| **State the mechanism of the error** | Metcalfe (2017): analysis of the reasoning leading to the mistake is crucial. "You probably thought X because …" is the feedback. |
| **Give the correct answer with the same shape** | The learner must be able to reconstruct it later, so show the pattern, not just the token. |
| **Give a discriminating question** | The "if-then" rule turns a fact into a decision rule. This is the transfer engine. |
| **Mark the distractor as a *trap*, not a wrong answer** | Naming it as a misconception makes it retrievable as a *warning*, which is what a good exam candidate needs. |

**Anti-patterns:**
- "Incorrect. The correct answer is B." (No learning.)
- "Incorrect. Read the lesson again." (Rereading is a low-utility strategy —
  Dunlosky et al. 2013 rate it Low.)
- A wall of text explaining the right answer with no mention of what the
  learner chose (not response-contingent).
- Feedback that leaks the answer key of live bank items (the spec's R5).

### 7.4 Interleaving

**The finding.** Interleaving — mixing problem types rather than blocking
them — improves *discrimination* between similar categories. The mechanism is
**discriminative contrast**: when categories are interleaved, the learner must
notice what makes them different; when blocked, they can encode what makes
them the same. Birnbaum et al. (2012) showed that temporal spacing did *not*
produce the benefit (it interrupted the contrast), which is why spacing and
interleaving are not the same thing. Meta-analysis: Brunmair & Richter (2019),
"Similarity matters" — the benefit depends on how similar the interleaved
categories are; interleaving helps most when categories are confusable, which
is exactly the certification case (two similar services, two similar policies).

**The CertForge application:** the question mix for a chapter should not be
"all questions about X, then all about Y". It should be **"X, Y, X, Y"**,
drawn from the confusion pairs the course already has. A learner must
practice *choosing* between look-alike services, because that is what the
exam asks.

**The intervention cost:** interleaved practice feels worse and is
mis-evaluated by learners (only 16% correctly identified it as better;
72% preferred the less effective blocked practice). So the product must
**say so**. A one-line note — "these questions are mixed on purpose;
mixing them is what makes the differences stick" — converts a
perceived-worse experience into a valued one. This is a content decision
with a direct motivational payoff.

**Implementation:** a lesson's own questions should be mostly *blocked*
(they are about one concept; interleaving them would be noise). The
**cross-lesson review mix** is where interleaving belongs. That is a
product rule, not a content rule, and it should live in `EXAM_BUILD_SPEC.md`.

### 7.5 Spacing across lessons

- **First re-exposure: 2–7 days.** Cepeda et al. (2008): the optimal gap is
  ~20–40% of the retention delay; for a learner with an exam in 4 weeks, a
  gap of ~2–3 days is in the right range for the early repetitions.
- **Second re-exposure: several weeks to months.** IES Rec. 1: "at least two
  occasions, separated by at least several weeks — and preferably several
  months." Soderstrom & Bjork (2023) report a prequestioning effect of
  d = 0.40 for lecture content at a 2–8 week retention interval.
- **Exams are long-horizon.** An exam 60 days out wants an optimal gap of
  roughly 3–4 weeks at the long end, per Cepeda's ridgeline — but only after
  several shorter-gap repetitions have built the storage strength. The
  practical schedule is therefore: **many short-gap reps early, progressively
  longer gaps later** ("expanding schedule"). Cepeda et al. (2006) found
  expanding intervals either benefit learning or perform about as well as
  fixed spacing — so expanding is a safe default, not a risky one.
- **A "vital few" concept per session.** The IES advice re-exposes "each main
  element" at least twice. With 1,000 lessons in a course and 60 days, that
  is not feasible for everything. Prioritise: the concepts with the highest
  exam weight × the highest misconception rate.

### 7.6 What NOT to do

- **Do not tell the learner to reread.** Dunlosky et al. (2013) rate
  rereading, highlighting, summarization, the keyword mnemonic, and imagery
  use for text as **Low utility**. This is the single most common piece of
  advice in the study-skills genre and it is among the least supported.
  The 84% of college students who report rereading and the 55% who report it
  as their most-used strategy (Karpicke, Butler & Roediger 2009) are the
  exact population the intervention is for.
- **Do not make the lesson's questions a glossary quiz.** Recall of a
  definition is not a decision. Ask the discriminating question.
- **Do not let the learner get 100% on the first attempt and move on.**
  That is a fluency illusion (Koriat & Bjork 2005) and it predicts poor
  retention. If everything is easy, the material is not being encoded.

---

## 8. Q7 — The no-console checklist

### 8.1 What makes a checklist item worth ticking rather than decorative

The research on checklists is mostly from aviation and medicine, and it is
directly relevant. Two findings decide it:

- **Checklist items get ticked without being done.** In a systematic review
  of emergency-department electronic checklists (Checklist Design
  Reconsidered, 2020), items were **falsely checked 16% of the time**,
  **inaccurately checked 5% of the time**, and **not checked although the
  task was performed 7% of the time**. A checklist item that cannot be
  verified becomes a self-report, and self-reports inflate.
- **Checklist fatigue is a real and named failure mode.** Hales et al. (2008),
  cited in the CDC's 2018 review of checklist design: when a checklist is
  experienced as **a demand rather than a resource**, it is disused. That is
  fatigue: the learner starts skipping items, and the ticking becomes
  meaningless.

And the effect that makes checklists work at all is **automaticity** —
Barshi & Healy (1993) showed that a fixed-order verbal checklist becomes
automatic and therefore error-prone, and that **varying the order** increased
error detection. The CertForge analogue is obvious and is a genuine teaching
insight: **a checklist that never changes order will be ticked without being
read.** Randomise or vary it, or make the items visibly non-uniform.

**The test for a good checklist item, in order:**

1. **Verifiable.** The learner can tell, without asking a human, whether they
   did it right. (This kills "Review the audit log" as a checkbox and makes
   "open the audit log, filter to sign-in activity, and note the two columns
   you would check first" a good one.)
2. **Specified.** Names the exact place — the exact product area, menu path,
   or document. The teaching spec's R6 already says this; the research
   explains why: a vague step cannot be verified and will be falsely ticked.
3. **Doable with what the learner actually has.** No paid tier, no live
   tenant, no customer's data. The teaching spec's R6 says this too.
4. **Under 140 characters, one line, starts with a verb.** (Mechanically
   enforced today; keep it.)
5. **Produces an artefact or an observation**, not just a navigation. A tick
   that leaves nothing behind is a click.

### 8.2 What to put on the checklist when there is no console

The checklist is not "read these docs". It is a **rehearsal of the decision**,
done with the materials the learner actually has. The options, in order of
strength:

1. **The vendor's own documentation examples.** Every major vendor publishes
   worked walkthroughs with real values (Terraform templates, ARM/Bicep
   templates, CLI transcripts, Terraform Registry modules, reference
   architectures). The item becomes: "Open the vendor's *<named example>* and
   identify the three lines that set <X>." Doable with no account, and it
   teaches the shape of the real artefact.
2. **A narrated decision rehearsal.** The item is not a click-path but a
   *choice*: "Using the vendor's reference architecture for <scenario>,
   write down which of <A> or <B> you would use and the one-line reason."
   Verifiable by the learner, because the reason is checkable against the
   lesson.
3. **A configuration-diff exercise.** "Open the vendor's documented
   recommended policy for <scenario> and list the two settings that differ
   from the default." Highly verifiable; no console needed.
4. **A written answer to the exam-shaped question.** "In two sentences,
   explain to a colleague why <A> and not <B>." Verifiable by re-reading the
   lesson's "Common mistakes" beat — and it is a retrieval/generation event.
5. **A local, free-tier rehearsal where one genuinely exists.** Many vendors
   (Azure, GCP, AWS) have a free tier or a permanent free sandbox. Only use
   this where it is genuinely free and genuinely sufficient; the teaching
   spec forbids items that depend on a paid tier.

**A rule for the checklist's role in the lesson:** the checklist is where the
learner *externalises* the concept. It should come **after** the prose and
**before or instead of** the retrieval questions, and it should not be a
duplicate of the "In practice" beat. If the checklist restates the worked
example verbatim, it is decorative and the learner will tick it without
reading (16% false checks).

### 8.3 Implementation intentions — the format that makes "I'll study tonight" real

Gollwitzer & Sheeran (2006) meta-analysed **94 independent tests with 8,461
participants**: forming an **implementation intention** — an *if–then* plan
specifying **when, where and how** — had a medium-to-large effect on goal
attainment, **d = 0.65** (95% CI [.60, .70]). The effect was similar for
correlational and experimental designs and was not inflated by self-report
measures.

The plan must name a **concrete situational cue**, not an intention. The
difference:

- ✗ "I will study Azure this week." (A goal intention. Resists exactly the
  situations where it is needed.)
- ✓ "**If** it is Tuesday and I have my laptop open after dinner, **then** I
  will do Lesson 3's three questions before I do anything else." (An
  implementation intention: cue → action.)

**For CertForge, this is a product decision as much as a content one:** the
lesson should end with an explicit *if–then* prompt, and the product should
ask the learner to write one when they set up a study goal. It is a 30-second
prompt with a d = 0.65 payoff, and it is one of the very few places where a
text prompt is as strong as a sophisticated feature.

---

## 9. Q8 — Motivation and habit, without manipulation

### 9.1 The framework: three needs, and a structure/autonomy balance

Self-determination theory (Deci & Ryan) says quality of motivation depends on
**autonomy**, **competence** and **relatedness**, and that controlling
contingencies (rewards, deadlines, surveillance) undermine it. Bureau et al.
(2022) meta-analysed **144 studies and 79,000+ students**:

- **Competence** is the strongest predictor of self-determined motivation,
  then autonomy, then relatedness;
- **teacher** autonomy support predicts need satisfaction and self-determined
  motivation more strongly than parental support.

The most important consequence for CertForge: **competence is the strongest
lever, and competence is built by the learner successfully doing something.**
Not by a badge. Not by a progress bar. By a learner discovering they can
answer a question they couldn't answer last week. Every design decision that
makes the learner feel competent (clear objectives, achievable steps,
visible progress, honest feedback) is more valuable than every gamification
mechanic.

A second finding, from the same area: a 2025 systematic review and meta-
analysis on **autonomy support and structure** concludes that the two should be
**blended** — autonomy support alone is not enough, and structure alone is
not enough. CertForge is a *structured* product (a syllabus, a checklist, a
quiz) that must still let the learner choose their own order, pace, and
depth. That is the blend: **structure around the content, autonomy about the
schedule.**

### 9.2 What works, what backfires

| Mechanic | Evidence | Verdict |
|---|---|---|
| **Goal-gradient progress feedback** | Kivetz, Urminsky & Zheng (2006): effort rises as the goal approaches; "illusionary" starting progress accelerates goal completion; a stronger tendency to accelerate predicts greater retention and faster re-engagement | **Use.** Show real progress through a course. But the progress must be *real* — see dark patterns below. |
| **Implementation intentions** | d = 0.65 (Gollwitzer & Sheeran 2006) | **Use.** §8.3. |
| **Streaks** | Silverman & Barasch: streaks increase persistence; people come to care about the streak itself. Duolingo's own A/B: separating the daily goal from the streak → **+3.3% Day-14 retention**, +10.5% of daily learners on a streak; learners with a 7-day streak were **2.4× more likely** to continue the next day. A "Streak Freeze"/"Weekend Amulet" (letting learners take a day off) → **+4% return a week later** and 5% less likely to lose the streak. A 2025 field study found highlighting streaks improved math achievement among 1,500 students. | **Use with a grace mechanism.** Streaks without a freeze are a punishment. And note the dissent: Khan Academy **retired** its streak feature over concerns about demotivation; and the same field study found broken streaks demotivate. |
| **Badges / points / leaderboards** | Sailer & Homner (2019): gamification correlates with learning outcomes at only **r = .31** (CI [.11, .47]). Kurnaz & Koçtürk (2025, K–12): g = 0.654 overall but **larger for extrinsic (g = 0.713) than intrinsic (g = 0.638)** motivation. Reviews repeatedly find badges/leaderboards/points among the elements most associated with *negative* effects and with learners fixating on reward accumulation rather than learning. | **Avoid as the primary motivation.** Use sparingly, and only for behaviour you actually want (returning to a review queue). |
| **Concrete rewards for learning** | Deci, Koestner & Ryan (1999): expected tangible rewards undermine intrinsic motivation when perceived as controlling | **Avoid.** A certificate is a legitimate extrinsic reward for a *real-world* outcome (passing an exam) — that is different from a coin for reading a page. |
| **Autonomy-supportive framing** ("choose your own order / pace / skip what you know") | Bureau et al. (2022); Su & Reeve (2011) | **Use.** Especially "skip what you already know" — it protects competence and prevents a mastery-gate from becoming a wall. |
| **Visible, honest progress toward the exam** | Goal-gradient effect (Kivetz et al. 2006) | **Use.** This is the one progress bar that earns its place: "12 of 40 objectives covered, 3 of them shaky." |

**The uncomfortable truth about streaks, stated for the content team:** the
evidence that streaks work is *vendor-reported A/B data on a language app*.
There is no strong peer-reviewed evidence that streaks improve *certification
exam outcomes*. The peer-reviewed field study (2025) is the closest, and it
found a positive effect on math achievement for 4th–6th graders in Peru — a
population nothing like CertForge's adult professional. **Treat streaks as a
retention feature with a plausible mechanism (loss aversion, habit formation,
goal gradient), not as a learning feature.** Do not let streak mechanics
shape the lesson page.

### 9.3 Dark patterns in education — the taxonomy to check against

Mathur et al. (2019) crawled ~11,000 shopping sites and found **1,818 dark
pattern instances on 1,254 sites (11.1%)**, spanning **15 types in 7
categories**; 234 instances across 183 sites were *deceptive*. The categories
are directly transferable to an education product:

| Dark-pattern category | Education-product version to refuse |
|---|---|
| **Sneaking** | Auto-enrolling a free learner into a paid tier; adding a reminder to a cart without consent; a hidden auto-renew |
| **Urgency** | A fake "exam date countdown" that is not the vendor's date; "your seat expires in 10:00" on a page with no seat |
| **Scarcity** | "Only 3 slots left" on a self-paced course with unlimited capacity |
| **Social Proof** | "1,204 learners passed this week" when the number is invented or a lifetime total presented as this week; a wall of testimonials that are not learners |
| **Misdirection** | A big "Continue" that is actually a purchase; a "Free preview" that ends at the paywall mid-lesson; a progress bar that counts scrolls, not learning |
| **Obstruction** | Making it hard to cancel a subscription or to leave a course; hiding the exit; "you'll lose your streak" as a barrier to leaving |
| **Forced Action** | A pre-checked consent box; a required "review" that is really a rating; mandatory account creation before seeing a lesson |

**The CertForge rules that follow:**

1. **Never show progress the learner has not made.** A progress bar that
   counts pages opened rather than objectives demonstrated is a misdirected
   progress bar (and is why the goal-gradient effect can be used *for* the
   learner or *against* them).
2. **Never use a deadline the learner does not control** as a pressure
   device, unless it is the real exam date published by the vendor.
3. **Never make the learner lose something for leaving.** Streak freezes
   should be free and automatic after a short absence.
4. **Never display another learner's performance** as social proof unless it
   is real, consented, and anonymised.
5. **Every paywall boundary must be visible before the learner hits it**, and
   the free content must be able to teach the learner something complete.
   Research on scaffolding and the "sunk cost" of partial courses both
   argue for honest boundaries.
6. **The test for any mechanic:** *if the learner knew exactly what this
   mechanic was doing, would they still be happy to have it?* If not, it is a
   dark pattern regardless of its retention effect.

### 9.4 "Manipulative" vs. "helpful" — a workable distinction

Motivation design is not manipulation when it does three things:

1. **It gives the learner accurate information about their own progress.**
   (Competence, goal gradient.)
2. **It makes the desired behaviour easier to start on a bad day.**
   (Implementation intention, small first step, a "minimum viable sitting".)
3. **It leaves the learner's own goal in charge.** (Autonomy: they choose the
   order, the pace, what to skip.)

It *is* manipulation when it makes the platform's goal (session count,
subscription, streak) more salient than the learner's goal (passing the
exam) — which is exactly what a streak built on "did you open the app" does.

---

## 10. Q9 — Learners who fail or abandon

### 10.1 The base rates

- MOOC completion rates (Jordan 2015, 221 courses): **0.7%–52.1%, median
  12.6%** of enrolled learners; **23.5%** of *active* learners. Completion
  varies significantly by course length — **longer courses have lower
  completion rates** — and by assessment type (auto-graded-only courses have
  higher completion). Earlier data (Jordan 2014, 91 MOOCs): 0.9%–36.1%,
  typical ~5%, and **courses with more interaction had 32% higher completion
  rates.**
- Certification rates specifically: 2%–11.2%, average 5.9% (Pursel et al.
  2016, as reported).
- The **first two weeks are the critical retention window** in MOOCs.

### 10.2 Why learners leave — the shapes of disengagement

Kizilcec, Piech & Schneider (2013) clustered three computer-science MOOCs and
found **four stable engagement trajectories**:

- **Completing** — attempt most assessments;
- **Auditing** — watch lectures, attempt few assessments;
- **Disengaging** — attempt assessments early, then largely disappear;
- **Sampling** — explore briefly, never engage deeply.

This is the most useful finding for CertForge because **each trajectory has a
different cause and a different cure**, and the cure is not "more
notifications":

| Trajectory | Diagnosis | Cure |
|---|---|---|
| **Sampling** | Never understood what the product is, or the first page did not teach them anything | Fix the first five minutes: a first lesson that ends in a question they can answer correctly, in under 5 minutes, with no prerequisites |
| **Disengaging** | Hit a wall (a hard concept, a broken mastery gate, a wrong answer they did not understand) and left | Fix the *feedback* and the *fallback*: explain the error, and give a second, easier path. This is where "the questions were too hard" becomes "the questions were not explained" |
| **Auditing** | Passive consumption; watched, never retrieved | Fix the *unit*: they read but never retrieved, so nothing was encoded (§6) |
| **Completing** | Working | Protect their schedule (§8.3) |

### 10.3 The highest-leverage anti-abandonment measure

**A specific, personalised re-entry path tied to the learner's own unfinished
work, sent when they lapse.**

Why this is the highest-leverage, in order of evidence:

1. **Personalised instructor outreach works, and works cumulatively.** Kurtz
   et al. (2022) randomised 1,184 learners in a nine-week MOOC: learners who
   missed a weekly quiz received a tailored email from the instructor offering
   help with that week's content. The intervention had an **immediate impact on
   quiz completion and a cumulative impact on final-exam completion** (the
   reported weekly completion gap was roughly 4.1% vs 7.5%); the delayed
   effect on the *next* quiz was not significant — the intervention rescued
   the moment, it did not build a habit. A real instructor's acknowledgement
   and interest increased learners' commitment.
2. **Social interaction raises completion.** Jordan (2014): more
   interaction → 32% higher completion. CertForge has no instructor, so the
   substitute is a **personalised, content-specific nudge**, not a broadcast
   "come back!" push. The email that works is the one that says *what you
   were doing, what comes next, and what specific thing would help you with
   the part you did not finish.*
3. **Short units.** Jordan (2015): completion falls with course length. This
   is an argument for many short lessons and re-entry points, not for long
   modules.
4. **The first two weeks are the critical window** — a learner who survives
   the first fortnight has a much better chance (Kizilcec et al. 2013).

**What the highest-leverage measure is *not*.** Not a streak, not a
discount, not a badge, not a reminder email. Those address the *symptom*
(absence) rather than the *cause* (a wall the learner hit and did not get
over). Kurtz et al.'s finding that the effect was **immediate but not
delayed** is exactly the signature of a rescue, not of habit formation — and
a rescue is what you want at the point of lapse.

### 10.4 What to do when the learner *fails* a quiz

Metcalfe (2017) is the guide, and it changes the tone of the product:

- **Errorful learning followed by corrective feedback is beneficial.**
  Error avoidance during learning "appears to be the rule in American
  classrooms" but is "counterproductive".
- **Errors committed with high confidence are corrected more readily** than
  low-confidence errors — but only with feedback that analyses the reasoning.
  (Also: the hypercorrection effect — Butler et al. 2007 found that
  answer-until-correct feedback produced equivalent learning to showing the
  answer, and that a confident error is vulnerable to being *overwritten* by
  a second wrong answer. So the *first* correction is the one that counts.)
- **The recommendation:** in a low-stakes learning context, *encourage* the
  learner to commit and correct errors. A CertForge practice question is a
  low-stakes context. The exam is not.

So: **a failed quiz is the product working**, and the UI should say so. What
must never happen is a fail state that sends the learner back to the same
page (rereading: Low utility) or to a paywall (a wall they cannot get over).

---

## 11. Q10 — The teaching contract

> This section is written to be lifted straight into a content spec. Each rule
> is numbered, testable, and cites the evidence that justifies it. It
> complements `CONTENT_TEACHING_SPEC.md` (which is the *product* contract:
> headings, lengths, checklists, automated checks) — this is the *pedagogy*
> contract that says why.

### 11.1 Scope and design premises

**P1 — Design for a novice.** The learner has no prior exposure to this
subject. Every rule below assumes that. (Willingham: usable knowledge
requires domain knowledge; CLT: novices cannot decode jargon or split
attention.)

**P2 — One lesson, one concept, one decision.** Backward-design the unit
from the published exam objective and weight; write the lesson forward.
(Wiggins & McTighe; Anderson & Krathwohl for the two knowledge types that
certification exams actually test.)

**P3 — The learner has ~20 minutes and no console.** Every instruction must
be executable with what they have, and the lesson must be completable inside
a 20-minute sitting. (`CONTENT_TEACHING_SPEC.md` §0.)

**P4 — Performance during learning is not learning.** The product's success
metric is retention and transfer at a delay, not the score on the first
attempt. (Bjork: desirable difficulties; Koriat & Bjork: fluency illusions.)

### 11.2 The rules

**T1 — Define every term in the sentence, at first use.**
Bold it. Expand acronyms. Then also list it under "Key terms" for later
lookup. Never point forward to a glossary as the definition. Never write "as
you know", "simply", or "obviously". (R1 in the teaching spec; Mayer's
pre-training principle d = 0.46; the "knowledge-first" requirement in
Willingham.)

**T2 — State the boundary and the confusion pair.**
Every concept lesson must say what the concept is *not*, and which adjacent
concept it is most often confused with. (Discriminative contrast is the
mechanism behind interleaving's benefit: Kornell & Bjork 2008; Birnbaum et al.
2012; Brunmair & Richter 2019.)

**T3 — Put a concrete worked example with a decision in "In practice".**
Not a click-path. It must contain a goal that requires *choosing*, real
names and values, and a decision the learner can judge right or wrong.
(Worked-example effect: Sweller & Cooper 1985; Sweller et al. 1998.)

**T4 — For a true novice, show the worked example before asking for a
problem; then complete it; then let them do one alone.**
Fading. Do not open with a problem to solve. (Expertise reversal: Kalyuga
et al. 2001 — this applies to novices only, and CertForge's learners are
novices.)

**T5 — Order the prose WHAT → HOW → WHY.**
Concept and boundary → concrete worked example → mechanism and design
rationale. Deep "why" questions come *after* the example, never before.
(Nebel 2020: elaboration needs prior knowledge to elaborate from; IES Rec. 7
"Strong": ask deep questions after basic knowledge is acquired.)

**T6 — Open with two pre-questions the learner answers before reading.**
They may get them wrong; that is the point. Feedback comes immediately and
explains. (Pan & Sana 2021: pretesting > posttesting across five
experiments, n = 1,573; Sana et al. 2021: pretests direct novices to deep
structure; IES Rec. 5a.)

**T7 — One lesson, one idea, 1,800–3,200 characters.**
Over 5,000 characters means two lessons, not one long one. Remove anything
that does not change what the learner would *do*. (Coherence d = 0.70; seduc-
tive details cost d = 0.27 retention / 0.65 transfer; segmenting d = 0.70
though contested at g = 0.19 n.s. in 2025.)

**T8 — Every technical claim is traceable to a vendor-published number, or
the number is omitted.**
No invented limits, no "typically", no approximations presented as fact.
(Plain accuracy; also protects the learner from the "seductive detail" of
plausible-sounding wrong numbers.)

**T9 — Use at most one analogy per concept, with an explicit limitation, and
re-anchor to the vendor's model before the section ends.**
Map the features explicitly. No analogy without a "this is where it breaks".
(Glynn TWA; Harrison & Treagust 2006 on multiple analogies undoing one good
analogy; the 61% of textbook analogies rated "moderate" i.e. missing the
limitation step.)

**T10 — A diagram must add a representation the prose does not carry.**
Structure, sequence, topology, state, or a decision tree. If it repeats the
prose, delete it. (Mayer: multimedia d = 1.67; redundancy d = 0.87 against.)

**T11 — Every lesson ends in retrieval, not in a summary.**
3–5 questions answered from memory, closed-book. The learner must produce
the answer before recognising it. (Testing effect g = 0.61 overall, g = 0.51
vs. restudy, Adesope et al. 2017; d = 0.56 in real classrooms, Schwieren et
al. 2017; IES Rec. 5b "Strong".)

**T12 — Feedback is response-contingent and explains the error.**
Say what the learner chose, why the reasoning behind it is attractive, what
the correct answer is, and give a discriminating question that generalises.
Never "incorrect — see above". (Metcalfe 2017: analysis of the reasoning
leading to the mistake is crucial; Cavanagh et al. 2020: response-oriented
and conceptually focused feedback beat right/wrong on transfer, D = 0.6 on
far transfer.)

**T13 — Every distractor is named as a trap, with a reason.**
This is where the exam's difficulty actually lives, and it is where a
meaningful share of the learning happens. (Same as T12; and the distractor
explanations double as the "Common mistakes" beat.)

**T14 — Never tell the learner to reread, highlight, or summarise as a study
strategy.**
If a learner wants to review, they retrieve. (Dunlosky et al. 2013: High
utility = practice testing, distributed practice; Low = rereading,
highlighting, summarization, keyword mnemonic, imagery for text.)

**T15 — Checklists are verifiable, specified, doable, and they are decisions
rather than clicks.**
Name the exact product area or document; state what the learner will observe
or produce; no paid tier, live tenant, or customer data; under 140
characters; one line; a verb. Randomise or vary item order across visits.
(Checklist items were falsely checked 16% of the time and inaccurately
checked 5% in field observation; checklist fatigue is a named failure mode —
Hales et al. 2008; Barshi & Healy 1993 on order variability and
automaticity; implementation intentions d = 0.65, Gollwitzer & Sheeran 2006.)

**T16 — End the lesson with an if–then plan, and let the learner write
their own.**
"If [situation], then I will [action]." The product asks for it once, at goal
setup. (Gollwitzer & Sheeran 2006: d = 0.65, 94 tests, 8,461 participants.)

**T17 — Every concept is re-exposed, spaced.**
First re-exposure within 2–7 days; a further re-exposure several weeks to
months before the exam. (Cepeda et al. 2006: optimal gap grows with
retention interval; Cepeda et al. 2008 ridgeline; IES Rec. 1: two occasions
at least several weeks apart, preferably several months.)

**T18 — The review mix is interleaved, and the product says so.**
Cross-lesson review questions mix confusable topics, and the interface says
"these are mixed on purpose". (Kornell & Bjork 2008: only 16% of college
students correctly identified interleaving as better; 72% preferred the worse
option; Birnbaum et al. 2012 on discriminative contrast; Brunmair & Richter
2019 on similarity as the moderator.)

**T19 — Never show progress the learner has not made, and never manufacture
urgency, scarcity, or social proof.**
Real progress only. Real exam date only. No fake counts, no fake deadlines,
no fake "only 3 left", no invented testimonials, no pre-checked consent, no
hard exits. (Mathur et al. 2019: 1,818 dark patterns on 11.1% of 11,000 sites,
15 types in 7 categories — sneaking, urgency, scarcity, social proof,
misdirection, obstruction, forced action.)

**T20 — Motivation is built on competence first.**
Show the learner what they can now do, and let them choose order, pace, and
what to skip. Streaks, if any, come with a free, automatic grace mechanism.
Badges and leaderboards are not a learning feature. (Bureau et al. 2022:
competence > autonomy > relatedness; Deci, Koestner & Ryan 1999 on
controlling rewards; Sailer & Homner 2019: r = .31; Duolingo's own data:
separating goal from streak +3.3% Day-14 retention, streak freeze +4% return
a week later; Khan Academy retired its streak feature over demotivation
concerns.)

**T21 — A failed quiz is framed as a success of the product.**
The learner attempted retrieval and got diagnostic information. The failure
state must offer a *different, easier* path — not a repeat of the same page
and never a paywall. (Metcalfe 2017: errorful learning plus corrective
feedback is beneficial; the hypercorrection effect means the first correction
is the one that counts; Kurtz et al. 2022: personal, content-specific
outreach has immediate and cumulative effects on completion; Jordan 2015:
longer courses complete worse.)

**T22 — The lesson's outcomes are stated at "apply", and are exam-shaped.**
"Choose between A and B because…" not "List the four types of…" and not
"Design a zero-trust architecture…". (Anderson & Krathwohl 2001: the
cognitive-process dimension is what the exam tests; the hierarchy is
"relaxed", not a staircase.)

**T23 — Never leak live exam material, and never point at a question.**
"Common mistakes" may name a misconception; it may not name a question.
(Existing R5; protects the bank and the learner.)

**T24 — The lesson teaches the *why*, including the design rationale.**
Why does the vendor have this object? Why is it named this? The mechanism is
what lets a learner discriminate under a novel scenario, and it is the
difference between coverage and transfer. (Wiggins & McTighe: "coverage vs.
uncoverage"; IES Rec. 7 "Strong": deep explanatory questions; BT and
Pashler's "usable knowledge".)

### 11.3 Pre-ship checklist — 16 questions

A content writer (human or model) answers these before a lesson ships. Any
"no" or "unsure" is a blocker.

1. Can a reader who has never met this subject state, in one sentence, what
   the concept is — after reading only the first two paragraphs?
2. Does every product name, acronym, protocol, and role appear defined
   *before* it is used to carry weight, in the sentence itself?
3. Does the lesson name the concept it is most often confused with, and say
   how they differ?
4. Does "In practice" contain a decision the learner could get wrong — with
   real names, real values, and a stated reason? (Not a click-path.)
5. Could a reader do the worked example themselves afterwards, from memory,
   for a *different* scenario?
6. Is the "why" present: the mechanism, the design rationale, or the reason
   the vendor's object exists?
7. Is every numeric claim (limit, timeout, count, weight, price) taken from
   the vendor's own documentation?
8. Is the prose under 5,000 characters, and — if it is over 3,200 — is it
   still carrying exactly one concept?
9. Has every sentence that was interesting-but-not-actionable been cut?
10. If there is a diagram, does it show something the prose does not (a
    structure, a sequence, a decision)? If not, has it been deleted?
11. If there is an analogy, is there exactly one, is its limitation stated,
    and does the section return to the vendor's model before it ends?
12. Do the questions require *retrieval* (closed book, produce-then-choose)
    rather than recognition, and is there a discriminating item that
    separates the concept from its neighbour?
13. Does every wrong option's feedback name what the learner chose, explain
    why the reasoning behind it is attractive, give the correct answer in the
    same shape, and end with a discriminating "which one?" rule?
14. Is there a "Common mistakes" section with 2–5 real misconceptions, each
    with the reason it is wrong — and no live exam material?
15. Is every checklist item verifiable, one line, under 140 characters, free
    of paid tiers and live tenants, and asking for an observation or a
    decision rather than a click?
16. Does the lesson end with an if–then study plan the learner can write
    down, and is the concept scheduled to come back in 2–7 days and again
    several weeks later?

### 11.4 Rules this contract deliberately does *not* include

- **No learning-styles tailoring.** The belief is common; the effect is nil
  (Willingham 2018).
- **No "learning objectives in Bloom verbs" as a substitute for real
  outcomes.** The taxonomy is a classification instrument, not a staircase.
- **No mandated session length.** Spacing is the lever, not a timer.
- **No "read the vendor docs" as a task.** Docs are a *source*, not an
  activity; the activity is a decision.

---

## 12. Sources

### Primary: desirable difficulties, memory, and metacognition
- Bjork, R. A. (2011). Creating desirable difficulties to enhance learning. https://psycnet.apa.org/record/2011-19926-008
- Bjork, R. A., & Bjork, E. L. (2020). Desirable difficulties in theory and practice. https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2021/01/RABjorkELBjorkJARMAC2020ForPostingSingleSpaced.pdf
- Bjork, E. L., & Bjork, R. A. (2014). Making things hard on yourself, but in a good way. https://burrell.edu/wp-content/uploads/2020/09/EBjorkRBjork_FABBSchapter2014-2nd-ed._WithCoverPage.pdf
- Bjork & Bjork — Introducing Desirable Difficulties Into Practice and Instruction. https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-introducing-desirable-difficulties-into-practice-and-instruction-bjork-and-bjork.pdf
- Kornell, N., & Bjork, R. A. (2008). Learning concepts and categories: Is spacing the "enemy of induction"? https://pubmed.ncbi.nlm.nih.gov/18578849/
- Birnbaum, M. S., Kornell, N., Bjork, E. L., & Bjork, R. A. (2012). Why interleaving enhances inductive learning. https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/07/Birnbaum_Kornell_EBjork_RBjork_inpress.pdf
- Koriat, A., & Bjork, R. A. (2005). Illusions of competence in monitoring one's knowledge during study (cited in Rohrer's interleaving review). https://files.eric.ed.gov/fulltext/ED595322.pdf
- Halamish, B., & Kirschner, P. A. (2018). Spacing and Interleaving Effects Require Distinct Theoretical Mechanisms. https://link.springer.com/content/pdf/10.1007/s10648-021-09613-w.pdf
- Brunmair, M., & Richter, T. (2019). Similarity matters: A meta-analysis of interleaved learning and its moderators. https://pubmed.ncbi.nlm.nih.gov/31556629/
- Morehead, K. et al. (2016). Students' perceptions of effective math learning strategies. https://pmc.ncbi.nlm.nih.gov/articles/PMC12383065/

### Primary: retrieval practice, testing effect, feedback
- Adesope, O., Trevisan, D. A., & Sundararajan, N. (2017). Rethinking the use of tests: A meta-analysis of practice testing. https://gwern.net/doc/psychology/spaced-repetition/2017-adesope.pdf
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. https://learninglab.psych.purdue.edu/downloads/2006/2006_Roediger_Karpicke_Review.pdf
- Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. https://learninglab.psych.purdue.edu/downloads/2017/2017_Karpicke_Retrieval_Based_Learning_Review.pdf
- Bangert-Drowns, S. L., Kulik, C. C., & Kulik, J. A. (1991). The effect of frequent testing on academic achievement. https://eric.ed.gov/?id=EJ382538
- Schwieren, J., Barenberg, J., & Dutke, S. (2017). The testing effect in the psychology classroom. https://journals.sagepub.com/doi/full/10.1177/1475725717695149
- Butler, A. C., Karpicke, J. D., & Roediger, H. L. (2007). The effect of type and timing of feedback on learning from multiple-choice tests. https://psycnet.apa.org/record/2007-19455-006
- Cavanagh, J. et al. (2020). Beyond right or wrong: More effective feedback for formative multiple-choice tests. https://pmc.ncbi.nlm.nih.gov/articles/PMC7550480/
- Metcalfe, J. (2017). Learning from errors. https://www.annualreviews.org/content/journals/10.1146/annurev-psych-010416-044022
- Kornell, N., Hays, M. J., & Bjork, R. A. (2009). Unsuccessful retrieval attempts enhance subsequent learning. https://www.annualreviews.org/content/journals/10.1146/annurev-psych-010416-044022 (cited within Metcalfe 2017.)
- Pan, S. C., & Sana, F. (2021). Pretesting versus posttesting. https://psycnet.apa.org/record/2021-32127-001
- Sana, F., Yan, V. X., Clark, C. M., Bjork, E. L., & Bjork, R. A. (2021). Improving conceptual learning via pretests. https://psycnet.apa.org/doiLanding?doi=10.1037%2Fxap0000322
- Soderstrom, N. C., & Bjork, E. L. (2023). Prequestioning and pretesting effects: A review. https://link.springer.com/content/pdf/10.1007/s10648-023-09814-5.pdf
- Guessing as a learning intervention: a meta-analytic review of the prequestion effect (2024). https://par.nsf.gov/servlets/purl/10511812
- Pan, S. C., & Rickard, T. C. (2018). Transfer of test-enhanced learning: Meta-analytic review. https://doi.org/10.1037/bul0000151

### Primary: spacing / distributed practice
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks. https://www.evullab.org/pdf/CepedaPashlerVulWixtedRohrer-PB-2006.pdf
- Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. https://pubmed.ncbi.nlm.nih.gov/19076480/
- Rohrer, D. (2012). Interleaving helps students distinguish among similar concepts. https://files.eric.ed.gov/fulltext/ED536926.pdf
- Pashler, H., Bain, P. M., Bottge, B. A., Graesser, A. C., Koedinger, K., McDaniel, M. A., & Metcalfe, J. (2007). Organizing Instruction and Study to Improve Student Learning (IES Practice Guide NCER 2007-2004). https://ies.ed.gov/ncee/WWC/Docs/PracticeGuide/20072004.pdf
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students' learning with effective learning techniques. https://journals.sagepub.com/doi/10.1177/1529100612453266
- Understanding effort regulation: comparing 'Pomodoro' breaks and self-regulated breaks (2023). https://psycnet.apa.org/record/2023-52463-001
- Nielsen, M. Augmenting Long-term Memory (spaced repetition, interleaving, retrieval practice for technical learning). https://augmentingcognition.com/

### Primary: cognitive load, worked examples, multimedia
- Sweller, J., & Cooper, G. A. (1985). The use of worked examples as a substitute for problem solving in learning algebra. https://doi.org/10.1207/s1532690xci0201_3
- Sweller, J., Ayres, P., & Kalyuga, S. (2011). Cognitive Load Theory. https://link.springer.com/book/10.1007/978-1-4419-9113-8
- Atkinson, R. K., Derry, S. J., Renkl, A., & Wortham, D. W. (2000). Learning from examples: Instructional principles from the worked examples research. https://doi.org/10.3102/00346543070002181
- Ward, M., & Sweller, J. (1990). Structuring effective worked examples. https://doi.org/10.1207/s1532690xci0701_1
- Tarmizi, M. A., & Sweller, J. (2018). Segmentation of worked examples: Effects on cognitive load and learning. https://doi.org/10.1002/acp.1832
- Kalyuga, S., Chandler, P., Tuovinen, J., & Sweller, J. (2001). When problem solving is superior to studying worked examples. https://doi.org/10.1037/0022-0663.93.3.579
- Kalyuga, S. (2007). Expertise reversal effect. https://doi.org/10.1207/s15326985ep4202_4
- van Gog, T., Kester, L., & Paas, F. (2011). Effects of worked examples, example-problem pairs, and problem-example pairs on novices' learning. https://doi.org/10.1016/j.cedpsych.2010.10.004
- Mayer, R. E. (2017). Using multimedia for e-learning. https://onlinelibrary.wiley.com/doi/full/10.1111/jcal.12197
- Mayer, R. E. (2021). Multimedia Learning, 3rd ed. https://www.cambridge.org/core/books/multimedia-learning/
- A meta-analysis of Richard Mayer's multimedia learning research (2025). https://doi.org/10.1016/j.edurev.2025.100730
- Sundararajan, N., & Adesope, O. (2020). Keep it coherent: A meta-analysis of the seductive details effect. https://link.springer.com/article/10.1007/s10648-020-09522-4
- Rey, G. D. (2012). A review of research and a meta-analysis of the seductive detail effect. https://www.sciencedirect.com/science/article/pii/S1747938X12000413
- Chi, M. T. H., & Wylie, R. (2014). The ICAP framework. https://education.asu.edu/sites/g/files/litvpz656/files/lcl/chiwylie2014icap_2.pdf
- Chi, M. T. H., Bassok, M., Lewis, M. W., Reimann, P., & Glaser, R. (1989). Self-explanations: How students study and use examples in learning to solve problems. https://onlinelibrary.wiley.com/doi/10.1207/s15516709cog1302_1
- Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. https://doi.org/10.1007/s10648-018-9434-x
- Bertsch, S., Pesta, B. J., Wiscott, R., & McDaniel, M. A. (2007). The generation effect: A meta-analytic review. https://link.springer.com/content/pdf/10.3758/BF03193441.pdf

### Primary: analogies, transfer, and mental models
- Glynn, S. M. (1994). Teaching science with analogies (Reading Research Report No. 15). https://files.eric.ed.gov/fulltext/ED373306.pdf
- Harrison, A. G., & Treagust, D. F. (2006). Teaching and learning with analogies. https://link.springer.com/chapter/10.1007/0-387-29039-4_5
- Orgill, M., & Bodner, G. (2019). How should textbook analogies be used in teaching physics? https://journals.aps.org/prper/pdf/10.1103/PhysRevPhysEducRes.15.010109
- Gentner, D., Loewenstein, J., & Thompson, L. (2003). Learning and transfer: A general role for analogical encoding. https://groups.psych.northwestern.edu/gentner/newpdfpapers/GentnerLoewensteinThompson03.pdf
- Loewenstein, J., Thompson, L., & Gentner, D. (2004). Analogical encoding: Facilitating knowledge transfer and prediction. https://loewenstein.web.illinois.edu/papers/Gentneretal%20CogSciProc04.pdf

### Primary: assessment, mastery, motivation, design
- Black, P., & Wiliam, D. (1998). Inside the black box. https://kappanonline.org/inside-the-black-box-raising-standards-through-classroom-assessment
- Dunn, M. J., & Mulvenon, S. P. (2011). Formative assessment: A meta-analysis and a call for research. https://onlinelibrary.wiley.com/doi/10.1111/j.1745-3992.2011.00220.x
- Kulik, C.-L. C., Kulik, J. A., & Bangert-Drowns, R. L. (1990). Effectiveness of mastery learning programs: A meta-analysis. https://www.ic.unicamp.br/~wainer/cursos/2s2004/impactos2004/kulik90.pdf
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: A meta-analysis. https://dn790003.ca.archive.org/0/items/06GollwitzerSheeranImplementationIntentionsAndGoalAchievement/06GollwitzerSheeran_ImplementationIntentions_And_Goal_Achievement.pdf
- Bureau, J. S. et al. (2022). Pathways to student motivation: A meta-analysis of antecedents of autonomous and controlled motivations. https://journals.sagepub.com/doi/full/10.3102/00346543211042426
- Su, Y.-L., & Reeve, J. (2011). A meta-analysis of the effectiveness of intervention programs designed to support autonomy. https://selfdeterminationtheory.org/wp-content/uploads/2017/04/2011_Su_Reeve_Educ_Psych_Rev.pdf
- Deci, E. L., Koestner, R., & Ryan, R. M. (1999). A meta-analytic review of experiments examining the effects of extrinsic rewards on intrinsic motivation. https://doi.org/10.1037/0033-2909.125.6.627
- Sailer, M., & Homner, L. (2019). The gamification of learning: A meta-analysis. https://link.springer.com/content/pdf/10.1007/s10648-019-09498-w.pdf
- Kurnaz, M. F., & Koçtürk, N. (2025). A meta-analysis of gamification's impact on student motivation in K-12 education. https://onlinelibrary.wiley.com/doi/10.1002/pits.70056
- Kivetz, R., Urminsky, O., & Zheng, Y. (2006). The goal-gradient hypothesis resurrected. https://home.uchicago.edu/ourminsky/Goal-Gradient_Illusionary_Goal_Progress.pdf
- Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. https://archive.org/download/ericsson083614/The%20Role%20of%20Deliberate%20Practice%20in%20the%20Acquisition%20of%20Expert%20Performance.pdf
- Macnamara, B. N., Hambrick, D. Z., & Oswald, F. L. (2014). Deliberate practice and performance in music, games, sports, education, and professions: A meta-analysis. https://journals.sagepub.com/doi/full/10.1177/0956797614535810
- Anderson, L. W., & Krathwohl, D. R. (Eds.) (2001). A taxonomy for learning, teaching, and assessing. https://www.bu.edu/provost/files/2013/10/Anderson-Krathwohl-Revision-to-Blooms-Taxonomy-of-Educational-Objectives.pdf
- Krathwohl, D. R. (2002). A revision of Bloom's taxonomy: An overview. https://eric.ed.gov/?id=EJ667155
- Wiggins, G., & McTighe, J. (2005). Understanding by Design. https://andymatuschak.org/files/papers/Wiggins,%20Mctighe%20-%202005%20-%20Understanding%20by%20design.pdf
- McTighe, J. (2017). Improve curriculum, assessment, and instruction using the UbD framework. https://jaymctighe.com/wp-content/uploads/2024/10/UbD-White-Paper.pdf

### Primary: attrition, checklists, dark patterns
- Jordan, K. (2015). MOOC completion rates revisited: Assessment, length and attrition. https://files.eric.ed.gov/fulltext/EJ1067937.pdf
- Jordan, K. (2014). Initial trends in enrolment and completion of MOOCs. https://files.eric.ed.gov/fulltext/EJ1024344.pdf
- Kizilcec, R. F., Piech, C., & Schneider, E. (2013). Deconstructing disengagement. https://web.stanford.edu/~cpiech/bio/papers/deconstructingDisengagement.pdf
- Kizilcec, R. F., & Halawa, S. (2015). Attrition and achievement gaps in online learning. https://dl.acm.org/doi/10.1145/2724660.2724680
- Kurtz, G., Kopolovich, O., Segev, E., Sahar-Inbar, L., Gal, L., & Hammer, R. (2022). Impact of an instructor's personalized email intervention on completion rates in a MOOC. https://files.eric.ed.gov/fulltext/EJ1344977.pdf
- Mathur, A. et al. (2019). Dark patterns at scale. https://www.cs.umd.edu/class/spring2021/cmsc614/papers/dark-patterns.pdf
- Mathur, A. et al. (2021). What makes a dark pattern… dark? https://dl.acm.org/doi/pdf/10.1145/3411764.3445610
- Hales et al. (2008), as reviewed in: Enhancing training with well-designed checklists (CDC, 2018). https://stacks.cdc.gov/view/cdc/249218/cdc_249218_DS1.pdf
- Barshi, I., & Healy, A. F. (1993). Checklist procedures and the cost of automaticity. https://pubmed.ncbi.nlm.nih.gov/8350741/
- Checklist Design Reconsidered: Understanding Checklist Compliance and Timing of Interactions (2020). https://pmc.ncbi.nlm.nih.gov/articles/PMC7368994/

### Practitioner summaries (used for framing, not as evidence)
- Willingham, D. T. (2021). Why Don't Students Like School? (2nd ed.) https://www.wiley.com/en-us/Why+Don%27t+Students+Like+School%3F%3A+A+Cognitive+Scientist+Answers+Questions+About+How+the+Mind+Works+and+What+It+Means+for+the+Classroom-p-9781119715665
- Willingham, D. T. (2018). Does tailoring instruction to "learning styles" help students learn? https://files.eric.ed.gov/fulltext/EJ1182080.pdf
- The Learning Scientists — Six Strategies for Effective Learning. https://www.learningscientists.org/strategies
- Nebel, C. (2020). Considerations for applying six strategies for effective learning to instruction. https://pmc.ncbi.nlm.nih.gov/articles/PMC8368916/
- Oakley, B., & Schewe, O. Learn Like a Pro. https://barbaraoakley.com/books/learn-like-a-pro/
- Oakley, B. Learning How to Learn (excerpt: focused and diffuse mode). https://barbaraoakley.com/wp-content/uploads/2018/02/Learning-How-to-Learn-Excerpt.pdf
- Kaufman, S. B. The Learning Scientists. https://www.learningscientists.org/
- Streak research and Duolingo's own A/B data. https://blog.duolingo.com/improving-the-streak/ and https://blog.duolingo.com/how-duolingo-streak-builds-habit/
- Streak incentives and persistence. https://www.sciencedirect.com/science/article/pii/S0749597825000032
- Streaks to success: the effects of highlighting streaks (2025). https://www.sciencedirect.com/science/article/pii/S0272775725001013
