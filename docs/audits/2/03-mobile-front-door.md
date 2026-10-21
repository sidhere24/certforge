<!-- stepfun/step-3.7-flash · 2026-10-21T16:07:13.878Z · $0.031940 -->

```markdown
# Mobile Front Door Specification

**Audit:** docs/audits/2/03-mobile-front-door.md  
**Scope:** catalogue (`/catalog`), practice picker (`/practice`), onboarding step 1 (`/onboarding`), lesson reading experience, tap targets, work order.  
**Constraint:** no code changes — this is the specification only.

---

## 1. The Rule for Every Long List

**Rule:** If a list renders more items than fit in one screen on a 390 px phone, the page must use the long-list pattern: a sticky search header, a pinned first item, a capped visible set with a disclosure for the remainder, and a sticky action button when the list has a single primary action.

### CSS

```css
/* Long-list pattern — shared by catalogue, practice picker, onboarding step 1 */
.list-shell {
  display: flex;
  flex-direction: column;
}

.list-sticky-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg-elev);
  border-bottom: 1px solid var(--border);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: .75rem;
}

.list-sticky-header input[type="search"] {
  width: 100%;
  padding: .55rem .7rem;
  background: var(--input-bg);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 1rem;
  color: var(--text);
}

.list-pinned {
  padding: 0 1rem 1rem;
}

.list-cap {
  padding: 0 1rem 1rem;
}

.list-more {
  padding: 0 1rem 1rem;
  border-top: 1px solid var(--border);
  margin-top: 0;
}

.list-more summary {
  color: var(--text-dim);
  font-size: .86rem;
  padding: .5rem 0;
  cursor: pointer;
  list-style: none;
  display: flex;
  align-items: center;
  gap: .5rem;
}

.list-more summary::-webkit-details-marker {
  display: none;
}

.list-more summary::before {
  content: '▸';
  font-size: .8rem;
  transition: transform .15s;
}

.list-more[open] summary::before {
  transform: rotate(90deg);
}

.list-more .list-remainder {
  margin-top: 1rem;
}

.list-sticky-action {
  position: sticky;
  bottom: calc(65px + env(safe-area-inset-bottom));
  z-index: 30;
  background: var(--bg-elev);
  padding: .75rem 1rem;
  border-top: 1px solid var(--border);
  box-shadow: 0 -4px 12px rgba(0,0,0,.06);
}
```

### Markup pattern

```html
<div class="list-shell">
  <div class="list-sticky-header">
    <input type="search" class="list-search" placeholder="Search…" aria-label="Search">
    <!-- Optional filter chips go here -->
  </div>

  <div class="list-pinned">
    <!-- One highlighted item: continue card, recommended exam, or empty -->
  </div>

  <div class="list-cap" id="listCap">
    <!-- First N items (server-rendered) -->
  </div>

  <details class="list-more" id="listMore">
    <summary>Show all <span class="list-count">122</span></summary>
    <div class="list-remainder" id="listRemainder">
      <!-- Remaining items (server-rendered) -->
    </div>
  </details>

  <div class="list-sticky-action">
    <button class="btn btn-primary btn-block" type="button">Continue</button>
  </div>
</div>
```

**Behaviour:**
- The search field filters items in both `#listCap` and `#listRemainder` by matching `data-search` against the lowered input.
- When filtered results ≤ N, hide the `<details>`.
- The sticky action button is only shown when the list has a single primary action (onboarding: Continue; practice: Start practice). The catalogue has no single action, so omit `.list-sticky-action` there.

---

## 2. The Catalogue on a Phone

### What the first screen shows
1. Sticky search bar with placeholder "Search by exam code, name, or topic…"
2. Vendor filter chips (All, Microsoft, AWS, Cisco, Google Cloud, etc.) in a horizontal scrolling row
3. If the learner is enrolled in any course: a "Continue studying" card linking to the current lesson
4. First 20 courses in list view (the existing `.crow` rows)
5. A "Show all 122 courses" disclosure

### What the search does
Filters both the cap and the remainder by matching the lowered input against each row's `data-search` attribute (already present on `.crow`). Updates the count in the disclosure summary. Hides non-matching rows with `[hidden]`. When results ≤ 20, hide the disclosure entirely.

### How the list is chunked
- `.list-cap` contains the first 20 `.crow` items inside a `.catalog-list` wrapper.
- `.list-more` contains the remaining rows inside a second `.catalog-list` wrapper.
- Both wrappers keep the existing border, radius, and background.

### Filter controls
Vendor chips live in `.list-sticky-header`. Active chip gets `.is-active`. Clicking a chip filters both the cap and remainder by `data-vendor`. The chip row wraps and scrolls horizontally if needed.

### What a learner sees when they tap one card
The `.crow` link navigates to `/courses/:slug`. The row has `min-height: 64px` and the full width is tappable.

### CSS additions

```css
/* Catalogue shell — extends the long-list pattern */
.catalog-shell .list-sticky-header {
  gap: .5rem;
}

.catalog-chips {
  display: flex;
  flex-wrap: nowrap;
  gap: .4rem;
  overflow-x: auto;
  padding-bottom: .25rem;
  -webkit-overflow-scrolling: touch;
}

.catalog-chips .chip {
  flex: 0 0 auto;
  white-space: nowrap;
}

.catalog-shell .list-pinned {
  padding: 0;
}

.catalog-shell .continue-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-elev);
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  margin: 1rem;
  text-decoration: none;
  color: var(--text);
}

.catalog-shell .continue-card .milestone {
  font-family: var(--mono);
  font-size: .88rem;
  font-weight: 700;
  color: var(--accent);
}

.catalog-shell .continue-card .c-title {
  font-weight: 600;
  font-size: .95rem;
}

.catalog-shell .list-cap {
  padding: 0 1rem 1rem;
}

.catalog-shell .list-more {
  padding: 0 1rem 1rem;
  border-top: 1px solid var(--border);
  margin-top: 0;
}

.catalog-shell .list-more .catalog-list {
  margin-top: 1rem;
}

/* Hide the old toolbar and search — they are now in the sticky header */
.catalog-shell .catalog-tools,
.catalog-shell .catalog-search {
  display: none;
}
```

### DOM

```html
<div class="catalog-shell list-shell">
  <div class="list-sticky-header">
    <input type="search" id="catalogSearch" placeholder="Search by exam code, name, or topic…" aria-label="Search courses" autocomplete="off">
    <div class="catalog-chips" role="group" aria-label="Filter by vendor">
      <button class="chip is-active" type="button" data-vendor="all">All <span class="chip-n">122</span></button>
      <button class="chip" type="button" data-vendor="microsoft">Microsoft <span class="chip-n">45</span></button>
      <button class="chip" type="button" data-vendor="aws">AWS <span class="chip-n">28</span></button>
      <button class="chip" type="button" data-vendor="cisco">Cisco <span class="chip-n">19</span></button>
      <button class="chip" type="button" data-vendor="google">Google Cloud <span class="chip-n">12</span></button>
      <button class="chip" type="button" data-vendor="other">Other <span class="chip-n">18</span></button>
    </div>
  </div>

  <div class="list-pinned" id="catalogPinned">
    <!-- Server renders this only if user has enrolments -->
    <a class="continue-card" href="/lessons/760">
      <span class="milestone">Continue</span>
      <span class="c-title">1.1 Configure and manage a Microsoft Entra tenant</span>
    </a>
  </div>

  <div class="list-cap" id="catalogCap">
    <div class="catalog-list" id="catalogCapList">
      <!-- 20 × .crow rows, server-rendered -->
      <a class="crow" data-vendor="microsoft" data-search="ms-102 ms102 microsoft 365 administrator" href="/courses/ms-102">
        <span class="ccode">MS-102</span>
        <span class="ctext">
          <span class="ctitle">Microsoft 365 Administrator</span>
          <span class="csub"><i class="fam f-m365" aria-hidden="true"></i>Microsoft · 12 lessons · 240 questions · 8h</span>
        </span>
        <span class="cprog"><span class="cbar"><i style="width:0%"></i></span><span class="cpl">Not started</span></span>
      </a>
      <!-- … 19 more … -->
    </div>
  </div>

  <details class="list-more" id="catalogMore">
    <summary>Show all <span class="list-count">122</span> courses</summary>
    <div class="catalog-list" id="catalogRemainder">
      <!-- 102 × .crow rows, server-rendered -->
    </div>
  </details>
</div>
```

**Server logic (`src/routes/catalog.js`):**
- Slice `courses` into `first20` and `rest102`.
- Render `first20` inside `#catalogCapList`.
- Render `rest102` inside `#catalogRemainder`.
- If `user` has enrolments, render the `.continue-card` inside `#catalogPinned`; otherwise leave the div empty.
- Keep the existing `data-vendor` and `data-search` attributes on every `.crow`.

---

## 3. The Practice Picker

### What the first screen shows
1. Sticky search bar with placeholder "Search exams…"
2. If the learner has a recent session or a mock in progress: a "Continue practice" card
3. First 20 exam cards in `.grid-cards`
4. A "Show all 116 exams" disclosure

### What the search does
Filters cards by matching `data-search` (exam code + name) against the lowered input. Hides non-matching `.course-card` elements in both the cap and the remainder.

### How the list is chunked
- `.list-cap` wraps a `.grid-cards` with the first 20 cards.
- `.list-more` wraps a `.grid-cards` with the remaining cards.

### Filter controls
No vendor chips on the practice page — the search is the only filter. The size chips (10/20/40) and mode chips (Untimed/Timed) stay on the individual exam page (`/practice/:exam`), not on the picker.

### What a learner sees when they tap one card
The `.course-card` link navigates to `/practice/:exam`. The card shows the exam code, name, pool size, unseen count, and best score.

### CSS additions

```css
.practice-shell .list-sticky-header {
  /* same as .list-shell */
}

.practice-shell .continue-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--bg-elev);
  border: 1px solid var(--accent);
  border-radius: var(--radius);
  margin: 1rem;
  text-decoration: none;
  color: var(--text);
}

.practice-shell .continue-card .milestone {
  font-family: var(--mono);
  font-size: .88rem;
  font-weight: 700;
  color: var(--accent);
}

.practice-shell .list-cap,
.practice-shell .list-more {
  padding: 0 1rem 1rem;
}

.practice-shell .list-more {
  border-top: 1px solid var(--border);
  margin-top: 0;
}

.practice-shell .list-more .grid-cards {
  margin-top: 1rem;
}
```

### DOM

```html
<div class="practice-shell list-shell">
  <div class="list-sticky-header">
    <input type="search" id="practiceSearch" placeholder="Search exams…" aria-label="Search practice exams" autocomplete="off">
  </div>

  <div class="list-pinned" id="practicePinned">
    <!-- Server renders if recent attempts exist -->
    <a class="continue-card" href="/practice/ISC2-CISSP">
      <span class="milestone">Continue</span>
      <span class="c-title">ISC2 CISSP · 40 questions · best 78%</span>
    </a>
  </div>

  <div class="list-cap" id="practiceCap">
    <div class="grid-cards" id="practiceCapList">
      <!-- 20 × .course-card -->
      <div class="course-card">
        <div class="course-card-top">
          <span class="badge badge-exam">CISSP</span>
          <span class="muted small">215 questions</span>
        </div>
        <h2>ISC2 Certified Information Systems Security Professional</h2>
        <p class="muted">180 not seen yet · 35 already seen · best 78%</p>
        <div class="card-actions">
          <a class="btn btn-primary btn-sm" href="/practice/ISC2-CISSP">Start practice</a>
        </div>
      </div>
      <!-- … 19 more … -->
    </div>
  </div>

  <details class="list-more" id="practiceMore">
    <summary>Show all <span class="list-count">116</span> exams</summary>
    <div class="grid-cards" id="practiceRemainder">
      <!-- 96 × .course-card -->
    </div>
  </details>
</div>
```

**Server logic (`src/routes/practice.js`):**
- Slice `withPool` into `first20` and `rest`.
- Add `data-search` attribute to each `.course-card` containing lowered `e.id + ' ' + (e.name || '')`.
- Render `first20` inside `#practiceCapList`, `rest` inside `#practiceRemainder`.
- If `record.attempts > 0`, render the `.continue-card` linking to the most recent exam.

---

## 4. Onboarding

### How the learner finds their exam
1. Sticky search bar at the top filters the 126 tracks by code, name, or vendor.
2. A "Recommended for you" section shows the exam carried by `?next=` (e.g., `/onboarding?next=/courses/isc2-cissp` shows CISSP first), or the first 8 by popularity if no param.
3. The first 8 tracks are rendered as tappable rows below the recommendation.
4. The remaining 118 tracks are hidden inside a `<details>` disclosure.

### What the Continue button does
- Validates that one exam is selected (the `.onboarding-exam-item` that is `.is-selected`).
- If valid, stores the `exam_id` in the user's prefs and proceeds to step 2 (study plan).
- If invalid, scrolls to the list and focuses the search field.

### What happens to the choice afterwards
The selected `exam_id` is saved to `user_prefs.target_exam` (or equivalent). The next step pre-fills the study plan with the exam's recommended `target_days` and `exam_date` if known. The Today page uses this to show the correct "Continue" card.

### CSS additions

```css
.onboarding-shell .list-sticky-header {
  /* same as .list-shell */
}

.onboarding-recommended {
  display: grid;
  gap: .5rem;
}

.onboarding-exam-item {
  display: flex;
  align-items: center;
  gap: .75rem;
  padding: .75rem 1rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--bg-elev-2);
  cursor: pointer;
  transition: border-color .15s, background .15s;
}

.onboarding-exam-item:hover {
  border-color: var(--border-strong);
}

.onboarding-exam-item.is-selected {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 8%, transparent);
}

.onboarding-exam-item input[type="radio"] {
  width: auto;
  margin: 0;
}

.onboarding-exam-item .exam-code {
  font-family: var(--mono);
  font-size: .82rem;
  color: var(--text-dim);
  min-width: 3.5rem;
}

.onboarding-exam-item .exam-name {
  flex: 1;
  font-size: .92rem;
  font-weight: 500;
}

.onboarding-sticky-action {
  position: sticky;
  bottom: calc(65px + env(safe-area-inset-bottom));
  z-index: 30;
  background: var(--bg-elev);
  padding: .75rem 1rem;
  border-top: 1px solid var(--border);
  box-shadow: 0 -4px 12px rgba(0,0,0,.06);
}
```

### DOM

```html
<div class="onboarding-shell list-shell">
  <div class="list-sticky-header">
    <input type="search" id="onboardingSearch" placeholder="Find your exam…" aria-label="Search certification tracks" autocomplete="off">
  </div>

  <div class="list-pinned">
    <h3 style="margin: 0 0 .5rem; font-size: 1rem; color: var(--text-dim);">Recommended for you</h3>
    <div class="onboarding-recommended">
      <label class="onboarding-exam-item is-selected">
        <input type="radio" name="exam" value="ISC2-CISSP" checked>
        <span class="exam-code">CISSP</span>
        <span class="exam-name">ISC2 Certified Information Systems Security Professional</span>
      </label>
      <!-- up to 7 more -->
    </div>
  </div>

  <div class="list-cap" id="onboardingCap">
    <!-- 8 × .onboarding-exam-item -->
    <label class="onboarding-exam-item">
      <input type="radio" name="exam" value="AWS-SAA">
      <span class="exam-code">SAA</span>
      <span class="exam-name">AWS Certified Solutions Architect – Associate</span>
    </label>
    <!-- … 7 more … -->
  </div>

  <details class="list-more" id="onboardingMore">
    <summary>All 126 certification tracks</summary>
    <div class="list-remainder" id="onboardingRemainder">
      <!-- 118 × .onboarding-exam-item -->
    </div>
  </details>

  <div class="onboarding-sticky-action">
    <button class="btn btn-primary btn-block" type="button" id="onboardingContinue">Continue</button>
  </div>
</div>
```

**Server logic (`src/routes/auth.js`):**
- Read `?next=` param. If present, extract the exam slug and look up the course; render that exam in the recommended section.
- Slice the 126 tracks into `first8` and `rest118`.
- Render `first8` in `#onboardingCap`, `rest118` in `#onboardingRemainder`.
- Each `.onboarding-exam-item` carries `value="EXAM-ID"` and the exam name.
- The Continue button is a `<button>` (not a submit) so the step can validate client-side before advancing.

---

## 5. The Reading Experience on a Phone

Measured at 390 px width. The lesson body is the only place where users spend extended time.

### Type scale, measure, spacing

| Token | Current | Spec at 390 px |
|---|---|---|
| Base size | 16 px | 16 px |
| Line-height | 1.6 | 1.6 |
| Measure | 340 px (full width minus padding) ≈ 50 cpl | **max-width: 38rem** on `.lesson-main .prose` → ≈ 340 px capped, ≈ 45 cpl |
| Paragraph margin | 0 0 1em | 0 0 1.1em |
| H2 margin-top | 1.2rem | 1.4rem |
| H3 margin | 0 0 .4em | 0 0 .5em |

**What is wrong:** On mobile the `.lesson-layout` collapses to one column (`grid-template-columns: 1fr`), so the prose runs the full 390 px minus 3.2 rem padding (≈ 339 px). At 16 px Segoe UI that is roughly 50–55 characters per line, which is above the comfortable 45 cpl ceiling. The sidebar's 340 px constraint disappears and the measure widens.

**Fix:**
```css
@media (max-width: 860px) {
  .lesson-main .prose {
    max-width: 38rem;
  }
}
```

### Option boxes (`.option`)

Current: `padding: .5rem .6rem`, `border: 1px solid var(--border)`, `border-radius: var(--radius-sm)`, `cursor: pointer`, `margin: 0`, `color: var(--text)`. Height is content-dependent; measured at 36–42 px depending on text length.

**What is wrong:** Short options ("A. True") render at 36 px high, below the 44 px touch target.

**Fix:**
```css
@media (max-width: 600px) {
  .option {
    min-height: 44px;
    padding: .6rem;
    align-items: flex-start;
  }
}
```

### "Why this answer" panel (`.option-why`)

Current: `color: var(--text-muted)`, `font-size: .86rem`, `line-height: 1.45`, `margin-top: .25rem`, `padding-left: 1.4rem`, `border-left: 2px solid var(--border)`.

**What is wrong:** The panel is not rendered inside the lesson's own quiz — it only appears on the practice review page. A learner who reads the lesson and never opens the quiz never sees the product's best feature.

**Fix:** In `src/routes/learn.js`, when rendering the lesson quiz, pass `optionReasons` to the question template and render `.option-why` under each option in the `.quiz-form`, the same way `reviewOptions()` does on the review page.

### Code blocks (`pre.code`)

Current: `background: var(--code-bg)`, `border: 1px solid var(--border)`, `border-radius: var(--radius-sm)`, `padding: .8rem`, `overflow-x: auto`, `font-family: var(--mono)`, `font-size: .82rem`.

**What is wrong:** No code blocks exist in the current content model. The lesson bodies contain no `<pre>`, `<code>`, `<img>`, or `<table>`. For cloud certification prep this is a content gap, not a layout bug.

**Spec for when code blocks are added:**
```css
pre.code {
  max-width: 100%;
  overflow-x: auto;
  font-size: .82rem;
  padding: .8rem;
  line-height: 1.5;
  /* Ensure the block does not force the page wider than the viewport */
  white-space: pre;
  word-wrap: normal;
}
```

### Interview pairs (`.interview-item`)

Current: `border: 1px solid var(--border)`, `border-radius: var(--radius-sm)`, `padding: .8rem .9rem`, `margin-bottom: .7rem`.

**What is wrong:** The interview prep section is at y = 7,479 on a 10,152 px page (87 % depth). It is collapsed by default with the label "4 questions an interviewer asks on this topic".

**Fix:** Move the interview section to immediately after the prose, before the "Check yourself" quiz. Render it expanded by default on mobile if it contains ≤ 4 items.

```css
@media (max-width: 860px) {
  .interview-section {
    order: -1;
    margin-top: 1.2rem;
  }
  .interview-item {
    padding: .75rem;
    margin-bottom: .5rem;
  }
}
```

### Summary of reading experience defects

| Defect | Location | Fix |
|---|---|---|
| Measure ≈ 50 cpl on mobile | `.lesson-main .prose` | `max-width: 38rem` |
| 1,200 px scaffolding before first sentence | Lesson template order | Move walkvideo and warm-up below the prose |
| Warm-up asks typing before reading | "Try it first" block | Make it tap-to-reveal, not textarea |
| Per-option reasoning missing in lesson | `src/routes/learn.js` quiz render | Render `.option-why` under each option |
| Interview prep at 87 % depth | Lesson template | Move above quiz, expand by default on mobile |
| No code blocks in content model | Content schema | Add `<pre>` and `<code>` support; not a CSS fix |

---

## 6. The Tap Targets

All interactive elements under 44 px at 390 px viewport, by file and selector.

| File | Selector | Measured | Fix |
|---|---|---|---|
| `public/styles.css` | `.nav-account-link` | 34 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.widget-toggle` | 30 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.chip` (general) | 30–36 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.habit-cell` | 26 × 26 px | Add `min-width: 32px; min-height: 32px` under 600 px (44 px would break the 7-day grid) |
| `public/styles.css` | `.mastery-cell` | 24 × 24 px | Add `min-width: 32px; min-height: 32px` under 600 px |
| `public/styles.css` | `.palette-cell` | 32 × 32 px | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.flag-btn` | 32 × 32 px | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.grade-btn` | 29 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.contents-lesson` | 28 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `summary.topbar-contents-btn` | 34 px high | Covered by `summary` rule below |
| Inline markup | Back links ("← Practice") | 22 px high | Add `.back-link { min-height: 44px; display: inline-flex; align-items: center; }` |
| `public/styles.css` | `input, select, textarea` | 40 px high | Add `min-height: 44px` under 600 px |
| `public/styles.css` | `.btn-sm` | 28 px padding | Add `min-height: 44px` under 600 px |

### Fix CSS

Add this block at the end of `public/styles.css`, inside the existing `@media (max-width: 600px)` block (or create one if absent):

```css
@media (max-width: 600px) {
  .btn, .btn-sm, .option, .chip, .grade-btn, .widget-toggle,
  input, select, textarea, .contents-lesson, .palette-cell, .flag-btn,
  .nav-account-link, .back-link {
    min-height: 44px;
  }

  .habit-cell, .mastery-cell {
    min-width: 32px;
    min-height: 32px;
  }

  summary {
    min-height: 44px;
    display: flex;
    align-items: center;
  }

  /* Ensure small text links still have tappable area */
  .topbar-contents-btn {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
  }
}
```

---

## 7. What to Do First

### 1. Add the long-list pattern to catalogue, practice picker, and onboarding step 1

**Effort:** L (3–4 days)  
**Effect:** Reduces the three biggest pages from 24,000 px to under 6,000 px. The action button is always within reach. A candidate finds their exam in one screen instead of scrolling twenty-three. This is the single largest improvement to the phone experience.

**How we would know:** `/catalog`, `/practice`, and `/onboarding` are all ≤ 6,000 px tall at 390 px. The sticky action button's `getBoundingClientRect().top` is within the first viewport.

### 2. Kill the 237 px sticky topbar on lesson and course pages

**Effort:** M (1–2 days)  
**Effect:** Returns 28 % of the phone screen to the lesson content. The breadcrumb stops wrapping the full course name over two lines. The account block collapses to the avatar alone under 768 px.

**How we would know:** The sticky topbar is ≤ 60 px on `/lessons/:id` at 360/390/430. The first prose paragraph is visible within the first screen.

### 3. Move the settings save bar above the bottom navigation bar

**Effort:** S (few hours)  
**Effect:** Fixes the P0 bug where "Save changes" is rendered underneath the bottom nav and is physically untappable at every phone width. Also fixes the `.app-shell` padding so the last 39 px of every page is no longer hidden under the nav on notched iPhones.

**How we would know:** `document.elementFromPoint` at the centre of "Save changes" returns the button, not the nav, at 360/390/430. A settings change persists after reload.

### 4. Stop page overflow from tables and add scroll containers

**Effort:** M (1 day)  
**Effect:** `/progress`, `/settings`, `/admin/people`, `/admin`, and `/admin/security` stop sliding sideways. The page no longer drags 172–554 px off-screen. Tables scroll internally while the header stays put.

**How we would know:** `document.documentElement.scrollWidth === clientWidth` on all five pages at 360/390/430.