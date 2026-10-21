<!-- inclusionai/ling-3.1-flash · 2026-10-21T16:23:59.288Z · $0.007923 -->

# Learning design specification — audit 2, panel 05

*Panel role: learning scientist. Material read: `docs/CONTENT_TEACHING_SPEC.md`, `src/routes/flashcards.js`, `src/routes/learn.js`, `src/routes/quiz.js`, `src/components.js`, `src/queries.js`, and `docs/audits/LEARNING.md` (2026-10-21). No code changes; this is the specification.*

## 1. The deck

**What is wrong.** Two separate failures. First, the content: 76.8% of the 10,788 cards are `What is <term>?` definition recall, so the product is running a correct scheduler over the lowest-transfer item type it owns. Second, the loop: the session is `[...due, ...rest].slice(0, 20)` over a fixed `ORDER BY exam_id, category, id`, so with nothing reviewed every card is due and day two is byte-identical to day one. The copy promises otherwise.

**The schedule** (`SRS_MINUTES = [10m, 1d, 3d, 7d, 21d, 60d]` in `src/queries.js`). The intervals are right; the grade semantics are not. They should be:

| Grade | Now | Should be |
|---|---|---|
| Again (0) | `level = 0` → 10 minutes | Re-queued once at the end of the *same* session; level drops one step, but the floor is **1 day** once the card has reached level 2 — a card recalled at 3 days does not come back in 10 minutes. Two lapses at the same level = leech: flagged, linked to the lesson that teaches it, interval halved rather than reset. |
| Hard (1) | `level − 1` | Level unchanged. Dropping a level punishes honest grading and trains learners to press Good. |
| Good (2) | `level + 1` | Unchanged. |
| Easy (3) | `level + 2` | `+2` only from the second successful sighting; on first sighting it behaves like Good, or a learner can skip the 1-day anchor entirely. |

Mastery is `level >= 2` (3 days) in the route. That is not mastery; it is "on track". Mastery is level 5 (60 days).

**Day two must contain:** a shuffle of the due set seeded by `userId + ISO date` (stable within a day, different across days); top-up from the least-recently-reviewed unmastered cards (`reviewed_at` ascending), not from the head of a fixed order; at least 3 previously-seen cards and at least 3 new cards per session; and scoping to the learner's exam, not the global deck.

**Copy changes** in `src/routes/flashcards.js`:
- `"${dueCount} cards due across all exams"` → the per-exam count (`dueCountForExam` already exists and feeds the chips; it should feed the headline): `"12 cards due for CISSP · about 5 minutes"`.
- `"Come back tomorrow for the rest"` → `"Tomorrow's session is a different draw of the cards that are due then — the schedule decides, not the page order."`
- `"Grade each card and it returns when you are about to forget it"` → a legend: `"Again = tomorrow · Hard = same gap · Good = one step longer · Easy = two steps"`.

**Lines that change in `src/routes/flashcards.js`:** the session block — `const SESSION = 20;`, `const session = [...due, ...rest].slice(0, SESSION);`, `const cards = session.length ? session : masteredCards.slice(0, SESSION);` (the audit's lines 57–66) — replaced by a date-seeded shuffle plus `reviewed_at` top-up; the two `<p class="muted small">` copy lines in the summary panel; `const mastered = allCards.filter((c) => (reviews.get(c.id)?.level ?? -1) >= 2)` and the matching `isMastered` test (threshold and label); and the grade row, which needs the legend above.

**Queries that change in `src/queries.js`:** `reviewFlashcard()` (the lapse path `if (g === 0) level = 0;` and the `g === 1` decrement, plus the leech rule); `listFlashcards()` (its `ORDER BY` is what blocks the deck — either accept a shuffled id list or add a `dueFlashcards(userId, examId, limit)` query returning the due set with `reviewed_at`); and `flashcardDueCount(userId)` (gains an `examId` parameter — it is currently global, so a CISSP candidate is told thousands of cards are due).

**The content fix, specified because the schedule is pointless without it:** the card front becomes a situation with a decision in it ("A charity moves payment processing to a provider. Which document is binding on them?"), and the back carries the answer *plus the discriminating rule* ("policy is approved at the top and mandatory; a standard is the mandatory detail; a guideline is advice"). Missed quiz items become decision cards automatically, at the moment of the miss, in the quiz POST in `src/routes/quiz.js`, using the item's own distractors as the wrong side.

## 2. The habits

**What is wrong.** The `habits` table holds exactly five rows, all Microsoft-specific (KQL log hunting, Entra whiteboarding, PowerShell labs). `listHabits()` is `SELECT * FROM habits ORDER BY position, id` — no user, no exam — so a CISSP, PenTest+, PMP or AWS candidate is told today's habit is to write KQL queries. There is no seed script and no edit path; the only endpoint is `POST /habits/:id/toggle`. A wrong habit plan is worse than none, and a learner can manufacture a 30-day streak in 30 seconds, because a tick logs 2 fabricated minutes of activity.

**What it should show.** Per exam: a habit template keyed to the learner's target exam (captured at onboarding via `onboardingStudyPlan`, or `enrollmentsFor(userId)[0]`). Per learner: the weakest-domain habit, generated from `domainWeakness(userId, courseId)`, naming the real domain label and the learner's own error rate — *"Domain 3, Security Architecture: 3 questions on the confusion pairs you missed (41% wrong so far)"*. Derived from something real: the target counts come from the learner's own `quiz_attempts.answers`, and the habit regenerates when the weakest domain changes.

**How the learner changes it.** Habits become user-owned: a `user_id` column or a `user_habits` table, seeded from the per-exam template on first enrolment, with rename, retarget, change-count, delete and add-your-own actions, and a visible exam label with a switch that re-seeds the template. The toggle endpoint stays. Habit ticks must stop logging minutes (`logActivity(user.id, 2)` in the habits route) — either time the habit against the focus timer or log nothing.

**Files:** `src/queries.js` (`listHabits`, `habitMatrix`, `setHabit`), `src/components.js` (`habitMatrixHtml`), and the habits route in `src/routes/study.js`.

## 3. The interview feature

**What it is.** 5,938 Q&A pairs across 1,883 lessons, of which 0.3% are behavioural, mean answer 248 characters, 17.9% carry a "what they are testing" rationale, always collapsed, never scored, timed, recorded or compared to anything. These are the exam questions with the interrogative voice swapped. The panel says "Answer out loud before you open each one" and then discards the answer.

**What it would take to be worth anything.** Behavioural stems ("Tell me about a time you refused a client's request during an engagement"), a STAR scaffold the learner fills rather than reads, a 90-second recording with transcription and self-scoring against a visible criterion rubric, and criterion-referenced feedback. The effect size lives only there: Schuitema et al. (2019) find interview training works at g ≈ 0.29–0.40 and *only* in structured behavioural interviews with practice and feedback; Bank et al. (2016) and Delamare-Le Dien et al. (2012) find the same. Reading good answers produces almost nothing. That is a separate product — a different user, a different surface, a different revenue model — not a panel.

**The honest answer: keep it as what it is, and say so in the copy.** The cost of the current panel is a false claim, not a missing feature. Concretely, in `src/routes/learn.js` (the `interviewItems` parse and the `interviewPanel` disclosure): rename "Interview prep" → "Say it out loud"; change the preview from *"N questions an interviewer asks on this topic"* to *"N exam questions phrased as spoken questions. These are not behavioural interview questions — there are no 'tell me about a time' items here"*; keep the "answer out loud" instruction (it is the only production demand in the feature) but add an "I answered it" self-check and state that nothing is recorded; and put the "what they are testing" rationale on 100% of items, not 17.9%. If the company wants the real thing, that is a build decision taken separately.

## 4. The one change with the biggest effect on learning

**A spaced re-test schedule.** It is the only one of the five candidates with no mechanism in the product at all: interleaving is already partly in `drawPracticeQuestions()`, weak-domain practice is already computed by `domainWeakness()` and merely unused, and calibration changes the verdict rather than the learning. The audit's own table is blunt: "Delayed retention across days — ABSENT… There is no re-exposure of any concept at +2, +7, +21 days." A learner who finishes lesson 1.1 never meets that idea again.

**Where it goes.** A `retest_schedule` table (`user_id`, `source_key`/question family, `due_at`, `interval`, `reps`) and a `dueRetests(userId, courseId)` read model in `src/queries.js`, built from `quiz_attempts.answers` joined to `exam_domains` through `questionTopics()`. The miss writes the schedule at the moment of the miss, in the quiz POST in `src/routes/quiz.js`. Intervals: **+2, +7, +21 days** — the certification horizon is weeks, not the 10 minutes the current scheduler gives a lapse.

**What the learner sees.** On the Today page: *"3 re-tests due · about 6 minutes — Domain 3, the pairs you missed on 14 Oct."* The drill is 10 items: 6 from the weakest domain (over-sampled ~2× against the blueprint), 4 from strong domains, interleaved, drawn through `drawPracticeQuestions` with the weak-domain over-sample, using **new items on the same decision families** (re-asking the same item tests memory of the item, not the concept), with feedback **deferred to the end of the set** — summary feedback beats immediate per-item feedback for mixed sets the learner has committed to (Butler, Karpicke & Roediger 2007; Karpicke & Butler 2011).

**Evidence.** Cepeda et al. (2006, 2008): 350+ experiments; distributed practice beats massed, and the length of the gap matters more than the number of sessions — the retention interval is the design variable.

**How we would know it worked.** Primary: delayed transfer at 7 and 21 days on *new* items on the same families, treatment vs. control — and the control (current behaviour) should show approximately zero, because the product cannot schedule re-exposure at all, which makes this the cleanest A/B available. Secondary: a retention curve by item family at 2/7/21 days, currently uncomputable and after the change a single query. Guardrail: immediate accuracy may dip slightly; a small fall with a delayed rise is the signature of desirable difficulty and is success, not regression.

## 5. The cargo cult

The seven-section template guarantees the *presence* of a slot, never the *substance* of it. What actually teaches is a worked example with a decision in it, a misconception with a mechanism, a question that can be wrong, and feedback that explains the distractors. Cut or change:

1. **`screenshotPlan`** — 1,883 instances (94.4% of lessons), read by zero lines of code, no column in the `lessons` table. Delete the field and the authoring step, or build the panel. Right now it is pure cost.
2. **`## Where to read more`** (61.2%) — the only section with no retrieval demand, no feedback, no production and no decision. A bibliography wearing a heading. Replace with one collapsed "Sources" line at the foot of the page.
3. **`## Study notes` as a separate panel** (68.9%) — a summary of prose 200 pixels above it. Dunlosky et al. (2013) rate summarisation low-utility; Mayer's redundancy principle puts the penalty at d = 0.87 against. Convert the notes into the backs of decision cards and into recall prompts: a note that must be *retrieved* beats a note that must be *re-read*.
4. **The duplicate contract** — `## What you will be able to do` plus the derived "In this lesson you will" panel, whose lines are truncated mid-word on 55.7% of lessons by `shortenTask()` cutting at 93 characters (`src/routes/learn.js:32–40`). Keep the derived panel; make `shortenTask()` cut at a clause boundary or not at all.
5. **`## Key terms` as a visible glossary** (86.7%) — the glossary-quiz anti-pattern in seed form. Move the vocabulary into the pretest and the decision cards; keep the definitions in the prose, where they carry weight.
6. **The spec's own contradiction** — §1 sets a hard ceiling of 12,000 characters while §4's checker fails anything over 5,000, and 54.8% of lessons exceed 5,000. And the rule that "Key terms" and "In practice" are *never dropped* is unenforced: 38.3% of lessons lack each. The checker and the prose must agree, and the checker must enforce the two sections that matter.
7. **The "Try it first" warm-up** — the guess textarea sits outside its form and is discarded on load; the answer is always revealed; and the self-rating is unverified in the direction that hurts (saying "I knew it" pushes the term *out* of the queue two levels). Put the textarea in a form, store the guess, and verify the self-rating against the learner's actual history.

## 6. The verdict as an instrument

**What is wrong.** `bestMock()` (`src/readiness.js`) and `bestMockFor()` (`src/routes/readiness.js`) both order by score descending and take the first row, so the page always shows the learner's *luckiest* mock — the winner's curse, on a product whose entire proposition is "are you ready?". The domain gap is rendered to one decimal place (`gap = (d.pct - mark.pct) * 10 / 10`, around line 401) on quantities whose binomial standard error is 15–20 points (5 items → SE 20.5 pp; 7 → 17.3; 9 → 15.3; the 40-item mock → 7.2 pp, a 95% band of 56–84% around 70%). The headline copy is also arithmetically wrong: "10 points short, which is about one question in forty" — on 40 items, 10 points is *four* questions. And `/practice/:exam?mock=1` prints "Ready-ish" against a house 70% default, unlimited and ungated, so the dishonest claim is the free one.

**How it should be reported.**
- **A band, not a point.** Per domain: score plus its 95% interval, rounded to the nearest 5 points, never to a decimal. A learner who reads "Domain 5: 5/7 — somewhere between 30% and 100%" has just learned something true about exams and about small samples. That is the verdict teaching.
- **A trend, not a maximum.** Show the last three mocks and their slope; compute the verdict on a smoothed estimate (mean of the last three, recency-weighted), not on the max. Replace `bestMock()` with a `recentMocks(userId, examId, 3)` read model.
- **The gap in questions, not points** — "4 questions short on a 40-item mock" — computed, not asserted.
- **Predict, then check.** Before the mock, one screen: expected total score (slider) and, per domain, which domain they expect to be weakest. The verdict page then shows three numbers per domain — score, gap to the mark, and the calibration gap (predicted − actual). Self-assessment accuracy is poor and does not improve with generic reflection (Soderstrom, Bjork & Bjork 2016; Koriat et al. 2005), but making the prediction explicit and checking it does improve calibration and redirects study (Hulleman; Dunlosky & Rawson; Vul, Wixted & Bjork 2008). The headline becomes a calibrated statement: *"72% — at the pass mark, but your last three mocks averaged 68% with a band of ±11 points, and you were 9 points optimistic in Domain 5."*
- **One readiness claim, ever.** Retire the "Ready-ish" practice verdict (`src/routes/practice.js`, around lines 267–273) or label it explicitly "practice score, not a verdict". The verdict is issued only from a gated mock against the vendor's published mark, and the headline says what it is — a measurement with a band — not "Ready to book", which is a claim about an outcome the product cannot make.

**Files:** `src/readiness.js` (`readinessVerdict()`, `bestMock()`), `src/routes/readiness.js` (the gap cell, `bestMockFor()`, the pre-flight prediction panel), `src/routes/practice.js` (the second verdict claim). `readinessRing()` in `src/components.js` already renders an integer; the false precision is in the route, and the fix is there.