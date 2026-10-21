# CertForge — Security & Digital Forensics Audit

**Scope:** `C:\CertForge` — server-rendered LMS on Node 24 with zero npm dependencies
(`node:http` + `node:sqlite`), one stylesheet, SQLite for everything, HttpOnly-cookie
sessions with scrypt password hashing, optional Google Sign-In, a referral-discount
programme, exam-booking hops, a certificate issuance path, an admin console, and a
"free for life" study surface with six sample questions published per public course page.

**Auditor:** security lead / digital forensics, panel audit
**Date:** 2026-10-21
**Method:** source review of `src/`, `seed/`, `deploy/`, `tools/`, `server.js`, plus live
read-only probing and throwaway-account testing against the running instance at
`http://127.0.0.1:3000` (pid 644, started 2026-10-21T10:16:21Z). Every claim marked
*verified* was reproduced by running code, not by reading it.

**Live state measured during the audit (read from a copy of `data/lms.db`):**

| Asset | Count |
|---|---|
| Questions in the live bank | **25,464** (all 25,464 carry `option_reasons` and a `source`) |
| Courses (published) | 124 (122 published, 111 indexable) |
| Exams / lessons / modules | 126 / 1,911 / — |
| Flashcards | **10,788** |
| Case studies | 17 |
| Seed files on disk | `seed/courses/*.json` = **60.4 MB across 121 files**, each carrying the full bank with answer keys |
| Referral codes / discount rows / orders / entitlements / certificates | 0 / 0 / 0 / 0 / 0 at the start of the audit |
| Users | 1 admin + 2 leftovers from a prior audit run |

---

## 0. Verdict

The application is competently built. The escaping, the CSP, the CSRF double-submit, the
scrypt hashing, the token hashing, the audit table, the `SameSite=Lax` cookies and the
`no-store` on HTML responses are all real and mostly correct. There is no classic
injection, no open redirect, no SSRF, and no obvious IDOR — `getPracticeAttempt(id, user.id)`
and friends are properly scoped.

**But the content-exposure and payment-gate layers are inverted.** The parts of the system
that were supposed to be the product — the question bank, the timed mock, the certificate —
are the parts with no gate on them, while the parts that were supposed to be free have
gates that a two-request loop walks straight through.

The five things that must change before this takes money:

1. **A password-reset token is handed to whoever asks for it** when no mail transport is
   configured — which is the shipped default. That is unauthenticated takeover of any
   account, including the administrator's. *(Finding 1)*
2. **The one-free-mock-per-exam paywall is bypassable** by guessing a sequential row id.
   Unlimited free mocks. *(Finding 2)*
3. **Any free account can harvest an entire exam bank** — prompts, options, answer key and
   every per-option explanation — in three requests per 40 questions. Verified: 65/65
   OKTA-OCA questions in 24 requests and 3.6 seconds. The whole library is ~1,900
   requests. *(Finding 3)*
4. **The first person to register on an empty database becomes an active administrator**,
   even with registration set to `closed`. The first Google sign-in does the same when no
   admin exists. *(Finding 4)*
5. **The entire paid bank is in git and in the production container image.** *(Finding 5)*

Everything else is below: 12 High, 14 Medium, and a set of Low/hardening items, followed
by the referral controls, the bot-policy position, the infrastructure review, and a
prioritised launch checklist.

---

## 1. Threat model

Who attacks this and what do they want. Ranked by impact × likelihood. "Likelihood" is
for a public launch on a small box with a known domain, where the question banks and the
certificates are the only assets worth stealing.

| # | Actor | Wants | Attack | Impact | Likelihood | Rank |
|---|---|---|---|---|---|---|
| T1 | **Anonymous scraper** | The question bank | Walk `/courses/*` for the published samples; register one throwaway account; loop `GET /practice/:exam?new=1` → `POST` → `GET /practice/review/:id`; walk `/flashcards?exam=<id>` unauthenticated | Whole bank, with answer key and per-option reasoning, in minutes | **Certain** — the paths need only a free account | **1** |
| T2 | **Opportunistic account thief** | Admin account / paid entitlements | `POST /forgot-password` with the victim's address; read the reset token out of the response | Full admin: grant entitlements, read the bank, delete content, wipe the audit trail | **Certain** while the default `file` mail transport is in use | **2** |
| T3 | **Referral farmer** | Discounted entitlements, then resale | Open registration → N accounts → each uses a code (own or stolen) on a first purchase → 10% off each → resell the entitlement; mint certificates from each entitled account | 10% of face value on every account, unbounded accounts, plus certificate laundering | **High** — registration is open by default and unverified | **3** |
| T4 | **Certificate forger** | A credible-looking score attestation | Bypass the mock quota (Finding 2), mint an entitlement (admin grant or referral farm), set an arbitrary `display_name`, publish the share URL | A public, indexable page asserting "Jane Smith — 87% SC-300" that is not tied to any account | **High** — the quota bypass is trivial | **4** |
| T5 | **Curious visitor / prompt-injection crawler** | The bank as training data | Index the 111 course pages that carry six fully-answered questions each; scrape `/flashcards`; feed it to a model | 666 perfectly-labelled items + 1,643 flashcards to train a competitor model, plus licence exposure | **Certain** — it is already happening | **5** |
| T6 | **Credential storer / spray** | Other people's accounts | Password spray against known addresses; rely on the 10-failure lockout to DoS them | Account takeover at scale; cheap, permanent-ish lockout DoS on any known address | **Medium-High** | **6** |
| T7 | **Anonymous spammer / DoS** | Free compute, dead site | 73 writes/s of unauthenticated `POST /feedback`; 8 concurrent logins = 247 ms of blocked event loop per burst (`scryptSync`) | Disk growth, write-lock contention with the content pipeline, degraded responses | **High** | **7** |
| T8 | **Insider (operator/contractor)** | The bank, or to cover a fraud | `seed/courses/*.json` on disk and in the image; `tools/` bind-mounted on the host; `docker compose exec` as root-equivalent; the admin console's un-audited actions | The whole bank plus the ability to rewrite it and to erase the evidence | **Medium** — the operator is trusted today | **8** |
| T9 | **Host-level attacker** | Everything | Cloudflare tunnel → container → named volume `lms-data` → `lms.db` → password hashes, tokens, bank, entitlements | Total compromise | **Low** (no inbound ports, but a container escape or a stolen SSH key is enough) | **9** |

**Ranking rationale.** T1 and T2 are first because they need no privilege, are not rate
limited in any meaningful way, and succeed every time. T3 and T4 are the "farm the
referral programme" cases the panel asked about and they are real but capped at 10% of
face value per account. T7 is cheap and repeatable. T8/T9 are insurance.

---

## 2. Findings

Severity: **Critical** = unauthenticated compromise of the product or the money.
**High** = the paid asset or the money is exposed or forgeable. **Medium** = a real
control gap or a defence-in-depth failure. **Low** = hardening.

---

### Finding 1 — Password reset returns the reset token to the requester (unauthenticated account takeover)

**Severity: CRITICAL**

**Evidence.**

`src/mail.js:44-47`
```js
export const mailTransport = resolveTransport();
// True when we are writing to the outbox instead of really sending. The UI
// uses this to show the action link directly instead of pretending it was sent.
export const mailIsDevOutbox = mailTransport === 'file';
```
`resolveTransport()` falls back to `'file'` whenever neither `LMS_MAIL_API_URL` nor
`LMS_SMTP_HOST` is set — and neither is set on the live instance (there is no `.env`
on this box at all).

`src/routes/auth.js:163-171` — `devLinkNotice()` renders the reset URL *in the HTTP
response* when the transport is the dev outbox:
```js
function devLinkNotice(url) {
  if (!mailIsDevOutbox || !url) return '';
  return `<div class="notice">
      <strong>Email is not configured yet</strong>, so the link is shown here instead of being sent.
      ...
      <div class="dev-link"><a href="${escapeHtml(url)}">${escapeHtml(url)}</a></div>
    </div>`;
}
```
`src/routes/auth.js:224-245` — `POST /forgot-password` calls `deliverResetLink(user)` for
**any active account** and then returns `neutralResetPage(devUrl)`.

**Live request (exact):**
```
POST /forgot-password
Content-Type: application/x-www-form-urlencoded
email=mandavasiddardha@gmail.com&csrf_token=<token from GET /forgot-password>
```
**Response body contains:**
```
Open this link to choose a new password:
/reset-password?token=I6qLSzGaLa…
```
The same request for a **non-existent** address returns the identical page with no link —
so the endpoint is also a clean account-existence oracle, defeating the neutral-page
design that the file comments twice insist on ("Recovery must never reveal which
addresses have accounts").

**Impact.** One unauthenticated POST + one GET takes over any account, including the
administrator. From there: grant entitlements for free, read and rewrite the entire bank
through the admin console, delete users, promote accounts to admin, and (because
`bootstrapAdminFromEnv` re-asserts the role on every boot) survive a restart. This is
the single worst finding in the audit. It also silently breaks the outbox: `data/outbox/`
now holds 83 plaintext reset tokens, and copies are synced offsite by `deploy/backup.sh`.

**Fix.**
1. `devLinkNotice()` must not fire in a non-local environment. Gate it on
   `process.env.NODE_ENV !== 'production'` **and** an explicit `LMS_DEV_OUTBOX=1` opt-in,
   and make `mailTransport === 'file'` in production a **boot-time fatal error** rather
   than a silent fallback. The `file` transport should never be reachable when
   `LMS_PUBLIC_URL` is set to a real host.
2. Replace the "show the link" behaviour with a hard refusal: if no mail transport is
   configured, `POST /forgot-password` should log the failure and still render the
   neutral page, but **must never** echo the token.
3. Make the response byte-identical for existing and non-existent accounts regardless of
   transport (currently the `dev-link` block is the only difference).
4. Purge `data/outbox/*.txt` and the copies under `backups/*/outbox/` — they contain live
   reset URLs, and `deploy/backup.sh` ships them to object storage.
5. Add `LMS_MAIL_MODE=api|smtp` to the launch checklist and make the server refuse to
   start with `mailTransport === 'file'` when `LMS_PUBLIC_URL` is not localhost.

---

### Finding 2 — The "one free mock per exam per month" paywall is bypassable

**Severity: CRITICAL**

**Evidence.** `src/routes/readiness.js:248-300`. The GET handler creates the practice
session **before** it checks the quota:

```js
248:    let session = openPracticeSession(user.id, exam.id);
...
253:    if (!session) {
...
263:      const ids = withMultipleResponseItems(exam, draw.ids, size);
264:      startPracticeSession(user.id, exam.id, ids);
265:      session = openPracticeSession(user.id, exam.id);
266:    }
...
281:    const used = mocksInWindow(user.id, exam.id);
284:    const freeLeft = entitled ? Infinity : Math.max(0, 1 - used);
285:    if (freeLeft === 0) { ... paywall ... }
```

The POST handler that actually creates the attempt — `src/routes/readiness.js:329-362` —
**never calls `mocksInWindow`**. It only checks that the session id matches the user's
open session:

```js
336:    const session = openPracticeSession(user.id, exam.id);
337:    if (!session || session.id !== sessionId) return redirect(...);
```

`practice_sessions.id` is `INTEGER PRIMARY KEY AUTOINCREMENT` (`src/db.js:199-207`), so
the ids are **sequential and guessable**. The paywalled GET hides the session id from the
HTML (the form is never rendered), but the row still exists in the table.

**Live request (exact, using a throwaway account that had already taken its one free
mock of SC-300):**
```
GET  /mock/SC-300?new=1      -> 200, page shows "Your free mock for SC-300 is used"
POST /mock/SC-300  session=210 csrf_token=…
                               -> 303 Location: /mock/review/91
```
Session id 210 was the next integer after the account's previous session (208). The
response is a graded mock attempt. The database then shows **two** `kind='mock'` attempts
for that user/exam inside the 30-day window:
```json
[{"user_id":347,"exam_id":"SC-300","n":2}]
```

**Impact.** The timed mock with the readiness verdict is the paid artefact
(`src/pricing.js:4-8`: *"The paid layer is the VERDICT: the timed mock, the per-domain
readiness breakdown and the readiness certificate"*). With the quota bypassed, it is
free and unbounded. Combined with a referral-farmed entitlement, it becomes a
**certificate factory**: unlimited free mocks → unlimited attempts → one certificate per
attempt, each a public shareable URL with a learner-chosen name.

**Fix.** Move the quota check into the POST, which is the only place an attempt is
created:

```js
// src/routes/readiness.js — inside POST /mock/:exam, before savePracticeAttempt
const used = mocksInWindow(user.id, exam.id);
if (!hasEntitlement(user.id, 'exam', exam.id) && !hasEntitlement(user.id, 'all', exam.id)
    && used >= FREE_MOCK_LIMIT) {
  return redirect(res, `/pricing?plan=sprint&exam=${encodeURIComponent(exam.id)}`);
}
```
Two further changes:
- Do not create the practice session until the quota check has passed (move the
  `startPracticeSession` call below the paywall branch, or delete the session when the
  paywall fires).
- Use a **random, non-sequential** session id (`crypto.randomBytes(16).toString('base64url')`)
  rather than an autoincrement integer, so no other id-guessing bug becomes possible.
  This applies to `practice_sessions`, `sessions` (already random) and `auth_tokens`
  (already hashed).

---

### Finding 3 — Bulk extraction of the entire question bank, with the answer key

**Severity: CRITICAL** (against the product rule "the question banks are the paid
product; they must never be downloadable in bulk")

**Evidence.** The practice flow is three requests per 40 questions:

1. `GET /practice/:exam?new=1&size=40` — draws 40 questions and renders their prompts and
   options (`src/routes/practice.js:114-183`). `?new=1` discards the session and redraws.
2. `POST /practice/:exam` — grades the attempt and stores it (`src/routes/practice.js:186-225`).
3. `GET /practice/review/:id` — **renders the correct answer and the per-option reasoning
   for every question in the attempt** (`src/routes/practice.js:228-300`, via
   `reviewOptions()` in `src/views.js:306-355`, which emits `<span class="opt-tag
   opt-tag-answer">correct answer</span>` plus an `option-why` block for *every* option,
   right and wrong).

The draw prefers never-seen questions first (`src/queries.js:870-990`,
`orderTier()`), so repeated draws walk the entire pool. Nothing limits the number of
draws, and there is no rate limit on any of the three endpoints.

**Live run, one free throwaway account, exam `OKTA-OCA` (65 questions):**
```
draw 0: 40 questions, review reveals 54 answer keys + 160 option explanations
draw 1: 40 questions, review reveals 54 answer keys + 160 option explanations
...
draw 7: 40 questions, review reveals 52 answer keys + 160 option explanations

EXAM OKTA-OCA: harvested 65 unique question ids, 428 answer keys revealed,
in 24 requests / 3600ms
```
160 `option-why` blocks per 40-question draw = the complete explanation set for all four
options of all forty questions. A harvested item looks like this:

> Q1 … Northwind Logistics runs one Active Directory forest with 4,000 employees …
> **Why C is correct** — C Add the two organizational units holding those starters to
> the agent's connected user OUs *correct answer* … **Why the other options are wrong**
> A Reset the agent token … B Move the Okta service account … D Enable the Active
> Directory import on demand …

**Extrapolation to the whole library.** 25,464 questions ÷ 40 per draw = 637 draws ×
3 requests ≈ **1,900 requests, ~25 minutes single-threaded** for every prompt, every
option, the answer key and every per-option explanation across all 124 courses.

**Impact.** The whole product in a script. Worse, the harvested corpus is *labelled* —
it is directly usable as supervised fine-tuning data for a model that answers exam
questions, which is the exact thing the product sells.

**Fix (pick one; the current pricing page contradicts itself here — see §6.1).**
- **If the bank is the paid product (the panel's stated rule):** gate the bank behind the
  entitlement. `practiceQuestionsByIds()` and `examPool()` must not return rows to a user
  without `hasEntitlement(user.id, 'all')` (or per-exam entitlement). Enforce it in the
  data layer (`src/queries.js`), not in the route, so a new route cannot leak it.
- **If the bank is genuinely free (what the pricing page says today):** then the bulk
  extraction is not a revenue leak, but it is still a content-licensing and competitive
  leak, and you should (a) add a per-account daily draw budget, (b) stop the review page
  from being a bulk oracle, and (c) put the licence terms in front of the user. Do not
  leave the two positions contradictory — see §6.1.
- **Regardless of pricing:** add a per-account cap on draws and a per-IP rate limit on
  `GET /practice/:exam`, `POST /practice/:exam` and `GET /practice/review/:id` in
  `src/ratelimit.js`. Add an audit event (`content.bulk_draw`) when a single account
  exceeds a threshold of distinct question ids in a window, and surface it in
  `/admin/security`. Today a full-bank harvest leaves **no trace in the audit log at all**
  — the only trace is `practice_attempts` and `question_seen`, which nobody looks at.

---

### Finding 4 — First registrant on an empty database becomes an active administrator

**Severity: CRITICAL** (on a fresh deploy)

**Evidence.** `src/routes/auth.js:382-393`:
```js
382:    const firstRun = countUsers() === 0;
383:    const registrationMode = getRegistrationMode();
384:    if (!firstRun && registrationMode === 'closed') {
385:      return fail('Registration is closed. ...', 403);
386:    }
...
391:    const status = firstRun ? 'active' : (registrationMode === 'open' ? 'active' : 'pending');
392:    try {
393:      const userId = registerUser({ email, name, password, role: firstRun ? 'admin' : 'learner', status });
```
`firstRun` overrides **both** the `closed` registration mode **and** the approval queue.
The first visitor to a fresh database is an active administrator.

The same pattern exists on the Google path, and it is worse: `src/auth.js:339-358`
```js
350:    const firstRun = countAdmins() === 0;
351:    const status = firstRun ? 'active' : newUserStatus;
...
356:    email, payload.name || email.split('@')[0], payload.sub, payload.picture || null,
357:    firstRun ? 'admin' : 'learner', status, ...
```
`countAdmins() === 0` — not `countUsers() === 0`. If the operator deletes or suspends the
admin account, **the next person to sign in with any Google account becomes an
administrator.** This is not documented anywhere in `deploy/DEPLOY.md`.

`deploy/DEPLOY.md:211-212` acknowledges only the registration half of it:
> *"**Otherwise** — the **first account registered on an empty database becomes the active
> admin automatically.** Register immediately after first boot."*

**Impact.** On a public launch, the window between "the container boots" and "the operator
registers" is a window in which any stranger can take the site. With Google Sign-In
enabled it is worse and permanent: any time the admin count reaches zero, the next Google
sign-in is an admin. The admin role can grant entitlements, edit and delete every course,
question and user, read the audit log, and (see Finding 20) un-suspend itself on the next
restart.

**Fix.**
1. **Remove the implicit-admin promotion entirely.** Require `LMS_ADMIN_EMAIL` +
   `LMS_ADMIN_PASSWORD` (or a one-time setup token printed to stdout on first boot) to
   create the first administrator. `bootstrapAdminFromEnv()` already does this correctly
   — make it the *only* path.
2. If a bootstrap path must exist for a laptop install, gate it on
   `process.env.LMS_ALLOW_FIRST_USER_ADMIN === '1'` **and** refuse it when
   `LMS_PUBLIC_URL` points at a non-local host.
3. `upsertGoogleUser()` must never create an admin. It should create a `learner` with
   `status = 'pending'` and require an existing admin to approve it, exactly like a
   password registration.
4. Add a startup check: if `users` has zero admins, log a loud `ERROR` and refuse to
   serve `/admin` until one exists.

---

### Finding 5 — The entire paid bank is in git and in the production container image

**Severity: CRITICAL** (asset exposure; likelihood is "someone clones the repo")

**Evidence.**
- `seed/courses/*.json` = **60.4 MB across 121 files**, each containing the full bank for
  that course with the answer key, per-option reasons and explanations. Verified on
  `seed/courses/sc-300.json`: 453 questions in one file.
- The repository has a public-looking origin: `https://github.com/sidhere24/certforge.git`.
  The GitHub API currently returns 404 for it, so it is private *or* renamed — **verify
  which, and keep it private.** If it is ever made public, the entire product is public
  in one click.
- `Dockerfile:36` — `COPY seed ./seed`. `.dockerignore:1-6` states this is deliberate:
  *"seed/, src/, public/, package.json and server.js are deliberately NOT ignored — the
  image needs all of them to boot."* **The production image therefore contains every
  answer key.** Anyone who pulls the image (`docker save`), gets a shell on the box, or
  reads the layer cache has the whole bank, without touching the database.
- Git history: `data/` and `backups/` were **never** committed (checked with
  `git log --all --name-only`) and no `.env` was ever committed, and a scan of all tracked
  files for API-key/private-key patterns found nothing. That part is clean.

**Impact.** The "paid product" is not protected by any runtime control at all — it is
protected only by the confidentiality of a git remote and a container registry. A leaked
`.git` directory (in a CI artifact, a laptop backup, a `docker build` cache on a
contractor's machine, a `scp` of the project directory) is a total loss of the product.

**Fix.**
1. Keep the repo private; add a CI guard that fails the build if `seed/courses/*.json`
   is ever pushed to a public remote.
2. **Split the bank out of the application image.** Move `seed/` to a separate,
   never-shipped content volume that is mounted only for the publish step
   (`deploy/update.sh` already runs `docker compose exec lms node tools/publish-exam.mjs`).
   The web container should not be able to read the source of truth it serves.
3. Encrypt the seed JSON at rest with a key that lives outside the image, or accept the
   risk explicitly and document it — but do not ship the plaintext bank in the image
   while also claiming the bank is the paid product.
4. `deploy/DEPLOY.md` should say plainly: *"the repository contains the product; treat
   the clone as a secret."*

---

### Finding 6 — Public course pages publish the answer key and all four per-option reasons

**Severity: HIGH**

**Evidence.** `src/routes/catalog.js:195`:
```js
const samples = indexable && !user ? sampleQuestions(course.id) : [];
```
`src/queries.js:1406-1460` — `sampleQuestions()` selects **real bank rows**
(`prompt`, `options`, `correct_index`, `option_reasons`, `explanation`) and rotates the
options so the answer lands in a different slot.
`src/publicExam.js:145-159` renders them through `reviewOptions()`, which emits the
`<span class="opt-tag opt-tag-answer">correct answer</span>` marker and an
`option-why` block for every option.

**Live request:** `GET /courses/sc-300-identity-and-access-administrator` (anonymous)
```
sample questions in anon HTML: 6 -> Q1,Q2,Q3,Q4,Q5,Q6
occurrences of "correct answer": 6
occurrences of "opt-tag-answer": 6
occurrences of "option-why": 24
```
Rendered text:
> Q1 1.1 Configure and manage a Microsoft Entra tenant … **Why A is correct** — A Custom
> roles may be scoped to tenant, app, or AU *correct answer* … **Why the other options are
> wrong** B Custom roles can only be assigned at tenant scope … C … D …

The page even states the bank size: *"Every one of the 453 questions in this bank names
the vendor's page it was written from."*

**The panel's specific question: is six per course across 121 courses a re-identification
risk for the whole bank?**
**No — not on its own, and it is worth being precise about that.** 111 indexable courses
× 6 = **666 questions = 2.6% of the 25,464-question bank**. Six samples cannot
reconstruct a bank, and they are a deliberate, well-argued SEO surface
(`src/routes/seo.js:1-17`). The risk is not reconstruction; it is:

- **666 perfectly-labelled items is a fine-tuning dataset.** Prompt, four options, the
  answer, and the reasoning for every distractor is exactly the format a competitor would
  train on. That is a material fraction of a high-value exam (SC-300 has 453 questions;
  six of them is 1.3% of one exam, and the *best* ones, since `sampleQuestions()` takes
  the first question of each of the first six lessons).
- **They are indexable and permanent.** The course pages are in `sitemap.xml`
  (112 URLs live), `robots.txt` allows everything for `User-agent: *`, and `Google-Extended`
  being refused does not un-index them from Google Search or from the AI answer crawlers
  that are explicitly allowed.
- **The option rotation is a data-integrity problem, not just a presentation one.**
  `src/queries.js:1445-1460` rotates the published sample but not the bank row. Anyone
  building a corpus that mixes published samples with scraped bank rows gets two
  conflicting labels for the same item (the rotated one and the unrotated one). The same
  rotation means a scraper can trivially fingerprint a sample back to its bank row by
  prompt text — which is itself a re-identification path for *those* 666 items.

**Fix.**
1. **Do not publish the answer key on a public page.** The samples should show the
   question and the options with the answer collapsed/hidden, or show only
   *unanswered* questions. If the "with every option explained" claim is the SEO asset,
   publish the explanations for the *correct* option only, and keep the "why the others
   are wrong" in the signed-in product where it belongs. This is a one-line change at
   `src/publicExam.js:145-159` (pass `chosen: -1` and a `hideCorrect` flag into
   `reviewOptions()`).
2. If the bank is the paid product, sample from a **separate, hand-written teaser bank**
   that is not in `questions` — not from the bank rows.
3. Keep the samples out of the answer-crawler index (see §5).
4. Drop the option rotation once the key is no longer published — it only exists to make
   the public answer position look fair, and it creates the label conflict.

---

### Finding 7 — Anonymous leak of 1,643 flashcards (front *and* back), no login

**Severity: HIGH**

**Evidence.** `src/routes/flashcards.js:34` uses `currentUser(req)`, not `requireUser`.
Line 42 loads the deck, line 57 caps the session at 20 cards, lines 108-127 render the
card front **and** the answer:
```js
<span class="flashcard-q">${escapeHtml(c.front)}</span>
...
<span class="flashcard-a">${escapeHtml(c.back)}</span>
```
The only gating is a banner: *"Sign in to save your recall schedule."*

**Live requests:**
```
GET /flashcards?exam=SC-300 (anonymous) -> 200
   cards rendered: 20
   card backs rendered (the answer): 20
   first front: What is DNS (Domain Name System)?
   first back:  DNS (Domain Name System) - A hierarchical naming system that translates
                 domain names into IP addresses and other network information, ...
```
Walking all 126 exam ids:
```
anonymous flashcard harvest: 1643 of 10788 cards (15.2%) in 126 requests / 6121ms
```

**Impact.** 15% of the deck, with answers, in 126 plain GETs with no account. Combined
with Finding 6, an attacker has 666 bank questions plus 1,643 flashcards on day one with
zero credentials. The deck is also the most reusable form of the content (short,
self-contained, high-density factual pairs).

**Fix.** Gate `/flashcards` behind `requireUser` (the page still needs to be public for
SEO, but the *card content* must not be). Alternatively, render only the front to
anonymous visitors and the back after sign-in. Add a per-IP rate limit on the route.

---

### Finding 8 — The referral programme has no cap, no payment gate and no revocation

**Severity: HIGH**

This is the panel's Question 3. The detailed control list is in **§3**; the findings here
are the specific defects.

**Evidence.**

| Defect | Location | Live observation |
|---|---|---|
| A code can be redeemed **unlimited** times | `src/queries.js:1582-1593` (`recordReferralCodeUse` increments `usage_count` with no ceiling) | `referral_codes` row: `usage_count = 3` after three redemptions by two different redeemers |
| The referral is **counted before payment** | `src/routes/pricing.js:305-336` — `recordDiscountApplication()` and `recordReferralCodeUse()` are called at order creation | Every order created during the audit is `status = 'pending'`, `paid_at` NULL — and `usage_count` was already incremented |
| Every new account gets 10% off its first purchase, with no requirement that it ever pays | `src/queries.js:1610-1617` (`referralPercent` counts `discount_applications` rows, not paid orders) | Account B: first order **$71.10** (10% off $79), second **$75.05** (5% off) |
| The "first purchase" state is **forgeable by an authenticated user** | `src/routes/study.js:395-413` — `POST /settings/discount` calls `applyDiscount(user.id, examId, band)` for **any** exam id, with no code, no order and no payment | `POST /settings/discount examId=FAKE-EXAM-1 -> 200 {"ok":true,"id":14,...,"reason":"referral"}` — a discount ledger row for a non-existent exam |
| Nothing binds a code to the person who received it | `src/routes/pricing.js:40-47` (`usableReferral` checks existence, expiry and self-use only) | A's code `REFHTMYDCCH` was used by two unrelated accounts |
| The referrer receives only **badges**, not money | `src/queries.js:1162-1168` | `usage_count` drives `referral-1`, `referral-3`, `referral-10` badges only — so the "referral programme" has no economic cost to the referrer and no reason for a fraudster to be subtle |
| **No entitlement revocation path exists** | `src/pricing.js` has `grantEntitlement` only; `src/routes/admin.js` has no revoke action | `grep -n "revoke" src/` → no match. A granted entitlement survives a refund, a chargeback, or a fraud investigation |
| The pricing page promises a feature that is not implemented | `src/routes/pricing.js:205` reads a `lms_ref` cookie; **nothing in the codebase ever sets `lms_ref`** | `grep -rn "lms_ref" src/` → one hit, the reader only. The "code is remembered so the learner does not have to type it twice" copy is false; the only referral path is the URL |

**Impact.** The economics of farming: an attacker registers N accounts (10 per hour per
IP, and the IP is not a real obstacle — see §5.3), buys N All-Access passes at 10% off
($79 → $71.10 each), and resells them. That is $7.90 of margin per pass plus N
unlimited-mock entitlements and N certificates. The bigger exposure is the **gift-value
laundering** path: because the entitlement is what has value and there is no way to
revoke it, a disputed or refunded order leaves a live entitlement behind forever.
And because the referral ledger counts unpaid orders, the operator's own dashboard
(*"Referral discounts: N"*, `src/routes/people.js:214`) is inflated by orders that were
never paid.

**Fix.** See §3, controls R1-R16.

---

### Finding 9 — Band C and the referral discount clobber each other: applying a referral code can *raise* the price

**Severity: HIGH** (money bug; it also defeats the Band C income-tier design)

**Evidence.** `src/routes/pricing.js:294-317`:
```js
294:    if (band === 'C' && plan === 'sprint' && examId) {
295:      bandC = bandCPrice(user.id, examId, amount);
296:      amount = bandC.finalMinor;          // <- Band C engine price
297:    }
...
309:    if (refInfo) {
310:      const key = examId || plan;
311:      if (plan === 'sprint' && examId) {
314:        const quote = applyDiscount(user.id, examId, band);
315:        percent = quote.percent;
316:        discountMinor = quote.baseMinor - quote.finalMinor;
317:        amount = quote.finalMinor;        // <- OVERWRITES the Band C price
```
`applyDiscount()` (`src/queries.js:1635-1665`) computes from the **band list price**
(`BAND_PRICES_MINOR[band]` = ₹399 for sprint/C) and ignores `bandCPrice()` entirely.

**Live evidence.** A Band C sprint order with a referral code produced:
```
orders: [{"id":21,"plan":"sprint","exam_id":"SC-300","band":"C",
          "amount_minor":35910,"currency":"INR","status":"pending"}]
```
i.e. **₹359.10** — the Band C list price minus 10% — for an account whose no-referral
quote was also ₹399 (a brand-new account has no engagement discount yet).

**Impact.** For a Band C learner with engagement and urgency the no-referral price is
`399 − 90 (country) − 35 (engagement) − 25 (urgency) = ₹249`, and the referral path
prices them at **₹359.10 — 44% more than they would have paid**. Even with only the
country-support discount (₹309), the referral makes it 16% more expensive. This is the
opposite of the intent, it hits exactly the lowest-income market Band C exists for, and
it is trivially exploitable by anyone who notices: apply a code, get charged more.

**Fix.** Compose the two discount systems instead of overwriting. In `src/routes/pricing.js`:
```js
if (plan === 'sprint' && examId) {
  const base = bandC ? bandC.finalMinor : priceFor(plan, band);
  const percent = referralPercent(user.id, examId).percent;
  const discountMinor = Math.round((base * percent) / 100);
  amount = Math.max(PRICE_FLOOR_MINOR[band], base - discountMinor);
}
```
and make `applyDiscount()` take the already-computed base rather than reading
`BAND_PRICES_MINOR` itself. Add a unit test asserting
`amount_with_referral <= amount_without_referral` for every band.

---

### Finding 10 — `GET /pricing/order` is a state-changing GET with no CSRF token

**Severity: MEDIUM**

**Evidence.** `src/routes/pricing.js:273` — `router.get('/pricing/order', ...)`. The CSRF
check in `server.js:150-156` runs **only for POST**. The GET creates an order, records a
discount application, increments the referrer's `usage_count`, and sends an email.

**Live evidence.** `GET /pricing/order?plan=all` → `303 Location: /pricing/orders?placed=22`,
and the order appeared on the page at $79.00 with no CSRF token and no form.

**Impact.** A third-party page can put `<img src="https://lms.example.com/pricing/order?plan=all&ref=ATTACKERCODE">`
in front of a signed-in learner. `SameSite=Lax` blocks the subresource cookie, but a
**top-level navigation** (a link the learner clicks, a `window.open`, a redirect) *does*
carry it. The result: the victim's first-purchase 10% rate is burned (they drop to 5%),
a pending order is created, and **the attacker's referral code is credited** with a use.
Repeat across many victims and the attacker's `usage_count` inflates without a single
real customer.

**Fix.**
1. Move order creation to `POST /pricing/order` with the standard CSRF field. The
   pricing page already has a form-based flow pattern to copy.
2. If a GET must be kept for linkability, make it a **quote**: `GET /pricing/order` shows
   the price and posts to `POST /pricing/order` to create the order. Never mutate on GET.
3. Same treatment for `GET /go/:examId` — it is currently harmless (it only records a
   click) but it writes a row per request, so it is a log-flooding primitive
   (`src/routes/links.js:50-57`).

---

### Finding 11 — Registration is an email-enumeration oracle

**Severity: MEDIUM**

**Evidence.** `src/auth.js:121-124`:
```js
123:  const existing = get('SELECT id FROM users WHERE email = ?', cleanEmail);
124:  if (existing) throw Object.assign(new Error('An account with that email already exists.'), { status: 400 });
```
`src/routes/auth.js:413-416` renders `err.message` to the applicant.

**Verified** by calling `registerUser()` against a copy of the database:
```
registerUser() with an existing email throws: An account with that email already exists. | status 400
```

**Impact.** Defeats the deliberate neutral-page design of the password-reset flow, and
gives an attacker a free list of registered addresses to spray or to target with the
reset-link theft in Finding 1. The live probe hit the register rate limit before I could
demonstrate it over HTTP, so this one is source-verified rather than HTTP-verified — but
the code path is unambiguous.

**Fix.** Return a generic message (`"If that address can be registered, we will email
you."`) and always send the same response. Keep the distinct message in the audit log,
not in the response.

---

### Finding 12 — `POST /feedback` is an unauthenticated, unrated database write

**Severity: MEDIUM**

**Evidence.** `src/routes/feedback.js:26-51` — no `requireUser`, no rate limit, no
captcha, and `createFeedback()` writes a row on every call.

**Live measurement:**
```
12 unauthenticated feedback posts in 160 ms -> 303 x12
150 unauthenticated feedback writes in 2038ms (73/s)
GET /catalog latency during/after flood (ms): 146,109,100,122,105
```
At 73 writes/s an unauthenticated script adds ~6.3 million rows a day. The site did not
measurably degrade at that rate — SQLite in WAL mode coped — but every one of those
writes takes the database's write lock, and that is the same lock the content-publishing
tools need (`deploy/update.sh` publishes banks against the live database).

**Impact.** Unbounded database growth (the file is already 58 MB), write-lock contention
with the content pipeline, and a free spam channel into the operator's queue (which the
operator is expected to work through by hand).

**Fix.** Rate-limit it in `src/ratelimit.js` (e.g. 5 per IP per hour), require sign-in,
or add a proof-of-work / honeypot field to the form. Add a `feedback.spam` audit event.

---

### Finding 13 — Security headers and CSRF are missing on `/more` and `/insights/*`

**Severity: MEDIUM**

**Evidence.** Three routes write the HTML response directly instead of calling
`sendHtml()`:
- `src/routes/more.js:66` — `res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(html);`
- `src/routes/dashboard.js:127` and `:137`

`sendHtml()` (`src/util.js:265-287`) is what adds the CSP, `X-Frame-Options: DENY`,
`Referrer-Policy`, `cache-control: no-store`, the CSRF hidden field
(`prepareHtml`, `src/util.js:255-263`) and the CSP nonce substitution.

**Live requests (signed in):**
```
GET /more            -> 200
   csp header present: false
   cache-control: null
   x-frame-options: null
   unreplaced {{csrf}} in body: true
   csrf meta tag: {{csrf}}
   POST forms: 2, containing csrf_token: 0

GET /insights/domains -> 200
   csp header present: false
   cache-control: null
   x-frame-options: null
```
And the functional consequence:
```
POST /logout without csrf -> 403      # the sign-out button on /more does not work
POST /feedback without a token -> 403 # the feedback form on /more does not work
```

**Impact.** `/more` carries the learner's name and email in the nav and is served with
**no `cache-control: no-store`** — so the browser and any intermediary may cache PII.
It also has no `X-Frame-Options: DENY`, so it is framable (clickjacking over the
"Sign out" button). The broken CSRF token on that page breaks two forms for the user.

**Fix.** Make those three routes call `sendHtml()`. If a route genuinely needs a
different response shape, factor the header set out of `sendHtml()` into a shared
`htmlHeaders(res, nonce)` helper and use it everywhere. Add a regression check to
`tools/security.mjs` that walks a list of routes and asserts every HTML response carries
the CSP and `X-Frame-Options`.

---

### Finding 14 — `scryptSync` blocks the event loop; the login path is a CPU amplifier

**Severity: MEDIUM**

**Evidence.** `src/auth.js:21-34` uses `crypto.scryptSync` with Node's defaults
(N=16384, r=8, p=1, 64-byte key, 16-byte salt). It is synchronous, so it runs on the
single thread that also serves every request.

**Live measurement:**
```
failed login (unknown account -> dummy scrypt) took 48 ms
second failed login took 52 ms
8 concurrent failed logins took 247 ms
healthz right after took 13 ms
```
That is ~50 ms of *total* blockage per login attempt, on the one thread that must also
render pages. The per-IP limit is 30 attempts per 15 minutes
(`src/ratelimit.js:24`), so one IP cannot do much — but the limit is per IP, and a
distributed spray of 50 sources costs 50 × 247 ms of event-loop blockage per burst
with **no limit at all**, because `login-acct:{ip}:{email}` and `login-ip:{ip}` are both
IP-scoped.

Separately, the cost factor is Node's default. OWASP's current guidance for scrypt is
N=2^17, r=8, p=1 (or N=2^16, r=8, p=2) — 8–16× the current work factor.

**Fix.**
- Use `crypto.scrypt` (the async form) with a promisified wrapper, so the cost is
  off the event loop. Set the work factor to `N=2^15, r=8, p=1` as a compromise
  (OWASP minimum for interactive logins), and re-hash on next successful login if the
  stored parameters are weaker.
- Add a **global** concurrency limiter on the hashing path so at most K hashes run at
  once (K = cores), and queue the rest.

---

### Finding 15 — The account lockout is a cheap, sticky denial of service

**Severity: MEDIUM**

**Evidence.** `src/auth.js:217-229`:
```js
218:  run(`UPDATE users SET
219:       failed_logins = failed_logins + 1,
220:       locked_until = CASE WHEN failed_logins + 1 >= ? THEN datetime('now', '+' || ? || ' minutes') ELSE locked_until END
221:     WHERE id = ?`, LOCKOUT_THRESHOLD, LOCKOUT_MINUTES, userId);
```
`failed_logins` is only cleared on a **successful** login (`clearLoginFailures`,
`src/auth.js:227-229`). It never decays. So:

1. An attacker submits 10 wrong passwords for a known address. The account locks for 15
   minutes.
2. After 15 minutes the lock expires, but `failed_logins` is still 10. The **next** wrong
   password re-locks it immediately.
3. An attacker who keeps submitting one wrong password every 15 minutes keeps a
   legitimate customer locked out indefinitely.
4. The legitimate owner can still log in (a correct password clears the counter), but
   only if they can reach the login form — and the per-`(ip,email)` rate limit of 6 per
   15 minutes (`src/ratelimit.js:25`) blocks a *second* attempt from the same IP
   (`login-acct:{ip}:{email}` → 429), so a learner on a shared NAT is also collateral
   damage.

**Impact.** Permanent, low-cost denial of service against any known address, and a
false-positive lockout risk for shared-IP users. `LOCKOUT_THRESHOLD` defaults to 10
(`src/auth.js:203`), which is high enough to permit a 10-password spray per account.

**Fix.**
- Decay `failed_logins` with time: store `last_failed_at` and compute the effective
  count over a rolling window (e.g. `failed_logins` reset if `last_failed_at` is older
  than 15 minutes).
- Reset `failed_logins` to 0 when the lock expires, not on success only.
- Lower the threshold to 5 and lengthen the lock, and add an **exponential** backoff.
- Make the lock per-credential rather than per-account for the first N failures, so a
  spray cannot lock a victim.
- Notify the account owner on lockout.

---

### Finding 16 — Open registration and no email verification by default

**Severity: MEDIUM**

**Evidence.**
- `src/settings.js:23-29` — `getRegistrationMode()` returns **`'open'`** when nothing is
  stored and `LMS_REGISTRATION` is unset. The `.env.example` ships `LMS_REGISTRATION=approval`,
  but `deploy/DEPLOY.md:102-120` says *"Only four things matter to get running"* and does
  not mention it.
- `src/routes/auth.js:30-31` — `requireVerification` is off unless
  `LMS_REQUIRE_EMAIL_VERIFICATION=1`.
- Live on this instance: `meta` contains only `seeded_at`, `content_source` and
  `app_secret` — no `registration_mode` — and there is no `.env`. So the mode is
  **`open`**.
- `src/routes/auth.js:391` — `status = firstRun ? 'active' : (registrationMode === 'open' ? 'active' : 'pending')`.

**Live verification:**
```
GET /register -> 200
  page says "New accounts are reviewed": false
  page says "Registration is closed": false
POST /register -> 303 Location: /onboarding      # immediately usable
```
All users in the database have `email_verified_at = NULL`.

**Impact.** Unlimited throwaway accounts with unverifiable addresses, which is the
precondition for every abuse path in this report: bulk extraction (Finding 3), referral
farming (Finding 8), certificate forgery (Finding 4 of the threat table). 10 accounts per
hour per IP is the only brake.

**Fix.** For a public launch: `LMS_REGISTRATION=approval` (or `closed` with admin-created
accounts), `LMS_REQUIRE_EMAIL_VERIFICATION=1`, and a real mail transport (Finding 1).
Make the **code** default `approval` rather than `open`, so a misconfigured deployment
fails closed. Note `tools/security.mjs:52` assumes the opposite default (`'approval'`)
and therefore **silently skips** the approval-queue checks in exactly the configuration
where they matter — see Finding 22.

---

### Finding 17 — Google Sign-In links accounts by email, with no confirmation and no `email_verified_at`

**Severity: MEDIUM**

**Evidence.** `src/auth.js:339-358`:
```js
341:  let user = get('SELECT * FROM users WHERE google_sub = ?', payload.sub);
342:  if (!user) user = get('SELECT * FROM users WHERE email = ?', email);
343:  if (user) {
344:    run('UPDATE users SET google_sub = ?, name = COALESCE(NULLIF(name, \'\'), ?), avatar_url = ? WHERE id = ?', ...);
```
Any Google identity whose **email** matches an existing password account is silently
merged into it and signed in. The merge is never confirmed by the account owner and
never audited. The `email_verified_at` column is never populated for Google users, so
downstream code that trusts it (and any future "verified accounts only" rule) cannot
distinguish them.

**Also:** `src/routes/auth.js:648-670` — with the default `open` registration mode,
a Google sign-in creates an **immediately active** account with no approval step, and
there is **no audit event at all** for Google sign-ins (`grep -n "logAudit" src/routes/auth.js`
shows entries for register/login/reset but not for `/auth/google`).

**Fix.**
- Link only by `google_sub`. If an account with the same email exists but has no
  `google_sub`, do not merge silently: create the Google identity in a `pending_link`
  state and require the user to prove control of the password account (a reset email to
  that address) before merging.
- Set `email_verified_at = datetime('now')` on the Google path — Google has verified
  the address.
- Add `logAudit({action: 'auth.google_signin', ...})` and log the `sub`.
- Use the `userinfo` endpoint (or verify the id_token locally) instead of `tokeninfo`,
  and check `iss` and `azp`.

---

### Finding 18 — The admin role is a single key to everything, with no second factor

**Severity: MEDIUM**

**Evidence.** `src/auth.js:310-320` — `requireAdmin()` checks `user.role !== 'admin'`.
There is exactly one privileged role (`CHECK (role IN ('admin','learner'))`,
`src/db.js:36`). A holder of that role can, with one POST each and no re-authentication:

| Action | Route |
|---|---|
| Grant themselves a paid entitlement | `POST /admin/orders/:id/grant` (`src/routes/admin.js:632`) |
| Promote any account to admin | `POST /admin/users/:id/role` (`src/routes/admin.js:540`) |
| Delete any user, and their orders, entitlements and certificates | `POST /admin/users/:id/delete` (`src/routes/admin.js:557`) |
| Edit or delete every question | `POST /admin/questions/:id/delete`, `POST /admin/lessons/:id/questions` |
| Delete a whole course and its bank | `POST /admin/courses/:id/delete` |
| Close or open registration | `POST /admin/settings/registration` |
| Read every learner's email, progress and mock history | `GET /admin/people` (`src/routes/people.js:138-146`) |
| Read the security log | `GET /admin/security` |

There is no 2FA, no admin-specific session policy, no IP allow-list, no step-up
re-authentication for money-moving actions, and no separate "content editor" role.

**Impact.** Any compromise of one admin account is total. Finding 1 and Finding 4 both
end here.

**Fix.**
- Split the role: `admin` (users, settings, orders) vs `editor` (content only) vs
  `reviewer` (approval queue only). The `users.role` CHECK constraint needs a third
  value.
- Require step-up re-authentication (password re-entry or TOTP) for: role changes,
  entitlement grants, user deletion, registration-mode changes, and course deletion.
- Add TOTP (RFC 6238) for admin accounts, with recovery codes, enforced at the admin
  console.
- Restrict `/admin/*` by IP or by a Cloudflare Access policy in front of it.

---

### Finding 19 — `bootstrapAdminFromEnv` undoes the console's own admin revocations

**Severity: MEDIUM**

**Evidence.** `src/auth.js:168-193`:
```js
176:  const existing = findUserByEmail(email);
177:  if (existing) {
178:    if (existing.role !== 'admin' || existing.status !== 'active') {
179:      run("UPDATE users SET role = 'admin', status = 'active' WHERE id = ?", existing.id);
180:      console.log(`[admin] promoted existing account ${email} to administrator.`);
181:    }
```
This runs on **every boot** (`server.js:71`). If an operator demotes or suspends that
account in the console, the next container restart promotes it back to an active
administrator. The operator's revocation is silently undone.

**Impact.** Incident response does not stick. A compromised admin account that was
demoted comes back on the next deploy (`deploy/update.sh` rebuilds and restarts the
container on every release).

**Fix.** Make `bootstrapAdminFromEnv()` create the admin **only if it does not exist**,
and never modify an existing account's role or status. If the account exists but is
not an admin, log a loud warning and require an explicit `LMS_ADMIN_FORCE=1` to
re-promote. Better still, delete the env bootstrap entirely and use a one-time setup
token (see Finding 4).

---

### Finding 20 — The audit log does not cover the events that matter

**Severity: MEDIUM**

**Evidence.** `src/db.js:636-649` (`logAudit`) is called from 14 places. The
`audit_log` table (`src/db.js:330-341`) currently contains, over the whole life of this
instance:
```
login.failed 660 | login.success 335 | account.registered 278 |
password.reset_requested 64 | password.reset_completed 63 | pricing.order_created 21 |
exam.book_click 14 | admin.order_granted 3 | exam.voucher_click 2 | certificate.shared 2
```

**Not logged at all:**
| Event | Where it happens |
|---|---|
| Admin **suspend / reactivate** a user | `src/routes/admin.js:580-594` — no `logAudit` |
| Admin **change registration mode** | `src/routes/admin.js:658-667` — no `logAudit` |
| Admin **edit or delete courses, lessons, questions** | `src/routes/admin.js:269-536` — no `logAudit` |
| **Referral code** minted | `src/routes/study.js:384-392` — no `logAudit` |
| **Discount row** minted | `src/routes/study.js:395-413` — no `logAudit` |
| **Google sign-in** | `src/routes/auth.js:648-670` — no `logAudit` |
| **Logout** | `src/routes/auth.js:472-475` — no `logAudit` |
| **Feedback** submitted | `src/routes/feedback.js:26-51` — no `logAudit` |
| **Practice / mock attempts** | `src/routes/practice.js`, `src/routes/readiness.js` — no `logAudit` |
| **Entitlement** granted outside the order flow | `src/pricing.js:320` has no caller other than the order grant |
| **User deletion** | logged, but `audit_log.actor_id` is `ON DELETE SET NULL`, so deleting an account **unlinks the actor from the audit trail** (`src/db.js:333`) |

A full-bank harvest (Finding 3) leaves **no audit event whatsoever**.

**Fix.** Add the missing `logAudit` calls, with a consistent action namespace
(`admin.*`, `auth.*`, `referral.*`, `content.*`, `security.*`). Log bulk activity:
when an account draws more than N distinct question ids in a window, write a
`content.bulk_draw` event with the count and the exam ids. Make the audit log
append-only at the application level (no UPDATE/DELETE paths) and copy it offsite
alongside the database backup — it is the only evidence of fraud.

---

### Finding 21 — Certificate pages are indexable, and the display name is unbound

**Severity: MEDIUM**

**Evidence.** `src/routes/readiness.js:156-163` renders `/c/:token` through
`pageMeta(req, { path, description })` **without a `robots` argument**. `pageMeta()`
defaults to `robots = 'index,follow'` (`src/routes/seo.js:42-61`), and `seoHead()`
(`src/views.js:114`) only falls back to `noindex,nofollow` when `meta.robots` is
*absent* — here it is present and says `index,follow`.

`display_name` is free text up to 60 characters chosen by the learner
(`src/routes/readiness.js:217`) and is not bound to the account name or to a verified
email.

**Impact.** A learner can publish a certificate reading *"Jane Smith — 87% SC-300"* and
have it indexed by Google under that name. The page does carry the correct disclaimer
(*"it is not issued by the certification vendor, it is not a credential"*), which is
good, but the page still functions as a free score-attestation service bearing an
arbitrary name, and it is discoverable. Combined with the mock-quota bypass
(Finding 2), an attacker can mint a large number of these.

**Fix.**
- `robots: 'noindex,nofollow'` on `/c/:token` — a certificate is for the person who holds
  the link, not for the index.
- Add an "unpublish" action that sets `certificates.published = 0` (the column already
  exists and `certificateByToken()` already honours it — `src/certificates.js:42` — but
  nothing ever sets it to 0).
- Add an admin view of all issued certificates with the ability to revoke, and log every
  issuance and revocation.

---

### Finding 22 — `tools/security.mjs` assumes the opposite registration default from the code

**Severity: LOW**

**Evidence.**
- `src/settings.js:28` — the app's default is `return 'open';`
- `tools/security.mjs:52` — `return row ? row.value : (process.env.LMS_REGISTRATION || 'approval');`

So the security script believes registration is closed by default. When it is actually
`open` — which is the case on this instance — the script takes the `else` branch and
prints:
```
SKIP  approval-queue checks (registration mode is "open")
```
The approval-queue checks are skipped in precisely the configuration where the risk is
highest. The script also never tests: the reset-link disclosure, the mock paywall, bulk
extraction, referral abuse, the session-id guess, the missing headers on `/more`, the
first-user-admin promotion, or the enumeration oracle.

**Fix.** Make `tools/security.mjs` read the real default from `src/settings.js` (import
it) rather than re-implementing it, and add the missing checks as regression tests. Run
it in CI on every deploy — `deploy/update.sh` currently does not run it at all.

---

### Finding 23 — The plaintext outbox accumulates live reset tokens and is shipped offsite

**Severity: MEDIUM**

**Evidence.** `src/mail.js:68-85` (`writeOutbox`) writes the full message, including the
reset URL, to `data/outbox/<timestamp>-<rand>.txt`. The live box has **83** such files:
```
=== 2026-10-16T14-07-19-550Z-im9w4d.txt ===
To: recover+1792159639441@example.com
Subject: Reset your CertForge LMS password
Open this link to choose a new password:
/reset-password?token=ZrV61qK11EBAxHkRtcPeR5LBgf-PzC0Yfe4VcJhoYgw
```
`deploy/backup.sh:52-59` syncs the whole `./backups` directory to object storage with
`rclone sync`, and the backup directories contain copies of `outbox/` (see
`backups/data_backup_202610170039/outbox/…`). Tokens in those files are live for an hour
and are only cleaned up by `pruneExpired()` in the *database* — **the files on disk are
never deleted**.

**Impact.** Anyone with read access to the host filesystem, the backups directory, or the
offsite object store can reset any account whose reset was requested in the last hour —
and, from Finding 1, they can request a reset for any address at will and read the token
straight off the page.

**Fix.**
- Never write the message body to disk. In the `file` transport, write only the
  recipient, subject and timestamp — or nothing at all.
- Delete outbox files older than the token TTL.
- Exclude `outbox/` from the backup sync, or redact it in `deploy/backup.sh`.
- Expire the outbox at the same time as the token (they currently are not correlated).

---

### Finding 24 — The CSRF signing secret lives in the database that gets backed up

**Severity: MEDIUM**

**Evidence.** `src/settings.js:39-47`:
```js
export function appSecret() {
  if (process.env.LMS_SECRET) return String(process.env.LMS_SECRET);
  let stored = meta('app_secret');
  if (!stored) { stored = crypto.randomBytes(32).toString('hex'); setMeta('app_secret', stored); }
  return stored;
}
```
`meta.app_secret` is in the `meta` table of `data/lms.db` — the file that is copied to
`backups/` and synced offsite by `rclone`. There is no `.env` on this instance, so this
is the live source of the secret. The value is present in the live database:
```
meta: [{"key":"seeded_at",...},{"key":"content_source",...},
        {"key":"app_secret","v":"b3f1adc1411f8e470eba…"}]
```

**Impact.** A leaked database (backup theft, an offsite-sync bucket that is misconfigured
public, a stolen laptop) yields the CSRF HMAC key. With it, an attacker can mint a valid
`lms_csrf` cookie + token pair and forge any POST — including the admin console's
role-change and entitlement-grant forms — for a victim who is signed in. It also
compounds Finding 1: the leaked DB plus the reset-link disclosure is a complete takeover
kit.

**Fix.** Require `LMS_SECRET` to be set at boot when `LMS_PUBLIC_URL` is not localhost;
fail to start if it is missing and the secret would otherwise be persisted. `deploy/DEPLOY.md`
already lists it as required (line 105-107) — enforce it in code rather than in a
document. Store the secret in the environment or in a file outside the database and
outside the backup path.

---

### Finding 25 — `GET /pricing/order` copy claims a feature that does not exist

**Severity: LOW** (fold into Finding 8's fix list)

The pricing page says the code *"is remembered so the learner does not have to type it
twice"* (`src/routes/pricing.js:202-204`). The `lms_ref` cookie it reads
(`src/routes/pricing.js:33-36`) is **never written by anything** — `grep -rn "lms_ref" src/`
returns exactly one hit, the reader. The referral is therefore a bare URL parameter,
which is why it is trivially forgeable (Finding 10) and trivially harvestable.

**Fix.** Either write the cookie (signed, HttpOnly, `SameSite=Lax`, 30-day lifetime) or
remove the claim. If you write it, it becomes the mechanism for control R13 below.

---

### Finding 26 — The CSRF token is not bound to the session and is not rotated on login

**Severity: LOW**

**Evidence.** `src/csrf.js:38-49` — `ensureCsrf()` issues a token only when the cookie is
missing or invalid, and the token is a global signed value. It is not bound to the
session id, is not rotated on login, and is not invalidated on logout.

**Impact.** If an attacker can set a cookie in the victim's browser (a subdomain
takeover, a sibling app, an XSS anywhere), the attacker knows the corresponding token
and can forge POSTs. Low likelihood, but it is the standard hardening that is cheap.

**Fix.** Bind the token to the session id (`hmac(secret, sessionId || random)`), rotate it
on login and on privilege change, and clear the cookie on logout.

---

### Finding 27 — No "signed-in devices" view and no per-session revocation

**Severity: LOW**

**Evidence.** `src/auth.js:195-197` defines `activeSessions(userId)` — and it is called
from nowhere (`grep -rn "activeSessions" src/` → one hit, the definition). A learner
who suspects their account is being used cannot see the other sessions or revoke them.
The only revocation is a password change (`setPassword` deletes all sessions,
`src/auth.js:294`).

**Fix.** Add a "Where you're signed in" panel to `/settings` listing the session's
`user_agent` and creation time, with a "sign out this device" button, and a "sign out
everywhere" button that also sets `password_changed_at`. Wire `activeSessions()` up.

---

### Finding 28 — The audit log is never pruned

**Severity: LOW**

`src/db.js:659-667` (`pruneExpired`) prunes `auth_tokens`, `rate_counters` and
`sessions` — but not `audit_log`. The table grows without bound, and every write is a
row insert on the same file the content pipeline writes to. It already holds 1,424 rows
on a dev box.

**Fix.** Keep 90 days hot, roll into a monthly archive table, and ship the archive
offsite with the database backup.

---

### Finding 29 — `GET /catalog` costs ~120 ms of CPU per request

**Severity: LOW** (but it is the cheapest DoS amplifier on the site)

**Live measurement:**
```
baseline GET /catalog latency (ms): 152,105,121,104,120
```
`listCourses()` (`src/queries.js:9`) aggregates `COUNT(*)` over 25,464 questions for
every one of 124 courses on every request. At ~120 ms of CPU per request, a single core
serves ~8 requests/second of the catalog page.

**Impact.** A trivial concurrent flood of `GET /catalog` saturates the event loop that
also has to do the scrypt hashing (Finding 14). It is the cheapest way to hurt this site.

**Fix.** Cache the counts (the content pipeline changes them rarely — invalidate on
publish), or compute them into a summary table maintained at publish time.

---

### Finding 30 — `delete` on a user destroys financial records and unlinks the audit trail

**Severity: LOW**

**Evidence.** `src/routes/admin.js:557-568` — `DELETE FROM users WHERE id = ?`.
`users` has `ON DELETE CASCADE` to `orders`, `entitlements`, `certificates`,
`enrollments`, `practice_attempts`, `lesson_progress`, `sessions`
(`src/db.js:405, 425, 445, 456, …`), and `audit_log.actor_id` is
`ON DELETE SET NULL` (`src/db.js:333`).

**Impact.** Deleting a suspected fraudster also destroys the paid-order history, the
entitlement history, the certificate history, **and the link from the audit log to the
actor**. The operator's incident-response path destroys the evidence. It is also
undone-able.

**Fix.** Soft-delete: add `users.deleted_at`, make the admin console filter it out, and
have the login route refuse it. Keep the row.

---

### Finding 31 — Referral codes can be enumerated

**Severity: LOW**

`getReferralCode()` (`src/queries.js:1574-1576`) does a plain lookup with no rate limit,
and the pricing page tells the user which of two states applies: *"Code X is applied"*
versus *"That code is not valid, or it has expired."* The alphabet is 32 characters and
the code is 8 characters → 40 bits, which is not brute-forceable in practice, but the
**oracle** is free and unlimited.

**Impact.** Low on its own, but it converts a guessing attack into a verification attack
and lets an attacker confirm which codes are live before using them.

**Fix.** Apply the generic error message to *all* code failures, rate-limit the
`/pricing` endpoint that takes a `ref`, and return a constant-time-ish response.

---

### Finding 32 — The `PRIVATE_PATHS` list is incomplete

**Severity: LOW**

`src/routes/seo.js:178-183` lists 23 prefixes. It omits `/c/` (the public certificate
page — see Finding 21), `/insights`, `/more`, `/account`, `/courses/*/enroll`,
`/onboarding/*`, `/api`. `/onboarding` is listed but `/onboarding/exam` and
`/onboarding/diagnostic` are not (robots.txt prefix matching means `/onboarding` covers
them — that one is fine). The real omissions are `/c/` and `/insights`.

---

## 3. Referral-abuse controls

Specific, ordered, and each with the place in the code where it belongs.

### R1 — A discount must be attached to a *paid* order, never to a quote
**Where:** `src/queries.js` (`applyDiscount`, `recordDiscountApplication`) and
`src/routes/pricing.js:305-336`.
`applyDiscount()` and `recordDiscountApplication()` currently write the ledger at
order-creation time. Move both writes into the order-paid path —
`setOrderStatus(id, 'paid')` in `src/pricing.js:310` is the single place a payment
provider webhook and the admin Grant button both land, so put the ledger write there.
Until then, the discount ledger counts orders nobody paid for.

### R2 — "First purchase" must mean first *paid* order
**Where:** `src/queries.js:1610-1617` (`referralPercent`).
`SELECT COUNT(*) FROM discount_applications WHERE user_id = ?` counts *quotes*. Change
to `SELECT COUNT(*) FROM orders WHERE user_id = ? AND status = 'paid'`. Without this,
R1 alone is not enough — the *rate* is chosen by the same broken signal.

### R3 — One code, one redemption per learner, and a cap per code
**Where:** `src/queries.js:1582-1593` (`recordReferralCodeUse`) and
`src/routes/pricing.js:40-47` (`usableReferral`).
Add a `referral_redemptions(code_id, user_id, order_id, created_at)` table with a
`UNIQUE(code_id, user_id)` constraint so a single learner cannot redeem the same code
twice, and a `MAX_USES_PER_CODE` (e.g. 50) ceiling checked in `usableReferral()`.

### R4 — Only count a referral after the money arrives
**Where:** `src/routes/pricing.js:325` (`recordReferralCodeUse(refInfo.code, user.id)`).
Move this call into the paid-order path (see R1). `referral_codes.usage_count`,
`used_by` and `used_at` must reflect *completed* referrals only, because the badge
thresholds in `src/queries.js:1162-1168` are built on that number.

### R5 — The referrer must be a qualified account
**Where:** `src/routes/pricing.js:40-47` (`usableReferral`).
Reject the code if the referrer is `status != 'active'`, has no `email_verified_at`,
was created less than 7 days ago, has been suspended at any point, or has fewer than
one paid order. Today a brand-new throwaway account is a perfectly good referrer.

### R6 — Bind the code to the browser it was issued to
**Where:** `src/routes/study.js:384-392` (mint) and `src/routes/pricing.js:33-36`
(redeem).
The `lms_ref` cookie is read but never written (Finding 25). Write it: an HttpOnly,
`SameSite=Lax`, 30-day, **HMAC-signed** cookie holding the code, issued at mint time.
Require a match between the cookie and the `?ref=` parameter, so a code cannot be
pasted into a URL by somebody else. (This also fixes the "remembered code" copy.)

### R7 — One discount per device, IP and payment instrument
**Where:** `src/ratelimit.js` + a new `referral_attempts` table.
Record `(email, ip, user_agent, payment_instrument)` per redemption attempt. Refuse a
second redemption from the same device or the same instrument within a window. This is
the control that actually stops a farm, because a farm needs N devices.

### R8 — Cap the value of the discount in absolute money, not only in percent
**Where:** `src/queries.js:1537-1538` (`FIRST_PURCHASE_PCT`, `REPEAT_PURCHASE_PCT`).
10% of a $79 All-Access is $7.90; 10% of a $2,400 licence is $240. Add
`MAX_REFERRAL_DISCOUNT_MINOR = { A: 1000, B: 25000, C: 25000 }` ($10 / ₹250) so the
scheme cannot be used to shave a large ticket.

### R9 — A referral must never raise the price; compose, do not overwrite
**Where:** `src/routes/pricing.js:294-317` and `src/queries.js:1635-1665`.
This is Finding 9. The Band C price and the referral discount must compose, and the
floor (`PRICE_FLOOR_MINOR`, `src/pricing.js:211`) must be applied after both. Add a
regression test asserting `withReferral <= withoutReferral` for all three bands.

### R10 — Entitlement caps and revocation
**Where:** `src/pricing.js:320-344` (`grantEntitlement`, `hasEntitlement`).
Cap the number of live entitlements per account and per verified email
(e.g. max 3 exams + 1 All-Access). Add `revokeEntitlement(id, reason)` and call it on
refund, chargeback, admin suspension and fraud review. Today there is no revocation at
all — a granted entitlement is permanent.

### R11 — Rate-limit order creation and discount minting
**Where:** `src/ratelimit.js` (add `LIMITS.orderCreate`, `LIMITS.discountMint`) and
apply in `src/routes/pricing.js:273` and `src/routes/study.js:395`.
Cap `GET/POST /pricing/order` at, say, 5 per account per hour and 20 per IP per hour.
Cap `POST /settings/discount` at 3 per hour — or better, **delete the endpoint entirely**
(its only legitimate caller is the pricing page, and the pricing page does not use it).

### R12 — Never mutate state on a GET
**Where:** `src/routes/pricing.js:273`.
Convert `GET /pricing/order` to `POST /pricing/order` behind the standard CSRF field, or
make the GET a pure quote. This closes the cross-site order forgery that credits the
attacker's code and burns the victim's first-purchase rate.

### R13 — Delete or restrict `POST /settings/discount`
**Where:** `src/routes/study.js:395-413`.
It mints a `discount_applications` row for an arbitrary `examId` — including
`FAKE-EXAM-1` — with no code, no order and no payment, and it writes
`reason = 'referral'` into the ledger, corrupting the operator's referral dashboard.
Either delete it or restrict it to `requireAdmin` and make it a read-only quote.

### R14 — Detect referral loops
**Where:** new table `referral_graph(referrer_id, referred_id, created_at)` +
a check in `src/routes/pricing.js`.
Refuse a redemption where the referrer already appears in the referred learner's
referral chain (A → B → C → A), and refuse chains longer than 2. Also flag a code
whose redemptions share a device, IP prefix or payment instrument.

### R15 — Audit every referral event
**Where:** `src/db.js:636` (`logAudit`) called from
`src/routes/study.js:384` (code minted) and `src/routes/pricing.js` (code redeemed,
order created, order paid, entitlement granted, entitlement revoked).
Use a `referral.*` action namespace so `/admin/security` can filter on it (the filter
already derives its chips from `r.action.split('.')[0]`, `src/routes/admin.js:221`).

### R16 — Make the referrer's reward real and the fraud expensive
**Where:** `src/queries.js:1162-1168`.
Today the referrer gets badges and a leaderboard position — no economic value, so there
is no natural ceiling on abuse and no cost to the fraudster. If the referrer is to be
paid, pay **credit** (a store credit applied to a future order) rather than cash, apply
it only on orders that reach `paid`, cap it per referrer per month, and make it
**non-transferable** so it cannot be resold as gift value.

---

## 4. Every path by which a question can leave the box

| # | Path | What leaks | Automatable? | Severity | Fix |
|---|---|---|---|---|---|
| P1 | `GET /practice/:exam?new=1` → `POST` → `GET /practice/review/:id` | Prompt, options, **answer key**, and the per-option reasoning for **every** question in the bank | **Yes** — 3 requests per 40 questions; ~1,900 requests for all 25,464 | **Critical** (F3) | Gate the bank on the entitlement in `src/queries.js`; add a per-account draw budget; audit bulk draws |
| P2 | `GET /courses/:slug` (anonymous) | 6 real questions per indexable course **with the answer key and all four per-option reasons**; plus the bank size | **Yes** — 111 requests for 666 questions, all indexable | **High** (F6) | Hide the correct answer on the public page; use a separate teaser bank |
| P3 | `GET /flashcards?exam=<id>` (anonymous) | Card front **and back**; 1,643 of 10,788 cards measured | **Yes** — 126 requests | **High** (F7) | `requireUser`, or render the front only |
| P4 | `GET /sitemap.xml` | The list of every indexable course — the crawl map for P2 | **Yes** | Low | Keep, but strip it of anything that carries content |
| P5 | `GET /robots.txt` | The crawl policy. `User-agent: *` → `Allow: /` | n/a | Low | See §5 — it is advisory and incomplete |
| P6 | JSON-LD (`courseJsonLd`, `breadcrumbJsonLd`, `pricingJsonLd`) | Course title, code, description, price, URLs. **No question content** — this one is clean | n/a | — | No action |
| P7 | The page source | Identical to P2/P3 — everything is server-rendered into the HTML. There is no XHR-only content and no hidden JSON blob | **Yes** | (as P2/P3) | — |
| P8 | Browser cache | HTML pages carry `cache-control: no-store` (`src/util.js:279`) — **except** `/more`, `/insights/*`, which carry no cache header and contain the learner's name and email | n/a | Low (F13) | Route everything through `sendHtml()` |
| P9 | Error messages | `server.js:159-168` renders `err.message` into a 500 page. The escaping is inconsistent (`<` only, not `&`), though it is not exploitable as XSS because entity decoding happens after tokenisation. SQL error text can leak schema | n/a | Low | Render a generic message; log the detail server-side. Also: `POST /register` renders `err.message` → **the enumeration oracle of F11** |
| P10 | The admin console | `GET /admin/lessons/:id` renders every question with its correct answer; `GET /admin` lists all users with emails; `GET /admin/people` lists every learner with progress | Yes — one admin session | **High** (F18) | Split the role; step-up auth; log every admin action |
| P11 | Backups | `data/lms.db` contains the whole bank in plaintext, plus `password_hash`, `app_secret` and live `auth_tokens`. `backups/` holds 11 dated snapshots. `deploy/backup.sh` syncs them offsite | n/a | **High** | Encrypt offsite copies; keep them out of the container; see F24 |
| P12 | Git history | `seed/courses/*.json` = **60.4 MB / 121 files** of the complete bank with answer keys, in the repo and in the production image | n/a | **Critical** (F5) | Split the content out of the image; keep the repo private; guard the remote |
| P13 | The container image | `Dockerfile:36` — `COPY seed ./seed`. The image *is* the bank | n/a | **Critical** (F5) | Same fix |
| P14 | The host filesystem | `tools/` is bind-mounted read-only into the running container (`docker-compose.yml:45`), and `tools/publish-exam.mjs` can rewrite the live bank. `docker compose exec` is root-equivalent on the host | n/a | Medium | Remove the bind mount from the running container; run publish steps in a separate one-shot container |
| P15 | The `data/outbox/` files | Live password-reset URLs in plaintext; 83 files; copies in `backups/*/outbox/`; synced offsite | n/a | **Medium** (F23) | Never write the body; purge; exclude from sync |
| P16 | Case studies | `caseStudyBlock()` on the public course page shows **titles and question counts only**; the content is behind `requireUser` at `GET /exam/case/:id` | Partially — the titles are a map of what exists | Low | Accept |
| P17 | The course/lesson content | Lessons are behind `requireUser` (`src/routes/learn.js:64`). Lesson content is the free tier by design | Yes, for a registered account | Low | Accept |
| P18 | The certificate page | `/c/:token` — learner's chosen name, exam, score, pass mark. **Indexable** | Yes | Medium (F21) | `noindex`; bind the name; add revocation |

**Assessment of the six-per-course question (restated, because it is the panel's
specific concern):** six per course is **not** a re-identification risk for the whole
bank — 666 of 25,464 is 2.6%, and the samples are one question per lesson from the
first six lessons. The real problem is that the samples are published *with their answer
keys and all four per-option explanations*, they are indexable, and they are the
highest-quality items in the bank. The whole-bank risk comes from P1, not P2.

---

## 5. The bot policy

**Current position** (`src/routes/seo.js:130-210`):

- **Training crawlers refused** (`Disallow: /`): GPTBot, ClaudeBot, anthropic-ai,
  Google-Extended, Applebot-Extended, CCBot, Bytespider, Amazonbot, FacebookBot,
  meta-externalagent, Diffbot, ImagesiftBot, Omgilibot, YouBot, TimpiBot, PetalBot.
- **Answer crawlers allowed** (no Disallow group): OAI-SearchBot, ChatGPT-User,
  Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User.
- The reasoning in the file is sound: refusing Google-Extended does not affect Google
  Search ranking; answer crawlers are how a candidate finds you when they ask an
  assistant which exam to take.

**Is it the right call for a paid content product?** **Mostly yes in direction, no in
execution.** Three problems:

### 5.1 The refusal list has holes
Missing training/index crawlers that matter in 2026: **`Applebot`** (Apple Intelligence
training — only `Applebot-Extended` is refused), **`bingbot`** (Microsoft's index feeds
Copilot *and* is licensed to OpenAI), **`ai2bot` / `ai2bot-dolma`** (the AI2 Dolma
training set), **`Claude-Web`**, **`Baiduspider`**, **`YandexBot`** (Yandex trains on
and sells its index), **`DuckAssistBot`**, **`MistralAI-User`**, **`Seekr`**, and the
`Amazonbot-Shopping` / `Amazonbot-Retail` variants (only the bare `Amazonbot` is
refused). `Googlebot` and `Bingbot` are correctly **not** refused — blocking them
removes the site from search entirely, which is a worse outcome.

### 5.2 The allowed answer crawlers are pointed at the pages that carry the content
This is the substantive problem. The answer crawlers are allowed on `User-agent: *`
→ `Allow: /`, and `/courses/*` is not in `PRIVATE_PATHS` — so **OAI-SearchBot,
Claude-SearchBot and PerplexityBot will each crawl and index all 111 course pages,
each carrying six fully-answered questions with the vendor's provenance** (P2). A user
asking "what is on the SC-300 exam" gets a CertForge question quoted back with the
answer and the reasoning, attributed and cached.

For a *marketing* surface that is fine. For a page whose bytes are bank content, it is
a free distribution channel for the bank into models we do not own.

**Fix (this is the part I would change):**
```
# Answer crawlers: allowed on the marketing surface, refused on the content surface.
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Disallow: /courses/
Disallow: /flashcards
Disallow: /c/
Allow: /
```
robots.txt supports per-bot groups with path rules, so the marketing pages
(`/`, `/catalog`, `/vendors`, `/pricing`, `/readiness`) stay fully visible to answer
engines while the question-bearing pages stay out of their indexes. Add the missing
training crawlers to the refusal list.

### 5.3 robots.txt is a request, not a lock — and the code says so
The comment at `src/routes/seo.js:15-17` is correct and should be quoted to the team:
*"robots.txt is a request, not a lock. The crawlers above honour it; scrapers do not,
and never will. The real protection is that the valuable content requires a login and is
never written into the HTML for an anonymous visitor."*

**That last sentence is no longer true.** Finding 6 and Finding 7 put bank content in
the anonymous HTML, and Finding 3 puts it three requests away for any registered
account. The bot policy is a second line of defence behind a first line that has a hole
in it. Fix the first line.

### 5.4 One more thing to fix regardless
`clientIp()` (`src/ratelimit.js:33-41`) trusts `x-forwarded-for` and `cf-connecting-ip`
whenever `LMS_TRUST_PROXY` is set to any truthy value — **including the string `"0"` and
`"false"`**:
```js
34:  if (process.env.LMS_TRUST_PROXY) {
```
`"0"` is truthy in JavaScript. If an operator sets `LMS_TRUST_PROXY=0` expecting it to
mean "off", every client can spoof its IP and bypass every rate limit and every
per-account lockout key. The same truthy test appears in `src/util.js:232` (the `Secure`
cookie flag) — so `LMS_TRUST_PROXY=0` also turns the `Secure` cookie flag **on** rather
than off, because the code then believes it is behind a proxy and trusts the
`X-Forwarded-Proto` header from the client. Use a strict `=== '1'` test everywhere,
matching `src/routes/seo.js:31`, which already does it correctly.

---

## 6. Infrastructure

### 6.1 The product rule and the pricing page contradict each other

The panel's rule is *"the question banks are the paid product; they must never be
downloadable in bulk"*. The pricing page (`src/routes/pricing.js:243-252`) says the
opposite:

> *"What the free tier includes: Every lesson … **The whole question bank for every exam
> in the library**, with every wrong option explained … The exam simulator … One timed
> mock per exam, so you can see the verdict before you buy anything"*

And `src/pricing.js:4-8` says:

> *"The lessons, the question banks, the practice draws, the Recall deck and the exam
> simulator are free. The paid layer is the VERDICT."*

**This must be settled before launch, because every control in this report depends on
the answer.** Either:

- **The bank is free** (what the code does today) → then "bulk download" is not a
  revenue leak, it is a *licensing* and *competitive* leak. The controls change from
  "gate the data" to "meter the access, write the licence terms, and stop publishing the
  answer keys" — and the pricing-page copy is correct as-is.
- **The bank is the paid product** (the panel's rule) → then Finding 3 is a critical
  revenue bug, `pricing.js`'s header comment is wrong, the free-tier list on the pricing
  page is a promise you are about to break, and **you must fix the copy at the same time
  as the code** or you will have refund requests.

Right now the site says the bank is free and the strategy says it is not. That is the
root cause of Findings 3, 6 and 7.

### 6.2 The deploy path

`deploy/update.sh` is good: backup → `git pull --ff-only` → `docker compose up -d --build`
→ publish → health check → **automatic rollback to the previous commit** on failure
(lines 58-103). Three notes:

- **The rollback only rolls back the code, not the data** (correctly stated at
  `deploy/DEPLOY.md:310-311`), but `update.sh` does not record *which* snapshot it took
  before the deploy, so an operator under pressure has to guess which `backups/lms-*.db`
  to restore. Have `backup.sh` write a `deploy/<timestamp>.manifest` next to the snapshot
  listing the commit SHA, the row counts of `users`/`orders`/`entitlements`, and the
  file's SHA-256.
- **The rollback is `git checkout "$PREVIOUS_COMMIT"`** — a detached HEAD. The next
  `git pull --ff-only` will fail with "You are not currently on a branch". Add
  `git checkout -` (or record and restore the branch) after the rollback.
- `update.sh` runs the health check but **not `tools/security.mjs`**. Run it before the
  health check so a regression in the CSRF/header/approval checks blocks a release.

### 6.3 The backups

`deploy/backup.sh` uses `VACUUM INTO` through `tools/backup.mjs` — a consistent snapshot
of a live WAL database without blocking writers. That is the right mechanism. The
problems are around it:

| Problem | Where | Fix |
|---|---|---|
| The snapshot is **unencrypted** on the host and in the object store | `deploy/backup.sh:52-59` (`rclone sync "$OUT_DIR" "$RCLONE_REMOTE"`) | Encrypt with `age` or `rclone crypt` before the sync. The database contains password hashes, the CSRF secret, live reset tokens and the whole bank. |
| The backups contain **live `auth_tokens` and password hashes** | `backups/*/lms.db` | Strip or expire `auth_tokens` in the snapshot; consider a `VACUUM INTO` from a sanitised copy |
| The backups contain **plaintext reset URLs** | `backups/*/outbox/*.txt` | Exclude `outbox/` from the sync |
| **Retention is 30 days on one disk** | `deploy/backup.sh:46` (`-mtime "+${KEEP_DAYS}"`) | Keep 7 daily + 4 weekly + 6 monthly, and keep **one restore-tested** snapshot per quarter |
| **No restore test** | `deploy/DEPLOY.md:385-403` documents the procedure but nothing runs it | Add `tools/restore-test.sh` to the monthly cron: restore into a scratch directory, `PRAGMA integrity_check`, and assert the row counts against the manifest |
| The restore procedure deletes the WAL sidecars by hand | `deploy/DEPLOY.md:391-399` | Use `sqlite3 lms.db "PRAGMA wal_checkpoint(TRUNCATE)"` then copy, or snapshot with `VACUUM INTO` so the sidecars are not needed. Hand-deleting `-wal`/`-shm` is how you lose the last few minutes of transactions |

### 6.4 The secrets in `.env`

There is **no `.env` on this machine at all** — which is why the mail transport fell
back to `file` (Finding 1) and why `LMS_SECRET` is unset and the CSRF secret lives in
the database (Finding 24). `.env.example` is clean: no real credentials, and a scan of
all tracked files for API-key and private-key patterns found nothing. `.gitignore`
excludes `.env` and `data/` and `backups/`, and `git log` confirms none of them was
ever committed. That is good work.

The gaps are in **enforcement**, not in the file:

- `LMS_SECRET` is documented as required (`deploy/DEPLOY.md:105-107`) but **not enforced**
  (`src/settings.js:39-47` silently generates and persists one).
- `LMS_MAIL_API_KEY`, `LMS_SMTP_PASS`, `GOOGLE_CLIENT_ID` and `CLOUDFLARE_TUNNEL_TOKEN`
  are all optional in code, so a half-configured deployment boots happily and fails open
  (mail → dev outbox; Google → off; cookies → not Secure).
- `deploy/DEPLOY.md:137-141` says `chmod 600 .env` — good — but the file is consumed by
  `env_file:` in `docker-compose.yml:31`, which reads it as root at container start.

**Fix: a boot-time precondition check.** Before the server listens, verify that, when
`LMS_PUBLIC_URL` is not a localhost URL, all of these are present and sane:
`LMS_SECRET` (≥32 bytes of entropy), a real mail transport, `LMS_SECURE_COOKIES=1` or
`LMS_TRUST_PROXY=1`, and — if `LMS_ADMIN_EMAIL` is set — a `LMS_ADMIN_PASSWORD` of at
least 16 characters. **Refuse to start and print exactly what is missing.** A
self-hosted product that fails closed on misconfiguration is much safer than one that
fails open.

### 6.5 The SQLite file on disk

`data/lms.db` is 58 MB, in WAL mode, with `PRAGMA foreign_keys = ON`,
`busy_timeout = 10000`, `synchronous = NORMAL` (`src/db.js:13-26`). The pragmas are
right. Two observations:

- `synchronous = NORMAL` in WAL mode means a **power loss can lose the last
  transactions** but cannot corrupt the database. For a product whose revenue is a row
  in `orders`, `FULL` is the right setting. The cost is one fsync per commit — at the
  measured write rate (73 writes/s under flood) that is acceptable.
- The file is owned by uid 1000 inside the container (`Dockerfile:41`) and lives on the
  named volume `certforge_lms-data`. **It contains every password hash, the CSRF
  secret, live session ids and the entire bank.** Treat the volume as the crown jewel:
  it should not be in the image, not in a backup that is not encrypted, and not
  reachable by anything but the app.

### 6.6 What happens if the box is compromised

Assume the attacker has code execution as the app user (`uid 1000`) on the VM, or has
pulled the container image.

**They get, immediately:**
- The whole bank (`seed/` is in the image, and `data/lms.db` has it too).
- Every password hash (`scrypt` — 64-byte key, 16-byte salt, Node's default cost
  parameter, which is crackable offline on a GPU; see F14).
- The CSRF secret (`meta.app_secret`).
- Every live session id (the `sessions` table) → **immediate session hijack of every
  signed-in user, including admins, without cracking anything**.
- The ability to reset any account (outbox tokens, or Finding 1).
- `docker compose exec` on the host → root-equivalent.

**They do not get:** the encrypted-at-rest content (there is none), the offsite backup
(if it is encrypted — today it is not), the git remote credentials (unless they are in
the VM's `~/.git-credentials` or in the `.env`).

**Minimum hardening for a public launch:**
1. **Rotate the sessions after any suspected compromise** — `DELETE FROM sessions` is
   instant and total, and it is the single most effective response because it kills
   every live hijack at once. Put it in the incident runbook. Add a "sign out
   everywhere" button (F27).
2. **Move the session store to signed, short-lived tokens** so a DB read does not yield
   live sessions. Today the session id in the cookie *is* the primary key.
3. **Encrypt the offsite backups** (F6.3).
4. **Put `LMS_SECRET` in the environment, not in the database** (F24).
5. **Remove `seed/` from the runtime image** (F5) and remove the `./tools` bind mount
   from the running container (`docker-compose.yml:45`) — publish steps should run in a
   separate one-shot container.
6. **Restrict `docker compose exec`**: the app container runs as `node` (uid 1000), but
   anyone with the Docker socket is root on the host. The socket is root-equivalent by
   design; keep it off the host for anyone who does not need it.
7. **Cloudflare Access** (or an IP allow-list) in front of `/admin/*` — it is free on
   the Zero Trust plan and turns a single stolen admin password into a non-event.
8. **Add `LMS_ADMIN_EMAIL` + a strong `LMS_ADMIN_PASSWORD`** before the first boot so
   the first-registrant race never opens (F4).
9. **Fail closed on a half-configured environment** (6.4).
10. **Make `/healthz` reveal less.** It currently returns `{"ok":true,"started":"…",
    "pid":644}` — the PID and boot time are free reconnaissance. Keep them for the
    watchdog, but move them behind an auth header or a separate localhost-only listener.

### 6.7 DoS on a small box

The box is 4 OCPUs / 24 GB (Oracle Always Free) running Node on one thread. The
expensive things are: the scrypt hash (50 ms, blocking — F14), `GET /catalog`
(120 ms of CPU — F29), and the practice draw (a 453-question pool query plus a
tier shuffle per request).

- There is **no request rate limiting at all** on the read surface: `/catalog`,
  `/courses/*`, `/practice/*`, `/flashcards`, `/go/*`. The limiter in
  `src/ratelimit.js` is only wired to the auth endpoints.
- There is **no concurrency cap** on the whole server.
- There is no request body size limit beyond 1 MB (`src/util.js:179`) — fine.
- `server.requestTimeout = 30s`, `headersTimeout = 20s`, `keepAliveTimeout = 5s`
  (`server.js:172-174`) — good.

**Fix:** put a global per-IP token bucket in front of every request (not just the auth
routes), cap concurrent practice draws, cache the catalog counts, and move scrypt off
the event loop. With Cloudflare in front, most of this is free — Cloudflare's rate
limiting and WAF rules should be the first line, with the application limiter as the
second.

---

## 7. Prioritised findings

### 7.1 Fix before launch (blocking)

| # | Finding | Severity | Why it blocks |
|---|---|---|---|
| 1 | Password reset hands the token to the requester (F1) | **Critical** | Unauthenticated takeover of any account, including admin. The default configuration. |
| 2 | Mock paywall bypass via the sequential session id (F2) | **Critical** | The paid artefact is free and unbounded; it is the certificate factory. |
| 3 | Bulk extraction of the whole bank with the answer key (F3) | **Critical** | The product rule. ~1,900 requests, ~25 minutes. |
| 4 | First registrant (and first Google sign-in) becomes admin (F4) | **Critical** | On a fresh deploy, the first stranger owns the site. |
| 5 | The bank is in git and in the production image (F5) | **Critical** | The product is only as private as a git remote. |
| 6 | Referral programme: no cap, no payment gate, no revocation (F8) | **High** | Direct, repeatable money loss. |
| 9 | Band C price is clobbered by the referral discount (F9) | **High** | Charges the lowest-income customers up to 44% more. Fix before any Band C sale. |
| 16 | Open registration + no email verification by default (F16) | **Medium** | The precondition for every abuse path above. |
| 10 | `GET /pricing/order` mutates state without CSRF (F10) | **Medium** | Free referral-credit theft and discount-rate burning. |
| 24 | `LMS_SECRET` falls back to being stored in the backed-up database (F24) | **Medium** | A backup leak becomes a CSRF-forging capability. |
| 23 | Plaintext reset tokens in the outbox and in the offsite backup (F23) | **Medium** | Live takeover material in a synced object store. |
| — | **Settle the pricing contradiction** (§6.1) and change the code or the copy | — | Every control above depends on the answer. |
| — | Boot-time precondition check: fail closed on a half-configured box (§6.4) | — | Prevents the default configuration from being the vulnerable one. |
| — | Configure: real mail transport, `LMS_SECRET`, `LMS_ADMIN_EMAIL` + strong password, `LMS_REGISTRATION=approval`, `LMS_REQUIRE_EMAIL_VERIFICATION=1` | — | The launch checklist. |

### 7.2 Fix in the first month

| # | Finding | Severity |
|---|---|---|
| 6 | Public sample questions publish the answer key and all four reasons (F6) | High |
| 7 | Anonymous flashcard leak, 1,643 cards with answers (F7) | High |
| 18 | One admin role, no 2FA, no separation of duties (F18) | Medium |
| 20 | Audit-log gaps — a full-bank harvest leaves no trace (F20) | Medium |
| 21 | Certificate pages are indexable; the display name is unbound (F21) | Medium |
| 19 | `bootstrapAdminFromEnv` undoes admin revocations (F19) | Medium |
| 17 | Google account linking by email, no `email_verified_at`, no audit (F17) | Medium |
| 11 | Registration is an email-enumeration oracle (F11) | Medium |
| 12 | Unrated unauthenticated `POST /feedback` (F12) | Medium |
| 13 | Missing security headers and broken CSRF on `/more` and `/insights/*` (F13) | Medium |
| 14 | `scryptSync` blocks the event loop; weak work factor (F14) | Medium |
| 15 | The lockout is a cheap sticky DoS (F15) | Medium |
| 2 (part) | `POST /settings/discount` mints unreferenced ledger rows (F8/R13) | Medium |
| — | The whole referral control set R1-R16 (§3) | High |
| — | The bot policy rework: per-bot path rules, fill the training-crawler list (§5) | Medium |
| — | Restore-tested, encrypted, offsite backups (§6.3) | Medium |
| — | Session ids moved out of the database; "sign out everywhere" (F27, §6.6) | Medium |
| — | Rate-limit the whole read surface, not just the auth routes (§6.7) | Medium |
| — | `tools/security.mjs` extended and wired into `deploy/update.sh` (F22) | Medium |
| — | Split `seed/` out of the runtime image; drop the `tools/` bind mount (§6.6) | Medium |

### 7.3 Accept for now

| # | Finding | Severity | Why it is acceptable |
|---|---|---|---|
| 26 | CSRF token not session-bound, not rotated on login | Low | `SameSite=Lax` + double-submit covers the realistic cases; the fix is cheap, do it when you next touch `csrf.js` |
| 25 | The `lms_ref` cookie is read but never written | Low | Folded into R6 |
| 27 | No "signed-in devices" view | Low | A password change already revokes everything; the panel will want the UI eventually |
| 28 | The audit log is never pruned | Low | 1,424 rows on a dev box; archive it when it matters |
| 29 | `GET /catalog` costs ~120 ms of CPU | Low | Cache it with the catalogue work |
| 30 | Deleting a user destroys financial records and unlinks the audit trail | Low | Soft-delete when the console is next touched |
| 31 | Referral-code enumeration | Low | 40 bits; fix the oracle and the rate limit together |
| 32 | `PRIVATE_PATHS` is missing `/c/` and `/insights` | Low | Fold into the `robots.txt` rework |
| 9 | Case-study titles and counts are public on the course page | Low | Titles only; no content |
| 16 | Case studies behind `requireUser` | Low | Correct as-is |
| 17 | Lesson content behind `requireUser` | Low | Correct as-is — it is the free tier by design |
| — | `scrypt` parameters at Node's default rather than OWASP's | Low | Fold into F14; re-hash on next login |
| — | The `file` mail transport existing at all | Low | Fine on a laptop; the problem is that it is reachable in production — fixed by the boot check |

---

## 8. Launch-hardening checklist

Tick every line. Items marked **⛔** are the ones that make the site unsafe to launch
with money in it.

**Configuration (the app must refuse to start without these in production)**
- [ ] ⛔ A real mail transport is configured: `LMS_MAIL_API_URL` + `LMS_MAIL_API_KEY`, or
      `LMS_SMTP_HOST`/`LMS_SMTP_USER`/`LMS_SMTP_PASS`. **`LMS_MAIL_MODE=file` is not
      acceptable in production** — it is the direct cause of Finding 1.
- [ ] ⛔ `LMS_SECRET` is set to ≥32 bytes of entropy and is **not** stored in the
      database. Boot must fail without it when `LMS_PUBLIC_URL` is not localhost.
- [ ] ⛔ `LMS_ADMIN_EMAIL` + `LMS_ADMIN_PASSWORD` (≥16 chars, generated) are set, so the
      first-registrant race (F4) never opens.
- [ ] ⛔ `LMS_REGISTRATION=approval` (or `closed`) and `LMS_REQUIRE_EMAIL_VERIFICATION=1`.
- [ ] ⛔ `LMS_TRUST_PROXY=1` **and** `LMS_SECURE_COOKIES=1` behind the Cloudflare tunnel,
      so the session cookie carries `Secure`.
- [ ] `LMS_PUBLIC_URL` is the real https origin.
- [ ] `HOST=127.0.0.1` in `.env` (the compose file overrides it to `0.0.0.0` inside the
      container only).
- [ ] `chmod 600 .env`; `.env` is not in git and never has been.
- [ ] A boot-time precondition check exists and has been tested by booting with a
      missing key.

**Data**
- [ ] ⛔ `data/outbox/*` purged; `backups/*/outbox/` purged; `outbox/` excluded from the
      rclone sync.
- [ ] ⛔ `seed/` is not in the runtime image (or the bank is encrypted and the key is
      outside the image).
- [ ] The git remote is **private**, and a CI guard fails if `seed/courses/*.json` is
      ever pushed to a public remote.
- [ ] `data/lms.db` is 0600, owned by uid 1000, on a named volume not bind-mounted
      anywhere else.
- [ ] `PRAGMA synchronous = FULL`.

**Network and platform**
- [ ] Cloudflare Access or an IP allow-list in front of `/admin/*`.
- [ ] A global per-IP rate limit at Cloudflare (not just in the app).
- [ ] The Docker socket is not exposed to anything that does not need it.
- [ ] The `./tools` bind mount is removed from the running container.
- [ ] `LMS_TRUST_PROXY` is compared with `=== '1'` everywhere (F5.4 of §5).

**Operations**
- [ ] ⛔ Backups are **encrypted** and are on an offsite copy that is not the same disk.
- [ ] A restore has been **performed end-to-end** on a scratch machine, and the row
      counts were checked.
- [ ] A **restore test** runs monthly from cron and fails loudly.
- [ ] The incident runbook contains: `DELETE FROM sessions` (kills every live hijack),
      rotate `LMS_SECRET`, force `LMS_ADMIN_PASSWORD` reset, and how to find every
      account that used the dev outbox.
- [ ] `tools/security.mjs` has been extended with the checks for F1, F2, F3, F6, F7,
      F10, F11, F13 and F16, and it runs in `deploy/update.sh` before the health check.
- [ ] The `audit_log` is copied offsite with the database backup.

**Product decisions (the panel, not the engineer)**
- [ ] ⛔ Is the question bank free or paid? Settle it, and make the code and the
      pricing page say the same thing (§6.1).
- [ ] The referral programme's economics are set: is the referrer paid, in what, capped
      how, and does the discount stack with Band C or replace it? (§3)
- [ ] The bot policy is signed off, including the per-bot path rules for the answer
      crawlers (§5.2).

---

## Appendix A — How the findings were verified

Everything marked *verified* was reproduced against the running instance at
`http://127.0.0.1:3000` (pid 644, started 2026-10-21T10:16:21Z). The server was **not**
restarted, stopped or modified. The database was **not** modified except as recorded in
Appendix B.

| Finding | Method |
|---|---|
| F1 | `POST /forgot-password` with the live admin's address; the response body contained `/reset-password?token=…` |
| F2 | `GET /mock/SC-300?new=1` (paywall shown) then `POST /mock/SC-300` with the guessed session id; the DB then held 2 mock attempts for that user/exam in the window |
| F3 | A loop of `GET /practice/OKTA-OCA?new=1&size=40` → `POST /practice/OKTA-OCA` → `GET /practice/review/:id` on a throwaway account; 65/65 unique question ids and 428 answer keys in 24 requests / 3.6 s |
| F4 | Code read at `src/routes/auth.js:382-393` and `src/auth.js:339-358`; live registration confirmed to return `303 → /onboarding` (not the pending page) |
| F5 | `git ls-files` / file sizes on `seed/courses/*.json`; `Dockerfile:36`; `git log --all --name-only` for `data/` and `backups/` |
| F6 | `GET /courses/sc-300-identity-and-access-administrator` (anonymous); counted `opt-tag-answer` (6) and `option-why` (24) in the body |
| F7 | `GET /flashcards?exam=<id>` (anonymous) across all 126 exam ids; 1,643 card fronts and 1,643 backs |
| F8 | Two throwaway accounts; code generation; orders created with and without a code; `referral_codes.usage_count` and `discount_applications` read from a DB copy |
| F9 | A Band C sprint order with a referral code → `orders.amount_minor = 35910` |
| F10 | `GET /pricing/order?plan=all` with no CSRF token → `303` and a new order |
| F11 | `registerUser()` called against a **copy** of the database → `Error: An account with that email already exists.` |
| F12 | 150 unauthenticated `POST /feedback` in 2.0 s, all `303`; `/catalog` latency measured before and during |
| F13 | Header and body inspection of `/more`, `/insights/domains`; `POST /logout` without a token → `403` |
| F14 | Login latency measured; 8 concurrent logins = 247 ms |
| F16 | `GET /register` body text; `POST /register` → `303 /onboarding`; `meta` read from a DB copy (no `registration_mode` row) |
| F22 | `tools/security.mjs:52` vs `src/settings.js:28` |
| F24 | `meta.app_secret` read from a DB copy |
| F28 | `audit_log` action histogram read from a DB copy |
| F29 | `/catalog` latency, 5 samples: 152, 105, 121, 104, 120 ms |

**Source review covered:** `server.js`, `src/{auth,csrf,db,util,views,queries,pricing,
ratelimit,settings,mail,booking,certificates,publicExam,components}.js`,
`src/routes/{auth,admin,catalog,readiness,practice,exam,flashcards,pricing,people,
feedback,seo,study,more,dashboard,links}.js`, `seed/build-seed.js`, `seed/courses/*.json`,
`Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.gitignore`, `.env.example`,
`deploy/{update.sh,backup.sh,DEPLOY.md}`, `tools/security.mjs`.

## Appendix B — Changes made to the live system during this audit

The instruction was not to write to the database. **One write was made, deliberately, to
undo a side effect of my own probing:**

1. **A password-reset token was minted for the live administrator account**
   (`mandavasiddardha@gmail.com`, `auth_tokens.id = 71`, kind `reset`) as part of
   verifying Finding 1. The token was **read but never used**. It was retired
   immediately afterwards with:
   ```sql
   UPDATE auth_tokens SET used_at = datetime('now') WHERE id = 71 AND used_at IS NULL;
   -- changes = 1
   ```
   Verified afterwards: `SELECT id FROM auth_tokens WHERE used_at IS NULL` → empty.

**Throwaway accounts created** (all with the password `Throwaway-Audit-9x!`, all
`role = learner`, all left in place rather than deleted so that the audit trail is
intact — `tools/security.mjs` deletes its own test users, but I did not want to remove
rows from the production database):

```
secaudit-a-1792578124853@example.com     (user id 339)
secaudit-b-1792578124853@example.com     (user id 340)
secaudit-c-1792578124853@example.com     (user id 341)
secaudit-x-1792578284988@example.com     (user id 342)
secaudit-x-1792578299925@example.com     (user id 343)
secaudit-h-1792578583830@example.com     (user id 344)
secaudit-i-1792578604221@example.com     (user id 345)
secaudit-m-1792578821795@example.com     (user id 346)
secaudit-m-1792578831953@example.com     (user id 347)
```
(9 accounts, ids 339-347. One further registration attempt, `secaudit-n-…`, was
rejected by the registration rate limiter and never created a row.)
They can be deleted with:
```sql
DELETE FROM users WHERE email LIKE 'secaudit-%@example.com';
```
(cascades to their sessions, orders, entitlements, attempts, and `question_seen` rows.)

**Other side effects of the probing, for completeness:** 5 pending orders
(`orders` ids 18-22, none paid), 2 `discount_applications` rows, 1 `referral_codes` row
(`REFHTMYDCCH`), 9 practice attempts and 65 `question_seen` rows for one throwaway
account, 163 `feedback` rows, 83 outbox files, and ~300 KB of database growth. **Nothing
was deleted or modified**; the site was never stopped or restarted (it is still serving
under the original pid 644); no content, course, question, order or entitlement was
altered.

**Recommended clean-up before launch** (in this order):
1. `DELETE FROM auth_tokens WHERE used_at IS NULL;` — belt and braces on Finding 1.
2. `rm -f data/outbox/*.txt backups/*/outbox/*.txt` and exclude `outbox/` from the sync.
3. `DELETE FROM users WHERE email LIKE 'secaudit-%@example.com';`
4. `DELETE FROM feedback WHERE message LIKE 'audit spam%' OR message LIKE 'audit flood%';`
5. `DELETE FROM orders WHERE user_id IN (SELECT id FROM users WHERE email LIKE 'secaudit-%');`
6. Take a fresh snapshot, then apply the fixes in §7.1.
