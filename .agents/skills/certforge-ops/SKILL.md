---
name: CertForge Ops
description: Working conventions and test setup for CertForge LMS — sandbox server config, smoke tests, code style, and known open defects. Load before changing CertForge code or running its tests.
---

Load this before touching any code in this repository. It holds the setup
knowledge that was learned the slow way during the 2026-10-24 audit.

## Environment

Windows. **Node ES modules, zero dependencies** — no npm packages, no
frameworks, no build step. `node_modules` holds nothing the app needs; do not
add dependencies. PowerShell blocks `npm.ps1`, so invoke the test runner as
`npm.cmd test` (the smoke suite, ~108 checks — must pass after any change).
`node --check <file>` is the linter; there is no lint config.

## Sandbox testing — never touch the real instance

Port **3000 is the real instance with real learners' data**. Do not restart it
or mutate its database. For any end-to-end verification, start a throwaway
sandbox on port 3100 with its own data directory:

```powershell
$env:PORT="3100"; $env:LMS_DATA_DIR="<temp dir>\data";
$env:LMS_ADMIN_EMAIL="audit@certforge.test"; $env:LMS_ADMIN_PASSWORD="audit-pass-123";
$env:LMS_ADMIN_NAME="Auditor"; $env:LMS_REGISTRATION="open";
$env:LMS_SECRET="audit-secret-123"; node server.js
```

SQLite (`node:sqlite`) opens the sandbox DB at `LMS_DATA_DIR\lms.db` directly
for assertions. The admin bootstrap prints its password-reset link; with no
mail provider configured, all mail lands in `data/outbox/`.

## Frontend change verification — the service-worker trap

Static assets are cached a year by HTTP and years by SW. Before trusting
a client-side change, confirm the browser actually runs the new `public/app.js`
(a quick marker probe, e.g. a function only the new file defines) — a stale
service worker will happily serve old bytes even when the served `?v=` stamp
is fresh. `public/sw.js` now serves `/assets/*` **network-first** with an
offline fallback; keep it that way or asset updates stop reaching learners
again. If debugging an old tab, unregister the SW and delete caches
deterministically.

## Code style

- File header comments say *why*, not *what*, in sentence-case prose tied to
  product reasoning. Learn from the existing headers on `routes/readiness.js`.
- Correctness lives in `src/queries.js` (SQL) with routes calling in; route
  handlers stay thin. `src/db.js` auto-migrates with
  `CREATE TABLE IF NOT EXISTS` plus `addColumnIfMissing` — existing databases
  must keep working without an operator touching them.
- Quota checks go inside `tx()` transactions (see `submitMock`), never before.
  State-changing user endpoints require CSRF; use `postJson` client helper.
- Interactive pages get a single question at a time (`singleQuizForm`,
  data-mode="single") — users scroll away from long forms.

## Known open defects (documented, deliberately unfixed)

Do not fix these without being asked; see
`docs/audits/AUDIT_2026-10-24-PANEL.md` for full detail:

1. Landing-page hero promises ("Take a free timed mock", "Get your code")
   dead-end guests into `/login` with returning-learner copy.
2. Copy/code drift: the readiness certificate is free in code but sold as a
   Sprint Pack deliverable in `/pricing`; "free mock" is really one per exam
   per 30 days; FAQ promises same-day refunds with no refund path in code.
3. Order flow: `GET /pricing/order` mutates state (creates orders, burns
   referral credits) before payment; the advertised referral reward
   "+ an extra mock" never works for non-entitled users — credits are
   consumed and the drawn mock silently discarded.

Fixed and verified on 2026-10-24 (context for future work): the onboarding
diagnostic grades the exact drawn question set and persists
(`onboarding_diagnostics`), and mock exams survive reload/app-switch via
session-state autosave (`practice_sessions.answers/flagged`,
`POST /mock/:exam/save`, client `setupMockAutosave`).
