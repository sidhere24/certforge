# CertForge LMS — red team / blue team engagement, 25 October 2026

Scope: adversarial security pass on the **sandbox instance only** (port 3100, throwaway database).
The real instance on port 3000 was never touched — no request, no probe, no mutation. Method:
enumerate the full route surface from the source (`src/routes/*.js`, `server.js`), then attack live with
curl/fire as an unauthenticated outsider first, then as a registered free learner holding valid
sessions and valid CSRF tokens (the way a real attacker works), with a read-side SQLite probe
confirming every server-side effect. Accounts: `rt-attacker-1@evil.test` (later LOCKED OUT by the
rate limiter mid-engagement — see §3), `rt-attacker-2@evil.test` (active, self-enrolled in AZ-900
course 21), admin `audit@certforge.test` for sociability checks. Attack scripts live in
`%TEMP%/opencode/certforge-audit/redteam*.ps1`, DB probes in `redteam-db*.js`.

Baseline posture first, because it is genuinely good and worth recording: strict CSP with a
per-request nonce, `form-action 'self'`, `frame-ancestors 'none'`; `X-Frame-Options: DENY`; COOP;
Permissions-Policy; every state-changing POST without a signed double-submit token gets a flat 403;
HttpOnly/SameSite=Lax cookies with conditional `Secure`; account lockout that survives restarts and
applies per-account regardless of IP; non-enumerating password reset.

The engagement found exactly two verified holes, and both are in the money path.

---

## 1. Verified findings (exploited live, evidence in the DB and the wire)

### V1 (HIGH) — paid case-study answer key disclosed through the grading POST

`GET /exam/case/:id` enforced the Sprint Pack meter on the door, but
`POST /exam/case/:id` (`src/routes/exam.js`, grading path) did not. A free learner with an
ordinary session and a legitimately-issued CSRF token could hand-build the form POST for a locked
case study and receive the full graded review: every prompt, every correct answer, every
explanation. Not a spin-up risk — this is the paid product rendered in full, server-side.

Verified live (`redteam4.ps1`): `GET /exam/case/10` returned the lock page
("...is part of the Sprint Pack"); the same URL POSTed returned **2 review-items with 2
explanations** — the complete answer key against a zero-entitlement account (DB confirmed no
`entitlements` rows for the attacker). The lesson-quiz POST was tested the same way and
withstood it: the free-share filter is re-applied server-side at grading time (`src/routes/quiz.js`
had already fixed this class of bug there — the case-study route just missed the same medicine).

### V2 (HIGH) — order placement was a state-mutating GET (`?band=` price self-selection)

`GET /pricing/order` created order rows, **irreversibly consumed referral credits**, recorded
discount applications, sent mail, and honoured `?band=` from the URL as "the visitor choosing".
Three compounding problems in one handler:

1. **CSRF-immune.** The CSRF middleware only runs on non-GETs (`server.js`), and a navigation
   GET can never carry a token check. A plain `<img src="/pricing/order?plan=all">` on any page
   anywhere minted an order for the signed-in visitor. Crawler prefetch and instant link-share
   fired it too.
2. **Price self-selection.** `?band=C`/`?band=A` re-priced the order freely and even persisted
   the band cookie: a Band-A attacker ordered Band-C INR pricing and Band-A USD pricing at will
   (live: orders #1 `sprint/AZ-900/band C/₹30,900` and #2 `all/band A/$7,900` minted against
   their real detected band; DB probe in `blue-db.js`).
3. **Irreversible side effects on a click.** Referral credit consumption and discount-history
   recording are not undoable by the user; a tool-driven GET cascade could spend a learner's
   earned credits with no purchase intent.

Verified live (`redteam2.ps1` §D + DB): two forged orders; each GET wrote a persistent
`lms_band` cookie. This is live confirmation of what problem 5 of the 24 October audit only
predicted on paper.

---

## 2. Blue-team fixes (one finding, one commit)

### Fix A — one shared lock gate for the case-study door and its submission

`src/routes/exam.js`: extracted `caseLockMarkup(user, cs, req)` — the exact gate the GET had —
and applied it at the top of both handlers. The POST now answers a locked case with the same
upsell page the GET shows, byte for byte. No behavioural change for entitled learners: verified
live by granting the attacker an exam entitlement (the way a paid order would, `grant.js`) —
after which the GET opens the study and the POST grades it and shows its 2 review items again.
Committed in `c1b3de0` (swept by auto-save alongside the planCard form conversion; the shared
helper is what the POST gate now calls).

### Fix B — order placement is a CSRF-protected POST, band comes from detection only

`src/routes/pricing.js` (commit `e717f4c`):

- `GET /pricing/order` is now a pure redirect to `/pricing`. It mints nothing, consumes
  nothing, mails nothing, and writes no cookies. (The planCard CTA conversion to a POST form and
  the call-site changes rode in with auto-save `c1b3de0`; the handler rewrite is `e717f4c`.)
- `POST /pricing/order` carries the whole order flow behind the CSRF middleware (the hidden
  token is injected into every POST form automatically by `prepareHtml`).
- The band now comes from `bandForRequest(req)` only. No URL parameter, no body parameter can
  re-price an order. The region chips on `/pricing` remain the honest way to surface a
  different-region *display*, and the order follows what the page itself shows for that band.
- `?exam=` and `?ref=` moved into POST hidden fields. A referral link can still carry
  `?ref=` into the *pricing page*, and the learner decides to press the button that places the
  order.

Verified live (`blue1.ps1`, `blue-db.js`): token-less POST → 403; GET inert; token-bearing POST
→ orders #3/#4 placed with detected-band pricing; case-10 lock intact for free attackers in both
methods; entitled learner unaffected; **108/108 smoke tests**.

---

## 3. Attacked and defended (no change required)

| Attack vector | Result |
| --- | --- |
| CSRF on every mutating POST (register, login, feedback, admin, enroll, mock, drill, tasks) | 403 without the signed double-submit token; attacker even fetched valid pages and still could not forge token pairs |
| XSS via display name (dashboard, nav, admin people) | escaped everywhere; the "raw onerror" hit was a regex false-positive — `escapeHtml` strips `<>` so the name renders inert text. `ld+json` is `</`-proof by construction (`src/views.js:97-102`) |
| XSS via anonymous feedback into the admin queue (`target_id`, `exam_id`, message) | fully escaped at every rendering surface (`src/routes/feedback.js:81-85`) |
| Admin pages, settings, people, imports without an admin session | 303 to login on every one |
| IDOR on practice/mock review pages of other users | owner-checked; attacker redirected |
| `/certificate/:id` cross-user | ownership gate held |
| `/c/:token` public share | token is a 16-char random by design; the protected certificate detail page still required ownership |
| Path traversal via `/assets/..%2f`, `%2e%2e/` | no traversal |
| Open redirect via login `next=` (`//evil`, `\\evil`, `https://evil`, encoded variants) | `safeNext` rejected all protocol-relative/absolute forms |
| Login brute-force with valid tokens | 401 × 5 then 429; persistent per-account lockout survived the sandbox restart and applied from any IP — it locked out the *engagement's own* attacker account mid-run, which is the correct behaviour | 
| Entitlement bypass POSTs (mock re-take beyond the 30-day window, lesson quiz beyond free share) | mock gate re-checked server-side at POST; quiz free-share re-applied at grading; both defended pre-engagement |

---

## 4. Honest residual risks (known, accepted for now, owner = product decisions)

1. **Payment-provider plug-in point (deferred problem 5).** Orders are still
   `source: 'manual'`, confirmed by hand. The moment a gateway is wired in, re-run this engagement
   against the payment surface: webhook signature verification, idempotent `grantEntitlement`,
   replay handling. The routing-adapter design already anticipates this; it is the next natural
   red-team target.
2. **Pending-order expiry** (part of problem 5's scope, still open): an unfilled manual order
   sits forever. Fine at current volume; becomes noise the day card payments switch on.
3. **Referral-reward copy** ("+ an extra mock") still promises something the system does not
   grant — copy drift, not a security hole, but red-team habit says: an attacker monetises drift.
4. **`lms_band` is client-settable** and, by design, changes the *displayed* price band on
   `/pricing`. Prices are now consistent per-band and the order route cannot be re-priced, so a
   visitor lying about their band only changes what a page *shows* them, and the order is created
   in whatever band the page displayed at the time of the click. This is a display-surface
   decision, not an order-integrity hole; revisit if geo-pricing ever needs hard attestation.
5. **Rate-limited enumeration.** Registration/login/forgot-password are all per-IP-topically
   limited; slow-and-low scraping of lesson content is not the threat model for a study site and
   is bounded by metering.

## 5. Artifacts and rerun habit

- Attack scripts: `redteam*.ps1`, `redteam-db*.js` (sandbox data dir).
- Verification scripts: `blue1.ps1`, `blue2.ps1`, `blue-db.js`, `grant.js`.
- Sandbox is disposable; the attack accounts and forged orders die with it — nothing in this
  report persists beyond the audit DB except this file.

Rerun cadence agreed: before each payment-gateway go-live, and any time a new state-changing
route is added, re-run `redteam*` against a fresh sandbox.

---

*Engagement rules kept throughout: sandbox only, zero-dependency stack untouched, all fixes
explained to and reviewed by the owner before landing, findings delivered as committed
documentation.*
