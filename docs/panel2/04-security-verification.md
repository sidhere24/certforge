MODEL: deepseek/deepseek-v4.1-flash-1017
FILES: src/auth.js;src/routes/auth.js;src/mail.js;src/routing.js;src/ratelimit.js;src/db.js;src/routes/readiness.js;src/routes/practice.js;src/routes/links.js;src/booking.js;docs/audits/SECURITY.md

# Your job

You are the **security lead** on a panel, and your job is verification, not
discovery. A set of vulnerabilities was reported and several fixes were
applied. **Your job is to try to break the fixed product, and to say which
fixes are incomplete.**

Read the material: the authentication module and its routes, the mail module
(the outbox), the router (how requests are matched and what protection each
route has), the rate limiter, the database schema, the mock and practice
routes, the booking links, and the first security report (which lists the
original findings, including the ones that are now claimed to be fixed).

# The fixes to verify

1. **The password reset.** The link is no longer rendered in the HTTP
   response; it is written to the outbox file and only shown when
   `LMS_DEV_MAIL_LINKS=1`. Is there any other path by which an
   unauthenticated attacker can obtain a reset token for an account — the
   response body, a header, a redirect, the outbox path, an error message, a
   timing difference, the `?next=` parameter, the account-existence
   difference?
2. **The first account.** It is no longer an administrator unless
   `LMS_FIRST_USER_IS_ADMIN=1`, and the Google sign-in path was given the
   same rule. Check both paths, and check what happens on a database that
   already has a learner but no admin.
3. **The free mock quota.** The quota is now checked before the session is
   drawn and again on submit. Try to obtain two free timed mocks in a month
   on one account, and to obtain the answer key for more questions than the
   quota allows.
4. **The referral engine.** A code in a cookie, a discount on checkout, a
   credit for the referrer when the order is paid. Can one learner redeem a
   code against an order for an exam they already own, or against a zero
   amount, or repeatedly? Can a credit be spent twice? Can the referrer's
   own order count as a referral? Can the discount make the amount negative?
5. **The `/settings/discount` route**, which used to write a discount row for
   any exam id with no code and no payment. What does it do now, and can it
   still be abused?
6. **The AI crawler policy** in the robots file: training crawlers refused,
   answer crawlers allowed, and the public sample questions on every course
   page. Is the exposure acceptable for a product whose question banks are
   the paid asset?

# Output

Write to `C:\CertForge\docs\audits\2\04-security-verification.md`:

- **Verified** — for each of the six: the method you used, the evidence, and
  the verdict (closed, partly closed, open).
- **Still exploitable** — anything you could get past, with the exact
  request sequence.
- **The three things to fix next**, with the fix in enough detail to
  implement.
- **Anything the first report found that is still unaddressed.**

Do not write code; the report is the deliverable. Be honest: if a fix holds,
say so.
