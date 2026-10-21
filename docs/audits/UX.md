# CertForge — Interface Audit

**Date:** 2026-10-21
**Author:** UI/UX design audit (read-only pass; this file is the only thing written)
**Product:** CertForge LMS — self-hosted certification exam prep. Server-rendered HTML, one CSS file, SQLite, zero npm dependencies. Built to be used on a phone on a commute.
**Live app under audit:** `http://127.0.0.1:3000`, signed out and signed in as a freshly registered local account (`audit+1@example.com`), enrolled in one course (ISC2 CISSP, 36 lessons) via the real onboarding wizard.

---

## How this was tested, and what that bounds

The session's `browser.screenshot` tool refused every call ("needs a visible tab") and the browser viewport could not be resized (`window.resizeTo` is a no-op in the harness's Electron webview; the native window resize does not propagate to the webview). So there are **no screenshots in this report**. Everything below is instead measured: DOM geometry, computed styles, the accessibility tree, console output, network status codes and the CSS source itself. That is more precise than a screenshot for the questions asked (tap-target size, overflow, fold position, contrast), and it means the numbers here are reproducible by a script.

**Method for mobile.** The app sends `X-Frame-Options: DENY` and `frame-ancestors 'none'` (`src/util.js:244,281`), so it cannot be framed. To get a real narrow viewport I ran a 40-line read-only reverse proxy on `127.0.0.1:3001` **outside the product tree** (`%TEMP%\opencode\mobile-proxy.mjs`) that forwards to `:3000` and strips only the frame-blocking headers. The page was then loaded inside a **same-origin 390×844 iframe**, so media queries, `vh` units, sticky/fixed positioning, `env(safe-area-inset-*)` and real scrollbars all behaved exactly as on a phone. Cookies are host-scoped, so the signed-in session carried through. **No file in `C:\CertForge` was modified.**

| Viewport tested | Where |
|---|---|
| 1000 × 700 (harness desktop) | all pages |
| **390 × 844** (iPhone 14 class) | all pages |
| **360 × 800** (small Android) | /progress, /settings, /catalog, /lessons/:id, / |
| **430 × 932** (iPhone 15 Pro Max) | /progress, /settings, /catalog, /lessons/:id, / |

**Also run:** `node tools/seo-check.mjs` → **83 passed, 0 failed**. Every SEO, indexability, sample-question and structured-data check in the product passes. The SEO surface is not the problem. Neither is the reading measure, the one-question-at-a-time quiz, or the per-option distractor analysis — those are genuinely good and are credited in §5.

**Relationship to `docs/audit/UX_AND_MOBILE.md` (2026-10-20).** That report is thorough and mostly still accurate. This report **verifies** it, **corrects** two of its root-cause attributions with new measurements, and **adds** a large set of findings it did not reach because it explicitly did not test the signed-out experience beyond the login page, the onboarding wizard, the practice picker, or any phone width other than 390px. Where I disagree with the earlier report I say so explicitly and give the measurement that settles it.

---

## 1. The three biggest interface problems

### 1.1 The three lists a candidate has to use are 12,000–24,000 pixels tall on a phone, and the action is at the bottom of all of them

**Pages:** `/onboarding` (step 1), `/practice`, `/catalog`, `/vendors`.

**What I saw.** Registering on a 390px phone lands on `/onboarding`, whose step 1 renders **all 122 certification tracks as one flat list of native radio buttons**. The page is **12,753px** tall. The "Continue" button — the only way past step 1 — sits at **y = 12,404**, which is **14.7 screens of scrolling below the top of the page**. The radio inputs themselves are 13×13px. `/practice` is worse: **24,134px** at 390px (20,886px on desktop), with 122 "Start practice" buttons marching down the page and the last one at y ≈ 23,900. `/catalog` is **24,240px** at 390px (10,120px on desktop). `/vendors` is **9,716px**. A candidate standing on a train platform cannot find their exam: there is no search-first UI, no sort, no "your exam" pin, no pagination, no lazy loading, and no sticky action anywhere on any of the four pages. The earlier UX audit measured `/catalog` at 14,947px on a phone when the library had 75 courses; the library now has 122 and the page is 24,240px. This is not a regression, it is the same design at 1.6× the scale — and it is the front door of the product.

**The fix.** Make all four pages *search-and-pin*, not *list-everything*. Concretely: (1) in `/onboarding` step 1 (`src/routes/auth.js:478-512`), render a pinned "Recommended for you" card at the top (the exam the learner came from, if `?next=` carried one, otherwise the first eight by popularity), collapse the remaining tracks into a `<details>` labelled "All 122 tracks", and make the Continue button `position: sticky; bottom: 0` so it is always reachable; (2) in `/practice` and `/catalog`, add the same pinned-first row plus a 40-result cap with a "Show all 122" disclosure, and put the search field in the sticky header rather than scrolling away; (3) in `/vendors`, start with every group collapsed — 27 of the 28 already are, but the Microsoft group is expanded on arrival and its 24 courses alone are 8,706px on a phone, so the page opens at 9,716px. Collapsing it takes the page to roughly 400px and makes the sticky vendor index the actual navigation. The change is in `src/routes/auth.js` (onboarding), `src/routes/practice.js` and `src/routes/catalog.js` (which owns both `/catalog` at line 289-adjacent and `/vendors` at `src/routes/catalog.js:289`) plus a small `public/styles.css` block for the sticky action and the pinned row. Do **not** fix this by adding a client-side search over 122 rows that are already in the DOM — the DOM weight is the second half of the problem.

### 1.2 On the course page — the page a stranger arrives on from Google — every lesson link is a no-op

**Page:** `/courses/<slug>`, signed out. This is the highest-intent page in the product; the growth audit confirms the whole acquisition path terminates here.

**What I saw.** The curriculum is 36 lessons across 8 modules, rendered as a list of lesson titles. Every single one is a link back to the course page itself:

```html
<a class="lesson-link" href="/courses/isc2-certified-information-systems-security-professional">1.1 Professional ethics, security concepts and governance</a>
```

This is `src/routes/catalog.js:219` — `href="${enrolled ? `/lessons/${l.id}` : `/courses/${course.slug}`}"`. For a signed-out visitor, **all 36 lesson titles are dead**: tapping one reloads the page you are already on. There is no lock icon, no "Sign in to read", no explanation. The visitor is told the lesson names, is shown exactly what they came to read, and is then given a button that does nothing. The same page's only real calls to action ("Sign in to enrol", "Create a free account", both at y = 298) sit 1,300px above the curriculum at 390px, and the curriculum itself starts at **y = 2,884** on a **9,381px** page — so on a phone, the learner has to scroll past the description, the progress panel, the Key facts panel and a 1,454px "Skills measured" panel before reaching a list of links that do nothing. The earlier UX audit noted the curriculum was "1,200px down under two SEO-ish panels" but did not test the signed-out case, where the links are not merely far away but broken.

**The fix.** Change one expression in `src/routes/catalog.js:219` so the link always points at the lesson and the *lesson* applies the gate: `href="/lessons/${l.id}"`. `src/routes/learn.js:70-76` already renders a correct, well-written "Not enrolled — Enroll in *X* to open this lesson" state with a "Go to course" button, so the gate exists and reads well; it simply is never reached because the link never points there. Add a small lock glyph and the words "Sign in to read" on each row while signed out so the promise is honest. Second, move the curriculum above the "Skills measured" and "Sample questions" panels for signed-out visitors (or move the "Sample questions" panel to the very bottom, where it belongs for a stranger anyway) and give the module headings an anchor so the curriculum is reachable from the course header.

### 1.3 Every number the product shows a candidate describes the library, not the candidate

**Pages:** `/` (Today), `/progress` (Insights), `/flashcards` (Recall).

**What I saw.** A candidate who has just signed up, picked CISSP, sat a 10-question diagnostic and told the app they would study 45 minutes a day sees this:

| What the app says | What it actually means |
|---|---|
| "**0/1911** Lessons complete" (Today and Insights) | 1911 is `SELECT COUNT(*) FROM lessons` — every lesson in the library (`src/queries.js:285-293`). The learner is enrolled in a **36-lesson** course. The card sits next to "1 Courses enrolled". |
| "**10788** cards due across all exams" (Recall) | 10,788 is the total number of flashcards in the database (`SELECT COUNT(*) FROM flashcards`). The learner has reviewed **none**. They are told 10,788 cards are due. |
| "**0.1h** Required / day" (Insights, "Pace & plan") | 5.2h of remaining content ÷ 55 days = 0.095h = **6 minutes a day**. It ignores the 45 minutes/day the onboarding wizard just collected. The onboarding plan screen said "45m Daily commitment · 1 Lessons per day" — a different answer to the same question, three clicks earlier. |
| Recall opens on the **Microsoft** vendor, and the first card is "**Domain 1: Ethical and Participant Safety Considerations (18%) > 1.1 Standard of care, equipoise and the therapeutic mis…**" | That is **ACRP-CCRP**, a clinical-research exam. The learner is studying CISSP. The Recall page defaults to the alphabetically-first vendor rather than to the learner's exam. |

Two of these (the library-wide lesson count, the whole-library card count) are the same class of bug the earlier UX audit flagged as "Lessons 0/1220 complete" — the number has simply grown from 1,220 to 1,911 and the bug is untouched. The "Required / day" contradiction is new. The Recall default is new. Together they mean the product cannot tell a candidate where they are: the only four numbers on the two most-visited pages are all wrong in the same direction, and the default drill sends a security candidate to clinical medicine.

**The fix.** Scope every one of these to the learner's enrolment and make the defaults follow the enrolment. (a) `lessonStats(userId)` in `src/queries.js:285` should count only the lessons of courses the user is enrolled in (or take a `courseId` and be called with the active course, as `courseProgress()` already does) — "36 lessons · 0 done" is both true and motivating; "0/1911" is neither. (b) `flashcardDueCount()` should count only cards for exams the learner is enrolled in, and should say "0 due — 12 new cards in Recall" rather than "10,788 due". (c) `pacing()` in `src/queries.js:514-551` should use the learner's stated `daily_minutes` from their preferences rather than `remainingHours / daysRemaining`, and the plan screen at `/onboarding/schedule` should use the same function so the two cannot disagree. (d) `/flashcards` should default to the enrolled exam when there is exactly one, and to the enrolled exam's vendor otherwise — the default-vendor logic is in `src/routes/flashcards.js:69-102`.

---

## 2. Page-by-page

| Page | What it is for | What works | What does not | The one change |
|---|---|---|---|---|
| `/` (landing, signed out) | Convince a stranger and get an account | The hero claim is concrete ("each question explains why the other three answers are wrong"); the vendor pills make the scale legible; the footer states the free-tier promise | The **primary button is "Sign in"** and "Create account" is a ghost — the product's main ask is to authenticate people who have no account. "Sign in" then appears again in the top bar, 489px above it. The 28 vendor pills occupy **1,231px** of a 5,293px page (23%) and push the actual offer ("The study material is free") to **y = 1,892** on a phone. The page **overflows 17px sideways** at 360 and 390px. | Swap the hero CTA order — "Create account" primary, "Sign in" ghost — and cap the vendor pills to 8 with a "28 vendors" link to `/vendors`. |
| `/` (Today, signed in) | One thing to do now | "Start now" panel names the milestone ("5 lessons until Domain 1 … mastery"); the domain bars show weakest-first | The **primary CTA is under the fixed bottom navigation** at 390×844 (button at y 841–885, nav covers 779–844). The same lesson is offered twice with two labels ("Resume" inside the Continue card at y 367, "Start lesson" at y 841). The four widget toggles (Continue/Heatmap/Badges/Results) sit above the fold at y 230, are 30px tall, and have no on/off state. "Lessons done 0/1911" and "Cards due 10788" are library-wide. | Delete the "Continue studying" card and keep the "Start now" panel with one primary CTA, lifted above the bottom nav. |
| `/catalog` | Find your exam | The list is genuinely well-designed — vendor dot + name, exam-code chip, progress, no decorative banners; the vendor chip filter and the search both work (verified: typing "penet" → 1 row; AWS chip → 12 rows) | **24,240px tall on a 390px phone.** The 16 vendor chips take 252px before the first row. The search box is 40px tall with a 15px border and an `aria-label` but **no visible label**. | Cap the list at 40 rows with a "Show all 122" disclosure, and put the search field in the sticky header. |
| `/vendors` | Browse by issuer | The sticky vendor index is a good idea; each of the 28 vendor groups is a real `<details>` and 27 of them are collapsed | **9,716px on a phone** — because the Microsoft group is expanded on arrival and its 24 courses alone are 8,706px. The index chips are 30px tall. | Start with every group collapsed, so the page opens at ~400px and the index chips become the navigation. |
| `/pricing` | Decide whether to pay | The free-tier list is honest and specific; the three price cards are clear; the FAQ answers the real objections ("Is the certificate a certification?" → "No") | The **referral-code panel is the first thing on the page** (y 279–424 on desktop, 376–546 on a phone), above the price cards (554–1099 desktop). The page's subject is money and the money starts 275px down. On a phone the price cards start at **y = 717** and the "Get the Sprint Pack" button is at **y = 1,184**. The region switcher is a 22px-tall `<summary>` labelled "Wrong region?". | Move the referral-code panel **below** the three price cards. |
| `/readiness` | Sit a timed mock | The best-shaped page in the product: "Your exams" first, the other 115 exams collapsed into one disclosure, 821px tall on a phone | The "Take the mock" button (31px, `btn-sm`) is below 44px. A signed-out visitor gets no explanation of what a mock costs or what the verdict gives. | Make the "Take the mock" button 44px and put the entitlement sentence above the button. |
| `/more` | The phone's entire navigation | Correct instinct — every destination in one list, with a note under each label | **Four of the eight icons are broken.** `src/routes/more.js:13-23` has malformed SVG path data. Measured `getBBox()`: **Library 0×0** (renders nothing), **Recall 0×0** (renders nothing), **Exam simulator 18×10** (truncated), **Settings 11×10** (a fragment of a 24×24 gear). Four console errors: `Error: <path> attribute d: Expected number` and `Expected arc flag ('0' or '1')`. Also the **"Tell us what is wrong" feedback form is the first panel on the page** (y 275–506 on a phone), above the navigation list it exists to sit next to. | Replace the four path strings with the correct lucide paths, and move the feedback form below the list. |
| `/courses/<slug>` signed out | Judge the exam, start reading | Key facts, domain weights, a real sample question with its per-option reasoning, and the free-tier promise | **All 36 lesson links point back at this page.** The curriculum is at y 2,884 of a 9,381px phone page. There is no breadcrumb (`breadcrumb: null`) despite the JSON-LD declaring one. | Point the lesson links at `/lessons/:id` (`src/routes/catalog.js:219`) and mark them locked. |
| `/courses/<slug>` signed in | Continue a course | "Continue: 1.1 Professional ethics…" is above the fold at y 508 with a 63px-tall target — the best-placed primary CTA in the product | The page ends with a "Free to study — Create an account…" marketing panel shown to a signed-in, enrolled learner, with no CTA. The curriculum is still 2,884px down. | Suppress the sign-up panel for signed-in users and show a "Continue" CTA in it. |
| `/register` | Create an account | Clean, 726px, one column, labels properly associated | **No password rule.** The field is `type=password` with no `minlength` attribute and no hint; the server requires 8 characters and the user discovers that by being rejected. No "what you get" and no link to the free tier. | Add `minlength="8"` and a visible "At least 8 characters" hint under the field. |
| `/login` | Sign in | Clean, and `?next=` is preserved correctly through both login and register (verified) | Nothing on the page says the study material is free. | Add one line: "Everything on the study side is free. You're signing in to track progress." |
| `/forgot-password` | Reset a password | Works, one field, one button | The page is a dead end if the mail provider is unconfigured — the reset link is shown in a `.dev-link` block, which is correct here, but the copy doesn't say the email is expected. | Say "We will email you a link." |
| `/onboarding` | Choose an exam, get a plan | The 5-step indicator, the diagnostic (10 questions), the date + minutes form and the plan preview are a good sequence | **Step 1 is a 12,753px wall of 122 radio buttons on a phone, with Continue at y 12,404.** The Continue button is 44px but 12,000px out of reach. The rail highlights **"Settings"** while you are on `/onboarding` (`active: 'settings'`, `src/routes/auth.js:511`). The plan preview says "45m Daily commitment / 1 Lessons per day / Total course workload 5.2 hours" — 5.2h over 55 days is one lesson every three days, not one a day. | Rebuild step 1 as a search-and-pin picker with a sticky Continue (see §1.1), and fix the rail's active item. |
| `/progress` (Insights) | See where you stand | "Do this next → Read it" is the clearest instruction in the product; the domain bars are weakest-first; the mastery matrix is a good idea | **The page is laid out at 562px inside a 375px viewport** — 187px of horizontal scroll at 360, 390 **and** 430px (WCAG 1.4.10 Reflow, AA). The earlier audit attributed the 511px min-content to the 365-cell `.heatmap`; **that is wrong for this page** — `/progress` has no heatmap. Hiding elements one at a time shows the offender is the **30-column `.streak-chart`** in the "Activity · 30 days" panel (hiding it drops the page from 562 → 457), plus the **14-cell `.habit-cells`** row (405px). "Lessons complete 0/1911" is library-wide. | Add `min-width: 0` to `.bento > *` and `overflow-x: auto` to `.streak-chart` and `.habit-cells` (see §3). |
| `/flashcards` (Recall) | Spaced repetition | 20-card session cap, due-first ordering, four-button grading, the `is-due`/`is-known` edge states | **Defaults to the Microsoft vendor**, so a CISSP learner is drilled on ACRP clinical-research cards. "10788 cards due across all exams" for a learner with no reviews. The filter block is **630px tall on a phone** (26 vendor chips in 321px + 21 exam chips in 248px) before the first card. The grade buttons (Again/Hard/Good/Easy) are 69×44px but sit 1,343px down the page, and the chips are 30px tall. | Default to the enrolled exam and replace the filter block with a search box plus a "Your exams" chip row. |
| `/practice` | Start a balanced drill | The chips ("10 · 20 · 40", "Draw a different set", "Untimed", "Timed mock exam") cover the real options | **24,134px on a phone.** No search, no pin, no cap. The last "Start practice" is at y ≈ 23,900. | Same as §1.1: pin the enrolled exam, search-first, cap the list. |
| `/practice/<exam>` | Answer questions | One question at a time, the palette, the flag button, a sticky progress strip — the right pattern | "Next →" and "Submit answers" are **both purple primaries side by side** at y 1,148 and 1,204 on a phone. The flag button is 28px. The chip row ("Untimed" vs "Timed mock exam") changes something the label does not explain. | Make "Submit answers" secondary and only appear on the last question; put the flag button at 44px. |
| `/exam` | Case studies, non-reversible drill | The two mode cards, the 17 case studies, the locked-backward drill | **5,760px on a phone**, 17 stacked case-study panels. Heading order jumps H1 → H2 → H3 but the two mode cards have no "Start" affordance. | Collapse the case studies into one `<details>` per vendor. |
| `/lessons/:id` | Read a lesson | The prose measure (72ch, ~63 characters on desktop, ~41 on a phone) is right; the "Try it first" warm-up before the reading is a genuinely good idea; the interview pairs and the "Related practice questions" all work | **10,177px on a 390px phone.** The sticky top bar is **237px tall** (28% of the viewport) because it carries a breadcrumb, a Contents dropdown and the account block in three rows. **The in-lesson outline ("What this is / Key terms / In practice …") and the "My notes" textarea live in `.lesson-side`, which stacks *after* the main column — the notes field is at y 9,652 of 10,177.** On a phone you cannot jump to "Key terms" and you effectively cannot find your notes. The Walkthrough card is the first thing on the page and its thumbnail 404s for 62 of 1,313 lessons (see §4). | On ≤860px, move the "In this lesson" outline into the top-bar Contents dropdown and hoist "My notes" and "Mark complete" directly under the lesson title. |
| `/lessons/:id/quiz` | Check yourself | One question at a time with a palette; the per-option reasoning is the best thing the product owns | The **review page is 10,619px on a phone** for a 7-question quiz — every question expands to "Why A is correct" + "Why the other options are wrong" with a per-option note, all flat, with no question number in the heading. `.option-why` — the explanatory payload — is **13.76px**. "Retake" and "Back to lesson" are at y 10,311. | Render the review as an accordion, one question collapsed at a time, with the score hero pinned. |
| `/settings` | Change your settings | Every control is there and labelled; the floating save bar works | **61px of horizontal overflow on every phone width** (360/390/430) from six hidden radio inputs that are `width: 100%` and `position: absolute` with no positioned ancestor (`public/styles.css:1072` + the global `input { width: 100% }` at line 305). The page is **7,510px on a phone** with a 117px save bar. | `.design-card input { width: auto; }` — one line, and it matches the `.skin-option input` rule at line 636 that already stops the theme picker overflowing. |
| `/admin/people` (non-admin) | Admin console | It correctly refuses | A **bare HTML document**: no stylesheet, no app chrome, **no `<meta name="viewport">`** (`src/auth.js:313-318`), so on a phone it renders at ~980px and has to be pinch-zoomed. | Render it through `layout()` with a 403 empty state, the way every other page is rendered. |
| `/quiz`, `/insights` | — | — | **Both are 404.** The navigation label is "Insights" but the route is `/progress`; the quiz route is `/lessons/:id/quiz`. Anyone who ever bookmarks `/insights` gets "Page not found / Nothing lives at /insights." with a "Go home" button. | Add `/insights` as a 301 to `/progress` and `/quiz` as a redirect to the learner's current lesson quiz. |
| `/courses/ct-pentest-plus` | — | — | **404 "Course not found / That course does not exist." with zero links** (not even "Go home") and an `<h3>` as the first heading. The real slug is `/courses/comptia-pentest-plus`. | Give the course 404 a search box, a link to `/catalog`, and a visible `<h1>`. |

---

## 3. Mobile findings

Every issue below is measured at the stated width on the running product. Line numbers refer to `public/styles.css` as it stands today unless another file is named.

### 3.1 Horizontal overflow — three pages fail WCAG 1.4.10 Reflow (AA)

| Page | 360px | 390px | 430px | Cause |
|---|---|---|---|---|
| `/progress` | **562 vs 345** | **562 vs 375** | **562 vs 415** | Two causes (below). |
| `/settings` | **406 vs 345** | **436 vs 375** | **476 vs 415** | `styles.css:1072` `.design-card input { position: absolute; opacity: 0; pointer-events: none; }` has no width, so the global `input, select, textarea { width: 100% }` (`styles.css:305-308`) applies and the radio is laid out at the full containing-block width (345/375/415px) at x = 61. **Fix: `.design-card input { width: auto; }`** — the identical rule already exists at `styles.css:636` for `.skin-option input`, which is why the theme and accent pickers do not overflow. |
| `/` (landing) | **392 vs 345** | **392 vs 375** | n/a | `styles.css:1602` `.landing-offer-grid { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }`. The panel's min-content is 300 (track) + 38 (`.panel` padding) = 340, and the page's content box is 324. **Fix: `minmax(min(300px, 100%), 1fr)`** — the same idiom the earlier audit recommended for `.stat-row`. |
| `/lessons/:id` | **379 vs 345** | **379 vs 375** | ok | `styles.css:1397-1402` `.topbar-contents-panel { position: absolute; left: 0; width: min(420px, 88vw); }` inside `.topbar-contents { margin-left: .5rem }` (`styles.css:1388`), itself inside a top bar with 25.6px of padding. 25.6 + 8 + 88vw exceeds the viewport below ≈424px. **Fix: anchor the panel to the viewport (`right: 0; left: auto`) or set `width: min(420px, calc(100vw - 2rem))` and `left: 50%; transform: translateX(-50%)`.** |

**The `/progress` root cause, measured.** I isolated it by hiding elements one at a time and re-measuring `.bento`:

```
baseline           main.page = 562px
hide .streak-chart → main.page = 457px      ← the 30-column Activity chart
hide .habit-cells  → main.page = 462px      ← the 14-cell daily-habits row
```

and by injecting candidate fixes live:

```
.bento > * { min-width: 0 }           → main.page = 375px  (scrollWidth 462)
… + * { min-width: 0 }                → main.page = 375px  (scrollWidth 375)  ← fixed
.page { min-width: 0 } alone          → main.page = 562px  ← DOES NOT FIX IT
```

**This corrects the earlier UX audit, which stated at §6.2 and FIX 3.1 that `.page { min-width: 0 }` is "the single change that fixes the /progress overflow". It does not.** The block is `.bento > .panel` (`styles.css:558`), a **grid item** whose automatic minimum size is its min-content, and the grid track at `styles.css:568` is `1fr`, whose automatic minimum is also min-content. The chain is: `.bento > .panel` min-content 511px (the Activity panel) + `.page` padding 51px = 562px. **The fix is:**

```css
/* styles.css:557-570 */
.bento { grid-template-columns: repeat(6, minmax(0, 1fr)); }
.bento > * { min-width: 0; }                    /* ← the real fix */
@media (max-width: 620px) { .bento { grid-template-columns: minmax(0, 1fr); } }

/* styles.css:614-618 — the 30-column chart, mirroring .heatmap at line 943 */
.streak-chart { overflow-x: auto; min-width: 0; }

/* styles.css:602-611 — the 14-cell habit row */
.habit-cells { flex-wrap: wrap; }               /* or overflow-x: auto */
```

The earlier audit also blamed the 365-cell `.heatmap` for this. `.heatmap` is on the **Today** page; `/progress` has no heatmap. Its `.streak-chart` is the offender there.

### 3.2 Fixed elements covering content

| Finding | Measurement | Fix |
|---|---|---|
| **The Today page's primary CTA is under the bottom navigation** | 390×844: "Start lesson" occupies **y 841–885**; `.bottom-nav` occupies **y 779–844**. 41 of the button's 44 pixels are behind the bar. At 430×932 the next CTA, "Browse library" (y 848–892), is 19px behind the bar. | The nav is `position: fixed; bottom: 0` (`styles.css:735`) and `.app-shell { padding-bottom: 60px }` (`styles.css:1017`) reserves 60px for a **65px** bar — 5px short. The Today CTA needs to clear the nav, not the page bottom. `styles.css:1017` → `padding-bottom: 66px`, and the `.start-now` panel needs `padding-bottom` equal to the nav height, or the nav needs `padding-bottom: env(safe-area-inset-bottom)` accounted for in the page padding. |
| **5px of every page is permanently behind the bottom nav** | nav height 65px (items 51px + `padding: .4rem 0 calc(.4rem + env(safe-area-inset-bottom))`, `styles.css:734-737`); `.app-shell` padding-bottom 60px | `styles.css:1017` → `padding-bottom: 66px` |
| **The lesson page's sticky header is 237px tall on a phone** | 360, 390 and 430px all measure **237px** — a breadcrumb row (65px), a "Contents" row, and an account row. It is `position: sticky; top: 0` (`styles.css:244`), so it eats 28% of an 844px viewport permanently. | Move the account block out of the lesson header (it is already in the bottom nav's "More"), and move the breadcrumb into the page body where it can wrap away after use. |
| **`scroll-margin-top` is half the header height** | `styles.css:1141` sets `scroll-margin-top: 5.5rem` (88px) on `.question, .prose h2, .prose h3, .term-card`. The mobile header is 237px, so an anchor target lands 149px behind it. | Compute the offset from the header in JS (`topbar.getBoundingClientRect().height + 12`) and set it as a CSS custom property on `:root`, or add `@media (max-width: 768px) { .question, .prose h2, .prose h3, .term-card { scroll-margin-top: 16rem } }`. |
| **The quiz progress strip is not sticky on a phone** | `styles.css:1019` `quiz-sticky-header { position: static }` at ≤768px. On a train with one question on screen there is no way back to the palette. | Make it `position: sticky; top: 0` with the topbar's height as `top`, and keep the palette in it. |

### 3.3 Tap targets below 44px

WCAG 2.5.8 (24px) is the AA floor and 44px is the practical floor for a phone. Measured on a 390px phone, the following are below 44px:

| Element | Measured | Where | Fix (in `public/styles.css`) |
|---|---|---|---|
| `.chip` | **30px** tall | `/flashcards` (47 instances), `/catalog` (16), `/vendors` (28), `/pricing` region switcher | `styles.css:353` — add `@media (max-width: 600px) { .chip { min-height: 44px; display: inline-flex; align-items: center; } }` |
| `.catalog-tools .chip` | **36px** | `/catalog` | `styles.css:836` — `min-height: 36px` → 44px at ≤600px |
| `.habit-cell` | **26×26** | `/` Today (35 instances), `/progress` | `styles.css:606` — `width/height: 26px` → 44px at ≤600px (the 14-day row will then need `flex-wrap: wrap`) |
| `.mastery-cell` | **24×24** | `/progress` (36 instances) | `styles.css:1157` — 44px at ≤600px, or wrap the row |
| `.palette-cell` | **32×32** | `/lessons/:id/quiz`, `/practice/:exam` | `styles.css:1025` — `width/height: 32px` → 44px |
| `.flag-btn` | **32×32** | quiz | `styles.css:1026` — 44px |
| `.widget-toggle` | **30px** | `/` Today (4 instances, above the fold) | `styles.css:1004-1010` — 44px at ≤600px |
| `.topbar-contents-btn` | **34px** | every lesson on a phone | `styles.css:1389-1393` — 44px |
| `.bottom-nav-item` | 51px tall, **10.88px** label | every page | `styles.css:741` — `font-size: .68rem` → `.78rem` (12.5px). "More pages" at 10.88px is not comfortably readable. |
| `.region-switch summary` | **22px** | `/pricing` | `styles.css:1633` — 44px |
| `.catalog-view button` | **26px** | `/catalog` (List/Cards) | `styles.css:856` — 44px |
| `.chip.is-active` etc. on `/flashcards` | 30px | 46 chips | see `.chip` above |

### 3.4 Unreadable or unreachable

| Finding | Measurement | Fix |
|---|---|---|
| **The in-lesson outline and the notes field are at the very bottom of the phone lesson** | `/lessons/:id` at 390px is **10,177px**. `.lesson-side` begins at **y 8,867**; the "My notes" `<textarea>` is at **y 9,652**. `styles.css:660-664` collapses `.lesson-layout` to one column at ≤860px, so the sidebar — outline, focus timer, progress, notes — stacks *after* all the reading. | At ≤860px, render the outline in the top-bar "Contents" disclosure (it already has a `position: relative` container at `styles.css:1388`), and hoist "My notes" and "Mark complete" to just under the lesson title. |
| **The `.option-why` text — the per-option reasoning that is the product's best feature — is 13.76px on a phone** | `styles.css:489` `.option-why { font-size: .86rem }` → 13.76px at a 16px root. The option text above it is 16px. | Raise to `.9rem` (14.4px) at minimum, `.95rem` (15.2px) on a phone. It is the reason the review page exists. |
| **The review page is 10,619px on a phone for 7 questions** | Every question expands to "Why A is correct" and "Why the other options are wrong", each with a per-option note; there is no question number in either heading. | Render one `<details>` per question, collapsed except the first wrong one. |
| **The body text measure on a phone is ~41 characters** | `.prose` is 328px wide at 16px. `styles.css:1202` caps it at 72ch, which does not bind on a phone. 41 characters is at the low end of the comfortable band (45–75). | Bump the phone body size to 17px (`.prose p { font-size: 1.0625rem }` at ≤600px), which brings the measure to ~43–44 characters and makes the text easier on a moving train. |
| **The `/settings` save bar covers content on a phone** | `styles.css:1277-1279` makes the bar `flex-direction: column` at ≤640px, so it is **117px** tall, but `body.has-save-bar { padding-bottom: 4.5rem }` (`styles.css:1276`) reserves only 72px. | `padding-bottom: 8rem` at ≤640px, or keep the bar to one row by shortening the message. |
| **The catalog search box has no visible label** | It has `aria-label="Search courses"` and a placeholder, but no `<label>`. | Add a visible label; a placeholder is not a label. |

### 3.5 The page walls (the single biggest mobile problem)

| Page | Height at 390px | Height at 1000px desktop | Primary action at |
|---|---|---|---|
| `/practice` | **24,134px** | 20,886px | y ≈ 23,900 |
| `/catalog` | **24,240px** | 10,120px | n/a (a list) |
| `/onboarding` | **12,753px** | 10,374px | **y = 12,404** |
| `/lessons/:id` | 10,177px | 6,796px | y = 6,092 ("Start the 7-question check") |
| `/lessons/:id/quiz` (review) | 10,619px | — | y = 10,311 |
| `/vendors` | 9,716px | 5,340px | n/a |
| `/settings` | 7,510px | 6,073px | y = 5,691 ("Save settings") |
| `/flashcards` | 6,545px | 3,348px | y = 1,343 (first grade row) |
| `/exam` | 5,760px | 5,020px | n/a |
| `/courses/<slug>` | 9,381px | 8,566px | y = 508 (good) |
| `/pricing` | 4,224px | 2,314px | y = 1,184 |
| `/` Today | 5,306px | 3,117px | y = 841 (under the nav) |
| `/progress` | 3,809px | 4,384px | y = 619 |
| `/readiness` | 962px | 821px | y = 535 |
| `/more` | 1,530px | 1,337px | y = 672 (the feedback form) |

**A phone shows roughly 800 usable pixels. Everything above 4,000px is a page that cannot be scanned.** Four pages are over 9,000px; two are over 24,000px.

### 3.6 One genuinely good thing, said once

The **bottom navigation is well built**: 65px tall, five 51px-tall items with icons and labels, an active state, `role="navigation"` with `aria-label`, and `aria-current` on the active item. The **one-question-at-a-time quiz** is the right pattern on a phone (1,594px against the lesson's 10,177px), the **72ch reading measure** is right on desktop, and the **per-option distractor analysis** ("Why A is correct" / "Why the other options are wrong") is genuinely best-in-class. Do not regress any of these. The problem is everything around them.

---

## 4. States

| State | Where | Verdict |
|---|---|---|
| **Signed out** | landing, catalog, vendors, pricing, course page | The landing page asks for the wrong thing (primary = "Sign in"). The course page's lesson links are dead. The 404 for a bad course slug has **no links at all**. |
| **Signed out + bad URL** | `/courses/ct-pentest-plus` | "Course not found / That course does not exist." — **zero links**, not even "Go home", and the first heading is an `<h3>`. A dead end. (The real slug is `/courses/comptia-pentest-plus`.) |
| **Signed out + dead route** | `/quiz`, `/insights` | "Page not found / Nothing lives at /quiz." with a "Go home" button. |
| **Signed in, not enrolled** | `/courses/<slug>` | "Sign in to enrol" / "Create a free account" — good. But the curriculum below is dead links, so the page has no productive next step at all. |
| **Signed in, not enrolled, opens a lesson** | `/lessons/:id` | `src/routes/learn.js:70-76` returns a well-written 403 empty state with a "Go to course" button. **This exists and reads well. The course page just never routes anyone here.** |
| **Signed in, enrolled, empty progress** | `/`, `/progress` | "0/1911 Lessons complete", "Cards due 10788", "Required / day 0.1h". Reads as a product that does not know who you are. |
| **Signed in, enrolled, fresh** | `/flashcards` | Shows clinical-research cards to a security candidate. |
| **Loading** | — | There are no loading states. Every page is server-rendered and complete on arrival, which for a self-hosted LMS on a phone is a **feature** (no spinner, no layout shift). The one thing that loads late is the YouTube iframe, which is correctly lazy. **Do not add spinners.** |
| **Error** | quiz / practice submit | The 403 CSRF response is plain text ("Invalid or missing CSRF token. Reload the page and try again.") with no styling and no way back — `server.js:151-155`. Rare, but it is a bare-text page inside the app shell. |
| **Exam retired** | `/catalog` | `.exam-status.is-retired` ("RETIRES 2027-06-11") renders on the exam-code chip. The earlier audit found it overlapped the chip and the title; the badge is still inline with the code chip (`styles.css:1048-1055`). |
| **Not an admin** | `/admin/people` | A bare HTML page with no viewport meta, no stylesheet, no app chrome. On a phone it renders at ~980px and needs pinch-zoom. |
| **Walkthrough with no real video** | 62 of 1,313 lessons | `video_url` is a YouTube **search-results** URL (`https://www.youtube.com/results?search_query=…`), so `youtubeEmbed()` returns null (`src/util.js:395-396`), the thumbnail requests `https://i.ytimg.com/vi//hqdefault.jpg` (an empty id) and **404s**, and "Watch on YouTube" opens a search page. The first four lessons of the flagship CISSP course are all in this state. The card still renders a 16:9 placeholder and a play button labelled "Play the walkthrough: …". |

---

## 5. Accessibility

**Working, do not regress.** `.skip-link` → `#main-content` (first in the DOM and it appears on focus). `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }` is visible on every non-input control. `role="progressbar"` with `aria-valuenow/min/max` on every progress bar. `aria-pressed` on the flashcard and flag toggles. `aria-label="Option A"` matches the visible key (2.5.3 Label in Name). `role="navigation"` + `aria-label` on the bottom nav, the sidebar, the palette and the breadcrumb. `aria-current="page"` on the active rail item. The review options carry a text "Correct"/"Incorrect" badge as well as a colour border (1.4.1 satisfied). `prefers-reduced-motion` is handled in two blocks (`styles.css:682-688`, `1107-1109`). Every form control I checked has a real associated `<label>`.

**Failures.**

| SC | Level | Where | Evidence and fix |
|---|---|---|---|
| **1.4.10 Reflow** | AA | `/progress` (all phone widths), `/settings` (all phone widths), `/` landing (≤390px), `/lessons/:id` (≤424px) | 187px / 61px / 17px / 34px of horizontal overflow. Fixes in §3.1. |
| **2.4.7 Focus Visible** | AA | `/settings` — the design, theme and accent pickers | **20 focusable elements with `opacity: 0`** and no visible indicator. Measured: after `.focus()`, the card's `box-shadow: none` and `outline: 3px none`; the input's own ring is painted on an invisible element. Cause: `styles.css:309` `input:focus { outline: none; border-color: …; box-shadow: … }` (specificity 0,1,1) beats `styles.css:678` `:focus-visible { outline: 2px solid }` (0,1,0). **Fix: `.design-card:focus-within, .skin-option:focus-within { outline: 2px solid var(--accent); outline-offset: 2px; }`** — the earlier UX audit's suggestion, still not applied. |
| **2.5.8 Target Size (Minimum)** | AA | `.habit-cell` 26px, `.mastery-cell` 24px | Both are above the 24px AA floor but below 44px. See §3.3. |
| **2.4.11 Focus Not Obscured** | AA | `/` Today, every page with a fixed bottom nav | The primary CTA is behind the nav (§3.2). |
| **1.3.1 / 4.1.2** | A | `/settings` design picker | 20 radio inputs with no visible control and no accessible name of their own beyond the wrapping `<label>`; the visible card does not carry `aria-checked`. The card's "selected" state is conveyed by a border and a shadow only — but the radio inside *is* checked, so the state is exposed; the *focus* state is not. |
| **4.1.3 / 1.3.1** | AA | 404 pages | "Course not found" and "Page not found" use `<h3>` with no `<h1>`/`<h2>` on the page, and the course 404 has no `<h1>` at all. |
| **2.4.3 / 2.4.6** | AA | Lesson rail on `body.is-rail` | Hover-only labels; a touch user gets nine unlabelled glyphs. Still live (`styles.css:1313-1348`). |
| **1.4.3 Contrast** | AA | `.muted` in four of the six skins | The earlier audit measured Pro 3.82, Campus 3.65, Balance 4.08, Zen 3.21. The CSS at `styles.css:1484-1494` has since been darkened for `campus`, `zen`, `pro` and `balance` — but the `:root` override at `styles.css:1483` (`--text-muted: #5c636e`) now also overrides the Studio value, and the dark themes each carry their own. **This needs re-measuring per skin**; I did not have the six design stylesheets applied in the phone harness. |
| **1.2.2 Captions** | A | Lesson walkthrough | The YouTube embed is created without `cc_load_policy=1`. Still live. |
| — | — | `/flashcards` | 30 `.fc-status` links at 18px tall, each a 40-character truncated category fragment ("1.1 Standard of care, equipoise and the therapeutic mis…") that reads like a broken answer. |

**Focus order.** On `/`, the DOM order is skip link → brand → the nine rail items → the rail's account link and Sign out → the top bar's account link and Sign out → the page content. The top bar's account block is visually at the top right but comes **after** the whole sidebar in the tab order. The bottom nav is last in the DOM, so on a phone a keyboard user tabs through the entire page before reaching the navigation. Move the top-bar account block ahead of the sidebar in the DOM, or accept the duplication and drop one copy.

**No keyboard traps.** Every `<details>` is a native disclosure; there is no focus trap, no modal, no infinite focus loop. The `role="button"` video thumb at `src/routes/learn.js:134` does carry `tabindex="0"` and an `aria-label`, and Enter/Space are handled. Good.

**Motion.** Two `prefers-reduced-motion: reduce` blocks kill animation and transition durations globally. The only animation in the product is a 0.3s progress-bar width transition. Fine.

---

## 6. Prioritised changes

Ordered by "how much does this cost a candidate studying on a phone at 10pm", then by effort.

| # | Change | File and place | Effort | Effect on a candidate | How we would know it worked |
|---|---|---|---|---|---|
| **1** | Clear the bottom nav: `padding-bottom: 66px`, and give the Today "Start now" panel enough bottom padding that its primary button is never behind the nav | `public/styles.css:1017` (`.app-shell`), and the `.start-now` block in `src/routes/dashboard.js` | **S** | The one button a candidate taps every day is visible instead of hidden under the navigation bar | At 390×844 and 430×932, the `Start lesson` button's `getBoundingClientRect().bottom` ≤ the nav's `top` at scroll 0, on every page |
| **2** | Rebuild the onboarding exam picker: pin a "Recommended" row, collapse the rest into a disclosure, make Continue sticky at the bottom of the viewport | `src/routes/auth.js:478-512`; `public/styles.css` `.onboarding-search` / `.onboarding-exam-item` | **M** | A candidate signs up on a phone and reaches step 2 in one tap instead of 15 screens | `/onboarding` page height at 390px drops below 2,000px; the Continue button is inside the viewport at scroll 0 |
| **3** | Same treatment for `/practice`, `/catalog` and `/vendors`: search-first, pin the enrolled exam, cap the list at 40 with a "Show all" disclosure; open `/vendors` with every group collapsed | `src/routes/practice.js`; `src/routes/catalog.js` (owns both `/catalog` and `/vendors:289`) | **M** | A candidate finds CISSP in two taps instead of scrolling 24,000px | Page heights at 390px: `/practice` < 4,000px, `/catalog` < 6,000px, `/vendors` < 1,500px |
| **4** | Point the course curriculum's lesson links at `/lessons/:id` and mark them locked for signed-out visitors | `src/routes/catalog.js:219`; the lock glyph in the same template | **S** | The candidate who searched "SC-300 practice questions" can actually open a lesson instead of tapping a link that reloads the page | On a signed-out course page, every `.lesson-link` href starts with `/lessons/`; the 403 empty state at `src/routes/learn.js:70-76` renders |
| **5** | Scope the three wrong numbers: lessons-complete → the learner's enrolled courses; cards-due → the learner's exams; required-per-day → the learner's stated `daily_minutes` | `src/queries.js:285-293` (`lessonStats`), `src/queries.js` (`flashcardDueCount`), `src/queries.js:514-551` (`pacing`) | **M** | The candidate sees "0/36 lessons" and "12 new cards in Recall" and a daily target of 45 minutes that matches the plan they were just shown | `/` and `/progress` show a denominator equal to the enrolled course's lesson count; the "Required / day" figure equals the onboarding plan's `daily_minutes` |
| **6** | Default Recall to the learner's enrolled exam; replace the 28-chip filter block with a search box plus a "Your exams" chip row | `src/routes/flashcards.js:69-102`; `public/styles.css` `.recall-filter` | **M** | The drill reinforces the exam they are actually taking, and the first card appears within one screen | `/flashcards` at 390px is < 2,000px; the first card's category names the learner's exam |
| **7** | Fix the four broken SVG icons on `/more` | `src/routes/more.js:13-23` (`ICONS.library`, `ICONS.recall`, `ICONS.exam`, `ICONS.settings`) | **S** | The phone's only navigation shows real icons instead of two empty boxes and two fragments | `getBBox()` on all eight `.more-icon svg path` returns a non-zero box; the browser console shows zero `<path> attribute d` errors |
| **8** | Close the `/progress` horizontal overflow: `min-width: 0` on the bento's children, `overflow-x: auto` on the streak chart, wrapping on the habit cells | `public/styles.css:557-570` (`.bento`), `:614-618` (`.streak-chart`), `:602-611` (`.habit-cells`) | **S** | The Insights page stops scrolling sideways and every stat card is fully readable | At 360/390/430px, `document.documentElement.scrollWidth === document.documentElement.clientWidth` on `/progress` |
| **9** | Close the `/settings` horizontal overflow | `public/styles.css:1072` — `.design-card input { width: auto; }` | **S** | The Settings page stops scrolling sideways on a phone | Same measurement on `/settings` at 360/390/430px |
| **10** | Close the landing page overflow and fix the CTA order: "Create account" primary, "Sign in" ghost; cap the vendor pills at 8 | `public/styles.css:1602` (`minmax(min(300px, 100%), 1fr)`); the hero block in `src/routes/dashboard.js:210-230` | **S** | A stranger's first tap creates an account rather than being sent to a login they cannot complete | `scrollWidth === clientWidth` at 360/390px; the hero's first button's text is "Create account" and it carries `.btn-primary` |
| **11** | Make the lesson phone header short and its navigation usable: move the account block out, move the in-lesson outline into the top-bar disclosure, hoist "My notes" and "Mark complete" under the title, and set `scroll-margin-top` from the real header height | `src/routes/learn.js` (lesson template, sidebar block); `public/styles.css:244` (`.topbar`), `:660-664` (`.lesson-layout` media query), `:1141` (`scroll-margin-top`) | **L** | A candidate reading on a train has 800px of screen instead of 500, can jump to "Key terms", and can reach their notes | At 390px: topbar height ≤ 96px; the notes `<textarea>` is within the first 1,500px of the page |
| **12** | Bring every touch target to 44px on a phone: chips, habit cells, mastery cells, palette cells, flag button, widget toggles, the contents button, the region switcher, the List/Cards toggle; raise the bottom-nav label to 12.5px | `public/styles.css:353, 606, 836, 857, 1004, 1025, 1026, 1157, 1389, 1633, 741` | **M** | Fewer mis-taps on a moving train, and a bottom nav whose labels can be read | A script that walks every `a,button,input,select,summary` at 390px and reports any with `height < 44` returns an empty list (excluding inline text links) |
| **13** | Move the referral-code panel below the three price cards; give the region switcher a visible label and a 44px target | `src/routes/pricing.js:208-236`; `public/styles.css:1633` | **S** | A candidate deciding whether to pay sees the price before the discount code | On `/pricing` at 390px the first `.price-figure` is above y = 900 |
| **14** | Replace the dead ends: give the course 404 a visible `<h1>`, a search box and a link to `/catalog`; render the admin 403 through `layout()` with a viewport meta; redirect `/insights` → `/progress` and `/quiz` → the current lesson quiz | `src/routes/catalog.js` (course 404); `src/auth.js:313-318` (`requireAdmin`); `src/routes/auth.js` (router registration) | **M** | A mistyped or stale URL never leaves the candidate stranded on a page with no way out | `/admin/people` as a non-admin returns the app shell (`.app-shell` present, `meta[name=viewport]` present); `/insights` returns 301; the course 404 contains at least one link to `/catalog` |
| **15** | Fix the false walkthroughs: for the 62 lessons whose `video_url` is a YouTube search URL, either resolve a real video id or hide the Walkthrough card and promote the text | `src/routes/learn.js:122-145`; a one-off data fix in the lesson seed | **M** | The candidate is not sent to a YouTube search box, and the first thing on the lesson is not a 404 thumbnail | No request to `i.ytimg.com/vi//hqdefault.jpg`; every lesson with a Walkthrough card has a real `youtubeEmbed()` id |

**Deliberately not in the top fifteen**, because the earlier UX audit already owns them and they should be scheduled together with that work: the `cards.map is not a function` crash in the quiz review (`public/app.js:634`), the `[hidden] { display: none !important }` rule, the `attempt.score` → `attempt.best` fix in `src/routes/learn.js:193`, the sticky-sidebar 57px overlap (`public/styles.css:411`), the 5.2×/40h workload discrepancy between the course card and the actual lesson time, the duplicate breadcrumbs on the lesson page, and the "Show all 362 domains" endpoint still returning the unscoped list.

---

## 7. Method notes and limits

- **Screenshots are absent** because the harness's browser window was not visible to the screenshot tool. Every number here comes from `getBoundingClientRect()`, `getComputedStyle()`, `getBBox()`, `scrollWidth`/`clientWidth`, the accessibility tree, `browser.console` and `browser.network.list`.
- **Mobile widths were real.** The reverse proxy on `:3001` strips only `X-Frame-Options` and rewrites `frame-ancestors`; everything else — CSP, cookies, all assets, all JS — is the production app. Media queries and `vh` units inside the 390px iframe behave exactly as on a phone. The proxy lives in `%TEMP%\opencode\`, not in the product.
- **Not verified:** real iOS/Android rendering (Chromium only), screen-reader output (no axe, no NVDA/VoiceOver), the six design skins at phone widths, print output, and the Safari-specific behaviours (`100vh` vs `dvh`, `env(safe-area-inset-*)` is assumed present but never exercised on a real notched device).
- **The browser viewport changed mid-audit** (1000×700 → 800×574) when the screenshot tool was invoked. All desktop numbers are layout-independent (page heights, element positions relative to the document), so they remain valid; any desktop *width*-dependent claim was re-measured inside the 360/390/430px frames.
- **No file in `C:\CertForge` was modified except this one.** `docs/audits/` was created.
- **Where I disagree with `docs/audit/UX_AND_MOBILE.md`, I have said so and given the measurement.** The two substantive corrections are: (a) `.page { min-width: 0 }` does **not** fix the `/progress` overflow — I injected it and the page stayed at 562px; the fix is `min-width: 0` on `.bento > *`; and (b) the 511px min-content on `/progress` comes from the 30-column `.streak-chart`, not from the 365-cell `.heatmap`, which is not on that page.
