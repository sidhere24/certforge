// The plan the panel produced, and what has been done about it.
//
// Six independent audits read this product in one sitting: a chief product
// officer, a marketing and growth lead, a lead interface designer, a chief
// technology officer, a security lead and digital forensics investigator, and
// a learning scientist. Their reports are in docs/audits/. This file is the
// one list, in the order it should be done.

# The verdict

CertForge has one genuinely excellent asset — a quarter of a million questions
where every *wrong* option is explained in a sentence — and has surrounded it
with a paid product nobody wants (a self-disclaiming PDF certificate), a
measurement instrument that is not statistically trustworthy (the readiness
verdict), and a front door that is 24,000 pixels tall on a phone.

The market research in the growth report is the reason to keep going: the
market splits into free *questions* and expensive *lessons*, and **nobody
sells the verdict** — "am I ready to sit this yet?" That is the product, and
it is what this build is actually good at.

# Done, in this order, with the evidence

| # | what | why it mattered |
|---|---|---|
| 1 | **The mock is now the shape of the real exam.** One line in `tools/build-exam-contracts.mjs` wrote a contract's silence over a number the registry already had, so 31 exams — every ISC2 exam, Security+, A+, PenTest+, CISA/CISM/CRISC, PMP — had no item count. The CISSP "mock in the shape of the real exam" was 40 items in 60 minutes against a real 100–150 items in 180. | The product's central claim |
| 2 | **Every weight the site shows comes from the blueprint of record.** `tools/sync-domain-weights.mjs`; the exam pages had weights that came from nowhere (a flat 20, a flat 5) on about thirty exams. | A number a candidate plans their revision around |
| 3 | **The blueprint is checked, not assumed.** `tools/check-blueprint.mjs` compares every bank with its contract and every live weight with the contract; it runs in `final-check`. | Drift is now impossible to miss |
| 4 | **The pass mark is the vendor's number.** 22 corrected: ISACA 700/800 → 450/800, Security+ 70% → 750/900, Network+ 70% → 720/900, Linux+ → 720/900, and the rest. | The verdict is measured against it |
| 5 | **A password reset no longer hands over the account.** With no mail provider configured — the shipped default — an unauthenticated POST /forgot-password returned the administrator's own reset link. | Anyone could have taken the site over |
| 6 | **The first account is no longer an administrator.** It took `LMS_FIRST_USER_IS_ADMIN=1` to opt in. | A fresh deployment could be claimed by anyone |
| 7 | **The free mock cannot be drawn past the paywall.** The session was created before the quota was checked, and the POST never re-checked it. | The paid thing was free |
| 8 | **The referral engine works.** A code now survives the signup (`lms_ref` cookie), the friend's discount is a percentage of what they actually pay (a Band C learner was paying **more** with a referral code), the referrer earns a credit, and a referral counts only when the order is **paid**. `/referral` is the shareable page. | The scheme had never run: 0 referrals, 0 orders |
| 9 | **The landing page says what the product is.** "Free to learn. $29 to know if you are ready." — band-aware — with the three use cases, the proof strip, the referral band and the honest footnotes. | The front door |
| 10 | **The phone.** One line of chrome instead of 237 pixels of it, the settings save button is no longer painted over by the bottom navigation, the lesson links go where they say, and a learner with no enrolment no longer lands on "Not enrolled". | The commute |
| 11 | **The deploy is safe.** The rollback used `git checkout <commit>`, which leaves a detached HEAD and bricks every later pull; it is now `git reset --hard`. A failed publish now rolls back instead of stopping. | One bad deploy should not end the pipeline |
| 12 | **The landing page is 55ms instead of 2.2s.** `listCourses()` was called 33 times for one page; it is called once and cached for five seconds. | The site could serve eight requests a second |
| 13 | **Practice no longer prints a readiness verdict.** An untimed practice set said "Ready-ish" against a flat 70%, which contradicted the rule the money depends on. | The claim |
| 14 | **The verdict answers about now.** It reported the learner's *best* mock ever — the winner's curse applied to the product's central question. It now reports the **latest** mock, with the best score beside it. | "Am I ready" is a question about now |
| 15 | **Every weight on every exam page comes from the blueprint of record.** About thirty exams were showing a weight that came from nowhere — a flat "20%", a flat "5%" — because the bank carried none and the publisher invented one. | A number a candidate plans their revision around |
| 16 | **The Google Security Operations Engineer contract was a different exam.** It carried five domains with no weights; the vendor's guide publishes six, weighted. | The vendor's blueprint wins |
| 17 | **317 missing possessives** ("the organisation own directory") and six multiple-response items with "Correct:" against the wrong option, found by the builders and fixed in place. | What a learner reads |

# The list, in order

**Before anything else (1–4):** a payment provider; mail that really sends;
the blueprint propagation fix (done); and the referral controls (done).

**The verdict, made an instrument (5–8):** report the *latest* mock, not the
best one — the winner's curse is the product's central question answered
badly. Show the uncertainty on a domain score: 40 questions over eight domains
is five items each, and one item is 20% of a domain. Weight the bands' prices
against what the learner can afford. Cut the catalogue to 12 Tier A exams and
8 Tier B — 115 exams with a 21% coverage rate is a worse promise than 20
exams that are excellent.

**The door (9–12):** the catalogue, the practice picker and the onboarding
wizard must not be 24,000 pixels tall on a phone with the action at the
bottom. Search must move the action with it. Every list needs a "the one
exam you want" path.

**Retention and the loop (13–16):** the Recall deck's day two is byte-identical
to day one, so "come back tomorrow" is a false promise — the deck needs a
real spaced schedule. The habits panel shows five hard-coded Microsoft rows to
a CISSP candidate. The interview panel is a renamed exam question: 5,938
items, 0.3% behavioural. The referral engine needs a share card, a share
image, and a reward the sharer can see move.

**The platform (18–19):** the read path (done); a real backup and a restore
drill — the newest snapshot in `backups/` is 19MB against a 55MB live
database, and a rebuilt box has no weighted draws, no blueprint weights and no
booking links, which are the things being sold.

**And one thing to stop (20):** the certificate. A self-disclaiming PDF is not
what a candidate will pay for. The thing they will pay for is knowing whether
they are ready — and the referral scheme the growth report designed depends on
the certificate being free.

# What is still open

- The Kubernetes bank is being rebuilt against the Linux Foundation's current
  curriculum.
- The three audits that were cut off by the network (PRINCE2 and ITIL, the
  life-sciences family, Google Agentic Architect and Security Operations
  Engineer) need re-running.
- The OSED exam-booking discount cannot be claimed: no affiliate arrangement
  exists, so the site says so rather than promising it.
- There is no domain, so none of the SEO work has reached a crawler.
