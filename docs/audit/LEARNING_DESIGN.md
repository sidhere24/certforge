# CertForge — Learning Design Audit

*An audit by a learning scientist against the product's own teaching contract
(`docs/CONTENT_TEACHING_SPEC.md`) and research base (`docs/LEARNING_SCIENCE.md`).*

*Audit date: 2026-10-20. Live site audited at `http://127.0.0.1:3000` as user
`Siddardha Mandava` (admin), against lessons 760 / 761, `/lessons/760/quiz`,
`/flashcards`, `/progress`. All counts are read directly from
`data/lms.db` (SQLite).*

---

## 0. The blunt answer

**CertForge contains information. It does not yet teach.**

It has all the *parts* of a teaching product and it has written down the
research. What it does not have is the *mechanism*: the loop is not closed,
the retrieval is not diagnostic, and the motivation layer is measuring clicks.
Judged on the product's own contract, roughly **one lesson in four** is a real
lesson; the rest are summaries wearing a lesson's headings. And on the pages a
learner actually touches, the two surfaces that were supposed to create
competence — the mastery matrix and the readiness ring — are computing
denominators that have no relationship to the exam being studied.

The good news is that this is a *fixable* product. The content pipeline, the
per-option feedback structure, the blueprint-weighted practice draw and the
Leitner schedule on the Recall deck are all real. The bad news is that the
learner-facing surfaces measure the wrong things, so none of that good work
shows up in the place where competence should be felt.

---

## 1. The learning loop, minute by minute

### 1.1 What actually happens (as rendered on `/lessons/760`)

| # | Surface | Time | What it is | What it teaches |
|---|---|---|---|---|
| 0 | **Contents menu** (top bar) | — | 16 lesson links for SC-300 | Navigation only |
| 1 | **Walkthrough** — YouTube thumbnail, 13 min, "Microsoft Entra ID Beginner's Tutorial (Azure Active Directory)" by *Microsoft Mechanics* | 0:00 | A third-party generic 13-minute Entra intro, **the same video on lesson 760 and 761** | Nothing specific to this lesson. The page asserts: *"The text below is the reference; the video is the same material shown."* **That is false.** Lesson 760 teaches administrative units, PIM and custom-domain verification; the video is a generic product tour. |
| 2 | **"In this lesson you will"** — 4 lines derived from the checklist | 0:10 | A contract, generated from `tasks` by `shortenTask()` (`src/routes/learn.js:30-38, 216-222`) | Nothing, but it is a promise. **46.7% of these lines are cut mid-word with "..."** (e.g. *"…and write down the tenant's defa..."*), so the promise is literally truncated. |
| 3 | **"Try it first"** warm-up | 1:00 | Two key terms, each with an optional "your guess" textarea and a two-button self-rating | See §2. A pretest with no stakes — the learner clicks, sees the answer, and then self-reports. |
| 4 | **Overview** (one sentence) | 1:30 | *"How one organisation's cloud identity is administered…"* | Sets the frame |
| 5 | **Prose** — 7,834 characters, 7 sections, 9 key terms | 3–20 min | The actual teaching: *What this is / What you will be able to do / The key ideas / Key terms / In practice / Common mistakes / Where to read more* | This is the good part. Real worked example (add a custom domain end to end, plus an AU-scoped PIM delegation), real misconceptions with mechanisms, vendor-real DNS details. |
| 6 | **"Check yourself"** CTA — "28 questions" | — | A link to the quiz | Sits in the right place (immediately after the prose, per `quizPanel`) |
| 7 | **Checklist** — 6 items | — | "Open Identity > Overview in the Microsoft Entra admin center and write down the tenant's default .onmicrosoft.com domain" | **Requires a live tenant the learner is documented not to have.** See §5.3. |
| 8 | **Study notes** — 10 bullets | — | The exam-facing facts | The best revision artefact on the page, and a *second thing to read* (see §5.4) |
| 9 | **Interview prep** — 3 Q&A, collapsed | — | "Answer out loud before you open each one." + "What they are testing" | A genuine self-explanation prompt (Bisra et al. 2018, g = 0.55) — but hidden behind a disclosure and never scored |
| 10 | **Reference** — collapsed link | — | Vendor doc | Source, not activity |
| 11 | **Related practice questions** — 3 links | — | Cross-lesson questions from the same course, linked to their lessons | The one place cross-lesson interleaving surfaces |
| 12 | **Next lesson card** | — | 1.2 | Continuity |
| 13 | **Sidebar**: Focus block (50:00 timer), Progress ("Mark complete", "I watched the walkthrough"), My notes | — | Self-report | The "Progress" panel says *"Nothing here measures you - it is your own record."* Correct, and damning. |

### 1.2 The actual loop

There is **no loop**. There is a **line**.

```
read a summary → click a quiz → answer 28 questions → read 4 sentences of
feedback → click "Retake" or "Next lesson" → repeat
```

Nothing in that chain is *scheduled*. Nothing in it comes back to you. The
learner who finishes SC-300 lesson 1.1 has no scheduled re-exposure of that
concept on day 2, day 7, or day 30. The only thing in the product with a
schedule is the Recall deck — and the daily loop never points at it.

**Where each research principle actually lives:**

| Principle | Where it is in the product | Verdict |
|---|---|---|
| **Retrieval practice** | Lesson quiz (28 Q) | **Present, and the right shape.** One question at a time, CBT-style, server-graded, per-option feedback. This is the product's strongest mechanism. |
| **Spacing** | Recall deck SRS (`SRS_MINUTES = [10, 1d, 3d, 7d, 21d, 60d]`, `src/queries.js:542`) and the warm-up's write-through | **Present but broken at the seam.** The schedule itself is textbook-correct (expanding intervals). But the daily loop never enters it, 43% of warm-up grades find no card and silently do nothing, and the deck is unreachable-by-intent. |
| **Feedback** | `reviewOptions()` (`src/views.js:285-337`) | **Present, well-shaped, and 40% broken in the content.** See §3.3. |
| **Interleaving** | `/practice` draw (`drawPracticeQuestions`, `src/queries.js:849`) | **Present and the best-engineered thing in the repo** — blueprint-weighted, difficulty-tiered, unseen-first. But it is a *separate nav item*, not part of the loop. The Recall deck, by contrast, is **blocked**, not interleaved (cards ordered by `exam_id, category, id`). |
| **Worked examples** | `## In practice` | **Present in only 25.7% of lessons** (314/1220). |
| **Self-explanation** | Interview prep ("Answer out loud before you open each one") | Present in 77.3% of lessons, always collapsed, never scored. |
| **Pretesting** | Onboarding diagnostic (10 graded questions) + warm-up | **One real pretest (onboarding), 60% of lessons have no warm-up at all**, and the warm-up is ungraded self-report. |
| **Delayed judgment of learning** | Mastery matrix | **Broken.** It reports *best* score only, so it never moves down — but it also never moves for a learner who improves, because the numerator and denominator come from different attempts (§6.2). |
| **Implementation intentions** | Nowhere | **Absent.** Grepping the whole `src/` tree for an if–then plan returns nothing. The onboarding captures a *goal* ("Target exam date", "Daily study time (minutes)", default **60** — double the learner's documented 20-minute budget), not an implementation intention. This is the single largest missed payoff in the product: d = 0.65 for a text prompt. |
| **Mastery learning** | Mastery matrix + "do this next" | Present, but the failure path sends the learner back to the *same quiz* (`nextBestAction` → `kind: 'retake'` → `/lessons/:id/quiz`), which the research explicitly warns against (§2.1 of LEARNING_SCIENCE.md: "the retry path must lead to *different practice*, not to the same page again"). |
| **Cohort / no-console practice** | Checklist | **Violated.** See §5.3. |
| **Competence-based motivation** | Mastery matrix, readiness ring | **Broken by denominators.** See §4.4. |

### 1.3 The minute-by-minute cost

The learner is told "Lesson 1 of 16 · ~54 min" for a lesson whose prose is
~2,000 words. The research contract says one lesson = 5–8 minutes of reading
plus 3–5 questions, i.e. a 20-minute sitting holds 2–4 lessons. CertForge's
own `est_minutes` puts the median lesson at **25 minutes** and **67.2% of
lessons (820/1220) are modelled as longer than the learner's entire 20-minute
sitting**. Nineteen point five percent (238 lessons) are modelled at over 40
minutes.

And `est_minutes` is not even computed by the spec's own rule. §R8 of the
teaching spec says `content.length / 350` + 1 minute per question, minimum 3.
**Only 400 of 1,220 lessons (32.8%) match that formula.** The multi-track
suite's 28 lessons are each stamped 120–180 minutes for ~900 characters of
content — a 20× error. Those 28 wrong numbers are the entire source of the
"77 h workload / 12.8 h required per day / behind" verdict on the Insights
page.

---

## 2. The warm-up ("Try it first") — is it a pretest?

**No. It is a disclosure widget with a self-rating attached.**

### 2.1 It is not a pretest

`src/routes/learn.js:128-148` renders, for each of the first two parsed key
terms:

- a `<details>` disclosure with the term,
- an **optional** textarea, `placeholder="In your own words..."`, whose contents
  are **never read, never stored, never compared to anything**,
- the definition, always visible on expand,
- two buttons: "I did not know it" (`grade=0`) and "I knew it" (`grade=3`).

The copy tells the learner: *"You will not get this right by guessing — that is
the point."* Nothing is guessed. Nothing is graded. The learner can click
"I knew it" on a term they have never seen and be recorded as knowing it.

Pan & Sana (2021) found pretesting > posttesting across five experiments
(n = 1,573) — but a pretest requires an *attempt that can be wrong*. This is a
self-report with a reveal button. Its only pedagogical value is the ~10 seconds
of effortful recall a self-honest learner makes before clicking.

### 2.2 The self-rating is fake in a specific, damaging direction

`/lessons/:id/term-check` (`src/routes/learn.js:394-412`) does:

```js
const card = findFlashcard(lesson.exam_id, cardCategory(lesson.module_title, lesson.title), term);
if (card) { const result = reviewFlashcard(user.id, card.id, grade); ... }
redirect(res, `/lessons/${lessonId}`);   // <-- silent no-op when card is null
```

`reviewFlashcard` maps grade 3 → `level + 2` → **3 days**, grade 0 → **10
minutes**. So the learner who lies "I knew it" pushes the term *out* of the
queue; the honest learner who says "I didn't know it" gets it back in ten
minutes. The self-rating is the only thing that writes to the schedule, and it
is unverified in the one direction that hurts.

Worse: `findFlashcard` requires an exact match on `exam_id`, on the category
string `"<module title> > <lesson title>"`, and on the front text
`"What is <term>?"`. Measured across the whole catalogue:

- **824 lessons** render a warm-up pair (only lessons with a `## Key terms`
  section — 486 lessons, 39.8%, parse key terms; the other 64.9% figure below
  counts lessons whose `Key terms` heading exists but whose terms do not parse).
- Of the 824 warm-up pairs, **only 472 (57.3%) resolve to a flashcard**.

So on **43% of warm-up presentations**, the learner clicks "I did not know it"
and the product does absolutely nothing — no message, no card, no schedule
entry. The panel's promise ("What you find here is what comes back to you in
Recall") is false in nearly half of cases.

### 2.3 The terms are not chosen, and they are not diagnostic

The code comment at `src/routes/learn.js:125-127` says: *"the two key terms a
learner is most likely to meet cold."* The code does
`keyTerms.slice(0, 2)` — **the first two terms in document order**. On lesson
760 that is "DNS (Domain Name System)" and "TXT record"; on lesson 761, "Microsoft
Entra ID" and "single sign-on". DNS is a prerequisite a working professional
may already know; it is not the concept the lesson is about. The warm-up is
therefore arbitrary, and it cannot be *diagnostic* because nothing is scored.

### 2.4 One more thing: the pretest comes after the video

The order on the page is **video → contract → warm-up → prose**. The video is
the same topic as the lesson. So even where the warm-up works, the learner has
already been exposed to a 13-minute walkthrough of the same material before
the "before the reading" pretest fires. The pretest is downstream of the
exposure it is supposed to precede.

---

## 3. Retrieval practice

### 3.1 Volume

Lesson 760 has **28 questions**; lesson 761 has **37**. Across the catalogue:
**17,713 questions over 1,220 lessons, a mean of 14.5 per lesson.** The
spec's own rule (§7.2 of LEARNING_SCIENCE.md, and R-section 1 of the teaching
spec) is **3–5 retrieval questions per lesson**. **86.0% of lessons (1,049)
carry more than 5.**

This is not a small excess. A 28-question check on a 7,834-character lesson is
not a retrieval episode; it is a second sitting. And because the extra questions
are drawn from a vendor bank rather than written for the lesson, they test
facts the lesson never taught.

### 3.2 Adaptive? Spaced? Interleaved?

**Adaptive: no.** The quiz picks questions by lesson id and a seeded shuffle
(`src/routes/quiz.js:43-54`). It does not use the learner's error profile. The
wrong-answer *analysis* exists — `domainWeakness()` (`src/queries.js:579-650`)
computes per-domain error rates and `nextSession()` uses them to pick a lesson
— but **nothing inside a lesson adapts to what the learner got wrong**. The
retake is a fresh 70% subset in a new order, which is good (it stops memorising
the wording), but "fresh subset" ≠ "adaptive". A learner who missed the
administrative-unit question and got the domain-suffix question right is
offered exactly the same mix next time.

**Spaced: no, at the lesson level.** The quiz is the same lesson's questions.
Nothing schedules lesson 1.1's concepts to return. The spaced re-exposure
mechanism exists only for *terms*, in a separate deck, and only for 57.3% of
the warm-up pairs.

**Interleaved: no, within the lesson — and this one is correct.** LEARNING_SCIENCE
§7.4 says a lesson's own questions should be mostly blocked and the cross-lesson
review mix is where interleaving belongs. The lesson quiz is blocked. The
cross-lesson surfaces are thin but real: three "Related practice questions"
from the same course on the lesson page, and the `/practice` drill, which draws
across the whole exam.

### 3.3 The feedback: right shape, broken content

`reviewOptions()` (`src/views.js:285-337`) is genuinely well-designed. It
frames the correct answer first ("Why B is correct"), then the traps ("Why the
other options are wrong"), tags the learner's own choice ("your answer"), and
falls back to the stored `explanation` only when it is not a duplicate. Per-option
reasons, all four shown, learner-contingent — this is the Cavanagh et al.
(2020) response-oriented format the research asks for.

**And then the content inside it is broken.**

Measured on `seed/courses/sc-300.json` (the file this audit was pointed at):

- **The `optionReasons` strings are hard-truncated at ~118 characters.** The
  length histogram for sc-300 is: min 100, p50 118, p90 118, **max 120**. Every
  string is cut mid-sentence and a full stop is appended.
- **39.6% of sc-300's 1,772 reason strings end mid-sentence or on a dangling
  function word.** Across the whole catalogue, 4.1% of the 65,098 reason strings
  have no terminal punctuation at all, and 10.7% end on a dangling word or a
  truncated source name.
- **The boilerplate trailer is on nearly every string.** "This reflects the
  documented Microsoft Entra behavior." It carries zero information and it is
  what the truncation lops off, which is why so many strings end in
  "This reflects the docume."

What the learner actually reads on `/lessons/760/quiz?review=81`:

> **Why C is correct**
> C They can only include permissions that exist in at least one built-in role
> *correct answer* Correct. Custom Entra roles can only include permissions that
> exist in at least one built-in Entra role, ensuring the.
>
> **Why the other options are wrong**
> A They can include any permission available in Microsoft Entra ID — Custom
> roles are limited to permissions that exist in built-in roles, which is a
> fundamental aspect of role management.
> B They cannot be assigned at administrative unit scope — Custom roles can be
> assigned at administrative unit scope, providing flexibility in delegation.
> **This reflects the doc.**
> D They cannot be made eligible for PIM activation — Custom roles can be made
> eligible for PIM activation, allowing for dynamic role management. This
> reflects the documen.

Read as a teacher:

- **The untruncated reasons are genuinely good.** "Admins can still access the
  admin center, which is crucial for management tasks." "Activation duration is
  configurable, not fixed at 24 hours, allowing for flexibility in role
  management." "User settings do not have an 'invite external users' toggle,
  which is critical to clarify." These name the misconception, state the
  mechanism, and correct the belief. That is T12/T13 satisfied.
- **The correct answer's own reason is the most damaged one**, because the
  boilerplate eats the tail: "…ensuring the." / "…for the tenant's domain." /
  "…safeguarding settings."
- **No reason ends with a discriminating question.** The spec's own format
  demands one ("💡 The distinguishing question to memorise: *which object in
  this hierarchy has an identity?*"). Not one of the 65,098 reason strings has
  one. The transfer engine is missing.
- **The `explanation` field is a third, redundant copy** of the correct answer's
  reason, and the view prints it as "Why:" — so the learner reads the same
  content twice, in two shapes, and then the correct option's reason a third
  time.

### 3.4 Item integrity

Two defect classes I found in the bank itself:

**Stitched / mismatched stems.** 30 prompts contain two question marks, e.g.
question `29973`: *"What does Password Hash Synchronization sync to Entra ID for
user authentication? Your company needs to ensure users can access cloud
services with their existing credentials. Which data does PHS synchronize to
achieve this?"* Two questions welded together. And on lesson 760, question
`29909` — served to the learner in the live review — reads:

> "You are exploring the capabilities of custom Microsoft Entra roles. You want
> to clarify the permissions that can be included in these roles. **What is the
> default primary domain suffix for a new Microsoft Entra tenant?**"

The first two sentences set up custom roles; the question asks about domains.
A learner who reads carefully is confused; a learner who answers from the stem
is wrong for the wrong reason.

**Duplicates.** 609 identical prompt strings cover 1,218 questions (6.9% of the
bank is duplicated verbatim). 80 lessons contain near-duplicate stems (599
extra questions).

**One thing that is right:** the correct-option position distribution is
A 24.9% / B 27.8% / C 23.9% / D 23.5% across 17,713 questions. No answer-key
bias. That is a genuinely well-run piece of the pipeline and should be kept.

### 3.5 The failure state

The review page says "Keep going" for a fail, and the retry path leads to the
same quiz again (`nextBestAction` → `kind: 'retake'` → the same URL). The
research is explicit (LEARNING_SCIENCE §10.4, Kulik et al. on mastery
programs) that the retry path must lead to *different* practice. It does not.
There is one "Topic to review" link per missed topic, which points back at the
lesson prose — i.e. the fail state sends the learner to **reread**, the one
strategy Dunlosky et al. (2013) rate Low utility.

---

## 4. Motivation and return

### 4.1 The streak

`src/streak.js` is genuinely well-built: a streak freeze earned after a week
of showing up, used to cover a missed day, with the calculation reading the
freezes so the number is always recoverable. That is the right response to
Silverman & Barasch and to Khan Academy's retirement of the feature. The
*mechanism* is sound.

**The measurement it rests on is not.** `logActivity()` is called from
everywhere, and the minutes are fabricated from clicks:

| Action | Minutes logged | Source |
|---|---|---|
| Tick a habit checkbox | **2** | `src/routes/study.js:352` |
| Tick a checklist item | **3** | `src/routes/learn.js:371` |
| Mark a lesson complete | **10** | `src/routes/learn.js:386` |
| Self-rate a warm-up term | **1** | `src/routes/learn.js:408` |
| Submit a 28-question quiz | **21** | `src/routes/quiz.js:130` |

So "Logged today: 16m" on the Today page is not a measure of study time. It is
a count of button presses with a multiplier. A learner can manufacture a
30-day streak in 30 seconds by clicking 30 habit cells — and the Today page
invites exactly that: *"Click a cell to check in. Habits feed your streak."*
Meanwhile the only genuine time source, the focus timer, is hardcoded to
**50:00** (`src/components.js:88-98`) — 2.5× the learner's documented
20-minute budget, and it is optional.

And the "Daily habits" themselves are not this product's habits: they are
*"Active Recall & Architecture Whiteboard (30m)"*, *"Hands-On Portal /
PowerShell / CLI Lab (60m)"*, *"KQL & Log Hunting Drill (30m)"* — a study
plan for a different exam, hardcoded into the `habits` table, shown to every
learner on every exam.

### 4.2 The mastery matrix

`src/mastery.js` is the best idea on the Insights page and it is well
specified: four states (new / read / practised / mastered), mastered = the
check passed at 80%, and the copy is honest — *"A score can be bad on a bad
day; this does not move."* Competence-based, not score-based. Good.

**But it is scoped to the wrong course, and its arithmetic is broken.**

Scope: `renderInsights` calls `masteryMatrix(user.id, course.id)` where
`course = primaryCourse(user)`. `primaryCourse` (`src/routes/dashboard.js:36-66`)
prefers the course with completed lessons; with none completed, it falls back
to `c.question_count` — a column that **does not exist on the `courses` table**
— so every candidate scores 0 and the tiebreak becomes `enrolled_at DESC`. The
result: **the most recently enrolled course wins**, which for this account is
the "Security & Enterprise Admin Multi-Track Suite" — a cross-track sampler the
code's own comment calls "not a course anybody is preparing an exam from". So
the learner's "Do this next" says:

> **Read "Section 1.1: Microsoft Entra Tenant, Roles & Administrative Units"** —
> This is the next thing you have not started.

…when the learner is in SC-300 lesson 760, and the suite's lesson 1 is stamped
**180 minutes**. The "next step" the product offers a new learner is a
three-hour lesson from the wrong course.

Arithmetic: `masteryByLesson` computes `pct = b.score / b.total` from
`SELECT MAX(score) AS score, MAX(total) AS total`. The first attempt is 28
questions; the retake is 20. `MAX(score)` and `MAX(total)` can therefore come
from *different attempts*: score 17/20 on the retake and 5/28 on the first
attempt report as **17/28 = 61% — a learner who improved is told they went
down.** The same defect sits in `domainReadiness()` (summing `q.best` and
`q.total` across mismatched attempts) and in `attemptSummary()`, which is
what the lesson page's "best 12/28" comes from.

### 4.3 The readiness and domain surfaces

The Insights page shows **74 domain rows** ("Domain 1: SDLC Automation (22%)",
"Domain 1: Networking Standards and Concepts", "Domain 2: Understanding Core
Components of Ansible"…) — every one labelled only by its local domain number,
with no exam attribution, all at 0%, sorted "weakest first" where every value
is identical.

The cause is structural: **the section key `d1s1` appears in 74 different
`exam_domains` rows across 74 different exams.** Every exam's first section is
called `d1s1`. So any question from lesson 760 (source_key `d1s1`) matches 74
domain definitions simultaneously. The consequence is visible on the quiz
review page for attempt 81: a "Domain breakdown" panel of **74 identical bars
reading "4% · 1/28"** — AWS, Google Cloud, Cisco, Oracle, SAP, ServiceNow, Red
Hat, Snowflake and Microsoft all credited with the learner's one correct
answer. The same collision produced the Insights page's 74-row domain list.

**The domain model cannot tell exams apart. Every readiness number on the site
is therefore an average over the whole catalogue.**

### 4.4 The remaining motivation surfaces

- **"0/1220 Lessons complete"** — `lessonStats()` counts *every lesson in the
  catalogue*, so a learner preparing for one exam is told they are 0 of 1,220.
  A "0/16" would be honest; "0/1220" is a discouraging fact about the wrong
  denominator.
- **"Pace & plan: behind"** — 77 h workload, 0.8 h logged, **12.8 h required
  per day**, "Expected by now: 22h". The 12.8 h/day figure is computed from
  the multi-track suite's 120–180-minute `est_minutes` values (§1.3). This is
  the "urgency" category of Mathur et al.'s (2019) dark-pattern taxonomy, aimed
  at a deadline the learner controls and a workload the product mis-measured.
- **Achievements** — "100 Questions", "1000 Minutes", "Perfect Score",
  "Flashcard Master", "All Domains >80%". Sailer & Homner (2019) put gamification's
  correlation with learning outcomes at **r = .31** (CI [.11, .47]), and reviews
  repeatedly find badges and points among the elements most associated with
  negative effects and with learners fixating on reward accumulation. Nine
  badges is the wrong side of that line.
- **The Recall deck's reason to return tomorrow: "Come back tomorrow for the
  rest."** There are ~4,100 cards, the session shows 20. That is ~207 days of
  clicking. And the deck is not even filterable — see §4.5.

### 4.5 The Recall deck: the product's only reason to come back, and it is broken

This matters most, because spacing is lever #2 of three and the Recall deck
is where spacing lives.

**The vendor filter does not filter the deck.** `src/routes/flashcards.js:33-55`
reads `examId` from the query string and passes it to `listFlashcards(examId)`;
the *vendor chip* link is `/flashcards?vendor=AWS` — with no `exam` parameter.
So `examId` is null, `allCards` is every card in the catalogue, and the chips
change while the deck does not. Demonstrated on the live site:

```
GET /flashcards?vendor=AWS
  → "AWS exams"
  → deck: What is Embedding?  What is AI Search?  What is CI/CD?
           What is Responsible AI?  What is Key vault?  What is Token?
           What is Prompt?  What is Fine-tuning?  What is Managed identity?
           What is Resource group?  What is Subscription?
           What is Azure Custom Vision?
```

**Every one of those is a Microsoft Azure lesson.** The learner who clicks
"AWS" to drill AWS is drilled on Microsoft Foundry. (The `?exam=` parameter
*does* work; only the vendor chips are broken. But the vendor chips are the
primary navigation.)

**The deck is blocked, not interleaved.** `listFlashcards` orders by
`exam_id, category, id` and the session takes the first 20. The result is
consecutive cards from the *same lesson* — the opposite of what the research
prescribes for confusable categories.

**"Come back tomorrow for the rest" is false.** With nothing reviewed, all
~4,100 cards are "due", `due` preserves the fixed sort order, and the session
is always the same first 20 cards in the same order. The learner will see the
same twenty cards tomorrow, and the day after. The order never varies.

**The mastery signal is self-graded and two clicks deep.** The four grade
buttons (Again / Hard / Good / Easy) are rendered *before* the card is flipped
(`public/app.js:93-103` binds them independently of the flip), so a card can
be graded without ever being seen. `reviewFlashcard` grants "mastered" at
`level >= 2` — reachable with two "Good" presses. "Mastered 0/4062" is a
count of self-reports.

**The denominators are inconsistent on one screen.** With `?exam=SC-300` the
page says *"Mastered 0/23"* (exam-scoped) and *"4062 cards due across all
exams"* (global) on the same card.

### 4.6 Verdict on motivation

The streak, the mastery matrix, the habits, the readiness ring and the "do
this next" panel are, in their current state, **decoration with counters on
them**. They are not creating a reason to come back; they are creating a
reason to feel behind. The one genuine reason to return — "the cards you
marked as unknown are back, and here they are" — is present in the code
(`SRS_MINUTES`, `flashcardDueCount`) and destroyed in the interface by an
unfiltered deck, a fixed order, a 4,100-card wall, and a daily loop that
never mentions it.

The research's verdict on streaks (LEARNING_SCIENCE §9.2: *"Treat streaks as
a retention feature with a plausible mechanism… not as a learning feature"*)
is the right reading, and the freeze implementation honours it. What it does
not honour is T19 — *"Never show progress the learner has not made."* Every
number on the Insights and Today pages is either measuring the wrong thing or
measuring a click.

---

## 5. Cognitive load of a lesson — five lessons across vendors

I read five lessons end to end. One is excellent, one is thin, one is a
feature list, one is a stub with rich notes, and one is overloaded.

### 5.1 AWS-DVA3, lesson 2420, "Assist in a root cause analysis" — **too heavy, but genuinely good teaching**

11,757 chars · est. 49 min · 15 questions · 5 tasks · 31 key terms

This is the template the spec describes. It has the WHAT→HOW→WHY order, a
**worked example with a decision** ("Requests to `/orders` through API Gateway
intermittently return HTTP 502 after a new Lambda deployment" → six numbered
diagnostic steps → an explicit conclusion with evidence), and an **Evidence
map** that is exactly the "which one?" discriminating rule the research asks
for:

> - API errors or latency: inspect Lambda metrics and logs.
> - One request failing across services: follow its X-Ray trace and subsegments.
> - Access denied: inspect IAM identities, policies, and resource policies.
> - Deployment-time failure: read CodeDeploy, CloudFormation, or ECS events.

It even does the analogy protocol properly: *"Think of tracing a leak in a
house… **The analogy stops at proof**: AWS evidence must support the
conclusion."* That is the Glynn TWA limitation step, and almost no other lesson
in the catalogue has it.

**The problem is load.** 31 key terms is a vocabulary wall: 30% of the lesson
is glossary, and every one must be held in working memory before the example
lands. At 49 minutes it is 2.5× the 20-minute sitting, and 2.3× over the
spec's 5,000-character cap. The spec's own prescription ("a lesson over
5,000 characters is two lessons, and the split will improve learning") applies
directly: this should be *three* lessons — the symptom/timeline discipline, the
evidence-source map, and the confirmation discipline.

### 5.2 SC-300, lesson 760, "1.1 Configure and manage a Microsoft Entra tenant" — **right length, slightly over, good**

7,834 chars · est. 54 min · 28 questions · 6 tasks

Correct shape. Real worked examples (add a custom domain end to end; a retail
AU with PIM-eligible User Administrator). Six real misconceptions with
mechanisms ("Verifying before the DNS change has propagated — The verifier
reads public DNS, so a just-added record can fail even when it is correct").
Ten study notes that are genuinely exam-facing.

Too long (1.6× the cap) and the 28 questions turn a 20-minute unit into a
50-minute unit. The `est_minutes` is inflated by the question count, not the
prose.

### 5.3 SC-300, lesson 761, "1.2 Create, configure, and manage Microsoft Entra identities" — **too dense, wrong shape**

5,583 chars · est. 45 min · 37 questions · 6 tasks

This lesson is written to a **different template** from 760 — *Why this exists /
The mental model / Everything you need to know, in order / Exam traps to avoid /
Key terms* — and it is the shape used by **733 of 1,220 lessons (60%)**:
*"In one line / Everything you need to know, in order / Exam relevance"*.

Consequences:

- **It has no `## In practice`.** No worked example, no decision, no scenario.
  "Everything you need to know, in order" is a **numbered feature list**:
  users, groups (three types), dynamic membership, custom security attributes,
  bulk operations, device join types (three), group-based licensing. **Seven
  concepts in one lesson**, under a title with two "and"s in it — R3 ("one
  lesson, one job") violated on the title and in the body.
- **"Exam traps to avoid" is not "Common mistakes."** 760 names misconceptions
  and explains why they are wrong; 761 states facts: *"Registration is not
  join. A registered device has an identity, but it is not enrolled and not
  managed…"* That is a teaching statement, not an error analysis. A learner who
  holds the misconception never learns they hold it.
- **Two of its key terms are malformed markdown and render literally:**
  `**Multifactor authentication (MFA) - A security method…` — the bold run is
  never closed, so `parseKeyTerms` skips them (they never enter the warm-up or
  the Recall deck) and the learner sees a raw `**` on the page.
- Its checklist is console navigation for a console the learner does not have.

### 5.4 GCP-PCA, lesson 1859, "2.2-2.3 Storage and compute systems" — **too thin; the notes are the lesson**

1,012 chars · est. 25 min · 13 questions · 3 tasks · **one** key term

The entire teaching content is:

```
## In one line
Provision and configure storage and compute resources with appropriate security,
lifecycle, and performance settings.

## Everything you need to know, in order
1. Storage: data storage allocation, processing/compute provisioning, security and
   access management, transfer/latency config, retention/lifecycle, growth
   planning, backup/recovery.
2. Compute: resource provisioning, spot vs standard volatility, cloud-native
   networking, orchestration/patching, container orchestration, serverless computing.
3. Match storage types and compute platforms to workload needs.

## Exam relevance
This lesson covers Section 2 objectives 2.2 and 2.3.

## Key terms
- **Serverless** - A cloud application model in which the cloud provider manages
  the servers and automatically allocates computing resources as needed…
```

That is a table of contents. And then there are **eleven study notes** (1,700+
chars) that are twice as long as the lesson and actually teach something. The
learner gets more instruction from the revision panel than from the lesson.

The title itself is "2.2-2.3" — two exam objectives in one lesson — so the
"one lesson, one decision" rule cannot hold.

**"Exam relevance" deserves its own note.** Its entire content is *"This lesson
covers the Agentforce section of the SF-ADM exam, where the candidates are
tested on what Agentforce is…"*. That is a table-of-contents line with a
heading and no teaching in it. It occupies a section slot in a document whose
whole problem is too much to read.

### 5.5 Salesforce, lesson 1815, "8.1 Get Started with Agentforce" — **too thin; a numbered fact list**

3,500 chars · est. 14 min · 20 questions · 3 tasks · **no study notes, no key terms**

Nineteen numbered sentences. It has the best single analogy in the sample
(*"The reasoning engine is like the conductor of an orchestra"*) — but that
analogy has no stated limitation, so by the Glynn protocol it is the
double-edged kind.

There is no worked example, no decision, no misconception beat, no key terms,
no study notes. And it carries **20 questions** on 19 sentences of content, so
the questions necessarily test the numbered list rather than any transfer.

### 5.6 Cross-cutting: the checklist is for a learner who has a console

Every sampled checklist item is console navigation:

> "Open Identity > Overview in the Microsoft Entra admin center and write down
> the tenant's default .onmicrosoft.com domain"
> "Open Identity > Groups > New group, create a group named 'Contoso Support'"
> "In Amazon CloudWatch > Metrics, compare Errors, Throttles, Duration…"

The learner is defined, three times over in your own documents, as having
**"no access to the product's console, and no budget for one"** (teaching spec
§0; LEARNING_SCIENCE §0.3; and again in §8.2's list of what to do *instead*).
R6 in the teaching spec says a checklist item must never depend on "a live
tenant". LEARNING_SCIENCE §8.2 gives the alternatives in priority order: the
vendor's own documented worked example, a narrated decision rehearsal, a
configuration diff, a written exam-shaped answer. **None of these appear.**

So the checklist — the one artefact the research says is where the learner
*externalises* the concept (T15) — is the one thing on the page that the
target learner cannot do. It is a click-path with a checkbox in front of it.
And the research is blunt about checklists: items were **falsely checked 16% of
the time** in field observation, and checklist fatigue is a named failure mode
(Hales et al. 2008). A checklist whose items cannot be verified becomes a
self-report — the same disease as the warm-up.

### 5.7 Cross-cutting: the "Study notes" panel

**Are they useful?** Yes, and they are the best-designed secondary artefact in
the product. Lesson 760's ten bullets are one-fact-per-line, no questions, no
answers, no live-exam leaks, and they are genuinely exam-facing:

> "Domain ownership is verified by adding the exact Microsoft-generated TXT
> record to the custom domain's DNS zone."

That is exactly what the teaching spec asked for and exactly what a learner
would actually revise from. 715 lessons (58.6%) have them.

**Are they a second thing to read?** Yes, with two specific problems.

1. **They duplicate the prose.** Mayer's redundancy principle (d = 0.87 against)
   applies: the note is a restatement of material already on the same page. A
   learner who has read the lesson has read the notes. And the notes carry no
   retrieval demand — they are a *summarisation* surface, which Dunlosky et al.
   (2013) rate **Low utility** as a study strategy, exactly the thing T14
   forbids the product from offering.
2. **On the 733 "summary template" lessons the notes are the only teaching.**
   Which inverts the page: the lesson body is the summary and the notes are
   the lesson. That is why lesson 1859 can carry eleven notes and a 1,012-char
   body and still "work".

### 5.8 The spec's own gate is looser than the spec

`tools/check-teaching-content.mjs` is the automated gate the teaching spec
claims enforces the contract. Measured against the spec's own text:

| Spec §4 says the checker fails when | What the checker actually does |
|---|---|
| content over **5,000** characters | fails over **12,000** (`LIMITS.max = 12000`) — 399 lessons (32.7%) sit in the gap, unflagged |
| "a **required section heading** is missing" | fails only if fewer than **2** headings/lead-ins exist. It does not check for *any* named section. 906 lessons (74.3%) have no `## In practice` and pass. |
| a checklist item longer than **140** characters | fails over **220** — 779 items (17.0%) are over 140 and pass |
| a lesson with more than 6 checklist items | allows 8 |
| — | does not check study notes, interview prep, `est_minutes` honesty, warm-up, or question count at all |

Running it: `lessons checked: 1036 | failing: 18 | passing: 1018`. A 98.3%
pass rate that certifies a corpus in which three quarters of lessons have no
worked example.

---

## 6. What a learner still cannot do

The top five gaps that **no amount of content fixes** — these are product and
design gaps, not writing gaps.

### 6.1 Cannot discriminate between the two things the exam asks them to tell apart

The exam's core task is "which of these two look-alike services do you need?"
MFA vs. passwordless; security group vs. Microsoft 365 group; Entra join vs.
registration vs. hybrid join; storage lifecycle vs. retention policy; AU vs.
named location vs. group-based scope.

The lessons that teach these are the "Everything you need to know, in order"
template — a list of definitions — and the questions are recall items ("What is
the default primary domain suffix?"). **The learner can define the terms and
still fail the exam question.** This is the §7.6 "glossary quiz" anti-pattern
at 86% scale, and it is the single biggest gap between what the product
teaches and what the exam tests. Nothing in the product ever asks a learner to
*choose between* two things on the basis of a stated goal.

### 6.2 Cannot tell what they actually know from what they feel they know

The mastery matrix and the readiness ring are supposed to be the delayed-judgment
surface (IES Rec. 6a). They are not, for two reasons: the arithmetic mixes
numerators and denominators from different attempts (§4.2), and the domain
model attributes every answer to 74 exams at once (§4.3). The learner who
takes the same quiz twice and improves 10 points is shown a lower mastery
percentage than before. **A competence signal that moves the wrong way is worse
than no signal**, because it teaches the learner to distrust the product's
number.

### 6.3 Cannot do anything with what they learned

There is no "type the answer" field anywhere in the product (LEARNING_SCIENCE
§7.2: *"A learner who cannot type the answer cannot retrieve it"*), no
self-explanation prompt that is scored, no short-answer item, no
generation-flavoured task. Every single one of the 17,713 questions is
four-option multiple choice, and the learner's guess is never written down.
The only writing surfaces are: the optional warm-up textarea (never stored),
"My notes" (a private scratchpad), and the interview-prep "answer out loud"
(collapsed, unrecorded, unscored). Bertsch et al. (2007) put the generation
effect at d = 0.40; Bisra et al. (2018) put self-explanation at g = 0.55. The
product has implemented the *appearance* of both and the *mechanism* of
neither.

### 6.4 Cannot practise anything they could actually be asked

The checklist — the only place the learner does something — is console
navigation for a console they do not have (§5.6). The no-console rehearsal
options the research specifies (vendor's documented example, narrated decision
rehearsal, configuration diff, written exam-shaped answer) are absent. A
learner with no Entra tenant, no AWS account and no Cisco gear completes
CertForge having **never once made a decision under conditions resembling the
exam**. The lab playbook panel exists and is collapsed, but only where a lab
exists, and its content is a click-path.

### 6.5 Cannot come back and be given something to do that is worth doing

The daily loop is: read → 28 questions → read four sentences of feedback →
next lesson. It does not surface the cards that are due, does not surface the
drill that is ready, does not surface the concept that is due for re-exposure,
does not ask what the learner got wrong last time, and does not offer a
minimum viable sitting (one lesson + three questions, 5 minutes) for a bad
day. What it *does* surface is a countdown to a 12.8 h/day target the product
itself mis-computed, and a "0/1220 lessons complete" counter.

**The honest summary:** the product will teach a learner the *vocabulary* of
an exam. It will not, as built, teach them to *answer* it — and it will
charge them the confidence of a progress panel that cannot count.

---

## 7. Changes

### 7.1 The single highest-leverage change

> **Replace the "read → 28-question check" unit with a closed-book retrieval
> episode built around one decision, and schedule its re-exposure.**

Concretely: for every lesson, author **3–5 questions that require the learner
to choose between the lesson's confusion pair under a stated goal** (not
recall a definition), put them at the *end* of the lesson with the retrieval
contract visible, and on completion write a **card for the decision** — not for
the term — into a schedule with expanding intervals (day 2, day 7, day 21,
day 60). The card's front is the *scenario*, not the definition. The current
Recall deck already has the right scheduler (`SRS_MINUTES`) and the right
grade buttons; it is wired to definitions instead of decisions, and it is
fenced off from the lesson loop.

**Why this is the highest leverage.** LEARNING_SCIENCE's own conclusion: the
three biggest levers for CertForge learners are, in order, **(1) retrieval
practice, (2) spacing, (3) worked examples before practice**. This single
change acts on all three simultaneously, and it is the only change that
attacks §6.1 (discrimination) and §6.3 (generation) at the same time. It also
fixes the question-volume problem: 28 questions become 4, which is what makes
the 20-minute sitting real.

**The principle it serves:** testing effect (Adesope et al. 2017, g = 0.61 vs
restudy; g = 0.51 specifically against the restudy comparison, which is the
realistic one), spaced re-exposure (Cepeda et al. 2006/2008; IES Rec. 1),
discriminative contrast (Kornell & Bjork 2008; Birnbaum et al. 2012;
Brunmair & Richter 2019), and generation (Bertsch et al. 2007, d = 0.40).

**How to measure it.** Primary: **delayed transfer, not first-attempt score.**
Ship the change to a randomised half of lessons and measure, on a 7-day
delayed quiz built from *new* items on the same confusion pairs, the
percentage-point gain in the treatment arm versus control. Target: a
double-digit point gain at 7 days, where the current design should show ~0
(it cannot schedule re-exposure at all). Secondary, all measurable from
existing tables:
- *Delayed retention curve*: attempt-count-weighted accuracy per concept at
  2/7/21 days. Currently unimplementable; after the change it is a query.
- *Card survival*: the fraction of decision-cards that reach `level >= 2`
  within 30 days **without** the learner grading them "Again" more than once.
- *Discrimination accuracy*: accuracy on items whose distractors are the
  sibling concept (e.g. Entra join vs registration) versus items whose
  distractors are unrelated. If the gap does not widen, the lessons are still
  teaching vocabulary.
- Guardrail: **first-attempt score must not rise.** A rise means the items got
  easier, which is a fluency illusion (Koriat & Bjork 2005), not learning.

### 7.2 Three smaller changes

#### (a) Fix the denominators and the domain key space — "make the progress panel honest"

**Change.** (i) Scope `lessonStats`, `masteryMatrix`, `domainReadiness`,
`pacing` and `primaryCourse` to **the exam the learner chose** (the onboarding
already captured it) — not to the most recently enrolled course and not to the
whole catalogue. "0/16 lessons complete" replaces "0/1220". (ii) Recompute
`est_minutes` with the spec's own R8 formula (`content/350 + 1 per question`)
and re-derive the pacing verdict from it; the 12.8 h/day figure disappears on
its own. (iii) Make `exam_domains.sections` **exam-scoped keys** — prefix with
the exam id, or join domains to the exam through the course — so a question
from lesson 760 can only ever match SC-300's domains. (iv) Compute mastery
per attempt-pair (`MAX(score/total)` over attempts, not `MAX(score)/MAX(total)`).

**Principle.** T19 ("never show progress the learner has not made"), T20
(competence first — Bureau et al. 2022: competence is the strongest predictor of
self-determined motivation), and Mathur et al. (2019) on misdirected progress
bars and manufactured urgency. It also serves the goal-gradient effect
(Kivetz et al. 2006) properly: a goal gradient accelerates effort, but only
if the gradient is real.

**Measurement.** (i) *Instrument the correction*: measure the number of
Insights-page elements whose denominator changes after the fix, and the
absolute number of learners whose "do this next" target switches to their own
exam (target: 100% of learners whose onboarding recorded an exam). (ii)
*Competence proxy*: session-to-session return rate and the share of learners
who answer at least one question correctly in their second session, segmented
by whether their first session's panel showed a non-zero domain mastery.
(iii) *Pacing sanity*: the coefficient of variation of `requiredDaily` across
learners on the same exam should fall to near zero once the formula is applied
— currently it is driven entirely by `est_minutes` noise.

#### (b) Make the warm-up a real pretest — and wire it to the scheduler

**Change.** (i) Replace the two-button self-rating with a **two-option forced
choice before the reveal** ("which is closer to what you think *X* means?"),
so the attempt can be wrong and the pretest has stakes (Pan & Sana 2021). The
learner's guess is stored and compared on reveal; the comparison is shown.
(ii) Choose the two terms by **diagnostic value**, not document order — prefer
the terms the lesson's own confusion pairs depend on, and exclude terms the
learner plausibly already knows. (iii) **Never fail silently**: if
`findFlashcard` returns null, either create the card on demand or tell the
learner honestly that this term is not in the Recall deck — and, at minimum,
fix the 43% silent-no-op rate to zero. (iv) Move the warm-up **above** the
video, so the pretest precedes all exposure to the material.

**Principle.** T6 (pretest before prose; Pan & Sana 2021; Sana et al. 2021 —
pretests direct novices to deep structure), T2 (boundary/confusion pair),
IES Rec. 5a, and Metcalfe (2017) on errorful learning with corrective
feedback. It also repairs §2.2's perverse incentive: an honest "I didn't know
it" must be the *rewarded* answer, and it must produce a card.

**Measurement.** (i) *Pretest effect on delayed retention*: pretest-vs-no-pretest
A/B on a 48-hour delayed test of the same lesson (the exact criterial interval
Pan & Sana used). (ii) *Honesty rate*: the proportion of pretest attempts
graded by the system that the learner self-reports as "I knew it" — currently
this is 100% by construction; after the change it becomes a measurable
reliability statistic and should fall toward the system's own grade.
(iii) *Scheduler coverage*: the percentage of warm-up presentations that result
in a written SRS entry — must go from 57.3% to 100%, and this is directly
queryable from `flashcard_reviews`.

#### (c) Make the checklist a decision, and the Recall deck a drill — one change, two panels

**Change.** (i) Rewrite every checklist item so it is doable **with no console**,
using LEARNING_SCIENCE §8.2's own priority order: the vendor's documented
worked example ("open the vendor's *<named example>* and identify the three
lines that set <X>"), a narrated decision rehearsal ("using the vendor's
reference architecture for <scenario>, write down which of <A> or <B> you would
use and the one-line reason"), a configuration diff, or a written answer to an
exam-shaped question. Reject any item that names a product screen the learner
cannot reach. (ii) Fix the Recall deck's three defects: make the **vendor chips
filter the deck** (not just the chips), make the deck **interleave**
confusable terms rather than order by `exam_id, category, id`, and change the
copy from *"Come back tomorrow for the rest"* (false — 4,100 cards at 20/day is
207 days of a fixed order) to an honest one: *"N cards are due for you. Here are
the first 20."* (iii) Put a **minimum viable sitting** on the Today page: one
lesson plus three questions, five minutes, worth doing on a bad day — and make
it the thing the "do this next" panel offers when the learner has no time.

**Principle.** T15 (checklists are verifiable, specified, doable, and are
decisions rather than clicks) with the checklist field evidence (16% false
checks; checklist fatigue), T18 (interleave, and *say so* — "these are mixed
on purpose", because only 16% of learners correctly identify interleaving as
better and 72% prefer the worse blocked practice), and §2.2's
"minimum viable sitting = 5 minutes, one lesson and three questions".

**Measurement.** (i) *Checklist verifiability*: sample 100 items across five
vendors and score them 0/1 against "can a learner without a console complete
and verify this?" — target ≥90%. (ii) *Checklist utilisation*: the share of
lessons where ≥1 checklist item is ticked within 24 h of the lesson being
opened — currently 0 for lesson 760, whose learner read the lesson, attempted
the quiz, and ticked nothing (the `task_progress` table has 0 rows). (iii)
*Interleaving effect*: on the Recall deck, compare accuracy on cards drawn
from the same lesson consecutively versus cards drawn from the lesson's
confusion pair — interleaved should produce a larger accuracy drop during
practice and a *higher* delayed score (Morehead et al. 2016: learners
mis-predict this; the product must say so in the UI). (iv) *Filter correctness*:
zero tolerance — assert in the smoke test that `GET /flashcards?vendor=X`
returns only cards for vendor X, since today it returns Microsoft cards.

---

## 8. Appendix: method and reproduction

**Sources read.** `docs/CONTENT_TEACHING_SPEC.md` (241 lines),
`docs/LEARNING_SCIENCE.md` (1,465 lines). Code: `src/routes/learn.js`,
`src/routes/quiz.js`, `src/routes/flashcards.js`, `src/routes/dashboard.js`,
`src/routes/practice.js`, `src/routes/study.js`, `src/routes/auth.js`,
`src/routes/exam.js`, `src/mastery.js`, `src/streak.js`, `src/queries.js`,
`src/views.js`, `src/components.js`, `src/terms.js`, `src/util.js`,
`public/app.js`, `tools/check-teaching-content.mjs`.

**Live pages.** `/lessons/760`, `/lessons/761`, `/lessons/760/quiz`,
`/lessons/760/quiz?review=81`, `/flashcards`, `/flashcards?exam=SC-300`,
`/flashcards?vendor=AWS`, `/progress`, `/` (Today).

**Database.** 1,220 lessons · 17,713 questions · 4,589 checklist items ·
~4,100 flashcards · 385 `exam_domains` rows · 53 enrollments for the audit
account. All counts produced with read-only `node:sqlite` queries against
`data/lms.db`.

**Scripts written for this audit** (all under `data/`, all read-only against
the database; they were deleted after the run): `_audit_db.mjs`,
`_audit_tpl.mjs`, `_audit_completeness.mjs`, `_audit_cards2.mjs`,
`_audit_items.mjs`, `_audit_trunc.mjs`, `_audit_broken.mjs`,
`_audit_dangle2.mjs`, `_audit_lens.mjs`, `_audit_sc300.mjs`,
`_audit_sample.mjs`, `_audit_video2.mjs`, `_audit_misc.mjs`,
`_audit_domains.mjs`, `_audit_suite.mjs`, `_html2txt.mjs`.

**Seed-file findings.** `seed/courses/sc-300.json`: 443 questions, 1,772
`optionReasons` strings, 39.6% of which end mid-sentence or on a dangling
word; max string length 120, p50 118. Across all 73 course files: 16,275
questions, 65,098 reason strings, 4.1% with no terminal punctuation, 10.7%
ending on a dangling function word or truncated source name, 609 duplicate
prompt strings covering 1,218 questions.

**One caveat stated honestly.** The live site is running and the content
pipeline is active: the flashcard deck grew from 4,062 to 4,153 cards and
SC-300's deck shrank from 23 to 21 during this audit. Absolute card counts
should be read as "≈4,100". The structural findings (filter broken, order
blocked, masterless signals mismatched, 43% of warm-ups silently no-op) were
re-verified against the code as well as the rendered pages, and are not
sensitive to the count drifting.
