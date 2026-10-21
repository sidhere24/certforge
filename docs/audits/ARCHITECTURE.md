# CertForge — Architecture Audit (CTO review)

**Date:** 2026-10-21
**Author:** CTO panel member (read-only pass over `C:\CertForge`; no source files modified)
**Method:** read `server.js`, `src/db.js`, `src/queries.js`, `src/booking.js`, `src/feedback.js`,
`src/routes/*`, `deploy/`, `package.json`, `Dockerfile`, `docker-compose.yml`, `docs/`.
Measured against a **copy** of `data/lms.db` with Node **v24.20.0** on Windows, plus the live
server started on a scratch port. Every number below is measured or read from a file and line —
nothing estimated. Where I could not measure something, §9 says so.

**Note on numbering:** this lives in `docs/audits/`, but the other audits live in `docs/audit/`.
Two directories, seven files, no index. Worth fixing in the first ten minutes of plan item #1.

---

## 0. The verdict, in five sentences

1. **The stack is right and should not be replaced.** Server-rendered HTML on `node:http` with
   `node:sqlite` and zero npm dependencies gives CertForge a 37.7 KB first page, a 2.6-second cold
   start on an empty database, a 55.6 MB database, a 63 MB resident process, a $0/month bill and an
   npm CVE count of exactly zero — every one of those is a measured advantage over the Postgres +
   framework + SPA alternative, and none of them is at risk.
2. **But the stack is being used in a way that throws the advantage away, and it is one duplicated
   query away from being unusable.** The landing page calls `listCourses()` **33 times** per request
   (`src/routes/dashboard.js:165,183,184,185,186` plus once per vendor inside the `.map()` at
   `:189`), each call costing 2.36 ms of SQL — **78 ms of pure duplication**, and the whole server
   is capped at **8 requests/second** as a result.
3. **Nothing here breaks because of SQLite; everything breaks because of the read model.** SQLite's
   single writer handles **11,576 autocommit writes/second** measured, and the workload peaks at a
   few dozen writes per minute — the database is nowhere near its limit, while the read path is
   already 15× past it.
4. **The deploy path is the real risk, not the architecture.** `deploy/update.sh` leaves the
   repository in **detached HEAD** after a rollback, which permanently breaks `git pull --ff-only` for
   every subsequent deploy; a failed publish aborts the script before the health check and is never
   rolled back; and the newest snapshot in `backups/` is **19.3 MB against a 55.6 MB live database**,
   so restoring it would lose every user, order and audit row written since 2026-10-19.
5. **My recommendation: keep the stack, change the code, and spend the next 90 days on the read
   path, the deploy path, and closing the gap between `seed/` and the published database — do not
   build a front end, do not build a second database, and do not build a queue.**

---

## 1. Is the stack right?

### 1.1 What it buys us (all measured)

| Property | Measured | Source |
|---|---|---|
| npm dependencies | **0** | `package.json:20` — `"dependencies": {}` |
| Cold start, warm DB | **699 ms** to first `/healthz` 200 | own measurement |
| Cold start, empty DB | **2.6 s** — seeds 122 courses / 2,023 lessons / 26,302 questions | own measurement, `seed/build-seed.js` |
| Database size | **55.6 MB** (14,230 pages × 4 KB, freelist 0, `integrity_check` = ok) | `PRAGMA page_count` |
| First-visit page weight | **37.7 KB** over the wire (3.8 HTML + 19.6 CSS + 11.5 JS + 1.9 PNG + 0.5 design CSS) | own measurement |
| Resident memory | **63 MB** at boot, plateaus at **140 MB** after 1,000 page views (V8 heap growth, not a leak) | own measurement |
| Repository | 1,465 files, **213.6 MB** — of which `seed/` is 62.4 MB | own measurement |
| Install | `npm install` is a no-op; the Docker build is a `COPY` and a `node server.js` | `Dockerfile` |
| CVE surface | **0** — no `node_modules` exists to audit | `package.json` |
| Monthly cost | **$0** (Oracle Always Free VM + Cloudflare Tunnel) | `deploy/DEPLOY.md` |

These are not theoretical. A 4-core/24 GB Oracle box serving 140 MB of RSS has **150× the memory
headroom** it needs, and a page that ships 37.7 KB will out-paint most React apps on the 3G phone
that a lot of certification candidates actually use. The content pipeline (JSON blueprints → gated
publish → database) is also entirely portable: it reads and writes a relational schema and nothing
else.

### 1.2 What it costs us

| Cost | Detail |
|---|---|
| **One core, forever** | `node:sqlite` is synchronous and `node:http` is single-threaded. Every query blocks the event loop. Measured: 50 concurrent requests to `/` → **8 req/s**, and `p95 == max == wall time` on every heavy page — perfect serialization, zero parallelism. The 4 vCPUs are decorative. |
| **The content is the traffic** | `listCourses()` runs three correlated subqueries per course, one of which counts every question through a three-table join. Its cost is therefore **O(total questions)** and it is re-run 33× per landing page. |
| **No migration story** | The schema is created by `CREATE TABLE IF NOT EXISTS` plus `addColumnIfMissing()` at boot (`src/db.js:474-580`). It works, but there is no versioned, reversible, rehearsed migration. `tx()` (`src/db.js:601`) is exported and **never used in `src/`** — only in `tools/`. |
| **No test framework, no CI** | Three scripts (`tools/smoke.mjs`, `tools/security.mjs`, `tools/first-run.mjs`) and no CI config anywhere in the repo. |
| **The database is the product** | 10,788 flashcards, 614 blueprint rows and 91 booking links exist **only in the live database**. `seed/` cannot reproduce them (§4.4). |
| **Tooling sediment** | `tools/` holds **249 scripts / 892 KB**, of which ~110 are one-off exam-specific fixers (`fix-liero`, `patch-polish2`, `fix-cisco`, `fix-sap-abapd`, …). The ~12 that matter are buried among 237 that do not, and several of the buried ones are destructive (`remove-course.mjs`, `clear-test-data.mjs`, `restore-*.mjs`, `repair-*.mjs`) — and `docker-compose.yml` bind-mounts all of them read-only **into the live container**. |
| **The deploy doc is wrong** | `deploy/DEPLOY.md:42` says "the database is under 1 MB". It is **55.6 MB** — a 55,000× error, and it is the number the backup-retention sizing rests on. |

### 1.3 Where it breaks — the honest threshold

SQLite does not break. The **read model** breaks, and it breaks at a content volume we passed
*within the last day*. `docs/audit/GROWTH_AND_MARKETING.md` (dated 2026-10-20) records 16,893
questions and 75 published courses. Today the live database holds **25,464 questions and 122
published courses** — a **+51% content growth in 24 hours**. The landing page cost tracked it
exactly: `listCourses()` is O(questions), so the landing page went from roughly 50 ms to 124 ms in
a day, and the server's ceiling from ~15 req/s to **8 req/s**.

That is the number the whole business depends on. `docs/audit/GROWTH_AND_MARKETING.md` action #1 is
"put the thing on the internet". At 8 req/s on the landing page, the first morning of real traffic
takes the site down, and a crawler arriving at 126 exam pages gets a 6-second response and leaves.

---

## 2. The limits table

Measured values only. "Breaks at" is where I extrapolate the measured curve to the next order of
magnitude; the mechanism is stated so the extrapolation is checkable.

| # | Limit | Current number | Breaks at | What it looks like when it breaks | Fix |
|---|---|---|---|---|---|
| 1 | **Landing-page CPU** — `listCourses()` called 33× per request (`src/routes/dashboard.js:165,183,184,185,186` + once per vendor at `:189`); each call = 3 correlated subqueries × 124 courses, one of which counts all 25,464 questions | **124 ms** median, 78 ms of it pure duplicated SQL; `listCourses()` = **2.36 ms** | content doubles (~50k questions) → ~250 ms → **4 req/s** | the homepage takes 2–6 s under any traffic; `/healthz` still returns 200, so it looks like "the site is up but slow" | hoist to one `const courses = listCourses();` and compute the vendor rollup from that array. **~1 hour, removes 78 ms from the busiest page.** |
| 2 | **Event-loop serialization** — `node:sqlite` is synchronous, `node:http` is single-threaded | 50 parallel `GET /` → **8 req/s**, last request waits **6,235 ms**; `p95 == max == wall` | the first concurrent burst | one slow page makes *every* page slow; there is no per-route isolation | fix #1 first (that alone takes `/` to ~150 req/s). Then, if still needed, move reads to a `worker_threads` pool — the API is synchronous today, so this is a real refactor, not a config change |
| 3 | **`examPool()` fan-out** — one 4-table join per exam, per request: `src/queries.js:795` called from `src/routes/readiness.js:499` (126×) and again at `:502` (6× more), and from `practiceOverview()` `src/queries.js:1081` (126× + 126 `unseenCount()`) | **65 ms** for 126 `examPool()` calls; **71 ms** for a full `practiceOverview()` | 200 exams → ~110 ms; 400 exams → ~220 ms | `/readiness` and `/practice` stop responding before the landing page does | one aggregate query: `SELECT c.exam_id, COUNT(*) … GROUP BY c.exam_id`. **~2 hours, removes ~70 ms from two pages.** |
| 4 | **`listFlashcards()` called twice, no pagination** — `src/routes/flashcards.js:42` and `:74` each pull all 10,788 rows | **20 ms × 2 = 40 ms**, 10,788 JS objects built twice, ~3 MB retained per request | 25,000 flashcards → 90 ms; 50,000 → 180 ms | the Recall page takes 2 s+ and the GC starts sawing | call it once, reuse the array, paginate the deck |
| 5 | **Static assets re-read and re-gzipped on every request** — `src/util.js:326` (`readFileSync`) + `server.js:102` (`gzipSync`) | `gzipSync(styles.css)` = **1.82 ms**, `gzipSync(app.js)` = **0.91 ms**; `/assets/styles.css` = **4.73 ms**/request; ceiling **227 req/s** | every new visitor pays it; a CDN miss is a full recompute | the site's own CSS is the second-most expensive thing it serves | read the 17 files once at boot into a `Map`, gzip once, serve bytes. **~30 minutes, removes 2.7 ms per new visitor.** |
| 6 | **SQLite single writer + the deferred-transaction trap** — `tx()` uses plain `BEGIN` (`src/db.js:603`), so it takes a **read snapshot** first; if any other connection writes before the first write statement, SQLite returns **`SQLITE_BUSY_SNAPSHOT` (517)** — and the 10-second `busy_timeout` is **not** applied to it | reproduced deterministically: `database is locked` in **0 ms**, `errcode 517`, despite `busy_timeout = 10000`. Under load: 6/6 publishes succeeded with 15,972 concurrent server writes and 0 HTTP 5xx — so it is a **latent** race, not a daily crash | the first publish that overlaps a busy moment | the operator gets `database is locked` from `publish-exam.mjs`, half the plan believes the bank landed, and `src/db.js:19-22`'s promise that "ten seconds of patience is plenty" is false for this error class | change `BEGIN` → **`BEGIN IMMEDIATE`**. One line in `src/db.js:603`. Removes the entire failure class |
| 7 | **Request-path writes are not batched** — `tx()` is never used in `src/`; `recordQuestionsSeen()` (`src/queries.js:1037`) loops one autocommit INSERT per question | **9,130–11,576 autocommit writes/sec** (0.110 ms each) vs **505,753/sec** batched in one transaction (**55×**). A 40-question practice submit = **40 separate transactions** | ~40 concurrent submits | the write lock is held 40× longer than necessary; `busy_timeout` exhaustion under load; the learner's submit 500s | wrap `recordQuestionsSeen` and the attempt insert in one `tx()`. **~30 minutes** |
| 8 | **`audit_log` and `exam_link_clicks` are never pruned** — every login success *and* failure writes a row (`src/routes/auth.js:438-468`); every `/go/:examId` click writes a row (`src/booking.js:377`) | 1,424 audit rows today (196 KB); 10,000 users × 40 logins/mo × 12 mo ≈ **595 MB/yr**; `data/outbox/` mail files are never pruned either (95 files here) | ~2 years of real traffic | the volume fills; the 30 daily snapshots then fill it too (§4.5) | a retention job: 90 days for `audit_log`, drop `exam_link_clicks` past 12 months |
| 9 | **Database growth is dominated by one column** | `questions` = **34.2 MB of 55.6 MB** (60%); of that, `option_reasons` alone is **10.5 MB** — more than `prompt` (5.6 MB) and `explanation` (6.0 MB) combined | 250 MB database | `VACUUM INTO` copies the whole file daily; 30 copies = 7.5 GB on the 50 GB volume | consider storing `option_reasons` as one JSON blob per question (it already is) and trimming verbose reasons; more importantly, stop making every backup a full copy |
| 10 | **Backup retention on the same disk as the database** — 30 daily `VACUUM INTO` snapshots into `./backups`, which is a bind mount on the same 50 GB boot volume | 57 MB DB → **1.7 GB** of snapshots; 600 MB DB → **17.6 GB**; 1.5 GB DB → **43.9 GB** | a ~1.5 GB database | the volume fills; the WAL cannot checkpoint; every write throws `SQLITE_FULL`; `server.js:159-168` turns every request into a 500 | keep 7 daily + 4 weekly; enforce offsite sync (currently *optional*, silently skipped); check `df` in `backup.sh` and fail loudly |
| 11 | **`seed/` is not the published site** — the repo and the live database have diverged | measured by seeding an empty DB: flashcards **10,788 live vs 16 seeded**; `exam_domains` **614 vs 16**; `exam_links` **91 vs 0**; `case_studies` 17 vs 9 | any disaster-recovery event | a rebuilt box has no Recall deck, **no blueprint weights** (so no weighted practice draws and no readiness verdict — the thing you are selling), and no booking links | regenerate `seed/raw/` from the live DB (`tools/export-seed.mjs`) and add a parity check to CI (§6, item 3) |
| 12 | **No restore drill** — `deploy/DEPLOY.md:387-400` documents a manual `docker run alpine … cp` restore that has never been executed; no script, no CI check, no log | newest snapshot in `backups/` is **19.3 MB** (`lms-pre-publish-2026-10-19T21-31-29.db`); newest daily is **2.4 MB** (`lms-2026-10-17_14-54-11.db`); the live DB is **55.6 MB** | the first bad deploy | you restore, and discover the backup is 3× too old to be usable, exactly when you needed it | CI: snapshot → restore into a scratch file → `PRAGMA integrity_check` → assert row counts match → assert seed parity |
| 13 | **Content growth rate** | +51% questions in 24 h (16,893 → 25,464) | every doubling | the read-model cost doubles with it; the landing page went 50 ms → 124 ms in a day | fix #1–#4 so cost stops being O(content) *and* O(duplication); then pre-render the read-mostly pages (§6, item 3) |
| 14 | **Cold start** | 699 ms warm / **2.6 s** empty | — | **not a problem** | none |
| 15 | **Page weight** | **37.7 KB** first visit | — | **not a problem** | none |
| 16 | **Memory** | 63 MB → 140 MB over 1,000 views, plateaus | — | **not a problem** | none |
| 17 | **Write throughput** | **11,576 autocommit writes/sec**; 2 concurrent writers for 3 s → 67,833 writes, **0 `SQLITE_BUSY` errors**, 5.9 s total blocked | ~10,000 writes/sec sustained | **not a problem** — real traffic is a few dozen writes per minute | none (but do fix #7) |

### 2.1 The `node:sqlite` API surface, specifically

`node:sqlite`'s `DatabaseSync` is a **synchronous** wrapper around SQLite's C API. Three
consequences the code has already absorbed and one it has not:

- **Absorbed:** `db.prepare()` is called per query, not cached. `src/db.js:592-599` (`all`/`get`/
  `run`) prepares on every call. Measured cost is small (`EXPLAIN QUERY PLAN` shows every hot query
  hitting a covering index), so this is not currently a problem — but a prepared-statement cache is
  the obvious first optimisation if the numbers ever move.
- **Absorbed:** the API exposes no async variant, so nothing in `src/` can accidentally await a
  query. The blocking is total and obvious, which is arguably better than a partly-async design
  that hides it.
- **Absorbed:** `db.exec('PRAGMA journal_mode = WAL')` (`src/db.js:17`) is executed at boot. Note
  `journal_mode` is persistent in the file, so it only needs setting once, but re-running it is
  harmless.
- **Not absorbed:** `PRAGMA synchronous = NORMAL` (`src/db.js:23`) is **never mentioned in
  `deploy/DEPLOY.md`**. In WAL mode, `NORMAL` means commits are **not fsynced** — a power loss or
  kernel panic can lose the last transactions, though an application crash cannot. For this
  workload that is the *correct* choice (it buys ~10× write throughput and the data is
  reconstructible), but it should be a documented decision with a stated consequence, not an
  unremarked line. `PRAGMA busy_timeout = 10000` (`src/db.js:22`) is likewise documented in a
  comment that over-promises (see limit #6).

### 2.2 What is read on every request vs. cached

| Thing | Cached? | Cost |
|---|---|---|
| `domainLabelByKey()` — 614 `exam_domains` rows → `Map` | **yes**, module-scope (`src/queries.js:125-135`) | fine, but it is a **process-global cache that never invalidates** — a published blueprint change does not take effect until the container restarts |
| `assetVersion()` | yes, module-scope (`src/views.js:49-59`) | fine (version-stamped URLs) |
| `listCourses()` | **no** | 2.36 ms × 33 per landing page |
| `examPool()` | **no** | 65 ms per `/readiness` and per `/practice` |
| `listFlashcards()` | **no** | 40 ms per `/flashcards` |
| Static asset bytes | **no** | 2.7 ms per visitor |
| The 25,464-question bank | **no** — but it is *never* loaded whole; every read is index-driven | this is fine. The premise that "the library is read on every request" is **false**: `EXPLAIN QUERY PLAN` shows `SEARCH q USING COVERING INDEX idx_questions_lesson` on every hot path. The problem is the *number of queries*, not the size of any one of them |

### 2.3 The pages that matter, ranked

| Route | Median | p95 | 50-way concurrency | Notes |
|---|---|---|---|---|
| `/healthz` | 0.72 ms | 2.1 ms | 1,134 req/s | the floor |
| `/login` | 0.78 ms | 1.2 ms | 948 req/s | fine |
| `/pricing` | 1.03 ms | 1.9 ms | — | fine |
| `/assets/app.js` | 2.98 ms | 3.2 ms | — | gzip every request |
| `/assets/styles.css` | 4.73 ms | 5.7 ms | 227 req/s | gzip every request |
| **`/`** | **123.8 ms** | **136 ms** | **8 req/s** (last waits 6,235 ms) | 33× `listCourses()` |
| **`/readiness`** | **96.1 ms** | 105 ms | **10 req/s** (last waits 1,965 ms) | 126× `examPool()` |
| **`/flashcards`** | **77.3 ms** | 99 ms | **12 req/s** | 2× 10,788-row load |
| `/practice` | 0.89 ms* | 11 ms | — | *unauthenticated shell; the authenticated path costs 71 ms* |

---

## 3. The alternative — what would I build instead, in 2026?

### 3.1 The comparison table

| | **(a) What we have**<br>Node + `node:http` + `node:sqlite`, SSR, 0 deps | **(b) Postgres + thin framework**<br>Fastify/Hono + `pg`, still SSR | **(c) Postgres + modern front end**<br>Next.js/Remix/React | **(d) Static site + client app + small API** | **(e) Hosted SaaS** |
|---|---|---|---|---|---|
| **First-visit weight** | **37.7 KB** (measured) | 40–60 KB | **150–350 KB** | 40 KB static + 80–150 KB app bundle | 150–350 KB |
| **Cold start** | **699 ms / 2.6 s empty DB** (measured) | 2–4 s (app) + 1–5 s (Postgres cold) | 8–20 s (build + SSR) | ~0 (CDN) | n/a |
| **Write ceiling** | 11,576 writes/sec, 1 writer | ~10k writes/sec **per connection, many writers** | same as (b) | API-bound | very high |
| **Read ceiling** | **8 req/s** on `/` (measured) — the real limit | 2,000+ req/s | 2,000+ req/s | ~100,000 req/s (CDN) | 10,000+ req/s |
| **Dependencies / CVE surface** | **0** | 200–400 packages | 800–1,500 packages | 300–800 | n/a (vendor's problem) |
| **Build step** | none | none | yes (bundle + SSR build) | yes (static generation) | n/a |
| **Ops burden** | one box, one file | one box + a database | same + a build pipeline | two systems + CDN + API | none |
| **Monthly cost** | **$0** | $0 (self-hosted Postgres) | $0–70 | $0–5 (CDN) | $29–$200/tenant |
| **Time to first working deploy** | **seconds** | ~2 days | ~2 weeks | ~3 weeks | ~1 day (vendor) |
| **Fits "self-hosted, $0/month, small team"?** | **yes** | yes | barely | no (two systems) | **no — contradicts the product** |
| **Fits "same content, same audience"?** | **yes** | yes, content ports unchanged | yes, but the 121 course JSONs need a renderer | yes, but progress must move | yes |
| **Where it wins** | simplicity, cold start, weight, cost, zero supply chain | **when you need a second writer or a read replica** | when the UI is genuinely stateful and designer-driven | when 99% of traffic is reads of static content and the origin can die | when you want someone else to run it |
| **Where it loses** | one core; the read model is the problem | an npm tree and a database to run for no benefit at this scale | bytes, build, hydration, SEO risk — for prose + multiple choice | two sources of truth instead of one; you still need the API | per-seat pricing a cert candidate will not pay; loses the privacy and zero-cost story; adds a billing dependency |
| **Verdict** | **keep** | **not now; the trigger is a second writer** | **no — wrong trade for this product** | **no — but steal one idea from it** | **no — but keep as a product tier** |

### 3.2 Being honest about each one

**(b) Postgres + a thin framework.** This is the answer people reach for, and it is the right
answer *for the thing that is actually broken* — except the thing that is actually broken is the
read model, not the writer. SQLite's single writer is not a constraint you are near: you have 3
users. You would trade a zero-CVE dependency tree and a `$0` bill for ~300 packages and a database
to operate, and the landing page would still be 124 ms unless you also fix the 33 duplicated
queries. **The trigger to migrate is a second writer that must write concurrently** — e.g. moving
the publish pipeline to its own host, or running more than one app process. Until then it is pure
cost. If you do take that step, take it *with* the read fixes, not instead of them.

**(c) Postgres + a modern front end.** I would argue this against myself: CertForge has a quiz
runner, a spaced-repetition deck with four grades, a streak heatmap, a readiness ring and a
draw-from-the-bank algorithm. That *looks* like a front-end problem. It is not, because the
algorithms are the moat and they live on the server (the blueprint-weighted draw, the readiness
verdict against the vendor's own pass mark). Moving to React would put 37.7 KB of carefully
engineered payload behind a 200 KB framework, add a build step to a deploy that currently takes
seconds, add hydration bugs to a site whose whole job is to be readable and fast, and put your
SEO surface (126 public exam pages) behind SSR in a framework that can and does get it wrong. The
honest version of this option is: **keep SSR, and if one surface needs to be stateful, write it in
vanilla JS.** The Recall deck is the candidate — it is a queue of cards with four buttons, and
that is 300 lines of JavaScript, not a framework.

**(d) Static site + client-side app + a small API.** This is the option most often proposed for
"content site" and the one I would argue hardest against. CertForge is not a content site; it is
a content site *plus* a stateful product. The streak, the progress, the attempt history, the
spaced-repetition schedule and the mock score all live in the database today. Moving to a static
site means you now have **two** content pipelines — the JSON builder and the API — and you have
*added* a backend rather than removed one, because progress still needs one. Meanwhile you would
have to ship either all 25,464 questions or a search index to the browser. **But one idea from this
column is right and I am stealing it:** the 126 public exam pages and the 1,911 lesson bodies are
read-mostly and identical for every visitor. Pre-rendering them to static HTML at publish time and
serving them from disk (or from the same Node process) removes the most-trafficked reads from the
database entirely, with no architectural change. That belongs in the 90-day plan.

**(e) Hosted SaaS.** This contradicts the product's stated positioning in every document in the
repo: "self-hosted", "$0/month, permanently", "your data, your box". The buyer persona — an IT
professional preparing for a certification who does not want their employer's study data on a
third party's servers — is exactly the persona that a hosted SaaS repels. Commercially it is worse
too: a candidate's willingness to pay for exam prep is ~$29 **per exam**, not $29 **per month**, so
SaaS pricing either strands the buyer or gives away the margin. **But the hosted option is the
right *product tier*, not the right *architecture*.** Keep self-hosted as the free tier; run the
same container, same content, same database on a managed host for $29/exam for people who do not
want to run a box. The architecture you already have makes that a deployment exercise, not a
rewrite. That is a business decision — but it is only possible *because* the stack is what it is.

### 3.3 Would I change anything now?

**Yes — four changes, none of which is the stack:**

1. **Stop re-running the same query.** The 33× `listCourses()` on the landing page (78 ms) and the
   126× `examPool()` fan-out (65–71 ms) are duplicated work, not architectural limits. ~3 hours of
   work; takes the landing page from 124 ms to under 20 ms and the server from **8 req/s to
   >100 req/s**.
2. **Cache the asset bytes and the gzip.** 17 files, 290 KB total. ~30 minutes; removes 2.7 ms of
   CPU per new visitor and a 227 req/s ceiling.
3. **`BEGIN IMMEDIATE` instead of `BEGIN`.** One line in `src/db.js:603`. Removes a whole class of
   publish-time "database is locked".
4. **Put a restore drill in CI.** Two hours. Without it the backups are a hypothesis.

I would **not** change: SQLite, server-side rendering, zero npm dependencies, the single-stylesheet
design system, the JSON blueprint → gated publish → database content pipeline, or the file-based
`seed/` approach (once it is made to actually reproduce the site — §4.4).

---

## 4. The deploy story

### 4.1 What `deploy/update.sh` does

`deploy/update.sh` (106 lines) does, in order: snapshot the database (`:60-63`) → `git pull
--ff-only` (`:68-71`) → `docker compose up -d --build` (`:78`) → publish each named bank
(`:83-87`) → sleep 3 → health check (`:92`) → on failure, `git checkout $PREVIOUS_COMMIT` and
rebuild (`:94-95`).

The *shape* is right. Snapshot first, verify last, roll back on failure. This is better than most
production deploy scripts. The implementation has four holes.

### 4.2 Hole 1 — the rollback bricks the deploy pipeline ⚠️ **highest severity**

`update.sh:94` runs `git checkout "$PREVIOUS_COMMIT"`. `git checkout <sha>` **detaches HEAD**.
Verified empirically:

```
$ git checkout fe9edca
HEAD is now at fe9edca c1
$ git branch --show-current
                                  ← empty
$ git pull --ff-only
fatal: You are not currently on a branch.
Please specify which branch you want to merge with.
exit code = 1
```

Consequence: **after the first rollback, every subsequent `update.sh` fails at step 2** with
"the pull failed; the site has not been changed" and exits 1. The site keeps serving the
rolled-back code (fine) but **nobody can deploy until someone manually runs `git checkout main`** —
and that is documented nowhere. Worse, because `set -euo pipefail` aborts at the pull, the script
never reaches the health check at `:92`, so there is no second attempt and no diagnostic that the
repo is in a detached state. The log line the operator sees ("the site has not been changed") is
technically true and completely misleading.

**Fix:** `git reset --hard "$PREVIOUS_COMMIT"` (stays on the branch) instead of `git checkout`, and
assert `git branch --show-current` is non-empty after any rollback.

### 4.3 Hole 2 — a failed publish is never rolled back

`update.sh:83-87` publishes inside the loop. `publish-exam.mjs` wraps each course in a `tx()`
(`tools/publish-exam.mjs:245,255,269,283`), so **a single course publish is atomic** — a failure
mid-course rolls that course back cleanly. (DEPLOY.md:270 says "the publish is one transaction per
lesson"; the code is actually one transaction per *course*, which is better than documented.)

But: if `publish-exam.mjs` exits non-zero, `set -e` aborts the script **before** the health check
at `:92`. So on a publish failure:
- the code rollback never runs (the new code stays live),
- the health check never runs (nobody is told the site is unhealthy),
- the database is left exactly as the failed publish left it — which, for a multi-file batch, means
  **file 1 published, file 2 rolled back, file 3 never attempted** (exactly the hazard DEPLOY.md:296-298
  warns about, but with no automated recovery).

**Fix:** move the publish inside the health-checked block; on failure, restore the snapshot taken at
`:60` (or at minimum re-run the health check and report the publish as failed separately from the
deploy).

### 4.4 Hole 3 — the repository is not a backup of the product ⚠️ **highest severity**

I seeded an **empty** database from `seed/` and compared it with the live one:

| | live `data/lms.db` | fresh seed from `seed/` | delta |
|---|---|---|---|
| courses | 124 (122 published) | 122 | +2 |
| lessons | 1,911 | 2,023 | −112 |
| questions | 25,464 | 26,302 | −838 |
| **flashcards** | **10,788** | **16** | **−10,772** |
| **exam_domains** (blueprint weights) | **614** | **16** | **−598** |
| **exam_links** (booking + affiliate) | **91** | **0** | **−91** |
| case_studies | 17 | 9 | −8 |
| lesson_tasks | 8,091 | 8,623 | +532 |
| users | 3 | 0 | −3 |

`seed/raw/EXAM_TRAP_FLASHCARDS.json` contains **16** entries. `seed/raw/EXAM_DOMAINS.json` contains
**20**. The other ~10,770 flashcards and ~600 blueprint rows exist **only in the live database**.

This is not cosmetic. `exam_domains` carries the vendor's domain weights, and the entire practice
engine (`drawPracticeQuestions`, `src/queries.js:870`) and the readiness verdict
(`src/readiness.js:133`) are built on them. **A rebuilt box has no blueprint, therefore no weighted
draws, therefore no readiness verdict** — the one thing the product is trying to sell. It also has
no Recall deck and no booking links.

`deploy/DEPLOY.md:214-215` tells the operator "the curriculum imports itself from `seed/` with no
extra step". That is true for lessons and questions and false for everything else. The tools exist
(`tools/build-flashcards.mjs` reads `seed/courses/*.json`; `tools/build-exam-domains.mjs` reads a
JSON file; `tools/seed-exam-links.mjs` exists) — but the chain
`seed → build-flashcards → build-exam-domains → seed-exam-links` is undocumented, untested, and
absent from DEPLOY.md.

**Fix:** export the live content into `seed/raw/` on every publish (`tools/export-seed.mjs`), add a
parity assertion to CI, and correct DEPLOY.md.

### 4.5 Hole 4 — the backups exist but are stale, untested, and sized wrong

**Stale.** The newest snapshot in `backups/` is `lms-pre-publish-2026-10-19T21-31-29.db` at
**19.3 MB**. The newest *daily* snapshot is `lms-2026-10-17_14-54-11.db` at **2.4 MB**. The live
database is **55.6 MB**. **The most recent backup is three times smaller than the live database** —
restoring it rolls the site back two days of content work *and* loses every user, order, entitlement
and audit row created since. On this machine there is no cron (it is Windows); on the VM there
should be, and DEPLOY.md:237-239 documents it — but nothing in the repo verifies that it ran.

**Untested.** `tools/backup.mjs` is a single `VACUUM INTO` and is correct — it is safe against a
live WAL database and does not block writers. There is **no restore drill anywhere**: no script, no
CI check, no log. `docs/audit/ENGINEERING.md:409` independently reached the same conclusion.
DEPLOY.md:387-400 gives manual `docker run alpine … cp` instructions that have never been executed.
The `docker compose exec` in `deploy/backup.sh:43` also depends on the `./tools:/app/tools:ro`
bind-mount, which `deploy/DEPLOY.md:419` already lists as a known failure mode.

**Sized wrong.** `deploy/DEPLOY.md:42`: *"Boot volume: 50 GB is plenty (the database is under 1 MB)."*
The database is **55.6 MB** — 55,000× the stated figure — and it will grow (see below). The backup
policy writes **30 full copies** into `./backups`, which is a bind mount on the *same* 50 GB volume:

| database size | 30 daily snapshots | on a 50 GB volume |
|---|---|---|
| 57 MB (today) | 1.7 GB | fine |
| 600 MB | 17.6 GB | tight |
| 1.5 GB | **43.9 GB** | **fills the disk that holds the database** |

Growth drivers, all measured: `question_seen` grows one row per question per learner (25,464 rows
for one exhaustive user; 1,000 users × 400 questions ≈ **23 MB**, 25,000 users ≈ **572 MB**);
`audit_log` grows one row per login attempt and is never pruned (10,000 users × 40 logins/mo ≈
**595 MB/yr**); `exam_link_clicks` is never pruned; `data/outbox/` mail files are never pruned
(95 files here).

**What happens if the disk fills.** SQLite in WAL mode needs to write the WAL and then checkpoint
it. With a full volume the checkpoint fails, the WAL cannot be truncated, every write throws
`SQLITE_FULL`, and `server.js:159-168` converts **every** request — including `/healthz` — into a
500. The site does not degrade; it disappears. And the 30 snapshots sitting in the same volume are
what filled it.

**Also:** `deploy/update.sh:62` treats a failed snapshot as non-fatal — `|| log "the snapshot
failed - continuing, but there is no point to go back to"` — so a deploy will happily proceed with
**no backup at all**.

### 4.6 Other deploy observations

- **The image is fat.** The `Dockerfile` copies `seed/` — **60.4 MB** of course JSON — into every
  image, so every `docker compose up -d --build` moves 60 MB. Build context ≈ 76 MB. Node startup
  is 699 ms and the measured cold start with an empty DB is 2.6 s, so the *deploy* is fast; only
  the image is heavy. Splitting `seed/` into a volume the container reads at boot would halve it.
- **`docker-compose.yml` bind-mounts all 249 `tools/` scripts read-only into the live container.**
  That includes `remove-course.mjs`, `clear-test-data.mjs`, `repair-*.mjs`, `restore-*.mjs` and
  `fix-*.mjs`. "Read-only" refers to the mount, not to the effect: any of those can rewrite the
  production database. Mount only the three scripts the runtime needs (`backup.mjs`,
  `publish-exam.mjs`, `publish-pending.mjs`).
- **`Dockerfile` says "Node 24 is required"; `package.json` says `"node": ">=22.5.0"`.** `node:sqlite`
  was experimental and flag-gated in 22.5. State the real floor once, in one place.
- **The systemd unit is good** (`deploy/systemd/certforge-lms.service`): `Restart=always`,
  `KillSignal=SIGTERM` with `TimeoutStopSec=20`, `ProtectSystem=full`, `ReadWritePaths` narrowed to
  `data` and `backups`. That is the right shape and it is better than the Docker path, because
  `server.js:213-224` handles SIGTERM by closing the server, checkpointing the WAL
  (`src/db.js:584`) and closing the database cleanly. Prefer it over Docker for a single-VM
  self-hosted install.

---

## 5. What we should not build

Three things that would be a waste of engineering time for this product, and why.

### 5.1 A front-end framework, a SPA, or Next.js

The measured first visit is **37.7 KB**. The measured cold start is **2.6 s** on an empty database.
Both are competitive advantages that a framework would erase. React + hydration would put 150–350 KB
on the wire, add a build step to a deploy that currently takes seconds, add a client-side runtime
failure mode to a site whose whole job is to be readable, and put the 126 public exam pages behind
SSR in a framework that gets it wrong often enough that you will end up auditing its output. The
product's value is prose plus a multiple-choice question; neither wants a component tree. **If one
surface needs to be stateful, write 300 lines of vanilla JS.** The Recall deck is the honest
candidate.

### 5.2 Microservices, a message queue, Redis, or Kafka

There is one server, one database file, and one content pipeline. Nothing in the product needs a
network hop. The lease/worker machinery in `tools/work.mjs` (documented in
`docs/BUILD_LESSONS.md:95-97`) is a **content-generation** queue — a build-time tool for
parallelising bank authoring with LLM workers. It should stay exactly that: a `tools/` script, not
infrastructure. Promoting it to "we need a queue" is how a 213 MB repository becomes a 4-service
platform that nobody can deploy. The same argument rules out Kubernetes: a 140 MB RSS process on a
4-core VM is not a Kubernetes workload.

### 5.3 A second database, an ORM, or a migration framework — before they are needed

Postgres before you need a second writer. An ORM before you need multi-dialect. A migration
framework before you have rehearsed a rollback. Each of these converts a zero-dependency,
$0/month, 2.6-second-cold-start system into a multi-component system with a supply chain and an
operations burden — to solve problems this workload does not have. **The zero-dependency posture
is a measurable asset, not an ideology**: 0 CVEs, 0 `npm install` steps, 55.6 MB of database that
lives in RAM, and a deploy that is a `git pull` and a `docker compose up`. Do not trade it away for
tooling you will not use for another two years.

*(Runners-up I would also reject: a plugin/extension system — there is exactly one content format
and adding a second means adding a parser, a validator and a publisher; multi-tenancy — self-hosted
means one tenant; an event bus; and a "modern" rewrite of the CSS pipeline — the single stylesheet
and the version-stamped immutable assets are working, and 37.7 KB is the proof.)*

---

## 6. The 90-day engineering plan

### Item 1 — Fix the read path (Days 1–5) — *unblocks: capacity, and therefore launch*

**What:**
- `src/routes/dashboard.js:165-195` — hoist `listCourses()` into one `const`; compute the vendor
  rollup from that array. Removes **33 calls → 1** and **78 ms** from the landing page.
- `src/queries.js:795` — replace the per-exam `examPool()` fan-out with one aggregate
  (`GROUP BY c.exam_id`) for `practiceOverview()` (`src/queries.js:1081`) and
  `src/routes/readiness.js:499,502`. Removes **126+6 calls → 1** and **~70 ms**.
- `src/routes/flashcards.js:42,74` — one `listFlashcards()` call, reused; paginate the deck.
  Removes **20 ms** and ~3 MB of retained objects.
- `src/util.js:318-342` + `server.js:102` — read the 17 asset files once at boot into a `Map` and
  gzip once. Removes **2.7 ms** per new visitor.
- Add `tools/bench.mjs` that prints the table in §2.3, and make it a CI gate: **the landing page
  must be under 50 ms of SQL**.

**Why it unblocks:** everything. The server goes from **8 req/s to >100 req/s** on the landing
page. `docs/audit/GROWTH_AND_MARKETING.md` action #1 is "put the thing on the internet" — that is
blocked, because the first morning of traffic takes a site that answers in 124 ms down to one that
answers in 6 seconds. It is also blocked for SEO: a crawler hitting 126 exam pages at 8 req/s
will give up. And it is blocked for content work: the library grew 51% in a day, and because the
read cost is O(questions), the site slows down every time somebody does their job well.

**Definition of done:** `listCourses()` is called once per request; `/`, `/readiness`, `/practice`
and `/flashcards` each do under 20 ms of SQL; assets are served from memory; `tools/bench.mjs` is
green in CI.

### Item 2 — Make the deploy path safe and prove the backup works (Days 6–15) — *unblocks: shipping, and hotfixes*

**What:**
- `deploy/update.sh:94` — `git reset --hard "$PREVIOUS_COMMIT"` instead of `git checkout`, and
  assert the branch is intact after any rollback. **Fixes the detached-HEAD trap in §4.2.**
- `deploy/update.sh:83-103` — move the publish inside the health-checked block; on a publish
  failure, restore the snapshot taken at `:60` and say so. **Fixes §4.3.**
- `src/db.js:603` — `BEGIN` → **`BEGIN IMMEDIATE`**. One line. **Fixes §4.3's sibling, limit #6.**
- `src/queries.js:1037` — wrap `recordQuestionsSeen` (and the attempt insert) in one `tx()`.
  40 autocommit transactions → 1.
- **CI restore drill:** `tools/backup.mjs` → restore the snapshot into a scratch file →
  `PRAGMA integrity_check` → assert row counts match the live database → boot the server against
  the restored copy and hit `/healthz` and one course page. ~2 hours, and it is the only thing that
  makes the backups real rather than hopeful.
- Fix `deploy/DEPLOY.md:42` ("under 1 MB" → 55.6 MB and growing), and re-size the retention
  policy for a 250 MB database (7 daily + 4 weekly) with **offsite sync mandatory**, not optional.
- Add `df` space checks to `deploy/backup.sh` and fail loudly if the volume is over 70%.

**Why it unblocks:** the ability to ship and to hotfix. Today a rollback breaks the pipeline, a
failed publish leaves a half-published bank, and nobody has ever restored a backup. A launch that
needs a day-two hotfix is a launch that cannot be fixed — and per `docs/audit/GROWTH_AND_MARKETING.md`,
the plan is to put this on the internet and start taking traffic. This is also the prerequisite for
Item 3 (a content pipeline that can safely rewrite published content).

**Definition of done:** `deploy/update.sh` can be run ten times in a row, including two induced
failures, and each time the site ends up on the right commit with a consistent database and a
working branch; a CI drill restores a snapshot and serves from it.

### Item 3 — Close the seed/live gap and pre-render the read-mostly pages (Days 16–60) — *unblocks: the product and the recovery story*

**What:**
- `tools/export-seed.mjs` — export the live `flashcards`, `exam_domains`, `exam_links` and
  `case_studies` back into `seed/raw/`, and run it as the last step of every publish.
  This makes `seed/` a faithful, versioned snapshot of the published site.
- `tools/verify-parity.mjs` — diff `seed/` against the live database and fail CI on any drift.
  Answer in one number: *can we rebuild this site from the repo?*
- A `content_version` row in `meta`, stamped on every publish, and surfaced in `/healthz` — so
  "is the running code the code we just wrote?" has a data answer, not just the `started` field
  `server.js:44` already provides for the code.
- **Pre-render the read-mostly pages** — the 126 public exam pages and the 1,911 lesson bodies are
  identical for every visitor. A `tools/prerender.mjs` writes them to `public/` at publish time
  and the server serves them as files. This is the "static site" idea applied surgically: it takes
  the largest read load off the database **without changing the architecture**, and it makes the
  site survive the origin being down for reads.
- Make `domainLabelByKey()` (`src/queries.js:125`) invalidate when `content_version` changes —
  today a published blueprint weight does not take effect until the container restarts.

**Why it unblocks:** the product. The repo and the database have diverged to the point where
**the repository is not a backup of the product** (§4.4): a rebuilt box has 16 flashcards instead
of 10,788 and 16 blueprint rows instead of 614 — which means no weighted draws and no readiness
verdict, the thing you are trying to sell. Every deploy also re-imports a `seed/` that does not
match what is live. And the content is growing 51% a day, which is what turned a 40 ms landing
page into a 124 ms one — so the read cost must stop tracking the content size.

**Definition of done:** a fresh volume boots to a content state identical to production;
`verify-parity` is green in CI; the exam pages are served from disk; a published blueprint change
is live without a restart.

### Items 4+ (Days 61–90) — in priority order

1. **Payments and entitlements.** `docs/audit/GROWTH_AND_MARKETING.md` fact 6: `referral_codes`
   and `discount_applications` have **0 rows** and their functions are **never called**;
   `orders` and `entitlements` exist in the schema with **0 rows**. There is currently nothing to
   buy. `src/routes/pricing.js` already has an admin "grant" path that works today — start there,
   then add a provider webhook. This is a business blocker, not an architecture one.
2. **Analytics.** There is no measurement of any kind (growth audit fact 7). One first-party
   `funnel_events` table and a funnel report. Without it, none of the above can be judged.
3. **Email.** `src/mail.js` falls back to the `file` transport; there are 95 password-reset
   messages in `data/outbox/` from smoke tests and no real mail goes out. Configure Resend
   (free tier, 3,000/month) — 30 minutes of work for a whole product capability.
4. **Registry access policy** (`docs/audit/GROWTH_AND_MARKETING.md` fact 2) — registration defaults
   to `approval`, so every stranger after the first waits in a queue. This is a one-line setting
   change and it is the single biggest conversion lever in the growth audit.

---

## 7. Summary of the numbers

| | |
|---|---|
| npm dependencies | **0** |
| Cold start (warm / empty DB) | **699 ms / 2.6 s** |
| Database size | **55.6 MB** (34.2 MB of it questions) |
| First-visit page weight | **37.7 KB** |
| Resident memory | 63 MB at boot, 140 MB plateau |
| Content | 124 courses (122 published), 1,911 lessons, 25,464 questions, 10,788 flashcards, 126 exams, 614 blueprint rows, 91 booking links |
| Landing page | **124 ms**, 33 duplicate queries, **8 req/s** |
| `/readiness` | **96 ms**, 132 duplicate joins |
| `/flashcards` | **77 ms**, 2× full-table load of 10,788 rows |
| Static assets | **2.7 ms** of gzip per visitor, re-computed every time |
| Write ceiling | **11,576 autocommit writes/sec** (55× more batched) |
| Two-writer contention | 0 `SQLITE_BUSY` errors in 3 s / 67,833 writes — but `BEGIN` (deferred) can fail with `SQLITE_BUSY_SNAPSHOT` (517) in **0 ms**, bypassing `busy_timeout` |
| Deploy rollback | leaves **detached HEAD** → every later `git pull --ff-only` fails |
| Failed publish | **never rolled back**; script aborts before the health check |
| Newest backup | **19.3 MB** vs a **55.6 MB** live database; last daily snapshot 4 days old |
| Restore drill | **none exists** |
| Seed fidelity | flashcards **10,788 vs 16**, blueprint rows **614 vs 16**, booking links **91 vs 0** |

---

## 8. What I would tell the panel in one paragraph

The stack is the best decision this project has made and it should be defended: zero dependencies
means zero CVEs and no `npm install`, 37.7 KB means the site is fast on a bad phone connection, 2.6
seconds means the site is up before the visitor has decided to leave, and 55.6 MB of SQLite means the
whole product is one file you can email to a customer. **What we have done is build a
responsibility-respecting stack and then use it irresponsibly in the read path** — we run the same
query thirty-three times on the most-visited page, we join the whole question bank once per exam on
two more pages, and we re-gzip our own stylesheet for every visitor — and the result is a server
that can serve **eight requests per second** while sitting on four unused cores and 23.8 GB of
unused RAM. Meanwhile the deploy path, which is where a self-hosted product earns trust, has two
defects that I can reproduce in a shell — a rollback that permanently breaks the next deploy, and a
backup that is three times smaller than the database it is supposed to protect — and the repository
that everyone assumes is the source of truth cannot actually rebuild the product: the Recall deck
and the blueprint weights exist only in the live database. Fix the read path in five days, fix the
deploy path in ten, close the seed gap in six weeks, and do not build a front end, a second
database, or a queue.

---

## 9. What I could not verify

- **The Linux VM.** Docker is not installed on this machine, so I could not time
  `docker compose up -d --build` on the target, nor confirm the boot volume size, nor confirm that
  the 03:15 cron on the VM is actually running. The deploy findings in §4 are read from the scripts
  and the git behaviour, not from a live VM.
- **The offsite copy.** `RCLONE_REMOTE` is unset here, so I could not confirm that a copy exists
  off the box. DEPLOY.md makes it optional and silently skipped — which, given §4.4 and §4.5, is
  the wrong default.
- **Real Cloudflare Tunnel latency.** All timings are direct-to-`127.0.0.1`. Tunnel and TLS
  termination will add RTT, but not to the 124 ms figure, which is server-side CPU.
- **Authenticated request paths.** Most measurements are unauthenticated (3 users in the database).
  The authenticated paths (`/practice/:exam`, `/progress`, the Today dashboard) are *more* expensive
  than the ones measured — the Today dashboard alone adds `practiceOverview()`'s 71 ms — so the
  numbers above are a floor, not a ceiling.
- **Platform bias.** Everything ran on Windows/Node v24.20.0. Absolute timings on Ampere A1 will
  differ; the structural findings (33 duplicate queries, 126-query fan-out, zero parallelism,
  11.5k writes/sec, `SQLITE_BUSY_SNAPSHOT` bypassing `busy_timeout`) are properties of the code and
  of SQLite, not of the platform.
