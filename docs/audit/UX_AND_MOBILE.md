# CertForge — UX & Mobile Audit

**Date:** 2026-10-20
**Author:** UX audit subagent (read-only pass; only this file was written)
**Scope:** `src/views.js`, `src/components.js`, `src/routes/{learn,quiz,practice,exam,catalog,dashboard,flashcards,study}.js`, `src/queries.js`, `src/mastery.js`, `src/appearance.js`, `public/styles.css`, `public/app.js`, `public/designs/*.css`, `seed/raw/DESIGN_PRESETS.json`, plus a read-only SQLite query against `data/lms.db`.
**Live app:** `http://127.0.0.1:3000`, signed in as the seeded admin (Siddardha Mandava, `admin` role, 53 enrolments).

### How this was tested (read this first, it bounds the claims)

The session's desktop-browser tool was not connected (`browser.disconnected` on every call), so **the audit was run by driving headless Google Chrome over the DevTools Protocol** (`Input.dispatchMouseEvent`, `Runtime.evaluate`, `Page.captureScreenshot`, `Emulation.setDeviceMetricsOverride`). Same engine, same rendering, real layout and real computed styles; the only difference from the desktop tool is that pointer input is synthesised rather than human. Screenshots were taken at every state and are cited by name throughout (all in `…\Temp\opencode\cf-audit\shots\`).

**Viewports used**

| Label | CSS px | DPR | Used for |
|---|---|---|---|
| desktop | 1440 × 900 | 1 | primary pass |
| laptop | 1024 × 768 | 1 | rail-hover reflow test |
| tablet | 820 × 1180 | 2 | the "800px layout" the brief mentions |
| phone | 390 × 844 | 3 | real phone (iPhone 14 class) |

**What was actually exercised:** navigation of all 10 required pages; opening the top-bar "Contents" disclosure; clicking palette cells, the flag button, Next/Previous/Review-answers/Submit; flipping a flashcard; playing the walkthrough video (thumbnail → iframe); hovering the left rail with a real pointer; tabbing 12 stops to observe focus; opening the exam case study; measuring contrast, tap-target sizes, heading order, sticky geometry, horizontal overflow and scroll height on every page at two sizes; and applying all six design skins live.

**What I did not verify:** real iOS/Android rendering (only Chromium's emulation), screen-reader output (axe/behaviour not run), the six skins on a real phone (measured at desktop only), and the signed-out experience beyond the login page.

This audit does **not** repeat `docs/UX_RESEARCH.md`. Several findings in that document are now **fixed** (one-question-at-a-time quiz, `.prose` measure of 72ch, the knowledge check moved directly under the content, the progressive-disclosure panels, the framed distractor analysis, the deleted manufactured countdown, the "Related practice questions" links). Those are credited in §10. What follows is what is still wrong, measured on the running product.

---

## 1. Headline

The product is not badly designed. It is well-resourced, the reading measure is right, the palette is coherent, the per-option distractor analysis is genuinely best-in-class, and the one-question-at-a-time quiz exists. What it has is **three live JavaScript/HTML bugs on the primary "finish and pass" path, a lesson sidebar that physically overlaps itself, a 22,000-pixel Insights page, and a mobile layout that overflows sideways on two of the ten pages.**

Ranked by "how much does this cost a learner at 10pm":

1. **The end-of-quiz review screen throws `TypeError: cards.map is not a function` and never opens.** Every quiz and every practice drill ends in a dead button.
2. **The lesson's single next-action CTA tells a learner who scored 1/28 to skip to the next lesson** (`attempt.score` is `undefined` → `NaN` comparison).
3. **The lesson page's right sidebar overlaps itself by 57px and hides 195px of content**, and the docked video leaves 171px of dead space.
4. **"Submit answers" is visible on question 1 of 20**, next to "Next →" — two purple primary buttons, because `.btn { display: inline-flex }` defeats the `hidden` attribute.
5. **/progress overflows 172px sideways on a phone** — the whole page is laid out at 562px inside a 390px viewport, so the third stat card, the "Do this next" panel and every paragraph are cut off. (Its 22,627px height was 15,297px of uncapped domain bars; a concurrent working-tree change to `src/queries.js` has since scoped that list to the course's own exam and brought the page to 7,717px — see §13. The sideways overflow is untouched by that change and is still live.)

---

## 2. The 30-second test, page by page

"What does the learner see, and what is the ONE thing they should do?"

| Page | What lands in the first screen | The one thing | Is it obvious? |
|---|---|---|---|
| `/` (Today) | "Welcome back, Siddardha Mandava", 4 widget toggles, a **"Continue studying → Resume"** card, then a **"START NOW"** panel with the same lesson and a **"Start lesson"** button, then 4 stat cards | Start the lesson | **No.** Two surfaces name the same lesson with two different button labels ("Resume" vs "Start lesson"). The milestone line reads `4 lessons until Day 1: Identity &amp; Tenant Core mastery` — a **double-escaped entity visible on the dashboard** (`dashboard.js:219` escapes, `dashboard.js:297` escapes again). The stat card says "Lessons **0/1220** complete" — a library-wide total, not the learner's course. |
| `/catalog` | "Your library", a count line, a 400px search box, 15 vendor chips, a List/Cards toggle stranded at the far right, 75 rows | Search or pick a course | **Partly.** The list is **6,321px** tall (14,947px on a phone) and 75 of the 75 rows show an empty progress bar and "Not started" — a whole column of nothing. The "RETIRES 2026-11-30" badge **overlaps the `MS-102` exam-code chip and the course title** in the list row. |
| `/vendors` | Vendor chips + a list of vendor cards | Pick a vendor | Similar to catalog: **3,925px** desktop / 7,639px phone. |
| `/lessons/760` | H1 + "In progress" badge, then a **726×408 video thumbnail** filling the screen, then "In this lesson you will" | Read the lesson | **No.** The video is first, and the lesson's own caption says *"The text below is the reference; the video is the same material shown"* — the redundant copy leads. The knowledge check ("Check yourself — 28 questions") is ~4,000px down. The right sidebar overlaps itself (see §4). |
| `/lessons/760/quiz` | "Quiz: … — knowledge check", "28 questions · 1 previous attempt, best 1/28", "This is a fresh mix: 20 of the 28", a sticky "Question 1 of 20 · 0 answered · 20 to go \| 0 flagged", a 20-cell palette, the Q1 card | Answer Q1 | **No.** "Next →" and "Submit answers" are **both purple primaries, both visible from Q1**. And the button you press at the end ("Review answers") throws. |
| `/practice/SC-300` | "SC-300 practice", "20 questions drawn from 443 · balanced easy/medium/hard and weighted to the exam's own domains", 6 chips, the Q1 card | Answer Q1 | **No.** Same Submit bug. The six chips (10 / 20 / 40 / Draw a different set / Untimed / Timed mock exam) do six different things with no explanation of what "Untimed" vs "Timed mock exam" actually changes. |
| `/flashcards` | "Recall", "Mastered 0/4062" + an empty bar, **35 filter chips** (13 vendor + 22 exam), then 20 cards | Flip a card | **No.** 35 chips come before the first card. On every card the loudest text is a 3-line uppercase category path ("DOMAIN 1: PLAN AND MANAGE AN AZURE AI SOLUTION > 1.1 SELECT THE APPROPRIATE MICROSOFT FOUNDRY SERVICES") — identical on all 20 cards — and the question sits under it. The **Again/Hard/Good/Easy buttons are enabled before the card is flipped**, so a learner can grade a card whose answer they have never seen. |
| `/exam` | "Exam simulator", two mode cards ("Non-reversible series", "Practice by exam"), then 9 exam sections × 1 case study | Pick a case study | **Partly.** The two mode cards are links but carry **no button, no arrow, no "Start"** — they read as information panels. Heading order jumps **H1 → H3** ("Non-reversible series"). |
| `/progress` | "Insights", 4 stat cards, "Do this next → Read it", "Pace & plan", then "Domain readiness" | Read the next section | **Top is clear, the rest is not.** The page was **22,627px** tall on desktop and **24,407px** on a phone, with a single "Domain readiness" panel of **15,297px** covering 362 domains from 74 different exams (now 7,717px / 7,656px after the concurrent fix noted in §13). On a phone the page also **overflows 172px sideways** — the content is laid out at 562px inside a 390px viewport. |
| `/settings` | "Settings", Profile / Design / Colour theme + Accent / Study plan / Email / Referrals / Password / Your data, plus a floating save bar | Pick a design | **No.** The page **scrolls sideways by 1,036px** on desktop because the six design-picker radio inputs are 1,440px wide each. |
| `/courses/sc-300-…` | H1, description, a **"Continue: 1.1 Configure and manage a Microsoft Entra tenant"** button top-right, an orphan description card, "Your progress 0/16 lessons · 0%", "Key facts", "Skills measured" | Continue the course | **Yes at the top, no after.** The curriculum sits 1,200px down under two SEO-ish panels. The last thing on the page is a **"Free to study — Create an account to work through the full question bank"** panel shown to a signed-in, enrolled learner with no CTA. |

---

## 3. Broken interactions (P0 — these are bugs, not opinions)

### 3.1 The end-of-quiz review screen throws and never opens
`public/app.js:634` calls `cards.map(...)` where `cards` is a `NodeList` from `form.querySelectorAll('.question')`. **`NodeList` has no `.map`.**

Reproduced on the running app, console output captured:

```
Uncaught TypeError: cards.map is not a function
    at app.js:634
```

Reproduction: `/lessons/760/quiz` → click palette cell 20 → the button reads "Review answers" → click it. Result measured after the click:

```
{ reviewHidden: true, reviewDisplay: "none", reviewPaletteCells: 0 }
```

The `#quizReviewText` *is* updated ("20 of 20 questions are still unanswered…"), so the handler runs up to line 634 and dies. Consequences:
- The "Before you submit" panel — the whole reason the one-question-at-a-time design exists — never opens.
- Its per-question jump palette is never built.
- Its "Submit answers" button (appended at `app.js:685`) is inside the panel, so it never appears.
- The same `single` branch is used by `/practice/:exam`, so **every practice drill ends the same way**.

Fix: `cards` → `Array.from(form.querySelectorAll('.question'))` at `app.js:596`. One line.

### 3.2 The lesson's next-action CTA tells a failed learner to move on
`src/routes/learn.js:193`:

```js
const pct = attempt.total ? (attempt.score / attempt.total) * 100 : 0;
if (pct < 70) { return { … label: `Retake - ${attempt.total - attempt.score} to fix` … }; }
```

`attemptSummary()` (`src/queries.js:282`) returns **`{ attempts, best, total }` — there is no `score` column.** So `attempt.score` is `undefined`, `undefined / 28 * 100` is `NaN`, and `NaN < 70` is `false`. The "Retake — N to fix" branch is **dead code** and the CTA always falls through to the next lesson.

Verified against the database for this exact account:

```
quiz_attempts: { id: 81, lesson_id: 760, score: 1, total: 28 }
```

And the rendered page says, side by side:

> Check yourself — 28 questions on this lesson · **best 1/28** over 1 attempt
> **Next: 1.2 Create, configure, and manage Microsoft Entra identities**

The learner scored 1 out of 28 and the product tells them to skip ahead.

Fix: use `attempt.best` (the query already returns it) — `const pct = attempt.total ? (attempt.best / attempt.total) * 100 : 0;` — and make the strip's copy say what the number means.

### 3.3 "Submit answers" is visible from question 1
`app.js:658` sets `submit.hidden = true`, and the HTML carries the `hidden` attribute. It still renders, because:

- `public/styles.css:286` — `.btn { display: inline-flex; … }` (author stylesheet)
- UA `[hidden] { display: none }` (user-agent stylesheet)

Author rules beat UA rules at equal specificity, so `display: inline-flex` wins. Measured in the browser:

```
{ submitHiddenAttr: true, submitDisplay: "flex", submitVisible: true }
```

`display` computes to `flex` rather than `inline-flex` because the button is a flex item in `.quiz-nav-row` and flex items get blockified.

Visible on `/lessons/760/quiz` and `/practice/SC-300` at both desktop and phone sizes: a purple **"Submit answers"** sitting under the primary **"Next →"**, on question 1 of 20. A learner can submit a 1-of-20 attempt, and the two competing primaries give no guidance about which is the real "next".

Fix: add a global `[hidden] { display: none !important; }` to `styles.css`. This is the correct place to fix it, because `hidden` is used in at least five places (`#qSubmit`, `#quizReview`, `#qPrev`/`#qNext`, `.crow[hidden]` at line 915 is a one-off patch for exactly this class of bug) and one of them has already been patched individually — a sign the global rule is missing.

### 3.4 Clicking a palette cell does not move focus
`app.js:711` calls `target.focus()` on `<fieldset id="q7">`. A `<fieldset>` without `tabindex` is not focusable, so the call is a no-op. Measured after clicking palette cell 7:

```
{ activeEl: "BODY#", pos: "Question 7 of 20", focusedQuestion: "q6" }
```

`document.activeElement` is `BODY` — for a screen-reader user the virtual cursor jumps to the top of the document while the visual position jumps to Q7. Fix: `target.setAttribute('tabindex','-1')` in the markup, or focus the first radio inside the fieldset.

### 3.5 The Settings page scrolls 1,036px sideways
`public/styles.css:1065`:

```css
.design-card input { position: absolute; opacity: 0; pointer-events: none; }
```

with no `width: auto` — so the global `input, select, textarea { width: 100% }` (line 302) applies, and with no positioned ancestor the radio is laid out at the full containing-block width. Measured:

```
desktop: 6 × input, each 1440px wide at x = 372/704/1036 → page scrollWidth 1440+1036
mobile (390px): 6 × input, each 390px → page overflows 61px
```

Fix: `.design-card input { width: auto; }` (matching the existing `.skin-option input { width: auto; }` at line 633, which is why the *theme* picker does not overflow).

### 3.6 The design picker has no visible focus indicator
`styles.css:306` — `input:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }` has specificity (0,1,1) and beats the global `:focus-visible { outline: 2px solid var(--accent) }` (0,1,0). The design/theme radio inputs are then `opacity: 0`, so the replacement `border-color` + `box-shadow` are painted on an invisible element. **Net result: tabbing through the design picker produces no focus indicator at all.** This is a WCAG 2.2 **2.4.7 Focus Visible (AA)** failure, and it also risks **2.4.13 Focus Appearance (AA)**, since the 3px `var(--accent-soft)` halo is a low-alpha tint.

Fix: give the hidden radios a visible custom focus ring on their label, e.g. `.design-card:focus-within, .theme-option:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }`.

---

## 4. The navigation model

**Verdict: four navigation systems fight each other on the lesson page, and the app-level navigation changes shape depending on which page you are on.**

### 4.1 The left rail is a different navigation system on every lesson
`views.js:200` — `layout({ rail: true })` puts `class="is-rail"` on `<body>`, and `styles.css:1305–1340` collapses the sidebar from 252px to a **74px icon strip** with `overflow: hidden`, and restores the labels only on `:hover`.

Measured on `/lessons/760`:

```
railLinks: [{t:"Today", title:"", aria:null, w:49}, … {t:"Security log", title:"", aria:null, w:49}]
```

- **No `title`, no `aria-label` on any of the 9 links.** The text is in the DOM (screen readers are fine), but a sighted user gets nine unlabelled glyphs. There is no tooltip.
- **Hover is the only way to see the labels.** On a touch device `:hover` never fires — a phone/tablet user has nine unlabelled icons and no way to reveal what they are.
- **The nav is a different shape on the lesson than everywhere else.** `/lessons/760` = icon rail; `/lessons/760/quiz`, `/catalog`, `/progress`, `/settings` = the labelled 252px sidebar. A learner who learns "the blue book icon is Library" on the lesson page lands on a completely different-looking sidebar when they open the quiz.

### 4.2 Hovering the rail re-wraps the lesson you are reading
`styles.css:1312` — `body.is-rail .sidebar:hover { width: 268px; flex-basis: 268px; }`. The sidebar is a flex item of `.app-shell`, so expanding it by 194px shrinks `.app-main`.

Measured on `/lessons/760` at **1024×768** (a realistic laptop-browser width), with a real pointer move onto the rail:

```
before hover: prose width 536px, main 536px, sidebar 74px
after  hover: prose width 342px, main 342px, sidebar 268px
```

**The lesson text column loses 194px (36%) and every line re-wraps** while the pointer is on the rail. At 1440px the `.page` is already at its `max-width` so nothing moves — which is why it is invisible on a large monitor and destructive on a small one.

### 4.3 Four systems on one page
On `/lessons/760` at once: (a) the top-bar **"Contents"** disclosure — the full course tree, 4 modules / 16 lessons; (b) the **left icon rail** — app sections; (c) the **right sidebar "In this lesson"** — the lesson's own headings; (d) the **bottom prev/next lesson buttons**. On mobile, a fifth: the **bottom nav**.

They are not redundant in principle, but they are **undifferentiated in the visual language**: all four are a list of links in the same type size, and nothing tells the learner which one answers "where am I in the course" vs "where am I in this lesson" vs "where am I in the app". The right sidebar's "In this lesson" is the only one with a different heading style, and it is the one that is broken.

**Where a user gets lost:**
- The mobile bottom nav has **no "Recall" (/flashcards) and no "Vendors" (/vendors)**. Its five items are Home, Practice (= `/exam`), Study (= `/catalog`), Progress, More (= `/settings`). A phone user has **no route to the flashcards at all** except by typing the URL or via a "Cards due" tile on the Today page — while on desktop, "Recall" is a first-class sidebar item under "Practice". The two navigation systems do not contain the same destinations.
- The **"Contents" disclosure is the only course-level navigator**, and it lives in the top bar, where it is 97px to the right of the breadcrumb and reads like a dropdown of the *page*, not the course. On mobile it opens a 343×560px panel that covers most of the screen.
- **The Today page and the course page disagree about "the next lesson".** Today points at `/lessons/1` ("Section 1.1: Microsoft Entra Tenant, Roles & Administrative Units", module 1 — the *Security & Enterprise Admin Multi-Track Suite* study plan); the SC-300 course page points at `/lessons/760` ("1.1 Configure and manage a Microsoft Entra tenant", module 334 — the SC-300 course). **Two parallel curricula for the same exam, with near-identical titles and no indication that both exist.** The Today page's "Continue studying" and "Start lesson" both go to `/lessons/1`; the course page's "Continue" goes to `/lessons/760`.

### 4.4 The mobile bottom nav is missing two destinations and overlaps the page by 5px
`.bottom-nav` is `position: fixed; bottom: 0` and measures **65px** tall (items 51px — good thumb targets, 78px wide). But `.app-shell { padding-bottom: 60px }` (`styles.css:1010`) leaves **5px of content permanently behind the bar**.

---

## 5. The lesson page's right sidebar is physically broken

This is the single worst layout defect in the product.

### 5.1 The panels overlap each other by 57px
`styles.css:408` — `.lesson-side .panel { position: sticky; top: 76px; }` applies **sticky positioning to all four sidebar panels**. In a container that is itself `position: sticky; max-height: calc(100vh - 5.4rem); overflow-y: auto`, the panels stack on top of one another.

Measured on `/lessons/760` at 1440×900, scroll position 0:

```
lesson-outline panel : top 216, bottom 474   (height 258)
next panel (Focus)   : top 417, bottom 603   ← starts 57px BEFORE the panel above ends
```

The outline's last two items — **"Common mistakes" (402–428) and "Where to read more" (428–455)** — are painted **underneath the Focus block panel**. This is visible in the screenshot: the word "Common mistakes" is sliced through the middle by the Focus block's top border.

### 5.2 195px of the sidebar is unreachable without discovering an inner scroll
```
sidebar: scrollHeight 1009, clientHeight 814 → needsScroll: true, overflow-y: auto
```

"Mark complete", "I watched the walkthrough" and the whole **"My notes" textarea** (288px tall) live below the fold of a 814px-tall scroll container. The learner has to find a scrollbar that is not obviously there, inside a page that is itself scrolling.

### 5.3 The docked video leaves 171px of dead space
`app.js:191–244` pins the walkthrough into the sidebar as you scroll (so the video is never lost). The mechanics:

1. `pinToSidebar()` measures `card.getBoundingClientRect().height` **while the card is still full-width** (726px wide → 408px thumb + caption = **565px**) and writes that to `--dock-h`.
2. The card is then made `position: fixed` at 360px wide, where its real height is **394px**.
3. `.lesson-side.has-dock { padding-top: var(--dock-h) }` reserves **565px** for a card that occupies **394px**.

Measured with the video docked (scroll 1400):

```
lesson-side padding-top : 565px
docked card rect        : top 67, left 961, 360 × 394, position: fixed, z-index 30
outline panel           : top 708  → 171px of empty column between the card (bottom 461) and the panel
sidebar scrollHeight    : 1574 vs clientHeight 814 → 760px must be reached by scrolling inside the sidebar
```

So on every lesson, once you scroll, the right column shows a floating video, a **171px hole**, and then three panels of which only the first is on screen — with the other 760px behind an inner scrollbar.

### 5.4 The video is the first thing on the page and is explicitly the redundant copy
The lesson renders `<div class="video-slot">` **before** the contract, the warm-up and the prose, at **726×408** — it occupies the entire first screen. Its own caption says:

> "The text below is the reference; **the video is the same material shown.**"

The learner is asked to watch the duplicate of the text before reading the text. The right behaviour for a reading-first product is: text first, video in the disclosure stack with the lab and the interview bank, or video behind an explicit "Watch the walkthrough" affordance with its length in the label.

---

## 6. Mobile

The real breakpoints are `768px` (sidebar ↔ bottom nav), `860px` (lesson-layout → one column), and `900px` (sticky sidebar, video docking, rail collapse). The measurements below are from **390×844** unless stated.

### 6.1 What a phone gets — the good
- **The reading measure is right on a phone.** `.prose` is 621px / ~63 characters on desktop; at 390px it reflows to one column and stays comfortable.
- **Option rows are 44px+** (`@media (max-width: 600px) { .option { min-height: 44px } }`) — good thumb targets for a quiz.
- **The bottom nav is well built**: 65px tall, five 51×78px items with icons + labels, `Home / Practice / Study / Progress / More`, and the active item is coloured (`aria-current` on the sidebar equivalent).
- **The one-question-at-a-time quiz is the right pattern on a phone** — the quiz page is **1,600px** tall total versus the lesson's 12,155px.

### 6.2 What a phone does not get

| Problem | Measurement |
|---|---|
| **The current question is rendered under the sticky topbar** | On a fresh load of `/lessons/760/quiz` at 390px: topbar height **142px**, question top **0**, overlap **142px**. The first two lines of the question are sliced in half. `show(0)` calls `stage.scrollIntoView({block:'start'})`; `styles.css:1134` sets `scroll-margin-top: 5.5rem` on `.question` **but the scroll target is `#qStage`, which has no scroll-margin** — so the rule misses exactly the element that is scrolled to. **WCAG 2.4.11 Focus Not Obscured (Minimum), AA.** |
| **No persistent quiz progress on a phone** | `@media (max-width: 768px) { .quiz-sticky-header { position: static } }` — the "Question 7 of 20 · 5 answered · 15 to go" strip scrolls away. On a train, with one question on screen, there is no way back to the palette. |
| **The mobile topbar is 142px of chrome** | The full account block (avatar + full name + ADMIN pill + "Sign out") is on every page, above the content, on a 390px screen. The name is also truncated to **"S…"** in the collapsed sidebar. |
| **/progress overflows 172px sideways** | `main.page` measures **562px** inside a 390px viewport (`scrollWidth − clientWidth = 172`). The third stat card, the "Do this next" panel and the whole content column are cut off. **WCAG 1.4.10 Reflow, AA.** Root cause measured: `main.page` is a **flex item** of the column-flex `.app-main`, and `.page` (`styles.css:271`) has no `min-width: 0`, so its automatic minimum size equals its min-content width; the min-content of the "Activity · 30 days" panel is **511px**, driven by `.heatmap` (`styles.css:939`) — a `grid-auto-flow: column` row of 365 fixed 12px cells with `overflow-x: auto`, which still contributes min-content to its ancestors. `.bento > .panel` (`styles.css:555`) likewise has no `min-width: 0`. |
| **/settings overflows 61px sideways** | The six design-picker radios, each 390px wide. |
| **The bottom nav covers 5px of content** | Nav 65px vs `.app-shell { padding-bottom: 60px }`. |
| **Tap targets below 24px — WCAG 2.5.8 Target Size (Minimum), AA failures** | `.habit-cell` = **20×20** (Today, Insights). `.mastery-cell` = **14×14** (Insights). `.palette-cell` = 32×32 and `.flag-btn` = 32×32 at ≤600px — these pass AA (24px floor) but not the 44px practical floor. |
| **The lesson page is 12,155px on a phone** | 7,128px on desktop. The sticky sidebar is disabled below 900px, so "Mark complete" and "My notes" drop to the very bottom of the page. |
| **The catalog is 14,947px on a phone** | 75 courses, every row with an empty progress bar. |

### 6.3 The 769–860px dead zone
Between 769px and 860px: the **full labelled 252px sidebar is visible**, the **bottom nav is hidden** (it only appears ≤768px), and the lesson layout has already collapsed to one column (≤860px). Measured at 820px: the sidebar takes **252px of an 820px screen** and there is no bottom nav. On a large phone in landscape, or a small tablet, the learner gets the desktop's worst of both.

---

## 7. Accessibility (WCAG 2.2 AA)

### Named failures

| SC | Level | Where | Evidence |
|---|---|---|---|
| **2.4.11 Focus Not Obscured (Min.)** | AA | `/lessons/:id/quiz`, `/practice/:exam`, phone | Topbar 142px overlaps the current question by 142px on load. Cause: `scroll-margin-top` set on `.question`, not on `#qStage` (`app.js:610`). |
| **1.4.10 Reflow** | AA | `/progress` (phone) | 172px horizontal overflow; `main.page` is 562px in a 390px viewport. |
| **1.4.10 Reflow** | AA | `/settings` | 61px horizontal overflow from `.design-card input { width: 100% }`. |
| **2.5.8 Target Size (Minimum)** | AA | Today + Insights | `.habit-cell` 20×20; `.mastery-cell` 14×14. |
| **2.4.7 Focus Visible** | AA | `/settings` Design picker | `input:focus { outline:none }` + `opacity: 0` on the radio → no indicator at all. |
| **1.4.3 Contrast (Minimum)** | AA | Catalog + Vendors | `.csep` (the "·" between "75 COURSES · 1068 LESSONS") is `rgb(141,136,121)` on `#fff` = **3.54:1** at 12.8px. **179 instances** on /catalog, **176** on /vendors. |
| **1.4.3 Contrast (Minimum)** | AA | 4 of 5 non-default skins | `.muted` — see §8. |
| **2.4.13 Focus Appearance** | AA risk | All inputs | Focus is `box-shadow: 0 0 0 3px var(--accent-soft)` — a low-alpha halo; needs a ≥3:1 check per skin. |
| **1.4.12 Text Spacing** | AA risk | `.lesson-nav a` | `white-space: nowrap` truncates long lesson titles; the spec's 0.12em letter-spacing cannot apply. |
| **4.1.3 / 2.4.3** | AA | `/exam` | Heading order H1 → H3 ("Non-reversible series"); the two mode cards are `<a>` with no role/label distinction from the surrounding text. |
| **2.1.1 Keyboard** | AA | Lesson rail | Labels are reachable only on `:hover`; a keyboard user tabbing the rail gets nine icons with no visible text (though the text is in the DOM, so the accessible name is present — the *visible* label is absent). |
| **1.2.2 Captions (Prerecorded)** | A | Lesson walkthrough | The YouTube embed is created without `cc_load_policy=1`; no transcript is offered. |

### What is genuinely good (do not regress)
- `.skip-link` → `#main-content`, working.
- `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }` — visible on every non-input control (verified after 12 tabs: the outline is `2px solid rgb(67,56,202)`).
- `prefers-reduced-motion` handled in two blocks.
- `aria-live="polite"` region in the layout; `role="status"` on `#notesStatus` and `#taskSummary`.
- `role="progressbar"` with `aria-valuenow/min/max` on every progress bar.
- `aria-pressed` on the flag button — verified: `true` after clicking, and the palette cell gains `is-flagged`.
- `aria-label="Option A"` matching the visible "A" key (2.5.3 Label in Name).
- `role="navigation"` + `aria-label` on the palette; `aria-current="page"` on sidebar items; `aria-label="Home/Practice/Study/Progress/More"` on the bottom-nav items.
- Review items carry a **text** "Correct"/"Incorrect" badge in addition to the colour border — 1.4.1 Use of Color is satisfied there.
- Option rows are real `<label>`+`<input type=radio>` — 44px minimum on mobile.
- The `hidden`-attribute bug (3.3) is the one place where a *visually hidden* element is exposed; everywhere else `hidden` is used correctly.

### One specific keyboard defect
`app.js:711` — `target.focus()` on a non-focusable `<fieldset>` leaves `document.activeElement === BODY` (measured). Palette navigation is therefore **visually correct and non-verbally correct**: the sighted learner lands on Q7, the screen-reader user is sent to the top of the document.

---

## 8. Visual hierarchy, consistency and the six skins

### 8.1 The type scale is right; the reading measure is right
- `.prose` is **621px ≈ 63 characters per line** at 16px — squarely in the 45–75 band, and **identical in all six skins**. This is the single best typographic decision in the product and it survived every redesign.
- H1 27.2px / H2 18.4px / body 16px / prose 16px / 1.6 line-height in the default skin. Reasonable.
- The panels are consistent: one `.panel` class, one radius, one border, one shadow token. Six skins, one component system.

### 8.2 But the scale is not stable across skins
Each design stylesheet sets a different base font size on `<html>`, and every `rem` in the app scales with it:

| Skin | `html` font-size | Nav item | `.muted` | Button text | H1 | `.muted` contrast |
|---|---|---|---|---|---|---|
| Studio | 16px | 14.24px | 13.12px | 14.08px | 27.2px | 4.95 ✓ |
| Campus | 15px | 13.35px | 12.30px | 13.20px | 25.5px | **3.39 ✗** |
| Arcade | 14px | 12.46px | 11.48px | 12.32px | 23.8px | 5.18 ✓ |
| Balance | 14px | 12.46px | 11.48px | 12.32px | 23.8px | **4.22 ✗** |
| Pro | **13px** | **11.57px** | **10.66px** | **11.44px** | 22.1px | **3.53 ✗** |
| Zen | 16px | 14.24px | 13.12px | 14.08px | 27.2px | **3.07 ✗** |

- **Four of six skins fail WCAG 1.4.3 on `.muted`** (computed against white: Pro 3.82:1, Campus 3.65:1, Balance 4.08:1, Zen 3.21:1; measured against the page surface in the browser, the figures above).
- **The Pro skin's 13px base makes 10.66px muted text and 11.57px navigation labels.** A 10pm reader on a laptop is already at the limit; 10.66px secondary text is below any reasonable floor and fails WCAG 1.4.4 (Resize text) in practice.
- The same H1 is 27.2px in one skin and 22.1px in another. The page does not look like the same product.

### 8.3 The six "designs" are one design in six palettes
`public/designs/*.css` is 21 lines each and changes only `--radius`, `--radius-sm`, `--font`/`--sans`/`--mono`, `--shadow-sm` and `html { font-size }`, plus a radius override on `.panel/.crow/.course-card/.btn/.chip` and a sidebar background. **The layout, the component set, the spacing rhythm and the information architecture are identical in all six.** The Arcade screenshot is the Studio screenshot in violet on black — the same sidebar, the same panels, the same "Focus block / Progress / My notes" stack, the same video card.

The settings page copy says *"Six directions, each drawn as a complete design — the shape, the spacing and the type."* That over-claims. Either build the differences (the preview files in `C:\CertForge\preview\styles\*.html` show the intended variety and are worth diffing against) or change the copy to "six palettes and type voices". Note that the code's own `DESIGN_PRESETS` data already carries a `watchOut` line for each design — the product is honest about the trade-offs in a way the Settings copy is not.

### 8.4 Other hierarchy problems seen
- **The Today page headline is double-escaped**: `4 lessons until Day 1: Identity &amp; Tenant Core mastery`. `dashboard.js:219` escapes `target.label`, then `dashboard.js:297` escapes the finished string again. It is the most prominent line on the dashboard.
- **The lesson page shows two identical breadcrumbs** — one in the top bar, one in the page body, both reading "SC-300: Identity and Access Administrator / Implement and manage user identities", 80px apart.
- **The lesson title row, the video and the sidebar outline are three competing "you are here" signals**, and the outline's highlight (JS scroll-tracking) lags the reader.
- **The catalog list has a column of nothing**: 75 rows each with an empty progress track and "Not started".
- **The course page ends with a marketing panel addressed to signed-out visitors** ("Free to study — … Create an account to work through the full question bank") shown to a signed-in, enrolled learner, with no CTA.

---

## 9. Interactive-element audit — the failures, named

| Page | Element | Problem |
|---|---|---|
| `/lessons/:id/quiz` | `#qNext` ("Review answers") | **Throws `TypeError`; the review screen never opens.** |
| `/lessons/:id/quiz` | `#qSubmit` ("Submit answers") | **Visible at Q1 of 20**; `hidden` defeated by `.btn { display:inline-flex }`. Two purple primaries. |
| `/lessons/:id/quiz` | `.palette-cell` | Clicking does not move focus (`activeElement` stays `BODY`). Mobile 32×32. |
| `/lessons/:id` | `.next-action` CTA | **Says "Next: 1.2 …" to a learner who scored 1/28.** |
| `/lessons/:id` | `.lesson-side` panels | **Overlap by 57px**; "Common mistakes" and "Where to read more" are covered by the Focus block. |
| `/lessons/:id` | "Mark complete" / "My notes" | **Unreachable without an inner scroll** (sidebar scrollHeight 1009 vs 814). |
| `/lessons/:id` | `.video-thumb` | Works (thumbnail → iframe, `aria-label="Play the walkthrough: …"`), but the video is 100% of the first screen and is the redundant copy of the text. |
| `/lessons/:id` | Focus block (50-min pomodoro) | Duplicate of the Today page's timer, and the **second** thing in the sidebar — above "Mark complete" and the notes. |
| `/lessons/:id` | "Check yourself" panel | Says "28 questions on this lesson" but the retake actually serves **20 of 28** (`take = round(28 × 0.7)`). The count is wrong. |
| `/` | `.start-now-milestone` | **Double-escaped `&amp;`** in the most prominent line on the page. |
| `/` | "Continue studying → Resume" vs "Start lesson" | **Two surfaces for the same action with different labels**, both → `/lessons/1`. |
| `/` | "START NOW" panel | **Three CTAs** (Start lesson / Open step 2 / Browse library). The evidence in `UX_RESEARCH.md` §3.7 says one. |
| `/` | "Lessons 0/1220 complete" | **Library-wide, not course-scoped** — reads as the learner's own progress. |
| `/catalog` | `.exam-status` ("RETIRES 2026-11-30") | **Overlaps the `MS-102` exam-code chip and the course title** in the list row. |
| `/catalog`, `/vendors` | `.csep` separators | **3.54:1 contrast**, 179 / 176 instances. |
| `/flashcards` | `.grade-btn` ×4 per card | **Enabled before the card is flipped** — a learner can grade an unseen answer. |
| `/flashcards` | `.flashcard-cat` | 3 lines of uppercase category path, identical on all 20 cards, louder than the question. |
| `/flashcards` | Card footer link | A 40-char truncated category fragment ("1.1 Select the appropriate Microsoft Fou…") that reads like a broken answer. |
| `/flashcards` | Chip rows | **35 chips before the first card.** |
| `/exam` | Two mode cards | Links with **no button, arrow or "Start"** — read as information, not actions. |
| `/exam/case/:id` | Case questions | The page says *"locked-backward: do not go back once you start answering"*, but all 3 questions render on one page with editable radios. **The instruction and the behaviour disagree.** |
| `/exam/case/:id` | `#exam-clock` | In a plain `<div class="notice">` — **not sticky**. A timed exam whose clock scrolls out of view. |
| `/progress` | "Domain readiness" panel | Was **15,297px** of 362 uncapped domain bars drawn from 74 different exams; no filter, sort or collapse. Now 387px / 7 rows, but only because a concurrent change to `src/queries.js` scoped `domainReadiness()` to the course's own `exam_id`. The Today page's "Show all 362 domains" button still lazy-loads the old, unscoped list — **two different lists of "domains" now exist**. |
| `/progress` | `.mastery-cell` | 14×14px. |
| `/progress` | Whole page | 7,717px desktop / 7,656px phone, and **172px sideways overflow on a phone** (the panel min-content chain in §6.2). |
| `/settings` | `.design-card input` | 1,440px wide → 1,036px horizontal overflow; **no visible focus**. |
| All pages | Top-bar account block | "Sign out" is a full-size button on every mobile page; the sidebar name is truncated to "S…". |
| All pages | `body.is-rail` sidebar (lesson pages) | **Hover-only labels**, no `title`, no touch path. |

---

## 10. What already works — keep it

Credit where it is due; several of these were open findings in `UX_RESEARCH.md` and have been fixed since:

- **The one-question-at-a-time quiz exists and works** (20 of 28 shown, 1 visible at a time), with a palette, a flag button that persists to the server, a sticky progress strip, and a retake that reshuffles into a different subset with the sentence *"A retake is meant to test what you know, not what you remember."*
- **The prose measure is 72ch** — 621px, ~63 characters — in all six skins.
- **The knowledge check now sits directly after the content**, not at the bottom.
- **The optional panels are real disclosures with a size preview in the label** ("Interview prep — 3 questions an interviewer asks on this topic").
- **The distractor analysis is framed** — "Why B is correct" / "Why the other options are wrong" — and it renders for 99.8% of questions.
- **"Related practice questions" now links** (`/lessons/772/quiz`).
- **The manufactured countdown is gone**, replaced by "Next up · about 45 min".
- **The lesson has a contract** ("In this lesson you will") derived from the real checklist, and a single next-action strip.
- **The video thumbnail is a lazy facade** — the YouTube iframe only loads when asked, and the label is "The text below is the reference; the video is the same material shown."
- **The Today page's "Show all 362 domains" is lazily fetched** — the pattern already exists on the dashboard; /progress just doesn't use it. (Note: that endpoint still returns the unscoped 362-domain list while `domainReadiness()` now returns only the course's own — see §13.)
- **The exam simulator hub, the case-study scenario tabs, the auto-submit clock and the non-reversible drill all exist.**

---

## 11. Top five fixes, in priority order

### FIX 1 — Make the quiz finishable (S, ~30 minutes)
**Problem.** `app.js:634` throws `TypeError: cards.map is not a function`, so the "Before you submit" review screen never opens on any quiz or practice drill. Separately, `submit.hidden = true` is defeated by `.btn { display: inline-flex }`, so "Submit answers" sits next to "Next →" from question 1.

**Change.**
1. `public/app.js:596` — `const cards = Array.from(form.querySelectorAll('.question'));`
2. `public/styles.css` — add near the top of the base block: `[hidden] { display: none !important; }` (this also removes the need for the one-off `.crow[hidden]` rule at line 915).
3. `public/app.js:711` — give the fieldset a focus target: in `quiz.js:67` render `<fieldset … tabindex="-1">`, so `target.focus()` works and the palette jump is announced.

**Verify.** `/lessons/760/quiz` → answer all 20 → "Review answers" opens the panel with a 20-cell palette → "Submit answers" is not visible at Q1 → the review page renders with per-option reasons.

**Effort.** S. **Impact:** unblocks the end of every assessment in the product.

---

### FIX 2 — Fix the lesson's next-action logic and the sidebar's overlap (M, ~1 day)
**Problem.** (a) `learn.js:193` reads `attempt.score`, which `attemptSummary()` does not return → `NaN` → the "Retake — N to fix" branch is dead and a learner who scored 1/28 is told to move to the next lesson. (b) `styles.css:408` makes all four `.lesson-side .panel` sticky inside a scrolling sticky container → they overlap by 57px and hide 195px of content including "Mark complete" and "My notes".

**Change.**
1. `src/routes/learn.js:193` — `const pct = attempt.total ? (attempt.best / attempt.total) * 100 : 0;` and use `attempt.best` in the label too (`Retake — ${attempt.total - attempt.best} to fix`). Add a third state: `best >= 70` → "Next: …", `best < 70` → "Fix the N you missed", never attempted → "Check yourself — 28 questions".
2. `public/styles.css:408` — delete `.lesson-side .panel { position: sticky; top: 76px; }`. Sticky only the outline (`.lesson-outline`, line 1225) and let the other three panels flow normally inside the scrollable `.lesson-side`. That removes the 57px overlap.
3. `public/styles.css:1275–1285` — change `.lesson-side.is-sticky` from `max-height: calc(100vh - 5.4rem); overflow-y: auto` to no inner scroll: remove the `max-height`/`overflow-y` so the whole sidebar flows with the page (the panels are 950px; the lesson is 7,000px, so the page scroll is enough). If the sidebar must stay pinned, use `max-height: none` and let the outline alone be sticky.
4. `public/app.js:218` — compute `--dock-h` **after** the card has been narrowed to `--dock-width` (or hard-cap it at `394px`), so the 171px dead space disappears. Simplest: measure the card *after* adding `.is-docked` and adding a `requestAnimationFrame`.

**Effort.** M. **Impact:** makes the lesson page's completion controls reachable and stops the product lying about a failed quiz.

---

### FIX 3 — Close the mobile overflow and the two reflow failures (M, ~1 day)
**Problem.** `/progress` overflows **172px** sideways on a phone: `main.page` lays out at 562px inside a 390px viewport, because `main.page` is a flex item of the column-flex `.app-main` with no `min-width: 0`, and the min-content of the "Activity · 30 days" panel is **511px** (the 365-cell `.heatmap` row). `/settings` overflows **61px** because the design-picker radios are 1,440px wide. And on a phone the current quiz question renders 142px under the topbar.

**Change.**
1. `public/styles.css:271` — `.page { … min-width: 0; }` so the flex item can shrink to the viewport. This is the single change that fixes the /progress overflow.
2. `public/styles.css:555` — `.bento > .panel { margin-bottom: 0; min-width: 0; }` and change the mobile breakpoint at line 565 from `.bento { grid-template-columns: 1fr; }` to `grid-template-columns: minmax(0, 1fr);` so the track's automatic minimum is 0, not the panel's min-content.
3. `public/styles.css:939` — `.heatmap { min-width: 0; }` so the 365-cell row scrolls inside its panel instead of widening the page.
4. `public/styles.css:354` — `.stat-row { grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); }` and `.stat-row > * { min-width: 0; }` so the four stat cards stack to one column on a phone instead of three 162px tracks.
5. `public/styles.css:1065` — `.design-card input { width: auto; }` (mirrors the existing `.skin-option input { width: auto }`). Removes the settings overflow at both sizes.
6. `public/styles.css` — add `#qStage { scroll-margin-top: 9rem; }` (mobile topbar is 142px ≈ 8.9rem) alongside the existing `.question { scroll-margin-top: 5.5rem }`, so `app.js:610`'s `stage.scrollIntoView()` clears the topbar. Better: compute the offset in JS from the topbar's `getBoundingClientRect()` and use it for both `#qStage` and the palette jump.
7. `public/styles.css:1010` — `padding-bottom: 66px` to clear the 65px bottom nav.

**Verify.** At 390×844: `document.documentElement.scrollWidth === document.documentElement.clientWidth` on `/progress` and `/settings`; on `/lessons/760/quiz` the current question's `getBoundingClientRect().top` ≥ the topbar's `bottom`.

**Effort.** M. **Impact:** makes the two worst pages usable on a train, and closes two AA Reflow failures.

---

### FIX 4 — Collapse the four navigation systems into two (L, ~2–3 days)
**Problem.** On a lesson page the learner faces: an icon-only rail (hover-only labels, a different shape from every other page), a top-bar "Contents" disclosure, a right-sidebar "In this lesson" outline, bottom prev/next buttons, and (on mobile) a bottom nav that omits `/flashcards` and `/vendors` entirely. The rail's hover expansion re-wraps the lesson text at ≤1200px (measured: 536px → 342px of prose at 1024px).

**Change.**
1. **One app navigation, always the same shape.** Remove `body.is-rail` from the lesson page (`views.js:200` / `learn.js:349`); keep the labelled 252px sidebar everywhere, or add a real toggle button that persists the collapsed state (localStorage) and is keyboard- and touch-operable, with `title` on every icon for the collapsed case. Remove the `flex-basis` change on `:hover` so the rail can never reflow the content — expand it as an overlay (`position: absolute; z-index`) instead of a flex item.
2. **One course navigation, one lesson navigation.** Keep "Contents" (course) and "In this lesson" (lesson) but visually and textually differentiate them: "Contents" becomes "In this course" and moves into the left column under the breadcrumb, or into a dedicated drawer; the right sidebar keeps only lesson-scoped items. Remove the duplicate in-page breadcrumb on the lesson page (`learn.js:278`) and keep the top-bar one.
3. **Make the bottom nav contain the same destinations as the sidebar.** Today: Home, Practice(`/exam`), Study(`/catalog`), Progress, More. It should be Home, Library, Recall, Exam, Progress — with `/vendors` reachable from Library, and Settings behind a single avatar affordance in the top bar instead of a full-width "Sign out" button on every phone page.
4. **Resolve the two curricula.** Decide whether the study-plan lessons (1–4, "Section 1.1: …") or the course lessons (760+, "1.1 …") is the canonical SC-300 path, and point the Today page's "Continue"/"Start lesson" at the same one the course page points at. If both are intentional, label them ("Study plan" vs "SC-300 course") so the titles are not near-duplicates.

**Effort.** L. **Impact:** the single biggest reduction in "where am I" errors, and it removes the reflow-on-hover defect.

---

### FIX 5 — Make the "one thing" visible, and stop the product lying about progress (M, ~1 day)
**Problem.** The Today page shows the same lesson twice with two labels ("Resume" / "Start lesson"), three CTAs in one panel, a double-escaped `&amp;` in its headline, and a "0/1220 lessons" figure that is library-wide. The lesson page puts the video (the redundant copy) first and the knowledge check 4,000px down. The catalog shows 75 rows of empty progress bars and a "RETIRES" badge overlapping a chip. The course page shows "Create an account" to a signed-in learner.

**Change.**
1. `src/routes/dashboard.js:219` — stop escaping twice: build `milestone` from the raw label and escape once at line 297. Add a regression test for `&`.
2. `src/routes/dashboard.js` — delete the "Continue studying" card **or** the "Start lesson" button; keep one surface and one label. Cut the START NOW panel to one primary CTA (Start lesson) and demote "Open step 2" / "Browse library" to text links, or move them into a "Other steps" disclosure.
3. `src/routes/dashboard.js` — scope "Lessons complete" to the learner's enrolled courses (or rename it "Lessons in the library" and move the library total elsewhere).
4. `src/routes/learn.js` — move the `video` block **after** the `contract` and the `#overview`, and wrap it in the existing `disclosure()` helper so it reads "Walkthrough — 13 min video" alongside "Lab playbook" and "Interview prep". Move the `quizPanel` up so "Check yourself" sits directly after `#content` (it already does) and mirror the CTA into the first screen with the `next-action` strip moved up.
5. `src/routes/catalog.js` — fix the `.exam-status` overlap (give `.ccode` `position: relative` and the badge its own row, or move the badge into the title cell); hide the progress track when the course is "Not started" instead of drawing 75 empty bars; label the search field "Search courses" via a visible `<label>` (it has `aria-label` but no visible one).
6. `src/publicExam.js` — suppress the "Free to study" sign-up panel for a signed-in learner; show the "continue" CTA instead.
7. `src/routes/flashcards.js` — hide the four grade buttons until `.is-flipped` (CSS: `.flashcard:not(.is-flipped) .grade-row { visibility: hidden }` plus `aria-hidden`), truncate `.flashcard-cat` to its last segment, and drop the duplicated footer link.

**Effort.** M. **Impact:** directly attacks "what is the ONE thing I should do" on every page, and removes the three ways the product currently misreports the learner's position.

---

## 12. Runner-up fixes (schedule next)

| # | Problem | Fix | Effort |
|---|---|---|---|
| 6 | `.muted` fails 1.4.3 in Pro (3.82), Campus (3.65), Balance (4.08), Zen (3.21) | Darken `--text-muted` in each theme block to reach ≥4.5:1 on `--bg-elev`; e.g. pro `#7a8393`→`#5c6473`, campus `#8b7fae`→`#665a86`, balance `#6d7585`→`#8e97a7`, zen `#8d918a`→`#6e7269` | S |
| 7 | Pro's 13px base makes 10.66px muted text | Raise `html[data-design="pro"] { font-size: 13px }` to 15px (or stop letting the design override the root size and apply a scoped scale) | S |
| 8 | `.csep` 3.54:1, 179 instances | `#8d8879` → `#6f6b5e` in `.csep` | S |
| 9 | `.habit-cell` 20×20, `.mastery-cell` 14×14 (fail 2.5.8) | `min-width: 24px; min-height: 24px` with `padding` to keep the visual grid | S |
| 10 | `#exam-clock` scrolls out of view on a timed exam | Make `.notice` containing `#exam-clock` `position: sticky; top: 4.2rem` | S |
| 11 | Exam case says "locked-backward" but renders all questions at once | Either implement the lock (disable radios after selection) or correct the copy | M |
| 12 | "Submit answers" vs "Next →" ambiguity persists even after Fix 1 | Once `#qSubmit` is properly hidden the ambiguity goes; also rename the last Next to "Review answers" (already done) and style it as a secondary button | S |
| 13 | `/exam` H1 → H3 skip; two mode cards with no affordance | Add a `<h2>` wrapper; give the mode cards a visible "Start" button and an arrow | S |
| 14 | Six "designs" are one layout in six palettes | Either diff against `C:\CertForge\preview\styles\*.html` and port the real differences, or change the Settings copy to "six palettes and type voices" | M / S |
| 15 | Duplicate breadcrumbs on the lesson page | Delete the in-page breadcrumb (`learn.js:278`), keep the top-bar one | S |
| 16 | Lesson sidebar still carries a duplicate pomodoro | Remove `focusTimer()` from `learn.js:314`; it lives on Today | S |
| 17 | "Check yourself — 28 questions" but the retake serves 20 | Report the actual served count (`quizQuestions.length`) | S |
| 18 | Sidebar name truncated to "S…" | `text-overflow: ellipsis` with a `title`, or drop the name from the collapsed rail | S |
| 19 | `singleQuizForm()` in `components.js` is dead code | Delete it, or make `quiz.js` and `practice.js` use it (one shell, one place to fix the next bug) | S |
| 20 | The video has no captions or transcript | Add `cc_load_policy=1` to `youtubeEmbed()` and a "Read the transcript instead" disclosure | M |
| 21 | `/insights/domains` (the Today page's "Show all 362 domains") still returns the **unscoped** 362-domain list while `domainReadiness()` now returns only the course's own exam | Scope the endpoint the same way, and rename the button ("Show all domains for this course") so the two agree | S |
| 22 | `/catalog` "RETIRES 2026-11-30" badge overlaps the exam-code chip | Give `.ccode` `position: relative` and the badge its own row in `.crow`, or move it into the title cell | S |
| 23 | The lesson page has two identical breadcrumbs | Delete the in-page one (`learn.js:278`), keep the top-bar one | S |
| 24 | The lesson sidebar still carries a duplicate 50-minute pomodoro | Remove `focusTimer()` from `learn.js:314`; it lives on Today | S |
| 25 | "Check yourself — 28 questions" but the retake serves 20 | Report the served count (`quizQuestions.length`) instead of the lesson's total | S |

---

## 13. Method notes and limits

- All contrast ratios were computed from `getComputedStyle` values with the standard WCAG relative-luminance formula, resolving background colours up the ancestor chain and skipping `background-image` (the `.avatar` monogram is a gradient, so the naive check's 1.13:1 is a false positive — the avatar renders white-on-brown at ≈5.8:1 in every screenshot).
- The `.csep` and `.muted` ratios were measured against both the page surface (`--bg`) and the card surface (`--bg-elev`); both are quoted.
- The rail-hover reflow was reproduced with a real `Input.dispatchMouseEvent` pointer move, not a synthetic `mouseover` — the synthetic event does not trigger `:hover`.
- The `TypeError` was captured from the page's own `Runtime.exceptionThrown` / `Log.entryAdded` events, with the stack frame `app.js:634`.
- The `attempt.score` defect was confirmed three ways: the code (`attemptSummary` selects `COUNT(*), MAX(score), MAX(total)`), the database row (`score: 1, total: 28`), and the rendered CTA.
- No files in `C:\CertForge` were modified except this one, which was created along with `C:\CertForge\docs\audit\`.

**One caveat about the working tree.** `git status` shows uncommitted changes to `src/auth.js` and `src/queries.js` (and `seed/courses/gcp-pcdev.json`) that **I did not make** — they were present in the working tree when I started and the server was restarted onto them partway through the audit. The `src/queries.js` change scopes `domainReadiness()` to the course's own `exam_id`, which is what took the Insights page from 22,627px to 7,717px and the domain list from 362 rows to 7. I re-measured after that change and updated §1, §2, §6.2 and §9 accordingly; **the 172px mobile overflow on /progress is still live and is unaffected by it.** `src/auth.js` now throttles the `last_seen_at` write — no UX consequence. If those changes are still in flight when this report is read, re-verify the two /progress numbers.
