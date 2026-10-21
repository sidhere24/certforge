MODEL: qwen/qwen3.8-omni-flash
FILES: src/pricing.js;src/routes/pricing.js;src/routes/referral.js;src/queries.js;src/routes/people.js;src/db.js;docs/audits/GROWTH.md


---

**You have no tools.** You cannot run code, open files or browse. Everything
you are allowed to see is the material inlined below, and the reports
referenced by name. Write the report from that material. Do not emit tool
calls, do not describe steps you would take, and do not apologise for the
limits - produce the deliverable with what you have.
# Your job

You are the **growth and unit-economics lead** on a panel. The referral engine
has just been built; your job is to say whether it makes money, and what it
should be instead.

Read the code: `src/pricing.js` (the prices, the bands, `settleOrder`, the
referral constants), `src/routes/pricing.js` (the checkout and the discount
arithmetic), `src/routes/referral.js` (the shareable page), `src/queries.js`
(the referral summary and the credit helpers), and `src/db.js` (the tables
`referral_codes`, `referral_credits`, `orders`, `entitlements`).

Also read `docs/audits/GROWTH.md` — the first growth report, which designed
this scheme and worked out a price ladder from the market research (ExamTopics
$79.99/month, ITExams free, Whizlabs $129–259/yr, uCertify $139–280/course,
TestOut $120–339/course, CertMaster $149–459, AlphaExam, IT Practice Exams
$59 once; exam costs $99/$165/$439 full price on every retake).

# The questions

1. **The arithmetic, exactly.** With the prices and bands in the code, what
   does one converted referral cost us, in each band? What does the referrer
   get, and what do we get? Write the numbers out for a Band A, a Band B and a
   Band C learner, on both a Sprint Pack and an All-Access order. If a
   referral makes us *lose* money on some path, say which one and by how much.
2. **Is the two-sided design right?** The friend gets 15% off plus an extra
   mock; the referrer gets 15% off their next order, a free Sprint Pack at ten
   paid referrals and a free year at twenty-five. Which of those four things
   actually drives a referral, and which is just a cost? What would you change
   — and give the numbers for the change, not the adjectives.
3. **The tiers.** What is the expected number of paid referrals per sharer in
   a product whose traffic is mostly from search? Are ten and twenty-five the
   right thresholds, and is a free year the right prize? Say what you would
   set them to.
4. **The abuse controls, and the one that is missing.** List every control
   that is implemented (read the code; do not assume), then name the one
   abuse path you think is most likely to be run against us and is not
   controlled, with the cheapest control that would stop it.
5. **The funnel.** The scheme only works if a learner is *given* a code at the
   right moment. Where should the prompt to refer appear, when, and what
   should it say? Write the three placements and the copy for each, in the
   voice of the site.
6. **The "free for life" problem.** The study material is free; the verdict
   is paid. If the friend gets 15% off the paid thing, we are discounting the
   only thing we sell. Is there a version of this scheme that gives the
   friend something worth having that costs us nothing? Propose it with
   numbers.
7. **The verdict itself.** The first growth report found that nobody in the
   market sells the readiness verdict. If a friend gets a free extra mock,
   what is the most valuable thing we could give a sharer for free that would
   make the referral worth more to them than 15% off?

# Output

Write to `C:\CertForge\docs\audits\2\02-referral-economics.md`:

- **The arithmetic table** — the numbers, not adjectives.
- **Four things to change**, each with the before and after numbers.
- **The funnel placements and copy**, ready to paste.
- **The one abuse path to close first**, with the control.
- **One paragraph** on what the referral engine is for, in the founder's voice,
  for the landing page.

No code changes; the report is the deliverable.
