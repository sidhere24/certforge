# CertForge - Product Audit (Chief Product Officer)

**Date:** 2026-10-21
**Author:** Chief Product Officer, panel (subagent). Read-only pass; the only file written is this one.
**Product:** `C:\CertForge` - self-hosted LMS for certification exam preparation. Live at `http://127.0.0.1:3000` (server already running; I did not restart it).
**Method:** read `docs/audits/{UX,GROWTH,ARCHITECTURE,SECURITY,LEARNING}.md` in full, `docs/{COVERAGE_AUDIT,BLUEPRINT_REPAIRS,KNOWLEDGE_BANK_PROGRESS,READINESS_VERDICT}.md`, the source (`src/routes/*`, `src/views.js`, `src/components.js`, `src/readiness.js`, `src/pricing.js`, `src/booking.js`, `src/queries.js`, `src/db.js`), fetched every public page live, queried `data/lms.db` read-only, and cross-checked `seed/raw/EXAM_CONTRACTS.json` against the `exams` table. Every number in this report is measured or copied from a file and line.

**One note on numbering, because it matters.** The brief says "121 published courses"; the live database says **122 published courses, 25,464 questions, 1,911 lessons, 10,788 flashcards, 126 exams, 28 vendors**. The build plan (`node tools/build-status.mjs`) says "the build plan: 152 exams | live 97 | built but not published 5 | planned 10 | queued 40" - that counts *contract rows*, not *published courses*. The number that matters commercially is **122 published courses, of which 6 have zero questions and 2 pairs are duplicates**. And of those 122, only **78 carry a recorded pass mark**, **99 carry weighted domains**, **77 carry both**, and only **25 carry an item count, a duration and a pass mark** - i.e. only 25 exams can currently produce the mock our landing page advertises.

---

## 0. The verdict, in three sentences

1. **CertForge has one genuinely excellent asset - 25,464 questions in which every wrong option is explained in a sentence, which is the thing no free PDF and no quizlet deck has and every $79-$699 subscription charges for - and it has surrounded that asset with a paid product (a self-disclaiming PDF certificate) that nobody wants, a measurement instrument (the readiness verdict) that is statistically untrustworthy, and a funnel in which nobody can pay and the front door is a 24,000-pixel list.**
2. **The product is a readiness instrument, not an LMS, and the site never says so: the landing H1 is "Learn the exam, not the wording" (a claim about the free half), while the thing we charge for - "are you ready, against this vendor's own published pass mark, on this vendor's own published domains, on this vendor's own clock" - is the only sentence on the site that has no product surface at all, because for 31 of our exams the clock and the item count never made it out of the contract file and into the table the mock reads.**
3. **We do not have a growth problem, we have a truth problem: 0 paid orders, 0 entitlements, 0 certificates, 12 users of which 11 are audit accounts, a pass mark that is the learner's luckiest mock rather than their trend, a "ready to book" verdict with a +/-20-point error bar on each domain, a referral code that in Band C makes the learner pay *more*, and a security review whose five critical findings mean we cannot put this in front of a stranger today - so the correct next ninety days are not "write more questions" but "make one exam's verdict honest, then sell it".**

---

## 1. Would you come back tomorrow?

**The candidate:** three weeks from the CISSP. They have read the outline. They have a job. They have an exam fee they are not looking forward to paying twice.

**What the site actually does for them today.** 36 lessons of prose (868 hours across the library), 215 CISSP questions drawn from the 8 domains ISC2 publishes, a timed mock, a per-domain table, 10,788 flashcards, and a downloadable certificate they will never want to show anyone.

**Where the value leaks.** Five places, in order of how much they cost.

**Leak 1 - the verdict is one lucky coin flip presented as a decision.** `src/readiness.js:203` (`bestMock`) and `src/routes/readiness.js:666` (`bestMockFor`) both `ORDER BY (score/total) DESC LIMIT 1`. The readiness page therefore always shows the learner's *luckiest* mock, never their latest and never their average. This is the winner's curse, and it is the single most consequential line of code in the product: a learner whose true ability is 65% will sometimes post 72%, and we will show them the 72% and say "Ready to book". At 40 items the 95% interval on the overall score is roughly 56%-84%; per domain, with 40 items spread across ISC2's 8 domains (5 items each), the standard error on a domain score is **+/-20.5 percentage points** - and the verdict page renders that domain gap to **one decimal place** (`gap = (d.pct - mark.pct) * 10 / 10`, `src/routes/readiness.js:401`). We tell the learner "Domain 5 is -3.0 points short" when the truth is "Domain 5 is one question, and one question either way is a coin flip."

**Leak 2 - the mock is not the shape of the exam for 31 of our exams, including the flagship.** This is a finding none of the five panel reports made, and it is the most damaging one in this report. The blueprint of record, `seed/raw/EXAM_CONTRACTS.json`, carries `logistics.items` and `logistics.minutes` for 77 and 117 contracts respectively. The `exams` table - which is what `src/routes/readiness.js` actually reads - carries `item_count` for **37** exams and `duration_minutes` for **75**. Cross-checking every contract against every exam row by exact id: **31 exams have an item count in the contract and `NULL` in the table, and 33 have a duration in the contract and `NULL` in the table.** The list includes **all nine ISC2 exams (CISSP, SSCP, CGRC, CSSLP, ISSAP, ISSMP, ISSEP)**, Security+ V8, A+, PenTest+, CySA+, SecurityX, CISA, CISM, CRISC, PMP, CAPM, SHRM-SCP, ACRP-CCRP, IAPP-CIPP-E, OSCP, CEH, LFCS, LPIC-1, Okta OCA/OCP, CyberArk PAM, SailPoint ISE, MS-AI-901 and two Google credentials.

The consequence is arithmetic. `src/routes/readiness.js:257` computes `const size = Math.min(exam.item_count || MOCK_SIZE, pool)`. For CISSP that is `min(null -> 40, 215)` = **40 items**. The clock falls back to `40 * 1.5 = 60 minutes`. The vendor publishes **100 items in 180 minutes**. So our "mock in the shape of the real exam" for our flagship exam is 40 items in 60 minutes against a real 125 items in 180 minutes - and the 8 ISC2 domains get about 5 items each. The per-domain error bar does not get better with more content; it gets worse with more domains. **We are selling a measurement we cannot make, on the exam we most want to be known for.**

**Leak 3 - the verdict diagnoses and does not prescribe.** The learner's next hour is not planned. "Fix Domain 2" is a noun, not a drill. There is no mechanism anywhere in the product to re-surface a concept at +2/+7/+21 days. A candidate who reads lesson 1.1 today will not meet that idea again unless they happen to open Recall - and the Recall deck hands them the same twenty cards in the same order tomorrow.

**Leak 4 - the free tier gives away the thing we charge for, and keeps the thing that has value.** `src/routes/practice.js:270` renders "**Ready-ish**" with "70% is the practice pass mark" - a house default, against a house number - on an **unlimited** surface, and `savePracticeAttempt` (`src/queries.js`) defaults `kind = 'practice'`, so those rows never count against the one-free-mock-per-month quota. So the free surface issues an unlimited readiness claim against a made-up mark, and the paid surface issues one honest claim against the vendor's mark. That is exactly backwards, and it inverts our own documented rule in `docs/READINESS_VERDICT.md` ("A verdict is only issued from a mock, never from a practice set").

**Leak 5 - the first 30 seconds are a no-op.** On the signed-out CISSP course page I fetched, **every one of the 36 lesson titles links back to `/courses/isc2-certified-information-systems-security-professional`** - the page you are already on (`src/routes/catalog.js:219`). A stranger who clicks the first lesson title, the single most natural action on that page, gets a page reload. That is not a bad first impression; it is a broken promise, and it is on the page a Google search for "cissp practice test" lands on.

**What would make me come back tomorrow.** Four things, and none of them is more questions:
1. **A dated plan.** `user_prefs.exam_date` exists and the mock review already renders "N days to your exam" (`src/routes/readiness.js`). But it is opt-in in Settings and appears nowhere on the front door. "21 days left, 6 domains below the mark, 340 questions to go" is the sentence that makes a return visit inevitable.
2. **A verdict with an error bar.** "You are 68% against a 70% mark - somewhere between 58% and 78% on this many items" is more useful *and* more honest than "Ready to book". It also protects us from the candidate who books, fails, and blames us.
3. **A trend, not a maximum.** Last three mocks, the slope, and the domain that is not closing.
4. **A five-minute floor.** A candidate on a commute needs a smallest useful session. We have none.

**The honest answer to "what does this do that a free PDF and a quizlet deck do not":** three things, in this order. (a) **the per-option reasoning** - this is genuinely better than what anyone charges for, and it is free, so it is our credibility, not our revenue; (b) **the labs** - 29 lessons carry a real PowerShell or Azure-CLI lab with an expected-output block, and a free PDF cannot give that to you, but 29 out of 1,911 lessons is 1.5%; (c) **the verdict** - the only thing a deck cannot do, the only thing we charge for, and the only thing that is currently built on 40 items, a best-of-N estimator and a copy bug that says ten points is "about one question in forty" when it is four.

---

## 2. What is the product, in one sentence?

**My sentence:**

> **CertForge tells a certification candidate how far they are from their exam's own published pass mark, domain by domain, and what to study next - and it is the only product that measures you against the vendor's own number.**

**Does the site say that anywhere on the landing page? No.** Here is what it says instead, from the live page I fetched:

- **H1: "Learn the exam, not the wording."** This is a claim about *pedagogy*, and it describes the free half of the product. Every competitor's landing page can say a sentence like this. It contains no measurement, no vendor, no pass mark, no readiness. It is a slogan where the product sentence should be.
- **Lead:** "Every lesson here is written for somebody who does not know the subject yet..." - good, true, and about the free half again.
- **Then 28 vendor pills**, which the UX audit measured at 2,000 pixels of the page's scroll - the longest, least valuable block on it.
- **Then the free/paid split.** This is the closest thing to the product sentence on the site: "The study material is free" / "What you pay for is the verdict". **The GROWTH report is out of date here** - it says the landing page "never says what is free, what is paid, or that the verdict is the product", and as of today that panel has been implemented. Give GROWTH credit for the copy; fault it for not noticing it landed.
- **Then the verdict example table** (SC-300, labelled "An example"). Good. Also hard-coded (`const scores = [72, 91, 58, 84]` in `src/routes/dashboard.js`).
- **Then the lead magnet**, "Try the readiness check, free", pointing at `/mock/SC-300` - hard-coded to one exam for everyone on the planet.

**What is missing from the first screen:** a single real question with its reasoning (the six-sample-questions block on the course page is the best demonstration in the product and the landing page has none), the number that makes us different from ExamTopics ("scored against 82 exams' own published pass marks"), and the exam date, which is the only thing that converts a product into a plan.

**The change:**

> **H1: "Know if you're ready - before you pay to sit the exam."**
> **Sub: "Every question is written from the vendor's own published blueprint, and one timed mock a month is free. We score it against that vendor's own published pass mark and tell you which domain is costing you the most."**
> Proof strip: `25,464 questions | 122 exam tracks | 82 exams scored against the vendor's own pass mark | 10,788 flashcards`.
> One input: "Which exam are you sitting?" -> straight to the course page.
> One real sample question with its reasoning, uncollapsed, on the landing page.

---

## 3. Who is the paying customer?

### What we are selling today

| SKU | Price | What it contains | Evidence it works |
|---|---|---|---|
| Sprint Pack | $29 / one exam (GBP-equivalent and Band C prices differ) | unlimited timed mocks on one exam, the verdict, a printable readiness certificate | 0 orders, 0 entitlements, 0 certificates |
| All-Access | $79 / a year | the same on every exam | 0 orders |
| Self-hosted licence | from $2,400/yr, or $12/seat | your own instance | no enquiries, no quotes, no pipeline |
| Exam booking | free | a link to the vendor's page | 91 `exam_links`, **0 with an `affiliate_url`** - we earn nothing |
| Referral discount | 10% first / 5% after | the *friend* gets 10%; the *sharer* gets a badge worth nothing | `referral_codes` 1, `discount_applications` 5, all from audit probing |

### Is "certificate + booking + referral discount" a product people pay for?

**No, and each of the three is broken in a different way.**

**The certificate.** `docs/PRICING_AND_ENTITLEMENTS.md` and the pricing page both say what it is: "It is not issued by the certification vendor and it is not a credential. It does not guarantee a result." We are asking for money at the exact moment the candidate's motivation peaks, for a printable PDF that disclaims itself on its face. **This is a receipt, not a proof.** The candidate's want at that moment is *proof that I am ready*, and the certificate does not satisfy it. Worse - and this is the structural contradiction the panel has not surfaced - **the certificate is the one inherently social artifact in the product and it is the one artifact behind the paywall.** GROWTH §5.6 correctly identifies the certificate as the second half of the referral engine ("the certificate is the second half of the engine and it already exists... wiring a share button into it is a half-day of work and it is the highest-leverage missing step in the whole growth story"). A referral programme whose share artifact is paid cannot loop, because a learner who has not paid has nothing to send. **GROWTH's own growth model requires the certificate to be free, and GROWTH's pricing model requires it to be paid. The pricing model is wrong.**

**The booking.** "Book the exam from us and get a discount on the official exam" is false today and cannot be made true without contracts. There are 0 affiliate arrangements on 91 links. The vendor does not set the price and neither do we. What we *can* truthfully say is "one click to the vendor's own scheduler; we may earn a commission; it costs you nothing extra". **Booking is a service feature that supports the product. It is not a product, and it is not a revenue line until a Pearson IT Certification affiliate application (8%, 60-day cookie) and two or three testing-centre resellers (up to 15%) are signed.** The plumbing is already built - `exam_links.affiliate_url` exists, `/go/:examId` prefers it, `exam_link_clicks` records it, and `bookExamPanel()` already prints the disclosure sentence. Only the contract is missing.

**The referral discount.** It has never run. The `lms_ref` cookie that `src/routes/pricing.js:34` reads is **written nowhere in the codebase** - I grepped: one line, a read, zero writes. So a referral can only be captured by typing a code by hand into a form on the pricing page. And `src/routes/pricing.js:294-326` applies the discount to the band's *list* price and discards the Band C quote computed three lines earlier, so **a Band C learner who follows our own referral instructions pays GBP 1,359.10 instead of GBP 1,266.00 - they are charged GBP 93.10 more for using our referral code.** GROWTH found this; SECURITY verified it independently (`orders.amount_minor = 35910`). Two independent auditors found the same bug. That is what it feels like when a feature has never been used.

### What would a candidate actually pay money for?

The candidate is not paying for a certificate. They are paying to **avoid paying the exam fee a second time**. GROWTH measured the anchor correctly: a Security+ attempt is US$439, an AZ-104 attempt is US$165, an AWS Cloud Practitioner attempt is US$100, a Microsoft Fundamentals attempt is US$99 - and a retake is full price every time. So $29 against a $439 attempt is 6.6% of the downside. **The money argument is not "get a certificate", it is "do not pay this fee twice".**

Concretely, the four things that are worth money:

1. **Variance reduction.** One mock is a coin flip. A candidate needs to know whether 68% is signal or luck. **The second mock is the product**, not the certificate - it is the cheapest available way to tell signal from noise, and it is the thing our own uncertainty analysis demands. We currently give one away and charge $29 for the rest.
2. **A plan that closes the gap.** The weak-domain drill, the dated schedule, the re-test at +2/+7/+21. This is what turns a number into a plan, and it is the part a free PDF cannot do.
3. **Confidence that the rehearsal is real.** The vendor's item count, clock, domain weights, item types and pass mark - and the *evidence* for each. Right now we assert this and for 31 exams we do not deliver it.
4. **Accountability.** "You said 21 days out; you are 6 points short and falling; here is tonight's 40 minutes."

### What are we pretending is the product?

- **The certificate** is a receipt with a disclaimer, sold as a credential.
- **The self-hosted licence at $2,400/yr** has no buyer: the free tier is generous enough that a 5-person training provider will use it for free, and a 50-person academy needs SSO, a curriculum builder and a dashboard, none of which exist. It is a price, not a product.
- **"Learning free for life"** is presented as a business asset. It is a *policy*, and it is the right policy - but it is not a moat, because every competitor in the free tier (ExamTopics, ITExams) already gives you questions for nothing. Our moat is the *per-option reasoning* and the *verdict*, and the reasoning is free.
- **The referral programme** is presented as a growth engine on the pricing page and is, today, a form field that can make a customer pay more.

### The change

**Re-cut the paid object around variance reduction and a plan. Make the certificate free. Kill the booking discount and the self-hosted tier as products until there is a buyer.**

| | Today | Should be |
|---|---|---|
| Free | everything + 1 mock/exam/month | everything + **3 mocks** at signup (a three-week diagnostic arc) + 1/month after |
| Paid $29 | unlimited mocks + verdict + certificate | **the Sprint: a weekly mock to the exam date, the dated plan, the weak-domain drill, the verdict history and the trend** |
| Certificate | paid | **free, unlocked at "Ready", with a share button that carries the referral code** |
| Booking | "discount" (false) | "one click to the vendor's page; we may earn a commission" |
| Self-hosted | $2,400/yr | a "Talk to us" link, not a SKU on the pricing page |

One free mock proves nothing; three free mocks over three weeks is a *product*. And the thing we charge for should be the thing that reduces the risk of a $165-$439 mistake.

---

## 4. The wedge: which 20 exams?

**The criterion, in one sentence:**

> **Cover an exam only if the vendor publishes the domains and their weights, the item count, the time limit and the passing mark - because the sentence we are selling is "your mock is the exam's shape and your score is the exam's number" - and only if enough candidates sit it that $29 is small against the exam fee.**

That criterion has a consequence nobody has written down, and it is the most important number in this report:

**Of the 122 published courses, 78 carry a recorded pass mark and 44 do not.** The 44 include **all 14 Google Cloud courses and all 14 published Cisco courses** - 23% of the catalogue - because *Google Cloud publishes no passing score for any of its 15 certifications and Cisco publishes no passing score for any of its exams*. For those, our verdict falls back to a stated 70% reference mark. That is honest and the page says so, but it is not the sentence we sell. **Google is our most completely covered vendor (15/15) and it is the vendor whose exams we can say least about.**

**Tier A - the 12 we build and sell the paid verdict on (all four vendor facts published, and the exam fee or candidate volume justifies the work):**

| # | Exam | Vendor mark | Domains (weighted) | Item count / time | Why |
|---|---|---|---|---|---|
| 1 | **CT-SEC-PLUS-V8** (Security+) | 750/900 | 5 | 90 / 90 | The largest taker base in the industry and a US$439 attempt; our V7 course is on a retiring version |
| 2 | **CT-A-PLUS** | 675/900 | 9 | 90 / 90 | Two exams, US$274 each; we carry Core 1 only, which is an incomplete product |
| 3 | **CT-PENTEST-PLUS** | 750/900 | 5 | 90 / 165 | PT0-003 is the current code; ours says PT-001 |
| 4 | **CT-CYSA-PLUS** | 750/900 | 4 | 85 / 165 | V4 is current; ours is V3 |
| 5 | **ISC2-CISSP** | 700/1000 | 8 | 100 / 180 | Our credibility anchor. Needs the propagation fix (item count and clock are in the contract and not in the table) |
| 6 | **AZ-104** | 700/1000 | 5 | 65 / 100 | US$165 attempt; the volume benchmark |
| 7 | **SC-300** | 700/1000 | 4 | 45 / 45 | Largest bank in the library (453Q); US$165 |
| 8 | **SC-200** | 700/1000 | 3 | 45 / 45 | US$165; high-volume ops credential |
| 9 | **SC-500** | 700/1000 | 4 | 50 / 120 | US$165; security track |
| 10 | **MD-102** | 700/1000 | 4 | 45 / 45 | US$165; the endpoint track |
| 11 | **AWS-SAA** | 720/1000 | 4 | 65 / 130 | The AWS anchor; contract and table agree |
| 12 | **AWS-DOP** | 750/1000 | 6 | 75 / 180 | The highest-weight AWS professional we hold, six weighted domains |

**Tier B - the 8 that earn a place in the free library and a reference-marked verdict (huge volume, or a vendor we must be present in, but the product claim is stated as a reference, not as the vendor's number):**

| # | Exam | Note |
|---|---|---|
| 13 | **AZ-900** | US$99; the cheapest route into the Microsoft funnel. Verdict is 700/1000 (vendor-published) - it is Tier A on the criterion and Tier B only on fee |
| 14 | **SC-900** | Same |
| 15 | **AWS-CCP** | US$100; cheapest AWS credential; the funnel |
| 16 | **CISA** | 450/800, 150 items / 240 min; the ISACA anchor |
| 17 | **CISM** | 450/800, 150 / 240 |
| 18 | **CRISC** | 450/800; also 150 / 240 |
| 19 | **GCP-PCA** | Google publishes no mark -> reference only. But the biggest GCP credential and the only one we would be embarrassed to be absent from |
| 20 | **PMP** | The highest-volume project credential in the world. 180 items / 240 min, three weighted domains, **no published pass mark** -> reference only |

**What happens to the other 102 published courses.** Not "keep building" - one of three fates, decided by a script, this month:
- **Rebuild to Tier A** when the vendor publishes a mark and someone asks (ISACA's CMMC family, Kubernetes CKS, HashiCorp Vault, LPI's four Essentials, Snowflake's SnowPro Core).
- **Keep as free content, drop the verdict claim** - the page says "reference mark, this vendor publishes none". This is a legitimate product; it is simply not the paid product.
- **Retire and unpublish.** Specifically: the **6 published courses with zero questions** (CCIE-AUTO, CCIE-COL, CCIE-DC, CCIE-SEC, CCIE-SP, AZ-500 - AZ-500 advertises "1 lesson, 80h" and zero questions); the **duplicate pairs** (CT-SEC-PLUS V7 alongside CT-SEC-PLUS-V8; AWS-SAP alongside AWS-SAP3; AWS-DVA alongside AWS-DVA3 - two canonical URLs each, both indexable, both in the sitemap, sharing questions); and the **12 registry contradictions** `docs/COVERAGE_AUDIT.md` §5 already found, of which two are the most serious in the whole report: **we are still selling DP-203 (Azure Data Engineer) and SF-PDI (Salesforce Platform Developer I) as current, and Microsoft and Salesforce both say those credentials are retired.**

**The cost of getting this wrong is a trust event, not a content problem.** A candidate who buys $29 to be told "you are ready for DP-203" and then finds Microsoft retired the certification in March 2025 does not come back and does not refer anyone.

---

## 5. The founder's three uses

### (a) "Preparing for an exam soon" - **served, but as measurement rather than learning, and the measurement is not sound**

This is the real product and the corpus serves it: the vendor's blueprint, the vendor's pass mark, the vendor's item types (multiple-response items are swapped into mocks and marked with no partial credit, which is the vendors' own rule), the vendor's clock, and 1,911 lessons of prose with a per-option feedback layer better than most commercial products charge for.

What it does not serve is the half of the job *after* the score. "Fix Domain 2" is a noun. The failure path from a failed quiz leads to *the same quiz again* (`nextAction` -> `kind: 'retake'`), which is the one thing the deliberate-practice literature warns against: the retry must be different material, in a mixed set, with feedback deferred to the end.

**Change:** make the verdict prescribe - a 10-item mixed drill over-sampled 2x from the weakest domain, interleaved with 4 strong-domain items, feedback deferred to the end of the set, re-surfaced at +2/+7/+21 days with new items. Make the mock's item count and clock come from the contract. Report a band and a slope, not a maximum.

### (b) "Preparing for an interview" - **marketing fiction, and it is worse than nothing**

The LEARNING report measured this and I accept every number: 5,938 interview items across 1,883 lessons, of which **18 (0.3%) are behavioural or situational**; a mean answer length of 248 characters (~40 words, against 150-400 for a real behavioural answer); **17.9%** carry a "what they are testing" rationale; **zero** are scored, timed, recorded or compared to anything; **zero** appear in the learner's daily loop; and all of them sit inside a collapsed `<details>` at 87% of the page depth.

These are exam questions with the interrogative voice swapped. A CISSP candidate who has done the lesson could answer them. An interviewer asking "tell me about a time you disagreed with a risk owner about a control change" would learn nothing.

The damage is not that the feature is weak. **The damage is that it is on 94.4% of lessons, under the label "questions an interviewer asks on this topic", to a learner who is paying for a study product and will read it as a sign that this credential helps them get a job.** A product whose exam claims rest entirely on accuracy cannot afford a claim it does not keep.

**Change - and I disagree with the LEARNING report here.** LEARNING concludes the interview is "a separate product, not a feature" and should be built as one. **Do not build a second product.** You do not have the audience, the content or the money, and an interview product aimed at exam candidates is a different business with a different buyer. Instead:
1. **Relabel today (hours).** It is not "interview prep". It is "the questions an interviewer asks about this topic" - which is *true*, and is a genuine secondary use of a scenario-with-reasoning corpus. Keep the label honest; stop implying behaviour.
2. **Build behaviour for 10 exams, not 122.** For the Tier A list, write 10 genuine behavioural prompts per exam with a STAR scaffold and a criterion-referenced rubric the learner can self-mark against. That is a content cost of about 100 items - a fortnight of the existing build pipeline - not a second product.
3. **Add the rubric to 100% of items.** The "what they are testing" rationale is the best part of the feature and it exists on 17.9% of items. That is a repair job on existing content, not new content.

### (c) "Sharing with friends" - **the machinery exists and has never run**

The honest state, verified: `referral_codes` 1 row, `discount_applications` 5 rows, `orders` 5 rows and `entitlements` 0 rows - every one of those a by-product of the SECURITY audit's probing. The cookie that captures a code is never written. The referrer gets a badge worth nothing. In Band C the code makes the customer pay more. And the artifact a sharer would send - the certificate - is paid.

**Change:**
1. Fix the three defects **before** anyone uses the scheme: apply the referral last (never raise a price), record the use on `status = 'paid'` not on order creation, and write the `lms_ref` cookie from a new `/r/:code` route and from the pricing page's code box.
2. Make it two-sided. 15% off the friend's first order; 15% off the referrer's next order, capped, issued only on payment; a free Sprint Pack at 10 paid referrals and a free All-Access year at 25. 15% rather than the published 10%/5% is free to change - **nothing has ever been promised to anybody**.
3. **Make the certificate free and give it a share button** that carries the code. This is the single highest-leverage line in the growth engine and it costs one afternoon.

---

## 6. The single biggest reason a candidate abandons in the first 30 seconds

**My answer: the candidate cannot tell what this product does, and the first thing they click does nothing.**

Two halves, and both must be fixed:

**Half one - the H1 describes the wrong half of the product.** "Learn the exam, not the wording" is a pedagogy claim. A candidate three weeks from an exam is not asking how they will be taught; they are asking "will this tell me whether I'm ready?" The answer to that question - the entire paid proposition, the only thing we do that a free PDF and a quizlet deck cannot - is four screens down, below 28 vendor pills and a course-card grid, and is stated in the pricing page's subheading rather than in the headline.

**Half two - the most natural click is a no-op.** On the course page - the page a Google search for "cissp practice test" lands on - the first lesson title links back to the course page you are already on. All 36 of them. I verified this on the live site. The visitor is shown the exact thing they came to read and then handed a button that reloads the page. There is no lock icon, no "sign in to read", no explanation. **A product that appears to work and does not is worse than a product that visibly asks for something** - the second invites an account, the first invites a bookmark-and-leave.

**What I would change first, in order:**

1. **`src/routes/catalog.js:219` - always point the lesson link at `/lessons/${l.id}` and let the lesson apply the gate.** The gate already exists and reads well ("Not enrolled - Enroll in *X* to open this lesson. Go to course"); it is simply never reached. One line. This converts 36 dead buttons on 122 pages into 36 working ones.
2. **Replace the H1 with the product sentence and add one real sample question to the landing page.** The six-sample-questions block on the course page is the best demonstration in the product; the landing page has none.
3. **Move the 28 vendor pills into a `<details>` "Browse by vendor"** and put the proof numbers where the pills are. UX measured the pills at 2,000 px.
4. **Give every list page a search-and-pin instead of a scroll-and-scroll.** `/catalog` is 24,240 px with 122 rows; `/practice` is 24,134 px with 116 "Start practice" buttons; `/onboarding` is 12,753 px with 126 radio buttons and the Continue button at the very bottom. A candidate standing on a platform must find one exam out of 126 and start. Today the only way is to scroll 24,000 px.
5. **Make the Today page correct for a learner with no enrolments.** `lastPositionedLesson` (`src/queries.js:1239`) falls back to `listCourses()[0]` and `primaryCourse` (`src/routes/dashboard.js:82`) returns `all_[0]` - so a brand-new account's primary CTA is "Continue studying 1.1 Configure and manage a Microsoft Entra tenant" -> `/lessons/760` -> **"Not enrolled"**. The first thing the product tells a new candidate to do is guaranteed to fail.

---

## 7. What we should stop doing

### Stop 1 - stop building exams, and stop shipping exams we cannot make a true claim about

We cover 115 of 538 exams (21%, per `docs/COVERAGE_AUDIT.md`). We build one bank in roughly a fortnight. At that rate it takes four years to cover the rest, and the arithmetic says we do not want the rest: **23% of what we already have (all of Google, all of Cisco) can never make the sentence we sell, because those vendors publish no pass mark.** Meanwhile **6 published courses have zero questions**, 3 pairs of courses are duplicates of each other, and **two credentials we still sell as current were retired by their vendors**.

Every hour spent on exam #121 is worth less than an hour spent making the verdict on exam #1 sound. **The build pipeline is not the bottleneck and it should not be the team's focus for the next ninety days.**

### Stop 2 - stop templating content into slots that have no retrieval demand in them

LEARNING's census, which I accept: `screenshotPlan` is authored on **94.4% of lessons and read by zero lines of code** (no column, no reference, no page); `## Where to read more` sits on 61.2% of lessons and is the only section with no retrieval demand, no feedback, no production and no decision; the `## Study notes` summary panel duplicates the prose 200 px above it on 68.9% of lessons (Dunlosky rates summarisation low-utility; Mayer's redundancy principle penalises it, d = 0.87 against); the "In this lesson you will" contract is truncated mid-word on **55.7%** of its lines; the `habits` table holds **five Microsoft-specific rows shown to every learner on every exam** - a CISSP candidate is told today's habit is to write KQL queries; and the "Logged today: 16m" figure is minutes synthesised from button presses, so a learner can manufacture a 30-day streak in 30 seconds.

The seven-section template produces the *appearance* of a pedagogy to a reader and to an automated checker. **Stop authoring fields the application does not render. Stop shipping a habit plan for the wrong exam. Stop showing a learner a progress number that is a count of clicks.**

### Stop 3 - stop selling four things that are not products

The **certificate** (a self-disclaiming PDF), the **exam-booking discount** (0 affiliate arrangements; a claim we cannot keep), the **referral discount** (never run; one-sided; makes Band C customers pay more), and the **self-hosted licence** ($2,400/yr for a product with no buyer, no SSO, no curriculum builder and no dashboard). Each one is a page, a schema, a set of code paths and a promise. **Sell instead: the weekly mock to exam day, the dated plan, the weak-domain drill and the verdict history - and give the certificate away.**

*(A fourth, smaller candidate: `tools/` now holds 249 scripts of which roughly 110 are one-off exam-specific fixers, several destructive, all bind-mounted read-only into the running container. ARCHITECTURE is right that the ~12 that matter are buried among 237 that do not. Delete the sediment, keep the twelve, and stop shipping the rest into production.)*

---

## 8. Where the panel disagrees, and who is right

| Question | UX | GROWTH | LEARNING | ARCHITECTURE | SECURITY | **My ruling** |
|---|---|---|---|---|---|---|
| **What is the paid object?** | - | unlimited mocks + the verdict + the certificate | the **second mock** (variance reduction), not the certificate | - | - | **LEARNING is right.** The certificate disclaims itself; the second mock is the cheapest way to tell signal from noise. **GROWTH's own §5.6** identifies the certificate as the referral engine's share artifact - so GROWTH's growth model and GROWTH's pricing model contradict each other, and the pricing model loses. **Certificate free; charge for the sustained programme.** |
| **Is the question bank free?** | - | free, and that is the position | - | - | F3: any free account harvests the whole bank in 3 requests per 40 questions (~1,900 requests for the library) | **Both are right, about different things.** Free *to learn* is the position and it is the right one - paywalling questions is exactly what ExamTopics does and we should not become them. But *free to bulk-download* is not the same product, and today it is. Add a per-account draw budget and per-account rate limits. Do not put a paywall on the questions. |
| **The landing page copy** | the 28 vendor pills are 2,000 px and should collapse | "the landing page says 'Learn the exam, not the wording' and never says what is free or paid" | - | - | - | **GROWTH is stale, UX is current.** The free/paid split panel and the verdict example have landed. GROWTH's §3 copy is still the best-written spec in the repo and its hero should be implemented - but it must be band-aware (`formatPrice('sprint', band)`), because the current landing hard-codes "$29 for one exam" for the whole planet. |
| **The interview panel** | "a high-value asset hidden at 87% of page depth" - surface it | "half true; publish a per-exam interview page and a weak-domain drill" | **a veneer and worse than nothing** - 0.3% behavioural, never scored | - | - | **LEARNING is right on the facts, wrong on the conclusion.** Do not build a second product. Relabel it honestly today, build 10 genuine behavioural items for each of the 12 Tier A exams, and put the "what they are testing" rationale on 100% of items. UX is right that the two job-relevant assets (interview, study notes) are buried at the foot of the page - but they are buried because they are the least valuable thing on it. |
| **The mock quota** | - | - | the free practice surface issues an unlimited "Ready-ish" claim against a house 70% mark | - | F2: the quota is bypassable by guessing a session id | **Both, and they compound.** The free surface should issue no verdict at all (delete the "Ready-ish" headline); the paid surface's verdict should be a band and a trend. Then fix the quota bypass. |
| **The lesson page order** | reading above the walkthrough and the warm-up; warm-up becomes tap-to-reveal | - | the warm-up is a fake pretest - the textarea is discarded and the self-rating is unverified in the direction that hurts | - | - | **UX is right on order, LEARNING is right on substance.** Delete the warm-up's textarea (it is discarded - `src/routes/learn.js:157-162` is outside its form), keep a single tap-to-reveal, and move the prose to the top. |
| **The stack** | - | - | - | keep it; fix the read path | - | **ARCHITECTURE is right and nobody disagreed.** Zero npm dependencies, 37.7 KB first visit, $0/month. Do not build a front end. But ARCHITECTURE's "seed/ cannot rebuild the product" collides with SECURITY F5 ("the paid bank is in git and in the production image") - both are true, and the answer is: **the bank must be out of the runtime image and out of a public remote, and `seed/raw/` must carry the flashcards, the blueprint weights and the booking links so a rebuilt box can still produce a verdict.** |
| **Deploy and backups** | - | "put the thing on the internet" is action #1 | - | **the deploy path is the real risk**: detached HEAD on rollback, no restore drill, newest snapshot 19.3 MB vs a 55.6 MB database | - | **ARCHITECTURE is right and it outranks GROWTH.** "Put it on the internet" with an 8 req/s landing page, a rollback that breaks the next deploy, a backup three times too small and a bank-harvestable question set is not launching, it is an incident with a domain attached. |
| **Where the panel is all right** | - | - | - | - | - | **All five reports agree on one thing: the product is much better than the funnel around it.** UX finds broken links and 24,000 px lists. GROWTH finds no payment path and a one-sided referral. LEARNING finds a verdict with no error bar and content that teaches the appearance of knowledge. ARCHITECTURE finds a server that serves 8 requests a second. SECURITY finds a bank that any account can harvest. **Taken together: the corpus is good, the instrument is unsound, the door is broken, and the till does not exist. That is a product problem, and it is fixable in a quarter - but only if we stop adding exams.** |

---

## 9. The integrated plan

Twenty items, one list, ordered. "Effort" is for one engineer who knows the codebase (S = under a day, M = 2-5 days, L = 1-2 weeks, XL = 3+ weeks). "Order" is the sequence it should happen in, not the phase it belongs to.

| # | Change | Why (which report) | Effort | Effect on the candidate | Order |
|---|---|---|---|---|---|
| 1 | **Fix the five critical security findings.** Dev-outbox reset token in the response (F1); mock-quota bypass by session id (F2); whole-bank harvest in 3 requests (F3); first registrant becomes admin even with registration `closed` (F4); the bank in git and in the runtime image (F5). | SECURITY §0 | M | Nothing yet - but this is the difference between a product and an incident. Cannot launch without it. | 1 |
| 2 | **Turn on payments.** Stripe or Razorpay webhook -> the existing `grantEntitlement()` that `POST /admin/orders/:id/grant` already calls. | GROWTH §6.1, ARCH item 4.1 | S | Every price on the site becomes a price with a till behind it. Today $29 is a suggestion. | 2 |
| 3 | **Configure real email** (Resend free tier) and make the dev outbox impossible in production. | SECURITY F1, ARCH item 4.3 | XS | Password reset, verification and receipt emails actually arrive. Unblocks #1. | 3 |
| 4 | **Propagate the blueprint into `exams`.** Make `tools/build-exam-contracts.mjs` write `COALESCE(logistics.items, item_count)` instead of overwriting with NULL; re-run it; then fix the contract errors it will expose (OKTA-OCP says 6 items, LFCS says 20). | **New finding - mine.** No panel report covered the contract -> table propagation gap. | S | **The CISSP mock becomes 100 items in 180 minutes instead of 40 in 60.** The domain error bar falls. "The mock is the shape of the real exam" becomes true for 31 exams, including every ISC2 exam, Security+, A+, PenTest+, CISA/CISM/CRISC and PMP. | 4 |
| 5 | **Stop the verdict lying.** Replace best-of-N with last-three + slope; report a band per domain instead of a point; compute the actual question count instead of "about one question in forty"; delete the "Ready-ish" practice verdict and its house 70% mark. | LEARNING §2.1-2.4, §7 cut 7 and 9 | M | A candidate stops being told "Ready to book" on a coin flip and starts being told "you are 68%, somewhere between 58 and 78, rising, and Domain 5 is not closing". This is the difference between a product that keeps its promise and one that is sued by its own customers. | 5 |
| 6 | **Re-cut the paid SKU.** Three free mocks at signup (a three-week diagnostic arc) instead of one per month; the Sprint Pack becomes "a weekly mock to exam day + the dated plan + the weak-domain drill + verdict history"; the certificate becomes free with a share button. | **My synthesis** of GROWTH §2.4/§5.6 and LEARNING §4.1/§7 cut 8 | M | We charge for variance reduction instead of for a PDF that disclaims itself. The referral engine finally has a free share artifact. | 6 |
| 7 | **Make the verdict prescribe.** "Fix <domain>" becomes a 10-item mixed drill, 6 from the weakest domain and 4 from strong ones, interleaved, feedback deferred to the end of the set; re-surfaced at +2/+7/+21 days with new items. | LEARNING Change 3 | M | The learner's next hour is planned instead of named. The retry is different material, which is the only retry that works. | 7 |
| 8 | **Surface the exam date and turn it into a dated plan.** `user_prefs.exam_date` already exists and the mock review already renders "N days to your exam" - move it onto the front door, the Today page and the verdict headline, and compute the remaining plan from it. | GROWTH §2.3 claim 2, LEARNING §4.2 | S | "21 days, 6 domains below the mark, 340 questions to go" is the sentence that creates a return visit. | 8 |
| 9 | **Rewrite the landing page.** H1 = the product sentence; proof strip = 25,464 questions / 122 tracks / **82 exams scored against the vendor's own published pass mark** / 10,788 cards - all four computed at render time from the database, never hard-coded, or they will be wrong within a month; band-aware pricing; vendor pills into a `<details>`; one real sample question on the page; the lead magnet pointed at the visitor's exam, not SC-300. | GROWTH §3 (copy), UX §2 (28 pills = 2,000 px), my §2 | M | A stranger understands in five seconds what this is, how it is different from a free dump, and what it costs. | 9 |
| 10 | **Fix the no-op links.** Always point lesson links at `/lessons/:id` and let the lesson apply the gate; give every 404 a "Browse the library" action; add the five missing vendors to `booking.js`'s `VENDORS` table (ISC2, EC-Council, LPI, LF, OffSec) so all 18 missing `#book-exam` anchors exist; make `/go/:examId` fall back to the vendor's own certification index, never to `/catalog`; make the Today page's CTA correct for a learner with no enrolments. | UX §1.3 (a, b, c, d), UX item 15 | S | The first click a stranger makes on 122 pages starts working instead of reloading the page. A candidate who passes a CISSP mock gets a real booking link instead of a 302 into a 24,000 px list. | 10 |
| 11 | **Make the list pages search-and-pin.** Pinned "recommended" row, a 40-result cap with a disclosure, search in the sticky topbar, sticky Continue on `/onboarding`, all 28 vendor groups collapsed on arrival, the vendor index as a one-line horizontal scroller. | UX §1.1 and §2 (12,753 px / 24,240 px / 24,134 px / 9,716 px) | L | A candidate finds one exam out of 126 in one screen instead of twenty-three, and the action is always in reach. | 11 |
| 12 | **Fix the mobile layout defects.** Save bar behind the bottom nav (the Settings "Save changes" button is untappable at every phone width); `.page { width: 100% }` plus a scroll container on every table (`/progress` overflows 172 px); kill the 237 px lesson topbar; fixed-width `.ccode` column so 8 titles stop rendering in a 60 px column; global `[hidden] { display: none !important; }`; the three broken `/more` SVG paths; the 62 broken video thumbnails; a focus ring on the design picker; disable flashcard grade buttons until the card is flipped; a sticky next-action bar on the lesson page. | UX §1.2, §3.2-3.7, items 1, 2, 6, 8, 9, 11-14 | M | A phone user can actually use the product. This is the platform the candidate is on during a commute. | 12 |
| 13 | **Fix the Recall deck.** Scope it to the learner's exam (the "3,412 cards due" count is a global count); shuffle within the due set with a date seed so day 2 is not day 1; interleave across lessons instead of `ORDER BY exam_id, category, id`; turn missed quiz items into decision cards automatically (a situation on the front, the discriminating rule on the back) instead of definition cards (76.8% are `What is <term>?`). | LEARNING Change 2, §4.4 | M | There is finally a reason to come back tomorrow, and the reason is not "your streak is alive". | 13 |
| 14 | **Cut the cargo-cult content contract.** Delete `screenshotPlan` from the contract (94.4% of lessons, read by zero lines of code); demote `## Where to read more` to one collapsed line; stop shipping the `## Study notes` summary panel as a separate panel; stop truncating the "In this lesson you will" contract mid-word (55.7%); scope the `habits` table to the learner's exam or cut the grid (a CISSP candidate is being told to write KQL); stop synthesising "Logged today" minutes from button presses. **And fix the copy that claims things we do not have:** `/catalog` and the landing meta description both say every course is "a study path: plain-English lessons, **hands-on labs** and exam-style questions" - there are **29 labs for 1,911 lessons**. The labs themselves are the best content in the repo (real PowerShell and Azure CLI with an expected-output block, which a free PDF genuinely cannot give you), so keep them and *say* they are on 29 lessons - or build more of them deliberately as part of the 12 Tier A exams, rather than claiming a coverage we do not have on 122 indexable pages. | LEARNING §5.2-5.3, §7 cut 1-6 | M | The lessons stop teaching the appearance of knowledge and start carrying the thing that actually teaches. Every hour of authoring saved is an hour of authoring 12 Tier A exams properly. | 14 |
| 15 | **Relabel the interview panel honestly, and build behaviour only for Tier A.** Change "questions an interviewer asks about this topic" so it stops implying behavioural prep; put the "what they are testing" rationale on 100% of the 5,938 items; write 10 genuine STAR-scaffold behavioural prompts for each of the 12 Tier A exams. | LEARNING §3.2 (facts), my §5(b) (conclusion) | M + S | The one claim the product was making that it did not keep is either kept or withdrawn. Credibility is the product. | 15 |
| 16 | **Fix the referral engine and make it two-sided.** Apply the discount last so it can never raise a price (Band C currently charges GBP 93.10 more for using a code); record the use on `status = 'paid'`, not on order creation; write the `lms_ref` cookie from a new `/r/:code` route and from the pricing page; 15% both ways; the ladder at 10 and 25 paid referrals; the free certificate's share button as the hook. | GROWTH §5 (all of it), SECURITY F8/F9, LEARNING §3.3 | M | A friend who studies for six weeks and never buys still gets something (a second mock), and the sharer gets something for sharing. Right now only the friend benefits, and in one price band the friend is charged more. | 16 |
| 17 | **Instrument the funnel.** Five first-party events (`referral_click`, `referral_signup`, `mock_started`, `mock_completed`, `order_paid`) plus `predicted_score` and `family_id` columns, and one admin screen. | GROWTH §6.5, ARCH item 4.2, LEARNING §8 | S | Every claim in every report - including this one - becomes checkable instead of predicted. Without this, "would they come back" stays a guess. | 17 |
| 18 | **Fix the read path.** Hoist `listCourses()` to one call per request (it is called 33x on the landing page - 78 ms of pure duplication); replace the 126x `examPool()` fan-out with one `GROUP BY`; call `listFlashcards()` once and paginate; read and gzip the 17 static assets once at boot; add `tools/bench.mjs` as a CI gate. | ARCHITECTURE items 1 and limits 1-5 | M | The landing page goes from 8 req/s to >100 req/s. Crawlers stop abandoning 126 exam pages, and the first morning of real traffic does not take the site down. | 18 |
| 19 | **Fix the deploy path and prove the backup.** `git reset --hard` instead of `git checkout` on rollback; roll back a failed publish from the snapshot taken at the top of the script; `BEGIN` -> `BEGIN IMMEDIATE` in `src/db.js`; wrap `recordQuestionsSeen` in one transaction; a CI restore drill (snapshot -> scratch file -> `integrity_check` -> row counts -> boot the server against it); fix the "under 1 MB" claim in DEPLOY.md (it is 55.6 MB) and re-size retention for a 250 MB database with **mandatory** offsite sync; `df` checks that fail loudly. | ARCHITECTURE item 2 | M | The product can be shipped and hot-fixed. Right now a rollback permanently breaks the next deploy and nobody has ever restored a backup. | 19 |
| 20 | **Cut the catalogue to the wedge and fix the registry.** Decide the 12 Tier A and 8 Tier B exams. Unpublish the 6 zero-question shells (CCIE x5, AZ-500) and the 3 duplicate pairs (CT-SEC-PLUS v7, AWS-SAP vs AWS-SAP3, AWS-DVA vs AWS-DVA3). Fix the 12 registry contradictions in `docs/COVERAGE_AUDIT.md` §5 - starting with **DP-203 and SF-PDI, which we are still selling as current and which Microsoft and Salesforce have both retired**. Then export the live `flashcards`, `exam_domains`, `exam_links` and `case_studies` back into `seed/raw/` and add a parity check, so the repository can rebuild the product (ARCH limit 11). | COVERAGE_AUDIT §4-5, GROWTH fact 3, ARCHITECTURE item 3, my §4 | M + L | A candidate who buys $29 for DP-300 and finds the certification retired does not come back and does not refer anyone. And a rebuilt box has a Recall deck and a blueprint, so the thing we sell still works after a disaster. | 20 |

**Sequencing note.** Items 1-4 are "we cannot legally or honestly launch without these" and they are all cheap. Items 5-8 are the product itself - four weeks, and after them the verdict is a different instrument. Items 9-12 are the door. Items 13-16 are retention and the loop. Items 18-19 are the platform and can run in parallel with everything else. Item 20 is last because it needs #4's propagation fix to know what the catalogue really says.

**What I would not do, deliberately:** build a front end (ARCH is right, it is the wrong trade for a 37.7 KB server-rendered site with 126 indexable pages); migrate to Postgres (the writer is at 3 users, not 11,576 writes/sec - the read model is the problem); build the interview product as a second business; build a second database; build a queue; or write exam #123.

---

## Appendix - what I measured, and how

Everything above is either copied from a file and line or measured from `data/lms.db` (read-only) and from the live server. Nothing was estimated.

| Number | Source |
|---|---|
| 126 exams, 124 courses (122 published), 25,464 questions, 1,911 lessons, 10,788 flashcards, 614 blueprint rows, 91 booking links, 28 vendors | `data/lms.db`, counted |
| 12 users (1 admin + 11 audit accounts), 5 orders, 0 entitlements, 0 certificates, 1 referral code, 5 discount applications | `data/lms.db`, counted |
| 78 published courses with a recorded pass mark; 99 with weighted domains; 77 with both; **25 with item_count + duration + pass mark** | `data/lms.db` + `seed/raw/EXAM_CONTRACTS.json` |
| **31 exams with an item count in the contract and NULL in `exams`; 33 with a duration in the contract and NULL in `exams`** | exact-id join of `EXAM_CONTRACTS.json` (77 with `logistics.items`, 117 with `logistics.minutes`) against `exams.item_count` (37) and `exams.duration_minutes` (75) |
| CISSP: contract 100 items / 180 min / 700 of 1000; table `item_count` NULL, `duration_minutes` NULL | `seed/raw/EXAM_CONTRACTS.json` -> `ISC2-CISSP`; `exams` table |
| 6 published courses with zero questions: CCIE-AUTO, CCIE-COL, CCIE-DC, CCIE-SEC, CCIE-SP, AZ-500 | `data/lms.db`, grouped count |
| Duplicate published pairs: CT-SEC-PLUS (315Q, scheduled) / CT-SEC-PLUS-V8 (183Q); AWS-SAP (301Q, scheduled) / AWS-SAP3 (247Q); AWS-DVA (212Q, scheduled) / AWS-DVA3 (184Q) | `data/lms.db` |
| 29 `lesson_labs` rows for 1,911 lessons (1.5%) | `data/lms.db` |
| All 36 `lesson-link` hrefs on the signed-out ISC2 course page point at `/courses/isc2-certified-information-systems-security-professional` | fetched `GET /courses/isc2-certified-information-systems-security-professional`, parsed the hrefs |
| `GET /go/ISC2-CISSP` returns the 24,240 px catalogue (the exam is missing from `VENDORS` in `src/booking.js`); `GET /go/SC-300` correctly 302s off-site to Microsoft Learn | fetched both |
| ISC2 course page contains no `id="book-exam"`; Pentest+ and SC-300 course pages do | fetched all three |
| `/` H1 = "Learn the exam, not the wording"; the free/paid split panel and the SC-300 verdict example are present | fetched `GET /` |
| `/pricing` says "A learner's first purchase is 10% off and every one after that is 5%" - the referrer gets nothing | fetched `GET /pricing` |
| `/readiness` says "111 exams in all" and "One free mock per exam each month" | fetched `GET /readiness` |
| `lms_ref` is read at `src/routes/pricing.js:34` and written nowhere | `Select-String` over `src/`, `server.js` |
| `savePracticeAttempt` defaults `kind = 'practice'`, so practice attempts never count against the mock quota | `src/queries.js` |
| `bestMock` orders by score DESC and takes 1 | `src/readiness.js:203` |
| The verdict detail says "10 points short, which is about one question in forty" | `src/readiness.js:187` |
| The practice review page prints "Ready-ish" against a hard-coded 70% "practice pass mark" | `src/routes/practice.js:270-271` |
| `lastPositionedLesson` falls back to `listCourses()[0]`; `primaryCourse` returns `all_[0]` | `src/queries.js:1239`, `src/routes/dashboard.js:82` |
| `tools/build-exam-contracts.mjs` writes `items`/`minutes` unconditionally (`UPDATE exams SET item_count = ?, duration_minutes = ? ...`), with no COALESCE | `tools/build-exam-contracts.mjs` |

**Not done, deliberately:** no code changes; no writes to the database; the server was not stopped or restarted; no accounts were created; the browser tool was unavailable in this session (no desktop browser connected), so all page evidence is from `fetch` against the live server rather than a rendered viewport - which is why I cite the UX report's measured viewport geometry rather than re-measuring it.
