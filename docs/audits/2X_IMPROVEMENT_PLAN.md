# CertForge — the "everything 2×" research & improvement map

**Date:** 2026-11-10
**Method:** fresh full-project sweep (source, seed, deploy, audit history, live data read-only, tests) + dated market research (section 14). Everything below is either measured, file-referenced, or attributed. Claims marked **⚑Owner** need a product/business decision and were deliberately not implemented.

**Live evidence snapshot (read from `data/lms.db`, 2026-11-10):**

| Metric | Value |
| --- | --- |
| Courses (published) | 221 (219) |
| Lessons | 2,521 |
| Questions | 33,280 |
| Labs | 75 (2.9% of lessons) |
| Flashcards | ~2k+ (see /flashcards) |
| Users | 69 (≈all recent, seeded/test) |
| Enrollments | 72 |
| Quiz attempts | 16 |
| Orders / paid orders / revenue | 5 / 0 / $0 |
| `events` rows | 13 |
| Smoke / security | 120/120, 15/15 |

Two facts dominate: **we have a full product and no demand**, and **the engineering is in unusually good health for a zero-dependency solo build**. "2× everything" is not 2× features — it is fixing the demand/revenue side and compounding the retention flywheel, on top of a safe but brittle engineering base.

---

## 0. Executive verdict

CertForge today is a **finished restaurant with no street sign and no table turning**. The product is ~95% of what an exam-prep buyer needs (free learning, verdict-paid model, blueprint weighting, original questions, readiness scoring). The zeros are: demand (69 users), evidence of learning (16 quiz attempts), revenue ($0), and content density (labs cover 2.9% of lessons, 85 exams have no blueprint, 20 domains are guard-held).

The single biggest lever: **pick 3–5 flagship tracks and make them excellent**, then turn the funnel on. 221 thin-ish courses is breadth without depth; depth on 3–5 tracks is what converts and retains.

---

## 1. Business model & revenue — biggest 2× lever, currently 0×

**Measured:** 5 orders, 0 paid, $0 revenue, 0 referral redemptions (GROWTH.md, 2026-10-21), 1 affiliate-less `exam_links` fleet, and the referral cookie `lms_ref` is never set by any code path.

**Market gap certified by research (2026-11):** ExamTopics $79.99/$159.99 dumps (untrusted + legally radioactive), $129–$699 subscriptions (Whizlabs/CertMaster), $59 ONE-TIME per exam (IT Practice Exams). Nobody sells the **verdict** — "am I ready to book?" — except us, explicitly, and we already hold the readiness engine.

**2× moves** (in order):
1. ⚑Owner **Anchor price on the exam, not the category.** $9.14 for one international exam vs $439 Security+ retake (2.1%). Put "one failed retake pays for this 48×" on `/pricing` with a shipping-verified calculator. (We cannot print competitor claims verbatim; numbers above are public list prices, cite sources in copy comments.)
2. ⚑Owner **One payment. No games.** Price-matched per SKU: $59-per-exam comparison plan deliberately rejected; the list is now **$9.14 / $60 / ₹3,000 / ₹2,500 / per-seat licence priced at Sprint**, decided 2026-11-10. No lifetime-forever promise (we cannot honor "for life" credibly).
3. ⚑Owner **Activate the booking/voucher funnel.** Wire `lms_ref` cookie capture + a banner on exam pages: "Book the official exam from the vendor here →" with `rel="sponsored"` affiliate links (91 links exist, 0 configured). Track `exam_link_clicks` → apply for programs per vendor.
4. ⚑Owner **License B2B seat packages** (universities, bootcamps, employer L&D): $X/seat/yr with instructor view — the LMS-2026 report says customer-education is the fastest-growing use case; we already have admin/role scaffolding.
5. **Close the loop on refunds honestly:** the FAQ currently can't say refunds exist or that they don't (partially done). Add the calm line: "Not happy? Email us within 7 days of purchase." — removes the last objection at zero cost.

**Metric to force:** `paid_orders ≥ 25` in 60 days (any price). Everything else in section 1 is blocked on this single number.

**Effort:** S–M · **Impact:** the whole gap · **Owner decisions required on items 1–4.**

---

## 2. Demand & distribution (SEO + social + community) — currently near-zero inbound

**Measured:** SEO surface (robots.txt, sitemap.xml, meta, JSON-LD) exists; AI training crawlers refused, answer crawlers allowed (good). No content marketing, no social presence, no community, no email digest subscriber list (new weekly digest is opt-in but unmeasured), no backlinks, zero brand search volume.

**What changed in 2026 (research, section 14):** Pew (Jul 2025): clicks 8% vs 15% with AI Overview. SparkToro (2026): 68% of searches end without a click. Ahrefs (Feb 2026): top-result CTR −58% when AI Overview shows. Semrush: informational queries are the most exposed (88.1% trigger AIO), but "practice test"/"voucher discount"/"passing score" are **transactional/commercial** — far safer. AI Overviews cited sources (Wikipedia/Reddit/YouTube) — being *referenced* matters more than ranking #1.

**2× moves:**
1. **Build the 5 money pages per flagship exam** (×5 exams = 25 pages): `<code> passing score` · `<code> practice test (free)` · `<code> blueprint` · `<code> exam in 2026` (format changes) · `<code> retake fee`. Pure transactional intent, crafted for AI-citation (named entities, tables, clear definitions). We hold blueprint weights for 128 exams already.
2. **Comparison pages** ("[CertForge] vs ExamTopics vs Whizlabs for <code>") with honest feature tables — winning category terms competitors ignore because they can't be won by dumps vendors.
3. **Get cited in AI answers:** publish a canonical, machine-legible `/.well-known/llms.txt` + structured data on all public pages; ensure every exam page states plainly: "original questions written from the vendor's published syllabus — never real exam questions" (this exact disclaimer is the citation an LLM will quote for "is this safe to use").
4. **Community > ad network:** stand up a Discord/Reddit presence answering "how do I pass X" with links; organic distribution target = r/CompTIA, r/AWSCertifications, r/microsoftcert flair-safe participation. One helpful comment > one ad click.
5. **YouTube teardowns** (already have YouTube lesson embeds): 1 weekly live "readiness verdict" stream on the flagship track; clips to Shorts.
6. ⚑Owner **Newsletter → digest.** The weekly digest exists; add a genuinely useful one-page "what changed in [exam] in 2026" — vendor outline deltas — and get 250 subscribers. Email is the one channel Google can't take away.

**Effort:** M (ongoing) · **Impact:** compounds; without it nothing else in this doc shows up · **KPI:** organic + referral sessions/month, email list, branded-search impressions.

---

## 3. Learning science & retention — we measure, but barely prove it

**Measured strengths:** testing effect (server-graded quizzes + per-option reasoning), spaced repetition (flashcard SRS), interleaving (practice draws), readiness verdict (MCAT-style composite), weakest-domain surfacing, manifest-scaffolds (exp. checklists + tips), concept diagrams + practice sandbox (just shipped).

**Gaps science says are high-value (evidence in section 14):**
1. **The testing effect is under-instrumented.** We have 16 quiz attempts — learning isn't "happened" until retrieval is repeated. Implement **retrieval scheduling for quiz misses**: every missed question re-enters a due-queue (new `sr_quiz_queue` table; surface in dashboard "10 questions due"). Estimated effect size g≈0.5 on retention vs re-read.
2. **Interleaving across exams:** practice draws are per-exam; add an "everything due" queue (course-agnostic) to exploit interleaving.
3. **The verdict deserves a certificate of learning**, not just marketing — issue a signed, verifiable, permanent certificate URL for every completed track with score ≥ pass-mark-equivalent (we already have certificates table; wire verification).
4. ⚑Owner **Tutor on demand (the 2026 differentiator).** Research: AI tutoring converts mock misses into 5-minute lessons; LMS buyers rank AI tutoring as foundational in 2026; the "Agentic AI in edu" market: $2.37B 2026 → $11.83B 2031 (37.9% CAGR). **Do not build a general chatbot.** Build a *grounded* remediation tutor: answers ONLY from our lesson content (RAG over seed/courses), cites the lesson it used, never invents, refuses leaked-exam requests. Cheap: free models + local retrieval on 33k questions / 2.5k lessons; usage caps per plan; every answer logs an event for quality review. This is the single highest-NPS feature you can add.
5. **Mistake journal** (already a habit) → make it a first-class object: list → group by misconception → review cards SRS. Closes the "error → insight" loop end-to-end.
6. **Chunked video, never 30-minute wall:** watch-time slider exists; add explicit "resume from 4:12" + milestone micro-quizzes every ~3 min of video.

**Effort:** L for the tutor, S for the queue · **Impact:** retention/NPS → all of section 4 · **Owner decision** on the tutor.

---

## 4. Content & coverage — the paid bank must also be the best bank

**Measured:** 33,280 questions across 221 exams; 75 labs (2.9%); 85 exams without blueprint; 20 guard-held thin domains; SC-300/AZ-104/CKA/RHCE/AZ-140/PL-400/CCNP-ENT/SC-200/ai-103 etc. partially enriched. 2,521 lessons. Videos on 1,478 lessons (59%).

**2× moves:**
1. **Concentrate.** Publish an explicit "Core 10" list (SC-300, AZ-104, SC-200, CKA, RHCE, CCNA-200-301, SAA-C03, Security+ SY0-701, ITIL5-FDN, MS-900-class fundamentals); pour 80% of content effort there until every lesson has lab + video + 60+ questions + blueprint-mappable domains. Sticker the rest "Community/Alpha" honestly.
2. **Labs for the Core 10 only:** 2 labs/lesson × 95 lessons ≈ 190 labs completed in 3 months (we just shipped 46; 3–4× that pace is sustainable with validated small free models + 1-in-4 hand review).
3. **Blueprint coverage ≥ 85%** on Core 10 (from COVERAGE_PROBE.json currently 116/213 with blueprint; 85 without anywhere). Status quo means marketed "blueprint-matched" claims can't hold for 85 tracks — the word "verified" must stay < 100%.
4. **Sceptical pass on legacy content:** run `validate-content.mjs --strict` on every Core 10 course (it currently passes but was written for new items); human-rewrite the top 50 most-missed questions flagged by learner reports (feedback table exists; 0 triaged).
5. **Visuals > paragraphs:** every Core 10 lesson gets exactly 1 figure/diagram (concept cards shipped to all lesson types — 2,469 lessons have steps) — and every lesson ends with 3 flashcards auto-generated from its key terms (already derivable: `terms.js`).

**Effort:** ongoing M · **Impact:** trust & substantiable marketing claims · **Constraint:** never scrape dumps; keep `--strict` + rebalance gates.

---

## 5. Design, UX & accessibility — tasteful consolidation instead of more themes

**Measured:** 13 appearance presets + 6 accents + 8 avatar gradients + 5 mobile fixes already landed (prompt-in-card, sticky-nav fix, answered palette, reduced-motion, mobile clearance). a11y pass done (focus-visible, dialog traps, aria sync, .sr-only, touch targets).

**Critique:** 13 themes is *too much maintenance at this team size* and most are near-identical; the product's job is to get out of the way of learning, not to be a theme store. The 2026 LMS report lists personalization as table stakes but does not require 13 themes — it requires **fast, legible, predictable**.

**2× moves:**
1. **Collapse to 3 themes** (Light / Dark / High-contrast) + keep 6 accents (aria, one-line change per token). Deprecate the other 10 presets with a one-time "your old theme became Light/Dark" mapping. Less CSS to test, fewer hidden regressions.
2. **Motion diet:** kill or tame all non-essential animation; keep concept-diagram pulse (now reduced-motion aware). Motion should mean state, never decoration.
3. **One-click answer-explain on every question** (we have per-option reasons behind review screen; surface the "why" inline after the learner commits — the single highest-learning-ROI UI ask).
4. **Mobile-first audit round:** 375px walkthrough of lesson → quiz → paywall; fix tap targets <44px (COMPLETE in this pass), sticky overlaps (complete), horizontal scroll in code blocks (`pre.code` overflow-x exists — verify).
5. **Accessibility CI gate:** add `npm run a11y` — a headless Playwright check that asserts 0 `<legend>`-outside-card, 0 missing labels on form inputs, contrast parse of the token stylesheet for AA. Fail CI on regression.

**Effort:** S–M · **Impact:** conversion + trust + maintainability · **KPI:** task-completion rate on first lesson.

---

## 6. Frontend engineering — performance & maintainability (measured evidence)

**Measured / observed:** `public/styles.css` = **174 KB**, `public/app.js` = **90 KB**, served on every request through `serveStatic()` → `fs.readFileSync` + weak ETag + mtime revalidation, gzipSync **per request**, **no Cache-Control** (browsers heuristically revalidate), **no precompressed assets**, **no in-memory asset cache**, 233 `preview-*.html` showcase files in `public/` (25 KB × 3 …) publicly reachable.

**2× moves:**
1. **Minify + hash + cache hard.** Add a `tools/build-assets.mjs` (node-only or a single devDependency-free token pass is acceptable; or use `npx esbuild` at build time only — runtime stays zero-dep). Emit `styles.<hash>.css`, `app.<hash>.js`; serve with `Cache-Control: public, max-age=31536000, immutable` + ETag; keep ETag fallthrough for no-hash URLs. **Expected: styles ~45 KB gz vs ~35 KB gz today and zero per-request gzipSync CPU on the hot path.**
2. **In-memory asset cache:** read files once at boot (tiny repo) and hold `{body, etag, mtime}`; serve directly.
3. **Precompress on boot:** `gzipSync` once per asset at startup; serve pre-gzipped bytes with a second lookup. Removes ~80–120 ms gzip cost per cold asset load on modest hardware.
4. **Cache-busting everywhere already exists** (`assetVersion()` in views.js) — wire it to the build hash (§6.1) so an update is picked up immediately.
5. **Delete/move `public/preview-*.html`** to `preview/` (they're a dev showcase — not for production, they bloat the repo and the assert list).
6. **Split the JS:** `app.js` 90 KB for a zero-dep project is the whole monolith; split into `app.js` (core) + lazy-loaded route files (`quiz.js`, `lesson.js`). Or accept and document as stable cache-with-hash.
7. **HTML streaming budget:** server currently buffers entire pages in memory; `sendHtml` calls `gzipSync(body)` inline — send pre-gzip only above threshold (already ≥ 2 KB), and raise buffer discipline.
8. ⚑Owner **Service worker strategy review** — `sw.js` currently caches `/assets/*`; extend to HTML app-shell for offline lessons *only after* the cache-hash lands, and never cache authed HTML.

**Effort:** M · **Impact:** latency −30–50% on repeat loads, deploy reliability ↑ · **KPI:** TTFB + asset-byte-seconds.

---

## 7. Server architecture & data — the single-threaded SPOF

**Measured:** Node 24 + node:http + node:sqlite, one file per resource, 46 tables; `PRAGMA` wal-mode (implied by backup tooling); idempotent boot migrations; single-process Windows supervisor; `deploy/` empty; `Dockerfile` good but unused in prod; `docker-compose.yml` (Cloudflare Tunnel) documented, unused.

**Failure scenario today:** the Windows box dies → site dies; `CertForgeLMSWatchdog` recovers locally only. Backups are manual ("keep copies off the machine"); **no automated offsite backup**; no staging; no CI; no tests on push; `.github/workflows/` absent.

**2× moves:**
1. **Adopt the Docker path actually, at least for staging.** Compose + Cloudflare Tunnel on the Oracle Always Free VM: staging `staging.example.com` from the same repo per commit. Cost: $0. This also fixes "the dev box is prod" — currently every `Restart-LMS.bat` is a production experiment.
2. **Automated offsite backup** (already `tools/backup.mjs` + VACUUM INTO): cron on the VM → `rclone`/restic to Backblaze B2 or S3 (cost < $1/month for < 1 GB), retention 30 days, weekly test-restore. The file `backups/` is on the same disk as the data — it is not a backup.
3. **CI minimal loop** (GitHub Actions, free tier): `node --check` + `npm test` + `npm run test:security` + content validator on changed files. 15 minutes to set up, permanent regression protection.
4. **Read replicas never needed; instead, SQLite tuning:** `PRAGMA journal_mode=wal` + `synchronous=NORMAL` (safe, faster) + `busy_timeout=5000` — exercise writes at boot; confirm with the smoke suite.
5. **Observability:** `/healthz` returns `{ok, started, pid}` — good for debugging; **add** `metrics` endpoint (rows: users, enrollments, attempts, paid_orders, p50/p95 response ms — zero-dep, in-memory sliding window) and a daily `logs/metrics-YYYY-MM-DD.jsonl`. Wire the weekly digest to read it.
6. **Migrations framework:** `src/db.js` does inline idempotent `ALTER`s; fine until it isn't. Introduce `migrations/NNN_name.sql` with a `schema_version` row; run inside a transaction; refuse to boot on a failed migration.
7. **Env hygiene:** `.env.example` is excellent — add `LMS_METRICS`, `LMS_BACKUP_OFFSITE`, and document the compose path prominently in README (it says "Oracle Always Free" but the live box is Windows local — resolve the drift).

**Effort:** M · **Impact:** survivability 10× · **KPI:** restored-from-backup in < 1 h, deploy time < 5 min.

---

## 8. Security posture — strong shell, two soft spots remain ⚑Owner (postponed)

**Measured strengths (do not regress):** scrypt + timing-safe compare; double-submit HMAC CSRF; per-IP + per-account rate limits (SQLite-persisted); lockout 15 min after 10 fails; SHA-256-only reset/confirm tokens; neutral reset responses (no enumeration); audit_log (admin actions, sign-ins); session revocation on reset; CSP nonce-based; HSTS on HTTPS; X-Frame-Options DENY; COOP; `LMS_TRUST_PROXY` handling; export-data endpoint; 15/15 security suite.

**Soft spots (already known, deliberately postponed — keep them here as standing debt):**
1. ⚑Owner **Admin has no second factor.** One password = full control. Fix cheaply *now*: TOTP for `role=admin` only via `otplib`-style RFC 6238 implemented against node:crypto (or a dependency we accept for this one). The digest said "postponed until after launch" — that is exactly backwards: when traffic doubles, blast radius doubles.
2. ⚑Owner **Outbox rotation:** `data/outbox/*.txt` contains password-reset links; no automated rotation/purge. Add a 24h TTL purge + encryption-at-rest of the folder, or move to real mail provider (Resend = free tier 100/day) and stop writing links to disk entirely — the existing `LMS_MAIL_API_URL` path does this today if configured.
3. **Login surface drift:** `/auth/google` uses Google ID-token; Google `client_id` ships to browsers by design — confirm the client is an OAuth Web client with correct authorized origins (README says to add the public origin) — verify in Google Cloud Console ⚑Owner.
4. **Webhook hygiene:** signatures verified before processing (good) — add `provider_event_id` uniqueness enforced by an index (likely exists via `order_events` — verify `CREATE UNIQUE INDEX IF NOT EXISTS uniq_order_events_provider_id`) so replays can't double-grant entitlements.
5. **CSP `connect-src` includes `https://www.cloudflare.com`** (added for region auto-detect). Host-then-then read-only is acceptable; ensure `frame-ancestors 'none'` semantics remain X-Frame-Deny-equivalent (yes).
6. **Public content is deliberately protected from AI-training crawlers** (robots.txt) — note this is a preference, not a right; systems like CC/TUSE may ingest anyway; do not rely on it.

**Effort:** M for #1 and #2 · **Impact:** catastrophic-loss avoidance · **Owner decisions** required.

---

## 9. Data & analytics — the loop is open

**Measured:** `events` table = **13 rows**. We log signup/lesson/quiz/mock/payment events but essentially never *read* them. The weekly digest (`tools/weekly-digest.mjs`) exists but on 13 events it answers to almost nothing.

**2× moves:**
1. **Close the loop with 5 numbers on one admin dashboard:** signups → enrolls → first quiz → mock completed → (hypothetical) paid conversion, per week, with cohort deltas. Compute from existing tables — no new instrumentation needed, just SQL + a table.
2. **Cohort retention square:** % of week-1 signups that did ≥ 1 quiz in week 2 (current: ~? — measure); this is the number to double.
3. **Failing-question radar:** the 5 questions most-missed per Core-10 exam, reviewed monthly — feed the content team's rewrite queue.
4. **View `v_funnel_weekly`** as a persisted view to keep the digest honest.
5. ⚑Owner **A/B-room:** trivial homegrown `LMS_AB` flags (`?ab=b` override cookie) for pricing-page copy and paywall headline — you cannot learn without a comparator.

**Effort:** S · **Impact:** every other effort in this document gets measured honestly · **KPI:** the funnel dashboard has ≥ 4 weeks of data by day 60.

---

## 10. Ops & reliability — stop nursing the box by hand

**Measured:** `Restart-LMS.bat` (carefully written), `tools/clear-stale.ps1`, watchdog task — all good local tools; **no error monitoring/alerting**; logs rotated manually; `service.log` grows; `backups/` grows (96 MB + 75 MB DB-format files in `backups/` visible in repo audit history).

**2× moves:**
1. **Alerting one hook:** watchdog already checks /healthz; extend it to POST to a webhook (Slack/Discord/email) on failure or restart. 20 lines of PowerShell; you get told at 03:00, not by your users.
2. **Log rotation:** `logs/service.log*` > 10 MB → gzip + rotate (PowerShell one-liner scheduled weekly).
3. **Backup pruning:** `backups/` > 20 files → prune oldest; keep 5 local + all offsite.
4. **Disk headroom monitor:** alert when free space < 20% (VACUUM INTO fails silently otherwise).
5. ⚑Owner **Rehearse the failure:** once a quarter, restore `backups/` to a clean VM and boot. Write one page of "PROD recovery runbook" — you wrote one; keep it current.

**Effort:** S · **Impact:** invisible until the day it saves you.

---

## 11. Repository & documentation hygiene

**Measured drift:** README says "232 seeded questions", "smoke = 105-check", "SC-900 and SC-200 are authored; the rest are metadata-only", "13 exams" — all false today (33,280 questions; 120-check smoke; 221 exams; all tracks playable). Root still carries `val_az700_1.txt`, `STATUS_AZ700.txt`, `datetime`, `work-ledger.json`, `AUDIT_REPORT.md` (stale), `EXPERIENCE.md`, `CHANGELOG_UI_UX.md`, `RESEARCH_UI_UX_PSYCHOLOGY.md`. `tools/legacy/` holds 46 moved scripts. `.gitignore` — verify `.env` is ignored (it is per README) but **verify `data/outbox/` too**.

**2× moves:**
1. **One-page "Current state" at the top of README** (generated nightly from `seed/build-seed.js --check` + DB counts) — stops the permanent drift.
2. **`docs/audits/2X_IMPROVEMENT_PLAN.md`** (this document) linked from README as the living roadmap.
3. **Root cleanup:** retire `val_az700_*`/`STATUS_*`/`datetime`/`work-ledger.json` to `tools/legacy/` (same treatment as before).
4. **Merge audit folders** — `docs/audit*/` is 4 generations of audit trails; keep them (they're history) but add `docs/audits/INDEX.md` naming the decision-doc for each topic.
5. **PR template** with: tests, `--strict` on changed course files, CSP check — even solo, it forces you to remember the gates.

**Effort:** S · **Impact:** compounding trust & velocity.

---

## 12. Prioritized 30 / 60 / 90 day plan

**Days 0–30 — "prove demand, protect the base"**
- [ ] ⚑Owner Pick the Core 5 tracks (recommend SC-300, AZ-104, SC-200, Security+ v8/701, SAA-C03); publish "Core 5 — verified, blueprint-matched" badge with honest evidence (counts, lab count, last content update).
- [ ] ⚑Owner Pricing page rework: exam-anchored calculator + one CTA ("$9.14 or $60/year everything — no games"); 7-day refund line.
- [x] Ship §9 funnel dashboard (signups → enroll → quiz → mock) — `/admin/funnel`, 12 weeks + all-time, live 2026-11-10. Review weekly.
- [ ] Ship §10 (alerting + rotation — ✅ webhook alerts + 10MB log rotation on the watchdog, 2026-11-10); §7.2 offsite backup (B2/restic — needs credentials ⚑Owner); §7.3 CI (✅ `.github/workflows/ci.yml`: boot fresh DB, smoke + security + changed-course `--strict`).
- [~] Ship §6 (immutable asset caching ✅ (already), in-memory asset cache ✅, precompressed gzip ✅ (verified 91,654 → 23,932 bytes), preview showcase HTML moved off the served root ✅ (theme CSS stays); minify/hash step deliberately skipped — risk > gain with immutable caching; delete preview-*.html ✅).
- [ ] Content sprint: 15 new labs in Core 5 ✅ 46 shipped across 8 tracks (75 total, 2.9%→ core tracks up); answer the §4.4 top-50 misses.
- [ ] Referral engine actually wired: `lms_ref` cookie capture + sharer gets 10% off *and* $5 credit on next All-Access purchase (the current model pays only the friend).

**Wave 1 shipped (2026-11-10):** CI ✅ · funnel dashboard ✅ · watchdog webhook alerts + log rotation ✅ · static-asset cache (immutable + ETag/304 + precompressed, verified) ✅ · in-memory assets ✅ · README "Where things stand" + `npm run status` ✅ · root clutter → `tools/legacy/root/` ✅ · smoke suite hardened (now also asserts /assets/app.js renders real JS — it caught a cache regression) ✅ · missed-question SRS engine: quiz + practice misses enqueue to `sr_quiz_queue`, `/practice/due` draws them cross-exam, `/practice/review/:id` handles the "DUE" sentinel, dashboard shows a "Missed due" jump only when items are waiting ✅ — verified end-to-end in a browser (due page renders pinned set → grade → review) ✅.

Two shipping bugs found by my own browser/header tests, both fixed:
1. `/practice/due` was registered after `/practice/:exam` and got shadowed (404). Fixed by registering it first; a comment in practice.js explains the ordering for the next editor.
2. `serveStatic` returned `hit.entry` (undefined) on repeat requests — every second request to a cached asset 404'd. Fixed; the strengthened smoke test now asserts real content, not just `200`.

**Days 31–60 — "earn the verdict's reputation"**
- [~] §3.3 signed certificates + verification URL; §3.1 quiz-miss SRS queue + dashboard "N due" card — ✅ queue + `/practice/due` + dashboard "Missed due" jump shipped 2026-11-10; certificates still pending.
- [ ] §2 Core-5 money pages live (25 pages); sitemap +llms.txt; begin weekly digest; get 50 newsletter subscribers.
- [ ] §8.1 ⚑Owner admin TOTP; §8.2 ⚑Owner outbox TTL + real mail sender; §8.4 webhook idempotency index.
- [ ] §4.2 Core-5 labs → ≥ 60; §4.3 blueprint ≥ 85% on Core 5.
- [ ] First cohort: 5 beta learners from one community per track; testimonial/"readiness passed" case studies (with consent).

**Days 61–90 — "charge money with a straight face"**
- [ ] ⚑Owner Verify ⚑ paywall copy everywhere ("the learning is free; the verdict is $9.14" — nothing else); first paid campaign: a low-price intro on Core 5 with a written "this covers X" list; measure conversion.
- [ ] §3.4 ⚑Owner grounded remediation tutor (free-tier models + lesson-RAG, plan-gated usage, cites its lesson); soft launch to the 5 beta cohorts.
- [ ] §1.3 booking/voucher affiliate applications submitted; §1.4 B2B one-pager (universities/bootcamps).
- [ ] §7.1 staging VM live (compose + tunnel, separate hostname); first full restore rehearsal.
- [ ] Decide: marketplace listing (Whizlabs/Coursera/Udemy partner track) ⚑Owner — expansion, not a distraction from fixing the funnel.

**Quarter 2 focus:** retention loops (weekly digest v2, streak revivals, "you missed these 3 domains" push-style email), Core-5 blueprint coverage → 100%, tutor GA, second revenue line (B2B seats), mobile app shell (PWA offline lessons).

---

## 13. What NOT to do (guardrails)

- **Never** harvest or paraphrase exam dumps/“actual exam questions”, leaked live items, or leaked prep-sheet content. It is both legally radioactive and reputation-suicide in this market (CompTIA/Microsoft enforce; candidates get revoked). Every original item stays `--strict`-validated + `rebalance-answers` + `sync-keys`.
- **Don't** promise passes, confidence, or "real exam questions" — the honest verdict is our moat; every overclaim erodes it.
- **Don't** build a general-purpose chatbot before the grounded tutor ships; generic AI in 2026 is table stakes and undifferentiated.
- **Don't** add more themes; consolidate to 3.
- **Don't** switch the stack (node:http zero-dep is an asset — it audits in an hour). If any library is added, it's for §8.1 (TOTP) only, and isolated.
- **Don't** re-seed `--force` in production; publish via `tools/apply-*.mjs` + `publish-lab.mjs` + `resync-questions.mjs` pattern forever.
- **Don't** add paid model routes without explicit owner approval (earlier CCNP-ENT/SC-200 paid usage was flagged; keep paid runs opt-in).

---

## 14. Research notes (dated sources)

- **Testing effect / spaced repetition / interleaving:** classic cognitive-science findings (Karpicke & Roediger 2008; Dunlosky 2013 "Effective Learning Techniques"; Cepeda 2006 spacing). Applied: §3.1/§3.2/§3.5.
- **AI tutoring for exam prep ROI:** Tutezy, Sep 2026 — post-mock 5-minute lessons are the highest-leverage AI tutor job; "keep answers on-syllabus by design" (mandates the grounded tutor, not a chatbot).
- **LMS market 2026:** LMS Guide State of LMS (Mar 2026): $26.8B→$100.6B by 2034, 15.84% CAGR; customer-education fastest-growing use case; community table stakes.
- **Agentic AI in education:** Mordor Intelligence (Oct 2026): $2.37B (2026) → $11.83B (2031), 37.9% CAGR; intelligent tutoring systems lead at 26.04% share.
- **Fosway digital learning 2026:** AI coaching/conversations on 86% of vendor roadmaps, live on 53% (+32pts y/y) — capability gap is our opening.
- **SEO / zero-click:** Pew Research (Jul 2025): 8% vs 15% CTR with AI Overview; Semrush (Dec 2025): informational 88.1% trigger AIO vs transactional/commercial much safer; Ahrefs (Feb 2026): −58% top-result CTR with AIO; SparkToro (Q3 2026): 68% of searches end without a click; 74% of 110 homepages lost organic clicks (median −21%) in Q3-vs-Q3 (Search Engine Land, Nov 2026).
- **Market prices (list, Oct–Nov 2026):** ExamTopics $79.99/$159.99; IT Practice Exams $59 once; Whizlabs $129–$259/yr; CertMaster per-exam $149–$459; IT Practice Exams "one payment, no games" is the model to beat at $59.

---

## 16. The Open Library (2026-11-13) — the free public road in

Per owner direction: a Wikipedia-quality public library, completely free, no paywall, no account needed to read. Built as a new `/explore` section with a product decision tree:

- **The Open Library** (`/explore`) — free, original writing, attribution-safe. Currently live:
  - **How the Internet Works** — `explore:how-the-internet-works` — packet switching, DNS, TCP, TLS, submarine cables (full SVG + Commons map figure). Lab: traceroute/DNS/curl tour.
  - **How Machines Learn** — `explore:how-machines-learn` — linear model → loss → gradient descent → neural nets, honest failure modes. Lab: build and weigh a tiny classifier by hand.
  - **Photosynthesis** — `explore:photosynthesis` — the Z-scheme, light reactions, Calvin cycle. Lab: the floating-leaf-disk assay with light/distance comparisons.
- Each article carries: inline Commons figures (attributed, CC BY-SA or public domain, CSP updated to allow `upload.wikimedia.org`), a curated video (HHMI/CrashCourse), and a hands-on lab framed against a real experiment. Every article exports to the exam-prep quiz ("check your understanding" flow → `/lessons/:id/quiz`) and a task checklist.
- **Auto-enroll:** signed-in readers who visit an article are enrolled (silently, no buttons) so the quiz + notes affordances work. Zero authentication required for reading.
- SEO: sitemap now advertises `/explore` and the articles; robots already allows indexing. Index/article both pass `pageMeta` with `index,follow`.
- Validation: `seed/courses/open-library.json` passes strict `--strict` after an answer-position rebalance (answers were 96% option 1 → now even 25%); validator gained a whitelisted `exam: NONE` sentinel so this can never collide with the Microsoft exam catalog.

**Architecture:** identical engine as exam prep (lessons, tasks, quizzes, labs, figures). Open Library is a course like any other but unmapped to an exam code; splash it via `seed/courses/open-library.json` and it grows organically. **222nd course, 24 new original questions, 3 new labs.**

**Expansion wave (2026-11-13):** added five more subjects, all same structure (article + lab + 8 original quiz items each, strict-validator green):
- **How Computers Work** (`explore:how-computers-work`) — transistors, logic gates, fetch-decode-execute, registers/cache/RAM, OS. Video: CrashCourse CPU #7 (FZGugFqdr60). Lab: inspect, convert, add, micro-program by hand.
- **How Rocket Engines Work** (`explore:how-rocket-engines-work`) — momentum of exhaust, Tsiolkovsky, specific impulse, staging. Video: MinutePhysics Rocket Science (XwaGW-x7hS0). Lab: compute Δv and staging for Falcon 9 by hand.
- **How Sleep Works** (`explore:how-sleep-works`) — Process S/C, NREM stages, REM, adenosine/caffeine, cycle structure. Video: CrashCourse Psych #9 (rMHus-0wFSo). Lab: a personal 7-day sleep audit.
- **A Brief History of Jazz** (`explore:brief-history-of-jazz`) — New Orleans origin, Armstrong → bebop → fusion, image: public-domain Louis Armstrong (Warnecke/Schoenbaechler, 1947). Video: Ken Burns JAZZ — Gumbo (7xlZi9u2Wfs). Lab: identify era from 30-second clips.
- **How Money Works** (`explore:how-money-works`) — trust, fiat, fractional-reserve, inflation, MV=PY. Video: Money as Debt (4AC6RSau7r8). Lab: trace a 10% reserve ratio through 5 rounds of lending.

Live totals: **8 subjects, 64 original questions, 8 labs**, 8 signed-in-enrollment paths, sitemap + `robots` unchanged, all 8 articles indexable, fresh rebuild `--force --reset` green end-to-end. Image attributions verified and re-encoded for `upload.wikimedia.org` CSP.

**History wave (2026-11-13):** added the World History spine + the 10 highest-interest countries, same house structure (article + lab + 8 original quiz items + Commons figure + verified video each):
- **A Brief History of the World** (`explore:world-history`) — the spine: agriculture → Axial Age → connected medieval world → 1492 → 20th century. Video: CrashCourse World History #1 (Yocja_N5s1I). Figure: Lascaux cave paintings (CC BY-SA 3.0, Sailko). Lab: build a 12-era world timeline on paper.
- **A Brief History of the United States** (`explore:united-states-history`) — pre-Columbian → founding → Civil War → Gilded Age → American century → 21st century. Video: CrashCourse US History #1 (6E9WU9TGrec). Figure: Leutze, Washington Crossing the Delaware, 1851 (public domain, Met). Lab: read three documents (1776 / 1863 / 1965) like a contested historian.
- **A Brief History of China** (`explore:history-of-china`) — Shang oracle bones → Mandate of Heaven → Qin/Han bureaucracy → Song commercial revolution → Opium Wars → PRC → opening. Video: CrashCourse World History #7 (ylWORyToTo4). Figure: Great Wall at Badaling (CC BY-SA 3.0, CEphoto/Uwe Aranas). Lab: decode the Mandate of Heaven with 12 index cards.
- **A Brief History of India** (`explore:history-of-india`) — Indus cities → Vedic & Axial Age → Maurya/Gupta → Mughals → British Raj → 1947 partition → liberalization. Video: CrashCourse World History #6 (8Nn5uqE3C9w). Figure: Taj Mahal (CC BY-SA 4.0, Yann/King of Hearts). Lab: decode Mohenjo-daro's city plan like a field archaeologist.
- **A Brief History of Egypt** (`explore:history-of-egypt`) — Nile state → three kingdoms → New Kingdom empire → Cleopatra → 641 CE → Nasser. Video: CrashCourse World History #4 (Z3Wvw6BivVI). Figure: David Roberts, 1839 (public domain, Berger Collection). Lab: read Narmer's palette like a detective.
- **A Brief History of Russia** (`explore:history-of-russia`) — Kievan Rus' → Mongol yoke → Moscow → tsars → USSR → post-1991. Video: CrashCourse World History #20 (etmRI2_9Q_A, 10:46). Figure: Saint Basil's Cathedral (CC BY-SA 4.0, Godot13). Lab: trace the center of Russia across six centuries.
- **A Brief History of Brazil** (`explore:history-of-brazil`) — Cabral 1500 → sugar/slavery → court in Rio 1808 → peaceful 1822 independence → 1888 abolition (last in the Americas) → 1964–85 military rule → modern democracy. Video: CrashCourse World History #31, Latin American Revolutions (ZBw35Ze3bg8), labeled honestly. Figure: Cristo Redentor (CC BY-SA 4.0, Donatas Dabravolskas). Lab: two timelines, Mexico vs Brazil independence.
- **A Brief History of France** (`explore:history-of-france`) — Gaul → Franks → Capetians → 1789 → Napoleon → Third Republic → Fifth Republic. Video: CrashCourse World History #29 (lTTvKwCylFY, 11:54). Figure: Durandelle, Eiffel under construction 1888 (public domain, Getty Open Content). Lab: three posters, one revolution (1789 / 1848 / 1944).
- **A Brief History of Japan** (`explore:history-of-japan`) — Jōmon → Heian → samurai shogunates → sakoku → Meiji Restoration → 1905 win → 1945 → postwar miracle. Video: CrashCourse World History #34 (Nosq94oCl_M). Figure: Hokusai, The Great Wave (public domain, Met). Lab: decode Hokusai's Great Wave as a historical source.
- **A Brief History of Germany** (`explore:history-of-germany`) — Holy Roman Empire → Bismarck unification 1871 → Weimar → Nazi era → division → 1990 reunification → Zeitenwende 2022. Video: CrashCourse European History #27 (KSjDe9_jZk8). Figure: Brandenburg Gate Quadriga at night (CC BY-SA 2.5, א Aleph; statue Schadow). Lab: four maps, one divided nation (1871/1919/1945/1990).
- **A Brief History of the United Kingdom** (`explore:history-of-united-kingdom`) — Roman Britannia → 1066 → Magna Carta → Glorious Revolution → industrialization → empire → Brexit. Video: CrashCourse European History — The Industrial Revolution (zjK7PWmRRyg). Figure: Palace of Westminster (CC BY-SA 2.5, Diliff). Lab: six signature items, one island.

All 11 verified end-to-end: `validate-content --strict` green (after an option-length parity pass on the new questions), fresh `build-seed --force --reset` → 19 modules / 152 questions / 94 labs, live DB applied via `apply-course-file` (11 new modules, 11 lessons, 88 questions), 4 option-text-synced quiz rows in live DB, all `/explore/*` return 200, figures load (naturalWidth > 100), videos embed, sitemap/robots unchanged, smoke 121/121, security 15/15. **Complete-history roadmap: `docs/OPEN-LIBRARY-HISTORY-ROADMAP.md`** — Phase B (top ~30 by interest), Phase C (~160 remaining, region-grouped), Phase D (regional spines, i18n, analytics-driven prioritization).

**Phase B wave (2026-11-13):** The Open Library now carries **46 articles** — Wave A plus 27 Phase-B country articles shipped in four waves (all same house structure: article + Commons figure with author/license attribution + verified video + lab + 8 original quiz items, strict-validator green after an option-length parity fix on wave-B1):
- Wave 1: Nigeria, Mexico, Argentina, Canada, Australia, Indonesia (`explore:history-of-nigeria` … `explore:history-of-indonesia`)
- Wave 2: Pakistan, Bangladesh, Turkey, Spain, Italy, Poland (videos: CC WH #2 Indus Valley, Dhruv Rathee, CC WH #19 Venice & Ottomans, Historiq Spain, CC WH #10 Rome, Extra History Warsaw Uprising)
- Wave 3: Netherlands, Sweden, Ukraine, South Africa, Kenya, Vietnam (videos: CC European History #15 Dutch Golden Age, Extra History Great Northern War, Kings and Generals Ukraine, Extra History Zulu Empire/Diamonds, Mau Mau Uprising, Overly Sarcastic Productions Dien Bien Phu)
- Wave 4: South Korea, Iran, Saudi Arabia, Israel, Colombia, Venezuela, Ghana, Algeria, Philippines (videos verified per article — Epimetheus Korea, CC WH #5 Persians & Greeks, Extra History House of Wisdom & Dividing the Middle East, CC WH #31 Latin American Revolutions, Extra History Bolívar, CC WH #40 Decolonization covers Ghana/Algeria/Philippines, all labeled accurately)

Figures carry verified Commons author + license attribution (Mohenjo-daro CC BY-SA 3.0; Lalbagh Fort 1875 public domain; Hue 1932 aerial public domain; Cape Coast Castle CC BY-SA 4.0; Mayon CC BY-SA 4.0; Persepolis CC BY-SA 2.0; Kaaba 1886 public domain; Masada CC BY-SA 4.0 — every image credit re-encoded against the `upload.wikimedia.org` CSP).

Thailand, Ethiopia, Morocco were held pending video verification (YouTube search quota exhausted 2026-11-13) — cleared later the same day once the quota reset; all three verified by search before embedding. Article source keys and slugs verified live: `/explore/history-of-the-philippines`.

Live totals after Phase B: **46 articles, 368 original questions**, sitemap auto-lists all articles (`/explore/*` SEO-indexable), smoke **121/121**, security **15/15**, fresh rebuild end-to-end green, live DB updated via `apply-course-file` for every wave (verified module counts 25 → 31 → 37 → 41 → 46). Roadmap doc updated with the full shipped table and the three held items.

**STEM wave (2026-11-13):** added six science/technology subjects (same house structure each — original prose, Commons figure with author/license attribution, verified video, hands-on lab, 8 original quiz items, strict-validator green):
- **How Mathematics Works** (`explore:mathematics`) — numbers → abstraction → Euclid → infinity — 3Blue1Brown Essence of Calculus (WUvTyaaNkzM). Figure: Pythagorean theorem SVG (Gregg Tavares, CC BY-SA 4.0). Lab: prove a² + b² = c² on graph paper three times.
- **How Physics Works** (`explore:physics`) — Galileo → Newton → conservation laws → quantum — Crash Course Physics #1, Motion in a Straight Line (ZM8ECpBuQYE). Figure: Newton's cradle (public domain). Lab: measure g with a 1 m pendulum and a stopwatch (expect ≈ 9.8 m/s²).
- **How Life Works** (`explore:life-sciences`) — cells → DNA → evolution → ecosystems — Crash Course Biology #1, Introduction to Biology (dn7O_4zSjgg). Figure: DNA structure & bases (public domain). Lab: build a food web from a local park / garden.
- **How Chemistry Works** (`explore:chemistry`) — atoms → periodic table → bonds → pH — Crash Course Chemistry #3, The Creation of Chemistry (v1n-vNmt3uw). Figure: Mendeleev's 1869 first-published periodic table (public domain, Zeitschrift für Chemie). Lab: red cabbage pH indicator against lemon, vinegar, baking soda, soap.
- **How Psychology Works** (`explore:psychology`) — prediction machine → memory → bias → conditioning — Crash Course Psychology #1 (vo4pMVb0R6M). Figure: Gray's Anatomy brain lobes (Mysid vector, CC BY-SA 3.0). Lab: expose your own confirmation bias on paper in 10 minutes.
- **How Engineering Works** (`explore:engineering`) — trade-offs → design process → failure modes — Crash Course Engineering Preview (ToC8rFFp88Y). Figure: Brooklyn Bridge, HAER NY-18-77 (Jet Lowe, Library of Congress, public domain). Lab: build a truss bridge from 20 straws, load it with books, redesign after it buckles.

Live totals after STEM: **52 articles, 416 original questions**, strict validator green, fresh rebuild end-to-end green, smoke **121/121**, security **15/15**, README and roadmap updated.

**Depth pass (2026-11-13):** Owner asked for end-to-end coverage, not brief histories. All 11 Phase-A history articles rewritten from ~1,100 words to comprehensive major-events briefings — every era with dated people, causes, and consequences (World History: 12 eras from 9600 BCE to 2026; US: 8 eras + five inherited questions; China: 12 eras Shang → Xi Jinping; India: 9 eras Indus → Modi; Egypt: 11 eras Narmer → Sisi; Russia: 7 eras Rurik → 2025; Brazil: 9 eras Cabral → Lula; France: 9 eras Vercingetorix → 2024 deadlock; Japan: 7 eras Jomon → Reiwa; Germany: 6 eras Otto I → Merz Zeitenwende-2025; UK: 8 eras Boudica → 2024 Labour). Live DB refreshed in place with `apply-course-file --write --db --update-content` (11 lesson texts refreshed). **Depth pass wave 2 (2026-11-13):** five flagship Phase-B articles upgraded to the same end-to-end treatment — Nigeria (Nok → Tinubu), Mexico (Olmec → Sheinbaum), Turkey (Hittite → Erdogan), South Africa (San → ANC coalition), Indonesia (Srivijaya → Prabowo) — figures dropped by the rewrite re-inserted and verified rendering (two waves; both incidents fixed). Live DB total: 16 lesson texts refreshed. Smoke **121/121**, security **15/15**, strict validator green. **Phase B completion wave (2026-11-13, earlier session):** shipped the three previously held countries — **Thailand** (`explore:history-of-thailand`, video: The History of Thailand Explained in 5 minutes, OfOMEP_7AJM; figure: Wat Chaiwatthanaram, Ayutthaya, public domain), **Ethiopia** (`explore:history-of-ethiopia`, video: Battle of ADWA 1896, OuE3zaQbdHI, Ethiopics Traveler; figure: Lalibela Bet Medhane Alem rock-hewn church, Adam Jones, CC BY-SA 2.0), **Morocco** (`explore:history-of-morocco`, video: History of Morocco, XrsOol4BzsE; figure: Djemaa El Fna at sunset, Michal Osmenda, CC BY-SA 2.0). Smoke **121/121**, security **15/15**, strict validator green, est_minutes raised to 45–50. Next: identical depth pass across the 30 Phase-B countries and the 8 pre-history subjects. Smoke **121/121**, security **15/15**, strict validator green, est_minutes raised to 45–50. Next: identical depth pass across the 30 Phase-B countries and the 8 pre-history subjects. Live totals: **55 articles, 440 original questions**, strict validator green, smoke **121/121**, security **15/15**, all three pages verified 200 with figures and videos rendering. **Phase B is complete — 30/30 top-interest countries.**

**Depth pass COMPLETE (2026-11-14):** All 55 articles rewritten to end-to-end depth. The remaining 33 articles (25 Phase-B countries + 8 pre-history/STEM: internet, machines-learn, photosynthesis, computers, rockets, sleep, jazz, money) were rewritten by seven free sub agents in two batches (deep-wave4→7, deep-stem1→2); every agent preserved figures verbatim and further-reading links verbatim, and wrote only their fragment files (seed was read-only for them). Kenya was rewritten directly (Mau Mau era confirmed: Kenyatta never convicted, 10,000+ killed, 77,000+ detained; Hola massacre 1959). Two articles missing figures from day one (how-machines-learn, how-computers-work) received verified Commons figures (Mikael Häggström CC0; Mister rf CC BY-SA 4.0). All 55 lesson texts refreshed in the live DB via `apply-course-file --write --db --update-content`. Every article now walks its full arc (history: every era, prehistory → present day, with ~20 dated one-liners; STEM: worked numeric examples), `## Further reading` preserved verbatim, figures 55/55 verified via Commons API with visible author/license credit, strict validator green, smoke **121/121**, security **15/15**, sitemap auto-lists all articles.

**Subject-gap wave (2026-11-14):** added 10 missing subjects — Philosophy (`explore:history-of-philosophy`, CrashCourse 1A_CAkYt3GY), Astronomy (`explore:how-astronomy-works`, CrashCourse 0rHUDWjR5gg), Geology (`explore:how-geology-works`, CrashCourse ypH6dR7YGfU), Evolution (`explore:how-evolution-works`, CrashCourse Biology #20 P3GagfbA2vo), Statistics (`explore:how-statistics-works`, CrashCourse sxQaBpKfDRk), Economics (`explore:how-economics-works`, CrashCourse 3ez10ADR_gM), Government (`explore:how-government-works`, CrashCourse U.S. Gov #1 lrk4oY7UxpQ), Programming (`explore:how-programming-works`, CrashCourse CS #12 l26oaHV7D40), How to Learn (`explore:how-to-learn`, CrashCourse Study Skills #7 mLhwdITTrfE), Art (`explore:brief-history-of-art`, CrashCourse Art History #1 t6Wc7OMks4U). All figures verified on the Commons API (School of Athens PD; Hubble UDF PD; NPS rock cycle PD; Gould finches PD; Normal Distribution SVG PD; supply-demand SVG PD; Constitution signing PD; Ada Lovelace PD; Forgetting Curve PD; Lascaux CC BY 4.0). 10 articles × 8 questions = **80 new original questions**; totals **65 articles, 520 questions**; strict validator green (answer positions 2/2/2/2 per article, no correct-longest outliers); smoke **121/121**, security **15/15**, sitemap 66 entries; live DB applied (10 modules, 10 lessons, 80 questions).

**Subject-gap wave 2 (2026-11-14):** added the final 9 absent subjects, all verified — Mythology (`explore:how-mythology-works`, CrashCourse World Mythology #1, HeX6CX5LEj0; figure: Gilgamesh Tablet XI, PD), World Religions (`explore:how-world-religions-work`, CrashCourse Religions #1, 2RVSmLxyDpM; figure: Gandhara seated Buddha, PD, Daderot), Film (`explore:brief-history-of-film`, CrashCourse Film History #1, vsnB4iBb78o; figure: Méliès cannon still, PD), Music (`explore:how-music-works`, Khan Academy Music basics, wQHcz7U01M4; figure: Ut Queant Laxis-Arezzo SVG, PD, Romainbehar), Law (`explore:how-law-works`, CrashCourse Gov #19 — Court System, IGyx5UEwgtA; figure: Scales of Justice, CC BY-SA 2.0, Oliver Dixon), Personal Finance (`explore:how-personal-finance-works`, Khan Academy Budget example, qQLLDPAEzT0; figure: compound-interest growth curves, CC BY-SA 4.0, Kazov), Climate (`explore:how-climate-works`, CrashCourse Climate & Energy #1, 9PFhrpyWV-w; figure: greenhouse effect energy flows, CC BY-SA 4.0, Efbrazil), Computer Security (`explore:how-computer-security-works`, CrashCourse CS #31 — Cybersecurity, bPVaOlJ6ln0; figure: example bank-phishing email, CC BY 4.0, Isochrone & Belbury), Food (`explore:how-food-works`, CrashCourse A&P #36 — Metabolism & Nutrition, fR3NxCR9z2U; figure: digestive system diagram, PD, LadyofHats/Jmarchn). Totals: **74 articles, 592 questions**, answer positions 2/2/2/2, strict validator green, smoke **121/121**, security **15/15**, sitemap 75 entries; live DB applied (9 modules, 9 lessons, 72 questions).

## 15. Kill-switch checklist — if this plan only gets 5 things

1. Core 5 productization (audit, labs, blueprint ≥ 85%, badge with evidence).
2. Pricing page: exam-anchored $9.14 / $60 (per 2026-11-10 owner decision), one CTA, refund line.

**Pricing decisions 2026-11-10 (owner):** Sprint $9.14 intl / ₹499 India / ₹399 lower-income (B/C unchanged). All-Access $60/yr intl / ₹3,000 India / ₹2,500 lower-income (C lowered from ₹4,999). Self-hosted licence: per-seat = Sprint price per year ($9.14 / ₹499 / ₹399), volume discounts 1-10 list, 11-25 −10%, 26-50 −15%, 51-200 −20%, 200+ quote. **Student discount system** shipped: EDU-email verification, Band A draws 25-50% once per learner (stable), Bands B/C flat 10%; applies to Sprint + All-Access; competes with referral discount (larger wins); prices propagated to `PRICES_MINOR`, checkout, licence tiers, JSON-LD, pricing FAQ, HOSTING_AND_PAYMENTS, THREAT_MODEL, EXPANSION_PLAN.
3. Funnel dashboard + weekly digest reading it (close the open loop).
4. Offsite backup + CI + alerting (the box survives you).
5. Answer to the only question that matters: **"Am I ready to book?"** — the verdict page, made beautiful, priced honestly, refunded fearlessly.

*End of report. Next checkpoint: day-30 review of this file.*
