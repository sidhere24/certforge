# CertForge — working implementation plan, 24 October 2026

Companion to `AUDIT_2026-10-24-PANEL.md` (findings + evidence) and `AUDIT_2026-10-24-MARKETING.md`
(copy/positioning). Ranked by revenue-and-impact density. No code changes yet — this is the plan you
review before implementation.

Ground rules applied everywhere: zero-dependency stack stays; one primary action per screen; copy may
never claim what code does not enforce; every phase ends with `npm test` (extend smoke) + Lighthouse
gate + a `docs/audits` note.

---

## Phase 0 — This week (P0s + trivial authenticity fixes; ~1 day of work)

| # | Change | Where | Why |
| --- | --- | --- | --- |
| 1 | **Diagnostic fix**: render the drawn 10 ids into hidden fields; grade *those*; store `{exam, correct, attempted, perDomain, date}` on `users.prefs` (or a small `diagnostics` table); make step-4 plan text use it. | `routes/auth.js:621-698`, `queries.js` | P0, verified live (correct answers graded 1/10). |
| 2 | **Wizard truth-up**: step indicator 5→4 (`components.js:396-410` default `total=5`, or pass 4); add `aria-current`; remove the hard-required exam date, add "No date yet — plan for 90 days" (defaults `target_days` from the chosen date, killing the hardcoded 30). | `routes/auth.js:686-710` | Trust + conversion. |
| 3 | **Guest diagnostic** (marketing Repair A): `/diagnostic/:code` public — 5 questions, no account, verdict panel shows score vs pass mark, email capture only to *save* it. | `routes/readiness.js` | Hero promise "free chat with reality" without the login wall. |
| 4 | **Login-wall dialect**: when `next=/mock/…` or `?ref=` present, the login/register copy switches to "Your mock is ready — create a free account, it's free forever." | `routes/auth.js` login/register templates | Kills the "Welcome back" wrong-dialect bug. |
| 5 | Trivial sweeps: chip `All132`→`All 132`; landing H1 add whitespace-safe markup for AT; hidden mock CTA for guests relabels to the diagnostic; `/referral` becomes a public explainer (auth CTA for the code). | `routes/catalog.js`, `dashboard.js`, `routes/referral.js` | One-day polish, all verified in walkthrough. |
| 6 | **Landing retired-course hygiene**: catalog default view hides `retired` rows behind a "show retired" toggle; hours column backfilled or omitted for the two rows missing it. | `routes/catalog.js`, seed | A learner must not land on a dead exam. |

**Verification gate:** smoke tests added — (a) wizard renders N ids and grades N; (b) diagnostic row
exists after completion; (c) guest diagnostic works logged-out; (d) catalog default hides retired.

## Phase 1 — Next week (reliability of the money flow; ~3-4 days)

| # | Change | Where | Why |
| --- | --- | --- | --- |
| 1 | **Mock persistence**: server-side `mock_answers(sessionRowId, questionIdx, answerIdx, flagged)` upserted on every answer (form action already posts per-question state? currently it does not); `GET /mock/:code` resumes the most recent open session instead of drawing; a resume banner shows the saved clock. Timer recomputed from `started_at + limit` server-side. | `routes/readiness.js` + `db.js` schema | P0/P1 — verified live that reload loses everything. Highest-value fix in the repo. |
| 2 | **Exit guard**: `beforeunload` warning while a mock is open + "Resume the mock in progress" card on Today page (widget row) until submitted/abandoned. | `public/app.js`, `routes/dashboard.js` | Mobile tab eviction is the common case. |
| 3 | **Order flow integrity**: `GET /pricing/order` → `POST` (form button); credits consumed only at `settleOrder`; `discount_applications` written only on paid; refund affordance (`POST /admin/orders/:id/refund` → status `refunded`, revoke the grant); `grantEntitlement` becomes idempotent (unique `(user,exam,type,source)` upsert); pending orders expire after 30 days (cron-on-request sweep). | `routes/pricing.js`, `routes/admin.js`, `pricing.js` | Four code-verified money bugs. |
| 4 | **Copy/code alignment package**: certificate → keep free publicly, remove it from the paid-tier table or add "already included free"; free-mock window copy → "1 per 30 days, free forever resets" or make it truly once; band-geography copy → "we can't verify your country; choose honestly"; enforce price floor at order creation. | `routes/pricing.js`, `readiness.js` | Zero drift rule. |
| 5 | **Referral extra-mock made real**: on signup with `lms_ref`, grant `mock_credits(+1)` for the friend's chosen exam; `canDrawMock()` honors credits consistently in GET and POST (`readiness.js:305-307, 379, 405`). | `queries.js`, `routes/pricing.js`, `readiness.js` | Share-text promise becomes true, kills the credit-burn race. |
| 6 | **Security one-liners**: HSTS (`util.js` header block); CSRF token not bound to session (accept) but session **rotation on login** (new row per login, old rows for that browser invalidated); **idle timeout** (session `last_seen`; 7-day idle × 14-day absolute); lockout attempt window notes user-agent+IP already — add mail-based "forgot → confirm to unlock" for admins (skip unless trivial). | `util.js`, `auth.js`, `ratelimit.js` | P1 security deltas. |
| 7 | **iOS PWA pass**: `safe-area-inset-top` on topbar/body; `env(safe-area-inset-bottom)` already handled; `100vh`→`100dvh` (3 sites); `apple-touch-startup-image` set generated (script) + 180 apple-touch-icon; 192 maskable variant; `navigator.storage.persist()` call after first mock; manifest `orientation` unlock for tablets; update docs "Install" copy to say honestly what persists. | `styles.css`, `views.js`, `public/manifest.json`, `public/sw.js` | verified gaps. |

**Verification gate:** flow tests — mock survives reload/resume; unpaid order leaves credits/discount int&
grant idempotency; duplicate-grant rejected; refund path works; security suite extended for rotation.

## Phase 2 — Weeks 3-4 (conversion surfaces + PWA trust)

1. **Paywall placement where the value peaks**: inline upsell on the verdict page after a *pass*-shaped
   result ("Verdict says you're ready — sit the real one with a buddy code → 20 % off your friend's first
   Sprint Pack"), and a second surface at the third free-mock end (not the moment of the dead-end).
2. **Post-lesson micro-celebration** (psychologist note): one-line "Lesson locked in — streak 2, next
   unlock tomorrow at 09:00." Keep at one sentence; no confetti engine.
3. **Recall focus toggle**: "My exam only / everything due" filter (default: my exam); consistent with
   dashboard scoping done yesterday.
4. **Referral public explainer + real proof line** when ≥1 real redemption exists (marketing Repair D).
5. **Admin bulk importer** (CSV/JSON course+bank) + content QA queue — this unblocks voucher importer later.
6. **Social-proof plumbing**: post-mock feedback box (exists) gains consent checkbox + "may we quote you?"
   flag; `/` proof strip picks the newest consented quote (first name + exam + verdict delta only).
7. **Offline-lite honesty**: SW caches `last 5 lessons read` content-HTML for signed-out-safe re-reads?
   No — keep deliberate no-HTML rule; instead cache the *lesson index* for offline navigation and label
   the install copy accordingly.

## Phase 3 — Month 1-2 (revenue enablement)

1. **Stripe Checkout** (or Razorpay for India first if your first traffic is ₹-band) — checkout session
   per order row, webhook → existing `settleOrder` path; keep manual admin grant as fallback mode
   (`LMS_PAYMENTS=manual|stripe|razorpay`); reconciliation view for `pending` vs webhook duplicates.
2. **Voucher partnership track** (marketing Repair C): outreach email template to CompTIA
   academy/partner desk, PeopleCert partner desk, LPI, EC-Council affiliate; `voucher_codes` schema,
   bulk importer, booking-desk vendor rows with discounted-voucher price next to provider fee; payout
   ledger; disclosure machinery flips by itself (already conditional).
3. **Notify list** ("discount is coming, be first") — plain DB table + one page, honesty-forward.
4. **Digest**: weekly email to admin: signups, wizard completion, mock completion, free→paid conversion
   by band, referral redemptions. (Queries from marketing §5.)

## Explicit non-goals (for this quarter)

- Native apps / Capacitor shell: revisit when PWA-3/install quality gives the store versions a real
  delta (push or offline video will be the trigger).
- Framework adoption (Express/Next): no.
- Search-engine expansion sprint: the content build gates already answer this.
- Pricing change: the $29/$79/Band structure survives testing until real checkout data exists.

---

## Definition of done (product level)

A stranger arrives cold → lands on the promise they were sold → gets real value in about 3 minutes
(guest diagnostic) → creates an account to *keep* the value → their first plan is built from their own
correct data → their first lesson completes → their first mock **survives their commute** → the verdict
they see is the one requested by someone who actually read it → the money path (manual now, Stripe
soon) gives the buyer exactly what the pricing table says.

Everything else is decoration until that arc is unbroken.
