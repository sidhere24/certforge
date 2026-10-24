# CertForge LMS — full panel audit, 24 October 2026

Scope: fresh pass, one day after AUDIT_2026-10-23. Method: **live walkthrough on a sandboxed instance**
(fresh database, admin + learner accounts, interactive clicks, wizard completion, mock draws, lesson
completion, flashcard grading), a cloned measurement harness (`tools/audit-shots-1024.mjs`) capturing 12
pages × 2 viewports into `docs/audit-2026-10-24/`, Lighthouse on `/`, `/book`, `/pricing`, plus two
code-audit tracks (business mechanics; PWA/security/architecture) with file:line evidence.

Baseline that held: Lighthouse 100/100/100 (no failures) on `/`, `/book`, `/pricing`. Smoke suite logic
intact. Zero horizontal overflow at 390 px on all 12 pages. Landing anchors all resolve. No console errors.
No SQL injection; CSP/CSP-nonce/audit-log posture is genuinely good.

What changed since yesterday: **nothing regressed**, but the walkthrough went where the screenshots
cannot — and found the defects that matter for conversion and trust. They are all in flows, not pixels.

---

## 1. Findings verified live (evidence, not theory)

### P0 — The onboarding diagnostic grades a different question set than it shows

`POST /onboarding/diagnostic` re-runs `ORDER BY RANDOM()` at grading time instead of grading the drawn
set (`src/routes/auth.js:626-628` render draw, `auth.js:667-673` grading re-draw). **Verified live:** I
answered all 10 rendered questions 100 % correctly (correct answers pulled from the local DB's
`correct_index`), and the wizard returned **1/10**.

Impact: every new learner's diagnostic is meaningless. The score is then **never stored anywhere**
(`auth.js:685` hidden field only; `savePrefs` has no column, `queries.js:437-452`), yet step 4 claims
"personalized plan based on your diagnostic". This is the single worst first-impression defect in the
product: a learner who knows the topic sees "1/10" and concludes the site is broken, or that they know
nothing — and the "plan" that follows carries no signal it can actually use.

### P0/P1 — A timed mock dies on refresh, and mobile browsers evict tabs constantly

Answered Q1 → "Next" (Q2, 1 answered) → reloaded `/mock/SC-300`: **fresh 60:00 clock, 0 answered**.
Navigation away does the same, with no resume prompt on the Today page (verified: no "mock in progress"
affordance). Answers are never saved server-side; the draw may even re-shuffle.

Impact: the mock is the product's money page — 40 questions, 60 minutes. On mobile, iOS Safari evicts
tabs on app-switch and backgrounding is routine. Losing a 30-minute sitting on a notification banner is
not an edge case; on phones it is the *default* failure mode. This single defect explains churn out of
the most valuable flow in the product.

### P1 — The hero's own promise dead-ends into a login wall

Guest clicks **"Take a free timed mock"** → `/mock/SC-300` → `/login?next=…` with the copy "Welcome
back. Pick up where you stopped" — addressed to a *returning learner*, shown to a *first-time visitor*.
The signup's promise is "no card, no trial clock"; the first click demands an account and speaks the
wrong dialect. Same for "Get your code" (referral) → `/login`, and the landing's referral band is not
explorable as a guest at all.

### P1 — The certificate is sold in one place and given away in another

`createCertificate` runs for any passed attempt with no entitlement check (`routes/readiness.js:202-233,
661-713`, "The certificate is FREE"), while `/pricing` sells "readiness certificate" as a Sprint
Pack deliverable (`routes/pricing.js:86, 91, 120, 284`) and the referral band points at paid value.
Verified live on `/pricing`: "Sprint Pack — The timed mock, the readiness verdict and the readiness
certificate … A readiness certificate for one exam". Pick one truth; right now the free tier includes it
and the paid tier claims to include it.

### P1 — Order creation is a state-mutating GET that burns discounts permanently

`GET /pricing/order` creates the order, **consumes referral credits**, and records the "first purchase"
discount marker — before any payment (`routes/pricing.js:332-406`; `queries.js:1698-1704` keys the
20/15 % off any `discount_applications` row). Consequences, all code-verified:

- Any asset-hosting user (or a preview thumbnail) can fabricate orders; GET is CSRF-able via `<img>`.
- One abandoned checkout permanently downgrades that learner to the 5 % repeat rate with zero paid orders.
- The advertised friend reward "+ an extra mock" is **dead code**: credits only apply to buyers already
  entitled on that exam (`pricing.js:366-370`); for a non-entitled user the draw consumes the credit but
  the POST gate doesn't count credits, so the sitting is silently discarded (`readiness.js:305-307, 379,
  405`). The share text promises it live ("20 % off your first Sprint Pack, plus an extra mock").

### P1 — Commerce integrity gaps around the admin grant

`grantEntitlement` in the admin order route is unconditional — double-POST an already-paid order and you
get a second, unlimited-duration entitlement row (no upsert; `admin.js:672-681` vs `pricing.js:347, 425-
433`). No refund/revocation path exists anywhere despite the same-day-refund FAQ promise. Pending orders
never expire. Band (₹?/$?) is self-selectable via cookie/URL; the documented price floor is not enforced
after stacking discounts. A Sprint order without `exam=` grants a scoped-but-vacant entitlement.

### P1 — Security deltas (everything else about the auth shell is excellent)

- **No HSTS header anywhere** (`util.js:267-290`): one line to fix; browser never learns to enforce HTTPS.
- **No idle session timeout and no session rotation at login** (`auth.js`): a room-shared tab is valid
  for the full 14 days; a planted anonymous `lms_session` survives login.
- **Account-lockout is a victim-DoS vector**: knowing an email is enough to lock an admin out for 15 min
  in 10 attempts (`routes/auth.js:546`). Legit for spray defense, wrong for targeted abuse.
- Register still enumerates known emails ("already exists", `src/auth.js:124`).

### P1 — iOS PWA polish is half-done

- `black-translucent` status bar + **no `safe-area-inset-top` anywhere** (`styles.css` uses bottom only,
  lines 737/1793/1826/1840/1988/2062): in standalone mode the topbar collides with the notch/Dynamic Island.
- No `apple-touch-startup-image` splash links; `apple-touch-icon` reuses the 192 icon (no 180/192 maskable).
- `100vh` used at `styles.css:691,693,1287` — oversizes in iOS standalone; should be `100dvh`.
- No storage-persistence story: the 7-day ITP/eviction cap on `lms_session` silently logs a learner out
  after a week away. Data is server-side so nothing is lost, but the session death is invisible.
- Manifest `orientation: portrait-primary` locks tablets; `manifest.id` contains a query string.

### P2 — Content/journey nits seen in the live catalog and deck

- **Retired courses sit inline at the top of the default list** (SC-400 "Retired", DP-203 "Retired
  2025-03-31", MS-203, AI-102, AZ-204 …) with no filter or demotion. A learner choosing an exam today
  should never land on a dead exam without friction.
- Some rows lack the hours estimate (SUSE-SCA, CKS) — the metadata column becomes inconsistent.
- Vendor chip "All132" concatenates the label and count without a space.
- Recall deck: Student One is enrolled in exactly one course, yet the due deck mixes cards from ~9 exams
  (SC-500, MS-102, SC-200…) with no focus filter. Spread-review may be intentional; a "focus on my exam"
  toggle is missing.
- Wizard shows **5 steps for a 4-step flow** (`components.js:396-410` defaults `total=5`): the progress
  bar caps at 80 % forever.
- Google OAuth signups bypass the wizard entirely (`auth.js:755-773`); approval-mode users never reach
  `/onboarding` after approval (entries check no enrollment; only register POST does).
- Required exam date with no "I haven't booked yet" option (`auth.js:686-688`); `target_days` hardcoded
  to 30 regardless of the chosen date (`auth.js:710`).

### P3 — Cosmetic

Landing H1 uses `<br>` between the two sentences — fine visually; screen-reader flattening renders
"life.Walk" with no space. Desktop "small target" counts (dozens on dense tables) are inline links, not
standalone controls; the mobile sub-44 px leftovers are the known inline links/checkboxes.

---

## 2. Role-by-role verdicts

| Role | Verdict after walking it live |
| --- | --- |
| **Founder/CEO** | The economics thesis — free learning forever as trust, paid as the verdict, booking as the future margin — is coherent and now competitor-harding (every study-material reseller is per-exam; you are the referrer's *auditor*). But the site currently breaks its own funnel in three places (diagnostic garbage, mock loss, login-wall hero), and revenue engineering (order flow) is honest but brittle. **Sequence: fix the free loop before adding any payment partner.** |
| **CTO** | Keep the zero-dependency stack; it is defensible at team-of-one and the security work is above industry average. Guard it with: HSTS, idle timeout, login rotation, and a nightly `backup` + smoke gate before deploys. Design for SQLite's single-writer limit; migrate session writes + rate counters to their own DB only if write contention is observed (metric: `busy_timeout` hits). Do NOT adopt Express now; do adopt `100dvh` and a memory of "no getters, no magic". |
| **CIO/Infra** | Deploy posture (tunnel + docker restart + healthz + backups) is right-sized. Add: log retention policy, an ops runbook page (what breaks first: disk full from `data/outbox`), and cap + rotate outbox files. |
| **CMO/Growth** | The landing is a long deliberate argument whose stops all land — rare and good. Three funnel leaks leak the money: (a) hero mock CTA → login; (b) diagnostic scores garbage → trust break at minute 3; (c) no social proof objects anywhere (numbers exist; *one personal sentence* is missing). Fix a+b and the paid CTA timing sorts itself. |
| **Shopify/Product manager** | Paywall copy says the certificate is paid; code says free. The free-mock promise says "free forever"; enforcement is a rolling 30-day window. Order page says "the card country governs" but there is no card. These drifts are invisible to marketing and fatal to a buyer who reads twice. Raising copy-to-code agreement to ZERO drift is the next product milestone — it is cheaper than any feature. |
| **Sales** | The manual-order flow can close deals personally (email → UPI/bank → grant). It cannot scale and it leaks: GET-creates the order, credits burn before payment, double-grant duplicates. Fix the mechanics first (Phase 1) so the first real cheque isn't also the first reconciliation error. |
| **Marketing-ops** | `?ref=` capture works globally (90-day HttpOnly) and register echoes it correctly. Missing: the referral explainer must be public; tracking of the landing's promise cards; UTM handoff into the order confirmation email. |
| **Psychologist (motivation)** | Diagnostic → plan is your commitment device; it currently produces a false negative at the exact moment of identity formation ("I am someone preparing for SC-300"). Fixing the P0 also fixes the psychology: the learner needs one *competence story* in the first 10 minutes. Consider framing the 1/10→N/10 delighted surprise as a feature — "your first fact" — not just a score. |
| **Behavioural scientist (habit)** | Habit loop is sound (plan → lesson → habit grid). Attendance friction dominates: mock-loss and 7-day cookie eviction both kill streaks silently. Losing one streak is滑动 a churn event; persisting mocks server-side is habit insurance. |
| **Lead developer** | The `routes/readiness.js` POST re-check vs GET draw logic divergence (free-quota, credits) is where two "right" implementations disagree. Single-sourcing the gate in `src/pricing.js` (one function: `canDrawMock(user, exam) → {allowed, reason, upsell}`) prevents this class permanently. |
| **UX web/mobile designer** | All placement rules from yesterday hold. The missing move is **empty-state and continuity design**: mock resume, post-wizard "here is why the plan looks like this", post-lesson "you just unlocked X" micro-celebration. Screens are honest; the *arcs* between them are not yet designed. |
| **Engineer (performance)** | 100 across the board on Lighthouse; no console errors; statics immutable+gzip. Watch gzipSync CPU at scale; move to precompressed + etag revalidation before you exceed ~100 concurrents. |
| **Cyber-security lead** | Strong shell (CSP-nonce, CSRF global, scrypt, parameterized SQL, audit log). Close the four deltas above and re-run the security suite after every order-flow change. |
| **Cyber forensics** | Audit log records the admin grants and order actions; add the order payload (plan, exam, discount rows) *at grant time* so a later dispute has context. Persist click-source (`?ref=`) into `exam_link_clicks.referer` for the affiliate reconciliation you will need with the voucher partner. |
| **QA/forensics of flows** | The smoke suite (108 checks) covers HTTP behavior, not state arcs. Add flow tests: (a) diagnostic renders A, grades A; (b) mock survives reload/resume; (c) unpaid order leaves credits/discount intact; (d) grant twice = still one entitlement. These four tests would have caught all P0/P1s above. |
| **Copy editor** | Voice is uniform, honest, specific. Fix the three copy/code drifts (certificate, free-forever, band) without losing the voice — the drifts are the copywriter trusting too far. |
| **Data analyst** | `exam_link_clicks` (20 rows, all direct) has almost nothing to analyze yet; orders (5, all pending) same. Build the weekly digest query *now* so the day you launch ads, history exists: signups/day, wizard completion rate, mock completion rate, free→paid conversion by band. |
| **Accessibility reviewer** | Sub-44 px inventory unchanged (inline links + checkboxes). Add `aria-current="step"` to the wizard indicator and a visible "step X of 4". |
| **Legal/compliance** | Refund promise exists in FAQ without a mechanical refund path — align code or copy. The affiliate disclosure policy is exemplary (conditional only when a link actually earns). Retired exams published with "Retired, no longer supported" is correct; make the *why* one line. |
| **Ethicist** | The band/₹₹ geography pricing is self-selectable; if you keep it, say plainly "we can't verify your country; choose honestly". Honesty is already the brand; extend it here. |

---

## 3. The founder's "would I spend time and money?" (direct answer)

**Time: yes, unconditionally — and on exactly four flows** (fix diagnostic → delightful first plan;
mock persistence; lesson-arc polish; referral share loop). These four compound.

**Money: yes, but only three spends before feature work:**
1. **Stripe Checkout** ($0 fixed, % of revenue) — converts the honest manual flow into a real funnel; webhook calls the existing `settleOrder`.
2. **Voucher partnership deposits** — see the marketing plan: CompTIA partner/CAPP rate first (baseline certs, highest volume), then PeopleCert (ITIL/PRINCE2) and LPI. EC-Council has an open affiliate + partner eStore. This is the "book the exam from us → discount" promise made real, with margin, and the code (`exam_links`, disclosures, `/go/:id`, click ledger) is already built for it.
3. **Nothing else.** Not ads, not App Store, not a framework rewrite. The P0 set costs zero dollars and blocks everything expensive from being DRUNK on garbage data.

**Would I spend more time on this site as a user?** After the four fixes: yes — the verdict loop
(free mock → per-domain gap → targeted revision → paid second mock on your own money-line) is a
superior learning flywheel to every "question dump" competitor, and the honest disclosure posture is
better moat than any feature list.

**Would I switch stack?** No. Fix the deltas; the stack is a cost advantage, not a liability.
