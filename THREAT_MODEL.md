# CertForge LMS — Threat Model

**Method:** repository-bootstrap (static analysis of the checked-out codebase, no owner interview, no live exploitation).
**Scope:** `C:\CertForge` — Node.js self-hosted LMS (native `http` + `sqlite` + `crypto`, zero npm deps).
**Provenance:** `bootstrap` — derived from source evidence; threats persist after every known bug is fixed.
**Date:** 2026-11-01
**Output schema:** assets → entry points → trust boundaries → abuse paths → ranking → mitigations.

---

## 1. Context

CertForge is a self-hosted exam-preparation LMS. Learners register (open / approval / closed mode), study lessons, answer quizzes, take timed mocks, track readiness against vendor blueprints, and may buy a Sprint Pack ($9.14/exam international, ₹499 India, ₹399 lower-income), All-Access ($60/yr international, ₹3,000 India, ₹2,500 lower-income), or a per-seat self-hosted licence priced at the Sprint price per seat per year. Payments are not yet automated — orders are recorded and granted manually by an administrator (webhook endpoints return 503 until provider secrets are configured).

**Trust assumptions:**
- Deployment is single-tenant/self-hosted (one database, one operator).
- The operator controls the host and the `.env` (secrets never committed; `.env` is gitignored).
- Traffic may be exposed beyond localhost via `HOST=0.0.0.0` behind a reverse proxy (Cloudflare Tunnel / Caddy documented); `LMS_TRUST_PROXY=1` then makes cookies Secure.
- No multi-tenancy, no per-course instructor scoping (roles are admin/learner only).

---

## 2. Assets

| Asset | Why it matters | Sensitivity |
|---|---|---|
| User accounts & credentials (`users`) | Email + scrypt password hash; account takeover = full learner history | High |
| Sessions (`sessions`) | 32-byte tokens, 14-day cookie; theft = impersonation | High |
| CSRF secret (`appSecret`, settings) | Signs CSRF tokens; disclosure = forged state-changing requests | High |
| Learner progress & PII | Quiz attempts, notes, flashcard reviews, activity, email | Medium |
| Exam content / question bank (`questions`, courses) | The product IP; answer keys = ability to cheat | Medium |
| Orders & entitlements (`orders`, `entitlements`) | Paid access; wrongful grant = lost revenue; wrongful denial = support burden | Medium |
| Audit log (`audit_log`) | Accountability trail; tampering hides abuse | Medium |
| Password-reset / verify tokens (`auth_tokens`) | Single-use account takeover links | High |
| Referral credits & codes (`referral_credits`, `referral_codes`) | Monetary value (discounts / free mocks) | Medium |

---

## 3. Entry points

| Entry point | Auth | CSRF | Notes |
|---|---|---|---|
| `GET/POST /login` | none | exempt (renders form); POST verified | rate-limited per IP + per IP+email |
| `POST /register` | none | verified | registration mode gate; first-run shortcut opt-in |
| `POST /auth/google` | none | verified | optional; demo mode disabled in production |
| `POST /forgot-password` | none | verified | neutral response (no enumeration) |
| `POST /reset-password` | none | verified | single-use token, revokes sessions |
| `POST /pricing/order` | required | verified | creates order + reserves referral credits |
| `POST /pricing/orders/*` | required | verified | PayPal create/capture APIs |
| `POST /webhooks/{stripe,razorpay,paypal}` | none | **exempt** | HMAC over raw body; 503 if no secret |
| `POST /admin/*` | admin | verified | course/users/orders management |
| All other state-changing POSTs | required | verified | covered by `server.js` CSRF enforcement |

---

## 4. Trust boundaries

| Boundary | Direction | Existing control |
|---|---|---|
| Browser ↔ Server | bidirectional | TLS (terminated at proxy), HttpOnly/Secure/SameSite cookies, CSP nonce |
| Server ↔ SQLite | server→disk | Bound parameters, WAL, `busy_timeout`, `BEGIN IMMEDIATE` transactions |
| Server ↔ Payment provider | server→outbound | HMAC signature verified over raw body *before* parsing; event-id dedup |
| Server ↔ Google (ID token) | server→outbound | `aud` check, `email_verified` check, `timingSafeEqual`-free HTTPS fetch |
| Admin ↔ Console | browser→server | `requireAdmin` guard + audit log on every admin action |
| Content tools ↔ Database | CLI→disk | Shared `getDb()`; migrations additive; `--force`/`--reset` destructive paths |

---

## 5. Abuse paths

| # | Abuse path | Attacker goal | Entry point | Boundary crossed | Asset | Existing controls | Likelihood | Impact | Rating |
|---|---|---|---|---|---|---|---|---|---|
| A1 | Credential stuffing / password spray | Take over learner accounts | `/login` | Browser→Server | accounts, sessions | Rate limit (per IP + per IP+email), 10-failure lockout (15 min), scrypt, dummy-hash timing equalization | Low | High | Medium |
| A2 | Session hijacking via stolen cookie | Impersonate a user | XSS / shared device | Browser→Server | sessions, progress | HttpOnly, SameSite=Lax, Secure (behind proxy), 3-h idle timeout, revoke on password change | Medium | High | High |
| A3 | CSRF state-changing request | Perform actions as victim | Any POST | Browser→Server | orders, entitlements, account settings | Signed double-submit HMAC, HttpOnly cookie, SameSite=Lax, exact-path webhook bypass | Low | High | Medium |
| A4 | Open redirect | Phish users to attacker site | `next` parameter | Browser→Server | — (credential phishing) | `safeNext` rejects `//`, `\`, control chars, protocol-relative | Low | Medium | Low |
| A5 | XSS via lesson/markdown content | Execute JS in victim context | Lesson content, case studies | Browser→Server | sessions (cookie theft via JS) | `escapeHtml`, `safeUrl` (https/ same-origin assets only), nonce-based CSP blocks inline script | Low | High | Medium |
| A6 | Payment webhook forgery | Settle an order without paying | `/webhooks/*` | Server→Provider | orders, entitlements | HMAC verified over raw body before parsing, timestamp window (Stripe 5 min), event-id dedup, idempotent `fulfillOrder` | Low | High | Medium |
| A7 | Privilege escalation via admin | Access admin console | `/admin/*` | Browser→Server | users, orders, content | `requireAdmin`, role check, audit log, first-account-is-not-auto-admin | Low | High | Medium |
| A8 | Account enumeration via reset | Learn which emails exist | `/forgot-password` | Browser→Server | accounts (PII) | Neutral page + status for known/unknown, constant-time delay, rate-limited | Low | Medium | Low |
| A9 | Rate-limit bypass via restart | Fresh attack budget | `/login`, `/register` | Browser→Server | accounts | Counters persisted in SQLite (`rate_counters`), survive restart | Low | Medium | Low |
| A10 | SQL injection | Read/modify database | Any query param | Server→SQLite | all data | Bound parameters everywhere; no string interpolation into SQL | Very low | Critical | Low |
| A11 | Secret disclosure (`.env` / CSRF secret) | Forge sessions / CSRF tokens | File system or source | — | CSRF secret, provider secrets | `.env` gitignored, never committed; secrets in environment | Low | Critical | Medium |

**Ratings:** qualitative likelihood × impact. A2 (session theft on shared devices) and A11 (secret disclosure) are the highest-severity residual risks because they are not fully eliminated by current code.

---

## 6. Severity ranking (top 5 by likelihood × impact)

| ID | Threat | L × I | Why it ranks |
|---|---|---|---|
| A2 | Session hijacking / cookie theft | High × High | Cookie is the standing key; idle timeout helps but a stolen cookie works for up to 3h idle / 14d absolute. No "sign out everywhere" from the account page is evident. |
| A11 | Secret disclosure (`.env`, CSRF secret, provider keys) | Low × Critical | One leaked secret forges sessions, CSRF tokens, or webhook events. Mitigated by gitignore + env-only storage, but no runtime secret rotation or vault. |
| A6 | Payment webhook forgery | Low × High | Would grant entitlements without payment; mitigated by signature-first + idempotency, but depends on operator keeping webhook secret secret. |
| A1 | Credential stuffing / spray | Low × High | Mitigated well, but zero-deploy means no CAPTCHA/MFA; a large botnet could still churn the login endpoint. |
| A7 | Admin privilege escalation | Low × High | One compromised admin account = full platform control; no second factor on the console. |

---

## 7. Mitigations (existing vs proposed)

| ID | Existing control | Proposed addition | Owner |
|---|---|---|---|
| A1 | Rate limit + lockout + scrypt | Add CAPTCHA or MFA option for login; monitor `audit_log` `login.failed` spikes | Security |
| A2 | HttpOnly + Secure + SameSite + idle timeout | "Sign out of all other sessions" in Settings; optionally shorten absolute session or add re-auth for sensitive actions | Security |
| A3 | CSRF double-submit HMAC | None needed | — |
| A4 | `safeNext` hardening | None needed | — |
| A5 | escapeHtml + safeUrl + CSP nonce | Content-security review of lesson markdown; consider sandbox for user-generated content | Dev |
| A6 | Signature-first, idempotent fulfillment | Rotate webhook secrets on schedule; alert on `webhook.signature_rejected` spikes | Ops |
| A7 | requireAdmin + audit log | Add 2FA / re-auth for admin console and order grants | Security |
| A8 | Neutral reset page + delay + rate limit | None needed | — |
| A9 | Persisted SQLite counters | None needed | — |
| A10 | Bound parameters | None needed | — |
| A11 | `.env` gitignored, env-only secrets | Never paste keys into chat/tracked files; consider vault storage for provider secrets | All |

---

## 8. Entry-point / boundary coverage check

Every entry point in section 3 is represented in section 5. Every trust boundary in section 4 has at least one control. Architectural claims trace to: `server.js` (CSRF enforcement, headers), `src/auth.js` (scrypt, sessions, lockout), `src/csrf.js` (HMAC double-submit), `src/util.js` (escapeHtml, safeUrl, CSP, safeNext), `src/db.js` (bound params via prepared statements, WAL), `src/pricing.js` + `src/routes/webhooks.js` (signature-first, idempotent fulfillment), `src/routes/auth.js` (neutral recovery), `src/routes/admin.js` (requireAdmin).

**Open assumptions (need owner confirmation):**
- Is the deployment single-operator or multi-admin? (A7 severity changes with admin count.)
- Is a payment provider being connected soon? (A6 becomes active once secrets are set.)
- Is 2FA desired for the admin console? (Not currently implemented.)
