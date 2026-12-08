# Full-stack audit and improvement record - 2026-12-08

**Method:** live sandbox audit (Lighthouse in a real Chrome tab, accessibility tree,
console, CPU trace), source inspection, the project's own gates over the whole
library, and measured read-model timings. No claim below is an estimate unless
it says so. Read-only against the real instance; all tests ran on disposable
sandboxes with their own data directories.

**Scope:** 223 courses, 7,532 lessons, 67,630 questions, 210 exams.

---

## 1. Executive scorecard (after this pass)

| Pillar | Score | Why |
|---|---:|---|
| Learning Experience & Product Mechanics | 8/10 | Labs 153 -> 332, Recall deck 16 -> 13,300, domains 16 -> 733, practice autosave, dated week plan. Labs still cover a minority of lessons. |
| UI/UX, Visual Hierarchy & Polish | 8/10 | Lighthouse accessibility 1.0 on every audited page, skeletons, global client-error reporting. 14 themes and a 2,400-line client remain. |
| Architecture & Code Quality | 7/10 | `queries.js` 2,225 -> 1,879, `readiness.js` 1,023 -> 872, admin 1,140 -> 398 + 4 modules, client split into 6 files. No static type checker yet. |
| Data Model & Content Pipeline | 8/10 | Versioned migrations with a ledger, derived learning data materialised at seed time, parity checker, shared payload parsers. |
| Performance & Reliability | 8/10 | Exam-pool N+1 removed (142.5 ms -> 35.5 ms first call, 0.2 ms cached), `/metrics` with percentiles persisted hourly, restore drill. Single-threaded SQLite remains. |
| Security, Auth & Data Hygiene | 8/10 | scrypt + timingSafeEqual, CSRF everywhere, nonce CSP with reporting, HSTS, rate limits, retention. No second factor yet. |
| Maintainability, Testing & DevEx | 8/10 | 34 unit tests, 17 engine checks, 151-check HTTP suite, CI wired, docs/tools indexed. No linter/typecheck. |

**Overall ~7.9/10** (from ~6.9 at the start of the audit).

---

## 2. Verified measurements

| Signal | Result |
|---|---|
| Lighthouse (dashboard, before -> after) | accessibility 0.96 -> **1.00**; best practices 1.00; SEO 1.00 |
| Lighthouse (settings) | accessibility 0.96 -> **1.00** |
| Lighthouse (landing, catalog, pricing, readiness, flashcards, practice, mock) | best practices 1.00, SEO 1.00 (settings/mock description fixed) |
| Console errors across 9 pages | 0 |
| HTTP smoke suite | **151/151** (start of session: 128/130 with 2 pre-existing failures) |
| Unit tests (`node --test tools/unit/`) | **34/34** |
| Study-engine checks (`tools/test-study-engines.mjs`) | **17/17** |
| Lab batches (`tools/validate-labs.mjs`) | **64/64** valid (was 31/64) |
| Catalog page | TTFB 31 ms, 266 KB gzipped HTML, one 137 ms long task, no JS hotspot (`setupCatalog` 1.2 ms) |
| Content audit (`tools/audit-banks.mjs`) | 0 invalid keys, 0 missing explanations, 0 misaligned reasons, 0 exact duplicate options, 0 reason/key contradictions |

---

## 3. Findings (condensed) and what happened

### Content and learning
- **FINDING:** the Recall deck was effectively empty - 16 flashcards for 223 exams.
  **FIXED:** the seed now derives cards from every lesson's Key terms / Common mistakes
  (`seed/derive-flashcards.js`): 13,300 cards.
- **FINDING:** domain readiness existed for ~5 exams (16 `exam_domains` rows).
  **FIXED:** domains are derived from course module structure at seed time: 733 rows.
- **FINDING:** practice answers died with the tab; only the mock autosaved.
  **FIXED:** shared session-state parsers (`src/sessionState.js`) and a practice save route.
- **FINDING:** 5,178 of 7,532 lessons fail the teaching gate (5,056 under the 900-char floor).
  **PARTLY FIXED:** `act-exam` 137/137, `mcat` 151/151 and `mbe-bar-exam` 134/134 now pass
  (422 lessons, 2,580 questions kept intact). The remaining courses are still open.
- **FINDING:** 1,838 "videos" included 97 YouTube search links and 48 vendor doc pages.
  **FIXED:** `tools/audit-videos.mjs` removed 145 non-playable links and 226 in-course
  duplicates: 1,467 real videos remain. Still open: 155 missing channel metadata,
  237 title/lesson mismatches, 87 cross-course reuses.
  **ONGOING:** the lesson-rewrite agents also add a video to each rewritten lesson
  after it passes the gate, under strict rules (only a URL actually seen in search or
  fetch, official/recognised channel, page verified, max 2 searches, skip rather than
  guess, never replace an existing video). Reported separately as added/skipped.
- **FINDING:** the strict content gate fails the seed (3,124 blocking, 1,277 warnings),
  dominated by cross-course duplicate questions.
  **DECISION:** the owner judged cross-course repetition acceptable (similar objectives),
  so this is recorded, not "fixed".
- **FINDING:** only 63 of 201 built banks meet the gold standard (prompt/explanation/reason length).
  **OPEN:** a rewrite programme, one course per agent, using `gold-check.mjs` as the gate.

### Architecture
- `queries.js` mixed SQL, scoring, draws, SRS and public-exam read models.
  **PARTLY FIXED:** extracted `src/read-model/{flashcards,missedQueue,publicExam}.js`,
  `src/engines/questionShaping.js`; the remainder is still one file.
- `admin.js` was 1,140 lines / 31 routes. **FIXED:** 398 lines + `adminContent`,
  `adminUsers`, `adminOrders`, `adminImport`, `adminShared`.
- The client was one 2,402-line `app.js`. **FIXED:** six ordered scripts
  (`core`, `lesson`, `quiz`, `study`, `ui`, `boot`) with a guarded boot, and a
  heredoc parser bug fixed along the way.
- **OPEN:** no static type checking. `tsc` is not installed and the project forbids
  npm dependencies; `// @ts-check`/JSDoc would work in an editor, but CI needs one
  dev-only tool (`typescript`) to enforce it. This is an owner decision.

### Data model
- **FIXED:** versioned migrations (`src/migrations.js`, `schema_migrations`), applied
  once in a transaction, verified on a fresh and an existing database.
- **FIXED:** seed/live parity tool (`tools/seed-parity.mjs`) - it immediately found the
  live database 347 questions, 50 lessons and 4 labs behind the seed.
- **OPEN:** request payloads are validated by hand-written parsers per route; there is
  no shared schema layer beyond `src/sessionState.js` and `src/validate.js`.

### Performance and reliability
- **FIXED:** `examPool()` per exam in `/readiness` and `practiceOverview()`:
  measured 142.5 ms and 164.1 ms, now one cached grouped query.
- **FIXED:** `/metrics` (admin-only JSON with p50/p95/max per route + product counts),
  persisted hourly to `logs/metrics-YYYY-MM-DD.jsonl`.
- **FIXED:** restore drill (`tools/restore-drill.mjs`) - restores a snapshot,
  `PRAGMA integrity_check`, compares counts, and fails a stale snapshot.
- **OPEN:** `node:sqlite` is synchronous and single-threaded; heavy read models block
  every request. Worker-thread isolation is the eventual fix, not justified at current load.

### Security
- Verified strengths: scrypt + `timingSafeEqual`, HttpOnly sliding sessions, CSRF on every
  POST, nonce CSP, HSTS when HTTPS, `X-Frame-Options: DENY`, rate limits, no secrets in the
  tracked tree.
- **FIXED:** CSP violation reporting (`report-uri /csp-report`, CSRF-exempt by exact path,
  query strings stripped before storage).
- **OPEN:** no TOTP/passkeys; no automated restore drill in CI (the tool exists now).

### Testing and DevEx
- **FIXED:** `node:test` suites for scoring, readiness, pricing, study plan, session state
  and appearance presets; CI runs them.
- **FIXED:** `tools/README.md`, `docs/README.md`, one-off root scripts moved to `tools/legacy/`.
- **OPEN:** no linter/formatter; docs/audits history is still large.

---

## 4. Work delivered in this pass

**Engineering**
- Phase 1: exam-pool aggregate, practice autosave, client error handler + skeletons,
  meta descriptions, audit-log retention, seed-parity tool.
- Phase 2: seed materialisation, unit tests, versioned migrations, metrics endpoint,
  first half of the `queries.js` split, accessibility gate in the smoke suite.
- Phase 3: certificate routes split, public-exam read model extracted, restore drill,
  CSP reporting, metrics persistence, appearance contract tests, docs/tools indexes,
  admin and client monolith splits.
- Early pass: three Lighthouse accessibility defects fixed (search-button name,
  dashboard prose links, settings tap target).

**Content**
- Labs: 153 -> 332 across 25 courses (DCA 0 -> 13, RHCSA 0 -> 34, SUSE SCA 0 -> 43,
  LFCS 0 -> 27, CKS 0 -> 24, plus more), every batch gated and seed-synced.
- Lessons: ACT 137/137 and MCAT 151/151 now pass the teaching gate.
- Videos: non-video links removed, in-course duplicates removed.

---

## 5. Plan (in priority order)

1. **Finish the content quality pass on the existing banks** (owner priority):
   MBE lessons, then the remaining courses that fail the teaching gate, one course per
   agent, gate-checked. Then the gold-standard rewrites for the 138 banks below it.
2. **Video curation:** resolve the 237 title/lesson mismatches and 155 missing channel
   entries; decide whether the 87 cross-course reuses are intentional.
3. **Static type checking:** one owner decision - allow a dev-only `typescript`
   dependency, or accept editor-only `@ts-check`.
4. **Security depth:** TOTP or passkeys for accounts, CSP report triage from the new
   events, restore drill in CI.
5. **Exam bank expansion (last):** deepen the 18 exams under 150 questions, replace
   cross-course duplicates where the owner wants unique items, grow case studies.

## 6. How to reproduce

```powershell
node tools/audit-banks.mjs          # library-wide question/option/video inventory
node tools/audit-videos.mjs         # video classification (--fix to apply)
node tools/check-teaching-content.mjs --issues
node tools/gold-check.mjs --all
node tools/validate-content.mjs --strict
node tools/seed-parity.mjs          # fresh seed vs a target database
node tools/restore-drill.mjs        # newest backup is restorable
node --test "tools/unit/*.test.mjs"
```

Sandbox verification (never the instance on port 3000):

```powershell
$env:PORT="3100"; $env:LMS_DATA_DIR="<temp>\data"; $env:LMS_SECRET="audit-secret-123"
$env:LMS_ADMIN_EMAIL="audit@certforge.test"; $env:LMS_ADMIN_PASSWORD="audit-pass-123"
node server.js
```
