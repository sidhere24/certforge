# CertForge web-quality re-audit — 2026-10-24 (afternoon, post-fix session)

Re-audit run with the newly vendored `web-quality-audit` skill (Lighthouse 13.5
via npx, manual rendered sweeps in the sandbox browser). Target: throwaway
sandbox on port 3100, same data directory as the first audit. Scope: public
guest pages via Lighthouse (mobile + desktop), authenticated journey via
rendered-semantics sweeps, agentic-browsing posture, and a regression pass over
this afternoon's two fixes.

## Evidence

| Signal | Scope/conditions | Result | Source |
|---|---|---|---|
| Performance | `/`, mobile, throttled lab | 95; LCP 1.5s, CLS 0, TBT 270ms | Lighthouse 13.5 |
| Performance | `/`, desktop | 100; LCP 0.4s, CLS 0, TBT 0ms | Lighthouse 13.5 |
| Performance | `/pricing`, mobile | 97; LCP 1.1s, CLS 0, forced reflow 81ms | Lighthouse 13.5 |
| Accessibility | `/` and `/pricing`, mobile | 100 / 100 | Lighthouse 13.5 |
| Best Practices | `/` and `/pricing`, mobile | 100 / 100 | Lighthouse 13.5 |
| SEO | `/` and `/pricing`, mobile | 100 / 100 | Lighthouse 13.5 |
| Rendered semantics | 10 authenticated routes (/, /readiness, /catalog, /vendors, /flashcards, /progress, /referral, /settings, /more, /book) | labels: 0 missing; name-only controls: 0; headless imgs: 0; duplicate ids: 0; overflow: fixed from 313px to 0 on /settings | Browser sweep |
| Agentic browsing posture | robots.txt | training crawlers refused, answer crawlers allowed, sitemap listed | robots.txt |
| Console errors | mock + settings + referral during sweeps | none | Browser console |
| Regression | smoke suite after the CSS fix | 108 passed, 0 failed | npm.cmd test |

## Issues found this run

### High — fixed live in-session
- **[Accessibility/UX] `/settings` scrolled horizontally by 313px** at 785px
  viewport (same defect would appear at the 1024px audit width). Six hidden
  `name=design` radios resolved at `left: 313px; width: 785px`.
- **Cause:** `public/styles.css` line ~1072:
  `.design-card input { position: absolute; ... }` had no positioned ancestor,
  so the hidden radios attached to the page-level containing block.
- **Fix:** `.design-card { position: relative; }` added above it. Verified:
  overflow 0 after restart, radio still toggles by clicking the card
  (before 5 → after 1 → 2 pattern confirmed twice), 108/108 smoke checks.
- **Metalesson captured on the way:** the fix initially "didn't apply" because
  two caches hid it in sequence — the server computes `assetVersion()` once at
  boot (booted before the edit, so the served stamp was stale), and the
  one-year immutable HTTP cache served the old bytes under the identical
  stamped URL. Server restart produced a fresh stamp
  (`?v=7db9f3fd9a5d11e1bdf6`) and immediate propagation. This is by design on
  real deploys (restart ships assets); worth remembering while iterating
  locally.

### Medium
- **[Performance] Mobile TBT 270ms on `/`** (Max Potential FID 320ms).
  Main-thread boot work of the ~49KB vanilla bundle + design-preview setup.
  Honest knobs: defer non-boot `setup*` initializers, or scope
  `setupSettingsPreview`'s early work off the landing path. No CWV failure —
  LCP/CLS/INP all comfortably inside.

### Low
- **[Performance] Forced reflow, 81ms, unattributed** on `/pricing`. Likely a
  read-after-write layout pattern in `app.js` measurement code. Fix when
  touched.
- **[SEO] `/referral` has no meta description and no canonical.** Other authed
  pages (/, /readiness, etc.) do set them. robots.txt does not disallow
  `/referral`, so both tags are worth adding for consistency.
- Lighthouse's "network dependency tree" insight fired on all three runs and is
  informational for this stack (no bundler/no third-party JS); no action.

## What did not regress (verified)

- Diagnostic: grades the drawn set, persists (verified earlier in-session, DB
  row intact in this sandbox).
- Mock: autosave module live on a fresh draw, clock resumes server-elapsed,
  resume banner + restored flags/answers verified this afternoon; the mock
  page shows no overflow after the CSS fix.
- Security headers from the first audit: `x-content-type-options`,
  `x-frame-options`, `referrer-policy`, `permissions-policy`, COOP, CSP all
  present. **HSTS** was absent; it is now sent, but only on a request that
  actually arrived over TLS (terminated here, or `x-forwarded-proto: https`
  with `LMS_TRUST_PROXY=1`), because telling a browser to force HTTPS on a
  host that speaks plain HTTP locks the site out.

## Open items carried from the first audit — resolved 2026-10-27

The three P1s below were closed after this re-audit ran; each is now guarded
by a smoke check, and the full status of every P1/P2 is in
`docs/FIXES_2026-10-27_P1_P2.md`.

1. Hero CTAs dead-end guests into `/login` (P1). **Fixed.** The landing hero,
   the exam hub, the course page and the catalog all offer a free account
   beside sign-in. The last dead end was `/referral`, which bounced guests to
   `/login`; it is now a public explainer with a register CTA.
2. Copy/code drift: certificate free-vs-sold, "free mock" window wording,
   refund promise without mechanism (P1). **Verified and reconciled.** Every
   surface now says the certificate is part of the Sprint Pack, the mock is
   one per exam per 30 days, and no page promises a refund mechanism that
   does not exist. The referral line that read "15% off anything else they
   buy" now says "on that first purchase", which is what the code does.
3. `GET /pricing/order` state mutation + dead referral reward (P1). **Fixed
   before this pass** (`e717f4c`, red-team fix B) and verified: the GET is a
   pure redirect, and the tier-10 reward, the friend's extra mock and the
   credit cap are all honoured in `src/pricing.js` and `src/routes/readiness.js`.

## Recommended priority
1. Done: settings overflow (fixed this session).
2. Done: the three carried business-flow P1s (2026-10-27).
3. Still open: TBT polish + `/referral` meta tags, in whatever commit touches
   those files next. The remaining P2s are listed in
   `docs/FIXES_2026-10-27_P1_P2.md` with what is code and what is a decision.

## Verification status
- Automated: Lighthouse JSONs kept at
  `%TEMP%\opencode\certforge-webquality\{landing-mobile,landing-desktop,pricing-mobile}.json`.
- Manual: rendered sweeps completed for 10 authed routes; CSS fix verified
  live twice (click-toggles preserved).
- Still pending field validation: real-user CWV (CrUX has no real-instance
  config yet), Search Console registration on the production domain.
