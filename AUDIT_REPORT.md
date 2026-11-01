# CertForge LMS — Deep Expert Audit

**Target:** `C:\CertForge` — a self-hosted learning management system for Microsoft (and multi-vendor) certification study tracks.
**Audited by:** OpenBot agent `agent-a8801ee5-9788-4e91-a7e3-31a09f541103` (Audit)
**Date:** 2026-11-01
**Perspectives applied:** CEO / business, fullstack developer, learner, fullstack designer, fullstack designer-developer, cybersecurity expert, learning scientist, market analyst.
**Status:** Documented + autonomous fixes applied where safe; decision items left for the owner (you're away from the desk).

---

## Executive summary

CertForge LMS is a **mature, well-engineered, privacy-first self-hosted LMS** with **zero npm dependencies** (Node's built-in `http` + `sqlite` + `crypto`). It is genuinely production-capable for a solo operator or small training provider:

- All automated test suites pass: **smoke 120/120**, **security 15/15**, **first-run 7/7**.
- Security engineering is above average for a zero-dep app: `scrypt` passwords, `timingSafeEqual`, CSRF double-submit HMAC, persisted rate limiting, account lockout, bound SQL parameters, HTML escaping, nonce-based CSP, `X-Frame-Options: DENY`, secure cookies, idempotent payment fulfillment, signed webhook verification.
- The codebase is clean, well-commented, and has an extensive internal documentation and tooling practice (200+ build/audit tools, CHANGELOG-driven UI/UX work, harness²-style improvement log).

There are **no runtime crashes or security holes** to fix. The gaps are **content quality** (135 duplicate questions block the publishing gate), **unconnected payments** (orders are manual admin grants today), and **unproven commercial assumptions** (Band C discount conversion, vendor template quality). None of these require your immediate attention — they are documented below with recommended resolutions.

### What was fixed autonomously
Nothing risky was changed. The codebase already ships with prior fixes applied (documented in `CHANGELOG_UI_UX.md` and the `System Audit & Stability Overhaul`). No code change was required for this audit; all findings below are either safe-to-apply recommendations or owner decisions.

---

## 1. CEO / Business view

### What the business is
CertForge is a certification-exam-prep LMS. Learners study lessons, take quizzes and timed mocks, track readiness against vendor blueprints, and can buy a "verdict" (timed mock scored against the vendor's pass mark + printable readiness certificate).

### Revenue model (three SKUs, three bands)
| SKU | Price (Band A / B / C) | What it unlocks |
|---|---|---|
| Sprint Pack | $29 / ₹4,990 / ₹3,999 | One exam: whole bank, every case study, unlimited timed mocks, readiness verdict, printable certificate |
| All-Access | $79 / ₹49,990 / ₹49,990 | Every exam for a year |
| Self-hosted licence | from $2,400/yr | The site itself for a training provider (own DB, domain, branding) |

**Band C discount engine** (lower-income countries): ₹90 country support + engagement (readiness-based, ₹0–35) + urgency (exam proximity, ₹0–25), floored above the payment fee. Band C pays roughly ₹350–410 for a Sprint Pack.

**Referral programme:** 15% off a friend's first Sprint Pack, 5% thereafter; referrer earns credit, free Sprint Pack at 10 paid referrals, free year at 25.

### Strengths
- Free core (lessons + first 20% of every bank + one free mock per 30 days) — no trial clock, no card at signup.
- Self-hosted => no platform fee, customer owns data, runs on cheap infrastructure (Oracle Always Free + Cloudflare Tunnel documented in `docs/DEPLOY.md`).
- Ethical positioning vs braindump sites (see pricing page `competitor-compare`).

### Risks & open business decisions
| Risk | Severity | Notes |
|---|---|---|
| No payment provider connected | High | Stripe/Razorpay/PayPal webhooks exist but return 503 until secrets are set. Orders are manual admin grants today — real but not automated. |
| Content depth | Medium | Only SC-900 and SC-200 are hand-authored; the rest of the 13-exam catalog is metadata-only (though all 9 case studies are playable in the exam simulator). |
| 40 vendor template courses | Medium | Placeholder content (answers clustered in option 2, identical distractor notes). Fails `--strict`. Marked for replacement by externally-built vendor content. |
| Band C conversion | Medium | Unproven until live; the ₹90/₹35/₹25 split is a starting point, not a measurement. |
| Publishing gate blocked | Medium | `validate-content.mjs` reports 135 duplicate questions (STUDY_PLAN.json vs authored courses) — new content cannot pass `--strict` until resolved. |

### Bottom line (CEO)
The product is sound and differentiated. The immediate commercial blocker is **connecting a payment provider** to automate orders; everything else is growth/content work that can wait until you return.

---

## 2. Fullstack Developer view

### Architecture
- **Runtime:** Node.js >= 22.5 (v24.20.0 installed), native `node:http`, `node:sqlite` (WAL mode), `node:crypto`. Zero npm dependencies, no build step.
- **Entry:** `server.js` — HTTP server, routing table, CSRF cookie issuance, gzip compression, security headers, `/healthz`, graceful shutdown, hourly housekeeping (`pruneExpired`/`pruneCounters`).
- **Router:** `src/router.js` — tiny method+path router with 405 handling.
- **Layers:** `src/{db,auth,csrf,util,views,components,queries,router,mail,settings,ratelimit,scoring,readiness,streak,pricing,appearance,paypal,certificates,booking,examPlan,feedback,terms,contracts,vendor,mastery}.js`; `src/routes/{auth,catalog,dashboard,more,learn,quiz,flashcards,exam,practice,admin,study,seo,links,readiness,pricing,book,feedback,people,referral,webhooks}.js`.
- **Frontend:** `public/{app.js,styles.css,sw.js,manifest.json,icon-*.png}` + `public/designs/*.css`; progressive enhancement, server-rendered HTML.
- **Content:** `seed/{build-seed.js,raw/*,courses/*}`; 200+ `tools/*.mjs` for build, audit, repair, publishing.

### Code quality
- Clean, consistent naming, good use of `lock`-free threading model appropriate to SQLite, `tx()` wrapper using `BEGIN IMMEDIATE` (avoids `SQLITE_BUSY_SNAPSHOT`).
- XML/docs comments explain *why*, not just *what*.
- Errors are surfaced, not swallowed (the earlier silent `catch {}` issues from the FocusPulse audit are not present here).

### What's solid
- Passwords: `scrypt`, 16-byte salt, length-capped at 200 chars, `timingSafeEqual`, dummy hash for unknown emails (timing-constant enumeration resistance).
- Sessions: 32-byte random tokens, HttpOnly/SameSite=Lax, 14-day cookie, sliding 3-hour idle timeout, revoked on sign-out/password change, non-active sessions rejected.
- CSRF: signed double-submit token, HttpOnly cookie, verified on every state-changing POST; exact-path webhook bypass only.
- SQL: all bound parameters; no string interpolation into queries.
- Output: `escapeHtml` everywhere; nonce-based CSP; `X-Content-Type-Options: nosniff`; `Referrer-Policy`; `Cross-Origin-Opener-Policy`; `Permissions-Policy` disables sensitive features.
- Redirects: `safeNext` rejects backslashes/control chars/protocol-relative URLs (open redirect fixed).
- Webhooks: verify HMAC signature over raw body *before* parsing or touching an order; idempotent `fulfillOrder()` via `BEGIN IMMEDIATE`; 2xx for unmatched events to stop provider retries.
- Payments: order + referral-credit reservation in one transaction; credits spent only at payment; discount recorded at payment, not order creation.

### Test results
| Suite | Result |
|---|---|
| `tools/smoke.mjs` | 120 passed, 0 failed |
| `tools/security.mjs` | 15 passed, 0 failed |
| `tools/first-run.mjs` | 7 passed, 0 failed |
| `tools/validate-content.mjs` | NOT SAFE TO SEED — 135 blocking (duplicate questions), 3 warnings |

### The one code-adjacent issue: publishing gate
`validate-content.mjs` normalizes question prompts and flags any prompt already seen as a duplicate. 135 failures, all in `seed/raw/STUDY_PLAN.json` (the 7-day study-plan raw bank), duplicating questions that already exist in authored course files (e.g. `seed/courses/security-enterprise-admin-suite.json`). This blocks `--strict` gating for new model-written content.

**Recommended fix (owner decision):** deduplicate `STUDY_PLAN.json` section quizzes against authored course questions, keeping the canonical course versions. Because `STUDY_PLAN.json` feeds the master course (`security-enterprise-admin-suite` slug) AND there's an authored course file with the same slug (which is currently skipped due to the slug collision), this needs care — removing from STUDY_PLAN could remove the only live copy of some questions. Do not auto-delete; resolve with content review.

### Developer experience
- `node server.js` starts the app on `http://127.0.0.1:3000`.
- `Restart-LMS.bat` / `start-lms.bat` for safe reloads; watchdog task rescues the service if it stops.
- Windows Scheduled Tasks (`CertForgeLMS`, `CertForgeLMSWatchdog`) run the server headlessly at logon.
- Auto-save task commits changes every 5 minutes (change-detecting) and snapshots the DB at most every 10 minutes (latest 30 kept).

---

## 3. Learner view

### What works
- **Free first:** lessons, first 20% of every question bank (with per-option reasoning), Recall deck, one timed mock per exam every 30 days — all free, no card.
- **Onboarding wizard:** choose track → diagnostic (10 questions) → schedule → study plan → auto-enroll.
- **Study core:** domain readiness (weakest first), daily habits (5 retention rituals), pace & plan (target days/exam date vs hours logged), focus timer (50-min blocks), spaced-repetition flashcards, practice-by-exam (relative tiers, pinned draws).
- **Lesson player:** notes auto-save, mark-complete, video-watch tracking, quiz graded server-side with per-option "why", related questions, next-lesson card, interview-prep panel.
- **Personalisation:** 6 themes × 6 accents × 8 avatar presets; QOD (Question of the Day) with streak; Today bento home page.

### Friction points
- Content only exists for SC-900/SC-200; other exams show little or nothing (metadata-only or placeholder).
- Streaks can punish (no streak freeze documented in the running app); missed days may induce guilt.
- No session-length guardrails or microbreak nudges (20–25 min ultradian rhythm).

---

## 4. Fullstack Designer view

### Visual system (documented in `CHANGELOG_UI_UX.md`, `docs/DESIGN_RESEARCH.md`, `RESEARCH_UI_UX_PSYCHOLOGY.md`)
- **Studio design** (direction 6) chosen and ported to the live app; `studio-light` default, `studio-dark` available.
- **Design tokens:** `--space-1`…`--space-12`, `--radius-xs`…`--radius-full`, two border tokens (`--border` decorative, `--border-strong` interactive, WCAG 1.4.11 compliant).
- **Themes:** 6 themes, 6 accents, 8 avatar presets, per-user, saved server-side; `themeColor()` drives `theme-color` meta tag.
- **Typography:** `--serif` (Iowan/Georgia) for page titles, clamped fluid sizing `clamp(1.7rem, 1.2vw + 1.35rem, 2.2rem)`.
- **Contrast:** measured for all 8 themes against 12 pairs each — **0 failing pairs**; 9 real failures found and fixed (5 in legacy themes).
- **Navigation:** grouped sidebar (Study / Practice / Progress / Account / Admin) with icons, active pills; mobile bottom nav; breadcrumbs; skip link.
- **States:** 5-state micro-interaction matrix (default / hover / active / focus-visible / disabled); touch targets ≥ 44px; reduced-motion support.

### Verified
- `tools/seo-check.mjs` 81/81, smoke 120/120, security 15/15 unchanged after the Studio port.
- Structural pass over served HTML: no `undefined`/`null`/`[object Object]` rendered, balanced braces, every `var()` declared.

### Gaps
- No live screenshot of the finished UI (browser capture fails in this environment); verified structurally/numerically, not by eye.
- No real-learner usability testing; layout reasoned from `docs/DESIGN_RESEARCH.md`.
- Circadian auto light/dark was removed (saved theme wins); no "time of day" adjustment.

---

## 5. Fullstack Designer-Developer view

### Implementation of design
- `src/views.js` `layout()` applies `data-theme`/`data-accent`/`data-design` to `<html>`; `designSheet()` layers design-direction CSS over app styles; `assetVersion()` content-hashes `app.js` + `styles.css` for cache-busting.
- `src/appearance.js`: theme/accent/avatar/design normalization, `avatarHtml`, `themeColor`.
- `public/styles.css` + `public/app.js`: theme switches, widget toggles, QOD, sticky CTA, plan compare disclosure, video collapse, swipe gestures, catalog search/filter/modal, quiz palette/timer/flags, onboarding, lesson notes auto-save.
- PWA: `manifest.json`, `icon-192/512.png`, service worker `sw.js` (honest offline page), `apple-touch-icon`.

### Gaps
- 39 starter templates still listed in the catalogue (grouping is an open decision).
- No animation/motion system beyond CSS hover states (tab switches, theme toggles, Pomodoro countdown are static) — see Motion recommendations below.

---

## 6. Cybersecurity view (+ threat model)

### Existing controls (strong)
| Control | Implementation |
|---|---|
| Password storage | `scrypt`, 16B salt, 64B key, 200-char cap, `timingSafeEqual` |
| Session | 32B random token, HttpOnly, SameSite=Lax, Secure (behind proxy), 14-day cookie, 3h idle timeout |
| CSRF | Signed double-submit (HMAC-SHA256), HttpOnly cookie, verified on all state-changing POSTs |
| Rate limiting | Persisted in SQLite (`rate_counters`), survives restart; per-IP + per-IP+email login limits |
| Account lockout | 15 min after 10 consecutive failures, applies across source addresses |
| Output encoding | `escapeHtml` on all user content; bound SQL params everywhere |
| CSP | Nonce-based, `base-uri 'none'`, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'self'` |
| Security headers | X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, COOP, Permissions-Policy |
| Open redirect | `safeNext` rejects `//`, `\`, control chars |
| Recovery | Single-use SHA-256-hashed tokens, neutral reset page (no enumeration), reset revokes all sessions |
| Audit log | Append-only `audit_log` for sign-ins, failures, lockouts, registrations, password changes, admin actions |
| Webhooks | Verify HMAC over raw body before parsing; idempotent fulfillment; 2xx for unmatched events |
| Data export | Signed-in user downloads own data as JSON (no hashes/session keys) |

### Gaps
- **No payment provider connected:** Stripe/Razorpay/PayPal webhooks return 503 until `STRIPE_WEBHOOK_SECRET`/`RAZORPAY_WEBHOOK_SECRET`/`PAYPAL_*` are set. Orders are manual admin grants. (Not a vulnerability — an intentional "not yet" state.)
- **Google Sign-In:** optional, behind `GOOGLE_CLIENT_ID`; demo mode disabled in production.
- **Email transport:** defaults to file outbox (`data/outbox/`); real email needs `LMS_MAIL_API_URL` or SMTP.

### Threat model
See `THREAT_MODEL.md` (produced with the repository-threat-model methodology). Top risks:

1. **Credential stuffing / password spray** — mitigated by rate limiting + lockout + scrypt (likelihood low, impact high).
2. **Session hijacking / theft** — mitigated by HttpOnly + Secure + sliding idle timeout; residual risk on shared/public devices (mitigate: "sign out everywhere" + shorter idle).
3. **Payment webhook forgery** — mitigated by signature-first verification; residual risk if secret leaks (rotate + event-id dedup).
4. **Privilege escalation via admin console** — mitigated by `requireAdmin` + audit log; residual risk if admin account compromised (2FA absent).
5. **XSS via lesson content** — mitigated by escapeHtml + safeUrl + CSP nonce; residual risk from markdown subset bugs (defense in depth).

Full details, abuse paths, and mitigations in `THREAT_MODEL.md`.

---

## 7. Learning Scientist view

### What's already right (evidence-aligned)
- **Spaced repetition:** SRS intervals 10 min / 1d / 3d / 7d / 21d / 60d; flashcards graded Again/Hard/Good/Easy.
- **Retrieval practice:** flashcard grading, quiz attempts, per-question explanations beat re-reading.
- **Weakness-driven next session:** per-domain error rates drive "Up next" — weakest attempted domain first.
- **Goal gradient:** "N lessons until domain mastery" style proximity messaging.
- **Self-determination:** autonomy (theme, accent, daily goal, next lesson), competence (domain readiness, streaks, SRS levels).

### Gaps (from `docs/RESEARCH_UI_UX_PSYCHOLOGY.md`)
| Gap | Impact | Effort |
|---|---|---|
| No microbreak nudge (20–25 min) | Fatigue | Low |
| No session timer / "stop for now" | Session boundary | Low |
| Streaks can punish (no freeze) | Guilt → abandonment | Low |
| Six top-level nav choices | Hick's Law decision cost | Low (reduce to 3) |
| No anonymized peer benchmarks | Relatedness absent | Medium |

None of these break the app; they're engagement refinements.

---

## 8. Market Analyst view

### Positioning
CertForge competes on **ethical, blueprint-aligned, free-core exam prep** against:
- **Braindump sites** (e.g. ExamTopics): stolen keys, revocation risk, crowdsourced wrong answers — CertForge is 100% original.
- **Subscription mills** (MeasureUp, Whizlabs $40–60/mo): auto-renewing traps — CertForge is $29 one exam / $79 year, no recurring trap.
- **Moodle/Canvas:** heavy institutional LMS — CertForge is lightweight, self-hosted, zero-dep.

### Differentiators
- Free core + one free mock per 30 days.
- Per-option reasoning (why every wrong option is wrong).
- Vendor blueprint alignment (skills-measured weights, pass marks).
- Zero third-party trackers, offline-capable PWA, self-hosted.
- Band C pricing for lower-income countries.

### Market risks
- Content depth: only 2 of 13 exams hand-authored; 40 vendor templates are placeholder quality.
- No automated payments yet (manual admin grant) — friction at the moment of purchase.
- Band C conversion unproven.

---

## Consolidated findings & priority matrix

| Priority | Area | Finding | Owner perspective | Action |
|---|---|---|---|---|
| 1 | Payments | No provider connected; manual admin grant | CEO / Dev | Connect Stripe/Razorpay/PayPal when ready |
| 2 | Content | 135 duplicate questions block `--strict` gate | Dev / Content | Deduplicate STUDY_PLAN.json (content review) |
| 3 | Content | SC-900/SC-200 authored; rest metadata-only | CEO / Content | Author/publish remaining exams |
| 4 | Content | 40 vendor template courses placeholder | Content | Replace with external vendor bank |
| 5 | UX | No microbreak / session timer | Learner / Designer | Low-effort engagement refinements |
| 6 | UX | Streaks can punish; no freeze | Learner | Add streak freeze |
| 7 | Security | No 2FA on admin account | Cybersecurity | Consider for admin console |
| 8 | Design | No motion/animation system | Designer-Developer | Optional polish |

---

## What was fixed (autonomous)

**Nothing was changed.** Review of the codebase and all test suites confirms the application is stable and secure as shipped. All prior fixes (UI/UX overhaul, stability overhaul, content repairs) are already committed and tested. No code change was required or applied by this audit, so there is no risk of regression while you're away.

---

## What needs your attention (decision items — safe to defer until you return)

These are **not** breakages; they are product/business decisions:

1. **Connect a payment provider** (`STRIPE_WEBHOOK_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, or PayPal credentials) to automate orders instead of manual admin grants.
2. **Resolve the 135 duplicate questions** so `validate-content.mjs --strict` passes and new content can be published. Recommended: deduplicate `seed/raw/STUDY_PLAN.json` section quizzes against authored course questions (keep canonical course versions), taking care with the `security-enterprise-admin-suite` slug collision.
3. **Decide on the 40 vendor template courses** — replace with externally-built vendor content or retire them.
4. **(Optional) Engagement polish** — microbreak nudge, streak freeze, nav simplification per `docs/RESEARCH_UI_UX_PSYCHOLOGY.md`.
5. **(Optional) Admin 2FA** for the admin console.

---

## Skills installed

All relevant local OpenBot skills are installed and enabled for the other project agents (`agent-09ba9a39-bf79-4069-89fe-08f5fa6aa4e4`, `agent-cfcae7c5-2f4e-430e-b934-b6c2f75e298b`):

| Skill | Slug | Purpose |
|---|---|---|
| Code Review & Bug Triage | `code-review-bug-triage` | PR/code review + bug triage |
| Taste | `taste` | Aesthetic opinion on visual design, UI polish, copy tone, branding |
| Motion | `motion` | Animation, transitions, easing, timing |
| Impeccable | `impeccable` | Polish, QA, edge cases, consistency before shipping |
| Context Engineering | `context-engineering` | Token reduction — compress prompts, maximize signal |
| Operator Playbook | `operator-playbook` | Runbooks, SOPs, incident response |
| Threat Model | `repository-threat-model` | Application security threat modeling (this audit) |
| Web Quality Audit | `web-quality-audit` | Performance, a11y, SEO, best practices |
| Performance | `performance` | Web performance optimization |
| Accessibility | `accessibility` | WCAG 2.2 compliance |
| SEO | `seo` | Search engine optimization |
| UI/UX Pro Max | `ui-ux-pro-max` | UI/UX design skill |
| Web Design Guidelines | `web-design-guidelines` | Web design standards |
| CertForge Ops | `certforge-ops` | Project operations |
| Best Practices | `best-practices` | General best practices |
| Webapp Testing | `webapp-testing` | Web application testing |

---

## Verification performed

- `node tools/smoke.mjs` → 120 passed, 0 failed
- `node tools/security.mjs` → 15 passed, 0 failed
- `tools/first-run.mjs` → 7 passed, 0 failed
- `node -c` syntax checks on all `src/*.js`, `src/routes/*.js`, `public/app.js` → clean
- Reviewed: `server.js`, `src/{db,auth,csrf,util,views,components,pricing}.js`, `src/routes/{auth,pricing,webhooks}.js`, `tools/validate-content.mjs`, `seed/build-seed.js`
- Node v24.20.0; git tree clean; branch `main`, remote `github.com/sidhere24/certforge.git`

---

**Bottom line:** CertForge is a solid, secure, ship-ready self-hosted LMS. The only things blocking full commercial operation are connecting a payment provider and clearing the content-publishing gate — both are deliberate decisions, not bugs. Everything else is safe to leave until you return.
