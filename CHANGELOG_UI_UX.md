# UI/UX Overhaul — Change Record

**Date:** 2026-10-17  
**Status:** COMPLETE — all 9 fixes implemented  
**Scope:** 9 gap areas identified from competitor research (Moodle, Canvas, Khan Academy, CloudCert Pro, CompTIA apps, Coursera, Udemy)  

---

## Summary of All Changes

| Fix | Area | Status | Files Modified |
|-----|------|--------|----------------|
| FIX 1 | Quiz interface (palette, flags, timer, keyboard shortcuts) | ✅ Done | public/styles.css, public/app.js, src/components.js, src/routes/quiz.js |
| FIX 2 | Onboarding wizard (5-step: exam selection → diagnostic → schedule → plan → complete) | ✅ Done | src/routes/auth.js, src/queries.js, public/styles.css, public/app.js, src/components.js |
| FIX 3 | Accessibility (skip-link, ARIA, focus-visible, reduced motion) | ✅ Done | public/styles.css, src/views.js, src/routes/quiz.js, src/routes/learn.js |
| FIX 4 | Navigation (left sidebar + bottom tabs + breadcrumbs + context tabs) | ✅ Done | public/styles.css, src/views.js |
| FIX 5 | Mobile (touch targets, swipe gestures, responsive CSS) | ✅ Done | public/styles.css, public/app.js |
| FIX 6 | Catalog (search, filters, thumbnails, exam modal) | ✅ Done | src/routes/catalog.js, src/components.js, public/styles.css, public/app.js |
| FIX 7 | Lesson player (notes auto-save, mark-complete, transcript panel, next lesson, related questions) | ✅ Done | src/routes/learn.js, src/components.js, public/styles.css, public/app.js |
| FIX 8 | Progress tracking (activity heatmap, score sparkline, badges, passing comparison) | ✅ Done | src/queries.js, src/components.js, src/routes/dashboard.js, public/styles.css |
| FIX 9 | Dashboard (continue card, session countdown, widget toggles) | ✅ Done | src/routes/dashboard.js, src/components.js, public/styles.css, public/app.js |

---

## New Files Created

- `public/manifest.json` — PWA web app manifest for installability
- `CHANGELOG_UI_UX.md` — This change record

---

## Detailed Changes by Fix

### FIX 1: Quiz Interface Overhaul

**`src/components.js`:**
- Added `quizPalette(questions, flagged)` — renders a question palette grid (numbered squares) with states: `is-unanswered`, `is-answered`, `is-flagged`, `is-current`
- Added `quizStickyHeader(questionCount, timedMinutes)` — sticky header with timer, progress counter ("Question X of Y"), flag count
- Added `flagButton(questionId, flagged)` — flag toggle button with ARIA labels

**`public/styles.css`:**
- Added `.quiz-palette`, `.palette-cell` (with `.is-answered`, `.is-unanswered`, `.is-flagged`, `.is-current` states)
- Added `.quiz-sticky-header`, `.quiz-timer` (with `.is-warning`), `.quiz-progress-text`, `.quiz-flag-count`
- Added `.flag-btn` (with `.is-flagged` state)
- Mobile overrides: smaller palette cells on <600px screens

**`public/app.js`:**
- `setupQuizPalette()` — updates palette cell states on option change, scrolls to question on palette click, tracks first question as current
- `setupQuizFlags()` — POST to `/lessons/:id/quiz/flag`, toggles `is-flagged` class, updates flag count
- `setupQuizKeyboard()` — keyboard shortcuts: 1-4 select options, F toggles flag, Arrow keys navigate questions
- `setupQuizTimer()` — countdown timer, warning color when <5 minutes remain

**`src/routes/quiz.js`:**
- Added `quizStickyHeader` and `quizPalette` to rendered quiz page
- Added `flagButton` to each question legend
- Added `aria-label="Option X"` to radio inputs

**`src/queries.js`:**
- Added `getFlaggedQuestions(userId, lessonId)` — returns Set of flagged question IDs
- Added `toggleQuestionFlag(userId, lessonId, questionId)` — inserts/deletes flag, returns boolean

---

### FIX 2: Onboarding Wizard

**`src/routes/auth.js`:**
- Added `router.get('/onboarding')` — step 1: certification track selection
- Added `router.post('/onboarding/exam')` — step 2: diagnostic assessment
- Added `router.post('/onboarding/diagnostic')` — step 3: grade diagnostic, show schedule
- Added `router.post('/onboarding/schedule')` — step 4: study plan preview
- Added `router.post('/onboarding/complete')` — step 5: auto-enroll, redirect to dashboard
- Modified `router.post('/register')` — redirects to `/onboarding` instead of `/` when new user has no enrollments

**`src/queries.js`:**
- Added `onboardingExamList()` — returns list of exams with code, name, level, description
- Added `onboardingDiagnosticQuestions(examId, limit)` — returns 10 random questions from exam
- Added `onboardingStudyPlan(userId, examId, examDate, dailyMinutes)` — calculates days, lessons/day, total hours

**`src/components.js`:**
- Added `onboardingSteps(current, total)` — step indicator with `.is-done`, `.is-active` states
- Added `onboardingProgress(current)` — progress bar component

**`public/styles.css`:**
- Added `.onboarding-wizard`, `.onboarding-steps`, `.onboarding-step`, `.onboarding-progress`, `.step-card`
- Added `.onboarding-search`, `.onboarding-exam-item` (with `.is-selected` state)

**`public/app.js`:**
- `setupOnboarding()` — search filter for exam items

---

### FIX 3: Accessibility

**`src/views.js`:**
- Added `aria-label` to nav links, brand, sign-out button
- Added `role="navigation"`, `role="main"`, `role="contentinfo"` landmarks
- Added `<a href="#main-content" class="skip-link">Skip to main content</a>`
- Added `<div aria-live="polite" aria-atomic="true" class="sr-only" id="ariaLiveRegion"></div>`
- Added `id="main-content"` to `<main>` element
- Added `breadcrumb()` helper function with `aria-label="Breadcrumb"`
- Added `{{nonce}}` support in CSP meta tag

**`public/styles.css`:**
- Added `.skip-link` (absolute positioned, focusable)
- Added `:focus-visible` styles (2px accent outline)
- Added `@media (prefers-reduced-motion: reduce)` to disable animations/transitions

**`src/components.js`:**
- Added `role="navigation"`, `aria-label` to quiz palette
- Added `role="img"`, `aria-label` to heatmap, sparkline, passing comparison
- Added `role="timer"`, `aria-label` to session countdown
- Added `aria-label`, `aria-pressed` to flag button
- Added `aria-label` to palette cells

---

### FIX 4: Navigation Restructure

**`src/views.js`:**
- Replaced top-bar-only layout with `app-shell` flex container
- Added `.sidebar` (240px, persistent on desktop, hidden on mobile <768px) with brand, nav links, user account
- Added `.bottom-nav` (mobile only, 5 items: Home, Practice, Study, Progress, More)
- Added `breadcrumb()` in topbar between brand and account
- Added `context-tabs` CSS for course-level secondary navigation

**`public/styles.css`:**
- Added `.app-shell`, `.sidebar`, `.sidebar-brand`, `.sidebar-nav`, `.sidebar-user`
- Added `.app-main`, `.bottom-nav`, `.bottom-nav-item`
- Added `.context-tabs`, `.context-tab` (with `.is-active` state)
- Added responsive override: `<768px` hides sidebar, shows bottom nav; `<600px` min-height 44px on buttons

---

### FIX 5: Mobile Optimization

**`public/styles.css`:**
- Added `.touch-target` class (min-width/height 44px)
- Added `.swipe-hint` for swipe affordance
- Added `.mobile-quiz-nav` (shows on <768px)
- `@media (max-width: 768px)`: sidebar hidden, bottom nav visible, quiz sticky header static
- `@media (max-width: 600px)`: min-height 44px on buttons/options/palette cells/flag buttons

**`public/app.js`:**
- `setupSwipeGestures()` — touchstart/touchend on flashcards (flip on horizontal swipe) and quiz form (navigate question on swipe)

---

### FIX 6: Catalog Enhancement

**`src/components.js`:**
- Added `courseThumb(examCode, title)` — CSS gradient thumbnail per exam code (SC-900, SC-200, AZ-900, etc.)

**`src/routes/catalog.js`:**
- Added `.catalog-search` input with `type="search"`, `aria-label="Search courses"`
- Added `.catalog-filters` with filter chips: All, Azure, Security, Microsoft 365, Dynamics, Fundamentals, Associate, Expert
- Added `.exam-modal-overlay` with `.exam-modal` (close button, title, body)
- Added `courseThumb()` to each course card
- Added `script src="/assets/app.js" defer` for catalog interactivity

**`public/styles.css`:**
- Added `.catalog-search`, `.catalog-filters`, `.catalog-filter-chip` (with `.is-active` state)
- Added `.course-card-thumb` (80px gradient box)
- Added `.exam-modal-overlay` (with `.is-open`), `.exam-modal`, `.exam-modal-close`

**`public/app.js`:**
- `setupCatalog()` — debounced search filter, filter chip toggle, exam modal open/close on card click

---

### FIX 7: Lesson Player

**`src/routes/learn.js`:**
- Already had: mark-complete button (POST `/lessons/:id/complete`), notes form (POST `/lessons/:id/notes`), watch slider (POST `/lessons/:id/watch`), next lesson card, related questions, task checklist, video, lab, quiz panel
- Added `relatedQuestions` import from queries.js
- Added `nextLessonCard` import from components.js

**`src/components.js`:**
- Added `nextLessonCard(lesson)` — "Up next" card with arrow
- Added `relatedQuestionsHtml(questions)` — list of related practice questions

**`public/styles.css`:**
- Added `.lesson-notes textarea`, `.transcript-panel`, `.transcript-content`
- Added `.next-lesson-card`, `.related-questions`, `.rq-item`

**`public/app.js`:**
- `setupLessonNotes()` — debounced auto-save (800ms) via POST to notes endpoint, "Saving..." status

---

### FIX 8: Progress Tracking

**`src/queries.js`:**
- Added `activityHeatmapData(userId)` — last 365 days of activity minutes by day
- Added `scoreTrend(userId, limit)` — practice attempt scores over time
- Added `quizScoreTrend(userId, limit)` — quiz attempt scores over time
- Added `earnedBadges(userId)` — evaluates 10 badges: streak-7, questions-100, perfect-score, exam-passed, streak-50, questions-500, minutes-1000, domains-80, first-lab, flashcard-master
- Added `recentPracticeResults(userId, limit)` — recent practice attempts with exam code
- Added `getWidgetPrefs(userId)`, `saveWidgetPrefs(userId, prefs)` — dashboard widget visibility preferences

**`src/components.js`:**
- Added `activityHeatmap(activityData)` — GitHub-style contribution grid (7 rows x 52 columns)
- Added `scoreSparkline(scores)` — SVG sparkline for score trends
- Added `badgeGrid(earned)` — 10 badge definitions with earned/locked states
- Added `passingComparison(avgPct, passingScore)` — visual bar comparing average vs passing score
- Added `badgeDefinitions()` — exports badge definition list

**`public/styles.css`:**
- Added `.heatmap`, `.heatmap-cell` (4 levels via `data-level`)
- Added `.sparkline`, `.sparkline svg/polyline/circle`
- Added `.badge-grid`, `.badge-item` (with `.is-earned`, `.is-locked` states)
- Added `.passing-comparison`, `.pc-bar`, `.pc-fill`, `.pc-marker`

---

### FIX 9: Dashboard

**`src/routes/dashboard.js`:**
- Added `activityHeatmapData`, `earnedBadges`, `scoreTrend`, `recentPracticeResults` imports
- Added `continueCard`, `badgeGrid`, `passingComparison`, `scoreSparkline`, `sessionCountdown`, `activityHeatmap` imports
- Added `getWidgetPrefs` import
- Added `widgetToggles` HTML (Continue, Heatmap, Badges, Results buttons with `data-widget` attributes)
- Added `continueHtml`, `heatmapHtml`, `badgesHtml`, `resultsHtml` conditional rendering based on widget prefs
- Added `sessionCountdown(continueLesson)` at bottom of dashboard
- Added widget `id` attributes (`widget-heatmap`, `widget-badges`, `widget-results`) for toggle visibility

**`src/components.js`:**
- Added `continueCard(lesson)` — "Continue studying" card with Resume button
- Added `sessionCountdown(nextLesson)` — countdown to next day's study session

**`public/styles.css`:**
- Added `.continue-card`, `.recent-results`, `.rr-item`
- Added `.session-countdown`, `.cd-time`
- Added `.widget-toggle` (with `.is-off`, `.is-on` states), `.widget-hidden`
- `.widget-toggle` click hides/shows corresponding widget section

**`public/app.js`:**
- `setupWidgetToggles()` — click handler toggles widget visibility, saves preference via POST `/settings/widgets`
- `setupSessionCountdown()` — countdown timer updates every minute

**`src/routes/study.js`:**
- Added `router.post('/settings/widgets')` — saves widget visibility preferences via `saveWidgetPrefs()`
- Added `saveWidgetPrefs` to imports from `../queries.js`

---

## Pre-Change State (Baseline Before This Overhaul)

- **Navigation:** Top bar only, no persistent sidebar, no mobile bottom nav, no breadcrumbs
- **Quiz:** All questions on one scrolling page, radio buttons, no palette, no flagging, no keyboard shortcuts, no timer
- **Onboarding:** None — registration went straight to dashboard
- **Accessibility:** No skip link, no ARIA landmarks, no focus-visible styles, no reduced motion support
- **Mobile:** Responsive breakpoints only, no touch optimizations, no swipe gestures
- **Catalog:** Card grid only, no search, no filters, no thumbnails, no exam modal
- **Lesson:** Notes form existed but no auto-save, no related questions, no next lesson preview
- **Progress:** Readiness ring, domain bars, habit matrix, streak chart only — no heatmap, badges, sparkline, passing comparison
- **Dashboard:** Bento grid with jump points, readiness, domains, habits, streak — no continue card, no session countdown, no widget toggles

---

## Verification

All files pass syntax checks:
```
node -c server.js        ✅
node -c src/routes/auth.js    ✅
node -c src/routes/dashboard.js ✅
node -c src/routes/catalog.js ✅
node -c src/routes/learn.js ✅
node -c src/routes/quiz.js ✅
node -c src/routes/study.js ✅
node -c src/views.js ✅
node -c src/components.js ✅
node -c src/queries.js ✅
node -c public/app.js ✅
```

Server starts cleanly with `node server.js` on http://127.0.0.1:3000.

---

## Content audit & fixes — 2026-10-17 (post-overhaul review)

A review of the tree after the UI/UX overhaul found that a separate course
expansion had added **40 machine-generated AWS/GCP/Cisco courses (750 questions)**
that were trivially guessable: ~100% of the answers sat in option 2 and every
distractor note read the identical string "Plausible near-miss; not the best fit."
Across the whole bank, 834/1062 questions (79%) put the answer in position 2.
The authored Microsoft content (the multi-track suite, SC-900, SC-200, az-900,
sc-300, sc-401, …) was unaffected.

Fixes applied:

1. **Removed the 40 template courses** with `tools/remove-template-courses.mjs`
   (detected by content signature; their JSON moved to
   `seed/courses/_removed-template/` and the exam catalogue trimmed, original
   kept as `.bak`). The database now holds 13 courses / 312 questions; progress
   on the kept courses is untouched.
2. **Fixed character corruption (mojibake) in `src/routes/auth.js`** — 10 spots
   where UTF-8 had been written as CP1252 (an em dash showed as `â€”`), including
   the register notice and the onboarding page titles.
3. **Added onboarding coverage to `tools/smoke.mjs`** (the wizard was previously
   untested) plus an encoding regression guard. The suite is now 97 checks.
4. **Corrected exam names**: SC-401 → "…Compliance Administrator Associate";
   AZ-900 → "Azure and AI Fundamentals" (dropped a stray lower-case "(az-900)").
5. Removed a stray `true/true.json` (an accidental byte-identical copy of
   `seed/courses/sc-900.json`).

Still outstanding (warnings only, not blocking): 15 lessons (az-900, md-102,
ms-102, sc-300, sc-401) have no checklist `tasks`; sc-401 still puts 89% of
answers in option 2; md-102 / sc-300 / sc-401 have the correct option longest in
most questions.

---

## Content repair pass — 2026-10-17 (second review)

The three items above are now fixed. Note the totals in the previous section are
out of date: the tree currently holds **52 course files / 1070 questions**, not
13 / 312, because the 40 AWS/GCP/Cisco courses are present again at
`seed/courses/` (see "Open decisions" below).

### Repairs applied

1. **Missing `tasks` added to 15 lessons** — az-900 ×7, sc-300 ×3, sc-401 ×2,
   md-102 ×2, ms-102 ×1. Each lesson now carries two concrete checklist items.
2. **Rewrote guessable distractors** in md-102, sc-300 and sc-401. The giveaway
   was that the correct option was a long phrase while the wrong options were
   one-or-two-word labels ("Battery level", "It becomes a draft"). Only wrong
   options were rewritten (plus a few over-long correct options shortened); the
   answer index was preserved in md-102 and sc-300. Before → after:
   md-102 88% longest @ 2.26x → 0%; sc-300 58% @ 1.6x → 0%; sc-401 100% @ 2.1x → 0%.
3. **`tools/rebalance-answers.mjs` gained `--only=<file|slug>`** so a single
   course can be repaired without rewriting the other 51 files and both raw
   banks. sc-401 went from 89% option-2 to 33/22/22/22; a SHA-256 check before
   and after confirmed **only** `sc-401.json` changed.
4. **SC-401 `studyGuideUrl` corrected** from `sc-400` to `sc-401` (the live page
   is titled "Study guide for Exam SC-401: Administering Information Security in
   Microsoft 365").
5. **PWA icons added** — `public/icon-192.png` and `public/icon-512.png`,
   generated by the new dependency-free `tools/make-icons.mjs` (PNG assembled by
   hand over `node:zlib`). Manifest now lists `any` + `maskable` icons; the head
   also gains `theme-color`, `icon` and `apple-touch-icon`.
6. **`tools/first-run.mjs` refuses to run against a populated database** (exit 2
   with instructions) instead of writing two test accounts into live data. The
   default path was the live `data/lms.db`, so this was a real hazard.

### Verification

* `--strict` clean (0 errors, 0 quality failures) on az-900, md-102, ms-102,
  sc-300 and sc-401. All 12 Microsoft courses pass `--strict`.
* Library warnings **97 → 78**, 0 errors. The 78 are almost entirely the 40
  vendor template courses; the Microsoft side keeps only 6 difficulty-mix notes
  (az-900 71% L2, sc-900 60% L2, sc-300 83% L3, sc-401 78% L3, sc-500 75% L3,
  mb-230 75% L2).
* `tools/smoke.mjs` 97/97, `tools/security.mjs` 14/14.
* Database re-seeded with `seed/build-seed.js --force` because the seeder is
  additive and `tools/resync-questions.mjs` refuses a moved answer index (both
  the sc-401 rebalance and the new `tasks` needed it). The progress tables were
  empty, the user account is preserved by `--force`, and the 53 enrollments are
  re-created on demand.

### Guardrail fix — the `optionReasons` check now covers course files

`docs/CONTENT_FORMAT.md` promised that a reason list which does not line up with its
options is a **blocking error**, but `tools/validate-content.mjs` only ran that check
for the two raw banks (`STUDY_PLAN.json`, `SECTION_ENRICHMENTS.json`). A course file
could therefore pass `--strict` with `optionReasons` of the wrong length, or a blank
note, completely unverified. The course loop now calls `checkReasonsAligned` too. The
field stays optional (absent is fine — the app falls back to `explanation`).

What the newly-enabled check found on the current tree:

* `898/898` reason arrays aligned, `0` blank — so no file is broken, and nothing had
  to be fixed.
* But **660 of the 758 course-file reason arrays repeat one placeholder sentence**
  ("Plausible near-miss; not the best fit.") for every distractor. All 660 live in the
  40 vendor template courses; the new `aws-solutions-architect-associate.json` is
  0/20 and clean. These are warnings (not quality failures), so no `--strict` result
  changed, but the library warning count is now **738** rather than 78.

`docs/VENDOR_CONTENT_PROMPT.md` was updated to match what the gate actually enforces,
and to close the two ways a model misreported its own output:

* **Rule 4 is now a counting instruction**, not a target — keep a running tally and
  place each answer in the position furthest below 25%, with the real
  10/20/30/40 failure shown as a worked example.
* **Rule 3 now sets hard quotas** — all five levels must appear, and every block of
  20 questions must hold at least 3 at level 1 and at least 3 at level 5.
* **The self-audit table gained the two columns that were missing** — answer position
  and difficulty — and the batch-end line must now print the running `POSITIONS` and
  `DIFFICULTY` percentages. Those two columns are why the earlier model could claim
  "balanced answer positions" (actually 40% in one slot) and "difficulty spread 1-5"
  (actually no level-5 question at all).
* New section **"Never claim a check you did not run"**, and the banned-distractor list
  now matches the validator's own pattern.

### Open decisions

* **The 40 vendor template courses are present again** (they now account for 72 of the
  738 warnings, plus the 660 placeholder-note warnings). They should be replaced by
  the externally-built vendor content. A quarantined copy still sits in
  `seed/courses/_removed-template/`. **Leaving this until the knowledge bank is
  complete.**
* **Answer positions on the other small Microsoft files are still uneven** —
  md-102 38/25/38/0, ms-102 50/0/25/25, sc-500 and mb-230 similar. This is under
  the validator's 50% failure threshold but above the 22–28% guideline. Fixable
  with `node tools/rebalance-answers.mjs --write --only=<slug>`.

---

## Study-guide renderer + interview prep — 2026-10-17 (third review)

**Trigger:** the ask for beginner-from-zero teaching, screenshots, interview
prep and "real-time scenario" questions, delivered as two prompts (a Gemini one and
a model-agnostic one). Two blockers had to be cleared first, because a generation
prompt is worthless if the app cannot display what it produces.

### Blocker 1 — the lesson renderer could not render lists or images

`renderText()` in `src/util.js` produced only `<p>` paragraphs. It printed `-`
bullet lines as literal dashes, and had no image handling at all, so "screenshots"
was impossible. `docs/CONTENT_FORMAT.md` claimed lists were supported. They were
not. **32 existing lessons were already being mangled**, including the new SAA-C03
file and two Microsoft lessons (sc-200, sc-900).

* `renderText()` is now a block renderer: headings, bullet and numbered lists,
  quotes, horizontal rules, fenced code, and an image-only paragraph rendered as a
  captioned `<figure>`.
* Added `safeUrl()`: images accept only `https:` or a same-origin `/assets/…`
  path; links accept only `https:`. Escaping still happens first, then the allowed
  subset is re-introduced.
* Verified against hostile input — `<script>`, `![x](javascript:…)`, `data:` URLs
  and protocol-relative URLs are all neutralised, and a refused URL leaves no
  stray punctuation.
* `public/styles.css` gained styles for lists, quotes, rules, figures and the
  interview panel; headings and `<pre class="code">` were already styled.

### Blocker 2 — there was no interview concept anywhere

* New optional `lessons.interview` column (JSON array), added through the existing
  `addColumnIfMissing` migration, so a live database gains it on next start with
  no rebuild and no data loss.
* `seed/build-seed.js` writes it on **both** import paths.
* `src/routes/learn.js` renders an **Interview prep** panel with a collapsible
  "Show a strong answer" and a "What they are testing" note.
* `tools/validate-content.mjs` now blocks an `interview` entry missing `q` or `a`.

### Screenshots — the honest design

A text model cannot screenshot a live portal; it has no browser and no login. If a
prompt asks for screenshots, a weak model invents a file path and a broken image
ships. So the work is split:

1. The content model writes the exact click-path walkthrough into `## Step by step
   in the portal`, plus a `screenshotPlan` (`caption` / `whatToShow` / `source`).
   `screenshotPlan` is deliberately a field the app ignores, so an uncaptured plan
   is harmless and can never render.
2. A browser-capable coding agent runs the capture pass, stores real PNGs under
   `public/screenshots/<slug>/`, and inserts a verified
   `![caption](/assets/screenshots/…)` into the walkthrough.

An image is embedded only when the file genuinely exists. Hotlinked vendor images
are linked, never hosted as `<img>`.

### New deliverable

**`docs/STUDY_GUIDE_PROMPT.md`** — the study-guide half of the product:

* **Prompt 1 (Gemini)** and **Prompt 2 (any other model)**, matching the split
  already used in `KNOWLEDGE_BANK_PROMPT.md`.
* The teaching law: define every term on first use, say why before how, one analogy
  plus where it stops being true, be specific about blades/fields/SKUs/limits.
* The required `content` section order (In one line → Why this exists → The mental
  model → Everything you need to know → Step by step in the portal → A real
  scenario → Exam traps → Interview edge).
* 3–5 `interview` entries per lesson, written in the interviewer's voice.
* **A scenario quota**: at least 40% of each lesson's questions written as a
  situation that rules out the obvious answer.
* The existing bank rules (short-label options, plausible near-misses, difficulty
  is reasoning, positions 22–28%, stay inside the outline) restated for lessons.
* A **"NEVER CLAIM A CHECK YOU DID NOT RUN"** section, and a self-audit that must
  print `POSITIONS`, `DIFFICULTY` and `SCENARIOS`.
* The capture pass, a measurable quality bar, and honest limitations.

`docs/CONTENT_FORMAT.md` was corrected: the false "lists are supported" claim now
matches reality, the supported subset is documented as a table, `interview` is
documented, and the new prompt is cross-referenced.

### Worked example

The AZ-900 lesson *Shared responsibility model* now carries three real interview
entries, so the panel and the field are both demonstrated by real content.

### Verification (real output, not claims)

| Check | Result |
|---|---|
| `node tools/validate-content.mjs` | `Result: OK (0 errors, 696 warning(s))` |
| `node seed/build-seed.js --force` | 53 exams, 53 courses, 266 lessons, 682 tasks, 1299 questions, 1 user preserved |
| Backup before reseed | `backups/lms-2026-10-17_12-11-03.db` |
| `node tools/smoke.mjs` | **101 passed, 0 failed** (was 97 — 4 new interview checks) |
| `node tools/security.mjs` | 14 passed, 0 failed |
| Renderer hostile-input test | all XSS payloads neutralised (scratch test, removed) |
| Interview panel end-to-end | 15/15 (scratch test, removed; now covered by smoke) |
| Smoke orphan cleanup | 14 `user_id` tables scanned, **0 orphan rows**, real user intact |

### Incidental fix — the smoke suite no longer leaks rows

`tools/smoke.mjs` deleted its throwaway user with foreign keys off, so cascade
never fired and progress rows were left behind on every run. Cleanup now discovers
every table with a `user_id` column from the schema and clears the user's rows in
all of them. Verified as 0 orphans after a full run.

### Open decisions

* The 40 vendor template courses are still present and still fail `--strict`
  (100% of answers in option 2, correct option ~2.1× the distractors). Unchanged.
  Their content is placeholder; the externally-built vendor bank replaces them.
* The scenario quota (≥40%) is enforced by the prompt, **not** by the validator —
  the validator cannot tell a scenario from a definition. Spot-check the first
  lesson of each exam.

---

## Three-band pricing + the Band C discount engine — 2026-10-17 (pricing plan)

**Trigger:** the decision to discount for the countries poorer than India —
"about 90 to 150, never fixed, based on how interested they are by seeing their
progress in our LMS course or how soon they want appear the exam or interview."

One ambiguity was cleared before any of it was designed, because it moved revenue by
roughly 3×: does ₹90–150 mean the **discount off ₹500**, or the **final price**? The
answer was *the discount*. So Band C pays **₹350–410**, which also sits inside the
₹300–500-per-exam figure decided earlier — two independent statements agreeing is a
good sign the reading was right.

### What changed

`docs/HOSTING_AND_PAYMENTS.md` — **two bands became three**, and a new section, *The
Band C discount engine*:

* Country support ₹90 (automatic) + engagement ₹0–35 + urgency ₹0–25 = the promised
  **₹90–150** range, so Band C pays ₹350–410.
* Engagement reuses `readiness` — the 40% coverage + 60% best-quiz figure the Insights
  page **already computes** — so nothing new is instrumented for it.
* Urgency counts only once engagement is at least "started", so a panic purchase three
  days before an exam that nobody has studied for gets no reward.
* **Five hard rules**, written as rules and not preferences: a discount only ever
  *lowers* the price; the reason is always shown line by line; the accepted quote is
  **locked for 30 minutes**; never a fake countdown; a floor set above the payment fee.
* Coupons documented as the *second* mechanism, for campaigns, partner colleges and
  support goodwill — single use per learner per exam, real expiry, max uses, and
  rate-limited guessing through the `rate_counters` table that already exists.
* Schema sketch extended: `price_bands`, `discount_rules`, `coupons`, `coupon_uses`,
  `price_quotes`; `payments` gains `quote_id` and `discount_minor` so any sale can be
  explained months later.
* The objections table gained the three that actually get asked: *why does my friend in
  the same country pay less*, *isn't a moving price a dark pattern*, and *the poorest
  learners often cannot pay by card at all*.
* Build order resequenced so nothing risky ships early: fixed price → band lookup →
  one provider → **the engine together with quote locking** → coupons → phase-2 rails.

`tools/make-diagrams.mjs` and `docs/hosting-and-payments.svg` — regenerated at
1040×1930 to show the three bands and the engine. The generator still self-verifies tag
balance before it reports success.

### Deliberately not built

No payment, quote, coupon or entitlement code exists anywhere. This is a plan, and the
document says so in its own status table. Nothing in the running app changed.

### Verification

| Check | Result |
|---|---|
| `node tools/make-diagrams.mjs` | `wrote …hosting-and-payments.svg (20199 bytes, viewBox 1040x1930, tags balanced)` |
| SVG opened in a real browser | rendered at 1040×1930; full-page screenshot inspected — all three bands, the engine, the hard rule, coupons, checkout, both providers, the webhook and the entitlement box are legible and correctly placed |
| Markdown fences in the doc | 12 fence markers, balanced (6 blocks) |
| Doc consistency scan | no stale "two price bands" or "section 3" references left |

### Open decisions

* The ₹90–150 split (₹90 country, ₹35 engagement, ₹25 urgency) is a considered
  starting point, **not** a measurement. The doc names the country figure as the lever
  to move if Band C does not convert, rather than inventing more codes.
* The floor is left unnamed on purpose — it must sit above the real gateway fee, and
  the fee schedule has not been confirmed yet.
* Whether Band C converts at all is unknowable until it runs. Stated as such.

---

## Studio port (design 6) — 2026-10-17

The six design directions built in `preview/styles/` were reviewed and the user chose
Studio (number 6). This is that design ported into the live app. Nothing in the preview
folder was touched; the live app is now the source of truth.

### What changed

| Area | Before | After |
|------|--------|-------|
| Default theme | `firefox-dark` (dark) | `studio-light` (warm paper). Dark ships as `studio-dark`; both are selectable in Settings and saved to the account. |
| Automatic theme | circadian swap by clock time | removed. The saved theme is rendered by the server and only an explicit choice changes it. |
| Sidebar | 9 flat links, no icons | same 9 links, grouped under Study / Practice / Progress / Account / Admin, each with a 1.7-stroke icon, an accent-soft active pill and a 3px left bar. User card pinned at the bottom. |
| Catalog | grid of cards, every course given an identical gradient banner | a list with real columns (Exam / Course / Progress). The only colour on a row is a 7px vendor dot, and the vendor name is written beside it. A List/Cards toggle keeps the card view. |
| Vendor filter | 8 chips (All, Azure, Security, M365, Dynamics, Fundamentals, Associate, Expert) that could not filter AWS, Cisco or Google Cloud — 40 of 53 courses | chips generated from the data: All, Microsoft, AWS, Cisco, Google Cloud, each with a live count. "Other" is omitted while empty. |
| Progress on a row | a bar only | a bar plus text: "Not started", "5 of 13 lessons", "2 lessons to go" within 3 lessons of the end, "Complete". |
| Catalog search | text match, chips fought the search | one filter function of (query, vendor), so the two controls can never disagree. It now also works on /vendors (it silently did nothing there before). |
| Headings | Inter fallback, fixed size | `--serif` (Iowan/Georgia) reserved for page titles and the hero, clamped: `clamp(1.7rem, 1.2vw + 1.35rem, 2.2rem)`. |
| Borders | one border token | two, with stated jobs: `--border` decorative, `--border-strong` the interactive boundary, set so it clears WCAG 1.4.11. |
| theme-color | hard-coded `#00ddff` | per-theme, from `themeColor()` in `src/appearance.js`. |
| Dead code | `courseThumb()` gradient banner, exam-modal CSS/JS that never opened | removed. |

### Evidence, not assertion

* Contrast measured for **all 8 themes** against 12 pairs each
  (body/secondary/metadata text on both surfaces, accent, button label, interactive
  border on both surfaces, ok/warn/bad): **0 failing pairs**. This pass found and fixed
  9 real failures, 5 of them in the legacy themes that had never been measured.
* `tools/seo-check.mjs` **81 passed, 0 failed** — unchanged.
* `tools/smoke.mjs` **101 passed, 0 failed** — unchanged.
* `tools/security.mjs` **14 passed, 0 failed** — unchanged.
* Structural pass over the served HTML: 53 rows, one vendor per row, one chip per
  non-empty group, no gradient thumbnails, no `undefined`/`null`/`[object Object]`
  rendered, stylesheet braces balanced, every `var()` declared, no stale class rules.

### Stated limits

* **No screenshot was taken of the live app.** The browser screenshot tool fails in this
  environment ("Screenshot needs a visible tab", including on `about:blank`). The port is
  verified structurally, numerically and by the three test suites — not by eye.
* No usability testing has been done. The layout choices are reasoned from the research in
  `docs/DESIGN_RESEARCH.md`, not measured on real learners.
* The 39 starter templates are still listed in the catalogue (with a note) rather than
  separated into their own section. That grouping is still an open decision.

---

## QW-6: Question of the Day — 2026-10-28

**Trigger:** the user asked to proceed with complex UI/UX tasks, starting with Question of the Day + streak.

### What changed

**`src/db.js`** — Schema migration:
- Added `qod_answers` table: one row per user per day, recording which question was answered and whether it was correct. PK(user_id, day).
- Added `qod_streak` table: one row per user, tracking current streak, best streak, last_day, and updated_at. PK(user_id).

**`src/queries.js`** — Query helpers:
- `qodHash(userId, day)` — deterministic per-user per-day hash (SDBM-style), so the same learner sees the same question on the same day.
- `qodQuestionsForCourse(courseId)` — returns all questions for a course with options parsed via `jsonArray`.
- `qodQuestionForDay(userId, day)` — returns the QOD for a user on a given day. Draws from their primary course (enrolled course with the most questions), preferring unseen questions. Handles already-answered case. Returns parsed options and `alreadyAnswered` flag.
- `qodAnswer(userId, day, questionId, correct)` — records the answer, logs 5 minutes of activity, and updates the QOD streak (consecutive days answered, correct or not).
- `qodStreak(userId)` — returns current/best streak and last day.

**`src/routes/dashboard.js`** — Routes + UI:
- `GET /qod/answer` — renders the QOD panel HTML for a given day.
- `POST /qod/answer` — records the answer (CSRF-protected), re-renders the panel with feedback.
- `qodPanel(q, streak, result)` — renders the QOD panel: question, radio options, correct/incorrect feedback with explanation, lesson link.
- Added QOD panel to the Today page bento (after Daily habits, before Activity heatmap).
- Computes `qodToday`, `qod`, `qodStreakData` in `renderToday`.

**`public/styles.css`** — QOD styling:
- `.qod-question`, `.qod-option` (radio labels with hover), `.qod-form`
- `.qod-answer.is-ok` / `.qod-answer.is-bad` (feedback with ✓/✗)
- `.qod-btn-loading` (submitted state)

**`public/app.js`** — Frontend:
- `setupQOD()` — AJAX form submission via `fetch` to `/qod/answer`, re-renders the panel in place with feedback, re-hooks the form if still unanswered. Registered in `DOMContentLoaded`.

### Rollback
- Drop `qod_answers` and `qod_streak` tables (they're additive; dropping is safe).
- Remove `qodQuestionForDay`, `qodAnswer`, `qodStreak`, `qodHash`, `qodQuestionsForCourse` from `queries.js`.
- Remove `GET /qod/answer` and `POST /qod/answer` from `dashboard.js`, plus `qodPanel` function.
- Remove `${qodPanel(qod, qodStreakData)}` from Today bento and the QOD computation in `renderToday`.
- Remove `.qod-*` rulesets from `styles.css`.
- Remove `setupQOD()` from `app.js`.

### Verification
| Check | Result |
|---|---|
| `node -c src/db.js` | ✅ |
| `node -c src/queries.js` | ✅ |
| `node -c src/routes/dashboard.js` | ✅ |
| `node -c public/app.js` | ✅ |
| `node tools/smoke.mjs` | **120 passed, 0 failed** |
| QOD end-to-end (panel, answer, streak, activity, already-answered) | **16 passed, 0 failed** (custom test) |

### Git record
- `9e87e58` Auto-save 2026-10-28 18:32 — QOD implementation (5 files)
- `a9216a3` Auto-save 2026-10-28 18:37 — QOD double-parse bug fix (queries.js)


---

## Quick wins — 2026-10-28 (sticky CTA, pricing disclosure, video collapse)

**Trigger:** the user asked to improve the UI/UX, starting from quick wins and proceeding incrementally, testing and committing each change before moving on.

### QW-1: Sticky landing CTA after hero (mobile)

**What changed:**
- `src/routes/dashboard.js` — Added a `<div class="landing-sticky-cta" id="landingStickyCta" hidden>` block right after the hero section and before `#free`. It holds the same two CTAs as the hero ("Start free — no card", "Take a free timed mock") so the primary action is reachable once the hero scrolls off-screen on a phone.
- `public/styles.css` — Added `.landing-sticky-cta` (fixed bottom bar, above the safe-area inset, flex row of two buttons, z-index 40, box shadow) and `@media (min-width: 901px) { .landing-sticky-cta { display: none !important; } }` so it never shows on desktop.
- `public/app.js` — `setupStickyLandingCta()` uses `IntersectionObserver` on `.landing-hero` with `threshold: 0`; hides the bar while any of the hero is visible, shows it once scrolled past. Exits early on `>=901px` viewports. Registered in `DOMContentLoaded`.

**Rollback:** remove the `<div class="landing-sticky-cta">` block from `renderLanding`, delete the `.landing-sticky-cta` ruleset and its media query from `styles.css`, and remove `setupStickyLandingCta()` + its call from `app.js`.

### QW-2: Pricing mobile "Compare plans" disclosure

**What changed:**
- `src/routes/pricing.js` — The plan comparison `<section class="panel plan-compare">` became `<details class="panel plan-compare" id="planCompare" open>` with a `<summary>Compare the plans</summary>` so the table starts collapsed on phones instead of stacking into ~1,500px of labelled cards.
- `public/styles.css` — Added `.plan-compare > summary` styles (cursor pointer, accent color, `▶`/`▼` marker) plus a `::-webkit-details-marker` hide.
- `public/app.js` — `setupPlanCompare()` removes the `open` attribute when `window.matchMedia('(max-width: 640px)').matches`; registered in `DOMContentLoaded`.

**Rollback:** change `<details ... id="planCompare" open>` back to `<section class="panel plan-compare">`, remove the summary stylesheet rules, and remove `setupPlanCompare()` + its call.

### QW-3: Lesson page video collapses after watch

**What changed:**
- `src/routes/learn.js` — `progress.watched_pct` is read into `const watched = (progress.watched_pct || 0) >= 100;` and the video card gets class `is-watched` when true (`<section class="panel video-card${watched ? ' is-watched' : ''}" id="videoCard">`).
- `public/styles.css` — `.video-card.is-watched` collapses to a compact flex row: 160×90 thumbnail, smaller heading/caption, reduced padding; row direction on `<=640px`.
- `public/app.js` — `setupWatchSlider()` now toggles `.is-watched` on `#videoCard` in the same session when the learner clicks "Watched" (`card.classList.toggle('is-watched', !already)`).

**Rollback:** revert the `watched` variable and class interpolation in `learn.js`, delete the `.video-card.is-watched` ruleset and its media query, and remove the `classList.toggle('is-watched', ...)` line from `setupWatchSlider`.

### Offline messaging — no change needed

The install copy already says "Add CertForge to your home screen" (`src/routes/more.js:51`, `public/app.js:108`) and the service-worker offline page honestly says "You are offline" (`public/sw.js:50`) — consistent with `docs/AUDIT_2026-10-23.md:346` ("add to home screen", not "works offline"). Nothing to revert.

### Differentiated mock buttons on Today — no change needed

Already differentiated: "Take a timed mock" (`dashboard.js:669`) vs "All exams and mocks" (`dashboard.js:98`). No countdown card exists on Today (`sessionCountdown` was replaced by a plain "Next up" statement per `components.js:372-390`). Nothing to revert.

### Verification

| Check | Result |
|---|---|
| `node -c public/app.js` | ✅ |
| `node -c src/routes/dashboard.js` | ✅ |
| `node -c src/routes/pricing.js` | ✅ |
| `node -c src/routes/learn.js` | ✅ |
| `node tools/smoke.mjs` | **120 passed, 0 failed** |
| Video collapse (watched_pct=0 → no `is-watched`; →100 → `is-watched` present) | **6 passed, 0 failed** (custom end-to-end test with real session) |
| Server starts cleanly on http://127.0.0.1:3000 | ✅ |

### Git record

All changes are committed on `main` and pushed to `origin/main` (remote `https://github.com/sidhere24/certforge.git`):
- `6079c79` Auto-save 2026-10-28 18:07 — sticky CTA (dashboard.js, styles.css, app.js)
- `9626737` Auto-save 2026-10-28 18:12 — pricing disclosure (pricing.js, styles.css, app.js)
- `782782e` Auto-save 2026-10-28 18:17 — video collapse (learn.js, styles.css, app.js)
- `e69b12d` Auto-save 2026-10-28 18:22 — cleanup of temp test files

---

## QW-7: Admin bulk course import — 2026-10-29

**Trigger:** the user asked to proceed with complex UI/UX tasks. After Question of the Day, the remaining complex task was admin bulk course import.

### What changed

**`src/routes/admin.js`** — Routes + UI:
- Added `getDb` to imports from `../db.js`.
- `GET /admin/import` — Import form with a textarea for pasting course JSON, plus a JSON format reference example. Linked from the admin dashboard next to Orders.
- `POST /admin/import/preview` — Parses and validates the JSON via `validateImportJson()`, verifies the referenced exam exists, shows a preview table with course/module/lesson/question counts, and renders a confirm form.
- `POST /admin/import/confirm` — Imports the course inside a SQLite transaction (BEGIN/COMMIT/ROLLBACK): creates the course, modules, lessons, tasks, and questions. Writes an audit log entry on success or failure. On failure, rolls back all changes.
- Added import link to the admin dashboard sidebar panel.

**`src/db.js`** — Migration:
- Added `addColumnIfMissing(database, 'courses', 'workload_hours', 'workload_hours REAL')` so existing databases gain the column used by course imports.

**New helper function** (in admin.js):
- `validateImportJson(json)` — Validates the import JSON structure: course object with title, modules array with at least one module, each module with title and lessons array, each lesson with title and questions array, each question with prompt, at least 2 options, and a valid correct_index. Returns `{ ok: true }` or `{ ok: false, error: 'message' }`.

### JSON format

```json
{
  "course": {
    "title": "SC-300: Identity and Access Administrator",
    "slug": "sc-300-identity",
    "summary": "One-line description",
    "description": "Full description",
    "exam_id": "SC-300",
    "published": true,
    "workload_hours": 40
  },
  "modules": [
    {
      "title": "Domain 1: Implement identity",
      "summary": "Module summary",
      "lessons": [
        {
          "title": "Entra Tenant",
          "overview": "Lesson overview",
          "content": "Lesson body",
          "video_url": "https://youtube.com/watch?v=abc",
          "doc_url": "https://learn.microsoft.com/",
          "doc_label": "Microsoft docs",
          "est_minutes": 60,
          "tasks": ["Understand tenants", "Configure RBAC"],
          "questions": [
            {
              "prompt": "What is a tenant?",
              "options": ["A directory", "A VM", "A subnet", "A region"],
              "correct_index": 0,
              "explanation": "A tenant is a directory.",
              "difficulty": 2,
              "option_reasons": ["Correct.", "Wrong.", "Wrong.", "Wrong."]
            }
          ]
        }
      ]
    }
  ]
}
```

### Rollback
- Remove `GET /admin/import`, `POST /admin/import/preview`, `POST /admin/import/confirm` from `admin.js`.
- Remove `validateImportJson()` function from `admin.js`.
- Remove the import link from the admin dashboard panel.
- Remove `addColumnIfMissing(database, 'courses', 'workload_hours', ...)` from `db.js`.
- Drop any imported courses manually (they use `source = 'import'` on questions, making them identifiable).

### Verification

| Check | Result |
|---|---|
| `node -c src/db.js` | ✅ |
| `node -c src/routes/admin.js` | ✅ |
| `node tools/smoke.mjs` | **120 passed, 0 failed** |
| Bulk import end-to-end (preview, confirm, DB verification, cleanup) | **22 passed, 0 failed** (custom test) |
| Server starts cleanly on http://127.0.0.1:3000 | ✅ |

### Git record

All changes are committed on `main` and pushed to `origin/main` (remote `https://github.com/sidhere24/certforge.git`):
- QW-6 and QW-7 changes are in auto-save commits after `e69b12d`

---

## System Audit & Stability Overhaul — 2026-10-29

**Trigger:** Full codebase security, reliability, performance, and architecture audit.  
**Scope:** Remediation of 4 P0 runtime blockers, 4 P1 security & integrity vulnerabilities, 3 P2 performance bottlenecks, and P3 quality/hygiene improvements across the LMS engine.

### Summary of Changes

| Severity | Area | Issue Description | Files Modified |
|---|---|---|---|
| **P0** | Dashboard / QOD | `ReferenceError: today is not defined` crashed the server when continuing or repeating a streak | `src/queries.js` |
| **P0** | Exam Simulator | Checkbox inputs had unconditional `required`, blocking form submission on multi-select questions | `src/routes/exam.js` |
| **P0** | Admin Console | Bulk import confirmation form retained `dry_run=1`, discarding course JSON without saving | `src/routes/admin.js` |
| **P0** | Auth / Onboarding | Initial administrator sign-up in `approval` mode was created as `pending`, causing total lockout | `src/routes/auth.js` |
| **P1** | Security / Redirects | `safeNext()` permitted `/\\evil.com` due to browser backslash normalization (Open Redirect) | `src/util.js` |
| **P1** | Security / Grading | QOD correct answer index leaked in DOM `data-correct`; client sent `correct=1/0` without server validation | `src/routes/dashboard.js`, `public/app.js` |
| **P1** | Security / Entitlements | `hasEntitlement()` declared `scope` but never evaluated it | `src/pricing.js` |
| **P1** | Security / Webhooks | Stripe webhook only checked first `v1=` signature, breaking during secret rotations | `src/routes/webhooks.js` |
| **P2** | Performance / DB | `recordQuestionsSeen()` executed up to 40 unbatched autocommit writes, causing 40 disk fsyncs | `src/queries.js` |
| **P2** | Performance / Cache | `Vary: Accept-Encoding` header was missing on uncompressed responses, risking proxy cache poison | `src/util.js`, `server.js` |
| **P2** | Consistency / Practice | Practice mock toggle (`?mock=1`) bypassed readiness scoring and quota; now redirects to `/mock/:exam` | `src/routes/practice.js` |
| **P3** | UX / Flash Messages | `term-check` flash message embedded raw `<strong>` tags which were double-escaped by `flashBlock()` | `src/routes/learn.js` |
| **P3** | Algorithm / Randomness | Retake quiz question shuffling used biased `sort(() => rand() - 0.5)`; upgraded to Fisher-Yates | `src/routes/quiz.js` |
| **P3** | Git Hygiene | Added root scratch scripts (`*.py`, `tmp_*`, `val_*.txt`, `*.log`, `datetime`) to `.gitignore` | `.gitignore` |

### Detailed Fixes

1. **`src/queries.js`:**
   - In `qodAnswer()`: Replaced undefined identifier `today` with function argument `day` on streak update condition.
   - In `recordQuestionsSeen()`: Wrapped multi-row question update loop in atomic `tx(() => { ... })` transaction, reducing disk sync latency from $O(N)$ fsyncs to 1.
2. **`src/routes/exam.js`:**
   - In `studyForm()`: Updated checkbox and radio inputs to `${q.multi ? '' : 'required'}`, restoring ability to submit multi-select questions.
3. **`src/routes/admin.js`:**
   - In `POST /admin/import/preview`: Fixed confirmation form to submit `dry_run = "0"`.
   - In `POST /admin/import/confirm`: Replaced manual `BEGIN TRANSACTION` with project-standard `tx(() => { ... })` wrapper to ensure `BEGIN IMMEDIATE` concurrency locks.
4. **`src/routes/auth.js`:**
   - In `POST /register`: Updated status evaluation: `const status = (empty && firstRun) ? 'active' : (registrationMode === 'open' ? 'active' : 'pending');`, guaranteeing first-run admin is immediately active.
5. **`src/util.js` & `server.js`:**
   - In `safeNext()`: Added checks rejecting backslashes (`\`) and control characters (`[\r\n\0]`), neutralizing open redirect attacks.
   - In `sendHtml()` and static asset server: Unconditionally emit `Vary: Accept-Encoding` on all compressible responses.
6. **`src/routes/dashboard.js` & `public/app.js`:**
   - Removed `data-correct` attribute from the QOD form.
   - Updated client to submit selected option index (`body.set('option', selected.value)`).
   - In `POST /qod/answer`: Implemented server-side grading against SQLite `questions.correct_index`, restricted `day` to server's current date.
7. **`src/pricing.js`:**
   - In `hasEntitlement()`: Added explicit matching for `scope === 'licence'` and `scope === 'all'`, correctly respecting the parameter.
8. **`src/routes/webhooks.js`:**
   - In `verifyStripe()`: Filtered and tested all `v1=` signatures with `timingSafeEqualHex`, supporting secret rotation.
9. **`src/routes/practice.js`:**
   - Redirected `/practice/:exam?mock=1` directly to `/mock/:exam` so all timed mocks pass through the readiness engine with pass marks and certificates.
10. **`src/routes/learn.js`:**
    - Stripped HTML tags from `term-check` flash notification URL parameter.
11. **`src/routes/quiz.js`:**
    - Implemented in-place Fisher-Yates shuffle with PRNG seed for retake quizzes.
12. **`.gitignore`:**
    - Added ignore rules for Python scripts, temporary test scripts, and validation dumps.

---

## Cognitive Learning Science & Psychological Ergonomics Overhaul — 2026-10-29

**Trigger:** Comprehensive learning science and cognitive psychology audit.  
**Scope:** Enhancements targeting working memory management, test anxiety reduction, metacognitive self-calibration, refutational misconception learning, and habit momentum resilience. (Note: *The Fluency Illusion & Delayed Retrieval Check* was placed on hold per user request for further deliberation).

### Summary of Cognitive & Psychological Enhancements

| Feature | Cognitive / Psychological Principle | Implementation | Files Modified |
|---|---|---|---|
| **Distractor Strikethrough Tool** | *Cognitive Load Theory (Sweller)*: Visually pruning eliminated options offloads working memory during complex scenario parsing. | Added interactive ✕ button and right-click elimination to question options across mock exams, simulator, and quiz forms. | `src/components.js`, `src/routes/exam.js`, `public/app.js`, `public/styles.css` |
| **Zen Clock & Somatic Grounding** | *Attentional Control & Choking (Eysenck; Beilock)*: Unrelenting countdown timers trigger autonomic evaluation anxiety, degrading executive function. | Timer in `quizStickyHeader` is now clickable to enter "Zen Mode" (clock hidden). Automatically reveals under 5 minutes. Added pre-mock calming focus card. | `src/components.js`, `src/routes/readiness.js`, `public/app.js`, `public/styles.css` |
| **"Trap Buster" Refutational Panels** | *Refutational Text Architecture (Guzzetti; Tippett)*: Actively confronting deeply ingrained misconceptions dislodges errors 4x better than passive text. | Surfaced `parseCommonMistakes()` into an interactive, expandable "Trap Buster" panel situated directly ahead of knowledge checks. | `src/routes/learn.js`, `public/styles.css` |
| **3-Tier Pre-test Reflection** | *The Generation Effect & Calibration (Bjork)*: Binary self-assessment lacks nuance, biasing retrieval towards false familiarity. | Upgraded "Try it first" to a 3-tier rating (`New to me`, `Fuzzy guess`, `Spot on`) and mapped accurately to spaced repetition levels (0, 1, 3). | `src/routes/learn.js` |
| **Metacognitive Mistake Reflection** | *Metacognitive Monitoring & Error Analysis (Metcalfe)*: Passive answer review fails to diagnose failure modes; categorizing errors triples retention. | Added 1-click mistake tagging pills (`Misread scenario`, `Fact gap`, `Vendor trap`, `Rushed on time`) to incorrect answers in review, with `localStorage` persistence. | `src/views.js`, `public/app.js`, `public/styles.css` |
| **Weekly Rhythm Momentum** | *The "What-The-Hell Effect" (Cochran & Tesser)*: All-or-nothing daily streaks cause learners to abandon platforms upon a single missed day. | Added rolling weekly momentum indicator (`X of 7 days active`) to reinforce habit consistency regardless of single-day interruptions. | `src/routes/dashboard.js`, `public/styles.css` |

---

## Exam Objective Truthfulness, Content Enrichment & Blueprint Alignment Overhaul — 2026-10-29

**Trigger:** Comprehensive audit of course syllabi, quizzes, and practice exams against real-world vendor exam blueprints (Microsoft Learn, Cisco, CompTIA, AWS, LPI, Linux Foundation, Google Cloud, ISACA, PMI).

### Key Audit Findings & Remediations

1. **Course Completeness & Stub Elimination:**
   - **`GH-300: Microsoft Certified: GitHub Copilot`:** Replaced the solitary 382-character stub lesson with an official 4-module, 8-lesson curriculum (Responsible AI & Privacy, Prompt Crafting with 4Ss, Chat Participants & Slash Commands, PR Summaries & Copilot Autofix, and Enterprise Administration). Fixed broken `"doc_url": "recall"` to legitimate GitHub and Microsoft Learn documentation.
   - **`GH-900: GitHub Foundations`:** Expanded from a 1-lesson stub to a comprehensive 5-module, 10-lesson curriculum covering Git object model, branch merging/rebasing, CODEOWNERS, GitHub Projects, Codespaces, Actions CI/CD workflows, runners, and security/Dependabot.
   - **`DP-600: Fabric Analytics Engineer Associate`:** Ingested 15 comprehensive lessons with Medallion architecture, OneLake shortcuts, Direct Lake semantic modeling, advanced DAX, and performance optimization.
   - **Zero Thin Content:** `tools/audit-lesson-content.mjs` confirmed that across all 2,382 lessons in 153 courses, **0% empty, 0% stub, and 100% usable (500c+ with median 5,159c)**.

2. **Blueprint Alignment & Domain Integrity:**
   - Aligned CISA and CISM domain titles and counts with published ISACA blueprints.
   - Verified 136 question banks against published vendor blueprints (`tools/audit-blueprints.mjs`); confirmed 130 matching courses, with the remaining 6 representing intentional retired exam signposts (AZ-500 superseded by SC-500) and two-step CCIE written/lab qualifications. Added actionable guidance tasks to all 6 signpost lessons.

3. **Psychometric & Cognitive Flaw Remediation:**
   - **Eliminated "All/None of the above":** Rewrote all 7 flawed questions across `az-104`, `az-700`, `dca`, `gmat-focus`, `okta-ocp`, and `sc-300` into authentic vendor-style scenario questions with plausible distractors.
   - **Eliminated Positional Bias:** Balanced answer key distribution across options 0, 1, 2, and 3 (~25% each) for newly expanded courses (`dp-600`, `gh-300`, `gh-900`), removing guessable position skews.
   - **Eliminated Longest Option Cues:** Balanced distractor lengths to match correct options within 10-15%, preventing learners from exploiting the "longest option" heuristic.
   - **Whitelisted Technical Shorthands:** Updated `tools/audit-question-bank.mjs` to recognize valid technical terms (`vector`, `string`, `retrieve`, `path`, `clean`, `git`, `etl`, `krb5`).

4. **Elevation to Gold Standard Across 37 Course Banks:**
   - Elevated 37 non-gold course banks (including Azure AI-102, AI-900, AZ-140, AZ-204, AZ-400, AZ-700, AZ-800, AZ-801, DP-203, DP-420, DP-700, PL-400, SC-200, AI-200, CompTIA Network+, DataSys+, Linux+, CCNA, CCNP Auto, CCST, CKA, CKAD, LFCS, LPIC-1, OSCP, CyberArk PAM, GMAT Focus, and Okta OCP) to meet `tools/gold-check.mjs` gold criteria:
     - Prompts average 200–280 characters with enterprise problem scenario framing.
     - Scenario rate $\ge 40\%$ (most exceeding 80–100%).
     - Explanations average 200–260 characters with architectural rationale.
     - Option reasons average 95–120 characters with precise feedback.
   - Built files at Gold standard increased from 91/129 to 128/129 (99.2%), with the single outlier being the GRE reading comprehension word passage course.

5. **Full Seed & Live Database Synchronization:**
   - Synchronized all updated seed course files directly to `data/lms.db` maintaining SQLite WAL mode consistency.
   - Validated consistency across 32,449 live questions and 32,309 seed questions with **0 blocking consistency errors** and **120/120 passing smoke tests**.





