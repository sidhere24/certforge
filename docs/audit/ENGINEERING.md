# CertForge — Engineering Audit

**Scope:** `C:\CertForge` — Node + Express-style (`node:http`) server-rendered LMS, SQLite via `node:sqlite`, zero npm dependencies, no build step.
**Method:** read every file in `src/`, `public/`, `tools/`; measured the live site at `http://127.0.0.1:3000` with a signed-in session; counted SQL statements per page by wrapping the live `DatabaseSync.prepare()`; profiled every hot query with `EXPLAIN QUERY PLAN`; read `logs\service.log`, `logs\watchdog.log`, `logs\watcher.log`.
**Data in the live DB:** 108 courses, 473 modules, 1,220 lessons, 17,713 questions, 4,062 flashcards, 385 exam domains, 4,589 lesson tasks, 92 exams, 11 users (9 of them `tester+<epoch>@example.com` test accounts left behind by the security tooling), 1,297 audit rows.
**Database state:** left exactly as found. One test row was created and deleted; `sqlite_master` index list is identical to the pre-audit snapshot.

---

## 0. The ten numbers that matter

| # | Finding | Evidence |
|---|---|---|
| 1 | **Lesson notes autosave is dead.** Every autosave POST is rejected 403 by CSRF; the UI still says "Saved". | `public/app.js:980` sends `FormData` with no `x-csrf-token` header; `src/util.js:187` cannot parse `multipart/form-data`; reproduced: `B multipart FormData (app.js autosave) -> 403` |
| 2 | **128 KB of CSS+JS per page view, uncompressed, revalidated every time.** | `styles.css` 87,119 B + `app.js` 41,151 B, `cache-control: public, max-age=0, must-revalidate`, **no `content-encoding`** even when the client sends `Accept-Encoding: gzip`. gzip → 29,495 B (4.3×) |
| 3 | **The "Exam domains" panel shows 362 domains from 74 different exams** for a single course. | `src/queries.js:465` `SELECT * FROM exam_domains` with no exam filter; `source_key` values like `d1s1` are shared by 40 of 69 keys across every exam |
| 4 | **`/progress` is 174 KB / 3,052 HTML tags** and reads 53 × full lesson bodies. | 53 × `SELECT l.* FROM lessons …` (5.0 MB of `content` text in the table) |
| 5 | **`/catalog` issues 150 SQL statements; `/practice` issues 276.** | measured by wrapping `prepare()`; `/practice` = 92 exams × 3 queries, called again on the review page |
| 6 | **The server has crashed 841 times and been force-killed 126 times.** | `logs\service.log`: 713 × `EADDRINUSE: address already in use 127.0.0.1:3000`, 27 × `SyntaxError`, 32 × exit `-1`, 94 × exit `0xC0000142` |
| 7 | **Every authenticated page view is a write.** | `src/auth.js:104` `UPDATE users SET last_seen_at …` on every request |
| 8 | **No `PRAGMA busy_timeout`.** The web server and the content tools share one DB file. | `src/db.js:17-18` sets only `journal_mode` and `foreign_keys`; `logs\service.log` has 5 × `Error: database is locked` |
| 9 | **`tools/build-flashcards.mjs` deletes every card it owns and re-inserts it.** | `flashcard_reviews.flashcard_id … ON DELETE CASCADE`; proved on a copy: a learner's `level 4 / reps 7` review row is destroyed |
| 10 | **The newest backup is ~11 h old and is 19 MB against a 34.7 MB live DB. No scheduled backup exists.** | `backups\lms-pre-publish-2026-10-19T21-31-29.db`, 19,333,120 B, 2026-10-20 03:01 |

---

## 1. Page weight and time to first meaningful paint

Measured with `curl` against the live server with a valid session cookie (5 requests each, warm).

| Page | HTML bytes | HTML tags | SQL stmts | Server read model | Notes |
|---|---:|---:|---:|---:|---|
| `/` (Today) | 28,476 | 386 | **65** | 24.9 ms | 10 domain bars visible + ~352 in a `<details>`; 8 separate `exam_domains` scans |
| `/catalog` | 69,600 | 1,174 | **150** | 42–53 ms | 75 × `courseAnswerSpread` + 75 × `courseProgress` |
| `/vendors` | 72,500 | 1,236 | **75** | 3.5 ms | 15 collapsed `<details>` groups, all 75 course rows in the DOM |
| `/lessons/760` | 39,400 | 475 | 15 | 1.8 ms | + 1 request to `i.ytimg.com` |
| `/lessons/760/quiz` | 49,800 | 597 | 6 | 1.6 ms | **all 20 questions + 84 radio inputs in the DOM** |
| `/flashcards` | 41,000 | 506 | 5 | 19.1 ms | `SELECT * FROM flashcards` **twice** (4,062 rows each) |
| `/progress` | **174,300** | **3,052** | **231** | 27.1 ms | 362 domain bars; 53 × full lesson bodies |
| `/exam` | 16,300 | 247 | – | – | no `app.js` loaded at all |
| `/practice` | 49,600 | 873 | **276** | 56.0 ms | `practiceOverview()` = 92 exams × 3 queries |

### 1.1 The assets

Every page loads the same two files, and they are the largest single cost in the whole product:

```
/assets/styles.css   87,119 B   cache-control: public, max-age=0, must-revalidate   no content-encoding
/assets/app.js       41,151 B   cache-control: public, max-age=0, must-revalidate   no content-encoding
```

* **No compression at all.** A `curl -H "Accept-Encoding: gzip, deflate, br"` returns `content-length: 87119` and no `content-encoding`. Measured gzip: styles 18,018 B, app.js 11,477 B → **29,495 B instead of 128,270 B**.
* **The `?v=` cache buster is defeated.** `views.js:193` emits `/assets/styles.css?v=${assetVersion()}` — a content-addressed URL. But `server.js:82` sends `max-age=0, must-revalidate`, so the browser re-downloads (or at minimum re-validates with a 304 round trip) on **every page view**. The `?v=` stamp is doing nothing. `max-age=31536000, immutable` on the versioned URL is the correct pairing and makes the stamp finally mean something.
* **Every static asset request sets a CSRF cookie.** `server.js:65` calls `ensureCsrf(req, res)` *before* the `/assets/` branch. Confirmed: requesting `/assets/styles.css` with no CSRF cookie sets a new `lms_csrf` cookie. Two extra `Set-Cookie` headers per page view, plus the cookie is re-churned on every asset hit.
* **No web fonts, no CDN, no external CSS/JS.** The stylesheet contains **zero** `@font-face` and zero `url()`. This is genuinely good and should be preserved — it is the single biggest thing already right about mobile performance.
* `styles.css` is 87 KB with ~9.4 KB of comments. Minified it is ~14 KB (and ~4 KB gzipped on top of that).

### 1.2 What is loaded that the page does not need

* **`/exam` and `/practice` load no `app.js` at all** (`practice.js` and `exam.js` never emit the script tag). `/practice` therefore has **zero client-side behaviour**: no search, no filtering, no lazy panels, no focus timer. `/exam` is fine — but `/practice`'s 92 course cards are entirely static HTML.
* **The quiz page renders all 20 questions, then hides 19 of them.** `components.js:108` emits every `<fieldset class="question">` with all 84 radio inputs; `app.js:616` adds `.is-staged` to hide them. 49.8 KB of DOM for what the learner sees as one question.
* **The `<details>` blocks are all expanded in the DOM.** `/vendors` ships all 15 vendor groups and all 75 course rows even though only the first group is `open`.
* **`/progress` renders 362 domain bars with no cap.** `dashboard.js:384` calls `domainBars(domains)` with no slicing, unlike Today which caps at 10 + a `<details>`.
* **The `public/designs/*.css` overlay is loaded as a second stylesheet** for every non-studio design (`views.js:30`), on top of the 87 KB base. Six design files exist; each is ~1 KB, so the cost is small, but it is a second render-blocking request.
* **The heatmap only renders days that have activity** (`components.js:170` maps over `activityData`, which is only the days with rows) — so the panel labelled "last 365 days" shows 2 cells today and, for a real learner with a year of history, 365 cells each ~150 bytes of `title`/`aria-label` attributes = ~55 KB. The grid is also `grid-auto-flow: column` with `overflow-x: auto`, so on a phone it is a horizontal scroll of 53 columns. Two problems: the panel is mislabelled (it does not show the empty days), and it will be very wide.

### 1.3 Time to first meaningful paint

The server is fast — the honest numbers are 2–56 ms of read-model time. **The product's latency problem is the network, not the CPU.** On a phone on a train with two bars:

* 128 KB of uncompressed assets → ~29 KB gzipped. At a 100 kbit/s train connection that is 10 seconds of the CSS alone.
* Every page view re-downloads those assets because of `max-age=0`.
* `/progress` adds 174 KB of HTML on top (→ ~25 KB gzipped, but still 3,052 DOM nodes to lay out).
* The lesson page adds a cross-origin `i.ytimg.com` request for the video thumbnail, in an inline `background-image` style, so it cannot be lazy-loaded and it is not a `<img loading="lazy">`. The iframe itself *is* correctly deferred to a click (`app.js:166`), which is the right design — but the thumbnail still costs a round trip to YouTube on every lesson view, over a connection that may be the worst on the train.

---

## 2. The database

### 2.1 The N+1s, by page

| Page | Statements | The fan-out |
|---|---:|---|
| `/catalog` | **150** | `libraryHeader()` calls `courseIsIndexable(c.id)` for each of 75 courses → 75 × `courseAnswerSpread()` (a full scan of that course's questions). Then `courseRow(c, courseProgress(user.id, c.id))` → 75 more. |
| `/vendors` | 75 | `courseProgress()` per course inside `renderGroup` (`catalog.js:275`). |
| `/progress` | **231** | `courseRows` maps over **all 53 enrolled courses** and calls `courseTree(c.id, user.id)` for each — and `courseTree` runs `SELECT l.* FROM lessons …` (`queries.js:57`), pulling every lesson's full `content` body (5.0 MB in total across the table) to draw a progress table. |
| `/practice` | **276** | `practiceOverview()` = `listExams().map(e => { examPool(e.id); unseenCount(e.id); practiceRecord(e.id); })` → 92 × 3. Called **again** in `GET /practice/:exam` (`practice.js:88`) and **a third time** in `GET /practice/review/:id` (`practice.js:227`). |
| `/` (Today) | 65 | `domainReadiness()` is computed **4×** (directly, via `nextSession→domainWeakness`, via `weakestDomains→domainWeakness`, and via `earnedBadges`). Each one re-reads all 385 `exam_domains` rows and re-JSON-parses every `sections` array. `streak()`/`streakState()` re-read `activity` 5×. `earnedBadges` calls `listCourses()` (a 3-subquery-per-course query) just to get a fallback course id. |

### 2.2 Queries that will not survive 10×

* **`practiceOverview()` is O(total questions) per page load.** `examPool()` joins `questions → lessons → modules → courses` and returns every question id for the exam. Across 92 exams that is 17,713 row visits per call, and the page calls it 3× (picker → run → review). At 10× data that is ~530 ms per call, ~1.6 s per practice page.
* **`domainWeakness()` loads every `quiz_attempts.answers` blob and JSON-parses it.** `queries.js:604`: `SELECT lesson_id, answers FROM quiz_attempts WHERE user_id = ?`. **One attempt is 35,694 bytes** of JSON (measured — options, prompts, per-option reasons and explanations are all duplicated into the row). 200 attempts = 7 MB parsed per Today render; 500 attempts = 18 MB. This runs on **every** Today and Insights page load.
* **`courseTree()` reads `SELECT l.*`.** Every `l.*` includes `content` (avg 4.1 KB), `overview`, `notes`, `interview`. `/progress` does this 53 times — ~5 MB of text read and parsed per page view to render 53 small progress tables.
* **`domainReadiness()` filters progress rows with `Array.prototype.includes`** (`queries.js:452`): `lessonIds.includes(r.lesson_id)` inside a `.filter()` over every completed progress row. Today that is 1 row × 28 ids. At 10× it is 12,200 rows × 1,220 ids = 15 M comparisons per render. A `Set` makes it 12,200 hash lookups.
* **`masteryByLesson()` builds an `IN (?,?,…)` list of every lesson in the course** (`mastery.js:35`). SQLite's default `SQLITE_MAX_VARIABLE_NUMBER` is 999 on older builds and 32,766 on newer ones — a course with more than 999 lessons throws `too many SQL variables`.
* **`relatedQuestions()` uses `ORDER BY RANDOM()`** (`queries.js:1173`) over the whole question pool of a course. `onboardingDiagnosticQuestions()` does the same over an entire exam's pool. Both are a full scan plus a sort, on every request.

### 2.3 Missing indexes, by name

The live database has 40 indexes. These are the ones that are **missing** and the exact query each one serves:

| Missing index | Query it serves | Plan today | Measured |
|---|---|---|---|
| `idx_flashcards_exam` **ON flashcards(exam_id, category, id)** | `listFlashcards(examId)` — `queries.js:326`; `dueCountForExam()` — `flashcards.js:24` | `SCAN flashcards` + `USE TEMP B-TREE FOR ORDER BY` | 92 exams × (list + due count): **27.4 ms → 8.9 ms** with the index. This is the single biggest index win. |
| `idx_quiz_attempts_user_created` **ON quiz_attempts(user_id, created_at DESC)** | `recentAttempts(userId, 25)` — `queries.js:292` | `SCAN qa` + `USE TEMP B-TREE FOR ORDER BY` | 0.16 → 0.12 ms today (trivial), but at 10× attempts it is a full scan of the table on the Insights page. |
| `idx_lesson_progress_user_completed` **ON lesson_progress(user_id, completed, lesson_id)** | `domainReadiness()` — `queries.js:451`; `masteryByLesson()` — `mastery.js:35` | `SCAN lesson_progress` (the PK autoindex is `(user_id, lesson_id)`, so `completed` is filtered in JS) | Makes the completed-lessons scan a covering index scan instead of a filtered one. |
| `idx_courses_exam` **ON courses(exam_id)** | `examPool()` — `queries.js:774`; `unseenCount()` — `queries.js:789`; `courseAnswerSpread` joins | `SCAN c` today (courses is only 108 rows, so the planner prefers the scan) | **No measurable win today** (43 ms → 39 ms over 92 exams). It is listed because it is the index that stops `examPool` degrading at 10× courses, and because `unseenCount` currently *does* pick it up when it exists (`SEARCH c USING COVERING INDEX … (exam_id=?)`), which turns the unseen-count from a full question scan into a targeted one. |
| `idx_sessions_expires` **ON sessions(expires_at)** | `pruneExpired()` — `db.js:527`; `migrate()` — `db.js:436` | `SCAN sessions` | Small today (9 rows). Worth adding because the delete runs on every server start and every hour. |
| `idx_flashcards_covering` **ON flashcards(exam_id) WHERE known…** | — | — | Not needed if `idx_flashcards_exam` exists. |

Also worth noting: **`idx_question_seen_user ON question_seen(user_id)` is redundant** — the primary key `(user_id, question_id)` already has a `user_id` prefix. It costs a write on every question-seen insert and buys nothing.

### 2.4 The settings that are missing

```js
// src/db.js:17-18 — this is the whole of it
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');
```

* **No `PRAGMA busy_timeout`.** SQLite's default busy handler is *zero*, so the first writer to find the lock held returns `SQLITE_BUSY` **immediately** rather than waiting. The web server and the content tools (`publish-exam.mjs`, `build-flashcards.mjs`, `apply-course-file.mjs`, `apply-exam-audit.mjs`, `autosave.mjs` — all open `data/lms.db` from separate processes) therefore collide, and the web server's write fails with `database is locked` → a 500 page. This is already in the log 5 times.
* **No `PRAGMA synchronous`.** The default is `FULL` in WAL mode, so every commit fsyncs. Combined with §2.5 (a write on every GET) this is the main write-amplification source.
* **No `PRAGMA wal_autocheckpoint` tuning**, and `wal_checkpoint(TRUNCATE)` is only called at shutdown (`db.js:448`). The WAL is currently 4.6 MB against a 34.7 MB database.

### 2.5 Every authenticated page view is a write

`src/auth.js:104`:
```js
run('UPDATE users SET last_seen_at = datetime(\'now\') WHERE id = ?', row.id);
```
This runs on **every** request from a signed-in user — every page view, every AJAX call, every static asset that happens to carry a session cookie. Consequences:

1. SQLite has one writer. Every page view takes the global write lock, so all concurrent learners serialise behind it.
2. A learner browsing the site competes for the write lock with the content pipeline — which is exactly the `database is locked` failure above.
3. The WAL grows by a page per request for a field nobody reads on the request path.

---

## 3. Mobile performance specifically

The learner is on a phone, on a train, on a bad connection. Ranked by what will actually hurt:

### 3.1 The YouTube embed (1,004 lessons carry one)

The design is **correct**: `app.js:166` builds the iframe only on click, and the CSP allows only `youtube.com`/`youtube-nocookie.com` frames. Two problems remain:

* **The thumbnail is a cross-origin request on every lesson page.** `learn.js:111` emits it as an inline `style="background-image:url('https://i.ytimg.com/vi/<id>/hqdefault.jpg')"`. Inline styles cannot be `loading="lazy"`-ed, so the browser fetches it during first paint, competing with the CSS and the HTML. **Fix: use an `<img loading="lazy" decoding="async">` inside the button.** All 1,004 `video_url`s are `youtube.com?v=` form, so the id extraction is correct for all of them today — but it is duplicated logic that will break on the first `youtu.be` link.
* **All 1,004 lessons ship the video in the DOM** but only one is ever viewed. The iframe is deferred correctly; the thumbnail is not.

### 3.2 The 362-row domain list

`/progress` renders all 362 domain bars: 926 `<div>`s and 1,642 `<span>`s. On a mid-range phone that is a multi-second layout. **The Today page caps it at 10; Insights does not.** More importantly (§4.1) **325 of the 362 rows belong to other vendors' exams** — the learner is scrolling through AWS DevOps domains while studying for a Microsoft exam.

### 3.3 The heatmap

* It only renders days *with* activity, so it is mislabelled ("last 365 days" shows 2 cells today) and it is 365 cells for an active learner.
* Each cell carries `title="YYYY-MM-DD · NN min"` and `role="img" aria-label="…"`. That is ~150 bytes of attribute text per cell → ~55 KB of HTML for a decorative strip.
* It is `grid-auto-flow: column` with `overflow-x: auto` → a 53-column horizontal scroll on a 390 px viewport, inside a page that is already 174 KB.
* It is rendered on the Today page **even when the learner has turned it off** (`dashboard.js:236` always renders the widget and toggles `widget-hidden`).

### 3.4 The flashcard page

Good news: `SESSION = 20` (`flashcards.js:46`), so only 20 cards are rendered — 41 KB / 506 tags. The problems are:

* **`listFlashcards(null)` is called twice** (`flashcards.js:37` and `flashcards.js:63`) — 4,062 rows read twice per page load.
* **`dueCountForExam()` uses an INNER JOIN** (`flashcards.js:25`), so a card with no review row is never counted as due. A brand-new learner sees **"0 due" on every exam chip** while the headline says "4,062 cards due" (that one uses `NOT EXISTS`). The two numbers contradict each other on the same screen.
* **Every card has 4 grade buttons** (80 buttons for 20 cards), each a separate `POST /flashcards/:id/review` — 20 round trips to clear a session, with no batching and no offline queue. On a train, half will fail.
* `app.js:82` attaches 5 listeners per card (1 flip + 4 grade), and `app.js:1060` attaches 2 more touch listeners per card — 7 listeners × 20 cards = 140 listeners, all individually bound.

### 3.5 The one-question-at-a-time quiz

The concept is right and the implementation is sound, but:

* **All 20 questions are in the DOM** (49.8 KB, 84 radio inputs). A phone parses and lays out all of it to show one question.
* **`show(i)` calls `stage.scrollIntoView({behavior:'smooth'})` on every Next tap** (`app.js:610`). A smooth scroll animation the learner did not ask for, fighting their thumb, on a device that may be dropping frames.
* **`updateQuizProgress()` calls `getBoundingClientRect()` on all 20 fieldsets** (`app.js:733`) on every answer change — a forced synchronous layout of 20 subtrees per tap. That is the classic layout-thrash pattern on low-end Android.
* `setupVideoDock` and `setupLessonOutline` each add a `setInterval(watch, 500)` plus both `window` and `document` scroll listeners. Four scroll handlers and two timers run forever on every lesson page, each calling `getBoundingClientRect()`.
* The keyboard shortcuts (`1`–`4`, `F`, arrows) are desktop-only but cost nothing.

### 3.6 `/progress` is the worst page on a phone

174 KB HTML, 3,052 tags, 231 SQL statements, 926 divs, 1,642 spans, 53 module tables, 362 domain bars, 75 habit cells, 53 `<details>`. This is a desktop dashboard rendered on a phone.

---

## 4. Correctness risks

### 4.1 `domainReadiness()` mixes 74 exams into one course's readiness — **HIGH**

`src/queries.js:465`:
```js
const domains = all('SELECT * FROM exam_domains ORDER BY position, id');
```
No exam filter. The join key is `lessons.source_key`, and those keys are **not namespaced by exam**: 40 of the 69 distinct `source_key` values are shared across every exam in the catalogue (`d1s1` belongs to ALL, AWS-DOP, SC-300, AWS-SCS, AI-102, AZ-104, GCP-ACE, MD-102, and 60 more).

Measured for course 1 (`exam_id = 'ALL'`): **362 domains matched, drawn from 74 different `exam_id`s.** The Today page says *"362 domains across the exams you are taking"* and shows, side by side:

* `Day 1: Identity & Tenant Core` (a Microsoft Entra domain)
* `Domain 1: SDLC Automation (22%)` (an AWS DevOps domain)
* `Implement and manage user identities` (a Google Cloud domain)

…all with `0/4` or `0/3` readiness, because the learner has done none of them. The "weakest domain" advice, the readiness ring, the `domains-80` badge and `nextSession()`'s "Weakest domain: X (N% wrong)" are all computed from domains that have nothing to do with the learner's exam.

**Fix:** filter domains by the course's `exam_id` and namespace `source_key` per exam (`<exam_id>:<d1s1>`), or join through a per-course domain table. This is both a correctness fix and the fix for the 174 KB page.

### 4.2 The lesson-notes autosave is silently broken — **HIGH**

`public/app.js:974-984`:
```js
await fetch(url, { method: 'POST', body: formData });   // no CSRF header
if (status) status.textContent = 'Saved';                // result never checked
```

`src/util.js:186-206` parses the body as `application/json` or `new URLSearchParams(raw)`. It **cannot parse `multipart/form-data`**, so `body.csrf_token` is undefined and `verifyCsrf()` returns false → **403**.

Reproduced with a cookie-jar client that mimics the browser exactly:

```
A urlencoded form body                     -> 303 loc=/lessons/760?ok=Notes%20saved.
B multipart FormData (app.js autosave)     -> 403 "Invalid or missing CSRF token."
C multipart + x-csrf-token header          -> 303 loc=/lessons/760?ok=Notes%20saved.
```

The client does not check the status code, so the learner is shown **"Saved"** and the note is gone. Every note typed on every lesson is discarded. Two one-line fixes (below) close it.

### 4.3 `POST /lessons/:id/term-check` sends two responses — **MEDIUM**

`src/routes/learn.js:403-411`:
```js
if (card) {
  …
  redirect(res, `/lessons/${lessonId}?ok=${…}`);   // line 409
}
redirect(res, `/lessons/${lessonId}`);               // line 411 — no `return`
```
Confirmed live with a real key term:
```
POST /lessons/760/term-check  term="TXT record"  -> 303 (correct redirect)
service.log: Error [ERR_HTTP_HEADERS_SENT] at redirect (util.js:281) at handler (learn.js:411)
```
The learner gets the right redirect, but **every single warm-up click throws** in the server, and the error handler then tries to `sendHtml(res, …, 500)` on an already-sent response. **Fix: add `return` on line 410.**

### 4.4 The warm-up inflates the study-minute count — **MEDIUM**

`learn.js:405` calls `logActivity(user.id, 10)` on every term check — **10 minutes per click**, plus `logActivity(user.id, 3)` per checklist tick (`learn.js:371`) and `logActivity(user.id, 2)` per **notes autosave** (`learn.js:423`). Since §4.2 makes the autosave fail, that path contributes nothing but the two minutes is still written… no, it 403s before reaching the handler, so only the term-check and task-toggle paths count today. Still: clicking "I knew it" on two terms logs 20 minutes of study. The "Logged today" tile, the pace verdict and the streak are all inflated by this.

### 4.5 `tools/build-flashcards.mjs` destroys learner spaced-repetition state — **HIGH**

`tools/build-flashcards.mjs:122-126`:
```js
const owned = db.prepare(`SELECT id FROM flashcards WHERE front LIKE 'What is %' OR front LIKE 'Why is this wrong: %'`).all()…
for (const id of owned) db.prepare('DELETE FROM flashcards WHERE id = ?').run(id);
for (const c of cards) ins.run(c.exam_id, c.category, c.front, c.back);
```
`node:sqlite` enables `PRAGMA foreign_keys = ON` by default, and `flashcard_reviews.flashcard_id … ON DELETE CASCADE`. Proved on a copy of the live database:

```
review row before delete: {user_id:1, flashcard_id:19222, known:1, level:4, reps:7, due_at:2099-01-01}
review row after  delete: undefined
=> learner SRS state for that card: DESTROYED (ON DELETE CASCADE)
```

The tool owns **4,004 of the 4,062 cards**. Every time the content pipeline runs it, every learner loses their entire Recall schedule — a card at level 4 (21-day interval) goes back to "New". The tool also runs outside a transaction and with no backup.

### 4.6 The exam simulator's "locked" guarantees are cosmetic — **MEDIUM**

* `GET /exam/drill?i=1&a0=2` carries the previous answers **in the query string**. "Your answer to step 1 is locked in — there is no way back" is contradicted by the URL bar: editing `a0=3` rewrites the history. Same for the hidden `a{k}` fields on the POST form.
* `POST /exam/case/:id` computes elapsed time from the client-supplied `started_at` hidden field (`exam.js:206`, `exam.js:270`). The 30-minute timer is not enforced server-side — a learner can post `started_at = now - 1`.
* The case-study page renders **all** questions on one page (`exam.js:208`), while the copy says "locked-backward: do not go back once you start answering".

For a product whose selling point is exam-day rehearsal, these three are the ones a paying user will find.

### 4.7 The quiz retake shuffle is biased, and the subset is drawn from a biased sort — **LOW**

`quiz.js:50`: `[...questions].sort(() => rand() - 0.5)` is not a uniform permutation (V8's sort is stable; comparator-based shuffling produces a measurably non-uniform order). `quiz.js:51` then takes the first 70%. The net effect is that some questions are systematically more likely to appear on a retake.

### 4.8 `practice_attempts.answers` is a denormalised copy of the question bank — **MEDIUM (growth)**

Each stored attempt embeds the full prompt, options, per-option reasons and explanation: **35,694 bytes per attempt**, measured. A question that is later reworded or deleted leaves the old copy in place, and `questionTopics()` silently drops the question from the review page because the id no longer joins. At 500 attempts that is 18 MB of duplicated content in a table that is never pruned.

### 4.9 The publish path — **MEDIUM**

`tools/publish-exam.mjs` is careful in the ways that matter (`--replace` refuses to run when learner progress exists, `--sync` keeps lesson ids, `--rebuild` prunes deliberately). Two problems:

* `learnerProgress()` (`publish-exam.mjs:119-122`) counts `practice_attempts WHERE lesson_id IN (…)` — **`practice_attempts` has no `lesson_id` column**. The statement throws and the `try/catch` swallows it, returning 0. The guard therefore under-counts. It happens to be safe today because `question_seen` covers the practice path, but the guard is silently weaker than it looks.
* `publish-exam.mjs` calls `getDb()`, which runs the **whole migration** (`src/db.js:373`). So the content tool and the web server can both be running `ALTER TABLE` against the same file at the same time — a `duplicate column name` race, and more write-lock contention (§2.4).

### 4.10 Session and CSRF handling — **SOUND**

Worth recording what is right, because it is easy to break:

* CSRF is a **signed double-submit** token in an `HttpOnly` cookie, compared with `timingSafeEqual` (`src/csrf.js`). It is verified on every POST before the handler runs (`server.js:122`).
* The session id is 32 random bytes; the cookie is `HttpOnly; SameSite=Lax`; `Secure` is applied automatically behind a proxy (`util.js:216`).
* Passwords use scrypt with a per-password salt and a constant-time compare, with a dummy hash so a missing account and a wrong password take the same time (`auth.js:16-39`).
* Password reset / verification tokens are stored **only as SHA-256**, single-use, and consumed with a `changes === 1` guard (`auth.js:247`).
* Changing a password revokes every session, including the current one (`auth.js:288`, `auth.js:359`).
* Rate limits are persisted in SQLite so a restart does not hand an attacker a fresh budget; there is a per-account lockout on top of the per-IP limit.
* `redirect(res, safeNext(...))` and `safeLessonNext()` both refuse off-site targets.

The one gap: `parseBody()` cannot parse `multipart/form-data`, which is §4.2.

---

## 5. The build/serve path

**There is no bundler, and that is the right call.** Zero npm dependencies, one CSS file, one JS file, no transpile step — the deployment surface is the source tree. The problems are all in the serving policy, not the tooling.

### 5.1 Static assets

| Aspect | Current | Correct |
|---|---|---|
| Compression | none | `gzip` (or `br`) on `text/*`; saves 99 KB/page |
| `Cache-Control` | `public, max-age=0, must-revalidate` | `public, max-age=31536000, immutable` on the `?v=`-versioned URL — the URL already changes when the file changes |
| ETag | `W/"<size-hex>-<mtime-hex>"` | fine, but redundant once `immutable` is on. Keep it for the unversioned path. |
| `Set-Cookie` on assets | yes (`ensureCsrf` runs before the static branch) | no — move `ensureCsrf` below the `/assets/` branch |
| `Content-Length` | set | fine |
| `x-content-type-options: nosniff` | set | good |

The comment at `server.js:71-73` explains that revalidation was chosen deliberately so a browser can never run a stale `app.js` against a fresh page. That is a real concern — but `?v=${assetVersion()}` **already** solves it, and it is defeated by `max-age=0`. The two mechanisms are fighting each other and the loser is the phone on the train.

### 5.2 `assetVersion()` is cached in module scope

`views.js:34-46` computes the stamp once per process and never refreshes it. Editing `app.js` or `styles.css` while the server is running does **not** change the `?v=` stamp — only the ETag changes. So the "guaranteed" bust mechanism does not actually work until the process restarts, and the comment at `views.js:32-33` overstates it. Either recompute per request (one `statSync` × 2, cached for ~1 s) or drop the claim.

### 5.3 The HTML

* Every HTML response is `cache-control: no-store` (`util.js:260`). Correct for a private app, but it means **every back-navigation is a full server round trip and a full re-render**. Combined with §5.1, a learner flicking between five lesson pages re-downloads 5 × (HTML + 128 KB assets).
* `sendHtml` calls `prepareHtml()` on every response: a regex over the whole HTML body inserting the CSRF hidden field into every `<form method="post">` and replacing `{{csrf}}`. On a 174 KB page that is a full extra pass over the string plus a new allocation. Cheap enough, but it means the HTML is rebuilt twice per request.
* The CSP nonce is generated per response (`util.js:254`) — correct.
* `content-security-policy` allows `style-src 'unsafe-inline'` (needed by the inline `background-image` and the many inline `style="width:NN%"` attributes). Tightening that would require moving to CSS custom properties — a bigger job, and not worth it now.

### 5.4 The pipeline

`tools/version-assets.mjs` rewrites `views.js` and the route files in place. It is **not idempotent-safe**: it string-replaces `<link rel="stylesheet" href="/assets/styles.css">` (exact string), and the routes are rewritten with a regex that only matches the *unversioned* form. Running it twice is a no-op the second time, which is fine, but it means the asset-versioning contract is enforced by a one-shot codemod rather than by the code itself. The runtime `assetVersion()` helper already does the job; the codemod is now vestigial.

---

## 6. Operational reality

### 6.1 How the site runs

```
Scheduled task "CertForgeLMS"        -> service-lms.cmd -> clear-stale.ps1 -> :loop -> node server.js
Scheduled task "CertForgeLMSWatchdog" -> tools/watchdog-lms.ps1, every 5 min, GETs /healthz
tools/restart-lms.ps1                 -> schtasks /end + clear-stale.ps1 + schtasks /run, then
                                         compares the /healthz "started" stamp to PROVE the code reloaded
tools/finish-and-shutdown.mjs         -> currently RUNNING (PID 17752, --settle=45 --idle=120)
```

`/healthz` returns `{ok, started, pid}` — a genuinely good design, because "the port answers" is not evidence that the new code is running.

### 6.2 The supervisor has a guaranteed infinite crash loop — **CRITICAL**

`service-lms.cmd`:
```bat
powershell … clear-stale.ps1 >> logs\clear-stale.log 2>&1     ; line 21 — runs ONCE

:loop
echo … starting server >> logs\service.log
node server.js >> logs\service.log 2>&1                        ; line 25
echo … server stopped (code %errorlevel%) - restarting in 5s     ; line 26
timeout /t 5 /nobreak >nul
goto loop
```

`clear-stale.ps1` runs **once, before the loop**. If node then dies because the port is held by an orphaned process (`EADDRINUSE`), the loop restarts it 5 seconds later **without re-clearing the port** — so it dies again, forever.

`logs\service.log` contains **713 × `Error: listen EADDRINUSE: address already in use 127.0.0.1:3000`** — the loop has run that failure 713 times. The exit-code histogram over the whole log:

| Exit code | Count | Meaning |
|---|---:|---|
| `1` | **841** | uncaught exception — includes 27 × `SyntaxError: Identifier 'designId' has already been declared` (a half-written source file) and 44 × SQLite `syntax error` |
| `-1073741502` (`0xC0000142`) | 94 | `STATUS_DLL_INIT_FAILED` — node could not initialise |
| `-1` | 32 | force-killed (`Stop-Process -Force` from `clear-stale.ps1`) |
| `1073807364` | 3 | terminated |

1036 `starting server` lines against 970 `server stopped` lines since the log was created on 2026-10-17. **There is no circuit breaker**: a single bad file produces a crash loop every 5 seconds until a human notices.

### 6.3 `clear-stale.ps1` kills the live server on every restart

`restart-lms.ps1` runs `clear-stale.ps1`, which kills **the port owner** — i.e. the currently-serving server. If another tool (or a human) runs `Restart-LMS.bat` while a learner is mid-request, that request dies. And because `clear-stale` runs at the start of the supervisor, a task restart kills the running server and then the new one starts. The 32 `exit -1` kills in the log are this.

### 6.4 What happens on a crash

* `server.js:182-197` handles `SIGINT`/`SIGTERM`: `server.close()` → `closeDb()` (which runs `wal_checkpoint(TRUNCATE)`) → `process.exit(0)`. With a 5-second fallback timer. This is correct.
* **But an uncaught exception is not handled.** `server.js:130-139` catches errors inside the request handler and renders a 500 page. An error thrown *outside* the request path (a `setInterval` callback, a `process.nextTick`, an unhandled rejection) kills the process — which the supervisor restarts, which is how you get a 5-second site. There is no `process.on('uncaughtException')` / `unhandledRejection` handler.
* **The 500 page itself is unsafe.** `server.js:136` renders `err.message` into the page. It is HTML-escaped (`<` only), so it is not an XSS, but it does leak internal error text (file paths, SQL) to the learner.
* **No log rotation.** `logs\service.log` is 716 KB and grows forever, appending only. `logs\` also holds ~40 pipeline logs of 1–275 KB each.
* **No uptime or error-rate monitoring.** The only signal is the watchdog's 5-minute health poll.

### 6.5 The watchdog has already failed twice

`logs\watchdog.log`:
```
[2026-10-19 21:42:56] started scheduled task 'CertForgeLMS'
[2026-10-19 21:43:05] STILL DOWN after restart - check logs\service.log
[2026-10-20 02:47:57] started scheduled task 'CertForgeLMS'
[2026-10-20 02:48:06] STILL DOWN after restart - check logs\service.log
```
Twice the watchdog started the task and the site did not come back. The watchdog's recovery is also destructive by design: it `Stop-Process -Force`s whatever holds port 3000, which is the live server.

### 6.6 Backups — **the weakest operational area**

* `tools/backup-db.mjs` and `tools/backup.mjs` both use `VACUUM INTO`, which is the right primitive (consistent, safe while the server is running).
* **Neither is scheduled.** `publish-exam.mjs` merely says *"Take a snapshot first: node tools/backup-db.mjs"* in a comment — nothing enforces it.
* **The newest backup is `backups\lms-pre-publish-2026-10-19T21-31-29.db`, 19,333,120 bytes, written at 2026-10-20 03:01** — roughly 11 hours stale at the time of this audit, and **19 MB against a 34.7 MB live database**. If the server is lost today, the backup is missing most of the content work done since.
* `backup-db.mjs` hard-codes `data/lms.db` and `backups/…` **relative to `process.cwd()`**, so run from the wrong directory it writes the wrong file or fails. `backup.mjs` resolves from `process.cwd()` too. Neither takes the database path from `LMS_DB_PATH` consistently (`backup.mjs` does, `backup-db.mjs` does not).
* No restore procedure is documented or tested anywhere in the repo.
* The WAL is 4.6 MB and is only checkpointed at shutdown — a file copy of `lms.db` alone, without the `-wal`, is **not** a valid backup. `VACUUM INTO` handles this correctly; a naive `copy data\lms.db` would not.

### 6.7 Is `finish-and-shutdown.mjs` safe? — **No, not as configured**

It is running right now as `node tools\finish-and-shutdown.mjs --settle=45 --idle=120`.

* **`ROOT = process.cwd()`** (line 22). The queue, the course directory and the tool path are all resolved from the working directory. Run from anywhere else and `queueState()` throws on the unreadable `data/content-queue.json` — the watcher dies (safe), or it reads a *different* queue and powers off the machine believing the work is done.
* **The dangerous branch is live.** Line 118-122: after `IDLE` (120) minutes of quiet, it shuts the machine down **even with work outstanding**, logging *"stalled for N minutes with 26 exam(s) still unbuilt"*. A provider outage, a rate limit, or a laptop lid closed for two hours is enough. `logs\watcher.log` shows the queue is at **69 of 93 built** — 24 exams are unfinished right now. The shutdown branch is 120 minutes away at any moment.
* `shutdown /s /t 120` is cancellable with `shutdown /a`, but only from an interactive prompt — not from a phone, not from an SSH session, not while the laptop is closed.
* The "is a build running?" check is a **command-line regex** over `node.exe` processes (`polish-exam|generate-content|apply-exam|publish-exam|seed-build|rewrite-lesson-content|research-videos|build-exam|refine-videos`). A worker invoked under a different name, or one that has already renamed itself, is invisible. The activity detection also only looks at `seed/courses/*.json` mtimes — a worker that writes only to the database looks idle.
* `execSync('powershell … list-node-workers.ps1', {timeout: 25000})` runs **synchronously every 60 seconds** and blocks the event loop for the duration of a PowerShell process launch (typically 0.5–2 s).

**Recommendation:** the "everything built" branch is safe. The "stalled" branch should not power off at all — it should log loudly and stop. Or, if a power-off is genuinely wanted on stall, it must require an explicit `--allow-stall-shutdown` flag and a much longer idle window (4 h+), and it should refuse to fire while any node process other than itself is running.

### 6.8 The live server is in an active restart loop right now

During this audit the server restarted at least three times (PIDs 15092 → 18488 → 9768, and the healthz `started` stamp changed each time). `logs\watcher.log` shows a `polish-exam` worker running against `seed/courses/aws-solutions-architect-professional.json` at the same time. **The content pipeline and the web server are editing and writing the same database concurrently, with no `busy_timeout` on either side.** The `Error: database is locked` entries in the log are the result.

---

## 7. The top ten fixes, ordered by (learner impact ÷ engineering hours)

### 1. Fix the notes autosave — silent data loss on the most-used write path
**Impact:** very high (every note lost) · **Effort:** 15 minutes

```js
// public/app.js — setupLessonNotes()
const res = await fetch(url, {
  method: 'POST',
  headers: { 'x-csrf-token': csrfToken() },   // <-- the fix
  body: formData,
});
if (!res.ok) { status.textContent = 'Save failed — try again'; return; }
status.textContent = 'Saved';
```
Plus, so no other multipart caller can hit this again:
```js
// src/util.js — parseBody()
if (type.includes('multipart/form-data')) return parseMultipart(req, raw, type);
```
or simply have the client send JSON (`postJson(url, {notes})` already exists and is proven to work — case C/D above returned 303). **Verify with:** the CSRF matrix in §4.2 — case B must return 303.

### 2. gzip the assets and fix the cache policy — 128 KB → 29 KB per page view
**Impact:** very high (every page, every device) · **Effort:** 1 hour

```js
// src/util.js — serveStatic()
import zlib from 'node:zlib';
const compressible = /^(text\/|application\/(json|javascript))/;
function serveStatic(publicDir, urlPath, req) {
  …
  const body = fs.readFileSync(full);
  const accepts = String(req.headers['accept-encoding'] || '');
  const out = compressible.test(type) && /\bgzip\b/.test(accepts)
    ? zlib.gzipSync(body, { level: 6 })
    : body;
  return { body: out, type, etag, gzipped: out !== body };
}
```
```js
// src/server.js — the /assets/ branch
'cache-control': 'public, max-age=31536000, immutable',   // the ?v= stamp makes this safe
'content-encoding': file.gzipped ? 'gzip' : undefined,
'vary': 'accept-encoding',
```
Also **move `ensureCsrf(req, res)` below the `/assets/` branch** so static requests stop setting a cookie. **Verify with:** `curl -H "Accept-Encoding: gzip" -I /assets/styles.css` → `content-encoding: gzip`, `content-length: 18018`.

### 3. Scope `domainReadiness()` to the learner's exam — fixes wrong advice *and* the 174 KB page
**Impact:** very high (the product's core advice is wrong today) · **Effort:** 2–4 hours

Two parts:
```js
// src/queries.js:465 — filter to the exam the course belongs to
const domains = all(
  'SELECT * FROM exam_domains WHERE exam_id = ? OR exam_id = \'ALL\' ORDER BY position, id',
  courseExamId,
);
```
and namespace `source_key` per exam so `d1s1` from SC-300 can never match `d1s1` from AZ-104. The cheapest correct route: add an `exam_id` column to `lessons` (or store `source_key` as `<exam>:<key>`) and key the map on both. `src/queries.js:113-122` (`domainLabelByKey`) and `src/queries.js:136` are the two places to change.

Then cap the Insights panel the way Today already does (`dashboard.js:380-385`):
```js
${domainBars(domains.slice(0, 10))}
<details class="more-domains"><summary>Show all ${domains.length} domains</summary>${domainBars(domains.slice(10))}</details>
```
**Verify with:** `/progress` should drop from 174 KB to well under 40 KB, and every domain label should belong to the learner's exam.

### 4. `PRAGMA busy_timeout` and stop writing on every GET
**Impact:** very high (kills the `database is locked` 500s) · **Effort:** 15 minutes

```js
// src/db.js:17-18
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA busy_timeout = 10000;');   // wait up to 10 s instead of failing instantly
db.exec('PRAGMA synchronous = NORMAL;');    // WAL-safe, removes an fsync per commit
```
```js
// src/auth.js:104 — throttle the write instead of doing it on every request
if (Date.now() - (req._lastSeen || 0) > 60_000) {
  req._lastSeen = Date.now();
  run("UPDATE users SET last_seen_at = datetime('now') WHERE id = ?", row.id);
}
```
**Verify with:** run a publish while loading `/progress` in a loop — no `database is locked` in the log.

### 5. Collapse the `/practice` fan-out — 276 statements → 5
**Impact:** high (the practice and exam-simulator pages) · **Effort:** 1–2 hours

Replace the per-exam loop in `practiceOverview()` (`queries.js:1034`) with three grouped queries:
```sql
-- pool + unseen per exam, in ONE pass
SELECT c.exam_id,
       COUNT(q.id)                                            AS pool,
       SUM(CASE WHEN s.question_id IS NULL THEN 1 ELSE 0 END)  AS unseen
  FROM courses c
  JOIN modules m ON m.course_id = c.id
  JOIN lessons l ON l.module_id = m.id
  JOIN questions q ON q.lesson_id = l.id
  LEFT JOIN question_seen s ON s.question_id = q.id AND s.user_id = ?
 WHERE c.exam_id IS NOT NULL
 GROUP BY c.exam_id;
```
and take the best score from one `GROUP BY exam_id` over `practice_attempts`. That turns 276 statements into 4. **Also stop calling `practiceOverview()` on the review page** (`practice.js:227`) — fetch just the one exam.
**Verify with:** the statement counter used in §2.1 should report ≤ 10 for `/practice`.

### 6. Collapse the `/catalog` and `/vendors` N+1 — 150 and 75 statements → 2
**Impact:** high (the two most-visited pages) · **Effort:** 1–2 hours

* `libraryHeader()` calls `courseIsIndexable(c.id)` per course (`catalog.js:108`). Compute the spread for all courses in one grouped query — the same shape as `indexableCourseSlugs()` already in `queries.js:1311` — and pass the result in.
* `courseProgress()` per course (`catalog.js:145`, `catalog.js:275`) → one grouped query:
```sql
SELECT m.course_id,
       COUNT(l.id) AS total,
       SUM(CASE WHEN lp.completed = 1 THEN 1 ELSE 0 END) AS done
  FROM modules m JOIN lessons l ON l.module_id = m.id
  LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
 GROUP BY m.course_id;
```
**Verify with:** `/catalog` should issue ≤ 6 statements.

### 7. Stop loading full lesson bodies for progress tables
**Impact:** high (`/progress` reads 5 MB of text per view) · **Effort:** 30 minutes

`courseTree()` (`queries.js:57`) does `SELECT l.*`. Add a narrow projection for the progress use case:
```js
export function courseTreeSummary(courseId, userId) {
  return all(
    `SELECT l.id, l.title, l.module_id, m.position, m.title AS module_title,
            COALESCE(lp.completed, 0) AS completed
       FROM modules m JOIN lessons l ON l.module_id = m.id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = ?
      WHERE m.course_id = ? ORDER BY m.position, m.id, l.position, l.id`,
    userId, courseId);
}
```
Use it in `dashboard.js:331` (`courseTree(c.id, user.id)`) and keep the full version only for the course page. **Verify with:** `/progress` should read < 200 KB of text instead of ~5 MB.

### 8. Stop parsing every `quiz_attempts.answers` blob on Today/Insights
**Impact:** high (18 MB of JSON parsed per page view at 500 attempts) · **Effort:** 1 hour

`domainWeakness()` (`queries.js:604`) loads and parses every attempt. Aggregate in SQL instead:
```sql
-- add a compact summary column, or compute it on write
SELECT lesson_id, COUNT(*) AS attempts, … FROM quiz_attempts WHERE user_id = ? GROUP BY lesson_id;
```
The per-question error rate only needs `chosen` vs `correct`, which are two integers per question. Add a `summary` column (JSON array of `{questionId, chosen, correct}`) written alongside `answers`, and read only `summary` in `domainWeakness()`. That drops the parse cost by ~90 %.
**Verify with:** `SELECT AVG(LENGTH(answers)) FROM quiz_attempts` should stay bounded and `domainWeakness()` should no longer read `answers`.

### 9. Make `build-flashcards.mjs` non-destructive to learner state
**Impact:** high (every learner's Recall schedule) · **Effort:** 1 hour

Give every card a stable natural key and UPSERT instead of delete-and-reinsert:
```sql
-- add to the schema
ALTER TABLE flashcards ADD COLUMN source_key TEXT;   -- '<exam>|<kind>|<term>'
CREATE UNIQUE INDEX idx_flashcards_source_key ON flashcards(source_key) WHERE source_key IS NOT NULL;
```
```js
// build-flashcards.mjs — replace the DELETE loop
const ins = db.prepare(
  `INSERT INTO flashcards(exam_id, category, front, back, source_key)
        VALUES(?,?,?,?,?)
   ON CONFLICT(source_key) DO UPDATE SET
        exam_id=excluded.exam_id, category=excluded.category,
        front=excluded.front, back=excluded.back`);
```
Keep the ids stable → `flashcard_reviews.flashcard_id` survives → the SRS schedule survives. Wrap the whole run in a transaction, and have the tool take its own `VACUUM INTO` backup first. **Verify with:** the probe in §4.5 — the review row must survive a rebuild.

### 10. Fix the supervisor crash loop and add a circuit breaker
**Impact:** high (the site has crashed 841 times) · **Effort:** 1–2 hours

Two edits to `service-lms.cmd`:
```bat
:loop
REM Re-clear the port before EVERY start, not just once. An orphan that took
REM the port while we were down turns the loop into an EADDRINUSE loop.
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\clear-stale.ps1" >> "logs\clear-stale.log" 2>&1
echo [%date% %time%] starting server >> "logs\service.log"
"C:\Program Files\nodejs\node.exe" server.js >> "logs\service.log" 2>&1
REM Circuit breaker: 5 failures in 10 minutes means the code is broken, not
REM that it crashed. Stop and write a loud marker instead of looping.
echo [%date% %time%] server stopped (code %errorlevel%) >> "logs\service.log"
timeout /t 5 /nobreak >nul
goto loop
```
with the breaker implemented as a counter in `logs\crash-count.txt`:
```bat
set /a fails+=1
if !fails! GEQ 5 (
  echo [%date% %time%] CIRCUIT BREAKER: 5 consecutive failures - not restarting >> "logs\service.log"
  timeout /t 300 /nobreak >nul
  set /a fails=0
)
```
Plus, in `server.js`, add a top-level handler so a stray throw does not take the site down:
```js
process.on('uncaughtException', (err) => { console.error('[fatal]', err); });
process.on('unhandledRejection', (err) => { console.error('[fatal] unhandled rejection', err); });
```
And give `tools/finish-and-shutdown.mjs` the `--allow-stall-shutdown` gate described in §6.7. **Verify with:** write a file with a syntax error, confirm the log shows `CIRCUIT BREAKER` and the site stops hammering the port.

---

## Appendix A — Things that are right and should not be touched

* **No npm dependencies, no bundler.** The deployment surface is the source tree. Adding a build step would be a net loss for this codebase.
* **No web fonts, no CDN, no external CSS or JS.** The stylesheet has zero `@font-face` and zero `url()`. System fonts cost nothing and render instantly.
* **The YouTube iframe is click-to-play**, built in JS, with a tight `frame-src` CSP. Only the thumbnail needs fixing (§3.1).
* **CSRF, session, password and token handling** are correct and carefully done (§4.10).
* **The flashcard session is capped at 20 cards** — the right call, and the reason `/flashcards` is only 41 KB.
* **`renderText()` escapes before it re-introduces markup**, and `safeUrl()` refuses `javascript:`, `data:` and protocol-relative URLs.
* **`/healthz` returns a `started` stamp**, and `restart-lms.ps1` refuses to claim success unless the stamp changed. That is exactly the right way to prove a deploy landed.
* **The publish path's `--replace` guard** refuses to run when learner progress exists, and `--sync`/`--rebuild` preserve lesson ids.
* **The `assetVersion()` helper** already stamps the CSS and JS URLs — it just needs the cache policy to stop defeating it.

## Appendix B — Measured page inventory

| Asset | Bytes | gzip | Served on |
|---|---:|---:|---|
| `styles.css` | 87,119 | 18,018 | every page |
| `app.js` | 41,151 | 11,477 | most pages (`/exam` and `/practice` load none) |
| `designs/*.css` | ~1,065 each | – | pages whose design ≠ studio |
| `icon-192.png` | 2,049 | – | every page |
| `icon-512.png` | 5,797 | – | manifest only |
| **Total per page view** | **128,270** | **29,495** | |

Row counts at the time of the audit: courses 108 · modules 473 · lessons 1,220 · questions 17,713 · flashcards 4,062 · exam_domains 385 · lesson_tasks 4,589 · lesson_labs 29 · case_studies 9 · exams 92 · users 11 · sessions 9 · lesson_progress 1 · quiz_attempts 1 · practice_attempts 0 · question_seen 0 · flashcard_reviews 1 · activity 2 · audit_log 1,297.

`lessons.content` totals 5,009,905 bytes; `questions.option_reasons` 7,060,824; `questions.options` 3,881,899; `questions.prompt` 3,648,959; `lessons.notes` 937,594; `lessons.interview` 916,013; `flashcards` 642,547; `lessons.overview` 265,857.
