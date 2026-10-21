# CertForge — Learning Design & Psychology Audit

*Panel role: learning scientist and psychologist.*
*Audit date: 2026-10-21.*
*Product: self-hosted LMS, 121 published courses, 25,464 questions live / 26,162 in seed,
1,995 lessons in seed / 1,911 in the live database.*

*Sources read:* `docs/CONTENT_TEACHING_SPEC.md`, `docs/BUILD_LESSONS.md`,
`docs/READINESS_VERDICT.md`, `docs/PRICING_AND_ENTITLEMENTS.md`, `docs/LEARNING_SCIENCE.md`.
*Code read:* `src/routes/learn.js`, `src/routes/quiz.js`, `src/routes/practice.js`,
`src/routes/readiness.js`, `src/routes/flashcards.js`, `src/routes/study.js`,
`src/routes/dashboard.js`, `src/routes/auth.js`, `src/readiness.js`, `src/scoring.js`,
`src/streak.js`, `src/queries.js`, `src/views.js`, `src/terms.js`, `src/db.js`.
*Content read:* `seed/courses/isc2-cissp.json`, `seed/courses/ct-pentest-plus.json`
(full lesson and question dumps), plus programmatic census of all 121 course files.
*Data read:* `data/lms.db` (read-only).

---

## 0. The verdict, in three sentences

**CertForge has built the parts of a strong learning product — 25,464 questions with
genuinely contrastive per-option feedback, a blueprint-weighted draw, an expanding-interval
scheduler, a graded onboarding diagnostic — and it wires almost none of them into a loop a
learner actually walks.** What the product reliably teaches is the *vocabulary and structure*
of an exam; what it almost never teaches is *discrimination under a stated goal*, *honest
self-assessment*, or *retention across days*, because 76.8% of its spaced-repetition cards
are definition-recall, 38.3% of its lessons have no worked example at all, and the two
text fields in the entire product are read by nothing. **The readiness verdict is the best
idea in the company and the worst-executed one: it reports a point estimate with no
uncertainty, drawn from the learner's single best mock of 5–11 items per domain, shows the
gap to the pass mark to one decimal place when the standard error on that number is 15–20
percentage points, and dresses that noise in the language of a decision ("Ready to book").**

A fourth sentence, because it governs everything else: **the product has an evidence base
for teaching and an instrumentation set for retention, with nothing in between — and the
live database contains almost no learner behaviour at all** (12 accounts, 11 of them audit
accounts created today; `task_progress` 0 rows, `habit_logs` 0 rows, `flashcard_reviews`
1 row, `lesson_progress` 1 row). Nothing in this report is an empirical claim about
learners. It is an analysis of the artefact against the literature, plus a statement about
what to measure so that the next version *can* be.

---

## 1. The technique table

Legend — **DOES**: implemented and doing the work the evidence says it does.
**PARTLY**: present in form, undermined in practice, or present only on one surface.
**UNDOES**: implemented in a way that produces the opposite of the intended effect.
**ABSENT**: nothing in the product attempts it.

| Technique | Verdict | Where it lives | What the evidence says | What it actually costs the learner |
|---|---|---|---|---|
| **Retrieval practice / testing effect** | **DOES** (for recognition) | Lesson quiz (`src/routes/quiz.js`), one question at a time, server-graded, per-option feedback. Median 12 questions/lesson, p90 21. | Adesope et al. (2017): testing effect g = 0.61 vs. restudy. Adesope's realistic comparison (testing vs. *rereading*) is g = 0.51 — still the largest single lever in the list. | Every one of the 25,464 items is 4-option recognition. There is **no item anywhere in the product that requires the learner to produce an answer**. Recognition is the weak form of retrieval; the exam is not a recognition test. |
| **Immediate, explanatory feedback** | **DOES** — the best thing in the product | `reviewOptions()` (`src/views.js`), framed: correct first, then traps, learner's own pick tagged. | Cavanagh et al. (2020) response-oriented format; Kulik et al. on the value of "why the wrong answers are wrong". | Almost none. The live DB's reasons are genuinely good: the correct option asserts the fact, each distractor says *why that is a different thing*. Only 9.1% of reasons merely restate the option text. **This is the single asset the product should protect.** |
| **Spacing / distributed practice** | **PARTLY** | `SRS_MINUTES = [10m, 1d, 3d, 7d, 21d, 60d]` (`src/queries.js:566`), `reviewFlashcard()`. | Cepeda et al. (2006, 2008): 350+ experiments, spaced beats massed, and the *gap* matters more than the count. | The schedule is textbook-correct and it schedules the wrong content: **76.8% of the 10,788 cards are `What is <term>?` definition recall.** Spacing a definition deck produces a fluent reciter, not a discriminating examinee. Also: nothing else in the product is scheduled, so a lesson's concepts never come back. |
| **Interleaving** | **PARTLY** | `drawPracticeQuestions()` (`src/queries.js:870`) — blueprint-weighted, difficulty-tiered, unseen-first. The Recall deck is *blocked* by `ORDER BY exam_id, category, id` (`src/queries.js` `listFlashcards`). | Rohrer & Taylor (2007); Kornell & Bjork (2008): interleaving within a category improves delayed discrimination. Only ~16% of learners correctly identify interleaving as superior — **the product must say so in the UI or it will not be used.** | The lesson quiz is blocked, and that is *correct* (a lesson's own questions should be blocked). But the Recall deck — the one surface that should interleave confusable terms — is blocked by lesson, and the daily session is **the same 20 cards in the same order every day** (`src/routes/flashcards.js:57,66`). Day 2 is byte-identical to day 1. |
| **Elaboration / self-explanation** | **PARTLY** | "Interview prep" panel (`src/routes/learn.js:180–203`). | Bisra et al. (2018): self-explanation g = 0.55. Chi et al.: self-explanation is what turns a learner into a teacher of the material. | 5,938 interview items exist. The panel says *"Answer out loud before you open each one."* — but nothing records, times, compares, or scores the answer. It is a prompt with no loop attached. |
| **Dual coding (text + image/diagram)** | **UNDOES** | `screenshotPlan` on **94.4% of lessons (1,883)**, `video` on 83%. | Mayer (2021): dual coding helps when the two channels carry *complementary* information; redundancy hurts (d = 0.87 against). | `screenshotPlan` is **read by zero lines of the application**. There is no column for it in the `lessons` table (`src/db.js:87–103`) and no reference to it anywhere in `src/`. It is a blueprint for a feature that was never built, authored on 94.4% of lessons, costing a content step for nothing. The 1,657 lessons with a video carry mostly third-party product tours, not complementary diagrams. |
| **Worked examples** | **PARTLY** | `## In practice` — **61.7% of lessons (1,231/1,995)**. | Sweller & Cooper (1985); Renkl (2014): worked examples beat discovery for novices; the fading literature (Krenn et al. 2010) says complete them, then remove them. | 38.3% of lessons (764) have no worked example at all, and 38.3% have no `## Common mistakes`. The lesson template is seven slots; a third of the corpus fills four of them. |
| **Desirable difficulties** | **UNDOES** | The practice draw *prefers* easy → medium → hard tiers. The review page explains every option immediately. | Bjork & Bjork: difficulty at acquisition is desirable, difficulty at *test* is where learning lives. The errorless-learning literature (Metcalfe 2017) shows errors followed by corrective feedback beat errorless learning — but only if the *error* is made and diagnosed, not pre-empted. | The product removes difficulty from the two places it should live: the draw fronts the easy tier, and the feedback arrives instantly with the answer explained. Interference is never allowed to happen because it is never allowed to be *tested*. |
| **Self-assessment / calibration** | **ABSENT** | — | Soderstrom, Bjork & Bjork (2016): learners systematically mispredict their own learning; the *learning illusion* (rereading feels like learning). Hulleman; Dunlosky & Rawson: metacognitive prompts improve calibration. | `grep -rE "confidence|calibrat|predict" src/` returns **no matches**. There is no confidence field, no prediction, no calibration display anywhere in the codebase. The learner is never asked what they think they know, so they never learn that they are wrong about what they know. |
| **Generation / free recall** | **ABSENT** | — | Bertsch et al. (2007): generation effect d = 0.40. | Two textareas exist. The warm-up "Your guess, in one line" is **outside its form and discarded on load** (`src/routes/learn.js:157–162`). "My notes" is a private scratchpad. Neither is ever read by anything. |
| **Pretesting** | **PARTLY** | Onboarding diagnostic — 10 graded questions, real. Lesson warm-up — a disclosure with a self-rating. | Pan & Sana (2021): pretest > posttest across five experiments (n = 1,573). | The onboarding diagnostic is the one honest pretest in the product and it is good. The lesson warm-up is not a pretest: the "Your guess" is discarded and the self-rating is unverified in the direction that hurts — saying "I knew it" pushes the term **out** of the queue by two levels; saying "I did not know it" brings it back in ten minutes (`src/routes/learn.js:435–472`, `src/queries.js:568`). |
| **Implementation intentions (if-then plans)** | **ABSENT** | — | Gollwitzer (1999): d = 0.65 for a written if-then plan. | `grep` for an if-then construct across `src/` returns nothing. The onboarding captures a goal (exam date, daily minutes), not a plan. The nearest thing is the "In this lesson you will" contract — and **55.7% of its lines are truncated mid-word** with an ellipsis, because `shortenTask()` cuts at 93 characters (`src/routes/learn.js:32–40`). The product's one forward-looking, goal-setting surface is broken on more than half of all lessons, in the first ten seconds of the page. |
| **Mastery learning / weakest-domain deliberate practice** | **PARTLY** | `domainWeakness()`, `weakestDomains()`, `nextSession()` compute the weak domain and display it. | Deliberate practice (Ericsson) targets the weakest link; Schmidt & Bjork: mixed practice is harder and better. | The product **computes the weakest domain and then does nothing with it beyond printing its name.** The "Fix <domain>" action on the verdict page is a label. The failure path on a failed quiz leads to *the same quiz again* (`nextAction` → `kind: 'retake'`), which the research explicitly warns against: the retry must lead to *different* practice. |
| **Delayed retention across days** | **ABSENT** | — | Cepeda et al. (2008): the retention interval is the design variable. | There is no re-exposure of any *concept* at +2, +7, +21 days. Only *terms* are scheduled, in a separate deck the daily loop does not enter. A learner who finishes lesson 1.1 meets that idea again only if they happen to click Recall. |
| **Transfer to a novel context** | **ABSENT** | — | Barnett & Ceci (2002) transfer taxonomy; Detterman (1990): near transfer is easy, far transfer is not automatic. | Every question is a self-contained MCQ about the same fact. Nothing in the product asks the learner to apply a rule to a case they have not seen. |

### 1.1 The census behind the table

| Measure | Value |
|---|---|
| Seed lessons / questions | 1,995 / 26,162 |
| Live database lessons / questions | 1,911 / 25,464 |
| Lessons with `## In practice` (worked example) | 61.7% |
| Lessons with `## Common mistakes` | 61.8% |
| Lessons with `## Where to read more` | 61.2% |
| Lessons with `## Study notes` **inside the content** | 35.2% |
| Lessons with a `notes` field (rendered as a separate panel) | 68.9% |
| Lessons with `screenshotPlan` | **94.4% (1,883)** — read by **zero** lines of code |
| Lessons with `interview` Q&A | 94.4% (1,883) / 5,938 items |
| Interview items with a "what they are testing" rationale | 17.9% |
| Interview items that are behavioural/situational | **0.3% (18 of 5,938)** |
| Mean interview answer length | **248 characters (~40 words)** |
| Flashcards whose front is `What is <term>?` | **76.8% of 10,788** |
| Lessons with `est_minutes` matching the spec's own R8 formula | **41.9%** |
| Lessons modelled at more than the learner's 20-minute sitting | 62.5% |
| Lesson quizzes: median / p90 / max questions | 12 / 21 / 41 |
| `lesson_labs` rows (the "Lab playbook" panel) | 29, for 1,911 lessons (1.5%) |

---

## 2. The verdict is the product — and the verdict is broken

This is where I will be least gentle, because `docs/READINESS_VERDICT.md` is the most
confident document in the repo and it is describing an instrument that cannot support the
claim being made of it.

### 2.1 It is a point estimate with no uncertainty, reported with false precision

The mock is `MOCK_SIZE = 40` items for the 89 exams where `item_count` is null, and the
vendor's own item count where it is not (`src/routes/readiness.js:257`). For SC-300 the
40 items are split across four domains at the vendor's weights:

| Domain | Weight | Items in the mock | Bank available | One question = ? |
|---|---|---|---|---|
| Manage Azure identities and governance | 20–25% | 9 | 51 | 11% of the domain score |
| Implement and manage storage | 15–20% | 7 | 50 | 14% |
| Deploy and manage Azure compute | 20–25% | 9 | 50 | 11% |
| Implement and manage virtual networking | 15–20% | 7 | 37 | 14% |
| Monitor and maintain Azure resources | 10–15% | 5 | 37 | **20%** |

At a true ability of 70%, the binomial standard error on a domain score is:

| n items | SE | 95% CI around a 70% true score |
|---|---|---|
| 5 | 20.5 pp | 30% – 110% |
| 7 | 17.3 pp | 36% – 104% |
| 9 | 15.3 pp | 40% – 100% |
| 11 | 13.8 pp | 43% – 97% |
| 40 (whole mock) | 7.2 pp | 56% – 84% |

**And yet the verdict page renders the gap to the pass mark to one decimal place:**
`<td class="mono">${gap > 0 ? '+' : ''}${gap}</td>`, where `gap = (d.pct - mark.pct) * 10 / 10`
(`src/routes/readiness.js:401`). The page tells a learner their "Domain 5" is **-3.0
points** short when the measurement noise on that domain is ±20 points. A learner reading
that table believes the difference between "-3.0" and "+1.0" is real. It is not. It is one
question.

**Even the whole-mock verdict is underpowered.** A learner at exactly the pass mark has a
95% interval of roughly 56%–84% on a 40-item mock. "Ready to book" at 72% against a 70%
mark is a statement about a coin flip with a noisy estimator, presented as a decision.

### 2.2 The estimator is the wrong one: it is always the learner's best mock

`bestMock()` (`src/readiness.js:203`) and `bestMockFor()` (`src/routes/readiness.js:666`)
both order by `CAST(score AS REAL)/NULLIF(total,0) DESC` and take `LIMIT 1`. The readiness
page therefore always shows the learner's **luckiest** mock, never their latest and never
an average.

This is the winner's curse, and for a product whose entire proposition is "are you ready?"
it is the single most consequential design error in the file. A learner whose true ability
is 65% will, by sampling noise alone, sometimes post a 72% mock. The product will show
them that 72% mock — not because it is informative but because it is the maximum of a noisy
series. The learner concludes they are ready. **They are not, and the product has told them
they are.** Every other product on the market reports the *latest* score or a moving
average for exactly this reason.

### 2.3 The product issues two readiness claims, and the dishonest one is unlimited

`/mock/:exam` is gated: one free mock per exam per 30 days, then the Sprint Pack
(`src/routes/readiness.js:66–78, 284–300`). It scores against the vendor's published mark
and produces the "Ready to book / Close / Not yet" verdict.

But `/practice/:exam?mock=1` (`src/routes/practice.js:142`) is **not** gated. It is a timed
set of 10, 20 or 40 items drawn by the *same* blueprint-weighted engine, with a clock
(1.5 min/item), and its review page prints:

> **`<exam>` — Ready-ish**  ·  72% correct  ·  70% is the practice pass mark

(`src/routes/practice.js:267–273`). `savePracticeAttempt()` defaults to `kind = 'practice'`,
so these rows never count against the mock quota.

So the site tells a learner **"Ready-ish"** — at 70%, against a house default that ignores
what the vendor publishes — an unlimited number of times, and reserves the honest verdict
behind a paywall. The free surface is the misleading one. This inverts the product's own
stated principle ("A verdict is only issued from a mock, never from a practice set",
`docs/READINESS_VERDICT.md` §"What it may claim") and it does so in the one place a
learner is most inclined to trust a number.

### 2.4 The copy is wrong in the headline

`readinessVerdict()` (`src/readiness.js:187`) emits:

> "You scored 60% against a pass mark of 70% — 10 points short, **which is about one
> question in forty**."

On a 40-item mock, 10 points is **four** questions. The sentence is only true for a gap of
about 2.5 points. It is in the single most-read sentence on the product's paid surface.

### 2.5 The verdict confuses a *measurement* with a *judgement*

`docs/READINESS_VERDICT.md` says the verdict "may not claim that the learner will pass."
The headline it actually ships is **"Ready to book."** That is not a claim about the
score; it is a claim about the outcome, phrased as advice about a purchase. A learner
reads "Ready to book" and hears "I will pass." The doc's own disclaimer appears on the
*certificate* — which the learner cannot yet see, because it is behind the paywall. The
honesty is in the wrong place.

### 2.6 What the evidence says the verdict should be

Self-assessment accuracy is the relevant literature, and it cuts two ways:

- Learners **cannot** reliably judge their own mastery. Soderstrom, Bjork & Bjork (2016)
  meta-analysis: self-assessment accuracy is generally poor and does not improve with
  generic reflection; the *learning illusion* (Kornell & Bjork 2005) makes rereading feel
  like learning; Koriat, Bloch & Ellenblum (2005) show self-predictions of memory are
  systematically optimistic.
- But **calibration is trainable**, and it is trainable *in the same episode* in which the
  learner is told their score. Making a prediction, then checking it against the outcome,
  improves the learner's judgement and redirects their study (Hulleman; Dunlosky &
  Rawson; Vul, Wixted & Bjork 2008).

So the verdict does not need to be abandoned — it needs to stop being a *readout* and
become a *calibration instrument*. Three concrete moves:

1. **Predict, then check.** Before the mock, the learner states an expected total score
   and, per domain, which domains they think are weakest and by roughly how much. The
   verdict page then shows two numbers instead of one: the score, and the **calibration
   gap** (predicted − actual) per domain. The learner who is overconfident in Domain 5
   discovers it *there*, in the same table, with the same stakes.
2. **Report a band, not a point.** "Domain 5: 5/7. At your true ability this is somewhere
   between 30% and 100%." A confidence interval is the honest form of the same datum, and
   it teaches the learner something true about exams.
3. **Report a trend, not a maximum.** The readiness card should show the *last three*
   mocks and their slope, with the verdict computed on a smoothed estimate, not on the
   maximum. If the learner has two mocks at 68% and 71%, the current product shows 71%
   and calls it "Close"; a trend model shows "68 → 71, rising, still 1 point short, and
   your last three mocks have a ±11-point band."

**The most common way a readiness score misleads someone is this:** the learner takes a
mock, gets 72% against a 70% mark, hears "Ready to book", stops studying, books the
exam — and the real exam's items are not this site's items, the site showed them their
*best* of several noisy attempts, the domain breakdown was one question wide in three
domains, and a 4-question shortfall in a 40-item mock was reported as "one question
short." Everything in the chain is honest and the conclusion is wrong. **A single number
from a single test, presented without uncertainty, will be over-read by essentially every
learner who takes it, and CertForge's product model depends on that number being
over-read** — which is precisely why it should be a calibration exercise and not a
certificate.

---

## 3. The founder's three use cases

### 3.1 "Preparing for an exam soon" — **served, but as measurement rather than as learning**

This is the real product and the corpus serves it well: the vendor's blueprint, the
vendor's pass mark, the vendor's item types ("select TWO" items are swapped into mocks
and marked with no partial credit, which is the vendors' rule), the vendor's clock, and
1,657 lessons of prose with a genuine per-option feedback layer that is better than most
commercial products charge for.

What it does not serve is **the half of the job after the score**. The learner is told
"Fix Domain 2" and is given *a domain name*. The next hour of their evening is not
planned. The retry path from a failed quiz is the same quiz. Nothing in the product says
"here are four items from your weakest domain, mixed with two you know, in a new order."
**The verdict diagnoses; it does not prescribe.** The evidence is unambiguous that the
post-feedback behaviour is where most of the learning gain lives, and the product hands
the learner a number and a noun.

### 3.2 "Preparing for an interview" — **a marketing veneer, as built**

The brief says the product has interview question-and-answer pairs embedded in the lessons.
It does: 5,938 of them across 1,883 lessons. What they are, measured:

| Test of "is this interview preparation?" | Result |
|---|---|
| Items that are behavioural or situational ("tell me about a time…", "how do you handle…", "walk me through…") | **18 of 5,938 = 0.3%** |
| Mean answer length | **248 characters ≈ 40 words** (a real behavioural answer is 1–3 minutes of speech: 150–400 words) |
| Items with a "what they are testing" rationale | 17.9% |
| Items that are scored, timed, recorded or compared to anything | **0** |
| Items that are even visible without expanding a collapsed `<details>` | 0 |
| Items that appear in the learner's daily loop, plan, or "do this next" | 0 |

**These are exam questions with the interrogative voice swapped.** Read the CISSP lesson
1.1 interview set aloud: *"What is the difference between due care and due diligence?"*
*"Which of the five pillars does a digital signature protect, and which does it depend
on?"* *"Why does governance sit above risk management rather than beside it?"* Those are
the CISSP questions the product already teaches in the lesson quiz, written as talking
questions. A learner who has done the lesson could answer them. An interviewer asking
"Tell me about a time you disagreed with a risk owner about a control change" would learn
nothing about whether the candidate can *do* the job — which is what an interview tests.

The literature is also clear about what interview training actually needs, and the product
provides none of it:

- **Behavioural consistency** (McClelland et al., 1970): what predicts performance is the
  consistency between a person's stated traits and their recalled behaviour, not the
  content of the answers. A Q&A bank cannot train consistency.
- **Schuitema, Smit, van der Heijden & van der Werff (2019)**, meta-analysis of interview
  training: the effect is real but **small to moderate (g ≈ 0.29–0.40)**, and it is
  concentrated in *structured behavioural interviews* and in *practice with feedback*.
  Merely reading good answers produces almost nothing.
- The Bank et al. (2016) and Delamare-Le Dien et al. (2012) lines of work: what moves
  interviews is **deliberate practice with recorded, specific, criterion-referenced
  feedback** — the opposite of a collapsed disclosure with a 40-word paragraph in it.

So: **as built, the interview feature is a veneer and it is worse than nothing**, because
it makes a promise ("questions an interviewer asks on this topic") that the content does
not keep, on 94.4% of lessons, to a learner who may be paying for the study product and
reading the interview panel as a sign that this credential helps them get a job.

**What it would take to make it real**, and the honest answer is that it is a *separate
product*, not a feature:

1. **Behavioural stem + STAR scaffold.** "Tell me about a time you had to refuse a
   client's request during an engagement." The answer is not a paragraph; it is a
   *structure the learner is given and then fills in*: Situation / Task / Action / Result,
   with the result quantified and the action first-person. The product supplies the
   scaffold and the exemplar, and the learner writes their own.
2. **Recording, transcription and self-comparison.** The learner speaks for 90 seconds;
   the product transcribes it and asks them to mark their own answer against a
   criterion list (did it have a specific situation? a quantified result? did they say
   "we" instead of "I"?). This is the Schuitema "practice with feedback" cell, and it is
   the only version of this feature with an effect size.
3. **A separate, honest exam-adjacent item type** in the practice system: behavioural
   prompts scored by a rubric, in a distinct "Interview" surface, not in the lesson
   disclosure.
4. **A rubric the reader can see.** "They are testing whether you can distinguish a
   design-time rating from a confirmed-vulnerability score" — that rationale exists on
   17.9% of items and is the best part of the feature. It should be on 100%.

**Would it cannibalise the study product?** Largely no, and the reasoning is structural:
the interview candidate is not the exam candidate. Exam candidates pay for a *verdict*
and *mocks*; interview candidates pay for *rehearsal and feedback*. Different user, same
corpus, different product. The genuine cannibalisation risk is not revenue — it is
**credibility**: an interview panel that does not train interviews makes the *exam*
material look like marketing too. The lesson from the seam is that the exam product's
credibility rests entirely on the accuracy of its claims, and the interview panel is a
claim the product does not currently honour.

### 3.3 "Sharing with friends" — served by referrals, but the loop is broken where it matters**

Referral codes with 10%/5% discounts, and a shareable certificate. Two problems:

- **The certificate is paid.** The artifact that a learner would send to a friend — the
  one thing in the product that is inherently social — is the paid object, and it says on
  its face that it is not a credential. So the share loop requires both parties to have
  paid, or produces nothing shareable.
- **The referral discount is a price discount, not a learning artifact.** A friend's
  journey starts with the *free* tier: lessons, the whole bank, practice, Recall, the
  exam simulator. That part is genuinely excellent and the "free for life" claim is
  honest about it. The problem is what happens at the end of it (§5).

---

## 4. The psychology of "free for life"

### 4.1 The paywall is drawn in the right place — and the offer is in the wrong one

`docs/PRICING_AND_ENTITLEMENTS.md`: free = lessons, the whole question bank, practice,
Recall, the exam simulator, **one timed mock per exam per month**, and the verdict.
Paid ($29/exam, $79/yr) = unlimited mocks and **the printable readiness certificate**.

Two observations.

**First, the line is defensible.** A book cannot give a per-domain readiness verdict against
the vendor's own pass mark. Charging for measurement is the one thing a book genuinely
cannot do, and the "one free mock so you can see the verdict before you buy" is a
textbook-correct foot-in-the-door.

**Second, the thing being sold at the moment of truth is the wrong object.** The sequence
is: learner invests 90–120 minutes in a timed mock → sees "Ready to book" → is told the
certificate is $29. But the certificate says, in as many words, *"It is not issued by the
certification vendor and it is not a credential."*

**The learner is being asked for money at the exact moment their motivation peaks, for an
object that does not satisfy the want that is driving them.** The want is *proof that I am
ready*. A printable PDF that disclaims itself is not that proof; it is a receipt. The
willingness to pay is high and the willingness to pay *for this thing* is close to zero.
This is a textbook failure of the "monetise at the peak of intent" heuristic: peak intent
is only monetisable if the object maps to the intent.

**And the second mock — the one that is actually worth paying for — is also behind the
wall.** The second mock does not add information so much as it *reduces variance*: it is
the cheapest available way for the learner to learn whether the first result was signal or
noise. That is the thing the verdict page's own uncertainty demands. The product charges
$29 for it and gives away a certificate instead.

### 4.2 What free does well, and what it wastes

Free pricing on the study material is right. It maximises reach (the corpus is worthless
to a single learner; it is valuable to many), it removes the "should I pay before I know
if this helps" friction, and — for a study product with a network effect around referrals
— it is the correct shape. **The free tier is not crippled and should not be.**

What the free tier *wastes* is the **endowment effect**. A learner who has spent nine
days on a streak, ticked 40 checklist items, and built a Recall history has accrued a
psychological stake in this site, and the product never converts that stake into a reason
to buy. It just switches on a wall. The asset it is sitting on is the **Zeigarnik
effect** — the unfinished, unresolved, salient task — and CertForge has several perfect
ones it never uses: *"Domain 2 is 4 points short and you have 11 days"*, *"31 cards are
due for CISSP"*, *"your last three mocks are 68, 71, 64"*. Those are the things to sell
at the moment of truth. A certificate is not one of them.

### 4.3 The streaks and habits

`src/streak.js` is **genuinely good engineering and a genuinely good psychology
decision**: a freeze earned after a week of showing up, spent once, with the streak
calculation reading the freezes so the number on the page is always recoverable. That is
the correct response to the failure mode the literature actually documents — a rigid
streak that punishes one missed day teaches people to quit — and it is why Khan Academy
retired theirs. The comment at the top of the file is right.

**The mechanism it rests on is fabricated.** `logActivity()` minutes are synthesised from
clicks:

| Action | Minutes logged | Source |
|---|---|---|
| Tick a habit checkbox | 2 | `src/routes/study.js:371` |
| Tick a checklist item | 3 | `src/routes/learn.js:412` |
| Mark a lesson complete | 10 | `src/routes/learn.js:427` |
| Self-rate a warm-up term | 1 | `src/routes/learn.js:449` |
| Submit a lesson quiz | ~0.75 per question | `src/routes/quiz.js:138` |
| Submit a mock | 1.5 per question | `src/routes/readiness.js:359` |

So "Logged today: 16m" is a count of button presses with a multiplier. A learner can
manufacture a 30-day streak in 30 seconds by clicking 30 habit cells, and the Today page
invites exactly that: *"Click a cell to check in. Habits feed your streak."* The only
genuine time source is the focus timer, which is hardcoded to 50:00 and optional.

**And the habits themselves are wrong for 120 of the 121 exams.** The `habits` table
contains exactly five rows, and they are Microsoft-specific, shown to every learner on
every exam:

| id | name |
|---|---|
| h1 | Active Recall & Architecture Whiteboard (30m) — *"Sketch Entra, Defender, and Azure network/identity flows from memory"* |
| h2 | Hands-On Portal / PowerShell / CLI Lab (60m) |
| h3 | **KQL & Log Hunting Drill (30m)** — *"Write 3 KQL queries across SigninLogs, AuditLogs, or DeviceEvents"* |
| h4 | **Complete All 4 End-of-Section Quizzes (≥80%)** — *"Pass all 20 daily scenario quiz questions (5 per section)"* |
| h5 | Mistake Journal & Microsoft Learn Review (30m) |

A candidate studying for the CISSP, for PenTest+, for PMP, for AWS, for every exam that
is not a Microsoft one, is told that today's habit is to write KQL queries. There is no
seed script for these rows and no code that creates or edits habits — only
`POST /habits/:id/toggle`. They are five orphaned Microsoft rows in a table every learner
sees every day.

**What the literature says about streaks.** The streak literature (Sehlhorst & Adam; the
2023 *Streaks* work; the gamification meta-analyses) finds that streak effects are
**real, small, and highly individual** — some learners are strongly motivated by them,
others are demotivated, and the mean effect on *learning* is close to nil, while the mean
effect on *continued use* is positive. Sailer & Homner's meta-analysis puts gamification's
correlation with learning outcomes at **r = .31** and repeatedly finds badges and points
among the elements most associated with negative effects. The defensible reading, which
`src/streak.js` already gets right and which the rest of the product then undermines, is:
**a streak is a retention mechanic with a plausible mechanism, not a learning feature.**
The freeze is the kindness. The habit grid is the harm, because it asks the learner to
perform a habit that has nothing to do with their exam.

### 4.4 Retention: what would bring them back tomorrow, and what is currently stopping them

**What would work** (and the product almost has it): a small, specific, *due* thing.
The Recall deck is the only candidate, and the Today page does surface a "Cards due"
stat. But:

- **"Cards due" is a global count.** `flashcardDueCount(user.id)` has no exam filter. A
  learner who signs up for the CISSP sees "3,412 cards due", and the deck opens on the
  alphabetically-first vendor's cards unless they filter. The vendor chips *do* filter
  now (the earlier filter bug is fixed), but the default landing does not filter, and the
  count does not.
- **Day 2 is identical to day 1.** The session is `[...due, ...rest].slice(0, 20)` over a
  fixed `ORDER BY exam_id, category, id` (`src/routes/flashcards.js:57,66`). With nothing
  reviewed, all 10,788 cards are due and the order never varies. The copy says *"Come back
  tomorrow for the rest"* — and tomorrow's twenty cards are the same twenty cards.
  **A second-day experience identical to the first day teaches the learner that coming
  back changes nothing.** This is the single most direct cause of day-2 churn in the
  product, and it is a one-line fix (shuffle within the due set, seeded by date).
- **There is no minimum viable sitting.** The learner defined in the teaching spec has 20
  minutes. The product offers a 40-question quiz. On a bad day there is nothing small to
  do.
- **The plan is computed from a mis-estimated workload.** `est_minutes` matches the spec's
  own R8 formula for only **41.9%** of lessons; 62.5% of lessons are modelled at longer
  than the whole 20-minute sitting. `onboardingStudyPlan()` sums those numbers and divides.
- **The habits are Microsoft.** (§4.3)

**What is currently working against the return**:
- The 55.7%-truncated "In this lesson you will" contract — the one forward-looking
  commitment on the page, broken on more than half of lessons, in the first ten seconds.
- The "at risk" freeze panel, which introduces the possibility of loss before the learner
  has built anything.
- The fabricated "Logged today" figure and a pacing verdict computed from a workload the
  product mis-measured.
- The paywall arriving at the verdict, where the learner has just been told they are
  ready and is then asked to pay for a disclaimer.

**And the instrumentation gap underneath all of it:** the product measures *activity*,
*streaks*, *questions answered*, *lessons complete*. It measures **nothing about
learning** — no delayed test, no calibration, no discrimination accuracy, no retention
curve. The product cannot currently tell you whether it teaches, because it has never
asked the question in a form the database can answer.

---

## 5. The honest criticism: where this teaches the *appearance* of knowledge

### 5.1 The seven-section lesson is a shape, and the shape is doing the work

The teaching spec (§1) prescribes seven sections and a study-notes block. The census:

- **61.7%** of lessons have all the taught sections.
- **38.3%** do not have a worked example.
- **38.3%** do not have a misconception analysis.
- A competing template — *"In one line" / "Everything you need to know, in order" /
  "Exam relevance"* — accounts for 30.5% / 29.4% / 15.2% of lessons. On those lessons,
  "Everything you need to know, in order" is a **numbered feature list**, and the study
  notes panel is longer than the lesson.
- **54.8%** of lessons exceed the spec's own 5,000-character cap ("a lesson over 5,000
  characters is two lessons, and the split will improve learning"). The automated gate
  allows 12,000, so 1,093 lessons pass the gate while violating the spec's stated
  learning rationale.

A seven-slot template produces the *appearance* of a pedagogy to a reader and to an
automated checker. It does not produce one. What actually teaches is a small number of
things — a worked example with a decision in it, a misconception with a mechanism, a
question that can be wrong, and feedback that explains the distractors — and the template
guarantees the *presence* of a slot, not the *substance* of it.

### 5.2 The three clearest cargo-cult artefacts

**(a) `screenshotPlan` — 1,883 instances, read by nothing.** Present on 94.4% of lessons.
There is no column for it in the `lessons` table (`src/db.js:87–103`), no reference in
`src/`, and no page renders it. It is a spec for screenshots that were never built,
authored on nearly every lesson in the corpus, with a per-item caption and a source URL
("the domain hierarchy in the outline", "the code of ethics"). It is the most expensive
piece of cargo cult in the repository, and it is also the easiest thing to fix: delete it,
or build the panel.

**(b) `## Where to read more` — 61.2% of lessons.** A link with a one-line note. It is
the only section in the template with **no retrieval demand, no feedback, no production,
and no decision**. Its slot in the template makes a bibliography look like pedagogy. The
content is fine; the section is not.

**(c) `## Study notes` as a separate panel — 68.9% of lessons.** It is a summary of the
prose that is 200 pixels above it, on the same screen. That is the definition of the
summarisation strategy that Dunlosky et al. (2013) rate **low utility**, and it runs
straight into Mayer's redundancy principle (d = 0.87 against presenting the same
information twice). It is also, on the 38%-thin lessons, *the only teaching there is* —
which inverts the page: the notes are the lesson and the lesson is the notes.

### 5.3 Where the product teaches the appearance of knowledge

1. **The "Try it first" warm-up.** It says *"You will not get this right by guessing —
   that is the point."* Nothing is guessed; the textarea is outside the form and is
   discarded on page load; the answer is always revealed; and the self-rating is
   unverified in the direction that hurts (saying "I knew it" pushes the term out of the
   queue two levels; saying "I did not know it" brings it back in ten minutes). The
   learner is *shown* a pretest and given a self-report.
2. **The interview panel.** 5,938 items, 0.3% behavioural, 248-character answers, 17.9%
   with a rationale, always collapsed, never scored. (See §3.2.)
3. **The habits grid.** Five Microsoft rows shown to a CISSP candidate as their daily
   study plan. The *appearance* of a personalised habit system, delivering the wrong plan.
4. **The "In this lesson you will" contract.** The only implementation-intention
   scaffold on the page, truncated mid-word on 55.7% of lines.
5. **The streak and "Logged today."** A fabricated measurement presented as a
   measurement, on the same page as the learner's first impression of their own
   progress.
6. **The readiness verdict.** A point estimate with no uncertainty, presented in the
   language of a decision, on a domain table with one-decimal-place precision on
   quantities whose noise is 15–20 points. (See §2.)

### 5.4 Corrections to the 2026-10-20 audit (so the panel is not working from stale claims)

- **The `d1s1` domain-key collision is FIXED.** Section keys are now exam-scoped
  (`ACRP-CCRP-d1s1`, `SC-300-d1s1`): 1,874 distinct keys, max 1 row each, zero shared
  between exams. The prior audit's §4.3 "every readiness number is an average over the
  whole catalogue" no longer holds.
- **The option-reason truncation is FIXED in the live database.** Median reason length
  108 characters; 30 of 104,654 strings (0.03%) lack terminal punctuation; multi-select
  items carry genuinely contrastive reasons. **But the seed corpus still carries the old
  `Correct:`/`Wrong:`-prefixed format, in which 467 questions — 1.94% of the 24,082
  single-select items — carry the `Correct:` prefix on the wrong option** (a further 270
  carry no marker at all and 25 carry more than one). `reviewOptions()` renders reasons
  *positionally*, so on those 467 the page would show the keyed-correct option with a note
  beginning "Wrong:" and a distractor with a note beginning "Correct:" — the learner is
  shown the right answer and told it is wrong. The live database has migrated to a
  **label-free** reason format (98.3% of single-select items carry no prefix at all) with
  only 4 such mismatches in 23,553 items (0.02%). **Any re-publish from the seed corpus
  would introduce roughly a hundred times as many contradictory items as the live site
  currently serves.** The label-free format is also the better *design*, not just the
  cleaner one: a label can desynchronise from the key, whereas the reason text cannot.
  It should be made canonical in the content spec.
- **The `/flashcards?vendor=X` filter is FIXED** (`viewCards` filters by vendor). The
  fixed-order, same-twenty-cards problem is **not** fixed, and is now worse: 10,788 cards
  instead of ~4,100.
- The corpus has grown (1,220 → 1,995 lessons in seed; 25,464 questions live).

---

## 6. Three changes

### Change 1 — Put the learner *inside* the verdict: predict, then check

**The change.** Before the mock opens, one screen: *"Before you start — what score do you
expect?"* (a 0–100 slider) and, per domain, *"which domain will be your weakest, and by
roughly how much?"* The verdict page then reports, per domain, three numbers instead of
one: **score**, **gap to the pass mark**, and **calibration gap** (predicted − actual).
The overall verdict headline changes from a categorical label to a calibrated statement:
*"72% — at your pass mark, but on your last three mocks you have been 9 points optimistic.
Your weakest domain is the one you were most confident about."*

**Why this is the right first move.** The verdict is the product. Right now the verdict
is a *readout* of the learner, and a readout has exactly two failure modes: it is
misread, and it is not acted on. Self-assessment accuracy is the literature's standing
problem (Soderstrom, Bjork & Bjork 2016; the learning illusion; Koriat et al. 2005) —
and the solution the literature actually supports is not "tell them the score harder," it
is "**make the prediction explicit and check it**" (Hulleman; Dunlosky & Rawson; Vul,
Wixted & Bjork 2008). A learner who has been wrong once, visibly, about their own
knowledge, changes their study plan; a learner who has been *told* a number does not.

It also fixes the winner's curse and the missing band (§2.1, §2.2) as a side effect: if
the site is asking for a prediction anyway, the natural place to say "your last three
mocks were 68, 71, 64 — a band of about ±11 points" is right there, and a learner who
sees a band stops over-reading a point.

**Where it goes.**
- `src/routes/readiness.js`, `GET /mock/:exam` — a pre-flight panel before
  `singleQuizForm()`, stored on the practice session row.
- `src/routes/readiness.js`, `GET /mock/review/:id` — the calibration column and the
  revised headline.
- `src/readiness.js` — `readinessVerdict()` takes `predicted` and returns a
  `calibration` block; `bestMock()` is replaced by a **last-three + slope** read model.
- The Today page's "Do this next" becomes *calibration-aware*: a learner who was
  overconfident in a domain is sent to that domain, regardless of which domain scored
  lowest. **This is the single biggest behavioural change and it is the one that makes the
  weak-domain data actionable.**

**How we would know it worked.**
- **Primary — calibration slope.** Regress actual on predicted across all mocks. Today
  the slope is ~0 with a large positive intercept (learners predict high, the site
  reports low). Target: slope within 0.6–1.4 of 1.0 and mean (predicted − actual)
  within ±5 points. This is directly computable from `practice_attempts.answers` plus one
  new column.
- **Secondary — plan-follow-through.** The proportion of learners whose first click
  after a verdict page is inside the domain they were most overconfident in. Baseline
  today: essentially zero (the page links to "another mock" or to the course page).
- **Secondary — verdict elasticity.** Does the number of learners who book an exam
  within 30 days of a "Close" verdict change? A *fall* in booking among the
  overconfident would be a **success**, not a failure: it means the product is
  preventing a wasted £165 exam fee. This must be instrumented as a success metric.
- **Guardrail — mock score must not rise.** If the average mock score rises after this
  change, the prediction prompt is functioning as a study aid rather than a calibration
  instrument, and the calibration metrics will not move. That is a fluency illusion
  (Koriat & Bjork 2005) masquerading as an effect.
- **Guardrail — the prediction must not touch the activity counters.** A prediction is
  not study time. `logActivity` must not fire on it.

---

### Change 2 — Make the Recall deck a *decision* deck, scoped to the exam, and put it in the daily loop

**The change.** Three linked moves:
1. **Change what a card is.** The card front becomes a *situation*, not a definition:
   *"A charity moves payment processing to a provider and the board asks whether it is
   safe. Which document is binding on them?"* — and the back is the answer **plus the
   discriminating rule** ("policy is approved at the top and mandatory; a standard is
   the mandatory detail; a guideline is advice"). 76.8% of the current deck is
   `What is <term>?`, which is the lowest-transfer form of retrieval the product owns.
2. **Write the cards from the quiz, automatically.** Every item the learner misses on a
   lesson quiz becomes a decision card at the moment of the miss, using the item's own
   distractor as the wrong side of the card. The learner does not have to remember to
   review; the miss writes the schedule.
3. **Fix the deck and the daily loop.** Scope it to the learner's exam (the onboarding
   already captured the exam; `flashcardDueCount` currently does not filter by it),
   **shuffle within the due set with a date-seeded order** so day 2 is not day 1,
   **interleave across lessons** rather than ordering by `exam_id, category, id`, and
  change the Today page's "Cards due" from a global integer to **"N decision cards due
   for CISSP · about 8 minutes"**.

**Why.** Spacing is the product's second-largest untapped lever and its schedule is
already correct (`SRS_MINUTES = [10m, 1d, 3d, 7d, 21d, 60d]`). But **Cepeda et al.'s
spacing effect is about spacing the right retrieval**, and a spaced *definition* deck
produces a learner who can define the terms and still fail the exam question that asks
them to choose between two of them — the central skill of a certification exam. Meanwhile
the interleaving literature is unambiguous that confusable material must be mixed
(Rohrer & Taylor 2007; Kornell & Bjork 2008) **and that learners will not do it
voluntarily** — only ~16% correctly identify interleaving as superior, and they will
prefer the blocked version. The product therefore has to *make* the deck interleaved and
*say so*.

**How we would know it worked.**
- **Primary — delayed discrimination accuracy.** On a 7-day and 21-day quiz built from
  **new** items on the same confusion pairs, decision deck vs. definition deck at
  identical spacing. Hypothesis: parity or a deficit on immediate accuracy, a clear win
  on delayed discrimination. This is the measurement that distinguishes "learned the
  words" from "learned to choose."
- **Secondary — session entropy.** Number of distinct 20-card sessions per week per
  learner. Target: day-2 session overlap with day-1 ≈ 0. Today it is 20/20.
- **Secondary — card survival.** Fraction of decision cards reaching `level >= 2`
  within 30 days without more than one "Again". A decision deck should have *lower*
  survival than a definition deck at the same interval; if it does not, the cards are
  not harder and are not testing discrimination.
- **Secondary — the due count must become exam-scoped.** Assert: `flashcardDueCount` for
  an enrolled CISSP learner equals the count for CISSP cards only. Today it is global
  (10,788).
- **Guardrail — immediate accuracy on the deck should not rise.** A rise means the
  decision cards are easier, which defeats the purpose.

---

### Change 3 — Make the verdict *prescribe*: a mixed drill on the weakest domain, on a schedule

**The change.** The "What to do next" panel stops naming a domain and starts *being* the
practice:
- **"Fix <weakest domain>" becomes a drill**, not a link. It launches a 10-item **mixed
  set**: 6 items from the weakest domain (over-sampled ~2× against the blueprint), 4 from
  domains the learner is strong in, interleaved, with the vendor's item types, and
  **feedback deferred to the end of the set** (so the learner must retrieve rather than
  read-then-guess).
- **The free practice draw becomes adaptive**: over-sample the weakest domain while
  keeping the *mock* strictly blueprint-shaped. The mock must stay a rehearsal of the
  real thing; the drill does not.
- **A spaced re-test schedule**: the same decision families are re-surfaced at **+2, +7,
  +21 days**, with *new* items, in the mixed drill. This is the piece the product
  currently has no mechanism for at all — a learner who finishes lesson 1.1 never meets
  that idea again.
- **Fix the "Close" copy** ("one question in forty" → the actual count) and **fix the
  second verdict claim** (the `/practice?mock=1` "Ready-ish" surface) so that the site
  makes exactly one readiness claim, against the vendor's mark.

**Why.** Three literatures, one mechanism:
- **Deliberate practice** (Ericsson) says the effort goes to the weakest link. The
  product *already computes* the weakest domain and prints it, and then does nothing.
- **Mixed practice / interleaving** (Rohrer & Taylor 2007; Kornell & Bjork 2008;
  Schmidt & Bjork's desirable-difficulty work) says the practice set must mix the
  material so the learner learns *when to use which*, not just *what each is*. The
  product's own quiz review already sorts mistakes first — the correct instinct — and
  then sends the learner back to the same quiz.
- **Spacing** (Cepeda et al. 2008) says the retention interval is the design variable,
  and the desirable intervals for a certification horizon (exam in 4–12 weeks) are days
  and weeks, not the 10 minutes the current scheduler gives a "Again".

And the **feedback-timing** literature is the reason for deferring feedback to the end of
the mixed set: for a set of items covering multiple topics, **summary feedback at the end
of the set beats immediate feedback per item** (Butler, Karpicke & Roediger 2007;
Karpicke & Butler 2011 — but note the important conditional: this holds for *mixed* sets
and for items the learner has *attempted*; immediate feedback is superior for items the
learner has *not yet attempted* and for low-confidence learners, so the right rule is
"defer within a set the learner has already committed to", which is exactly what a mixed
drill is). The product currently gives immediate per-item feedback everywhere, including
in the sets where the literature says to defer.

**How we would know it worked.**
- **Primary — weak-domain closure.** For each learner, the change in the weakest
  domain's score between mock *n* and mock *n+1*, compared with the change in the
  strongest domain. Deliberate practice predicts the gap **narrows**; unstructured
  practice predicts it persists or widens (the "desirable difficulty" trap). This is
  measurable from `practice_attempts.answers` + `exam_domains` with no new
  instrumentation.
- **Primary — delayed transfer at 7 days.** New items on the same decision families,
  treatment (drill + schedule) vs. control (current behaviour). The current design should
  show approximately **zero**, because it cannot schedule re-exposure at all — which makes
  this the cleanest possible A/B in the product.
- **Secondary — re-test retention curve.** Accuracy by item family at 2/7/21 days.
  Currently uncomputable; after the change it is a query.
- **Secondary — does the drill get used?** Click-through from "Fix <domain>" to a
  completed drill, and the share of learners who complete at least one drill per week.
- **Guardrail — overall mock score must not fall by more than 3 points.** A larger fall
  means the drill is past the desirable-difficulty line. A *small* fall in immediate
  practice accuracy with a rise in delayed accuracy is the expected signature and is
  success, not regression.

---

## 7. Cut this, build that

### Cut

| # | Cut | Why | Instead |
|---|---|---|---|
| 1 | **`screenshotPlan` from the content contract** (1,883 instances) | Read by zero lines of the application. A spec for a feature that was never built, authored on 94.4% of lessons. | Delete the field and the authoring step, or ship the panel. Right now it is pure cost. |
| 2 | **`## Where to read more` as a template section** (61.2%) | The only section in the contract with no retrieval, no feedback, no production, no decision. A bibliography wearing a heading. | One collapsed "Sources" line at the foot of the page. |
| 3 | **The `## Study notes` panel as a summary** (68.9%) | Summarisation of material 200px above it — Dunlosky et al. rate it low utility; Mayer's redundancy principle penalises it (d = 0.87 against). On thin lessons it *is* the lesson, which inverts the page. | **Convert the notes into the back of decision cards** (Change 2) and into the recall prompts. A note that must be *retrieved* beats a note that must be *re-read*. |
| 4 | **The duplicate contract** (`## What you will be able to do` at 64.6% *plus* the derived "In this lesson you will" panel) | The panel already derives from the checklist; 55.7% of those lines are truncated mid-word by `shortenTask()`. One promise, untruncated. | Keep the derived panel; make `shortenTask()` cut at a clause boundary or not at all. |
| 5 | **`## Key terms` as a visible reading list** (86.7%) | A glossary on the page is the "glossary quiz" anti-pattern in seed form: the learner reads definitions, then recalls definitions, and still cannot discriminate on the exam. | Move the vocabulary into the (fixed) pretest and into the decision cards. Keep the definitions in the prose, where they carry weight. |
| 6 | **The habits grid as it stands** | Five hardcoded Microsoft rows shown to every learner on every exam; a CISSP candidate is told to write KQL. A wrong habit plan is worse than none. | Scope the habits to the learner's exam and their weakest domain, or cut the panel. |
| 7 | **The "Ready-ish" practice verdict** (`src/routes/practice.js:270`) | A second readiness claim against a house 70% default, on an unlimited free surface, that contradicts the product's own documented rule. | One readiness claim, against the vendor's mark, from a timed mock. |
| 8 | **The certificate as the paid object** | It disclaims itself on its face. It monetises the *worst* version of the offer — a receipt for a milestone rather than the thing that reduces uncertainty. | Sell **unlimited timed mocks + a scheduled re-test** (the thing that reduces variance and is the learner's actual want). If the certificate stays, make it free — it is the share artifact and it is the referral hook. |
| 9 | **The "one question in forty" copy** | Factually wrong in the most-read sentence on the paid surface (10 points on 40 items = 4 questions). | Compute the actual count. |
| 10 | **Immediate feedback on mixed sets** | Summary feedback at the end of a mixed set the learner has attempted beats immediate per-item feedback (Butler et al. 2007; Karpicke & Butler 2011). | Defer within mixed drills; keep it immediate for single-item lessons, where the learner has not yet committed. |

### Build

| # | Build | Why | Where |
|---|---|---|---|
| 1 | **Predict-then-check calibration** | Makes the verdict a learning instrument instead of a readout; trains the one skill that determines whether a readiness score is used correctly. | `/mock/:exam` pre-flight, verdict page, Today plan. |
| 2 | **Decision cards** (scenario front, discriminating rule back), written automatically from missed quiz items | Converts the product's existing scheduling machinery from definition recall into discrimination practice; turns a miss into a scheduled re-exposure. | `src/queries.js` (new card type), `src/routes/flashcards.js`, lesson quiz POST. |
| 3 | **An exam-scoped, weak-domain-weighted, interleaved drill** with a **+2/+7/+21-day re-test schedule** | Makes the verdict prescribe rather than diagnose; adds the one thing the product has no mechanism for at all — scheduled re-exposure of a concept. | `/readiness` "What to do next"; `drawPracticeQuestions`; `src/routes/practice.js`. |
| 4 | **A written-answer surface** | There is not one free-text field in the product whose content is ever read. Generation (d = 0.40) and self-explanation (g = 0.55) both need an answer that can be wrong. Minimum viable version: one box per lesson — *"explain in two sentences why <X> is not <Y>"* — stored and compared against a rubric. The warm-up's textarea is already written; it is simply discarded. | `src/routes/learn.js`, `lesson_progress.answers`. |
| 5 | **An honest daily loop** | "3 decision cards due for CISSP · 8 min" at the top of Today; a 5-minute minimum viable sitting for a bad day; the habit grid scoped to the learner's exam. | `src/routes/dashboard.js` `renderToday`. |
| 6 | **An uncertainty-bearing verdict** | A band, a trend, and the worst-of-N, instead of a best-of-N point estimate. | `src/readiness.js`, `src/routes/readiness.js`. |

---

## 8. The measurement problem, stated plainly

The product has **no measure of learning**. It measures activity minutes (fabricated from
clicks), streaks (a function of those clicks), questions answered, lessons completed,
badges, and a readiness score. It has no delayed test, no calibration measure, no
discrimination measure, no retention curve, and — with 12 accounts in the database, 11
of them audit accounts created today, `task_progress` 0, `habit_logs` 0,
`flashcard_reviews` 1, `lesson_progress` 1 — **no learner behaviour to measure any of it
on.**

Three consequences for this panel:

1. **No claim in this report about learners is empirical.** Every statement about effect
   is a prediction from the literature applied to a mechanism I read in the code and
   measured in the corpus. That is the honest position, and it is also an indictment: a
   product that ships a learning-science document of this size should have a way to
   check whether its own theories hold.
2. **The first three changes need a cohort before they need code.** The measurement plan
   above is specified against tables that do not exist yet (`predicted_score` on
   `practice_attempts`, `family_id` on questions, `retained_at` on reviews). Adding
   those columns is the cheapest possible investment and it is a prerequisite for
   everything else in §6.
3. **The instrument to watch is the wrong one.** The team's instinct is to watch
   engagement (sessions, streaks, minutes). Engagement is not the outcome; it is a proxy
   that a designer can and will optimise. The outcome is **delayed discrimination
   accuracy on items the learner has never seen**. Everything in §6 is measured against
   that, and the product should be willing to lose engagement in exchange for it —
   because a learner who is retained and not learning is the worst outcome this business
   can produce.

---

## 9. Appendix — what was measured, and how

**Corpus census** (all 121 files in `seed/courses/`, plus `data/lms.db` read-only):
heading frequency and template census; `interview` item shape and rationale coverage;
`screenshotPlan` / `notes` / `video` prevalence; `optionReasons` length and
terminal-punctuation distribution; answer-key vs. `Correct:`-prefix agreement in both the
seed corpus and the live database; per-option reason vs. option text overlap; per-domain
mock slot allocation computed from `exam_domains` weights and the mock draw size;
binomial standard errors for domain and overall mock scores; `est_minutes` against the
teaching spec's own R8 formula; `shortenTask()` truncation rate over all 8,511 checklist
items; the `habits` table contents; and the row counts for every behavioural table.

**Code read in full:** `src/routes/learn.js` (510 lines), `src/routes/quiz.js` (287),
`src/routes/practice.js` (301), `src/routes/readiness.js` (700), `src/routes/flashcards.js`
(178), `src/routes/study.js` (414), `src/routes/dashboard.js` (Today + Insights),
`src/routes/auth.js` (onboarding), `src/readiness.js` (213), `src/scoring.js` (80),
`src/streak.js` (105), `src/terms.js` (49), plus the relevant queries in
`src/queries.js` (`reviewFlashcard`, `drawPracticeQuestions`, `recordQuestionsSeen`,
`savePracticeAttempt`, `listFlashcards`, `flashcardDueCount`, `onboardingStudyPlan`,
`masteryMatrix`/`domainReadiness`) and `reviewOptions` in `src/views.js`.

**Lessons read end to end:** `isc2-cissp.json` module 1 lesson 1 (all seven sections,
5 checklist items, 6 study notes, 4 interview items, 2 screenshot-plan items, 7 questions
with full per-option reasons); `ct-pentest-plus.json` module 1 lesson 2 (all seven
sections, 4 checklist items, 3 interview items with rationales, the framework/STRIDE/
DREAD content).

**Not audited here:** the engineering, security, growth and UX surfaces (audited
separately in `docs/audits/`); the hosting and payments implementation; and the content
*accuracy* of any individual question against its vendor blueprint — this audit looks at
the learning design, not at whether a given item is factually right about AWS.

**One caveat stated honestly.** The corpus is live and the content pipeline is running:
flashcard and lesson counts moved during the audit, and the seed corpus and the live
database are in different states (the seed still carries the old `Correct:`/`Wrong:`-prefixed
reason format; the live database has migrated to the label-free format). Where this report
gives a percentage, it is stated for the corpus it was measured on.
