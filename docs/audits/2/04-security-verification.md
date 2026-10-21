<!-- deepseek/deepseek-v4.1-flash-1017 · 2026-10-21T16:08:55.586Z · $0.011535 -->

# Security Verification Report — Audit 2

**Target:** `C:\CertForge`  
**Report path:** `C:\CertForge\docs\audits\2\04-security-verification.md`  
**Role:** security lead / verification panel  
**Method:** source review of the supplied authentication, mail, rate-limit, database, mock, practice, booking and referral material, plus correlation with the first security report. No live instance was available in this environment, so live-request claims below are either taken from the first report or are source-derived request sequences. `src/routing.js` was marked missing, and `pricing.js`, `queries.js`, `study.js`, `settings.js` and `seo.js` were not supplied; where those files are required for a definitive verdict, the verdict is marked unverified rather than closed.

---

## Verified

### 1. Password reset link exposure

**Method:** Reviewed `src/routes/auth.js`, `src/mail.js`, `src/auth.js`, and the first report’s live evidence. Checked response body, headers, redirects, outbox, error paths, `?next=`, and account-existence behaviour.

**Evidence:**

- The response-body fix holds by default. `devLinkNotice()` now returns nothing unless `devMailLinksMayBeShown` is true, and that flag requires both `mailIsDevOutbox` and `LMS_DEV_MAIL_LINKS === '1'`.
- `POST /forgot-password` sets `devUrl = devMailLinksMayBeShown ? result.url : null`, so the neutral page does not contain the token unless the operator explicitly opted in.
- No supplied code puts the reset token in a response header or redirect. `?next=` is not used by the forgot-password flow.
- The outbox still contains the full reset URL. `writeOutbox()` writes the complete message text, including the reset link, to `data/outbox/*.txt`. The first report already found 83 live reset tokens there, and `deploy/backup.sh` syncs backups offsite. The supplied material does not show an HTTP route serving `data/outbox`, so remote unauthenticated read is not demonstrated, but the token is still written to disk and shipped in backups.
- There is still an account-existence timing oracle. For an existing active account, the route calls `issueToken()` and `sendMail()`; for a non-existent or inactive account it does neither. The neutral page is byte-similar, but the work differs. The first report’s live test also showed the old response-body oracle; that specific body leak is fixed, but the timing difference remains.
- The reset token itself is hashed in the database and single-use. `consumeToken()` and `setPassword()` correctly invalidate sessions and reset tokens. That part is sound.

**Verdict:** **Partly closed.** The HTTP response-body leak is closed by default. The outbox/backup exposure and the timing-based account-existence oracle remain.

---

### 2. First account administrator promotion

**Method:** Reviewed `registerUser`, `firstUserMayBeAdmin`, `upsertGoogleUser`, `POST /register`, `POST /auth/google`, and `bootstrapAdminFromEnv`.

**Evidence:**

- Password registration now uses `firstRun = empty && firstUserMayBeAdmin()`. With `LMS_FIRST_USER_IS_ADMIN` unset, the first account is a learner, not an admin. That is the intended default and it holds.
- Google sign-in is gated by `firstUserMayBeAdmin()` in `upsertGoogleUser`, so the old unconditional `countAdmins() === 0` promotion is closed when the environment variable is off.
- The Google path is not identical to the password path. Password registration uses `countUsers() === 0`; Google uses `countAdmins() === 0`. On a database that already has a learner but no admin, and with `LMS_FIRST_USER_IS_ADMIN=1`, a new Google sign-in can still become an administrator because `countAdmins() === 0`, while password registration cannot because `countUsers() > 0`. That is an inconsistency in the “same rule” claim.
- `bootstrapAdminFromEnv()` still re-promotes an existing account on every boot if `LMS_ADMIN_EMAIL` matches and the account is not an active admin. That is the first report’s Finding 19 and is still present in the supplied `auth.js`.
- On an empty database with registration mode `closed`, the first password registration is still allowed because the closed check is `!empty && registrationMode === 'closed'`. The account is a learner, not an admin, so the critical admin-takeover finding is reduced, but the first account can still claim the install.

**Verdict:** **Partly closed.** The default first-account admin promotion is closed. The Google path still differs from the password path when the opt-in flag is set on a non-empty database, and `bootstrapAdminFromEnv()` still undoes admin revocations.

---

### 3. Free mock quota

**Method:** Reviewed `src/routes/readiness.js` and `src/routes/practice.js`. Traced the GET draw path, the POST grading path, and the review path.

**Evidence:**

- The GET handler now checks the quota before drawing a new session. If `freeLeft === 0 && !session`, it returns the paywall before `startPracticeSession()`.
- The POST handler now checks the quota again before saving the attempt. A normal second sequential mock is blocked.
- The quota is still not atomic. Two concurrent POSTs for the same open session can both read `mocksInWindow(...) === 0` before either saves, and both can pass the check. There is no transaction around the quota check and `savePracticeAttempt()`. That yields two mock attempts in the 30-day window.
- The answer-key exposure is not limited by the mock quota. The free practice route still draws questions and the review page still reveals the correct answer and per-option reasoning. The first report’s bulk-extraction path remains: draw 40, submit, review, repeat. The mock quota only limits timed mocks, not the practice review oracle.
- The mock session id is still an autoincrement integer. The POST is scoped to the user’s open session, so guessing another user’s id is not enough, but the sequential id is unnecessary risk and was part of the original bypass.

**Verdict:** **Partly closed.** The straightforward sequential second mock is closed. The quota is still raceable, and the answer key is still obtainable beyond the quota through the free practice/review path.

---

### 4. Referral engine

**Method:** Reviewed the supplied database schema and the first report. The current `pricing.js`, `queries.js` and `study.js` were not supplied, so the route-level enforcement could not be verified.

**Evidence:**

- The schema now has `referral_credits` with `consumed_at`, `order_id`, `source_code`, and `referral_codes.usage_count`. That is the right shape for a single-use credit, but schema alone does not enforce single use.
- The first report found: unlimited code redemptions, referral counted before payment, first-purchase state forgeable through `/settings/discount`, no binding of code to recipient, no entitlement revocation, and the `lms_ref` cookie never being written.
- No supplied code shows a fix for: redeeming against an exam already owned, zero-amount orders, repeated redemption, double-spending a credit, referrer self-order counting, or negative totals. The first report’s Finding 9 also showed the Band C price being overwritten by the referral discount, which can make the referral price higher than the non-referral price.
- Because the relevant route and query files are missing, I cannot honestly mark this closed.

**Verdict:** **Open / unverified.** The schema suggests an intended fix, but the enforcement is not in the supplied material. Treat the first report’s referral defects as still live unless the missing code proves otherwise.

---

### 5. `/settings/discount`

**Method:** Reviewed the first report and searched the supplied material for the route. `src/routes/study.js` was not supplied.

**Evidence:**

- The first report’s live request was: `POST /settings/discount examId=FAKE-EXAM-1` returned `200 {"ok":true,...,"reason":"referral"}` and wrote a discount row for a non-existent exam with no code, no order and no payment.
- The current schema has `discount_applications` with `UNIQUE(user_id, exam_id)` and `consumed_at`, but no supplied route code shows that the route now requires a code, an order, or payment.
- If the route still calls `applyDiscount(user.id, examId, band)` directly, it remains an authenticated discount-minting primitive.

**Verdict:** **Open / unverified.** The route source is missing. The schema change is not sufficient evidence of closure.

---

### 6. AI crawler policy and public sample questions

**Method:** Reviewed the first report’s robots and public-sample evidence, plus the supplied public-sample behaviour described there.

**Evidence:**

- The first report found that public course pages render six real bank questions per course, including the correct answer and all four per-option reasons. Across 111 indexable courses that is 666 fully labelled questions, about 2.6% of the 25,464-question bank.
- The policy refuses training crawlers but allows answer crawlers. That is not a meaningful protection for a paid question bank. Answer crawlers can cache, quote and republish the samples, and the samples are already perfectly labelled training data.
- Six samples per course are not enough to reconstruct the bank, but they are enough to create a high-quality fine-tuning set and to expose the best-labelled items from each course.
- The first report also found anonymous flashcard exposure: 1,643 of 10,788 cards with fronts and backs in 126 requests. That is a separate content leak and is not addressed by the robots policy.

**Verdict:** **Open / not acceptable.** For a product whose question banks are the paid asset, publishing fully answered samples on indexable pages while allowing answer crawlers is not an acceptable exposure. The training-crawler refusal does not offset it.

---

## Still exploitable

### A. Reset token via outbox/backups

**Preconditions:** The deployment uses the default `file` mail transport, or the operator has filesystem/backup access.

**Sequence:**

1. `POST /forgot-password` with `email=victim@example.com` and a valid CSRF token.
2. Read the newest file under `data/outbox/` or the synced backup copy.
3. Extract the `/reset-password?token=...` URL from the message body.
4. `GET /reset-password?token=...`
5. `POST /reset-password` with the token and a new password.

**Impact:** Account takeover, including administrator takeover, if the outbox or backups are readable. The response body no longer leaks the token, but the token is still written to disk and shipped offsite.

### B. Account-existence timing oracle on password reset

**Sequence:**

1. Send `POST /forgot-password` for a known-existing active address and measure response time.
2. Send the same request for a non-existent address and measure response time.
3. Repeat to average out noise.

**Impact:** The neutral page hides the difference in the body, but the existing-account path performs token issuance and mail work that the non-existent path does not. That is an enumeration oracle.

### C. Google first-admin promotion on a non-empty database with no admin

**Preconditions:** `LMS_FIRST_USER_IS_ADMIN=1`; database has at least one learner but zero admins; registration is not closed.

**Sequence:**

1. Sign in with a new Google account via `POST /auth/google`.
2. `upsertGoogleUser()` sees `countAdmins() === 0 && firstUserMayBeAdmin()` and creates the new user as `admin`.

**Impact:** The password path would not do this because `countUsers() > 0`. The Google path is not the same rule. This is opt-in, but it is still a real inconsistency and a takeover path when the flag is enabled.

### D. `bootstrapAdminFromEnv()` re-promotes a demoted admin

**Sequence:**

1. Operator demotes or suspends the account named by `LMS_ADMIN_EMAIL`.
2. Container restarts.
3. `bootstrapAdminFromEnv()` sees the existing account is not an active admin and updates it back to `role='admin', status='active'`.

**Impact:** Incident response does not stick. A compromised admin account can return on the next deploy.

### E. Mock quota race

**Preconditions:** A user has not yet used the free mock for an exam.

**Sequence:**

1. `GET /mock/SC-300` to create the first open session and obtain the session id.
2. Send two `POST /mock/SC-300` requests concurrently with the same `session` value and valid CSRF token.
3. Both requests read `mocksInWindow(...) === 0` before either saves.
4. Both save a `kind='mock'` attempt and redirect to `/mock/review/<id>`.

**Impact:** Two free timed mocks in the 30-day window. The sequential check is fixed; the race is not.

### F. Answer key beyond the mock quota via practice

**Sequence:**

1. `GET /practice/OKTA-OCA?new=1&size=40`
2. `POST /practice/OKTA-OCA` with the session id and answers.
3. `GET /practice/review/<attemptId>` — this reveals the correct answer and per-option reasoning.
4. Repeat with `?new=1`.

**Impact:** Unlimited answer-key extraction. The mock quota does not cover the practice route. The first report measured 65/65 OKTA-OCA questions harvested in 24 requests.

### G. Referral and discount abuse if the missing route code is unchanged

**Sequences from the first report:**

1. `POST /settings/discount` with `examId=FAKE-EXAM-1` — mints a discount row for a non-existent exam with no code and no payment.
2. `GET /pricing/order?plan=all&ref=ATTACKERCODE` — creates an order and increments the referrer’s usage count without CSRF.
3. Repeat across accounts to farm first-purchase discounts.
4. Use a referral code on an exam the account already owns, or on a zero-amount order, if the missing code does not reject it.
5. Spend a `referral_credits` row twice if the consumption update is not atomic.

**Impact:** Discount farming, inflated referral counts, free entitlements, and possible negative or zero-price orders. The schema has `consumed_at`, but no supplied code proves the atomic check.

### H. Public sample and flashcard harvesting

**Sequences:**

1. `GET /courses/sc-300-identity-and-access-administrator` anonymously — returns six questions with the correct answer and all option reasons.
2. `GET /flashcards?exam=SC-300` anonymously — returns card fronts and backs.
3. Walk all exam ids.

**Impact:** 666 fully labelled bank questions plus 1,643 flashcards with answers, without authentication. The robots policy does not stop this.

---

## The three things to fix next

### 1. Remove reset tokens from the outbox and close the timing oracle

**Fix detail:**

- In the `file` transport, never write the message body or the reset URL to disk. Write only recipient, subject, timestamp and a redacted marker.
- Delete outbox files older than the reset-token TTL, and exclude `outbox/` from `deploy/backup.sh` or redact it before sync.
- Make `POST /forgot-password` perform the same work for existing and non-existing addresses: always issue a dummy token path or always perform a comparable dummy mail/write operation, and always return the same status and body.
- In production, refuse to boot with `mailTransport === 'file'` when `LMS_PUBLIC_URL` is not localhost. Make the dev-link display require both a non-production environment and an explicit opt-in.
- Purge existing outbox files and backup copies that contain live or recently live reset URLs.

### 2. Close bulk answer-key extraction and make the mock quota atomic

**Fix detail:**

- Gate the practice review answer key behind the same entitlement rule as the mock, or add a per-account daily draw/review budget that is enforced in the data layer, not only in the route.
- Stop the review page from revealing every option reason to an unentitled account. If the bank is the paid asset, `practiceQuestionsByIds()` and the review renderer must not return answer keys to a user without entitlement.
- Move the mock quota check and `savePracticeAttempt()` into one transaction. Use `BEGIN IMMEDIATE`, re-read `mocksInWindow()` inside the transaction, and only then insert the attempt.
- Replace sequential `practice_sessions.id` with a random token. It is not the primary bypass now, but it removes an unnecessary guessing surface.
- Add rate limits and audit events for bulk draws: `content.bulk_draw` when one account draws more than a threshold of distinct question ids in a window.

### 3. Fix the referral and discount enforcement

**Fix detail:**

- Remove `POST /settings/discount` or require a valid paid order and a valid referral code. It must not mint a discount row for an arbitrary exam id.
- Bind a referral code to the redeeming account and to one order. Reject self-referral, already-owned exams, zero-amount orders, and repeated use by the same account.
- Consume `referral_credits` atomically: update only where `consumed_at IS NULL`, check `changes === 1`, and roll back the order if the credit was already spent.
- Count referral rewards only from paid orders, not from order creation. Do not increment `usage_count` until payment is confirmed.
- Compose the Band C price and the referral discount instead of overwriting one with the other. Clamp the final amount at zero and add a test that the referral price is never higher than the non-referral price.
- Add entitlement revocation so a refunded or fraudulent order does not leave a live entitlement.

---

## Anything the first report found that is still unaddressed

The following first-report findings are still visible in the supplied material or are not contradicted by it:

- **Finding 3 — bulk question-bank extraction via practice/review.** Still open. The practice route and review page still reveal answer keys, and no rate limit or entitlement gate is shown.
- **Finding 5 — seed bank in git and in the production image.** Not addressed in the supplied material. The first report’s evidence stands unless the deployment changed.
- **Finding 6 — public course pages publish answer keys and per-option reasons.** Still open. The public sample renderer still uses real bank rows with `reviewOptions()`.
- **Finding 7 — anonymous flashcard leak.** Still open. `/flashcards` still uses `currentUser`, not `requireUser`, and renders card backs.
- **Finding 8 — referral programme defects.** Unverified and likely still open. The missing `pricing.js`/`queries.js`/`study.js` prevents closure.
- **Finding 9 — Band C and referral discount clobbering.** Unverified and likely still open. No supplied code shows composition.
- **Finding 10 — state-changing `GET /pricing/order`.** Unverified and likely still open.
- **Finding 11 — registration email enumeration.** Still open. `registerUser()` still throws “An account with that email already exists,” and `POST /register` still renders `err.message`.
- **Finding 12 — unauthenticated `POST /feedback`.** Not addressed in the supplied material.
- **Finding 13 — missing security headers/CSRF on `/more` and `/insights/*`.** Not addressed in the supplied material.
- **Finding 14 — synchronous `scryptSync` event-loop blocking.** Still present in `src/auth.js`.
- **Finding 15 — sticky account lockout.** Still present. `failed_logins` is only cleared on success; it does not decay when the lock expires.
- **Finding 16 — open registration and no email verification by default.** Not contradicted by the supplied material.
- **Finding 17 — Google account linking by email with no confirmation and no audit event.** Still present in `upsertGoogleUser()` and `POST /auth/google`.
- **Finding 18 — single admin role with no second factor.** Not addressed in the supplied material.
- **Finding 19 — `bootstrapAdminFromEnv()` re-promotes demoted admins.** Still present in `src/auth.js`.
- **Finding 20 — audit log gaps.** Still present. Google sign-in, admin suspend/reactivate, registration-mode changes, content edits, referral minting and discount minting are still not logged in the supplied code.
- **Finding 21 — indexable certificate pages with unbound display names.** Still present. `/c/:token` calls `pageMeta()` without `robots: 'noindex,nofollow'`.
- **Finding 23 — plaintext outbox accumulates live reset tokens and is backed up offsite.** Still present in `src/mail.js`.
- **Finding 24 — CSRF signing secret stored in the backed-up database.** Not addressed in the supplied material.
- **Finding 26 — CSRF token not bound to the session and not rotated on login.** Not addressed in the supplied material.

**Bottom line:** The password-reset response-body leak and the default first-account admin promotion are genuinely improved. The mock quota is improved for sequential use but remains raceable and does not protect the answer key. The referral and `/settings/discount` fixes cannot be verified from the supplied material and should be treated as open. The content-exposure problem — practice review, public samples, flashcards, outbox — is still the largest unaddressed risk to the paid asset.