# CertForge UX Research — what the best learning platforms actually do, and what to change here

**Research date:** 2026-10-20
**Author:** UX research subagent (read-only pass over `C:\CertForge`; no source files were modified)
**Codebase read:** `src/views.js`, `src/components.js`, `src/routes/{learn,quiz,practice,exam,catalog,flashcards,dashboard}.js`, `src/publicExam.js`, `src/util.js`, `src/queries.js`, `public/styles.css`, `public/app.js`, `seed/courses/sc-300.json`, `seed/raw/EXAM_DOMAINS.json`, and a read-only SQLite query against `data/lms.db`.
**Live app inspected:** `http://127.0.0.1:3000` (`/catalog`, `/courses/aws-ai-practitioner`).

---

## 0. How to read this document

Section 1 is a baseline inventory of CertForge as it actually is today — every claim in it is traceable to a file and line range, and several are backed by the live database. Section 2 tears down 14 real platforms. Sections 3–4 are the learning-science and exam-prep evidence. Section 5 is the actionable output: a prioritised change list with problem / evidence / change / effort for each item. Section 6 lists open-source projects worth copying from. Section 7 is the honesty section — what I could **not** verify.

**Two rules the recommendations obey:**
1. Every recommendation names a real file, class, route or CSS selector in CertForge. If you cannot grep for it, it is not in this document.
2. Nothing in Section 5 recommends a feature the codebase cannot already support with the data it holds. Where new data is needed, that is called out as "data prep" and sized separately.

---

## 1. Baseline: CertForge as it is today

### 1.1 What the database actually contains

Read-only query of `data/lms.db`:

| Table | Count / shape |
|---|---|
| `questions` | **13,415** rows. Columns: `id, lesson_id, position, prompt, options, correct_index, explanation, source, difficulty, option_reasons` |
| `questions` with `option_reasons` | **13,389 / 13,415 = 99.8%** — per-option distractor reasoning is essentially universal already |
| `questions.difficulty` | Populated on the 1–5 scale (`publicExam.js` maps 1→"recall" … 5→"expert judgement") |
| `exam_domains` | 30+ rows. **`weight` is `NULL` on every single row** |
| `lessons` | Has `overview`, `content`, `video_url`, `doc_url`, `doc_label`, `est_minutes`, `interview` (JSON array), `source_key` |
| `lesson_labs` | **29 rows** for the entire library — labs are effectively a rounding error |
| `quiz_attempts` / `practice_attempts` | Full answer payloads stored as JSON (so `optionReasons` survives into the review render) |
| `question_seen` | Per-learner "already shown" tracking, used by the practice draw |

> **The single most actionable fact in this document:** the expensive content already exists. 99.8% of questions carry a per-option reason for why that distractor is wrong. The problem is not the data — it is that the UI buries it and never frames it as the exam-prep superpower it is.

### 1.2 The four pages, as rendered

**Lesson page — `src/routes/learn.js` (`GET /lessons/:id`)**
Structure, in DOM order:
1. `.breadcrumb` → course / module
2. `.lesson-layout` = CSS grid `minmax(0,1fr) 300px` (`.lesson-layout`, `styles.css:405`)
3. `.lesson-main`:
   - `.lesson-title-row` → `<h1>` + `Completed` / `In progress` badge
   - `Lesson N of M · ~X min`
   - `#overview` `.prose`
   - `#content` `.prose`  ← the actual lesson body
   - **Checklist** `.panel` → `.task-list` of `task_progress` checkboxes
   - **Walkthrough** `.panel` → `.video-frame` → YouTube `<iframe>`
   - **Lab playbook** `.panel` → `.chip-row` arch flow + `pre.code` + `<details>` expected output
   - **Interview prep** `.panel` → `<details>` per question ("Answer out loud before you open each one")
   - **Knowledge check** `.panel` → "Start quiz" / "Retake quiz" + best-score line
   - **Reference** `.panel` → external doc link
   - **Related questions** `.panel` → `components.js:relatedQuestions()`
   - `.lesson-nav` prev/next → `nextLessonCard()`
4. `.lesson-side` (sticky at `top:76px`):
   - **Focus block** → `focusTimer()` (50-minute pomodoro)
   - **Progress** → "Mark complete" form + a `watched_pct` range slider
   - **My notes** → autosaving textarea

**Quiz page — `src/routes/quiz.js` (`GET /lessons/:id/quiz`)**
- `.quiz-sticky-header` (question count + "0 flagged") and `.quiz-palette`
- **All questions rendered on one page**: one `<fieldset class="question">` per question, each with radio `<option>`s
- **One** "Submit answers" button at the very bottom
- Grading is server-side in the POST handler; review renders at `?review=<attemptId>`
- Review page has: `.score-hero`, `review-cta`, "Topics to review" (deep links to `/lessons/:id#content`), domain breakdown bars, and `.review-list` → `views.js:reviewOptions()` which renders each option plus its `.option-why` per-option reason

**Practice page — `src/routes/practice.js`**
`/practice` (exam picker) → `/practice/:exam` (difficulty-balanced draw of 10/20/40, unseen-first) → `/practice/review/:id`. Same one-page-all-questions rendering as the lesson quiz.

**Exam page — `src/routes/exam.js`**
`/exam` hub → `/exam/case/:id` (scenario tabs, a `minutes` form, an inline `#exam-clock`, auto-submit at zero) → POST result page. Plus `/exam/drill`, a single-pass non-reversible series that carries prior answers in the query string.

**Catalog / course pages — `src/routes/catalog.js`, `src/publicExam.js`**
`/catalog`: counts line, client-side search box, vendor chips, list/cards toggle, `.crow` rows with `.ccode` / `.ctext` / `.cprog`.
`/courses/:slug`: `pageHeader` → exam-status notice → progress panel → `publicExamSections()` → `#curriculum`.

**Today / Insights — `src/routes/dashboard.js`**
"Start now" panel (driven by `queries.js:nextSession()`), `jumpRow` (streak / minutes / lessons / cards due), `.bento` of `readinessRing` + `passingComparison` + `domainBars` + habit matrix + heatmap + badges + results sparkline, then `sessionCountdown`.

### 1.3 Concrete defects and gaps found by reading the code

These are the seeds of Section 5. Each is a fact, not an opinion.

| # | Finding | Where |
|---|---|---|
| D1 | **The lesson quiz renders every question on one page.** A 20-question quiz is one 6,000px scroll ending in a single submit button. `is-current` only draws a ring; it does **not** hide the other questions. | `quiz.js:39–55`, `app.js:283–318` |
| D2 | **The sticky header progress text is wrong.** `updateQuizProgress` computes `Question ${answered + 1} of ${questions.length}` where `answered` is the *count* of answered questions, not the current index. After answering all 20 it reads **"Question 21 of 20"**. | `app.js:320–330` |
| D3 | **The quiz timer is never rendered.** `quizStickyHeader(questionCount, timedMinutes = 0)` is called with one argument, so `timedMinutes` is 0 and the timer HTML is omitted — even though `setupQuizTimer()` and `.quiz-timer` CSS exist. | `quiz.js:37`, `components.js:108–117` |
| D4 | **"Related practice questions" is dead UI.** `components.js:relatedQuestions()` renders the prompt and "N options" with **no link**. The panel cannot be clicked, so it is pure scroll. | `components.js:255–266` |
| D5 | **"Skills measured" has no weights.** `skillsMeasured()` renders a bare `<ul>` of domain labels. `exam_domains.weight` is `NULL` on every row, and the code comment says so explicitly — the authors chose not to invent numbers. Microsoft publishes real ranges (e.g. SC-300: 20–25%, 25–30%, 20–25%, 20–25%). | `publicExam.js:79–88`, `publicExam.js:16–18` |
| D6 | **The prose measure is far too wide.** `.page` is `max-width: 1180px`, `.lesson-layout` reserves a 300px sidebar + 1.4rem gap, and `.prose` has **no `max-width`**. At 15px/1.6 that yields roughly **105–115 characters per line** on a 1440px screen. | `styles.css:270, 405, 425–438` |
| D7 | **Focus can be obscured by sticky chrome.** `palette-cell` click and arrow-key nav call `scrollIntoView({block:'start'})`, which puts the question flush to the viewport top — but `.topbar` (min-height 60px, `position:sticky`) and `.quiz-sticky-header` (sticky) sit on top. WCAG 2.2 **2.4.11 Focus Not Obscured (Minimum)** is a Level AA failure. | `app.js:310, 413`, `styles.css:235–242` |
| D8 | **Duplicate focus timers.** The 50-minute pomodoro exists on the Today page *and* in every lesson sidebar. Two copies of one concept is exactly the "extraneous load" the psychology doc warns about. | `components.js:85–95`, `dashboard.js` + `learn.js:146` |
| D9 | **Lesson links dead-end for signed-out visitors.** The curriculum renders `href="/courses/<slug>"` for every lesson row when the learner is not enrolled — clicking a lesson title bounces back to the same page. | `catalog.js:206` |
| D10 | **Labs are near-absent.** 29 `lesson_labs` rows across the whole library, but every lesson page renders a "Lab playbook" panel slot and `MODULE_LAB_PLAYBOOKS.json` (37 KB) exists in the seed. | DB + `seed/raw/MODULE_LAB_PLAYBOOKS.json` |
| D11 | **Dead components.** `mobileQuizNav()` and `contextTabs()` are exported from `components.js` and never imported anywhere. `contextTabs` was clearly designed to be the course-section switcher. | `components.js:286–300` |
| D12 | **The drill carries state in the URL.** `/exam/drill?i=2&a0=1&a1=0` — answers accumulate as query parameters. A refresh with a truncated URL silently loses the run. | `exam.js:363–369` |
| D13 | **Quiz review shows every option's reason, but does not frame it.** `reviewOptions()` prints `.option-why` under each option with no "Why the other options are wrong" heading, no grouping of the distractors, and no prompt to reconstruct the reasoning before reading it. | `views.js:284–313` |
| D14 | **The lesson page has no in-body retrieval practice.** The first quiz is only reachable after scrolling past ~5 panels of content. Retrieval practice works best *immediately* after the material it tests. | `learn.js:115–142` |
| D15 | **On the course page, `publicExamSections()` orders blocks as key-facts → skills-measured → sample questions, then the curriculum.** For a signed-out visitor the sample questions are the hook; for a signed-in learner the curriculum is what they want. The order is the same for both. | `publicExam.js:149–155` |

### 1.4 What CertForge already does well

Do not regress these. They are better than several of the platforms in Section 2.

- **`reviewOptions()` per-option reasoning** — 99.8% coverage, rendered for *every* option including the correct one. ExamTopics, ExamSnap and Certdemy all sell this as a premium feature; CertForge has it free. It just isn't marketed on the page.
- **Deep-linking from a wrong answer back to the lesson** (`questionTopics()` → `/lessons/:id#content`, and the "Topics to review" panel). This is the "repair the underlying gap" loop from ExamSnap's review methodology.
- **Unseen-first practice draw** (`drawPracticeQuestions`) with difficulty balancing (`splitCounts` / `relativeTiers`).
- **Server-side grading, no client-side answer leakage.** The answers never reach the browser before submission.
- **Accessibility baseline is genuinely good:** `.skip-link`, `:focus-visible { outline: 2px solid; outline-offset: 2px }`, a `prefers-reduced-motion` block, `aria-live` region in the layout, `role="progressbar"` with `aria-valuenow`, `aria-pressed` on the flag button, `role="navigation"` on the palette, 40px nav targets, 44px `.option` targets on mobile, `aria-current="page"` on nav items.
- **Honest, measured SEO surface** — `publicExam.js` refuses to print percentages it does not have, and `courseIsIndexable()` keeps placeholder-cloned courses out of the index. This is the kind of discipline most platforms do not have.
- **Content structure with a real pedagogical spine** — `sc-300.json` lessons open with `## In one line`, `## Why this exists`, `## The mental model` before detail. That *is* worked-example / schema-building scaffolding.

---

## 2. Platform teardowns — what the good ones actually do

Fourteen platforms. For each: what the lesson page contains, how progress is shown, how practice is woven in, how video is presented, what tells the learner what to do next, how motivation works, and the honest verdict on what's good vs. filler.

**Evidence note.** Coursera, Codecademy, Duolingo, Quizlet, Anki, Microsoft Learn, ExamTopics, ExamSnap, Certdemy, KodeKloud, GitHub Skills and Exercism were read directly from their live pages. Pluralsight, LinkedIn Learning, Udemy, Brilliant and TryHackMe are marked **[secondary]** — see Section 7.

### 2.1 Coursera

*Read directly: `coursera.org/learn/understanding-user-needs` (a real University of Michigan course).*

| Aspect | What it does |
|---|---|
| Lesson page | The *course* page is the unit of design. A module block states **"What's included"** as counts: *"3 videos, 6 readings, 3 assignments, 1 peer review, 2 discussion prompts."* Each module shows **"Module 1 — 3 hours to complete."** |
| Progress | Module-level time-to-complete + a global "1 week at 10 hours a week / Learn at your own pace / Flexible schedule." Course cards carry ratings + "3–6 Months". |
| Practice | Assessments are *counted objects*, not vibes: "Assessments — 11 assignments¹" with a footnote that some are AI-graded. Peer review and discussion prompts are named as separate assessment types. |
| Video | Video is one item among several inside a module, never the whole lesson. |
| "What's next" | The module list is a numbered, ordered outline with per-module time estimates. |
| Motivation | Peer review, discussion prompts, and a shareable certificate — social proof and a credential, not a streak. |

**Genuinely good:** counting assessment types and showing module durations. A learner can see *before starting* that Module 1 is 3 hours and contains 3 videos, 6 readings and 3 assignments. That is a contract.
**Filler:** the "Skills you'll gain" tag cloud on the catalog card (19 comma-separated phrases) is SEO text, not a learning aid. The review carousel is marketing.
**Borrow for CertForge:** the module header should carry a time estimate *and* an item census (lessons · questions · labs) — CertForge modules already know all three.

### 2.2 Codecademy

*Read directly: `codecademy.com/learn/learn-python-3`.*

- **Syllabus as a contract:** "14 lessons • 14 projects • 13 quizzes", plus "Time to complete — 24 hours", "Projects — 14", "Prerequisites — None", "Skill level — Beginner". Each syllabus section has a one-line promise (*"Get started with Python syntax in this lesson and then create a point of sale system for a furniture store!"*).
- **Skills you'll gain** as three plain sentences, not a tag cloud.
- **Practice is interleaved by design:** each section pairs a concept lesson with a project and a quiz.
- **AI assistance inside the lesson** — an assistant that reads the current instruction and the learner's own solution code.
- **The review that best describes good lesson design:** *"concepts separated into nice and manageable chunks, so the next goal is always within reach."*

**Genuinely good:** chunk size + a visible "next goal".
**Filler:** the "AI Learning Assistant / Job Readiness Checker / Interview Simulator" showcase strip on the marketing page — three upsells for features most learners never open.
**Borrow:** the syllabus census line (`N lessons · N questions · N labs · ~Xh`) on the CertForge course page and in each module header.

### 2.3 Duolingo

*Read directly: `blog.duolingo.com/how-duolingo-streak-builds-habit/`.*

This is the most useful thing Duolingo publishes, because it publishes the *numbers*.

| Claim | Number |
|---|---|
| Streak-extending animation added | **+1.7%** likelihood of a new learner still being there at day 7 |
| Allowing **two** streak freezes (vs. one) | **+0.38%** daily active learners |
| Learners with a 7-day streak | **3.6× more likely** to complete the course |
| Relative gain math | 2→3 days is a **50%** increase; 200→201 days is **0.5%** — so the feature must *feel* different at different streak lengths |

Duolingo cites a **University of Pennsylvania / UCLA** study showing that **"a little slack"** in goal pursuit is *more* motivating than rigid rules — this is the empirical basis for the Streak Freeze.

**Genuinely good:** the mercy infrastructure. The Streak Freeze and the later "Earn Back" mechanic (lose a streak, recover it by doing extra lessons inside a window) mean a streak is a *contract you can repair*, not a punishment.
**Filler / ethically contested:** guilt notifications. Duolingo's own post-mortems admit that streak-loss shame drives some re-engagement but drives others away entirely. Secondary commentary notes that Duolingo later changed streak survival to **"complete just ONE lesson"**, worth +3.3% D14 — i.e. *lower* the bar, don't punish harder.
**Borrow:** CertForge already has a streak (`queries.js:streak()`), a habit matrix and badges. It has **no freeze and no repair**. Add both. Also: `streak()` already implements the "today not yet active doesn't break the streak" grace rule — good, keep it.

### 2.4 Quizlet

*Read directly: `quizlet.com/features/learn`.*

- **Learn mode turns flashcards into adaptive practice questions**: multiple choice, true/false, *and written*.
- **Adaptive:** *"The more questions you get right, the harder they get, helping you build stronger memory and deeper understanding."* It uses your past study behaviour to identify what's most challenging.
- **Focused sessions** — a Learn session is bounded, not "the whole deck".
- **Active recall**, named explicitly as the method.

**Genuinely good:** the difficulty ladder *within* a session, and the fact that Learn is a finite session.
**Filler:** "94% of students who use Learn or Test say Quizlet helps them get better grades" — a marketing statistic with no denominator.
**Borrow:** CertForge's `/flashcards` renders **every card on one page** with four grade buttons each. There is no session, no due-first ordering, and no adaptive difficulty. This is the single most wasteful page in the app.

### 2.5 Anki

*Read directly: `docs.ankiweb.net/deck-options.html` (the manual, not a marketing page).*

Anki's UX is a scheduling algorithm with a UI bolted on, and the manual is explicit about the UX consequences:

- **Four grades, with defined meanings:** Again / Hard / Good / Easy. Hard is explicitly *not* a fail.
- **Learning steps → graduating interval → easy interval**; a lapse triggers **relearning steps**.
- **Leeches:** a card failed too many times is tagged and eventually suspended — the app prevents one bad card from poisoning a session.
- **Daily limits:** new cards/day and max reviews/day, with the manual's own warning: *"More than one Anki user has excitedly studied hundreds of new cards over the first few days of using the program, and then has become overwhelmed by the reviews required."*
- **The Internal Timer caps recorded answer time at 60 seconds** — *"if you take longer than 60 seconds, Anki assumes you walked away."*
- **Sibling burying** — front/back siblings of the same note are not shown back-to-back.
- **Easy Days** — a per-weekday reduced load.
- **FSRS** (now the default algorithm) replaces SM-2 with a model of memory state: *stability*, *difficulty*, *retrievability*. Desired retention defaults to **90%**; the manual warns that above 97% "the workload can be overwhelming", and that the trade-off is **not linear** — *"to increase your retention by 5 percentage points, we would have to study 35% more frequently."*
- **The Simulator** answers "how many reviews per day will this cost me?" before you commit.
- **Display order matters:** "Due date, then random" is the recommended default; "Due date, then deck" is explicitly *"not generally recommended, as it makes material appear consistently in the same order, which allows the learner to guess the answer based on context, and leads to weaker memories."*

**Genuinely good:** the FSRS Simulator and the "Help Me Decide" retention slider — they let a learner price a scheduling policy *before* living with it.
**Filler:** none. Anki has no marketing surface; that is a feature.
**Borrow:** CertForge's `/flashcards` already has Again/Hard/Good/Easy and `reviewFlashcard()` — but **no leech handling, no daily limit, no due-first queue, no session boundary**. And CertForge's SRS is a hand-rolled SM-2-ish scheduler, not FSRS.

### 2.6 FSRS (`open-spaced-repetition/fsrs4anki`)

*Read directly: the GitHub README and the Anki manual's FSRS section.* **Licence: MIT.**

- Two parts: a **scheduler** (replaces Anki's built-in) and an **optimizer** (fits parameters to *your* review history via machine learning).
- Model: **stability** (how long the memory lasts), **difficulty**, **retrievability** (probability of recall right now).
- **"Optimize" fits parameters to your own history.** The health check warns when you have too few reviews, when you press Hard on a card you forgot, or when you press Again when you actually recalled.
- The maintainer explicitly warns: *"Do not change the parameters manually or copy them from someone else."*
- `awesome-fsrs` curates implementations in many languages, papers, datasets, and simulators.

**Genuinely good:** per-learner parameters + a health check that names the misuse.
**Borrow:** this is the highest-leverage algorithmic upgrade available to CertForge, and it is **MIT**, so it can be vendored directly.

### 2.7 Microsoft Learn (study guide + exam page)

*Read directly: `learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300` and `/az-104`.*

The study guide structure is the de-facto industry standard and CertForge should mirror it exactly:

```
Study guide for Exam SC-300: Microsoft Identity and Access Administrator
├── Skills measured as of October 28, 2026     ← a DATE, not "current"
├── Audience profile
├── Skills at a glance                          ← the weights, as ranges
│   ├── Implement and manage user identities (20–25%)
│   ├── Implement authentication and access management (25–30%)
│   ├── Plan and implement workload identities (20–25%)
│   └── Plan and automate identity governance (20–25%)
├── <Domain> (20–25%)                          ← weight repeated on the domain
│   ├── <Functional group>                      ← ### level
│   │   └── <Objective>                        ← #### level, bullet-list of what's assessed
├── Change log                                  ← what changed vs. the previous version
```

**Genuinely good:** three things, and they are all directly copyable —
1. **Weights as ranges**, because the vendor does not promise a fixed split.
2. **The nested domain → functional group → objective hierarchy.** "Skills at a glance" is the summary; the detail nests three levels down.
3. **The Change log.** A candidate can see that a domain was reweighted and plan accordingly.

**Also verified:** Microsoft's "Exam Readiness Zone" shows videos that each cover *one* skills group and state on the page exactly which group it covers and what percentage of the exam that group represents — e.g. *"Prepare the data (25–30%)"*. The video is bound to the weight.
**Borrow:** CertForge's `exam_domains` table already has `label`, `sections` (JSON array of section keys) and `position` — it has the *structure* for this and lacks only the `weight` and a date-stamped changelog.

### 2.8 ExamTopics

*Read directly: `examtopics.com` home page and exam index.*

- **The homepage is a search box and a vendor list.** Not a marketing funnel. It is a *tool*.
- Organisation: `Popular Exams` → vendor → exam → question set.
- **Exam pages are organised around the questions**, with community discussion attached to each item.
- Monetisation is a "Pro / Unlimited" tier.

**Genuinely good:** the information architecture puts the bank first.
**Filler (and a lesson):** the homepage's "94% said the test questions were almost the same / 97% passed / 98% found the guides effective" trio are unverified self-reported statistics with no denominator. They are the kind of claim CertForge's own `publicExam.js` would refuse to print.
**Borrow:** CertForge already does the vendor→exam→course hierarchy. What ExamTopics has that CertForge does not is a **per-question page with the discussion attached**, so a learner can ask "why is B wrong in the real world?" *at the moment of confusion*. CertForge's `option_reasons` is the static version of this.

### 2.9 ExamSnap

*Read directly: `examsnap.com/certification/category/career/learning-exam-strategy/` and the site nav.*

- Sells a **VCE Simulator** as a separate product — an offline exam-delivery simulator.
- The "Learning & Exam Strategy" category is *methodology content*, and it is unusually good:
  - **"A Better Certification Study Loop: Read, Lab, Test, Review"** — argues that treating reading, labs, practice questions and review as four separate phases is the mistake; the loop must be *cyclical and fast*.
  - **"How to Use Practice Exams Effectively Without Memorizing Questions"** — *"Practice exams are most valuable when they reveal how you think. They are least valuable when repeated exposure teaches you the wording of a question bank faster than it teaches you the underlying objectives."* And: *"One candidate can explain why each correct answer fits, why the alternatives fail, and how the decision changes when a requirement changes. The other recognizes the opening sentence and remembers the answer was 'C.'"*
  - **"How to Review Wrong Answers"** — *"A wrong practice-test answer is valuable only if it changes what you know or how you decide. Simply reading the explanation, nodding, and moving on often creates familiarity without correction."* The method: **reconstruct what you thought → identify the failure type → repair the underlying gap → later verify that the correction transfers to a fresh scenario.**
  - **"Build a Certification Study Plan That Adapts"** — start from the blueprint + a baseline assessment; allocate by *weakness × importance × forgetting*; reassess regularly.

**Genuinely good:** the diagnosis of the two failure modes — *recognising the stem* vs. *deciding from the principles*. That is exactly the distinction CertForge's `option_reasons` data can support, but CertForge never asks the learner to articulate it.
**Borrow:** the four-step wrong-answer review protocol, as a UI.

### 2.10 Certdemy (exam-prep-specific, paid)

*Read directly: `certdemy.com/exams/microsoft-certified-educator-mce-exam`.*

This is the most directly comparable product to CertForge and it is worth studying precisely because it is a *thin* product with a *rich* dashboard. Its free tier is 20 questions; everything else is gated. The observable UI:

| Panel | What it shows |
|---|---|
| Readiness Command Center | **82%** readiness, **84.2%** accuracy, **51s** average pace, **18d** study streak, **73** flagged questions |
| Mock exam performance trend | a time series |
| Category breakdown | Core Concepts **88%**, Scenario Questions **76%**, Final Review **64%** |
| **Risk signals** | Formulas · Timing · Scenarios |
| **Score forecast** | a predicted score |
| AI weak-topic review | *"Final review is limiting the readiness score. Revisit flagged questions before the next timed mock."* |
| **Recommended action** | *"Run a focused drill to strengthen pacing and concept retention."* |
| Exam Pack | A **downloadable printable exam booklet**: *"topic checklists, mock exam prompts, and space to review missed questions"* + exam-day reminders + mock exam checkpoints |
| Practice question UI | "Question 1 of 20", "Select one answer", A–D letter key, **"Check Answer"** then **"→ Next"** — i.e. **one question at a time**, with the answer button separate from the next button |
| Adaptive drills | "Auto-targets your weak spots", "keeps resurfacing weak topics" |
| Focus timer | A **25:00** pomodoro wired into the dashboard |

**Genuinely good:** the *action sentence*. "Final review is limiting the readiness score. Revisit flagged questions before the next timed mock." is a single, specific, executable instruction — the highest-value sentence on the page.
**Filler:** the "Beat Information Overload Guide" bonus, the resume-template upsell, the "extension until you pass" guarantee, and the six-bundle paywall table. That is 60% of the page.
**Borrow:** (a) one-question-at-a-time practice, (b) a **risk-signal** taxonomy that is about *how you will fail* rather than *what you don't know*, (c) a **recommended action** sentence, (d) **average pace per question** as a first-class metric, (e) a printable booklet.

### 2.11 KodeKloud

*Read directly: `kodekloud.com` home page and course cards.*

- **Hours on every card** ("48 Hours", "15 Hours", "8.20 Hours") and **hour totals on every learning path** ("96 Courses · 250 Hours", "12 Courses · 170 Hours").
- **Explicit "Certification Prep" labels** separate prep courses from general courses.
- **Three distinct practice modalities**, clearly named: **Courses** (video + tasks + resources) · **Hands-on Labs** · **Sandbox Environments / Playgrounds** (real AWS/Azure/GCP/Linux, free).
- **"100 Days of Doing, Not Watching"** — a daily commitment framing with a "Start Challenge: Day 1" CTA.
- **Cohorts** (time-boxed, community-supported) and **skill paths** by role.
- Learner testimony repeatedly cites the labs: *"Through all the repetition from the exercises in the course the exam was not even challenging."*

**Genuinely good:** the modality triad and the hour totals. A learner can price the commitment before starting.
**Filler:** the banner/sale carousel, the "October Skillfest" countdown, the sales-team logos.
**Borrow:** CertForge has exactly three modalities available — lesson, lab playbook, question — and should say so explicitly with a census count per modality. Also: **the 50-minute focus block should be advertised as a session contract** ("your next block is 50 minutes, here's the plan") rather than an idle timer.

### 2.12 GitHub Skills

*Read directly: the `skills/getting-started-with-github-copilot` README.*

The README is a *lesson template* and it is extremely disciplined:

```
## Welcome
- Who is this for
- What you'll learn
- What you'll build
- Prerequisites
- How long              ← "This exercise takes less than one hour to complete."
## In this exercise you will:
1. Use a preconfigured Codespace to run VS Code in your browser.
2. Learn different interaction options ...
3. Use Copilot to summarize and review your pull request.
## How to start this exercise
```

**Genuinely good:** the "What you'll build" slot. It converts an abstract skill into a concrete artefact, and it tells the learner the outcome *before* the content. The numbered "In this exercise you will" list is a contract of three moves.
**The CTA is the whole product:** one button — *Copy the exercise to your account*. The friction of starting is a single click.
**Filler:** almost none.
**Borrow:** CertForge lessons should carry a one-line "What you'll be able to do" at the top, and a three-item "In this lesson you will" list. CertForge's `lessons.overview` is a *description of the topic*; it should be an *outcome statement*.

### 2.13 Exercism

*Read directly: `exercism.org/tracks`.*

- **85 language tracks**, each with **concept exercises** (introduce one idea, short) and **practice exercises** (combine them).
- **Mentorship** is the product: you submit, a human reviews your solution, you respond.
- A **Journey** page that shows your progression through the track.
- A GitHub Syncer so your solutions live in your own repo.

**Genuinely good:** the concept/practice split is the textbook answer to "worked examples vs. problem-based learning" — *concept first (a guided worked example), then practice (open problem)*, in that order, in every track.
**Filler:** the "Exercism for Teams / Research / Perks" navigation — for an individual learner, 60% of the header is irrelevant.
**Borrow:** CertForge's lesson sequence already separates "Concepts: X" from "Scenario practice: X" lessons (visible in the `aws-ai-practitioner` curriculum). Make that a *labelled* distinction in the UI, because it changes what the learner should do.

### 2.14 Pluralsight / Acloud Guru **[secondary]**

- **Skill IQ**: a 20-question, time-boxed assessment you can take *before* a course to benchmark, and *after* to prove gain. Questions are not all the same difficulty; the result report tells you which path to take next.
- **Role IQ**: the same idea at the job-role level (e.g. "AWS Solution Architect" = a bundle of Skill IQs).
- **Learning paths** organised by role, not by product.
- **Hands-on Labs** with a browser IDE and terminal, or a temporary real AWS account.
- **Channels** as curated playlists mixing courses, paths, assessments and labs.
- Acloud Guru is now the Pluralsight "Cloud+" tier, sold as "A Cloud Guru courses and labs".

**Genuinely good:** the pre-assessment. "Benchmark where you stand *before* you start, so you don't spend 8 hours on what you already know" is a real, measurable saving — and it is the thing a certification candidate most wants (they need to know which domains to buy hours for).
**Filler:** the "Iris AI assistant throughout the learning journey" pitch.
**Borrow:** CertForge should offer a **baseline exam** before the study plan, and a **post-exam** on the same question set, so "readiness" is a delta rather than an assertion.

### 2.15 LinkedIn Learning **[secondary]**

- Courses split into **short chapters**; a **knowledge check** at the end of each chapter.
- **In-video quizzes**: multiple-choice pop-ups at key moments; answering wrong *sends you back to the relevant video section* before you can continue.
- **Downloadable exercise files** so you practise with the same material used in the lesson.
- **Searchable full transcripts** so you can jump to a section instead of rewatching.
- **Learning paths** ending in a **Skill Assessment** linked to your LinkedIn profile.

**Genuinely good:** the rewind-on-wrong-answer behaviour, and the searchable transcript.
**Filler:** none really — the product is tight.
**Borrow:** the rewind behaviour maps directly onto CertForge: *a wrong answer on the lesson quiz should link to the specific lesson section that teaches it* — which `questionTopics()` already does, but only at `/lessons/:id#content` (the top of the content), not at the specific heading.

### 2.16 Udemy **[secondary]**

- **Course content** is a hierarchical outline: *sections → lectures*, with per-course totals ("1 section • 17 lectures • 1h 12m total length").
- Free preview lecture; quizzes and practice tests are instructor-authored attachments.
- Certificate of completion gated behind a "watch ≥X% of lectures" rule.

**Genuinely good:** the visible, collapsible course outline with a total-length headline. The learner can see the shape of the whole thing before paying.
**Filler:** the discount carousel, the instructor-upsell, the "this course is trending" strip.
**Borrow:** CertForge already has the outline on the course page; add per-module **time totals** and a **"complete the modules below this"** affordance.

### 2.17 Brilliant **[secondary]**

- Pure **interactive, visual, learn-by-doing**: you manipulate the concept directly; nothing is a lecture.
- Concept → interactive exploration → check → next concept. No video at all.
- Difficulty is calibrated so that "it clicks" rather than "it clicks and you got it right".

**Genuinely good:** zero video. It proves the point that the *medium* is not the pedagogy.
**Filler / not applicable:** it has no content depth for certification material and no exam alignment.
**Borrow:** the *pattern* — each lesson's first interaction should require the learner to *do* something (name the cmdlet, pick the conditional-access policy, order the steps) before they read the explanation. This is the cheapest way to add retrieval practice to a text lesson.

### 2.18 TryHackMe **[secondary]**

*(Direct fetch was blocked with HTTP 429; the description below is assembled from walkthrough write-ups and the platform's own help centre landing page, and is marked accordingly in Section 7.)*

- **Rooms** are divided into **Tasks**; each task has a **question with an answer box**, and a **"No answer needed"** option for tasks that are pure instruction.
- **Hints** are available per task, usually tiered, and cost points.
- An in-browser **AttackBox** for hands-on work; deployed machines for the ones you need to attack.
- **Debrief** sections at the end of tasks and rooms, marked "Click to complete".
- Progress is **points-based**, with a points-badges mechanic on task completion.

**Genuinely good:** the "No answer needed" option. It lets the platform distinguish *demonstration* from *assessment*, so a task can be a guided walkthrough without forcing the learner to invent a token answer.
**Filler:** the points-badges layer is pure extrinsic motivation layered on top of a task list that was already ordered.
**Borrow:** the "No answer needed" affordance for the Lab playbook panel — a learner who runs the lab should be able to mark it done without typing a fake answer.

### 2.19 Cross-platform summary table

| Platform | Lesson unit | Progress shown as | Practice woven in | Video | "Next action" | Motivation | Best idea to steal |
|---|---|---|---|---|---|---|---|
| Coursera | Module + item census | Module hours, % | Peer review, discussions, assignments | One item among many | Numbered module list | Certificate, social | **Item census + module hours** |
| Codecademy | Concept chunk | Syllabus census, hours | Project + quiz per concept | Minor | "Next goal within reach" | Certificate | **Syllabus census line** |
| Duolingo | One micro-activity | Streak, daily goal | Embedded in the activity | None | Single CTA | Streak + freeze | **Mercy mechanic** |
| Quizlet | Flashcard set | Learn session progress | Adaptive Learn mode | None | Bounded session | Streak, mastery | **Adaptive difficulty in-session** |
| Anki | Single card | Interval, due count | *Is* the practice | None | Next due card | Streak, custom | **Simulator + leeches + daily limits** |
| FSRS | Single card | Stability/retrievability | *Is* the practice | None | Next due card | Custom params | **Per-learner parameters + health check** |
| Microsoft Learn | Study-guide objective | Domain weights | Practice tests, readiness zone | Weight-bound videos | Objective tree | Credential | **Weights as ranges + change log** |
| ExamTopics | Question bank | Attempts, discussions | *Is* the product | None | Next exam | Pro tier | **Bank-first IA** |
| ExamSnap | Exam simulator | Score, attempts | Full mock exams | — | — | — | **Wrong-answer review protocol** |
| Certdemy | Question bank + dashboard | Readiness %, pace, flagged | One-at-a-time, adaptive drills | — | **Recommended action sentence** | Streak, badges | **Risk signals + average pace** |
| KodeKloud | Course + labs + sandbox | Hours everywhere | Modality triad | Yes | "Start Challenge: Day 1" | Cohorts | **Modality census + hour totals** |
| GitHub Skills | One exercise | Checklist of 3 | The exercise itself | Guided | One CTA | — | **"What you'll build" + 3-item contract** |
| Exercism | Concept then practice | Journey/progress | Every exercise | None | Next exercise | Mentorship | **Concept→practice ordering** |
| Pluralsight | Path + skill | Skill IQ / Role IQ | Labs + assessments | Yes | "Suggested path" | Certification | **Pre-baseline assessment** |
| Brilliant | Interactive concept | Concept progress | *Is* the lesson | None | Next concept | — | **Do before you read** |
| TryHackMe | Room → Task | Points, badges | Task answers | — | Next task | Points | **"No answer needed"** |

---

## 3. Making every click and scroll earn its place

### 3.1 Progressive disclosure and information chunking

**Evidence.** Chunking is a core CLT mechanism: working memory holds roughly 4 chunks (Miller) or ~4 (Cowan), and instructional design that exceeds it forces the learner to offload onto external notes. Mayer's **coherence principle** is the design corollary — *exclude extraneous material* — and its **signalling principle** says the cues that matter should be visually prominent.

**Applied to CertForge's lesson page, the page currently loads ~5 distinct panel types before the learner has made a single decision** (overview, content, checklist, walkthrough, lab playbook, interview prep, knowledge check, reference, related questions). Each panel is a separate retrieval context. A learner who wants "the one thing that matters" must scroll ~2,000px to find the knowledge check, which is the *only* item with feedback attached.

**Design consequence.** The lesson page should have **three** visible tiers, not nine:
1. **Tier 1 (above the fold):** what this lesson is, what you will be able to do, and the single next action.
2. **Tier 2 (the body):** the content, chunked under its own headings.
3. **Tier 3 (below):** everything optional — video, lab, interview, reference, related questions — collapsed behind a labelled disclosure that says what is inside ("Walkthrough — 12 min video", "Interview prep — 6 questions").

This is *not* "hide everything". It is **progressive disclosure with a preview of the content's size**, which is what Codecademy (chapter + count) and GitHub Skills (three-item contract) both do.

**What earns its place on the lesson page:** the content (that *is* the lesson), the knowledge check (that *is* the feedback), the next action, and the notes field (that *is* the learner's own artefact). The video, the lab, the interview bank and the external doc are **reference**, and reference should be one click away, not four scroll lengths.

### 3.2 Cognitive load theory applied to the lesson page

**Evidence.** Sweller's CLT (1988) splits load into three kinds:
- **Intrinsic** — the difficulty of the material itself. Cannot be removed; must be *managed* by sequencing and scaffolding.
- **Extraneous** — effort burned on navigation, layout, hunting for the next thing. **Eliminate it.**
- **Germane** — effort that builds a schema. **Maximise it by freeing capacity.**

Three specific CLT findings matter here:
- **Goal-free effect (Ayres 1993)** and **worked example effect (Sweller & Cooper 1985)**: removing the search for a solution strategy is what produces learning, because means-ends analysis is working-memory hungry and does not build schemas.
- **Guidance effect (Tarmizi & Sweller 1988)**: guidance during problem solving reduces extraneous load and improves learning.
- **Element interactivity**: the more interacting elements a problem has, the more working memory it consumes — and **the testing effect then fails to appear** (Leahy, Hanham & Sweller 2015: *"High element interactivity information during problem solving may lead to failure to obtain the testing effect"*).

**Applied to CertForge, load by panel:**

| Panel | Load type | Verdict |
|---|---|---|
| `#overview` + `#content` prose | Intrinsic (the material) | Keep, chunk it |
| Checklist (`.task-list`) | Extraneous if it duplicates the content; germane if it is a *procedure* the learner must perform | Currently duplicates. Make it a lab procedure, not a restatement |
| Walkthrough video | Extraneous **if** it repeats the prose; germane if it shows something the prose cannot | Reorder so the video is *after* the prose and framed as "see it done" |
| Lab playbook | Germane (procedural) — but only 29 exist | Keep the slot, fill it |
| Interview prep | Germane (retrieval) | Keep, but move it **above** the video |
| Knowledge check | Germane (retrieval + feedback) | **Move it up.** It is the most valuable thing on the page and it is last |
| Reference link | Extraneous if the prose is complete | Collapse |
| Related questions | **Pure extraneous** — no link, no action (D4) | Cut or make actionable |
| Focus block timer (sidebar) | Extraneous on this page (D8) | Cut from the lesson; keep on Today |
| Watched-% slider | Extraneous — nobody self-reports video watching | Cut or automate from the iframe |
| My notes | Germane (externalisation) | Keep, and put it near the content, not under a timer |

**Design consequence:** *the knowledge check and the retrieval prompt belong immediately after the content they test — not after a video, a lab and an interview bank.* This is both the CLT argument (germane load) and the retrieval-practice argument (Section 3.4).

### 3.3 Worked examples vs. problem-based learning — and when each wins

**Evidence.**
- **Sweller & Cooper (1985)**: replacing practice problems with worked-example counterparts produced **higher learning gains**; learners given problems to solve took **almost six times longer** and made **more errors**.
- **MIT Teaching + Learning Lab**: worked examples are *"particularly effective for novice learners, who may experience high levels of cognitive load when learning new concepts and procedures simultaneously"* and are *"more efficient and effective for initial skill acquisition compared to problem solving."*
- **The multiplier:** *"when implemented with features that get students to actively study the solutions, the worked example effect nearly doubles"* (Hattie 2009). Self-explanation is the mechanism.
- **The caveats:** excessive worked examples can produce *"a rigid problem-solving template that possibly inhibits more creative and novel problem-solving"* (Smith et al. 1993); designing high-quality worked examples is hard, and *"if these require integration of multiple information sources, it could lead to a higher extraneous cognitive load."*
- **Faded worked examples** (Renkl & Atkinson) are the standard bridge: full worked example → partially completed example → completion problem → independent problem.
- **The generation effect** is real for low-element-interactivity material, but **is reduced in novices** (Leahy et al. 2015; van Gog & Sweller 2015) — there is no schema to generate from.

**So which wins for certification prep?** Certification exams are *decision* questions with high element interactivity ("You must choose a conditional access policy that satisfies MFA, blocks legacy auth, and scopes to a pilot group"). That is the exact condition under which **problem-based learning beats worked examples** — but only *after* the learner has the schemas.

**The answer is a sequence, not a choice:**

| Learner state | Format | Why |
|---|---|---|
| No schema for the concept | **Worked example** — full, step-by-step, with self-explanation prompt | Sweller & Cooper: problem solving without a schema is trial-and-error, costs 6× the time and yields less |
| Schema forming | **Faded worked example** — the same example with one step blanked | Renkl/Atkinson bridge; keeps germane load high without going cold |
| Schema present | **Problem-based** — an exam-style question | Now the learner can build schema and the testing effect can appear (Leahy et al.) |
| Ready for the exam | **Interleaved mix** — questions from several domains, unannounced | Rohrer et al. 2015; see 3.4 |

**What CertForge has today, and the gap.** The lesson `content` prose *is* a worked example in places — `sc-300.json` lessons literally have a `## The mental model` section ("Think of the tenant as a building. Roles are keys…"), which is exactly the right schema-scaffolding move. **But there is no faded step and no problem in the same lesson.** The learner reads a worked example, then clicks a link to a *separate* quiz page that asks 5 questions. The two are separated by a page transition, and the quiz never says "this question is about the mental model you just read".

**Recommendation (R-FADED):** in the lesson body, immediately after each `## The mental model` / worked-example block, insert a **one-question "check yourself"** — the same concept, one step withheld, with the answer collapsed behind a disclosure. Then the full quiz at the end stays as the *interleaved* assessment. This is a content-pipeline change (one new field on the lesson JSON) plus one component.

### 3.4 Retrieval practice, spaced repetition, interleaving — and why a quiz right after a lesson matters

**Evidence — retrieval practice (the testing effect).**
- Roediger & Karpicke (2006): *"Test-enhanced learning: Taking memory tests improves long-term retention."*
- Butler (2010): *"Repeated testing produces superior transfer of learning relative to repeated studying."* — transfer, not just recall.
- Karpicke & Grimaldi (2012) and Karpicke & Aue (2015): the effect survives **complex** materials, which is what certification questions are.
- Carpenter & DeLosh (2006): *"Impoverished cue support enhances subsequent retention"* — the learner must retrieve from a *weaker* cue than the original material provided.
- **The crucial caveat:** van Gog & Sweller (2015) — *"the testing effect decreases or even disappears as the complexity of learning materials increases."* And Leahy et al. (2015): with high element interactivity, the testing effect may fail to appear at all.

**Implication:** on a *complex* certification question, a quiz immediately after the lesson is **less** effective at producing the testing effect than a quiz after simpler material. Which means:

> **Two quizzes, not one.** A low-complexity retrieval check right after the lesson (where the testing effect *does* fire) and the exam-style question set later (where you are building exam judgement, which is the real goal anyway).

**Evidence — spacing.** Cepeda et al. (2008): optimal spacing gap is roughly **10–20% of the intended retention delay**. A learner targeting a 90-day horizon should review at ~9–18 day gaps. Anki's FSRS models this properly with *stability* and *retrievability*.

**Evidence — interleaving.**
- Rohrer & Taylor (2007): students who learned *which formula to apply* made **more errors choosing the formula**, not fewer; shuffling the practice fixed it.
- Rohrer, Dedrick & Stershic (2015): year-8 students, 9 weeks of interleaved vs. blocked math practice, **unannounced test two weeks later** → interleaved scored higher.
- Taylor & Rohrer (2010) report interleaving roughly **doubled** test scores (secondary).
- **The important qualifier** (Firth et al. 2021, *Behavioural Sciences* 15:662): **interleaving wins when the learner is memorising and loses when the learner is discovering a rule.** *"When memorizing, interleaving tends to be more effective than blocking; when trying to find a rule, blocking tends to be more effective."*
- **Hybrid schedules** are recommended: blocked practice first to build the initial association, then interleaved practice to strengthen discrimination (Rohrer 2009; Pan et al. 2019).
- **Blocked practice also produces mind-wandering and an illusion of mastery** (Metcalfe & Xu 2016) — practice feels easier and feels more effective while the benefit does not transfer.
- Learner perception is a barrier: students rate interleaved practice as *less effective, less preferable, more time-consuming and more difficult* than blocked (Rohrer et al.). You have to *tell* them it works.

**What CertForge has today.**
- ✅ Spacing: `/flashcards` with `reviewFlashcard(user.id, card.id, grade)` — a real SRS with Again/Hard/Good/Easy.
- ✅ Interleaving: **partially** — `drawPracticeQuestions()` draws a difficulty-balanced mix across the *whole exam pool*, so it *is* cross-domain. But it does not mix *within* a lesson, and it does not report that it is interleaving.
- ❌ Retrieval practice immediately after the lesson: **absent** (D14).
- ❌ The testing-effect caveat is not respected: the only quiz is the complex exam-style one.
- ❌ "Illusion of mastery" is not countered: the lesson quiz is **the same questions every time** (`lessonQuestions(lesson.id)` — the code comment says so explicitly). Repeated exposure to a fixed set teaches the wording, which is precisely the ExamSnap failure mode.

**Recommendation (R-INTERLEAVE):** the *second* attempt at a lesson quiz should draw from a **larger, shuffled, interleaved pool** for that lesson plus adjacent lessons, and the UI should say so. CertForge already has `question_seen` and a shuffled draw function; the lesson quiz simply doesn't use them.

### 3.5 Mastery learning, feedback quality, formative assessment

**Evidence.**
- **Bloom (1968), "Learning for Mastery"**: with time and good support, 90–95% of learners can master the content. The mechanism is a *formative* test, immediate feedback, and re-teaching the not-yet-mastered subset — *before* moving on.
- Standard criterion is **80–90% mastery** on a unit test; the "time-achievement equality dilemma" (everyone masters, but takes different time) is the known cost.
- Higher mastery thresholds produce larger exam-performance gains, and **targeted feedback** closes specific misconceptions (Wikipedia's summary of the mastery-learning literature).
- Formative assessment also **reduces the number of formative attempts** over time — students become more efficient at learning.

**Feedback quality.** The literature on formative assessment is consistent that the *corrective* content of feedback matters more than the marking:
- It must be **immediate** (NN/g heuristic 1: *"Present feedback to the user as quickly as possible, ideally, immediately"*).
- It must be **specific to the error**, not to the topic.
- It must come with a **repair action**.

**What CertForge has today — and this is a strength worth building on.**
- ✅ Per-option reasons for **99.8%** of questions (`option_reasons`), rendered by `reviewOptions()`.
- ✅ Immediate (server-side, single round trip).
- ✅ Specific — per option, not per question.
- ✅ A repair action — "Topics to review" links to `/lessons/:id#content`.
- ✅ A mastery threshold exists: `getPrefs(user.id).auto_complete && pct >= 80` gates auto-completion, and every quiz uses a **70%** pass mark (`quiz.js:123`, `practice.js:200`, `exam.js:268`).

**The gap — and it is the interesting one.** CertForge has *the data* and *the threshold* but has **no mastery loop**. The learner scores 4/5, sees the reason for the one wrong option, and then… the quiz page ends with "Retake" and "Back to lesson". The same five questions come back. Nothing says "you are 1 question short of mastery on this objective; here is the one thing to fix".

**Recommendation (R-MASTERY):** make the quiz review page a **mastery gate**, not a scorecard:
- Show the **objective/domain** each question belongs to (`questionTopics()` already returns `domainLabel`).
- Show **per-objective mastery**, not just a total.
- If the score is below the threshold, the primary CTA is **"Review the X you missed"** (already half-built: `review-cta`), not "Retake".
- If the score is above the threshold, the primary CTA is **"Next: <the next thing>"**.
- Offer a **"test me on this again, from a different set"** option (R-INTERLEAVE).

### 3.6 Dual coding — and the actual cost/benefit of adding a diagram

**Evidence.**
- **Paivio's dual coding theory**: verbal and visual codes are separate subsystems; learning is better when both are used, because referential connections between them are built, and *"when one memory trace is lost, the other remains and is accessible."*
- **Mayer's multimedia principle**: people learn better from words *and* pictures than from words alone.
- **Spatial contiguity effect**: *"Students learn more deeply when corresponding pictures and printed words are placed near rather than far from each other on the page or screen."* — this is the single most actionable finding for CertForge.
- **Redundancy effect**: learners do *worse* from animation + narration + on-screen text. **Do not transcribe a video into the page next to the video.**
- **Coherence principle**: exclude extraneous material. Simple diagrams beat rich ones.
- **Image principle**: illustrations must be *purposeful*; decorative images are ignored.
- **Split-attention effect**: a diagram separated from its explanatory text forces the learner to mentally integrate them — this is the cost side of the coin.

**The cost/benefit, honestly.**
| Adding a diagram… | Gain | Cost |
|---|---|---|
| A labelled architecture/flow diagram for a lesson with no visual anchor | High: dual coding + spatial contiguity + schema building | Authoring time (CertForge already has `tools/make-diagrams.mjs`) |
| A decorative icon next to a heading | **Negative** — redundancy + coherence violation | Small |
| A screenshot of a portal UI | Medium-high, if annotated with the *specific* control that matters | Authoring + going stale |
| A second diagram restating the prose in another form | **Negative** — redundancy | Small |

**The rule:** a diagram earns its place only if it makes something *spatial* that the text makes sequential — an architecture, a request flow, a decision tree, a before/after state. CertForge's `sc-300.json` prose already does this in words ("Think of the tenant as a building…"); a **diagram of that building** (roles as keys, administrative units as floors, domains as the address) is exactly the dual-coded version of the same schema, and the `## The mental model` section is the correct anchor for it.

**The rule for the video:** do not auto-transcribe. But **do** provide a transcript *instead of* the video for learners who prefer text, and put the transcript *near* the video, not in a separate tab two clicks away. And provide a static text alternative to any diagram (WCAG 1.1.1 and 1.2.3).

### 3.7 The "next action" principle

**Evidence.** NN/g heuristic 1, *Visibility of System Status*: *"The design should always keep users informed about what is going on… When users know the current system status, they learn the outcome of their prior interactions and determine next steps."* Heuristic 8, *Aesthetic and Minimalist Design*: *"Every extra unit of information in an interface competes with the relevant units of information."* Heuristic 6, *Recognition Rather than Recall*: the user should not have to remember information from one part of the interface to use another part.

**What CertForge has.** `queries.js:nextSession()` returns up to 3 steps with a `reason`, and the Today page renders a "Start now" panel with **"Start lesson"** (primary), **"Open step 2"** (ghost) and **"Browse library"** (ghost). `nextLessonCard()` at the bottom of the lesson does the same at the end of a lesson. `sessionCountdown()` names the next session. This is genuinely good — the problem is that **the lesson page itself has no persistent "next action"**, and the "Start now" panel has *three* CTAs where the evidence says one.

**The problem in practice.** A learner who opens a lesson and gets distracted faces no single obvious continuation. The bottom of the page offers three things (next lesson, related questions, reference) and the sidebar offers three more (timer, complete, notes). A learner who wants to keep going has to choose among six. The single next action is *"take the 3-question knowledge check"* and it is at the bottom of a long scroll.

### 3.8 Habit loops, streaks, and the ethics of gamification in paid education

**Evidence.**
- Habit formation: repeating an action in a consistent context makes it feel automatic (Lally et al. 2010, cited by Duolingo).
- Duolingo's own published numbers (§2.3): +1.7% D7 from streak animation, +0.38% DAU from a second freeze, 3.6× course completion at a 7-day streak.
- **Mercy beats rigidity**: the UPenn/UCLA study Duolingo cites found that *"offering people a little 'slack' as they pursue their goals can actually be more motivating than having a rigid set of rules."*
- **Self-determination theory** (Deci & Ryan): autonomy, competence, relatedness. Overjustification — paying for points you did not earn — degrades intrinsic motivation.
- **The persuasion ethics line**: gamification that manipulates via shame, loss aversion or sunk cost is dark-pattern territory; gamification that provides *feedback and structure* is a scaffold.

**Where CertForge is, honestly.**
- ✅ `streak(user.id)` already implements the "today is not yet active, don't break the streak" grace rule.
- ✅ `habitMatrixHtml()` lets the learner **self-check-in** — the learner owns the record, not the app.
- ✅ `badgeGrid()` has 10 badges with plain descriptions; `streak-7`, `streak-50`, `questions-100`… are **mastery proxies**, not vanity metrics.
- ⚠️ `sessionCountdown()` shows *"Next study session — tomorrow 09:00"* with a live ticking `h m` counter. That is a **manufactured deadline the learner never agreed to**, and it counts down in real time. It is the exact "loss aversion / guilt" mechanic Duolingo's own post-mortems had to walk back.
- ⚠️ `focusTimer()` is a 50-minute pomodoro with a "Stop & log" button. Combined with `sessionCountdown()` and the habit matrix, the Today page has **three** separate time-pressure widgets. That is not scaffolding; it is ambient pressure, and it targets exactly the learner who is already behind.
- ✅ `passingComparison()` shows your average against the pass mark — competence feedback, not punishment.

**Recommendation (R-GAMIFY):** delete `sessionCountdown()` from the Today page. Keep the streak, keep the habit matrix, keep the badges. Add a **streak freeze / "catch up" affordance** (Duolingo's Earn-Back), and replace the countdown with a **neutral, learner-set** statement: *"You have studied 3 of 5 days this week."* No clock, no implied failure.

**The ethics test to apply to every new mechanic:** *does this tell the learner something true about their own progress (competence), or does it tell them they are failing (guilt)?* CertForge should only ship the first kind.

### 3.9 Readability, typography and scanning a technical page

**Evidence.**
- Optimal line length for continuous reading is generally cited as **45–75 characters**, with **~90** the outer bound; Baymard/typography guidance for web body text commonly lands at **60–80 characters**.
- WCAG 1.4.8 *Visual Presentation* (AAA) suggests a minimum of **80 characters per line** as an upper bound for readability, but that is an upper bound on width, not a target.
- WCAG 1.4.12 *Text Spacing* (AA, WCAG 2.1+) requires no loss of content when the user overrides line-height to 1.5×, paragraph spacing to 2×, letter-spacing to 0.12em and word-spacing to 0.16em. CertForge's `pre.code` blocks and any `white-space: nowrap` will break this.
- WCAG 1.4.10 *Reflow* (AA) requires content to reflow to **320 CSS px** without two-dimensional scrolling.
- Base font size below 16px reduces legibility for older readers, which is a large share of the certification audience.

**What CertForge does today (measured from `styles.css`):**

| Property | Value | Assessment |
|---|---|---|
| `html, body` font-size | **15px** | Below the 16px comfort floor for a reading-heavy audience |
| `html, body` line-height | **1.6** | Good |
| `.page` max-width | 1180px | Fine for a dashboard, too wide for prose |
| `.lesson-layout` | `minmax(0,1fr) 300px` | Fine |
| `.prose` | **no max-width** | **Fails: ~105–115 characters per line** |
| `.page-head .muted` | `max-width: 64ch` | Good — proof the author already knows the rule, just didn't apply it to `.prose` |
| `.lead` | `max-width: 62ch` | Good |
| `pre.code` | `overflow-x: auto` | Good for 1.4.10, but check 1.4.12 |
| `.lesson-nav a` | `white-space: nowrap` + ellipsis | Truncates lesson titles — titles are often long ("Section 4.2: …"), so learners see indistinguishable prefixes |

**Recommendation (R-READ):** `.prose { max-width: 72ch; }`, body `font-size: 16px`, and allow `.lesson-nav a` to wrap to two lines with `-webkit-line-clamp: 2` instead of truncating. Also: `.lesson-nav` prev/next labels currently use the raw lesson title — a title like *"Section 4.2: Hybrid Identity Sync (Entra Connect Sync vs. Cloud Sync) & IdFix"* is both too long and uses a section-numbering scheme that assumes the course outline, not the task. **Label the buttons by action** ("← Previous lesson", "Next lesson →") with the title beneath.

### 3.10 Accessibility (WCAG 2.2 AA)

**The criteria that matter for CertForge, from the W3C WCAG 2.2 Quick Reference:**

| SC | Level | CertForge status |
|---|---|---|
| 1.1.1 Non-text Content | A | ⚠️ Diagrams need alt text; the YouTube iframe has `title="Lesson video"` (generic) — needs the lesson title |
| 1.2.2 Captions (Prerecorded) | A | ❌ No captions control on the YouTube embed |
| 1.3.1 Info and Relationships | A | ✅ `fieldset`/`legend`, `nav`/`main`/`aside`, `ol`/`ul`, `h1–h3`, `role="progressbar"`, `aria-valuenow` |
| 1.3.3 Sensory Characteristics | A | ⚠️ `.option-key` letters (A/B/C/D) are the only reference to options — a screen-reader user hears "Option A" via `aria-label`, good; but the flag button uses "⚑" with `aria-label`, also good |
| 1.4.1 Use of Color | A | ✅ `catalog.js` deliberately pairs the vendor dot with the vendor name; `.review-item.is-correct` uses a coloured left border **plus** a "Correct"/"Incorrect" text badge |
| 1.4.3 Contrast (Minimum) | AA | ⚠️ Must be checked per theme — there are **13 theme blocks** in `styles.css` (light, dark, high-contrast, sepia, …) and `tools/fix-accent-contrast.mjs` exists, so contrast has been worked on; verify all 13 |
| 1.4.10 Reflow | AA | ⚠️ `pre.code` scrolls horizontally by design; that is allowed for "parts of content which require two-dimensional layout for usage or meaning", but the *page* must not scroll |
| 1.4.11 Non-text Contrast | AA | ⚠️ `.palette-cell` borders, `.option` borders |
| **1.4.12 Text Spacing** | AA | ⚠️ Needs a check — `pre.code` and `white-space: nowrap` on `.lesson-nav a` are the likely failures |
| 2.1.1 Keyboard | A | ✅ all controls are real elements |
| 2.1.2 No Keyboard Trap | A | ✅ nothing traps focus |
| 2.4.1 Bypass Blocks | A | ✅ `.skip-link` → `#main-content` |
| 2.4.3 Focus Order | A | ✅ DOM order matches visual order (`.lesson-layout` is grid but children are in source order) |
| **2.4.7 Focus Visible** | AA | ✅ `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }` — **but** `input:focus { outline: none; … }` has higher specificity (0-1-1 vs 0-1-0) and wins on inputs. Focus is still visible via `border-color: var(--accent)` + `box-shadow: 0 0 0 3px var(--accent-soft)`, so the criterion is met — but see 2.4.13 below |
| 2.4.11 Focus Not Obscured (Min.) | AA | ❌ **FAIL** — `scrollIntoView({block:'start'})` puts the focused question under the sticky `.topbar` (60px) and `.quiz-sticky-header`. See D7 |
| **2.4.13 Focus Appearance** | AA | ⚠️ **New in WCAG 2.2.** Requires a focus indicator of sufficient *area* and *contrast*. A 2px accent outline meets the minimum shape, but the `box-shadow: 0 0 0 3px var(--accent-soft)` used on inputs is a *soft* ring — it must be checked against the 2.4.13 area/contrast requirement, which a low-contrast soft halo may fail |
| 2.5.3 Label in Name | A | ✅ `aria-label="Option A"` matches the visible "A" |
| 2.5.7 Dragging Movements | AA | ✅ no drag interactions |
| **2.5.8 Target Size (Minimum)** | AA | ⚠️ `.palette-cell` is **32×32px** on mobile (`.palette-cell { width:32px; height:32px }` at ≤600px). 32×32 clears the 24×24 AA floor, so this **passes AA** — but a 44px target is the practical floor for thumbs |
| 3.2.6 Consistent Help | AA | ✅ the sidebar nav order is identical on every page |
| 4.1.3 Status Messages | AA | ✅ `aria-live="polite"` region in the layout; `#notesStatus`, `#taskSummary` are `role="status"` |
| 2.3.3 Animation from Interactions | AAA | ✅ `prefers-reduced-motion` block present |

**Two concrete accessibility defects to fix:**
1. **Focus obscured by sticky chrome** (D7) — `scroll-margin-top` on the question targets fixes it in one line of CSS: `.quiz-form .question { scroll-margin-top: 5rem; }`.
2. **No captions/transcript for the video.** YouTube iframes support `cc_load_policy=1`; and a text transcript near the video satisfies 1.2.2/1.2.3 for prerecorded video. CertForge already stores `lesson.video_url` — the transcript can be a new lesson field.

---

## 4. The exam-prep-specific problems

### 4.1 The "skills measured" list and weightings

**How the good products do it.** Microsoft's study guide is the template (§2.7): a **dated** "Skills measured as of <date>", an **Audience profile**, a **"Skills at a glance"** block with **weight ranges**, then the **domain → functional group → objective** tree, then a **change log**.

**How CertForge does it.** `publicExam.js:skillsMeasured()` renders:

```
Skills measured
The domains this exam covers, using the vendor's own names.
• SC-300: User & Hybrid IDs
• SC-300: Auth & Cond. Access
• SC-300: Workload IDs & Apps
• SC-300: ID Governance & Logs
```

Four problems:
1. **No weights.** `exam_domains.weight` is `NULL` on every row.
2. **The labels are CertForge's internal names**, not the vendor's. "SC-300: User & Hybrid IDs" is not Microsoft's domain name ("Implement and manage user identities"). The code comment says "using the vendor's own names" — but they are not. Microsoft's SC-300 domains are *Implement and manage user identities*, *Implement authentication and access management*, *Plan and implement workload identities*, *Plan and automate identity governance*.
3. **No date.** The vendor's skills change. Microsoft's own pages are dated ("as of October 28, 2026") precisely because they change.
4. **The weights exist elsewhere in the app and are not surfaced.** The `aws-ai-practitioner` curriculum module titles literally read *"1. AI/ML concepts (20% (Domain weights vary))"* and the module summary reads *"Domain objectives for AI/ML concepts at weight 20% (Domain weights vary)."* The number is in the content; it just never reaches the "Skills measured" panel.

**What good exam-prep does with weights beyond display:**
- **Budget.** Weights tell a candidate how many hours to buy per domain. Certdemy's "Beat Information Overload Guide" sells exactly this insight (focus on the ~17% of topics that decide pass/fail).
- **Scoring.** A weighted score ("you are 6 questions short of passing, and 4 of them are in Conditional Access") is actionable; a flat 68% is not.
- **Allocation of a fixed mock.** A mock exam should be *built* to the blueprint — 25–30% of questions from domain 2, etc. CertForge's practice draw (`drawPracticeQuestions`) balances by **difficulty**, not by **domain weight**. That is a real mismatch with how the real exam is constructed.
- **Simulation.** A CBT mock that does not match the blueprint teaches the wrong pacing.

### 4.2 Question explanations and distractor analysis

**How the good ones do it.** The peak is Certdemy's testimonials: *"The explanations were most useful because they showed why the tempting distractors did not fit."* ExamSnap's method: *"reconstruct what you thought, identify the failure type, repair the underlying gap, and later verify that the correction transfers to a fresh scenario."* ExamTopics attaches community discussion to the individual question.

**How CertForge does it.** `views.js:reviewOptions()` is, structurally, the best implementation in the market:

```js
const reasons = Array.isArray(answer.optionReasons) && answer.optionReasons.length === options.length
  ? answer.optionReasons : null;
// per option: <li class="is-answer|is-chosen">…<div class="option-why">…</div></li>
```

99.8% coverage, per option, including the correct one. **The data and the renderer are both excellent. The framing is missing.**

What's missing:
1. **No heading.** The learner sees four `.option-why` notes with no label. They are not told they are looking at distractor analysis.
2. **No grouping.** The correct answer's reason and the three distractors' reasons are visually identical apart from a 2px border tint. There is no "Why the other options are wrong" separation.
3. **No retrieval prompt before the answer.** The reveal is passive. The learner's *own* reasoning is never surfaced, so nothing is corrected.
4. **No failure-type classification.** ExamSnap's method names the failure mode (misread the qualifier, confused two similar services, over-generalised). CertForge has `option_reasons` free text and `questions.difficulty` on a 1–5 scale — but nothing that says "you fell for the 'always' distractor".
5. **No transfer check.** After the repair, there is no fresh scenario that tests the same concept.

**Bonus finding — CertForge already owns a distractor-quality toolchain.** `tools/` contains `rebalance-answers.mjs` (fixes the answer-position distribution), `scan-duplicate-options.mjs`, `scan-explanation-consistency.mjs`, `repair-duplicate-options.mjs`, `verify-polish-answers.mjs`, and `scan-bank-integrity.mjs`. **Those scripts are the raw material for a distractor-quality dashboard.** "What fraction of our distractors are near-duplicates of each other?", "how often is the longest option the right answer?", "how often does the correct answer contain the only absolute word ("always", "never", "only")?" These are cheap to compute over 13,415 rows and directly serve the "are my distractors doing work?" question.

### 4.3 Exam-day strategy

**How good exam-prep handles it.** ExamSnap publishes *methodology* as a product category, not a footnote: study-loop design, adaptive plans, "how to review wrong answers", "how to use practice exams without memorising questions". Certdemy sells a *downloadable exam booklet* whose stated contents are *"topic checklists, mock exam prompts, and space to review missed questions"* plus *"exam-day reminders"*. Microsoft publishes its own exam-day guidance, and Pearson VUE's CBT interface allows **flagging questions for review** before submission.

**What CertForge does today.** The AWS AI Practitioner course has a module literally titled **"Exam strategy and review: AWS-AIF"** with a lesson **"Study plan and exam-day strategy for AWS-AIF"** (15 min) — so the *content* exists. But:
- It is one lesson in a linear sequence, not a surface a learner can reach from the exam simulator.
- The exam simulator (`/exam`) has **no exam-day strategy panel** — it drops you straight into a case study.
- The drill (`/exam/drill`) teaches the *non-reversible* discipline beautifully (single pass, locked answers, "your answer to step N is locked in — there is no way back") — that IS exam-day strategy, but it is unlabelled as such.

**Recommendation (R-EXAMDAY):** add an **"Exam day" panel to `/exam`** that surfaces, in one place:
- the pass mark and the scoring model (with the vendor caveat already in `keyFacts()`),
- the question count and time budget for that exam,
- the pacing target (Certdemy's "51s avg pace" → target seconds per question),
- the flag-for-review habit and the "answer every question" rule,
- a link to the course's exam-strategy lesson.
CertForge already computes minutes for the case simulator (`clampMinutes`) and scores the run (`exam.js:268`). This is a wiring job, not new content.

### 4.4 CBT simulation and "PBR" (paper-based practice exams)

**What real CBT looks like.** Pearson VUE CBT: one question at a time, a **flag for review** control, a **review screen** listing every question with answered/unanswered/flagged state, a countdown clock, and (on some vendors) the ability to change an answer before submission. On the Microsoft "Exam Readiness Zone" the video itself states the skills-group weights, so the learner sees the blueprint while practising.

**What CertForge does today.**
- `/exam/case/:id`: a **scenario-first** design (tabs of scenario text, then all questions on one page, a clock, auto-submit). It is *not* one-at-a-time and it has no flag/review screen.
- `/exam/drill`: single-pass, non-reversible, prior answers in the query string (D12). It has the right *behaviour* but no clock, no review screen and no way to see how many questions remain unanswered.
- The lesson quiz and practice page both render **all questions at once** (D1).
- The timer on the lesson quiz is **never rendered** (D3).

**PBR (paper-based practice exams).** I could not verify a specific, current vendor product that offers a printable, paper-based practice exam with a booklet and answer sheet as a distinct feature — the closest verified analogue is **Certdemy's "Premium Practice Booklet"** (*"a focused study companion with topic checklists, mock exam prompts, and space to review missed questions"*). Two other verified analogues: **ExamSnap's VCE Simulator** (an offline exam-delivery simulator) and **Certdemy's printable cheat sheet**. If a vendor's PBR format is a hard requirement, it should be specified against a named product — I have not been able to verify Microsoft, CompTIA, Cisco or AWS offering one, and I am flagging that rather than guessing.

**Recommendation (R-CBT):** one reusable **CBT shell** used by the lesson quiz, the practice draw and the case exam:
- one question at a time, with a persistent header (`Q 7 of 40`, flag count, clock, "Next"),
- a **review screen** listing every question with answered / unanswered / flagged state and a jump-to affordance,
- **flag for review** (already implemented: `components.js:flagButton()` + `POST /lessons/:id/quiz/flag` + `question_flags` table — it just isn't used by the other two modes),
- the clock (already implemented: `setupQuizTimer()` + `.quiz-timer`),
- a final "you have 3 unanswered" confirmation before submit.

This is the single biggest structural improvement available and most of the machinery already exists.

### 4.5 Readiness and score prediction

**How the good ones do it.** Certdemy's Readiness Command Center: readiness %, accuracy %, **average seconds per question**, study streak, flagged count, mock-exam trend, **category breakdown**, **risk signals** (Formulas / Timing / Scenarios), a **score forecast**, and a **recommended action sentence**. Pluralsight's Skill IQ gives a comparable pre/post benchmark. Cybrary scores a knowledge check *and* a lab-based skill check, then recommends content.

**What CertForge does today.** `readinessRing(pct, legend)` and `domainBars(domains)` and `passingComparison(avgPct, passingScore)` exist and are used on the Today page. `domainReadiness(userId, courseId)` blends section coverage with best quiz scores. `pacing()` computes required daily hours. `weakestDomains()` names the weakest domain with an error rate.

**The gaps.**
1. **The readiness number is not honest about what it measures.** The legend says "Lessons done / Quiz accuracy / Domains on track" — good — but a single ring hides the *shape* of the weakness. Certdemy breaks readiness into Core Concepts / Scenario Questions / Final Review and shows the **lowest** one as the limiter. CertForge has the data to do this: `questions.difficulty` maps 1→recall, 2→understanding, 3→application, 4→analysis, 5→expert judgement (`publicExam.js`). Break accuracy down by difficulty band and you immediately see "you know the definitions but not the scenarios" — which is precisely the SC-300/SC-200 failure mode.
2. **No forecast.** `passingComparison` shows your average against the pass mark. A forecast ("at your current rate and with 12 days to go, you are projected at 74% — the two domains costing you are Conditional Access and Workload IDs") is a different and much more useful statement.
3. **No pace metric.** Certdemy shows "51s avg pace" because **pacing is a separate failure mode from knowledge**. CertForge logs `elapsed` minutes in `exam.js:270–276` but never per-question time.
4. **No risk signals.** "Formulas / Timing / Scenarios" are failure-mode taxonomies. CertForge has `difficulty` and `option_reasons` — enough to detect "your errors are concentrated in difficulty 4–5 items", which is the "Scenarios" signal.

---

## 5. Prioritised recommendations

Effort: **S** = under an hour · **M** = a day or two · **L** = multi-day (or needs a data pipeline).
Ranked by (learner value ÷ effort). Every item names real files, classes and routes.

### Tier 1 — do these first

---

#### **R1. One-question-at-a-time quiz mode, with a real review screen**
**Area:** Quiz page, practice page, exam page
**Problem.** D1: `quiz.js:39–55` renders every question as a `<fieldset>` on one page; a 20-question quiz is one 6,000px scroll ending in a single submit. This is (a) extraneous cognitive load on every attempt, (b) not how a CBT exam works, (c) a usability trap — a question missed at the top must be found by scrolling after a failed submit.
**Evidence.** Certdemy's practice UI is explicitly "Question 1 of 20 → Check Answer → → Next" (one at a time, answer *before* advancing). Pearson VUE CBT is one question at a time with a review screen. The CLT extraneous-load principle says reduce everything that does not teach. NN/g heuristic 8.
**Change.**
- Add a `?mode=single` (default for the practice page) that renders one `<fieldset class="question">` at a time in `#qStage`, with the rest hidden.
- Reuse what already exists: `quizPalette()` (cells already carry `data-question-index` and `is-answered`/`is-flagged` state), `flagButton()` + `POST /lessons/:id/quiz/flag`, `quizStickyHeader()`, `setupQuizTimer()` + `.quiz-timer`.
- Add a **review screen** at the end: a grid of question numbers with answered / unanswered / flagged, and a "You have 3 unanswered — jump to them" action.
- Apply the same shell to `practice.js` (`/practice/:exam`) and `exam.js` (`/exam/case/:id`).
- Keep the all-questions-one-page layout behind `?mode=all` for anyone who wants it, and for print.
**Effort:** M (the components exist; the work is state and routing).

---

#### **R2. Fix the quiz progress counter**
**Area:** `public/app.js`
**Problem.** D2: `updateQuizProgress()` renders `Question ${answered + 1} of ${questions.length}` where `answered` is the **count** of answered questions. After answering all 20 it reads **"Question 21 of 20"**, and at the start it says "Question 1 of 20" regardless of where the learner is. The sticky header — the primary "where am I" signal on the page — is lying.
**Evidence.** NN/g heuristic 1 (visibility of system status) and heuristic 6 (recognition over recall). A wrong counter is worse than no counter: it destroys trust in every other number on the page.
**Change.** Track the *current* question separately from the *answered count* and show both:
`Question 7 of 20 · 5 answered` (or `7 of 20 · 5 unanswered`).
In R1's single-question mode this becomes exact rather than derived.
**Effort:** S (one function, plus a `current` variable fed by `navigateQuestion()` which already exists).

---

#### **R3. Put the knowledge check immediately after the content, and make it the lesson's primary next action**
**Area:** Lesson page, `src/routes/learn.js`
**Problem.** D14 + §3.2. The order today is: overview → content → checklist → walkthrough → lab → interview → **knowledge check** → reference → related. The only item with feedback attached is last, after ~2,000px of scroll. Meanwhile the sidebar offers a pomodoro, a "Mark complete" button and a video-watched slider, none of which is "learn this".
**Evidence.** Retrieval practice is most effective *immediately* after the material (Roediger & Karpicke 2006; Butler 2010). Certdemy's "→ Next" flow is linear. GitHub Skills' "In this exercise you will: 1… 2… 3…" is a three-move contract. KodeKloud's modality triad is explicit.
**Change.** In `learn.js`, move the `quizPanel` to sit **directly after `#content`** and before the checklist/video/lab panels. Restyle it as a primary CTA band: "Check yourself — 5 questions on Conditional Access" with a primary "Start the 5-question check" button. Add a **"In this lesson you will"** three-item list at the top of the lesson, derived from the lesson's `tasks` array, so the learner sees the contract before the content (GitHub Skills pattern; `lessons.tasks` already exists and is already rendered as a checklist — it just needs to be surfaced *above* the content as well).
**Effort:** S (reorder the template + restyle).

---

#### **R4. Constrain the prose measure and lift the base font size**
**Area:** `public/styles.css`
**Problem.** D6: `.prose` has no `max-width`, so inside `.page` (1180px) minus the 300px sidebar and gap, lesson body text runs to roughly **105–115 characters per line** at 15px. That is well past the 45–75/90-character guidance and is the classic cause of "I read it three times and still don't get it".
**Evidence.** Typography guidance: 45–75 characters optimal, ~90 the practical ceiling for continuous prose. The codebase already applies the rule correctly to `.page-head .muted` (`64ch`) and `.lead` (`62ch`) — it just never applied it to the thing learners actually read.
**Change.**
```css
html, body { font-size: 16px; }
.prose { max-width: 72ch; }
.lesson-main > .prose, .lesson-main > .panel { /* keep panels full-bleed */ }
```
Check that `pre.code` and `.lesson-nav a` still satisfy WCAG 1.4.12 (Text Spacing) after the change — `.lesson-nav a { white-space: nowrap }` is already a 1.4.12 risk and should be relaxed at the same time.
**Effort:** S (CSS only).

---

#### **R5. Publish the domain weights**
**Area:** `src/publicExam.js`, `exam_domains` table, course content
**Problem.** D5: the "Skills measured" panel is a bare bullet list of CertForge's *internal* domain names with no weights, because `exam_domains.weight` is `NULL` on every row. But **the weights already exist in the content** — the AWS course module titles literally read *"1. AI/ML concepts (20% …)"* and the module summaries say *"at weight 20% (Domain weights vary)"*. The number exists; it never reaches the panel.
**Evidence.** Microsoft's study guide publishes weights as **ranges** ("20–25%") because the vendor does not promise a fixed split. Certdemy's highest-value insight is knowing which ~17% of topics decide pass/fail. A candidate who cannot see the weighting cannot budget their hours.
**Change.**
1. **Data prep:** populate `exam_domains.weight` with the vendor's published **range** (store `"20-25"` or min/max columns) for the exams where the vendor publishes it — SC-300 and AZ-104 were verified directly from learn.microsoft.com.
2. Rename the labels to the **vendor's own domain names** ("Implement and manage user identities"), keeping the CertForge short name as a secondary line for the internal mapping.
3. Add a `skills_measured_as_of` date, sourced from the same vendor page, and show it.
4. Render the weights as a compact list with a proportional bar, and use them to **order the curriculum** by expected study time.
**Effort:** M (schema + a seed patch + the panel). Data prep for all exams is L.

---

#### **R6. Frame the distractor analysis, and make the learner reconstruct their reasoning first**
**Area:** `src/views.js` `reviewOptions()`, `src/routes/quiz.js` review page
**Problem.** D13. The per-option reasons exist for **99.8% of questions** and are rendered for every option — but with no heading, no separation between "why this is right" and "why each other is wrong", and no prompt that makes the learner think before they read. The review page presents a scorecard; the valuable thing is a *correction*.
**Evidence.** Certdemy: *"the explanations were most useful because they showed why the tempting distractors did not fit."* ExamSnap: *"A wrong practice-test answer is valuable only if it changes what you know or how you decide."* *"Practice exams are most valuable when they reveal how you think."*
**Change.**
1. In `reviewOptions()`, group the output: a **"Why this is correct"** block, then a **"Why the other options are wrong"** list containing only the distractors, each with its `.option-why`. This alone doubles the perceived value of data the app already owns.
2. Before revealing, insert a **"What were you thinking?"** prompt with a single free-text box, saved against the attempt. (The `notes` machinery and `quiz_attempts.answers` JSON already give you the storage.)
3. Add a **failure-type chip** on wrong answers, derived from the data you already have: `questions.difficulty` 4–5 → *"Scenario reasoning"*; `option_reasons` mentioning a similar-sounding service → *"Confused with X"*. Even a coarse three-way chip (`recall` / `applied` / `over-specific`) is better than none.
4. Order the review so **incorrect questions come first**, not in attempt order. The learner should spend their review attention where the error is.
**Effort:** M for 1 + 2 + 4; L for 3 (needs a classifier over `option_reasons`).

---

### Tier 2 — high value, moderate effort

---

#### **R7. A "single next action" strip, pinned, on the lesson page**
**Area:** `src/routes/learn.js`, `src/components.js`
**Problem.** §3.7. The lesson page ends with three continuations (prev/next, next-lesson card, related questions) and the sidebar adds three more. There is no single obvious next thing.
**Evidence.** NN/g heuristics 1, 6 and 8. Codecademy review: *"the next goal is always within reach."* KodeKloud: "Start Challenge: Day 1" — one CTA.
**Change.** Add a sticky bottom bar (or a fixed right-hand block) with **one** primary action that is state-dependent:
- lesson not started → "Start: 12 min" (the overview)
- content read, quiz not attempted → "Check yourself — 5 questions"
- quiz failed → "Fix the 2 you missed"
- quiz passed → "Next lesson: <title>"
Remove the duplicate `focusTimer()` from the lesson sidebar (D8) — it stays on Today.
**Effort:** M.

---

#### **R8. Progressive disclosure for the lesson's optional panels**
**Area:** `src/routes/learn.js`, `public/styles.css`
**Problem.** §3.1. Five panel types compete at equal visual weight; the learner must scroll past video, lab and interview to reach the check.
**Evidence.** Mayer's coherence principle (exclude extraneous material) and signalling principle. Coursera counts items per module rather than stacking them.
**Change.** Collapse Walkthrough / Lab playbook / Interview prep / Reference into `<details>`-style disclosures **with a size preview in the label** — "Walkthrough — 12 min video", "Lab playbook — 6 steps, ~25 min", "Interview prep — 8 questions", "Reference — Microsoft Learn: Conditional Access". The knowledge check stays open. Learners who want everything can expand everything; learners who want the signal get it.
**Effort:** S–M.

---

#### **R9. Make the lesson quiz interleaved and non-memorisable on retake**
**Area:** `src/routes/quiz.js`
**Problem.** §3.4. `lessonQuestions(lesson.id)` returns **the same questions every time** — the code comments this as deliberate ("same questions for everybody, every time"). That is precisely the ExamSnap failure mode: *"repeated exposure teaches you the wording of a question bank faster than it teaches you the underlying objectives."*
**Evidence.** Rohrer & Taylor 2007 (formula-selection errors); Rohrer, Dedrick & Stershic 2015 (interleaved > blocked at an unannounced 2-week test); Firth et al. 2021 (interleaving wins for memorising, loses for rule-discovery — so keep the *first* attempt blocked and the *retake* interleaved); Rohrer 2009 (hybrid: blocked first to build the association, then interleaved to strengthen discrimination).
**Change.** Keep attempt 1 on the lesson's own questions. From attempt 2, draw from the lesson's questions **plus the adjacent lessons' questions in the same domain**, shuffled, using the existing `question_seen` table and `drawPracticeQuestions()` machinery. Add a one-line note in the quiz header: *"Retake 2 — 3 questions are from neighbouring lessons."* That single sentence also counteracts the well-documented perception problem (students rate interleaving as less effective than blocked).
**Effort:** M.

---

#### **R10. Mastery loop: per-objective mastery and a mastery gate, not a scorecard**
**Area:** `src/routes/quiz.js` review page, `src/queries.js`
**Problem.** §3.5. The review page shows a total, a domain breakdown and a topic list. The learner never sees "you have mastered 3 of 4 objectives in this domain, and you are one question short on Conditional Access". The 70%/80% thresholds exist in code but drive nothing except a pass/fail colour and the auto-complete gate.
**Evidence.** Bloom 1968 (formative test → immediate feedback → re-teach the not-yet-mastered subset before moving on); Wikipedia's mastery-learning summary (criterion 80–90%, targeted feedback closes misconceptions); formative assessment reduces the number of formative attempts over time.
**Change.**
1. Group the review by **objective** (`questionTopics()` already returns `domainLabel`; extend it to the lesson's `source_key` → objective) and show mastery per objective.
2. Replace the "Retake" primary button with a state-dependent one: below threshold → **"Review the objective you missed"** (deep-link into the specific lesson section); above threshold → **"Next lesson"**.
3. Deep-link to the *specific heading*, not `#content`. The prose is markdown with `##` headings, so `renderText()` (see `src/util.js`) emits `<h2>`s; give each heading a stable id derived from its slug and link to that. This is the LinkedIn Learning "rewind to the relevant section" behaviour.
**Effort:** M.

---

#### **R11. CBT simulation mode for `/exam`, using the machinery that already exists**
**Area:** `src/routes/exam.js`, `src/components.js`, `public/app.js`
**Problem.** §4.4. `/exam/case/:id` renders all questions at once; the clock auto-submits but there is no flag-for-review, no review screen and no "you have 3 unanswered" confirmation. `/exam/drill` has the right single-pass behaviour but no clock, no review, and carries answers in the query string (D12) so a refresh with a truncated URL loses the run.
**Evidence.** Pearson VUE CBT behaviour (one at a time, flag for review, review screen, countdown). Microsoft "Exam Readiness Zone" binds the practice video to the skills group and its weight.
**Change.**
- Reuse the R1 shell: one question at a time, `flagButton()` + `question_flags`, `quizStickyHeader()` with the clock enabled, and a review screen.
- Move the drill's state out of the query string into a server-side session row (the `practice_sessions` table already models exactly this — `question_ids` JSON + `exam_id` + user) and use it for the drill too.
- Add a **weights banner** to the case exam: "This mock is built to the SC-300 blueprint: 25–30% Conditional Access, 20–25% Workload IDs."
**Effort:** M.

---

#### **R12. Readiness, broken down by difficulty band, with a recommended action**
**Area:** `src/components.js` (`readinessRing`, `domainBars`), `src/routes/dashboard.js`, `src/queries.js`
**Problem.** §4.5. The Today page has a readiness ring, a domain bar set, a passing comparison and a weakest-domain line — all real, all good — but they are four separate numbers that the learner must reconcile themselves. Nothing says "**this** is what is costing you the most". Nothing says what to do about it.
**Evidence.** Certdemy's Readiness Command Center breaks readiness into Core Concepts 88% / Scenario Questions 76% / Final Review 64% and then states the limiter and the action: *"Final review is limiting the readiness score. Revisit flagged questions before the next timed mock."* Pluralsight's Role IQ benchmarks a role as a bundle of skills.
**Change.**
1. **Add the difficulty breakdown.** `questions.difficulty` already exists and `publicExam.js` already maps 1→recall … 5→expert judgement. Break accuracy into **"Recall" / "Applied" / "Scenario judgement"** bands. This is the single most informative new metric available, and it separates "you don't know this" from "you can't apply this" — the two require completely different fixes.
2. **One recommended-action sentence**, generated from the data: pick the lowest band, name the domain, name the fix. Reuse `weakestDomains()` and `nextSession()`.
3. **Add an average-seconds-per-question metric** (Certdemy's "51s"). The exam handler already computes `elapsed`; per-question timing needs a timestamp per answer.
**Effort:** M for 1 + 2, L for 3.

---

#### **R13. A baseline exam before the study plan, and the same exam after**
**Area:** New route + `src/routes/practice.js`
**Problem.** §2.14. A candidate's first question is *"which domains should I spend my hours on?"*, and CertForge currently answers it only after they have already read some lessons — by which point they have spent the hours.
**Evidence.** Pluralsight Skill IQ: *"Learners see exactly where they stand, which removes the guesswork from choosing which topics to prioritise and avoids time wasted on content already mastered."* ExamSnap: *"Start with the exam blueprint and a baseline assessment."*
**Change.** Add a **"Baseline check"**: 20 questions drawn across the whole exam by **domain weight** (not by difficulty), taken before any study. The result becomes the "before" column of the readiness trend, and the same 20 questions re-drawn as new ones after study becomes the "after". `question_seen` already tracks exposure, so the baseline can be excluded from normal draws.
**Effort:** M.

---

#### **R14. Build the practice draw to the blueprint, not just to difficulty**
**Area:** `src/queries.js` `drawPracticeQuestions()`
**Problem.** `drawPracticeQuestions()` balances by **difficulty tier** (easy/medium/hard via `splitCounts` + `relativeTiers`) across the whole exam pool. It ignores **domain weights**, so a practice set does not look like the real exam — which is exactly the "illusion of mastery" trap and a pacing trap.
**Evidence.** Microsoft publishes the weight ranges for a reason: the real exam is constructed to them. Certdemy's adaptive drills target *weak topics*, which means topics weighted by the blueprint.
**Change.** Add a `weight` column to `exam_domains` (from R5), and make the practice draw allocate slots **per domain according to the weight**, then fill within a domain by difficulty tier and unseen-first. Report the realised mix in the practice header: *"12 questions · 4 from Conditional Access (25–30%), 3 from Workload IDs (20–25%)…"*.
**Effort:** M (depends on R5).

---

#### **R15. Make "Related practice questions" actionable, or cut it**
**Area:** `src/components.js` `relatedQuestions()`, `src/routes/learn.js`
**Problem.** D4. The panel renders a prompt and "N options" with **no link, no button, no hover state**. It is unclickable filler that occupies a panel's worth of scroll. `components.js:relatedQuestions()` is the single clearest example of a click that earns nothing.
**Evidence.** NN/g heuristic 8; §3.2 extraneous load.
**Change.** Make each entry a link to the question's own quiz (`/lessons/:id/quiz?focus=<questionId>`) with a "Try this" affordance, or remove the panel. If kept, it must also become a **retrieval prompt** (a question with a collapsed answer), not a preview.
**Effort:** S.

---

#### **R16. Bring back the Streak Freeze, and delete the manufactured deadline**
**Area:** `src/components.js` `sessionCountdown()`, `src/components.js` `streakChart()`, `src/queries.js` `streak()`
**Problem.** §3.8. `sessionCountdown()` ticks down to a 09:00 "next study session" that the learner never agreed to — it is a deadline the app invented. Meanwhile the streak has no mercy mechanic at all, and Duolingo's own data shows mercy *increases* engagement.
**Evidence.** Duolingo: a second streak freeze → **+0.38% DAU**; learners with a 7-day streak are **3.6× more likely to complete the course**; the UPenn/UCLA study it cites found that *"offering people a little 'slack' as they pursue their goals can actually be more motivating than having a rigid set of rules."*
**Change.**
1. Add a **streak freeze / "catch up"**: after a missed day, the learner may complete a small set of cards to restore the streak. Store it as a `habit_logs`/`activity` flag.
2. **Delete `sessionCountdown()`** from the Today page, or convert it to a neutral statement (*"3 of 5 days this week"*). A live countdown is loss-aversion pressure; a plain count is competence feedback.
3. Keep the habit matrix as the learner's own record — it already is.
**Effort:** S for 2, M for 1.

---

### Tier 3 — worth doing, schedule later

---

#### **R17. Cut or automate the video-watched slider; add captions and a transcript**
**Area:** `src/routes/learn.js`, `public/styles.css`
**Problem.** The learner drags a slider to say how much of the video they watched. Nobody self-reports this accurately, and it is a second progress signal next to "Mark complete". The embed has `title="Lesson video"` (generic) and no captions.
**Evidence.** WCAG 1.2.2 Captions (Prerecorded) is Level A; 1.1.1 requires a meaningful text alternative. Mayer's redundancy effect: do **not** put a transcript next to a narrated video (you would be duplicating the narration). The transcript should be an *alternative*, not an addition.
**Change.** Remove the manual slider. Either derive `watched_pct` from the YouTube IFrame API, or drop the metric entirely and rely on "Mark complete". Add `cc_load_policy=1` to the embed, set `title` to the lesson title, and add a **"Read the transcript instead"** disclosure with the transcript stored on the lesson. Each diagram gets a `figcaption` + alt text (the CSS for `.prose-figure` already exists and is unused).
**Effort:** M.

---

#### **R18. Fill the Lab playbook slots**
**Area:** `src/routes/learn.js`, `seed/raw/MODULE_LAB_PLAYBOOKS.json`, `lesson_labs`
**Problem.** D10: **29 `lesson_labs` rows** for the whole library, yet every lesson page reserves a "Lab playbook" panel and a 37 KB playbook seed file exists. KodeKloud's learners consistently credit the labs as the reason the exam "was not even challenging"; ExamSnap's study loop is *Read → Lab → Test → Review*.
**Evidence.** ExamSnap: *"Certification study becomes inefficient when reading, labs, practice questions, and review are treated as four separate phases."*
**Change.** Either populate labs from `MODULE_LAB_PLAYBOOKS.json` (they may already be authored and unimported — **verify before authoring**) or hide the panel when there is no lab so the lesson does not advertise something it cannot deliver. Also add the **"No answer needed"** affordance (TryHackMe pattern) so a learner can mark a lab done without inventing an answer.
**Effort:** M–L depending on whether the data already exists.

---

#### **R19. Flashcards: a bounded, due-first, adaptive session**
**Area:** `src/routes/flashcards.js`, `src/queries.js` `reviewFlashcard()`
**Problem.** `/flashcards` renders **every card on one page** with four grade buttons each. There is no session, no due-first ordering, no daily limit, and no leech handling. Quizlet's Learn mode is a bounded adaptive session; Anki has daily limits and leeches for good reasons.
**Evidence.** Anki manual: *"More than one Anki user has excitedly studied hundreds of new cards over the first few days… and then has become overwhelmed by the reviews required."* The 60-second internal timer: *"if you take longer than 60 seconds, Anki assumes you walked away and are distracted."* Quizlet: *"The more questions you get right, the harder they get."*
**Change.**
1. Render a **session of N cards**, due-first (the `flashcard_reviews` table already stores `due_at` and `level`), with a session summary at the end.
2. Add a **daily limit** and a **leech** rule (a card failed N times is tagged and excluded).
3. **Upgrade the scheduler to FSRS.** `fsrs4anki` is **MIT**-licensed, has implementations in many languages, and comes with a **simulator** so a learner can price a retention setting before living with it. This is the highest-leverage algorithmic upgrade available and it is licence-compatible.
**Effort:** M for 1 + 2; L for 3.

---

#### **R20. Distractor-quality dashboard**
**Area:** `tools/` (new script) + admin
**Problem.** 99.8% of questions have per-option reasons, but nothing checks whether those *distractors* are good. A distractor that is obviously wrong teaches nothing; a distractor that is wrong for a subtle reason teaches a lot.
**Evidence.** The platform's own tooling already covers adjacent ground: `tools/rebalance-answers.mjs` (answer-position distribution), `tools/scan-duplicate-options.mjs`, `tools/scan-explanation-consistency.mjs`, `tools/verify-polish-answers.mjs`, `tools/scan-bank-integrity.mjs`. Certdemy's testimonials are entirely about *why the tempting distractors did not fit* — the value depends on the distractor being tempting.
**Change.** A new script over the 13,415 questions reporting: (a) % of questions where the correct option is the longest, (b) % where a distractor contains an absolute quantifier ("always/never/only/all") while the correct one does not, (c) % where two options are near-duplicates, (d) mean length gap between the correct option and the distractors, (e) % where a distractor's `option_reason` explains the *question* rather than the *option*. Surface the report in `/admin` — the platform already has an admin console.
**Effort:** M.

---

#### **R21. Fix focus obscuration and re-check WCAG 2.2 items**
**Area:** `public/styles.css`, `public/app.js`
**Problem.** D7 / §3.10. `scrollIntoView({block:'start'})` puts the focused question under the 60px sticky `.topbar` and the sticky `.quiz-sticky-header` → **WCAG 2.2 SC 2.4.11 Focus Not Obscured (Minimum), Level AA — fails.**
**Change.**
```css
.quiz-form .question { scroll-margin-top: 6rem; }
```
Then re-run a manual audit of the remaining AA items listed in §3.10, especially **2.4.13 Focus Appearance** (new in 2.2) and **1.4.12 Text Spacing**, across all 13 theme blocks in `styles.css`.
**Effort:** S for the fix; M for the audit.

---

#### **R22. Course page: syllabus census + a real next action, and no dead-end lesson links**
**Area:** `src/routes/catalog.js`, `src/publicExam.js`
**Problem.** D9 + D15. For a signed-out visitor the curriculum's lesson rows link back to `/courses/<slug>` — clicking a lesson title goes nowhere. The course page has no time estimate and no item census (Codecademy: "14 lessons • 14 projects • 13 quizzes · 24 hours"; KodeKloud: hours on every card). And `publicExamSections()` orders the blocks identically for signed-in and signed-out learners, even though the two want different things.
**Change.**
1. Add a census line under the course title: `N modules · N lessons · N questions · N labs · ~Xh` (all derivable from `courseTree()` + `listCourses()`), plus the module time totals (Codecademy/Coursera pattern).
2. Fix the dead link: make the lesson title link to `/lessons/:id` always (the route already handles "not enrolled" with a friendly 403 and an enrol CTA — `learn.js:21–27`). It is strictly better than a self-link.
3. Reorder `publicExamSections()` per audience: signed-out → samples first (the hook); signed-in → curriculum first, samples hidden (already done).
**Effort:** S.

---

#### **R23. "What you'll build" / outcome statement at the top of every lesson**
**Area:** Lesson content pipeline + `src/routes/learn.js`
**Problem.** `lessons.overview` describes the *topic*; it does not state the *outcome*. GitHub Skills' template leads with "What you'll learn" **and** "What you'll build", and the learner sees the outcome before the content.
**Evidence.** GitHub Skills README; Codecademy's "Skills you'll gain" as three plain sentences.
**Change.** Add a one-line **outcome** to each lesson ("After this lesson you can configure a conditional access policy that requires MFA and blocks legacy authentication for a pilot group") and render it in a distinct band above `#overview`. This is a content-pipeline change (`lessons.outcome`) plus one component.
**Effort:** M (template + renderer) / L (authoring across the library).

---

#### **R24. Do not use the Certification page as a marketing funnel**
**Area:** `src/publicExam.js`
**Problem.** D15 / §2.10. Certdemy's page is 60% paywall, 40% product. The *product* part is the useful part.
**Evidence.** ExamTopics' homepage is a search box and a vendor list — no funnel at all. CertForge's `publicExam.js` already refuses to overstate ("No percentages in the skills list", "the paragraph deliberately makes no claim about paid exam simulations, because payment does not exist in the app yet"). That discipline is a differentiator; do not erode it when payments ship.
**Change.** When payments ship, add exactly one line to `publicAccessNote()` — the one-time unlock — and nothing else. Resist adding a "study plan tiers" comparison table. The ExamTopics lesson: the bank *is* the product; the funnel is what you add when the product is thin.
**Effort:** S.

---

### 5.1 Ranked summary

| # | Rec | Area | Value | Effort | Value ÷ Effort |
|---|---|---|---|---|---|
| R2 | Fix the progress counter | Quiz | High | **S** | ★★★★★ |
| R3 | Knowledge check right after the content | Lesson | Very high | **S** | ★★★★★ |
| R4 | Constrain prose measure, 16px base | Lesson | High | **S** | ★★★★★ |
| R15 | Make related questions actionable | Lesson | Medium | **S** | ★★★★☆ |
| R21 | Fix focus obscuration (2.4.11) | A11y | High | **S** | ★★★★☆ |
| R16 | Streak freeze; drop the countdown | Today | High | **S**–**M** | ★★★★☆ |
| R22 | Course census + fix dead lesson links | Catalog | Medium | **S** | ★★★★☆ |
| R8 | Progressive disclosure on the lesson | Lesson | High | **S**–**M** | ★★★★☆ |
| R1 | One-question-at-a-time + review screen | Quiz/Exam | Very high | **M** | ★★★★☆ |
| R6 | Frame the distractor analysis | Quiz review | Very high | **M** | ★★★★☆ |
| R5 | Publish the domain weights | Course | Very high | **M** | ★★★★☆ |
| R7 | Single next-action strip | Lesson | High | **M** | ★★★☆☆ |
| R9 | Interleaved retakes | Quiz | High | **M** | ★★★☆☆ |
| R10 | Mastery loop per objective | Quiz review | High | **M** | ★★★☆☆ |
| R11 | CBT shell for `/exam` | Exam | High | **M** | ★★★☆☆ |
| R12 | Readiness by difficulty band + action | Today | High | **M** | ★★★☆☆ |
| R13 | Baseline exam | Practice | Medium-high | **M** | ★★★☆☆ |
| R14 | Draw to the blueprint | Practice | Medium-high | **M** | ★★★☆☆ |
| R17 | Captions/transcript; drop the watched slider | Lesson | Medium | **M** | ★★★☆☆ |
| R19 | Flashcard session + FSRS | Recall | High | **M**–**L** | ★★★☆☆ |
| R20 | Distractor-quality dashboard | Admin | Medium | **M** | ★★☆☆☆ |
| R23 | Outcome statement per lesson | Lesson | Medium | **M**–**L** | ★★☆☆☆ |
| R18 | Fill the lab slots | Lesson | Medium-high | **M**–**L** | ★★☆☆☆ |
| R24 | Keep the exam page a product, not a funnel | Course | Medium | **S** | ★★☆☆☆ |

**A one-day "highest value per hour" bundle:** R2 + R3 + R4 + R15 + R21 + R22 + R8. All are small edits to `learn.js`, `quiz.js`, `catalog.js`, `app.js` and `styles.css`, and together they address the five things a reviewer would notice first: a lying counter, a knowledge check in the wrong place, unreadable line lengths, a dead panel, and a keyboard-focus failure.

---

## 6. Open-source projects worth borrowing from

Licences verified via the GitHub API (`api.github.com/repos/{owner}/{repo}/license`) on 2026-10-20.

### 6.1 `squidfunk/mkdocs-material` — **MIT** (27.6k stars)

*What it is:* the documentation theme on top of MkDocs. "Documentation that simply works."

**What to copy:**
- **The right-hand "on this page" navigation.** CertForge's lesson content is a single `.prose` blob with `##` headings (`renderText()` in `src/util.js` emits `<h2>`/`<h3>`). MkDocs Material builds a live TOC from the heading tree and, critically, **scrolls the active heading**. CertForge should emit stable heading ids and add a TOC rail to the lesson page — this is the cheapest possible win for a 4,000-word technical lesson.
- **The "instant" navigation model** — the page shell (sidebar + TOC) never reloads; only the content pane does. CertForge is a server-rendered app with no framework, so the honest equivalent is: keep the lesson's module rail sticky in the sidebar (the `.lesson-side` panel is already `position: sticky`) and put the TOC there.
- **Search that works.** Material's search is a client-side index over the rendered headings and body. CertForge's catalog search (`app.js:setupCatalog`) already does client-side filtering over rendered rows — the same technique extends to a per-course lesson search.
- **"Made to measure" theming.** MkDocs Material's config exposes colours, fonts and icons in a few lines. CertForge already has 13 theme blocks in `styles.css` plus a design-variant system (`src/appearance.js`, `public/designs/*.css`) — the same "one config, many themes" idea.

**Why MIT matters:** you can read the source, copy the CSS approach and the TOC logic, and vendor it. No attribution friction beyond the notice.

### 6.2 `vuejs/vitepress` — **MIT** (18.4k stars)

*What it is:* a Vite/Vue static site generator for docs.

**What to copy:**
- **"Dead links" checking in CI** — VitePress fails the build on a broken internal link. CertForge's `tools/test-review-links.mjs` does something similar for review links; extend the idea to lesson-content links and `doc_url` targets.
- **The local-search + outline split** — a single search box that indexes *headings* as well as body text, plus a collapsible outline.
- **Its front-matter-driven sidebar.** CertForge's lesson `content` is markdown-ish; adding a `##`-derived outline is a 10-line change and gives every lesson a navigable structure for free.

**Caveat:** VitePress is a full static-site generator with a Vue runtime. Do **not** adopt it. Borrow the information architecture and the link-checking discipline; keep the zero-dependency server-rendered stack.

### 6.3 `open-spaced-repetition/fsrs4anki` — **MIT** (4.1k stars)

*What it is:* the FSRS scheduler and optimizer for Anki.

**What to copy — the algorithm.** FSRS replaces SM-2 with a model of memory state (**stability**, **difficulty**, **retrievability**), which is more accurate about when you will forget. The **optimizer** fits parameters to *your own* review history; the **simulator** lets you price a retention setting before committing; the **health check** names the misuse ("pressing Hard instead of Again when you forgot the information"). `awesome-fsrs` curates implementations in many languages.

**Why MIT matters:** `fsrs4anki` is MIT and there are MIT/Apache ports in Rust, Python, TypeScript, Go and Dart. CertForge is Node — a TypeScript port can be vendored directly with no licence obligation beyond the notice. **Caveat:** verify the specific port's licence before vendoring; the algorithm and the reference implementation are separate artefacts.

**Concrete CertForge use:** `src/queries.js` `reviewFlashcard()` becomes an FSRS scheduler; `flashcard_reviews` gains `stability`, `difficulty`, `retrievability`, `due_at`; `/flashcards` gains a **desired-retention slider with a live workload estimate** (Anki's "Help Me Decide"). That is the feature from §2.5 that no competitor in the teardown had.

### 6.4 `openedx/openedx-platform` — **AGPL-3.0** (8.2k stars)

*What it is:* the Open edX LMS + Studio, Python/Django/React.

**What to copy — the pedagogy, not the code.** Open edX's **XModule** model is the cleanest published expression of a lesson as a *sequence of problem types*: `problem`, `problem_set`, `content`, `video`, `discussion`, `openassessment` (peer-graded), `sequential` (gated). The `sequential` module is the interesting one: it **enforces a path** — a learner cannot skip ahead until the previous unit is done.

That maps directly onto R10 (mastery loop): a CertForge module could be a *sequential* unit that unlocks the next only when the current objective's mastery threshold is met.

**Licence caution:** **AGPL-3.0.** Do **not** copy code from Open edX into CertForge without understanding the reciprocal obligations. Study the *design*; do not paste the implementation. If you need a permissively-licensed LMS reference, use `moodle/moodle` (GPL-3.0 — also copyleft, same caution) or read Open edX's own `docs.openedx.org` design documentation.

### 6.5 `facebook/docusaurus` — **MIT**

*What it is:* the React-based docs generator.

**What to copy:** **the docs-as-tests discipline** — Docusaurus has `docs:version` and a broken-link checker, plus the "docs in versioned folders" pattern. For CertForge, the analogue is: **treat `seed/raw/EXAM_DOMAINS.json` + `seed/courses/*.json` as versioned source** and regenerate the derived tables (`exam_domains`, `modules`, `lessons`, `questions`) on every build, so that a weight change in R5 propagates to the course page, the practice draw and the exam blueprint automatically rather than being hand-edited in three places.

### 6.6 `ankitects/anki` — **AGPL-3.0** (32.1k stars) *(reference only)*

The canonical implementation of the scheduler UX described in §2.5 — daily limits, leeches, sibling burying, easy days, the internal 60-second timer, the statistics screen. **Do not copy the code** (AGPL). Do copy the *behavioural spec* from `docs.ankiweb.net`, which is documentation and freely usable as a specification. If you need a permissive implementation of the same ideas, use FSRS (§6.3, MIT).

### 6.7 Summary

| Project | Licence | Copy this | Copy code? |
|---|---|---|---|
| Material for MkDocs | MIT | TOC/outline rail, client-side search, theming config | ✅ Yes |
| VitePress | MIT | Link-checking discipline, heading-indexed search | ✅ Yes (approach) — ❌ don't adopt the generator |
| fsrs4anki / FSRS | MIT | The scheduler, the optimizer, the simulator, the health check | ✅ Yes (verify the port's licence) |
| Docusaurus | MIT | Regenerate derived data from versioned source | ✅ Yes |
| Open edX | AGPL-3.0 | The XModule / `sequential` path model | ⚠️ Design only — no code |
| Moodle | GPL-3.0 | The activity-type taxonomy and completion tracking | ⚠️ Design only — no code |
| Anki | AGPL-3.0 | The scheduling-behaviour spec | ⚠️ Docs only — no code |

**Not verified:** I did not identify a mature, permissively-licensed, self-hosted *quiz app* (a "Quizlet-alike") whose codebase is worth copying into a server-rendered Node app. The two quiz-adjacent projects I examined (`fsrs4anki`, and the `forms`-style survey tooling implied by the brief) are either not a quiz UI or not worth the licence risk. **CertForge's own quiz renderer is already better than anything I found**, because of the per-option reasoning. My recommendation is to invest in it (R1, R6, R9, R10) rather than to look for something to import.

---

## 7. What I could not verify — read this before acting on Section 2

Honesty about the edges of the research:

1. **TryHackMe** — direct fetches returned **HTTP 429**; the browser tool was unavailable (no desktop browser connected). The room/task description in §2.18 is assembled from walkthrough write-ups and the platform's help-centre landing page, not from the live room UI. **Treat it as indicative, not verified.**
2. **Pluralsight, LinkedIn Learning, Udemy, Brilliant** — marked **[secondary]**. Their marketing pages and third-party reviews were readable; the paid, logged-in product surfaces were not. Specific claims like "20 questions" (Skill IQ), "Check Answer then → Next" and "in-video quizzes rewind you to the section" are consistent across multiple sources but were not read off the live product.
3. **Acloud Guru** — the brand was absorbed into Pluralsight; I found the current Pluralsight "Cloud+" tier ("A Cloud Guru courses and labs") but no distinct Acloud Guru product page to tear down.
4. **PBR (paper-based practice exams)** — I could **not** verify that Microsoft, CompTIA, Cisco or AWS publishes a printable paper-based practice exam as a distinct product. The nearest verified analogues are Certdemy's downloadable booklet and ExamSnap's VCE Simulator. If PBR is a hard requirement, name a specific vendor product and I would research it properly.
5. **Microsoft Learn exam-day guidance** — the study-guide structure and weights were read directly; the "Exam Readiness Zone" weight-statement was read via search result summaries of the episode pages, not the episode pages themselves.
6. **TryHackMe's points/badges mechanic** — inferred from write-ups, not from the product.
7. **A "Quizlet-alike" open-source project worth copying** — not found (see §6.7).
8. **Live rendering of a signed-in lesson page** — `/lessons/:id` requires enrolment, and I did not create an account to avoid writing to the database. The lesson page was reconstructed from `src/routes/learn.js` line-for-line, and the course/catalog pages *were* fetched live (`/catalog` and `/courses/aws-ai-practitioner`).
9. **Theme-by-theme contrast** — I confirmed that 13 theme blocks exist in `styles.css` and that `tools/fix-accent-contrast.mjs` exists, but I did not compute contrast ratios for all 13 × the token set. WCAG 1.4.3 needs a dedicated pass (recommendation R21).
10. **Whether `seed/raw/MODULE_LAB_PLAYBOOKS.json` content is already imported into `lesson_labs`** — 29 rows exist against a 37 KB source file; I could not determine how much un-imported material is available. R18 says *verify before authoring*.
11. **`exam_domains.weight`** is `NULL` on every row — I confirmed this. The module *titles* carry weights for some exams (e.g. the AWS AI Practitioner course), but I did not audit how many of the ~70 courses have weights in their module titles versus their seed JSON.
12. **Browser-based verification** — no desktop browser was attached to this session, so every platform teardown is from server-rendered HTML or search-result summaries, not from a rendered DOM or a screenshot.

---

## 8. Sources

### Platform product pages (read directly)
- https://www.coursera.org/learn
- https://www.coursera.org/learn/understanding-user-needs
- https://www.codecademy.com/learn/learn-python-3
- https://blog.duolingo.com/how-duolingo-streak-builds-habit/
- https://quizlet.com/features/learn
- https://docs.ankiweb.net/deck-options.html
- https://exercism.org/tracks
- https://skills.github.com/
- https://raw.githubusercontent.com/skills/getting-started-with-github-copilot/main/README.md
- https://github.com/skills/getting-started-with-github-copilot
- https://www.examtopics.com/
- https://www.examsnap.com/certification/category/career/learning-exam-strategy/
- https://www.certdemy.com/exams/microsoft-certified-educator-mce-exam
- https://kodekloud.com/
- https://help.tryhackme.com/

### Vendor exam specifications (read directly)
- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300
- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104
- https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103
- https://learn.microsoft.com/en-us/shows/exam-readiness-zone/preparing-for-pl-300-prepare-the-data
- https://www.pearsonvue.com/us/en/legal/privacy-and-cookies-policy.html

### Accessibility
- https://www.w3.org/WAI/WCAG22/quickref/
- https://www.w3.org/TR/WCAG22/
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://www.nngroup.com/articles/ten-usability-heuristics/

### Learning science
- https://tll.mit.edu/teaching-resources/how-people-learn/worked-examples/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC12432286/ — "Does difficulty moderate learning? A comparative analysis of the desirable difficulties framework and cognitive load theory"
- https://pmc.ncbi.nlm.nih.gov/articles/PMC12108632/ — "Whether Interleaving or Blocking Is More Effective for Long-Term Learning Depends on One's Learning Strategy"
- https://pmc.ncbi.nlm.nih.gov/articles/PMC10159400/ — "A Practical Review of Mastery Learning"
- https://tguskey.com/wp-content/uploads/Mastery-Learning-1-Mastery-Learning.pdf
- https://gwern.net/doc/psychology/1971-block-masterylearningtheoryandpractice.pdf
- https://en.wikipedia.org/wiki/Mastery_learning
- https://www.jsu.edu/online/faculty/MULTIMEDIA%20LEARNING%20by%20Richard%20E.%20Mayer.pdf
- https://www.mdpi.com/2227-7102/9/3/210 — "The Dual-Coding and Multimedia Learning Theories"
- https://www.digitallearninginstitute.com/blog/mayers-principles-multimedia-learning
- https://my.chartered.college/research-hub/how-interleaving-can-help-students-retain-maths-knowledge/
- https://justinmath.com/cognitive-science-of-learning-interleaving/
- https://www.sciencedirect.com/science/article/abs/pii/S0959475222000044
- https://www.researchgate.net/publication/227530785_The_Effects_of_Interleaved_Practice
- https://www.passitexams.com/articles/is-az-900-certification-hard/

### Spaced repetition
- https://github.com/open-spaced-repetition/fsrs4anki
- https://github.com/open-spaced-repetition/fsrs4anki/wiki
- https://github.com/open-spaced-repetition/awesome-fsrs
- https://github.com/ankitects/anki

### Open-source references
- https://github.com/squidfunk/mkdocs-material
- https://github.com/vuejs/vitepress
- https://github.com/facebook/docusaurus
- https://github.com/openedx/openedx-platform
- https://github.com/moodle/moodle
- https://github.com/overhangio/tutor

### Secondary / corroborating sources
- https://careerkarma.com/wiki/pluralsight-courses/
- https://devopscube.com/pluralsight-review/
- https://www.guideflow.com/blog/learning-path-software
- https://www.group.app/blog/best-elearning-platforms/
- https://blog.theinterviewguys.com/linkedin-learning-vs-coursera/
- https://makeheadway.com/blog/brilliant-review/
- https://softwarefinder.com/resources/a-cloud-guru-vs-pluralsight
- https://medium.com/@0petru/tryhackme-blue-writeup-walkthrough-with-answers-e80b1e1e0c5d
- https://medium.com/@hsynyaras34/introduction-to-cryptography-tryhackme-room-walkthrough-e427536f1e85
- https://yukaichou.com/gamification-study/master-the-art-of-streak-design-for-short-term-engagement-and-long-term-success/
- https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs
- https://trophy.so/blog/when-your-app-needs-a-streak-feature
- https://darewell.co/en/duolingo-streaks-retention-secret/

### CertForge sources (read-only)
- `C:\CertForge\src\routes\learn.js`, `quiz.js`, `practice.js`, `exam.js`, `catalog.js`, `flashcards.js`, `dashboard.js`
- `C:\CertForge\src\views.js`, `components.js`, `publicExam.js`, `util.js`, `queries.js`, `appearance.js`
- `C:\CertForge\public\styles.css`, `public\app.js`
- `C:\CertForge\seed\courses\sc-300.json`, `seed\courses\aws-ai-practitioner.json`, `seed\raw\EXAM_DOMAINS.json`, `seed\raw\MODULE_LAB_PLAYBOOKS.json`
- `C:\CertForge\tools\rebalance-answers.mjs`, `scan-duplicate-options.mjs`, `scan-explanation-consistency.mjs`, `verify-polish-answers.mjs`, `scan-bank-integrity.mjs`, `test-review-links.mjs`
- Read-only SQLite queries against `C:\CertForge\data\lms.db`
- Live HTTP: `http://127.0.0.1:3000/catalog`, `http://127.0.0.1:3000/courses/aws-ai-practitioner`
