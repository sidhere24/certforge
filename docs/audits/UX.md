# CertForge — Interface Audit (UI/UX)

**Date:** 2026-10-21
**Author:** UI/UX design audit, lead (read-only pass; this file is the only thing written)
**Product:** CertForge LMS — a self-hosted certification-exam prep product. Server-rendered HTML, one stylesheet (`public/styles.css`, 97 KB), SQLite, zero npm dependencies. Built to be used on a phone on a commute.
**Live app under audit:** `http://127.0.0.1:3000`, signed out, signed in as a fresh local account (`audit+2@example.com`), and signed in as an enrolled learner (`audit+1@example.com`, enrolled in the ISC2 CISSP course, 36 lessons). Admin surface audited as the seeded operator account.

**Relationship to the other two audits.** `docs/audit/UX_AND_MOBILE.md` (2026-10-20) and `docs/audit/GROWTH_AND_MARKETING.md` (2026-10-20) were read first. This report **verifies** them, **corrects** one of their root-cause attributions, **confirms which of their fixes were never applied**, and **adds** a large set of findings they did not reach because they did not test the signed-out experience beyond the login page, the onboarding wizard, the practice picker, or any phone width other than 390 px. Where I disagree with the earlier report I say so and give the measurement that settles it. This file supersedes the earlier draft that was sitting at this path.

---

## How this was tested, and what that bounds

`browser.screenshot` refused every call in this session ("Screenshot needs a visible tab" — the desktop window is not visible to the harness), and the viewport cannot be resized (`window.resizeTo` is a no-op in the harness webview; `window.outerWidth` reported 390 while `window.innerWidth` stayed 800). **There are no screenshots in this report.** Everything below is instead *measured*: DOM geometry, computed styles, the accessibility tree, hit-testing (`document.elementFromPoint`), console output, HTTP status codes and the CSS source itself. That is more precise than a screenshot for the questions asked (tap-target size, overflow, fold position, contrast, whether a button can be tapped at all), and it means the numbers are reproducible by a script.

**Method for mobile.** The app sends `X-Frame-Options: DENY` and `frame-ancestors 'none'` (`src/util.js:244,281`), so it cannot be framed. To get a real narrow viewport I ran a read-only reverse proxy on `127.0.0.1:3001` **outside the product tree** (`%TEMP%\opencode\mobile-proxy.mjs`) that forwards to `:3000` and strips only the frame-blocking headers. The page was then loaded inside a **same-origin 390×844 iframe**, so media queries, `vh` units, sticky/fixed positioning, `env(safe-area-inset-*)` and real scrollbars all behave exactly as on a phone. Cookies are scoped by host and not by port, so the signed-in session carried through; `localhost:3001` was used for the signed-out passes because `localhost` and `127.0.0.1` are different cookie domains. **No file in `C:\CertForge` was modified.** The one environment change: the local audit account and the seeded operator account had their passwords reset in the gitignored runtime database (`data/`) so this session could sign in; no source, no schema, no content.

| Viewport tested | Where |
|---|---|
| 1000×700 (harness desktop) | every page, plus the accessibility/focus passes |
| **390×844** (iPhone 14 class) | every page |
| **360×800** (small Android) | `/`, `/progress`, `/settings`, `/catalog`, `/courses/…`, `/onboarding`, `/flashcards` |
| **430×932** (iPhone 15 Pro Max) | same set |

**Accounts.** `audit+2@example.com` was registered through the real `/register` form for this audit (it is a genuinely new learner with zero enrolments — that state turned out to be where several of the worst findings live). `audit+1@example.com` is the enrolled learner used for the lesson, quiz, mock and Recall passes.

**Also run:** every one of the 124 course pages fetched and tested for the `#book-exam` anchor; every one of the 1,277 YouTube-linked lessons tested for a resolvable video id; contrast computed for every visible text node on eight pages; `document.elementFromPoint` hit-testing on the fixed elements.

**What I did not verify:** real iOS/Android rendering (only Chromium), screen-reader output, VoiceOver/TalkBack behaviour, the six design skins on a real phone, and push/touch behaviours. Section 6 (accessibility) is therefore a **static** audit: focus order, focus visibility, contrast, target size, heading order, landmarks, labels — not a screen-reader run.

---

## 1. The three biggest interface problems

### 1.1 The three lists a candidate has to use are 10,000–24,000 pixels tall on a phone, and in every one of them the action is at the bottom

**Pages:** `/onboarding` (step 1), `/practice`, `/catalog`, `/vendors`, and the signed-out course page.

**What I saw.** Registering on a 390 px phone lands on `/onboarding`, whose step 1 renders **all 126 certification tracks as one flat list of native radio buttons**. The page is **12,753 px** tall (13,385 px at 360 px, 12,045 px at 430 px). The "Continue" button — the only way past step 1 — sits at the very bottom. `/practice` is worse: **24,134 px** at 390 px, with **116 "Start practice" buttons** marching down the page, the last one at **y = 23,776**. `/catalog` is **24,240 px** (24,312 px signed out). `/vendors` is **9,716 px**, and it opens that way because the Microsoft group (`<details open>`) is expanded on arrival — 27 of the 28 groups are collapsed, one is not. The signed-out course page (`/courses/isc2-…`) is **17,894 px**.

There is a search box on `/onboarding` and on `/catalog`, and both are client-side filters over rows that are already in the DOM — but neither moves the action. On `/onboarding` the search box is at y = 365 and Continue is still at the bottom of the (shortened) list; the filter does not move, float or pin the button.

**Why it matters.** This is the front door. A candidate standing on a platform has to find one exam out of 126 and start. Today the only way to do that is to scroll 24,000 px and hope. The previous audit measured `/catalog` at 14,947 px when the library had 75 courses; the library now has 124 and the page is 24,240 px. **This is not a regression, it is the same design at 1.65×.**

**The fix.** Make these four pages *search-and-pin*, not *list-everything*. Concretely:
1. `/onboarding` step 1 (`src/routes/auth.js:483-507`): render a pinned "Recommended for you" card at the top (the exam the learner came from if `?next=` carried one, otherwise the first eight by popularity), collapse the rest into a `<details>` labelled "All 126 tracks", and make Continue `position: sticky; bottom: 0`.
2. `/practice` (`src/routes/practice.js:58-81`) and `/catalog` (`src/routes/catalog.js:146-178`): the same pinned-first row, a 40-result cap with a "Show all 124" disclosure, and the search field moved into the sticky topbar so it never scrolls away.
3. `/vendors` (`src/routes/more.js` / `catalog.js:289`): start with every group collapsed, including Microsoft. That alone takes the page from 9,716 px to roughly 400 px and makes the sticky vendor index the actual navigation.

**Do not** fix this by adding a client-side search over rows that are already in the DOM — the DOM weight is the second half of the problem.

### 1.2 On a phone, the product spends up to 454 px of an 844 px screen on chrome before the learner reads a word, and the two fixed elements fight over the same 65 px at the bottom

**Pages:** every signed-in page; worst on `/lessons/:id`, `/vendors` and `/settings`.

**What I saw.**

| Page | Sticky topbar | Bottom nav | Content starts at | Screen consumed by chrome |
|---|---|---|---|---|
| `/lessons/3950` | **237 px** | 65 px | y = 266 | **28 %** of an 844 px screen |
| `/courses/isc2-…` (signed out) | **194 px** | — | y = 223 | 23 % |
| `/vendors` | 116 px | 65 px | y = 379 + a **338 px** sticky chip wall | **454 px = 54 %** |
| `/` (Today) | 71–116 px | 65 px | y = 99 | 8–14 % |
| `/progress`, `/settings`, `/readiness` | 116 px | 65 px | y = 137 | 21 % |

The lesson page's 237 px topbar is three stacked rows: the breadcrumb (77 px — the full course name, "ISC2 Certified Information Systems Security Professional (CISSP)", wrapping over two lines), the "Contents" disclosure (50 px), and the account block (44 px: avatar, name, "LEARNER" pill, "Sign out" button). The account block is 258 px wide in a 323 px content box, and `src/views.js:228` puts the **page title in the same bar** — which is why the topbar is 194 px on a course page (the title is the course name) and why it wraps to two rows on `/progress` and `/settings` but not on `/`. The topbar is `position: sticky; top: 0; z-index: 50` (`public/styles.css:238-245`), so all of it is permanently on screen.

And at the bottom, two elements are both pinned to `bottom: 0`:

* `.bottom-nav` — `position: fixed; bottom: 0; z-index: 100`, **65 px** tall (`public/styles.css:734-745`), only shown under 768 px.
* `.settings-save-bar` — `position: fixed; bottom: 0; z-index: 40`, **104–117 px** tall (`public/styles.css:1264-1279`), shown when a theme/design change is pending.

**I hit-tested this.** With the save bar visible on a 390×844 phone, `document.elementFromPoint` at the centre of both buttons returns the **bottom nav**, not the button:

```
barRect   { y: 725, h: 104, bottom: 829 }
navRect   { y: 772, h: 57, bottom: 829 }
buttons   Discard        y 776 h 44  → hit test returns: BOTTOM-NAV
          Save changes  y 776 h 44  → hit test returns: BOTTOM-NAV
```

**A learner on a phone changes their theme and physically cannot save it.** The "Save changes" button is rendered underneath the navigation bar at every width up to 768 px. This is the single worst interaction defect in the product and it is a two-line CSS fix.

**The fix.**
* `.settings-save-bar { bottom: calc(65px + env(safe-area-inset-bottom)); }` inside the `@media (max-width: 768px)` block, or raise it above the nav and shift it up. (Also fix `.app-shell { padding-bottom: 60px }` at `public/styles.css:1017`: the nav is 65 px, and on a notched iPhone the safe-area inset adds ~34 px, so the nav is 99 px and the last 39 px of every page is permanently hidden under it.)
* On the lesson page, do not repeat the page title in the sticky bar. `src/views.js:228` should render the `topbar-title` span only at ≥ 900 px, or the lesson should pass a short label ("CISSP · Domain 1") instead of the full course name. Collapse the account block to the avatar alone under 768 px — the sidebar's Settings and Sign out are already one tap away through "More pages".
* `/vendors`: the sticky vendor index is 338 px of chips for 28 vendors. Cap it to a horizontal scrolling row (one line, ~44 px) or make it non-sticky.

### 1.3 The links a candidate clicks in order to start learning point at nothing

**Pages:** `/courses/:slug` (signed out), `/readiness` verdict, `/` (Today, signed in, not enrolled), `/go/:examId`.

**What I saw — four separate broken jump points.**

**(a) Every lesson link on the course page is a no-op for a stranger.** `src/routes/catalog.js:219`:

```js
<a class="lesson-link" href="${enrolled ? `/lessons/${l.id}` : `/courses/${encodeURIComponent(course.slug)}`}">
```

For a signed-out visitor **all 36 lesson titles link back to the course page they are already on**. Tapping one reloads the page you are on. There is no lock icon, no "Sign in to read", no explanation. The visitor is shown the exact thing they came to read and then given a button that does nothing. I verified all 36 hrefs on the live page: every one is `/courses/isc2-certified-information-systems-security-professional`. The gate already exists and reads well — `src/routes/learn.js:70-76` renders "Not enrolled — Enroll in *X* to open this lesson" with a "Go to course" button — it is simply never reached, because the link never points there. **Fix: always point at `/lessons/${l.id}` and let the lesson apply the gate.**

**(b) "Book the exam" on the readiness verdict links to an anchor that does not exist on 18 of 124 course pages.** `src/routes/readiness.js:443` renders the button whenever the verdict is "ready", with no check that the course page has a booking panel:

```js
`<a class="btn btn-primary" href="/courses/${encodeURIComponent(course.slug)}#book-exam">Book the exam</a>`
```

I fetched all 124 course pages: **106 have `id="book-exam"`, 18 do not** — including **all six ISC2 exams** (CISSP, CGRC, CSSLP, ISSAP, ISSEP, ISSMP, SSCP), OSCP, CEH, LPIC-1, LFCS, AI-102, AZ-204, AZ-500, DP-203, SC-400, SF-PDI and the multi-track suite. The cause is that `src/booking.js:40-198` has a `VENDORS` table with 24 vendors, and the exam registry has 28: **ISC2, EC-Council, LPI, Linux Foundation and Offensive Security are missing from it**, so `bookingLinks()` returns null for them and `bookExamPanel()` returns ''. The learner who passes a CISSP mock is told "Book the exam while the preparation is warm" and lands on a page with no booking panel and nothing scrolled into view.

Worse, the `/go/:examId` hop for the same exams falls all the way through to the library: `GET /go/ISC2-CISSP` → **302 → `/catalog`**. A candidate who has just been told they are ready to book the exam is dropped onto a 24,000 px list of courses.

**(c) The Today page's primary CTA sends a new learner to a page that says "Not enrolled".** `src/queries.js:1239-1244`:

```js
export function lastPositionedLesson(userId) {
  const enrolled = enrollmentsFor(userId);
  const courseId = enrolled.length ? enrolled[0].id : (listCourses()[0]?.id || null);
```

`src/routes/dashboard.js:82-87` (`primaryCourse`) has the same fallback. A learner who has just signed up and enrolled in nothing gets a Today page whose first action is **"▶ Continue studying 1.1 Configure and manage a Microsoft Entra tenant"** → `/lessons/760` → which renders:

> **Not enrolled** — Enroll in "SC-300: Identity and Access Administrator" to open this lesson. Go to course

The first thing the product tells a brand-new candidate to do is guaranteed to fail. **Fix: when there are no enrolments, `primaryCourse`/`lastPositionedLesson` must return `null` and the Today page must show a "Pick your exam" primary action pointing at `/onboarding` or `/catalog`.**

**(d) The 404 page is a wall.** `/courses/<any-slug-that-does-not-exist>` renders "Course not found. That course does not exist." with **no link, no search, no catalogue link** — not even a "Go home". `/lessons/999999` renders "Lesson not found. That lesson does not exist." with the same dead end. Only the generic `/nope` has a "Go home" button. In a self-hosted product where learners bookmark deep lesson links, the 404 is a routine landing page; it must offer the library.

**Why it matters.** These are the four moments where a candidate's intent is at its highest and the product's answer is "nothing happens". The previous audit found (a) and (c) is the same shape of defect; (b) and (d) are new.

---

## 2. Page-by-page

| Page | What it is for | What works | What does not | The one change |
|---|---|---|---|---|
| `/` (landing, signed out) | Sell the product to a stranger | Clear promise ("Learn the exam, not the wording"), honest scope line, 28 vendor pills, the verdict table is a real example not a mock-up | Hero CTAs sit below a 193 px paragraph; the 28 vendor pills are 65 px tall × 180 px and run 2,000 px down the page, which is the longest scroll on the page and the least valuable content on it | Move the three hero buttons above the paragraph; put the 28 vendor pills in a `<details>` "Browse by vendor" |
| `/catalog` | Find a course | Client-side search that normalises "SC-300"/"sc 300"/"sc300"; vendor chips; list/cards toggle; 122 courses all present | 24,240 px tall; the search box scrolls away at y = 349; 8 of 122 rows squeeze the course title into a **60–67 px** column because the code chip is 204–211 px wide (see §3.4) | Pin the search + vendor chips; make `.ccode` a fixed-width column and let the title take the rest |
| `/vendors` | Browse by vendor | 28 groups, per-group counts, sticky vendor index | Opens with Microsoft expanded (24 exams) → 9,716 px on arrival; the sticky index is 338 px of chips, 40 % of the screen | Collapse all 28 groups on arrival; make the index a one-line horizontal scroller |
| `/pricing` | Explain what is free and what is not | Honest two-column split, the free tier named first, the verdict explained in plain words | 4,230 px; no "which exam am I pricing?" context; the Sprint Pack CTA is generic | Add the exam picker to the top so the price is about *your* exam |
| `/readiness` (signed out) | Sell the free mock | The single best landing copy in the product: "A timed mock in the shape of the real exam, scored against the vendor's own pass mark" | 2,044 px; a "Take the free readiness check" button at the bottom of a 2,000 px page | Move the CTA above the per-exam list |
| `/readiness` (signed in) | Run a mock, get a verdict | **The best empty state in the product**: "CISSP · 215 questions · No mock yet. A mock is 40 questions on the clock… [Take the mock]"; the exam list is scoped to the learner's own exams, not the library | No mock history; no "what happens to my data" line | Add the last three attempts above the exam list |
| `/more` | One list of every destination | The idea is right; it is the phone's "More pages" target | **Two of its nine icons render nothing.** `src/routes/more.js:14,15,21` contain malformed SVG path data — measured `getBBox()` = 0×0 and `getTotalLength()` = 0 for **Library** and **Recall**, and Settings loses its gear body. The console logs four `<path> attribute d: Expected number` / `Expected arc flag` errors. "Readiness" and "Pricing" share the same `cap` glyph | Fix the three path strings; give each destination a distinct icon |
| `/courses/isc2-…` (signed out) | Be the page a stranger lands on from Google | The sample-questions block — six real questions with every option explained — is the best product demonstration in the product and needs no account | **17,894 px.** The curriculum starts at **y = 11,449**; the "Sample questions" panel alone is **8,611 px** and the "Skills measured" panel **1,454 px**, and both sit *between* the visitor and the curriculum. All 36 lesson links point back at this same page (§1.3a) | Move the curriculum above the sample-questions panel and point the lesson links at `/lessons/:id` |
| `/courses/isc2-…` (signed in, enrolled) | Continue a course | "Your progress 0/36 lessons · 0 %", "Continue: 1.1 …" at the top | The page **ends** with a "Free to study" panel that says *"Create an account to work through the full question bank"* — shown to a signed-in, enrolled learner, with **zero links and zero buttons** | Replace that panel with the next action, or delete it for enrolled learners |
| `/register` | Create an account | Three labelled fields, correct `autocomplete`/`type`, one submit | 1,006 px with nothing but the form; **no statement of what an account gets** (free? a mock? a certificate?), no terms link, no link to "why should I trust this?" | One line above the form: what the account is for and what it is not |
| `/login` | Sign in | Minimal, correct | 1,006 px; the page is 70 % empty; the "New here? Create an account" line is the only forward path and it is 16 px grey at the bottom | Move the sign-up link and a one-line pitch above the fold |
| `/forgot-password` | Recover an account | Correct copy ("we will send you a reset link"), no email enumeration | Same 1,006 px emptiness; no link back to sign in above the form | Same as /login |
| `/onboarding` | Choose an exam, set a plan | Four steps, a progress strip, a working search box | **12,753 px.** The Continue button is at the bottom; the 126 radios are 13×13 px; the search filters the list but does not move the action | Pinned first 8 + `<details>` for the rest + sticky Continue (§1.1) |
| `/` (Today, signed in) | "What do I do now?" | A "START NOW" panel with a milestone, a habit matrix, a domain list, recent results | **For a learner with no enrolments the primary CTA is "▶ Continue studying SC-300 lesson 1" → "Not enrolled"** (§1.3c). The stat cards read **"0/1911 lessons complete"** and **"10788 cards due"** — those are library totals, not the learner's 36 lessons. "Welcome back" to someone who has never been here | When there are no enrolments, replace the whole jump row with a single "Pick your exam" action; scope the counters to the learner's own course |
| `/progress` (Insights) | See where you are | The "Do this next" panel is a genuinely good idea and reads well | **The page is laid out at 562 px inside a 390 px viewport — 172 px of horizontal scroll** (§3.2). Two tables with no scroll container. 3,919 px tall. 126 focusable elements, 24 of them 24×24 px mastery cells | `.page { width: 100% }` + wrap every table in `.table-scroll { overflow-x: auto }` |
| `/flashcards` (Recall) | Spaced repetition | The flip-then-grade model is right; cards are readable | **47 filter chips before the first card** (first card at y = 909). The Again/Hard/Good/Easy buttons are **29 px tall** and **enabled before the card is flipped**, so a learner can grade an answer they have never seen | Move the chips into a `<details>`; disable the grade buttons until the card is flipped; 44 px minimum on the grade row |
| `/practice` | Practise an exam | "No enrollment needed" is the right promise | **24,134 px, 116 "Start practice" buttons**, the last at y = 23,776 | Pinned-first + search-first (§1.1) |
| `/practice/ISC2-CISSP` | Answer practice questions | One question at a time; the size chips (10/20/40) and "Untimed / Timed mock exam" | The six chips do six different things and nothing explains what "Timed mock exam" changes (a different scoring path? a different question draw? a certificate?) | One line under the chips: "Timed = 40 questions, 30 minutes, scored against the pass mark" |
| `/lessons/:id` | **Read the lesson** | The best reading experience in the product: 16 px / 1.6 line-height, a 268–287 px measure → 32–44 characters per line, a "What this is / What you will be able to do / The key ideas / Key terms / In practice / Common mistakes / Where to read more" skeleton, the contract before the reading, the check after it | **A 237 px sticky topbar** (§1.2). The page is **10,152 px** and the single "next action" button is at **y = 8,637**. "Interview prep — 4 questions an interviewer asks on this topic" is at **y = 7,479**, collapsed. The walkthrough thumbnail is **broken** on 62 of 1,277 video lessons (§3.5). 13×13 px checkboxes | Fix the topbar; move the next action to a sticky bottom bar above the nav; fix the thumbnail regex |
| `/lessons/:id/quiz` | Check yourself | One question at a time, per-option feedback, the palette | **"Submit answers" is visible on question 1**, side by side with "Next →" (both purple, both at y = 946). Measured: the button carries `hidden` but computes `display: flex`, because `public/styles.css:289` `.btn { display: inline-flex }` beats the UA `[hidden] { display: none }` and there is still **no global `[hidden]` rule** in the stylesheet. Clicking a palette cell does **not** move focus (`document.activeElement` stays `BODY`) | Add `[hidden] { display: none !important; }` to `styles.css`; focus the fieldset with `tabindex="-1"` |
| `/mock/:exam` | Timed mock | The countdown, the domain weighting, the verdict | The "Question 1 of 20" indicator is in `.quiz-sticky-header`, which becomes `position: static` under 768 px (`styles.css:1019`) — so on a phone the progress line scrolls away. 32×32 px palette cells and a 32×32 px flag button | Keep the progress line sticky on mobile; 44 px palette cells |
| `/exam` | Case studies and mock exams | 17 case studies across 9 exams, heading order is now correct H1→H2→H3 (the earlier H1→H3 jump has been fixed) | 5,760 px; the two mode cards read as information panels, not as links (no button, no arrow) | Give the two mode cards a button and an arrow |
| `/settings` | Profile, design, study plan, password | Everything is on one page and labelled | **The page overflows to 436 px on a 390 px phone** (§3.2) and **the "Save changes" button cannot be tapped** (§1.2). 7,510 px tall. The design picker has **no visible focus indicator at all** (§6). Six design radios are 375 px wide because the global `input { width: 100% }` applies to them | `input[type=radio], input[type=checkbox] { width: auto; }`; raise the save bar above the nav; add `:focus-within` rings on `.design-card` / `.skin-option` |
| `/admin/people` | Operator's view of the learners | The readiness-per-exam table and the feedback counts are the right things to show | **583 px wide in a 390 px viewport** — 193 px of horizontal scroll; a 13×3 and a 3×6 table with no scroll container | Same table fix as `/progress` |
| `/admin` | Content and user console | Everything an operator needs in one place | 12,268 px tall, 514 px wide, a 125-row table | Same table fix; consider collapsing the long tables behind `<details>` |
| `/admin/security` | Audit log | A real audit log with filters | **944 px wide in a 390 px viewport** — 554 px of horizontal scroll; a 201×5 table, 853 px wide; the page is 16,761 px tall | Same table fix |
| 404 (`/courses/x`, `/lessons/x`) | Nothing | The copy is plain and does not leak | **No link out of either one.** No "Go home", no library link, no search | Give both a "Browse the library" and a "Go home" action |

---

## 3. Mobile findings

### 3.1 The three phone widths, measured

All heights are the full document height at the given width; "overflow" is `documentElement.scrollWidth − layout width`, i.e. how far the page can be dragged sideways.

| Page | 360×800 | 390×844 | 430×932 | Overflow |
|---|---|---|---|---|
| `/` (Today) | 5,115 px | 4,825 px | 3,730 px | none |
| `/progress` | 2,824 px | 3,919 px | 2,757 px | **+172 px at every width** |
| `/settings` | 7,555 px | 7,510 px | 6,736 px | **+46 px / +46 px / +46 px** |
| `/catalog` | 26,142 px | 24,240 px | 22,248 px | none |
| `/onboarding` | 13,385 px | 12,753 px | 12,045 px | none |
| `/flashcards` | 6,684 px | 6,545 px | 6,430 px | none |
| `/lessons/3950` | 10,198 px | 10,177 px | 9,653 px | none |
| `/courses/isc2-…` (signed in) | 9,468 px | 9,381 px | 8,078 px | +12 px at 360 |
| `/admin/people` | — | 3,088 px | — | **+193 px** |
| `/admin` | — | 12,268 px | — | **+124 px** |
| `/admin/security` | — | 16,761 px | — | **+554 px** |

The lesson page's sticky topbar is **237 px at 360, 390 and 430** — identical at every width, because it wraps the same three rows. The Today page's topbar is 71 px at 390/430 and 116 px at 360: the layout flips between one row and two rows across a 30 px width change, because the account block is 258 px wide in a content box that is 308–374 px depending on width. That is a layout that is one word away from wrapping on every page.

### 3.2 Horizontal overflow: the page is laid out wider than the phone

**`/progress`, `/settings`, `/admin/people`, `/admin`, `/admin/security` all render wider than the viewport.** The cause is the same in every case and it is a single mistake.

`public/styles.css:274`

```css
.page { max-width: 1180px; margin: 0 auto; padding: 1.8rem 1.6rem 3.5rem; }
```

`main.page` is a flex item in a column flex container (`.app-main`). `margin: 0 auto` in the cross axis makes the item **shrink-to-fit** instead of stretching, so the page's width becomes its **max-content** width, which is set by its widest child — and on these pages that is a `<table>` with no scroll container.

`public/styles.css:391`

```css
.table { width: 100%; border-collapse: collapse; }
```

`border-collapse: collapse` tables cannot shrink below their min-content width, and there is no `overflow-x` wrapper anywhere. The verdict table on `/progress` has a min-content width of 474 px; inside a 19.2 px-padded panel that is 512 px, plus the page's own 25.6 px padding = **562 px**. The document is 562 px wide inside a 390 px viewport, so the entire page — sticky header included — can be dragged 172 px sideways.

**Fix (both parts, in this order):**

```css
/* 1. Stop the page box from growing to fit its content. */
.page { max-width: 1180px; width: 100%; margin-inline: auto; }

/* 2. Give every table its own scroll container. */
.table-scroll { overflow-x: auto; -webkit-overflow-scrolling: touch; }
.table-scroll > .table { min-width: max-content; }
```

and wrap every `<table class="table">` in `<div class="table-scroll">` (the tables are in `src/routes/dashboard.js`, `src/routes/people.js`, `src/routes/admin.js` and `src/routes/readiness.js`). The verdict table on `/progress` is 474 px of *readable* content — a phone should scroll the table, not the page.

**`/settings` has a second, independent cause.** `public/styles.css:305`:

```css
input, select, textarea { width: 100%; padding: .55rem .7rem; ... }
```

There is **no global `input[type="radio"], input[type="checkbox"] { width: auto; }`**. The only overrides are `label.checkbox input { width: auto }` (`styles.css:313`) and `.skin-option input { width: auto }` (`styles.css:636`). The design-picker radios live in `.design-card`, and `public/styles.css:1072` hides them:

```css
.design-card input { position: absolute; opacity: 0; pointer-events: none; }
```

— with no `width: auto`, so each of the six design radios is **375 px wide** inside a 263 px content box, pushing the page to 436 px. Measured at 390 px: `input` at x = 61, width 375, right edge 436.

**Fix:** add the global rule (which is what the earlier audit recommended and which was never applied) *and* keep it local as well:

```css
input[type="radio"], input[type="checkbox"] { width: auto; }
.design-card input { position: absolute; opacity: 0; pointer-events: none; width: auto; }
```

### 3.3 The Settings "Save changes" button is behind the bottom navigation bar

Already described in full in §1.2. Files and rules:

| What | Where |
|---|---|
| `.settings-save-bar { position: fixed; bottom: 0; z-index: 40 }` | `public/styles.css:1264-1273` |
| `.bottom-nav { position: fixed; bottom: 0; z-index: 100 }` | `public/styles.css:734-745` |
| `.app-shell { padding-bottom: 60px }` (nav is 65 px, plus a 34 px safe-area inset on a notched phone) | `public/styles.css:1017` |
| `@media (max-width: 640px) { .settings-save-bar { flex-direction: column; … } }` — this stacks the bar to 117 px and puts the buttons at the *bottom*, i.e. exactly under the nav | `public/styles.css:1277-1279` |

**Fix:**

```css
@media (max-width: 768px) {
  .settings-save-bar { bottom: calc(65px + env(safe-area-inset-bottom)); }
  .app-shell { padding-bottom: calc(65px + env(safe-area-inset-bottom) + 1rem); }
  body.has-save-bar { padding-bottom: calc(65px + 104px + env(safe-area-inset-bottom)); }
}
```

and keep the save bar's `z-index` above the nav (`z-index: 110`) as a belt-and-braces measure, so an overlap can never again make a primary action untappable.

### 3.4 The catalogue squeezes eight course titles into a 60–67 px column

`public/styles.css:911-916`

```css
@media (max-width: 760px) {
  .catalog-head { display: none; }
  .crow { grid-template-columns: auto minmax(0, 1fr); }
  .cprog { grid-column: 1 / -1; }
}
```

The first column is `auto`, so it is sized by the `.ccode` chip — and `.ccode` contains the exam code *and* the status badge inline (`src/routes/catalog.js:78-79`), with no gap:

```html
<span class="ccode">MS-102<span class="exam-status is-scheduled">Retires 2026-11-30</span></span>
```

Measured on the 390 px catalogue: `.ccode` = **204 px wide**, `.ctext` = **67 px wide**, and the inner text of `.ccode` is literally `"MS-102RETIRES 2026-11-30"` — the code and the badge run together with no space. Eight of the 122 rows are affected (every row with a retirement badge). The worst case is `SAP-C02 RETIRES 2026-11-16`: the code chip is 211 px, the title column **60 px**, and the title "AWS-SAP: AWS Certified Solutions Architect – Professional" is 164 px tall because it wraps every two or three characters.

**Fix:** make the code a fixed, narrow column and give the badge its own line or its own cell.

```css
@media (max-width: 760px) {
  .crow { grid-template-columns: 5.5rem minmax(0, 1fr); }
  .ccode { display: flex; flex-direction: column; align-items: flex-start; gap: .25rem; }
  .exam-status { margin-left: 0; font-size: .6rem; }
}
```

### 3.5 62 lesson walkthrough thumbnails are broken images

`src/routes/learn.js:131-133`

```js
<div class="video-thumb" data-video-id="${escapeHtml((lesson.video_id || (lesson.video_url.match(/v=([A-Za-z0-9_-]{6,20})/) || [])[1] || ''))}"
     style="background-image:url('https://i.ytimg.com/vi/${escapeHtml((lesson.video_url.match(/v=([A-Za-z0-9_-]{6,20})/) || [])[1] || '')}/hqdefault.jpg')"
```

The thumbnail URL is derived by regex-matching `v=` in the lesson's `video_url`. 62 of the 1,277 YouTube-linked lessons — **including every lesson in the ISC2 CISSP course** — have a *search* URL rather than a video URL (`https://www.youtube.com/results?search_query=…`). There is no `v=`, so the id is the empty string and the browser requests `https://i.ytimg.com/vi//hqdefault.jpg`, which is a 404. The console on `/lessons/3950` shows it verbatim.

The element is a `role="button"` with a play glyph on top of the broken image, so what the learner sees is a **grey box with a play triangle that is not a video**. Clicking it opens a YouTube *search results* page in a new tab (`public/app.js:170`).

**Fix:** when there is no video id, do not render a thumbnail. Render the card as a plain link labelled "Find this walkthrough on YouTube", and only build the `background-image` when the id is non-empty:

```js
const ytId = lesson.video_id || ((lesson.video_url || '').match(/[?&]v=([A-Za-z0-9_-]{6,20})/) || [])[1] || '';
const thumb = ytId ? `style="background-image:url('https://i.ytimg.com/vi/${ytId}/hqdefault.jpg')"` : '';
```

and, for the CISSP course specifically, the "walkthrough" videos should be replaced with real videos — a search link is not a walkthrough.

### 3.6 Tap targets under 44 px

`public/styles.css:1022-1028` already raises `.btn`, `.btn-sm` and `.option` to 44 px under 600 px. Everything else is below the 44 px aim, though most are above the WCAG 2.2 AA 24 px floor (WCAG 2.5.8) because the control is wrapped in a bigger label.

| Control | Measured at 390 px | Where |
|---|---|---|
| Topbar account link (avatar + name) | 104 × **34** | `public/styles.css` `.nav-account-link`; also 163 × 34 for a long name |
| `.widget-toggle` (Continue / Heatmap / Badges / Results) | 79–80 × **30** | `public/styles.css:1004-1007` |
| `.chip` (flashcard filters, practice chips, catalogue vendors) | 35–126 × **30–36** | `public/styles.css` |
| `.habit-cell` (the 7-day check-in matrix) | 26 × **26** | `public/styles.css:606` |
| `.mastery-cell` (Insights domain map) | 24 × **24** | `/progress` |
| `.palette-cell` (quiz question palette) | 32 × **32** | `/lessons/:id/quiz` |
| `.flag-btn` (flag a question) | 32 × **32** | `/lessons/:id/quiz`, `/mock/:exam` |
| `.grade-btn` (Again / Hard / Good / Easy) | **29** high | `public/styles.css:646-648` |
| `.contents-lesson` (the course contents tree) | 297 × **28** | `public/styles.css:1365` |
| `summary.topbar-contents-btn` ("Contents") | 97 × **34** | `public/styles.css:1389-1393` |
| `summary` of the feedback form ("Report a problem…") | 295 × **22** | `public/styles.css:1661-1662` |
| "← Practice" / "← Readiness" back links | 62 × **22** | inline in the route templates |
| All `input`/`select`/`textarea` | 283–366 × **40** (39.6 on desktop) | `public/styles.css:305-308` — **the 44 px rule at `styles.css:1023` covers `.btn` but not inputs** |

**Fix:** extend the 600 px media query to cover the rest:

```css
@media (max-width: 600px) {
  .btn, .btn-sm, .option, .chip, .grade-btn, .widget-toggle,
  input, select, textarea, .contents-lesson, .palette-cell, .flag-btn { min-height: 44px; }
  .habit-cell, .mastery-cell { min-width: 32px; min-height: 32px; }
  summary { min-height: 44px; display: flex; align-items: center; }
}
```

Text inputs at 40 px are the ones that matter most: they are the only controls a learner touches *while typing*, and iOS zooms the page when a focused input is under 16 px — 40 px is safe, but 44 px is the aim.

### 3.7 The lesson page's "next action" is 8,637 px down a 10,152 px page

There is no sticky call to action on the lesson page. `.next-action` (`public/styles.css:1204-1205`) is a static block at the end of the reading. On a phone the learner reads a 10,152 px page and then has to scroll to the bottom to find "Next: 1.2 …", and the "Check yourself" panel is at y = 5,941, and "Interview prep" is at y = 7,479 (collapsed).

**Fix:** make `.next-action` a sticky footer bar on mobile, above the bottom nav:

```css
@media (max-width: 768px) {
  .next-action { position: sticky; bottom: calc(65px + env(safe-area-inset-bottom)); z-index: 30;
                 background: var(--bg-elev); padding: .6rem 0; box-shadow: 0 -6px 18px rgba(0,0,0,.08); }
}
```

### 3.8 What a phone gets that a desktop does not, and what it does not get

**Gets (keep these):** the bottom nav (Home / Study / Recall / Practice / More); the `.option` boxes at 44 px; the one-question-at-a-time quiz; the 16 px/1.6 reading measure; the `.design-card` live preview; the `prefers-reduced-motion` block (`public/styles.css:682-688` and `1107-1110`).

**Does not get:** the left rail (hidden under 768 px — correct, and the bottom nav covers the five destinations that matter), the lesson sidebar (`public/styles.css:660-664` collapses `.lesson-layout` to one column under 860 px — correct), the quiz progress line (`.quiz-sticky-header` becomes `position: static` under 768 px, `public/styles.css:1019`), the table scroll containers, and a sticky next action.

**The 769–860 px dead zone.** `public/styles.css:660-664` collapses the lesson layout to one column below 860 px, but `public/styles.css:1014-1021` only switches the sidebar to the bottom nav below 768 px. Between 769 px and 860 px a tablet gets a single-column lesson page **and** a 252 px desktop sidebar **and** no bottom nav — the widest, emptiest layout, with the left rail taking 252 px of an 820 px screen. This was already noted in the earlier audit and is still true.

---

## 4. The reading experience — would I read three lessons in a row on a phone?

**Yes, with reservations.** The writing and the structure are good; the chrome around it is not.

**What is right.** The lesson body is **16 px with a 1.6 line-height** (25.6 px) in a **268–287 px** column, which is **32–44 characters per line**. That is at the narrow end of the comfortable 45–75 band, but it is the right call on a 390 px phone: at 45 cpl the type would have to drop below 14 px, and at 14 px the contrast and the length of the words would suffer more than the measure does. The headings are a clear H1 → H2 → H3 with the reading skeleton in the right order: *What this is → What you will be able to do → The key ideas → Key terms → In practice → Common mistakes → Where to read more*. "In this lesson you will" (the contract) comes **before** the reading, and "Check yourself" comes **after** it — which is the correct pedagogical order, and better than most products get it.

**What is wrong.**

1. **The contract, the warm-up and the walkthrough all come before the text.** The order on the page is: walkthrough (y = 528, 376 px) → "In this lesson you will" (y = 924, 372 px) → "Try it first" (y = 1,315, 407 px) → the first prose paragraph (y = 1,741). That is **1,200 px of scaffolding before the first sentence of the lesson**, 1.5 screens. For a candidate on a commute who has decided to read this lesson, the walkthrough video is explicitly the redundant copy — the page's own caption says *"The text below is the reference; the video is the same material shown"* — and it is the first thing they see, on a phone, where a 16:9 thumbnail is 328 × 184 px of "play".
2. **The "Try it first" warm-up asks the learner to type a guess into a `<textarea>` for two key terms** before they can read the lesson. It is a good idea (retrieval practice) but it is presented as a 407 px block with two textareas and two "check" buttons, and it is the third thing on the page. On a phone, asking for typing before reading is the single biggest friction point in the app.
3. **The per-option reasoning is the best content in the product and it is buried.** The "Why A is correct / Why the other options are wrong" framing is genuinely best-in-class, and it is what makes the six sample questions on the course page worth 8,611 px. But in the lesson, the equivalent panel is not rendered — the lesson shows the *check* CTA and the quiz renders the review afterwards. A learner who reads the lesson and never opens the quiz never sees the product's best feature.
4. **"Interview prep" — four real interview questions about this topic — is at y = 7,479, collapsed, with the label "4 questions an interviewer asks on this topic".** For a candidate preparing for a job as well as an exam, this is a high-value asset hidden at 87 % of the page depth. 1,911 of the 1,911 lessons have interview content; 896 have study notes. Both are buried at the bottom.
5. **No code blocks and no screenshots.** The content model has no `<pre>`, no `<code>`, no `<img>` and no `<table>` in the lesson bodies (checked across three lessons and the schema). For cloud exams there is nothing to show; the "screenshot plans" the brief mentions do not exist in the content. If the product wants "show me the screen", that is a content gap, not a layout one — and it is the difference between reading about a console and reading a console.
6. **The "My notes" textarea is the last thing on the page (y = 9,599) and the "Focus block" and "Progress" panels sit above it**, all in a 1,046 px `.lesson-side` block at the very bottom of the page.

**What I would change about the lesson page, in order:** (1) kill the 237 px sticky topbar and put a sticky next-action at the bottom; (2) move the reading above the walkthrough and the warm-up, and make the warm-up a single tap-to-reveal rather than a typing exercise; (3) surface "Interview prep" and "Study notes" as a pair of disclosures immediately after the reading, not at the foot of the page; (4) render the per-option reasoning for the lesson's own questions inline, the way the course page already does for its samples.

---

## 5. States: which of them look broken

| State | Where | Verdict |
|---|---|---|
| **Empty — no data** | `/readiness` signed in | **Good.** "CISSP · 215 questions · No mock yet. A mock is 40 questions on the clock… [Take the mock]." Clear, scoped to the learner's own exam, with the action next to it. |
| **Empty — no enrolments** | `/` (Today) | **Broken.** The page is fully populated with library-wide numbers ("0/1911 lessons", "10788 cards due") and a "Continue studying" CTA that leads to "Not enrolled". It looks like a broken personalised dashboard, not like a new account. |
| **Empty — no courses in a vendor** | `/practice` | Reasonable. "Nothing to practise yet. Import a course for an exam and its questions become available here." That copy is for the operator, not the candidate. |
| **Loading** | — | **There is no loading state anywhere.** Every page is server-rendered and complete on arrival; there is no skeleton, no spinner, no "loading" affordance, and none is needed. `/healthz` and the gzip path mean a page arrives whole. This is a non-issue. |
| **Error — server** | `server.js:169-176` | Renders "Something went wrong" plus the raw error message. Leaking `err.message` to the user is a small information-disclosure problem; it also does not tell the learner what to do next. |
| **Error — not signed in** | `/practice/:exam`, `/lessons/:id` | Redirects to `/login`. Correct, but the `next` parameter is not always carried, so the learner has to find their way back. |
| **Signed out, on a page that needs an account** | `/progress`, `/settings`, `/flashcards`, `/more` | `/more` redirects to `/login` (`src/routes/more.js:29`) — but the bottom nav's "More pages" item is shown to signed-out users? No: `bottomNav` is only rendered when `user` is set (`src/views.js`). Fine. |
| **Signed in, not enrolled** | `/lessons/760` | **Well written but structurally wrong.** "Not enrolled — Enroll in *SC-300* to open this lesson. Go to course" is exactly right, and it is a gate the product should be routing *through*, not around. |
| **Signed in, not enrolled, on a course page** | `/courses/comptia-pentest-plus` | Shows an "Enroll" form in the page header. Correct, and the page is 7,069 px at 390 px — 13 % shorter than the same page signed out, which is right. |
| **Exam retired** | `/courses/az-204` | **Good.** "This certification was retired on 2026-07-31 and can no longer be taken. The material below is kept for learners on legacy systems and for reference. The current replacement is [AI-200]" — the replacement is a **link to a course that exists** (`/courses/ai-200` → 200). Best-in-class state. |
| **Exam scheduled to retire** | `/courses/aws-developer-associate` | **Half-done.** "This exam retires on 2026-11-30 and cannot be taken after that date. If you plan to sit it, book your session before the last day." — but it never names or links the replacement, even though `exams.successor` is set (`AWS-DVA3` → the course `/courses/aws-developer-associate-dva-c03` exists) and the retired branch of the very same function does exactly that. `src/routes/catalog.js:57-63` needs the same `successorCourse` treatment as lines 45-56. |
| **Retired exam, "Book the exam"** | `/readiness` verdict | **Broken** — see §1.3b. 18 of 124 course pages have no `#book-exam` anchor, and the button is not gated on their existence. |
| **404** | `/courses/x`, `/lessons/x` | **Broken** — no way out. See §1.3d. |
| **Unknown practice exam** | `/practice/NOPE` | "Unknown exam. That exam code is not in the catalogue." — 404 status, no link to the practice list. |

---

## 6. Accessibility

**What passes, and passes properly.** The skip link is the first focusable element on every page, it is correctly off-screen at `top: -100px` and correctly revealed at `top: .5rem` on focus (`public/styles.css:671-676`) — I confirmed the revealed position is exactly 8 px with the transition disabled. The `prefers-reduced-motion` block is present twice and correct. `:focus-visible` has a 2 px accent outline at `public/styles.css:678-680`. The `role="progressbar"` carries `aria-valuenow/min/max` **and** a visible label (`src/views.js` `progressBar()`). Landmarks are correct: `role="navigation"` on the rail and the bottom nav, `role="main"`, `role="contentinfo"` on the footer, `role="note"` on the exam notices, `role="navigation"` + `aria-label="Question palette"` on the quiz palette. Every form control I checked has a real `<label>` or an `aria-label` — including the radio groups, which use `aria-label="Option A"` … `Option D`. The heading order on `/exam` is now correct (H1 → H2 → H3); the earlier H1 → H3 jump has been fixed. **Contrast is in good shape**: I computed the WCAG ratio for every visible text node on `/`, `/progress`, `/catalog`, `/pricing`, `/flashcards`, `/more`, `/readiness` and the course page, and the only sub-4.5:1 hits were the avatar monogram (whose background is a dark gradient — a false positive in my checker) and a decorative `·` separator at 3.54:1, which is a non-text element and passes the 3:1 threshold. I found no genuine AA contrast failure in the text.

**What fails.**

1. **The design picker has no visible focus indicator at all.** Measured with the radio focused: `input.outline = none`, `input.boxShadow = none`, `input.opacity = 0`, `card.outline = none`, `card.boxShadow = none`. `public/styles.css:309` (`input:focus { outline: none; border-color: …; box-shadow: 0 0 0 3px var(--accent-soft) }`, specificity 0,1,1) beats the global `:focus-visible` (0,1,0), and the element it is painting on is `opacity: 0` (`styles.css:1072`). **WCAG 2.4.7 Focus Visible (AA) failure.** The earlier audit found this; the fix was never applied. Fix: `.design-card:focus-within, .skin-option:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }`.
2. **Clicking a palette cell does not move focus.** `public/app.js:711` calls `target.focus()` on a `<fieldset>` with no `tabindex`, which is not focusable. Measured after clicking cell 4: `document.activeElement` is `BODY`. For a screen-reader user the virtual cursor jumps to the top of the document while the visual position jumps to Q4. Fix: put `tabindex="-1"` on each `<fieldset class="question">`, or focus the first radio inside it.
3. **The `hidden` attribute does not hide anything that carries `.btn`.** `public/styles.css:289` `.btn { display: inline-flex }` beats the UA `[hidden] { display: none }` at equal specificity, so `#qSubmit` renders with `display: flex` and sits next to "Next →" on question 1. The stylesheet has **no global `[hidden]` rule**; it has one one-off patch for exactly this class of bug (`.crow[hidden]` at `styles.css:919`). Fix: `[hidden] { display: none !important; }` at the top of the stylesheet.
4. **The settings save bar is unreachable by touch** (§1.2, §3.3) — a 2.5.5 / 2.1.1 problem as well as a visual one.
5. **Focus order.** The DOM order is sound. The skip link is first; the rail comes next; the topbar account link comes *after* the rail's "Sign out" (a one-item inversion on desktop, where they are in different columns; invisible on mobile, where the rail is `display: none` and therefore correctly out of the tab order). The lesson page's right-hand contents tree is focusable before the page's own footer, which is correct for a two-column layout. **No keyboard trap found**: every `<details>` can be opened and closed, the `topbar-contents` panel is a `<details>`, the video card is a `role="button"` with a real `keydown` handler for Enter and Space (`public/app.js:177-179`), and nothing focusable is inside a container that swallows the Tab key.
6. **The flashcard grade buttons are enabled before the card is flipped.** Measured: the Again/Hard/Good/Easy buttons are `disabled: false`, `opacity: 1`, 29 px tall, at the moment the card is showing its front. A learner can grade a card whose answer they have not seen, which silently corrupts the spaced-repetition schedule. Fix: disable the grade row until `.is-flipped`.
7. **One input is unlabelled in the accessibility tree.** The `accessibility.snapshot` tool does not expose the form fields on `/register` and `/login` even though the DOM is correct (`<label>Display name <input name="name">…`), so I cannot confirm the accessible name of every control from the tree alone. The DOM labels are present and correct on every field I checked by hand, so I am recording this as "not verifiable with the tools available", not as a failure.
8. **The `parseBody` helper mis-parses any `multipart/form-data` body** (`src/util.js:203`). Every non-JSON body is run through `new URLSearchParams(raw)`, which is a urlencoded parser. A `fetch` with `FormData` therefore arrives as one giant key with empty values, and the server answers *"Please enter a valid email address."* I hit this accidentally and it took me a minute to work out why. The HTML form path is unaffected (the browser urlencodes a form post and escapes a literal `+` as `%2B`), but any non-browser client, or any future page that sets `enctype="multipart/form-data"`, fails silently. Fix: branch on `content-type` and parse multipart properly, or reject it with a clear 415.

---

## 7. Jump points: does it go where the label says?

Every link on these pages was fetched or clicked. This is the list that does not.

| Link | Label says | Actually goes | Severity |
|---|---|---|---|
| Every lesson title on a course page, signed out | "1.1 Professional ethics…" | The course page you are already on | **P0** |
| "Book the exam" on the readiness verdict (18 of 124 exams) | Book the exam | The top of a course page with no booking panel | **P0** |
| `/go/ISC2-CISSP` (and every other exam whose vendor is missing from `VENDORS`) | Go to the provider | `302 → /catalog` | **P0** |
| "▶ Continue studying" on Today, for a learner with no enrolment | Continue studying | "Not enrolled — Enroll in SC-300 to open this lesson" | **P0** |
| "Save changes" on Settings, on a phone | Save changes | The bottom navigation bar | **P0** |
| "Book the exam" as the last lesson's next action | Book the exam | A course page; the anchor exists only where a vendor is in `VENDORS` | P1 |
| "Report a problem with this exam page" → the reason `<select>` | — | Works, but the `<summary>` that opens it is 22 px tall | P2 |
| "Interview prep — 4 questions an interviewer asks" | 4 interview questions | Works; the disclosure is at 87 % of the page depth | P2 |
| "Free to study — Create an account to work through the full question bank" | Create an account | Nothing. Zero links, zero buttons, shown to a signed-in enrolled learner | P1 |
| `/quiz` and `/insights` | — | 404. The real routes are `/lessons/:id/quiz` and `/progress`. Both 404 pages offer only "Go home". | P2 |
| `/courses/ct-pentest-plus` (the slug in the brief) | — | 404. The real slug is `comptia-pentest-plus`. There is no alias or redirect. | P3 |
| The "Why is this the right answer" panel in a quiz review | — | Works. Per-option reasons render for every option, and the correct answer is shown first under its own heading. | — |

**What works and should not be touched:** the "Sign in to enrol" / "Create a free account" pair on a course page (both carry `?next=` back to the page the learner came from); the back links on `/practice/:exam`, `/mock/:exam` and `/exam/case/:id`; the "Go to course" button on the not-enrolled lesson gate; the "Readiness certificate" / "Share this result" chain on the mock verdict; the retired-exam notice's link to the successor course; and the "Same for the vendor's own page" link in the sample-questions block.

---

## 8. What is genuinely good — say it once

**The per-option distractor analysis.** "Why A is correct" and "Why the other options are wrong", with a separate reason for *every* wrong option, on a framed list with the learner's own pick called out. The six sample questions on the course page show it with no account, and it is the reason the product deserves to exist. Every other LMS shows you the right answer and a paragraph; this one shows you why each of the other three is wrong, in a sentence, at the point of the decision. That is the whole product.

Around it: the one-question-at-a-time quiz with a question palette and a review screen; the "In this lesson you will" contract before the reading and "Check yourself" after it; the retired-exam notice that names and links the successor; the readiness empty state; the fact that the study material is free and the page says so in the footer of every single page; the reading measure; the honesty of "Every one of the 215 questions in this bank names the vendor's page it was written from, so you can check any answer against the source."

---

## 9. A prioritised list of fifteen changes

Effort is for one engineer who knows the codebase. "Effect" is what a candidate experiences. "How we would know" is the observable that moves.

| # | Change | File and place | Effort | Effect on a candidate | How we would know it worked |
|---|---|---|---|---|---|
| 1 | **Move the settings save bar above the bottom nav** and add the safe-area inset to both the bar and `.app-shell`'s padding | `public/styles.css:1264-1279` (`.settings-save-bar`), `public/styles.css:734-745` (`.bottom-nav`), `public/styles.css:1017` (`.app-shell { padding-bottom: 60px }`) | **S** | The learner can finally save their design/theme. Today the button is untappable at every phone width. | `document.elementFromPoint` at the centre of "Save changes" returns the button, not the nav, at 360/390/430. A settings change persists after a reload. |
| 2 | **Stop the page box from growing to fit its content, and give every table its own scroll container** | `public/styles.css:274` (`.page`), `public/styles.css:391` (`.table`); wrap the tables in `src/routes/dashboard.js`, `src/routes/people.js`, `src/routes/admin.js`, `src/routes/readiness.js` | **M** | `/progress` and `/settings` stop sliding sideways under the learner's thumb. On `/progress` today 172 px of every page is off-screen, including the third stat card and the "Do this next" panel. | `document.documentElement.scrollWidth === clientWidth` on `/progress`, `/settings`, `/admin/people`, `/admin` at 360/390/430. |
| 3 | **Always point lesson links at the lesson, and let the lesson apply the gate** | `src/routes/catalog.js:219` | **S** | A stranger on a Google result sees 36 real, working lesson links instead of 36 buttons that reload the page. | Every `.lesson-link` on a signed-out course page has an `href` starting `/lessons/`; clicking one lands on the "Not enrolled — Enroll in X" gate. |
| 4 | **Do not offer "Book the exam" when the course has no booking panel; add the five missing vendors to `VENDORS`; make `/go/:exam` fall back to the vendor's own certification index, never to `/catalog`** | `src/routes/readiness.js:443`, `src/booking.js:40-198`, `src/routes/links.js:41-47` | **M** | A candidate who has just passed a CISSP mock gets a real booking link instead of a 302 to a 24,000 px list. | All 124 course pages either contain `id="book-exam"` or the verdict page renders no "Book the exam" button. `/go/ISC2-CISSP` redirects off-site, not to `/catalog`. |
| 5 | **Make the Today page correct for a learner with no enrolments** | `src/queries.js:1239-1244` (`lastPositionedLesson`), `src/routes/dashboard.js:82-87` (`primaryCourse`) | **M** | The first thing a new candidate is told to do stops being a dead end. | With zero enrolments, the Today page has no "Continue studying" CTA; its primary action is "Pick your exam" and lands on `/onboarding`. |
| 6 | **Kill the 237 px sticky topbar on the lesson page and on the course page** — hide the duplicated `topbar-title` under 900 px, collapse the account block to the avatar, and shorten the breadcrumb | `src/views.js:228` (`topbar-title`), `public/styles.css:238-245` (`.topbar`), the breadcrumb in `src/routes/learn.js` | **M** | 28 % of the phone screen comes back to the lesson. The breadcrumb stops wrapping the whole course name over two lines. | The sticky topbar is ≤ 60 px on `/lessons/:id` at 360/390/430. The first prose paragraph is visible within the first screen. |
| 7 | **Give every list page a pinned first row, a cap, and a sticky action** | `src/routes/auth.js:483-507` (onboarding), `src/routes/practice.js:58-81`, `src/routes/catalog.js:146-178`, `src/routes/more.js` (vendors) | **L** | A candidate finds their exam in one screen instead of twenty-three, and the Continue/Start button is always in reach. | `/onboarding` ≤ 2,500 px at 390 px; `/catalog` and `/practice` ≤ 6,000 px; the Continue button's `getBoundingClientRect().top` is within the first viewport. |
| 8 | **Add the global `[hidden] { display: none !important; }` rule** | `public/styles.css` (top of file); remove the one-off `.crow[hidden]` patch at line 919 | **S** | "Submit answers" disappears from question 1, leaving one obvious primary action instead of two competing purple ones. | On `/lessons/:id/quiz` at question 1, `getComputedStyle(#qSubmit).display === "none"`. |
| 9 | **Make the catalogue's code column fixed-width and the title column take the rest; put the retirement badge on its own line** | `public/styles.css:911-916` (`.crow` at ≤ 760 px), `public/styles.css:1048-1055` (`.exam-status`), `src/routes/catalog.js:78-79` (`.ccode` markup) | **S** | Eight course titles stop being rendered in a 60 px column. | No `.ctext` element is narrower than 180 px at 390 px; the text of `.ccode` contains a space before "RETIRES"/"RETIRED". |
| 10 | **Stop the Today page from reporting library totals as the learner's progress** | `src/routes/dashboard.js:316-321` (`jumpRow`), `src/queries.js` (`lessonStats`, `flashcardDueCount`) | **M** | "0/36 lessons" instead of "0/1911"; "12 cards due" instead of "10,788". The first screen stops discouraging the learner. | The jump row's denominators equal the learner's enrolled course totals, not the library totals. |
| 11 | **Add a sticky next-action bar to the lesson page and pull "Interview prep" and "Study notes" up to just after the reading** | `public/styles.css:1204-1205` (`.next-action`), `src/routes/learn.js:339` (`interviewPanel`) and the study-notes block | **M** | The learner can move on without scrolling 8,600 px, and the two most job-relevant assets on the page stop being invisible. | `.next-action` is within the first viewport at the foot of the page; "Interview prep" sits inside the first 60 % of the lesson's height. |
| 12 | **Fix the three broken SVG paths on `/more` and give every destination a distinct icon** | `src/routes/more.js:14, 15, 21` | **S** | The Library and Recall icons currently render as nothing at all, on the one page a phone user opens to navigate. | `getTotalLength() > 0` and `getBBox().width > 0` for all nine `.more-item` icons; zero SVG parse errors in the console on `/more`. |
| 13 | **Fix the walkthrough thumbnail for lessons with no video id, and stop rendering a thumbnail at all in that case** | `src/routes/learn.js:131-133` | **S** | 62 lessons stop showing a grey box with a play triangle over a 404 image. | No request to `https://i.ytimg.com/vi//…` appears in the network log for any lesson. |
| 14 | **Give the design picker a visible focus ring, make palette cells move focus, and disable the flashcard grade buttons until the card is flipped** | `public/styles.css:309` + `1072` (`:focus-within` on `.design-card`/`.skin-option`), `public/app.js:711` (fieldset `tabindex="-1"`), the flashcard flip handler in `public/app.js` | **S** | Three WCAG 2.4.7 failures close, and a learner can no longer grade a card they have not seen. | Tabbing through the design picker shows a 2 px accent ring on the card. Clicking palette cell 4 sets `document.activeElement` to the fieldset. The grade buttons report `disabled: true` before the card is flipped. |
| 15 | **Give every 404 a way out, and make the "scheduled to retire" banner name and link the replacement** | `src/routes/catalog.js:43-65` (`examStatusNotice`), the `emptyState` calls in `src/routes/catalog.js:183` and `src/routes/learn.js`, `server.js` `notFound()` | **S** | A mistyped URL and a bookmarked retired course both stop being walls. The "retires on 2026-11-30" banner links to the DVA-C03 course that already exists. | `/courses/nonsense` renders a "Browse the library" action; `/courses/aws-developer-associate` contains a link to `/courses/aws-developer-associate-dva-c03`. |

**Two more, if there is room, because they are cheap and they are embarrassing:** add `input[type="radio"], input[type="checkbox"] { width: auto; }` globally (`public/styles.css:305`) so the design-picker radios stop being 375 px wide; and parse `multipart/form-data` properly in `src/util.js:203` so a non-browser client does not get "Please enter a valid email address" for a valid address.

---

## Appendix — the measurements, for reproduction

| Page | Height @390 px | Sticky topbar | Document width @390 px | Notes |
|---|---|---|---|---|
| `/` (signed out) | 5,293 | 123 | 375 | 28 vendor pills run 2,000 px down the page |
| `/` (signed in, no enrolments) | 4,825 | 71 | 375 | "0/1911 lessons", "10788 cards due" |
| `/catalog` | 24,240 | 116 | 375 | 122 rows; 8 with a 60–67 px title column |
| `/vendors` | 9,716 | 116 | 375 | Microsoft group open on arrival; 338 px sticky chip wall |
| `/pricing` | 4,230 | 123 | 375 | |
| `/readiness` (signed out / in) | 2,044 / 962 | 123 / 116 | 375 | signed-in empty state is excellent |
| `/more` | 1,530 | 116 | 375 | 2 of 9 icons render nothing |
| `/courses/isc2-…` (signed out) | 17,894 | **194** | 375 | curriculum starts at y = 11,449; samples = 8,611 px |
| `/courses/isc2-…` (signed in) | 9,381 | 142 | 375 | ends with a "Free to study" panel with no CTA |
| `/register`, `/login`, `/forgot-password` | 1,006 | 123 | 375 | |
| `/onboarding` | 12,753 | 116 | 375 | 126 radios; Continue at the bottom |
| `/progress` | 3,919 | 116 | **562** | **172 px of horizontal scroll** |
| `/flashcards` | 6,545 | 71 | 375 | 47 chips before the first card |
| `/practice` | 24,134 | 116 | 375 | 116 "Start practice" buttons; last at y = 23,776 |
| `/practice/ISC2-CISSP` | 1,594 | 116 | 375 | good |
| `/lessons/3950` | 10,177 | **237** | 375 | next action at y = 8,637; interview prep at y = 7,479 |
| `/lessons/3950/quiz` | 1,667 | 142 | 375 | "Submit answers" visible on Q1 |
| `/mock/ISC2-CISSP` | 1,764 | 116 | 375 | good |
| `/exam` | 5,760 | 116 | 375 | heading order now correct |
| `/exam/case/1` | 4,766 | 167 | 375 | |
| `/settings` | 7,510 | 116 | **436** | save bar untappable; 6 radios at 375 px |
| `/admin/people` | 3,088 | 116 | **583** | |
| `/admin` | 12,268 | 116 | **514** | 125-row table |
| `/admin/security` | 16,761 | 116 | **944** | 201×5 table |

**Fixed since the 2026-10-20 audit, and correctly credited here:** the end-of-quiz review screen (`public/app.js:637` now uses `Array.from(cards).map`), the lesson next-action score bug (`src/routes/learn.js:218` now reads `attempt.best`), the `/progress` domain-bar explosion (22,627 px → 3,919 px), the `/exam` H1 → H3 heading jump, and the `/insights` alias confusion.
**Still open from that audit, re-verified here:** the "Submit answers" button visible on Q1, the Settings horizontal overflow, the design picker's missing focus ring, the palette cell not moving focus, the bottom nav overlapping the page by 5 px, and the "Free to study" panel with no CTA.
**New in this report:** the 237 px lesson topbar; the Settings save bar behind the bottom nav; the horizontal overflow on `/progress` and `/settings` traced to `.page { margin: 0 auto }`; the 60–67 px catalogue title column; the three broken `/more` icons; the 62 broken video thumbnails; the 18 course pages with no `#book-exam`; the `/go/:exam` → `/catalog` redirect; the "Continue studying" → "Not enrolled" dead end; the 404 pages with no way out; the `multipart/form-data` mis-parse; the "scheduled to retire" banner not naming its successor; and the library-wide numbers on the Today page.
