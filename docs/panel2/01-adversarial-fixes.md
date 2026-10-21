MODEL: qwen/qwen3.8-max-prime
FILES: docs/PANEL_PLAN.md;src/queries.js;src/routes/readiness.js;src/routes/pricing.js;src/pricing.js;src/routes/referral.js;src/routes/people.js;src/views.js

# Your job

You are the **adversarial reviewer** on a panel. Everything below was just
changed by another engineer — seventeen fixes, from the blueprint of record
down to the mobile chrome. **Your job is to find what is broken, wrong, or
half-done in that work.** Assume it contains mistakes. Find them.

The changes were, in summary:

1. A contracts-to-registry tool now copies the vendor's item count, duration
   and pass mark onto the exam rows, and it no longer erases a number the
   registry already had (`COALESCE`).
2. A tool copies the contract's domain weights onto the live `exam_domains`
   rows, so the "Skills measured" panel on an exam page shows the vendor's
   weight rather than a number that came from nowhere.
3. A blueprint gate compares every bank with its contract and every live
   weight with the contract, and runs in the final check.
4. The password-reset link is no longer rendered in the response unless the
   operator sets `LMS_DEV_MAIL_LINKS=1`; it is read from the outbox file.
5. The first account on an empty database is no longer an administrator
   unless `LMS_FIRST_USER_IS_ADMIN=1`.
6. The free mock's quota is checked before the session is drawn, and again
   when it is submitted.
7. A referral engine: a code survives the signup via a cookie, the friend
   gets 15% off the first order plus an extra mock, the referrer earns a
   credit when the order is **paid**, and there are tiers at ten and
   twenty-five paid referrals.
8. The landing page was rewritten around "Free to learn. $29 to know if you
   are ready", with the three use cases, a proof strip, a referral band and
   honest footnotes.
9. The phone: the topbar is one line, the settings save bar no longer sits
   under the bottom navigation, the lesson links point at the lesson (or the
   sign-in), and the "Book the exam" link only appears when the exam is
   bookable.
10. The deploy rollback uses `git reset --hard` instead of `git checkout`,
    and a failed publish rolls back instead of stopping.
11. The landing page calls `listCourses()` once, with a five-second cache.
12. The readiness verdict reports the **latest** mock, not the best, with the
    best shown beside it.
13. Practice no longer prints a readiness verdict.
14. A mark that is out of the questions themselves (36 of 60 marks) is
    treated as a percentage of the paper, not a scaled score.

# What to check, specifically

- **Correctness of the pass-mark logic.** Read `passMark()` in
  `src/readiness.js` and the way the four different kinds of mark are
  handled: a percentage, a scaled score out of 1000, a scaled score out of
  another number, and a mark out of the number of questions. Is the new
  branch (`scale === items`) safe? Can it fire on an exam where it should
  not? What happens to CompTIA's 750 out of 900, and to ISACA's 450 out of
  800?
- **The referral engine's arithmetic.** Read `src/pricing.js` (`settleOrder`,
  the discount constants) and `src/routes/pricing.js` (the checkout). Can a
  learner get a discount larger than the price? Can two credits be spent on
  one order? Is the friend's 15% applied to the right base in every band?
  What is the worst-case cost to us for one converted referral, and is that
  bounded?
- **The five-second cache on `listCourses()`.** Is there a path where a
  publish must be visible immediately and the cache would hide it? Is the
  cache shared across users in a way that matters? Is the returned object
  safe to mutate by callers?
- **The quota check.** Read the mock route in `src/routes/readiness.js`. Is
  there any sequence that still yields two free mocks in a month? What
  happens to a learner who has an open session when their quota runs out?
- **The landing page.** Read `renderLanding` in `src/routes/dashboard.js`
  and the copy in the brief above. Is any claim on it false given the
  material? Is the price band-aware everywhere it appears? Does anything
  there contradict what the code actually does?
- **The rest of the seventeen.** Read the plan document and check each claim
  against the code. Which claims are overstated?

# Output

Write your report to `C:\CertForge\docs\audits\2\01-adversarial.md`, with
these sections:

- **Breakages** — each one: what breaks, the file and line, the exact
  sequence that triggers it, and the fix. If you can construct the failing
  case, write it out as a request or a click sequence. Order them by
  severity.
- **Overstatements** — claims in the plan or on the landing page that the
  code does not support, with the evidence.
- **What is actually right** — a short list, so the next reader knows what
  not to touch.
- **The three things you would fix first**, with the reason.

Be specific and be severe. If you find nothing in a section, say so in one
line rather than padding. Do not write any code changes; the report is the
deliverable.
