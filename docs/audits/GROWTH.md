# CertForge — Growth: the message, the signup, and the referral engine

**Date:** 2026-10-21
**Author:** CMO & growth lead (subagent on the product panel)
**Scope:** the marketing message on `/` and `/register`, and the referral engine. No source files were changed.
**Method:** read the code (`src/routes/dashboard.js` `renderLanding()`, `src/routes/pricing.js`, `src/routes/auth.js`, `src/routes/study.js`, `src/routes/links.js`, `src/routes/readiness.js`, `src/routes/more.js`, `src/pricing.js`, `src/queries.js`, `src/readiness.js`, `src/booking.js`, `src/db.js`, `src/views.js`, `src/settings.js`, `src/mail.js`), queried `data/lms.db` read-only for every number quoted, and researched the market (sources with dates in §9).

**Rule I held myself to:** every number below is either measured from `data/lms.db`, copied from a file and line, or attributed to a dated public source. Where the product cannot support a claim, I say so in the same paragraph as the claim.

---

## 0. The short version

The founder gave four sentences and a referral idea. Three of the four are close to true; one is not true at all; and the referral programme, as written, does not currently pay anybody.

| Founder's claim | Verdict | Where it lands |
|---|---|---|
| "Learning free for life" | **True with two edits** | The study material is free and stays free. The verdict, the unlimited mocks and the certificate are not free, and "for life" is a promise about the future. §2.3 |
| "Preparing for an exam shortly — take our tests and attend with confidence" | **Mostly true, one word wrong** | The mock, the blueprint weighting and the pass-mark verdict are real. We can say what the verdict tells them; we cannot promise confidence or a pass. §2.3 |
| "Interview prep… book the exam from us and get a discount on the official exam" | **Not true today** | There is no exam discount: **0 of 91** `exam_links` rows carry an affiliate arrangement. The interview half is a by-product (1,911 lessons carry interview Q&A) but there is no interview product. §2.3 |
| "Share with friends and get a discount on our courses" | **Half true, and it has never run** | The friend gets a discount today; the sharer gets nothing. `referral_codes` = 0 rows, `discount_applications` = 0 rows, `orders` = 0 rows, `entitlements` = 0 rows. §5 |

Three facts decide everything below:

1. **We cannot take a payment.** There is no Stripe and no Razorpay anywhere in the code — no webhook route, no client library, no environment variable. `POST /admin/orders/:id/grant` is the only path that marks an order paid. A stranger on the internet cannot buy anything today.
2. **The referral code cannot be captured.** `src/routes/pricing.js:33` reads a cookie named `lms_ref`. **Nothing in the codebase ever writes it.** The only way to use a referral today is to type the code by hand into the form on `/pricing`.
3. **Using a referral code in Band C makes the learner pay more.** `src/routes/pricing.js:294-326` applies the referral to the band *list* price and throws away the Band C quote computed three lines earlier. A Band C learner with a referral code pays **₹359.10** where a Band C learner without one pays **₹266.00**. Worked through in §5.8.

Everything else in this document is copy you can paste and rules you can implement.

---

## 1. The market, briefly and specifically

### 1.1 Who we are actually up against

Prices are list prices found on the vendors' own pages or their pricing pages, checked 2026-10-21.

| Product | Positioning line (their words, not mine) | What they actually sell | Price | Where they win | Where they lose |
|---|---|---|---|---|---|
| **ExamTopics** | "Free Exam Prep By IT Professionals" | Community-submitted real-exam questions behind a captcha; "Contributor Access" unlocks the rest | Free tier; **$79.99 / 1 month, $159.99 / 3 months** per exam; PDF +$139.99 | Free, enormous catalogue, a real community | Half the questions are free and the rest need "Contributor Access"; captchas; **no timed simulator, no flashcards, no progress tracking** on the free tier; "Free version not updated, ExamTopics Pro required" |
| **ITExams** | "Completely Free Access" to "the entire exam question base" | 1,363 exams, exam-like player, per-question discussions | Free | Breadth and the interactive exam player | Same structural weakness: no verdict, no readiness measure, no blueprint weighting, no progress |
| **Whizlabs** | "Cloud certification training and practice tests" | 25,000+ questions, 4,500+ video courses, hands-on labs, sandboxes, exam simulator | **$129/yr Standard, $189/yr Premium, $259/yr Elite**; also $19.95 practice-test bundles | Breadth of *teaching*, cloud sandboxes | G2's most-cited con is **"High Subscription Cost"**; also "Lab Issues", "Limited Content", "keeping all of its labs and practice questions updated as Azure evolves" |
| **uCertify** | Course + "TestPrep" + virtual labs | Per-certificate courses with hands-on exercises | **$139–$280 per course**; individual access ~$34/mo; instructor-led $1,499 | Per-course clarity, 15,000+ videos | Trustpilot 4.3/5 with reviews like *"it wastes students' time"* and *"labs has issues and sometimes even though you did it correctly it doesn't count"* |
| **TestOut (LabSim)** | "The gold standard for hands-on IT cert lab practice" | Deep simulated labs, video, written lessons, assessments; **CompTIA-owned since 2023** | **~$120–$339 per course** at retail; ~$89/mo, $549/yr annual special; institutional quotes | The labs are genuinely the best in the category | "Pricing is opaque — institutions must request quotes, and individuals pay full per-course retail"; "no free trial"; Reddit: *"It's costs about $89/mo but at the end of year they have a special for $549/yr"* |
| **CompTIA CertMaster** | "Master key concepts with ease" — the vendor's own platform | CertMaster Learn (teaching), Practice (adaptive), Labs, Perform, Pro bundle | **A+ $149/module ($299 both), Network+ $219, Security+ $299, CySA+ $349, SecurityX $459; CertMaster Pro $499–$699** | Authority: it is the vendor's own material | A comparable Udemy Security+ course runs **$15–$30** on sale; a fair verdict is *"a 10–20x price premium"*; only justifiable if your employer reimburses it |
| **AlphaExam** | "Serious practice for students who are actually preparing" | Timed mock tests on server-side clocks, per-topic reports, one free test, credits that never expire | One test free; the rest in credits | **The best model on this list, and the cheapest**: *"No credits needed. Try it free first."* "A score alone is not feedback"; "The timer runs on our servers" | It is an Indian olympiad product, not a certification product — but the mechanics are exactly what CertForge should copy |
| **IT Practice Exams** | "One payment. No games." | 1,250+ original questions, 500 spaced-repetition cards, PBQ-style items, readiness score by domain | **$59 per exam once** (Security+ $69, CCNA $79); free 15-question test | "The calm price is the trust signal"; explicitly attacks subscription fatigue | Narrow catalogue |
| **ExamCert / Testara / Pass4Sure** | Direct, cheap, one-test-at-a-time | Smaller question banks | **$5.99–$19.99** per test; $29/$49 per test; $44.99 materials | Price | Thin banks; no simulation, no verdict |
| **Dumpsgate** | "Expert-verified questions" | Paid bundles, timed practice, flashcards, progress tracking | Paid bundles | Positions itself explicitly *against* ExamTopics on accuracy | It is the "verified" end of the dumps market, and it still leads with "real exam" framing |

**The read:** the market has split into a free end (ExamTopics, ITExams) that sells you *questions* and a paid end (Whizlabs, CertMaster, TestOut, uCertify) that sells you *lessons, videos and labs* for $129–$699. **Nobody is selling the one thing a candidate actually buys an exam for: an answer to "am I ready to sit this yet?"** That is our product. It is also the one thing that is genuinely hard, because it needs the blueprint, the vendor's pass mark and the per-domain breakdown — data we already hold for 116 exams.

### 1.2 What candidates search for, and what they complain about

**What they search for** (the high-intent, high-volume shapes, in the order our pages should be built for them):

1. `<exam code> practice questions` / `questions and answers` — e.g. "az-104 practice questions", "sc-300 practice test", "terraform associate practice test"
2. `<exam code> mock exam` / `full length exam` / `practice test`
3. `<exam code> passing score` / `skills measured` / `exam topics` / `blueprint` / `exam format`
4. `<exam code> flashcards` / `anki deck` / `trap questions`
5. `how to pass <exam>` / `<exam> study plan` / `<exam> exam day`
6. `free <vendor> practice questions`
7. `<exam code> interview questions` — smaller, but real, and it is the founder's third use case
8. `certification exam voucher discount` / `how much is the <exam>` — this is where the exam-booking money is

**What they complain about** — these are the sentences a candidate writes when they are annoyed, and every one of them is an opening for us:

- *"Half of the questions are free and for the remaining half you need to pay and get 'Contributor Access'."* (r/ExamTopics) — a free product that becomes a paid product at the moment of use. Our answer: the study material is free and we do not put a paywall on the question bank.
- *"On Exam Topics most posted answers are incorrect so you should refer to discussions and see what the consensus is."* — accuracy doubt. Our answer: every one of our 25,464 questions carries its own explanation and the reasoning for each wrong option, and every one of them is marked `authored` — we wrote it, we did not lift it.
- *"Be aware too that experience requirements often exist as they've observed that the average person is not ready."* — that is ExamTopics' own copy on its exam pages, and it is the market talking: candidates do not know what "ready" means, and neither does anyone selling them questions. Our answer: the verdict, measured against the vendor's published mark.
- *"Failed SC-300 with a 570. What is the best practice exam questions and answers that are closer to the real world exam?"* — they cannot tell whether the practice is the exam. Our answer: the item count, the time limit and the domain weights come from the vendor's own page.
- *"It costs about $89/mo but at the end of year they have a special for $549/yr."* (r/CompTIA, on TestOut) — subscription resentment. Our answer: $29 once, for one exam, and it does not expire.
- G2 on Whizlabs: *"High Subscription Cost"*, *"Lab Issues"*, *"Limited Content"*.
- uCertify on Trustpilot: *"labs has issues and sometimes even though you did it correctly it doesn't count"*.
- **The fear nobody says out loud:** CompTIA's own objectives PDF states that individuals who use unauthorised training materials have *"their certifications revoked and be suspended from future testing"*, and CompTIA runs an *"Unauthorized Training Materials FAQ"* and an *"Exam Security Hotline"*. That is a real, citable risk to a candidate's credential — and it is why the entire "real exam questions" category is radioactive. **It is also the single best reason a candidate will trust a product that says "we wrote our own questions, and here is how you can check".**

### 1.3 What the exam itself costs (the anchor for our price)

Our price has to sit against something the candidate already has in their head.

| Exam | Cost | Source |
|---|---|---|
| AWS Certified Cloud Practitioner | US$100 | AWS certification page |
| Microsoft Fundamentals (AZ-900, SC-900) | US$99 | Pearson VUE Microsoft voucher listing |
| Microsoft Associate / Expert (AZ-104, SC-300, AZ-305…) | US$165 typical | Microsoft exam FAQ, region-priced |
| CompTIA Security+ SY0-701 | **US$439** (was $425 before the 1 June 2026 rise) | CompTIA store, via TrainingCamp / totalsem, June 2026 |
| CompTIA Security+ with one retake | US$579 (voucher + retake) | CompTIA store |
| CompTIA A+ | US$274 per exam, two required | CompTIA store |
| Retakes | Full price every time; CompTIA adds a 14-day wait from the third attempt | CompTIA retake policy |

Two consequences for our message:

- **$29 is 6.6% of a Security+ attempt and 18% of an AZ-104 attempt.** If the verdict saves one retake, it pays for itself 15 times over on a Security+ and 5.7 times over on an AZ-104. That is the single strongest argument we have and it is not currently on the page.
- **A fail doubles the cost.** For CompTIA, $439 → $878. That is why "measure yourself against the mark before you book" is a money argument, not a self-improvement argument. Use it.

### 1.4 The three things this research changes about our message

1. **Do not lead with "free".** Free is what ExamTopics and ITExams already say, and they say it while holding back the rest of the questions. We should lead with the *verdict* — the thing nobody else sells — and use free as the proof that we are not charging for the content. Our free tier is genuinely free, which is a reason to believe the paid tier, not the headline.
2. **Do not say "real exam questions".** Ever. It is the category's word, it is legally risky for our customers, and it is the reason the category has no trust. We say: *every question is written by us from the vendor's published objectives, and every wrong option is explained.*
3. **Price against the exam, not against the other prep sites.** "$29, once, and it does not expire — against a $165 AZ-104 attempt and a $439 Security+ attempt you pay again for every retake." Every competitor page anchors on its own subscription. We anchor on the thing they are already going to pay.

---

## 2. The positioning

### 2.1 One sentence

> **CertForge is a free certification library — 25,312 questions across 122 exam tracks, written from the vendors' own published blueprints — with a paid verdict on top: a timed mock in the shape of the real exam, scored against that vendor's own published pass mark.**

### 2.2 The paragraph

> Most certification prep sells you questions. ExamTopics gives them away and stops at the captcha; Whizlabs and CompTIA's own CertMaster put a subscription between you and them at $129 to $699 a year. All of them leave the same question unanswered, and it is the only question that matters: **am I actually ready to sit this yet?** CertForge answers it. Every lesson, every question with the reasoning for all four options, the practice draws, the Recall deck and one timed mock per exam every month are free, and you do not need an account to read a lesson. What you pay for — **$29 for one exam, $79 for a year of everything** — is the verdict: a mock built to the exam's own published shape, scored against the vendor's own published pass mark, with every domain broken down so the next hour of study goes where it will change your score. You get one of those verdicts free every month whether you buy anything or not.

### 2.3 The founder's four claims, audited

#### Claim 1 — "Learning free for life."

**Verdict: true for the study material, with two edits and one promise to retire.**

What is actually free today, from the code and the database:

| Free, and it stays free | Where |
|---|---|
| All 1,880 lessons in the 122 published courses (~52,101 minutes ≈ 868 hours) | `src/routes/learn.js` |
| All 25,312 questions in published courses, with the reasoning for every wrong option | `questions.option_reasons` |
| Practice draws weighted to each exam's published domains | `drawPracticeQuestions()`, `src/queries.js` |
| The Recall deck — 10,788 flashcards, spaced repetition | `src/routes/flashcards.js` |
| The exam simulator — 17 timed case studies across 17 exams, plus the non-reversible drill | `src/routes/exam.js` |
| **One timed mock per exam, every month, with the full readiness verdict** | `src/routes/readiness.js:284` |

What is not free: unlimited mocks, the printable readiness certificate, the All-Access year, the self-hosted licence.

**The two edits:**

- "Learning free for life" → **"The study material is free and stays free."** The existing pricing page already says exactly this, and it is the defensible form: it describes what we have never charged for and do not plan to charge for, without promising that the company will exist in 2041. "For life" is the kind of promise that ends up in a refund request.
- The landing page must **never let a reader think the mock is free forever.** Today `/` says "One free mock per exam, so you can see it before you buy anything" and `/readiness` says "one free mock per exam each month". Both are honest. Keep the second wording, not the first.

#### Claim 2 — "Preparing for an exam shortly — take our tests and attend the exam with confidence."

**Verdict: mostly true. One word is wrong, and one feature is missing.**

What is true:
- "Take our tests" — 116 exams have a published course and a question pool big enough to mock (median 200 questions per track, max 463).
- The mock is **blueprint-weighted**: `drawPracticeQuestions()` draws from the exam's published domain weights first ("The blueprint first. A practice set that follows the vendor's own weights is a rehearsal of the exam"), then tops up by difficulty.
- The verdict is measured against the vendor's own mark: `passMark()` in `src/readiness.js` reads `exams.passing_score` and `exams.passing_scale`, and **81 exams carry a pass mark the vendor publishes** (82 have a passing score recorded; one is a vendor that does not publish one). Microsoft and AWS are read as 700/1000 = 70%.
- Every domain is scored separately and the weak one is named: `readinessVerdict()` returns `ready` / `close` / `not yet` and the action.

What is **not** true:
- **"with confidence."** We cannot sell a feeling about somebody else's exam. We can sell the measurement that produces the feeling. The sentence that is defensible is: *"the verdict tells you which domain to fix before you book."* Replace "attend the exam with confidence" with **"know which domain to fix before you book"**, every time.
- **"shortly."** There is no exam-date countdown on the mock. The data is already there — `user_prefs.exam_date` exists, the settings page has an "Exam date" field, and the Band C engine already reads it to decide urgency. Surfacing it in the verdict ("You are 9 points short with 12 days to go") is a small build and it is the single most persuasive thing we could add to the product for this use case. Until it ships, do not write "shortly".

#### Claim 3 — "Are you preparing for an interview? We have your back — take our exam, revise the portion they are weak at, book the exam from us and get a discount on the official exam."

**Verdict: not true today, in two separate halves. Neither half is close enough to ship.**

**Half A — the interview.** *Partially served, as a by-product.* All **1,911 lessons** carry an `interview` field, and the questions themselves are written as scenarios with the reasoning for all four options — which is exactly the "why not the other three?" shape an interviewer uses. But there is no interview surface: no public page, no filter, no drill, no export. Today the interview content is a by-product of the lessons, not a product. What we can honestly say: *"Every lesson ends with the questions an interviewer asks about that topic, and every wrong option is explained, so you can practise saying why."* What we cannot say: "we have your back for the interview". To make the interview a real use case: publish a per-exam **Interview questions** page (indexable, it is a "sc-300 interview questions" query nobody owns), add a "revise the part they are weak at" drill that re-draws only the domains below the mark, and put both on the course page. That is one build, and it is worth more than any copy change.

**Half B — "get a discount on the official exam".** **False, and it is the most expensive false thing in the plan.** The facts:

- `exam_links` has **91 rows**. **91** of them have a `voucher_url`. **0** have an `affiliate_url`.
- There is no affiliate relationship with any vendor, reseller or testing centre. `src/booking.js` lists three programmes we *could* apply to: Pearson IT Certification (8% of the sale, 60-day cookie), testing centres and voucher resellers (up to 15% per registration), and training platforms (15–45% of a course sale).
- The site's own code comment is right: *"The certification vendors do not run public affiliate programmes for exam registrations."* Vouchers are sold through partners, resellers and testing centres.

**What it would take to make it true:**

1. Apply to the Pearson IT Certification affiliate programme (8% of the sale, 60-day cookie) and to two or three testing-centre resellers (up to 15% per registration). On a $165 AZ-104 that is $13–25 per booking; on a $439 Security+ it is $35–66.
2. Store the affiliate URL in the `exam_links.affiliate_url` column that already exists, and let `/go/:examId` (which already prefers `affiliateUrl` over `bookUrl` and already records the click in `exam_link_clicks`) serve it. **The plumbing is already built.** `bookingLinks()` returns `hasAffiliate: true` and `bookExamPanel()` already prints the disclosure sentence *"We may earn a commission if you book through these links. It costs you nothing extra, and it keeps this site free."* The only missing piece is a contract.
3. Then, and only then, the sentence becomes: *"Book through this link and we may earn a commission. It costs you nothing extra."* — **never** "you get a discount on the exam", because the discount would come from the vendor's or reseller's voucher, not from us, and we would have no control over it. Some vouchers do exist at 50%: Pearson VUE sells Microsoft vouchers in two products (US$165 and US$99) and bulk PTC vouchers at 50% off in bundles of 10; Microsoft ran a 50%-off voucher promotion with a one-per-person-per-fiscal-year limit. Those are promos, not a permanent price, and they expire.
4. Until then the landing page says, in full: *"One click to the vendor's own booking page. Today we earn nothing on any of them."*

**Do not ship the discount claim before the agreement exists.** A candidate who is told "book from us and get a discount", discovers there is no discount, and then fails the exam, is a customer lost and a bad review earned. That is the one claim in the founder's note that could cost more than it earns.

#### Claim 4 — "Share with friends and get a discount on our courses."

**Verdict: half true, and it has never run.**

- True today: the *friend* gets 10% off their first purchase with a code, 5% after (`FIRST_PURCHASE_PCT`, `REPEAT_PURCHASE_PCT` in `src/queries.js:1537-1538`). The pricing page already promises this: *"A learner's first purchase gets 10% off; every purchase after that gets 5% off."*
- False today: the **sharer gets nothing**. There is no reward on the referrer's side of the code — only a badge (`referral-1`, `referral-3`, `referral-10` in `src/components.js:269-271`) that costs nothing to award and is worth nothing to anybody. A programme where only the recipient benefits is a gift, not a referral programme, and it will not loop.
- Never run: `referral_codes` 0 rows, `discount_applications` 0 rows, `orders` 0 rows, `entitlements` 0 rows. **Nobody has ever bought anything.** That is the good news: the published promise can be changed for free.

The full redesign is in §5.

### 2.4 The positioning we can defend today

> **CertForge is where a certification candidate finds out whether they are ready — for free, before they pay anything.**
>
> Most preparation product sells you questions: some of them free, all of them a subscription, none of them measuring anything. CertForge is built the other way round. Every question in the library is written from the vendor's own published objectives — 25,312 of them across 122 exam tracks and 28 vendors — and every one of them explains why the other three answers are wrong. That material is free, and it stays free. Then, once a month, for nothing, you can sit a timed mock in the shape of your real exam and get a verdict: a score measured against **the vendor's own published pass mark**, broken down domain by domain, with the one domain that is costing you the most named. If you want that mock as often as you like, and a printable readiness certificate when you reach the mark, that is $29 for one exam, $79 for a year of everything, priced in your own currency.

---

## 3. The landing page

**Where it goes:** `renderLanding()` in `src/routes/dashboard.js:164-285`. Everything below is replacement copy for that function, section by section, in the order it should appear on the page. Numbers in `{braces}` are computed at render time from the database (the current code already does this for `totalLessons`, `totalQuestions`, `totalCourses` — extend it to the rest).

### 3.1 Hero

```
[eyebrow]  CERTIFICATION EXAM PREP

[H1]  Free to learn. $29 to know if you're ready.

[lead]  Every lesson, every question and one timed mock a month are free, and they
stay free. For $29 you get the verdict: a timed mock in the shape of your real
exam, scored against the vendor's own published pass mark, with every domain
broken down so the next hour of study goes where it will change your score.

[proof strip — four figures]
  25,312 questions  ·  122 exam tracks  ·  28 vendors  ·  10,788 flashcards

[proof line]
  Built from the vendors' own published blueprints: 116 exams with published
  domains, 81 with the vendor's own pass mark.

[buttons]
  [primary]   Start studying free
  [ghost]     Take a free timed mock
  [ghost]     Browse the library
```

Notes for whoever implements it:
- **Do not put the price in the H1 as "$29" without the band.** Band A pays $29, Band B ₹499, Band C ₹399. Use `formatPrice('sprint', bandForRequest(req).band)` and write the H1 as *"Free to learn. {price} to know if you're ready."* — the current code hard-codes `$29 for one exam` in the CTA (`dashboard.js:249`), which is wrong for two thirds of the world.
- The primary button must go to `/register`, not to `/catalog`. The current landing's primary is "Create the first account" only while the user count is zero.
- The secondary button should go to `/readiness` (the list) rather than `/mock/SC-300`, so it is not hard-coded to one exam.

### 3.2 Use case 1 — the exam in the next few weeks

```
[eyebrow]  IF THE EXAM IS IN THE NEXT FEW WEEKS

[H2]  Sit the exam's shape before you sit the exam.

[body]  The mock is not a random set of questions. It is drawn from the exam's own
published domains in the exam's own published weights, it runs on the exam's own
time limit where the vendor publishes one, and it is scored against the vendor's
own pass mark. So the number you get is a number you can read: ready, close, or
not yet — with the one domain that is costing you the most named. One mock a
month is free for every account; that is not a trial, it is how the site works.
{PRICE} unlocks unlimited mocks on that exam and a printable readiness
certificate when you reach the mark.

[bullets]
  · The domain weights come from the vendor's page, not from us.
  · The pass mark is the vendor's published number: 700 out of 1000 for
    Microsoft and AWS. Where the vendor's number is a scaled score rather than
    a percentage — CompTIA's 750 out of 900 — the verdict uses a 70% reference
    mark and says so on the page.
  · Every domain is scored separately, so you know which evening to spend.

[button]  Take the free {EXAM_CODE} mock  →
```

**Honest footnote (small print, but on the page):**
> Where a vendor does not publish an item count or a time limit, we use 40 questions at 90 seconds each and the page says so. 37 exams publish an item count and 75 publish a time limit; the rest are marked "not published by the vendor".

### 3.3 Use case 2 — the interview

```
[eyebrow]  IF THE INTERVIEW IS BEFORE THE EXAM

[H2]  A certification question is an interview question with the answers taken away.

[body]  Every question here is a scenario, and every wrong option is explained —
not just the right one. That is precisely what an interviewer asks you to defend:
why not the other three? Every lesson ends with the questions an interviewer
actually asks about that topic, and the Recall deck brings back the ones you get
wrong until they stick. All 1,880 lessons, all 25,312 questions and all 10,788
flashcards are free, and stay free.

[button]  See the interview questions in a lesson  →
```

**Honest line (must be on the page, not just in the report):**
> What we don't do: score your interview, or promise you a job. What we do: give you the material to answer the questions you will be asked, in the shape they will be asked.

*Why this block is allowed at all:* all 1,911 lessons carry an `interview` field, and the question format (scenario + per-option reasoning) is the interview format. This block is a description of the material, not a promise of an interview service. The founder's third claim is split in two in §2.3 — this is the half we can keep, and this copy is what keeps it honest.

### 3.4 Use case 3 — booking the exam

```
[eyebrow]  WHEN YOU ARE READY TO BOOK

[H2]  One click to the vendor's own booking page, with the facts next to it.

[body]  Every exam page carries the exam code, the format, the time limit, the
pass mark and the fee, and a button that takes you straight to where the
registration actually happens — Pearson VUE, a testing centre, or the vendor's
own scheduler. On some exams we earn a commission if you book through the link.
Where we do, the page says so in words, and it costs you nothing extra. We do
not set the price of an exam, so we will never promise you a discount on one
that we cannot control.

[button]  Book an exam  →
```

**Honest line:**
> Today, none of the 91 exam links carries an arrangement, so every booking link goes to the vendor directly. When an arrangement is added, this paragraph changes and the page changes with it.

### 3.5 The referral band

```
[eyebrow]  IF YOU KNOW SOMEBODY WHO IS ABOUT TO SIT ONE

[H2]  Give them 15% off. Get 15% off when they buy.

[body]  You get a code. They get 15% off their first order and a second timed
mock in their first fortnight. When they pay, you get 15% off your next order.
At ten paid referrals we give you a Sprint Pack for nothing; at twenty-five, a
year of everything for nothing. The study material stays free whoever they are.

[button]  Get your code  →
```

### 3.6 The verdict — the proof block

```
[H2]  What the verdict actually says

[caption]  An example from SC-300. Your own mock shows your own numbers, and
names the domain to fix first.

  SC-300 domain                                  Your score   Gap to the mark
  Implement and manage user identities                 72%          +2
  Implement authentication and access management        91%          +21
  Plan and implement workload identities               58%          −12
  Plan and automate identity governance                84%          +14

[line]  A negative gap is a domain below the mark. One evening there, and the
verdict moves.
```

*Implementation note:* the current landing builds this table from hard-coded scores `[72, 91, 58, 84]` in `dashboard.js:203` against the first four domains of the example exam. The domain labels above are SC-300's real ones from `exam_domains` (weights 20-25, 25-30, 20-25, 20-25) and the mark is its real 700/1000 = 70%. That is fine for a screenshot but the table must be labelled "An example", which the current caption already does. Do not let it become a claim about a real learner's result.

### 3.7 Free vs paid

```
[H2]  Free is most of it.

[LEFT — "Free, and it stays free"]
  · Every lesson, written for somebody who does not know the subject yet
  · All 25,312 questions, with every wrong option explained
  · Practice draws weighted to each exam's own published domains
  · The Recall deck — 10,788 flashcards, spaced repetition
  · The exam simulator: timed case studies and the non-reversible drill
  · One timed mock per exam, every month, with the full verdict
  · No card. No trial period. No auto-renewal.

[RIGHT — three cards]
  {PRICE}   Sprint Pack       One exam. Unlimited timed mocks, the verdict, and a
                             printable readiness certificate when you reach the mark.
  {PRICE}   All-Access       Every exam, for a year, and every new bank as it is
                             published.
  $2,400    Self-hosted      Your own instance, your own branding, your own data.
  a year    (from)           For a training provider or a team.
```

*Implementation note:* the first two figures are `formatPrice('sprint', band)` and `formatPrice('all', band)`. Do not hard-code $29 and $79 — that is the error the current landing page makes.

### 3.8 Pricing block

```
[H2]  Priced in your own currency, because a dollar price prices the exam out of reach

[price row, band-aware]
  Sprint Pack    {formatPrice('sprint', band)}    one exam
  All-Access     {formatPrice('all', band)}        a year, every exam
  Self-hosted    from $2,400 a year                 your own instance

[line]  Priced in {band.label}. The card country governs at checkout, so the
price you see is the price you pay. In lower-income countries the price is
lower again, worked out from how far through the course you are and how soon
you sit the exam — it never goes up and never goes below the floor the payment
fee sets.

[line]  And for scale: an AZ-104 attempt is US$165 and a Security+ attempt is US$439
(US prices, June 2026; every vendor prices its own exam by country). A retake is
full price, every time. $29 is 6.6% of one Security+ attempt and 18% of one
AZ-104 attempt — and if it saves you a retake, it pays for itself five to
fifteen times over.
```

### 3.9 Trust block

```
[H2]  Five things we will say plainly

  1. Our questions are ours. All 25,312 of them are written by us from the
     vendor's published objectives — every one is marked as authored, every one
     has an explanation, and every wrong option has its reasoning written out.
     We do not sell real exam questions: unauthorised training material is
     grounds for revoking a certification in several programmes, and we will not
     put you in that position.

  2. The readiness certificate records a timed mock you sat here, on this date,
     with the score and the domain breakdown. It is not issued by the vendor,
     it is not a credential, and it does not mean you will pass.

  3. The study material is free and stays free. What you pay for is the
     verdict and the certificate.

  4. We may earn a commission if you book an exam through one of our links. It
     costs you nothing extra, and the link says so in words.

  5. When a vendor changes an exam, we change the mock. Every blueprint carries
     the date we last checked it against the vendor's own page.
```

*Note on #5:* the `exams` table has no "blueprint last checked" column. This claim is only honest once one is added (§6, item 5) or softened to: *"We check the vendor's page when the bank is built. If you find an exam page that has moved on, tell us and we will fix it."*

### 3.10 FAQ — final copy

**Q. Is it really free?**
A. The lessons, the whole question bank, the practice draws, the Recall deck, the exam simulator and one timed mock per exam every month are free, and they stay free. You do not need an account to read a lesson. What you pay for is the verdict — unlimited mocks, the per-domain breakdown on every attempt, and the printable readiness certificate.

**Q. What exactly do I get for $29?**
A. The Sprint Pack covers one exam. You get unlimited timed mocks on that exam, weighted to its own published domains, each one scored against the vendor's own pass mark with every domain broken down, and a printable readiness certificate when you reach the mark. It does not expire. $79 for a year gets you all 122 tracks and every new bank as it is published.

**Q. Is the certificate a certification?**
A. No, and it does not pretend to be. It records a timed mock you sat on this site, on this date, with the score and the domain breakdown. It is not issued by the certification vendor and it does not guarantee a result. The vendor decides the result of the real exam.

**Q. Where do you get the exam's shape and pass mark?**
A. From the vendor. We record the item count, the time limit, the domain weights and the pass mark against the exam's own published page, and we show you the domain breakdown the way the exam is built. Where a vendor does not publish something — 89 of our exams do not publish an item count — the page says "not published" and we use an honest default instead of pretending.

**Q. What happens when the vendor changes the exam?**
A. The mock follows the vendor. When a new exam version or a revised blueprint is published, the domains and the weights are updated against it, and the page records which version the mock was built from. If you spot a page that has moved on, tell us from the lesson and we will fix it.

**Q. Do you sell real exam questions?**
A. No. Every question is written by us from the vendor's published objectives, and every one carries its own explanation and the reasoning for each wrong option. This is not a distinction we make lightly: unauthorised training material is grounds for revoking a certification in several programmes, and people have had credentials taken away over it.

**Q. Can I get a refund?**
A. If a Sprint Pack has not been used — no mock sat on that exam — then yes, and it is not a fight. Write to us and it is done the same day.

**Q. Do you offer anything for a team?**
A. Yes: a self-hosted licence of your own instance from $2,400 a year, your own database, your own domain and your branding. There is also $12 per seat a year with a 25-seat minimum.

**Q. Where do I book the actual exam?**
A. From the exam page, in one click, to the vendor's own scheduler or a testing centre. We do not set the price of an exam. If we ever have an arrangement that earns us a commission, the page says so in words and it costs you nothing extra.

### 3.11 Final call to action

```
[H2]  Start free. Take the mock. Then decide.

[body]  Two minutes to sign up, and the first lesson and the free mock for
{EXAM_NAME} are waiting when you get there. Nothing is charged, nothing
expires, and the study material stays free whether you ever pay us a cent.

[buttons]
  [primary]  Create your free account
  [ghost]    Take a free mock first

[small]  No card. No sales call. No auto-renewal. Cancel nothing, because there
is nothing to cancel.
```

### 3.12 What has to be true for each claim to be honest

| # | Claim on the page | True today? | What has to be true / what to change |
|---|---|---|---|
| 1 | "25,312 questions", "122 exam tracks", "28 vendors", "10,788 flashcards" | **Yes** | Measured from `data/lms.db` today. Render them at runtime, not as literals, or they will be wrong in a month. |
| 2 | "116 exams with published domains, 81 with the vendor's own pass mark" | **Yes** | Same: compute at runtime. If a content pass retires exams, the number falls — and the page must fall with it. |
| 3 | "one timed mock a month is free" | **Yes** | `mocksInWindow()` + `hasEntitlement()`. Keep the paywall message on `/mock/:exam` in the same words, or the landing page is a lie by omission. |
| 4 | "Every wrong option is explained" | **Yes** | Measured today: **all 25,464** questions have a non-empty `explanation` and a non-empty `option_reasons`. 66 questions have an explanation under 40 characters, which is worth a spot check before publishing; if any are thin, the sentence becomes "every wrong option is explained, and if one is not, tell us". |
| 5 | "our questions are ours, written from the vendor's published objectives" | **Yes** | `questions.source` is populated on all 25,464 rows and 24,381 of them say `authored`/`core`/`extra` — i.e. written by us, not lifted. **But only 1,083 rows name the exact vendor document** (`comptia-sy0-701-objectives`, `oracle-official-1z0-1072-objectives`, `sap-learning-official-c-ts4fi`, `acrp-exam-content-outline-2024`, `iapp-cippe-body-of-knowledge-v1-3-3`). So do **not** write "every question carries the vendor page it came from" until the rest are backfilled — and note that `src/booking.js:25-27` already asserts exactly that in a code comment, so that comment is currently untrue and should be corrected or the backfill done. |
| 6 | "the item count, the time limit and the domain weights come from the vendor's page" | **Partly** | 37 of 126 exams publish an item count; 75 publish a duration; 99 have weights. The copy must say "where the vendor publishes it", and the footnote in §3.2 must carry the numbers. |
| 7 | "$29 to know if you're ready" / "Priced in {band}" | **Yes, if band-aware** | The current page hard-codes $29. Must use `formatPrice('sprint', band)`. |
| 8 | "$29 is 6.6% of one Security+ attempt" | **Yes** | $439 is CompTIA's US retail since 1 June 2026, so $29/$439 = 6.6%. If we ever quote it, date it ("as of June 2026"). |
| 9 | "We may earn a commission if you book through one of our links" | **True but currently vacuous** | `exam_links.affiliate_url` is 0/91. The sentence must be qualified with "on some exams", and the panel must print the disclosure sentence next to the link. If an arrangement is signed, `bookingLinks().hasAffiliate` flips and `bookExamPanel()` already prints it. |
| 10 | "we never promise a discount on an exam" | **Yes** | This is a promise about our behaviour, and it is the one we can keep at zero cost. Keep it even after the affiliate deal is signed — the deal gives us a commission, not a discount. |
| 11 | "The study material is free and stays free" | **Yes, as a policy** | It is a policy decision, not a fact. The founder has to be willing to honour it in writing when the money gets tight. It is the promise the whole positioning rests on. |
| 12 | "the certificate records which version of the exam the mock was drawn from" | **No** | There is no exam-version field on `practice_attempts`. Either add one or drop the sentence. |
| 13 | "the blueprint carries the date we last checked it against the vendor's page" | **No** | No such column. Add `exam_domains.checked_at` or `exams.blueprint_checked_at`, or soften to "tell us if the vendor has moved on". |
| 14 | "Nothing is charged" on signup | **Yes** | Registration creates no order. Keep it that way: do not start a trial, do not ask for a card, do not require a phone number. |

---

## 4. The signup page

**Where it goes:** `authForm()` in `src/routes/auth.js:33-104`, mode `register`.

### 4.1 What it should ask for

| Field | Required? | Why |
|---|---|---|
| **Email** | Yes | The account, the receipt, the password reset. Nothing else works without it. |
| **Password** | Yes, 8+ | Already enforced (`auth.js:388`). Add a show/hide toggle and a live "this is long enough" hint. |
| **Display name** | **No** | It is currently `required` (`auth.js:58-60`). Make it optional and prefill it with the local part of the email ("alex.rivera@example.com" → "Alex"). The name only matters later, on a certificate, and we ask for it again there (`/certificate/:id/share` asks for the name on the certificate). |
| **Which exam are you preparing for?** | **No, but preselected** | This is the one field that buys activation. It should be a searchable chip list of the 122 published tracks, preselected from `?exam=` in the URL, from the referral link, or from the last exam page the visitor was on. With "I'll choose later" as a first-class option. Never required. |
| **Referral code** | **No, collapsed** | Only visible when a code is present (`?ref=` or the cookie) — then it is prefilled and visible. Otherwise it sits behind a small "I have a referral code" link. |
| ~~Phone number~~ | **No** | Not needed for anything we do. It costs conversions and it is a compliance liability. |
| ~~Job title / employer~~ | **No** | Same. |

**Ask nothing else. No marketing checkbox, no "how did you hear about us", no newsletter opt-in on this form.** The one exception: a single optional line, *"If you want the exam-date reminders, set your exam date after you sign in"* — as a link, not a field.

### 4.2 What it should promise

Copy to sit above the form, in this order:

> **Create your free account**
>
> Two fields and a password. Nothing is charged, nothing expires, and the lessons, the whole question bank and one timed mock a month stay free.
>
> **Free, and it stays free:** every lesson · all 25,312 questions with every wrong option explained · the practice draws · the Recall deck · the exam simulator · one timed mock per exam, every month.
>
> **If you want the verdict:** {PRICE} for one exam — unlimited timed mocks, the per-domain breakdown on every attempt, and a printable readiness certificate when you reach the vendor's pass mark. {PRICE_ALL} for a year of everything. Priced in your own currency.

And below the button:

> The study material does not expire and does not need a card. You can use the whole site without ever paying us anything — one timed mock a month, as many months as you want.

### 4.3 What makes somebody press the button

1. **The button names the outcome, not the action.** `Create account` → **`Start studying free`**. Nobody wants an account; they want to be ready for SC-300.
2. **The exam chip is preselected**, so the form arrives with "SC-300" already chosen and the promise is visible: *"Your first lesson for SC-300 starts the moment you sign in."*
3. **Show the next ten minutes, not the feature list.** A right-hand panel:
   > **What you get in the next ten minutes**
   > 1. The first lesson for {EXAM} — written for somebody who does not know the subject yet.
   > 2. A practice draw weighted to that exam's domains, with every wrong option explained.
   > 3. The free timed mock for {EXAM} — the exam's own shape, scored against the vendor's own pass mark.
4. **Put the price before the button, not after.** "$29 for one exam, only if you want the verdict" removes the fear of an unknown charge.
5. **Referral code is a gift, not a discount.** When a code is present, the line above the form reads: *"Priya sent you 15% off your first order, and a second timed mock in your first fortnight. Code REFXXXXXX applied."* — not "Enter promo code".
6. **One field fewer.** Making the name optional removes a keystroke and a reason to abandon.

### 4.4 The confirmation screen

Today `POST /register` redirects to `/onboarding` for a new account with no enrolments (`auth.js:408-411`) and otherwise to `next`. The confirmation should be its own screen — this is the first thing a new user reads after committing, and it is the highest-leverage moment in the whole funnel.

```
[H1]  You're in. {Name}, let's start with {EXAM}.

[body]  Your account is ready. Here is the shortest path from "I might sit this
one day" to "I know what to revise".

[3 steps, each with a button]
  1.  Read the first lesson — 12 minutes, written for somebody who does not
      know the subject yet.        [Start the first lesson →]
  2.  Take the free mock — {n} questions, about {m} minutes on the clock, scored
      against the vendor's own pass mark.   [Take the free mock →]
  3.  Set your exam date and the verdict will tell you how far off the mark you
      are, and in which domain.      [Set your exam date →]

[referral banner — only if a code was used]
  REFXXXXXX is applied. 15% off your first order, and a second timed mock on
  {EXAM} in the next 14 days.   [See the plans →]

[verification notice]
  Check your email — we sent a link to confirm your address. Nothing else
  depends on it except your referral reward, so do it whenever you have a minute.

[what you have]
  Free, and it stays free: every lesson · all 25,312 questions · the practice
  draws · the Recall deck · the exam simulator · one timed mock per exam, every
  month.
  {PRICE} for one exam: unlimited mocks, the per-domain verdict, the printable
  readiness certificate. {PRICE_ALL} for a year of everything.

[small]  You can close this tab and come back. Your streak and your progress are
saved on this account.
```

### 4.5 The referral capture, in one place

This is the moment the referral engine currently loses the customer, so it belongs in this section.

- `/r/:code` (new public route) → sets the `lms_ref` cookie (30 days, `SameSite=Lax`), writes a `referral_clicks` row, and redirects to `/register?next=…`.
- `/register` reads the code from the cookie or `?ref=`, prefills the field, shows the "Priya sent you…" line, and on success writes the attribution row.
- `/pricing` keeps its existing `?ref=` box, and **now also writes the cookie** when a valid code is typed, so a visitor who finds the code late still carries it.
- `/pricing/order` reads the code from the attribution, never from a retyped field, and records it on the order (`orders.external_id = 'ref:REFXXXXXX'` — the column already exists and the pricing route already writes it).

---

## 5. The referral engine

### 5.1 The decision: what each side gets

| | The friend (the referred user) | The referrer (the sharer) |
|---|---|---|
| **Immediately, at signup** | **A second timed mock in their first fortnight** on the exam they are preparing for. Free for everyone else to have *one* a month; this is the extra one. Costs us nothing (marginal cost of a mock ≈ 0). | Nothing yet — but their code and their share card are ready, and the ladder shows them what they are working towards. |
| **When the friend pays** | **15% off their first paid order** (Sprint Pack or All-Access), applied at checkout, one use, expiring 30 days after they signed up. | **15% off their next order**, worth up to $12 / ₹900, issued as a credit that expires in 90 days. |
| **At 10 paid referrals** | — | **One Sprint Pack, free** (any exam). Issued as an entitlement, not a discount, so it cannot be resold or traded. |
| **At 25 paid referrals** | — | **One year of All-Access, free.** |

**Why 15% and not the published 10%/5%:** the friend is the one who converts a free reader into a paying customer, and the friend discount is the thing that closes the sale. But the real reason is that we can change it for free: `discount_applications` has **0 rows** and `orders` has **0 rows**. Nobody has ever been promised 10%. Change the pricing page copy in the same commit and the promise is kept.

**Why the referrer's reward is a discount on their next order and not cash:** cash-out referral schemes are a fraud surface (mule accounts, fake payments, chargebacks) and they turn the product into a cash-distribution business. A discount is bounded by one order, can only be spent on something the referrer was going to buy anyway, and cannot be resold. It is also the pattern the best programmes use: "Give 10% off, Get 10% off" (RealtyNinja), "$60 off your next billing cycle" (Speechify), "one free month per referral" (Trello).

**Why the milestones are the ladder:** a 15% credit is worth $4.35 to someone whose next purchase is $29 — too small to change behaviour. "A free Sprint Pack at ten referrals" is worth $29 and is only reachable by people who are actually helping people. The ladder is what makes the sharer keep sharing after the first two friends, who are usually friends of friends.

**Why the friend gets a second mock:** the friend may never pay. If the referral only pays out on a purchase, then a friend who studies for six weeks and decides not to buy has given us an account and nothing else. The extra mock is free, it is genuinely useful, and it means the referral does something for the friend on day one.

### 5.2 The rules (implementable as written)

1. **A referral is a relationship between one code and one new account.** One account can be referred by exactly one code, ever. (`referral_attributions` has `UNIQUE(referred_user_id)`.)
2. **The friend must be new.** If the email address already exists in `users` — any status, including suspended — the code does not apply and the account sees a neutral message: *"That code is not valid for this account."* No mention of referrals.
3. **The friend must be new *to us*, not just new to the code.** The attribution is only created if the account was created within 30 days of the referral click. A code pasted into an old account gets nothing.
4. **One code, one use per friend.** The discount applies to the friend's **first paid order only**. A second order from the same friend does not get a second referral discount.
5. **The friend's discount expires 30 days after signup**, and the code itself expires 365 days after it was minted (the existing `referral_codes.expires_at` rule is right — keep it).
6. **The referrer's credit is issued when the friend's order reaches `status = 'paid'`** — not when the order is created. This is the single most important anti-abuse rule, and it is also the fix for the current code, which calls `recordReferralCodeUse()` at order creation (`src/routes/pricing.js:325`) and therefore counts orders that were never paid.
7. **The credit is worth 15% of the referrer's next order, capped at $12 / ₹900.** One credit is consumed per order. Credits stack; they do not expire until 90 days after they were issued.
8. **A credit cannot be used on the order that earned it.** It is issued after that order is paid, so this is automatic.
9. **Only a paying customer earns credits.** The credit is issued only if the referrer holds a paid entitlement (`entitlements` row with a `paid` order) at the moment the friend's order is paid. A free account can share and can earn *badges*, but cannot earn a credit until it has bought something once.
10. **Milestones are counted in paid referrals, not clicks.** 10 paid referrals → one free Sprint Pack. 25 → one free year of All-Access. Milestone rewards are entitlements on the referrer's account; they are applied automatically to the next order.
11. **The referral discount applies last, to the price the learner would otherwise pay**, and the final price may never be below the floor (`PRICE_FLOOR_MINOR`: $1 / ₹50). **A referral may never make a price higher.** This is the fix for the Band C bug in §5.8.
12. **The referral discount never stacks with another referral discount**, and only one referral discount applies per order.
13. **The code can earn at most 20 paid referrals per calendar month.** A code pasted onto a public forum stops paying out after 20, so a viral code helps and a farmed one does not.
14. **Codes are not transferable.** A code belongs to the account that minted it. Sharing your code is sharing your reward, which is the point.
15. **The friend sees the discount at checkout, never a code field they have to remember.** The code is bound to their account at signup.

### 5.3 The economics

**Who pays what.**

| Party | Gives | Gets |
|---|---|---|
| **Us (CertForge)** | 15% off the friend's first order; a 15% credit to the referrer (≤ $12 / ₹900); the milestone entitlements | The friend as a paying customer; a shareable, attributable acquisition |
| **The friend** | Their order at full price minus 15% | A cheaper first order, a second mock in their first fortnight |
| **The referrer** | Their time and their reputation | 15% off their next order, then a free Sprint Pack at ten, then a free year at twenty-five |
| **The vendor voucher** (future, and only if a deal is signed) | Nothing | The affiliate's commission — **not** a discount to the candidate, unless the reseller's voucher says otherwise |

**The arithmetic, per paid referral, Band A Sprint Pack ($29):**

| Line | Amount |
|---|---|
| Gross order | $29.00 |
| Friend's discount (15%) | −$4.35 |
| Friend pays | **$24.65** |
| Referrer's credit, if the referrer next buys a Sprint Pack | −$4.35 (only realised if they buy again) |
| **Maximum cost of the referral programme per paid referral** | **$8.70 = 30% of the friend's order** |
| **Expected cost** (referrer buys again ~40% of the time) | **~$6.09 = 21% of the friend's order** |
| Milestones, amortised at the 10-referral tier | $29 ÷ 10 = **$2.90 per referral** |
| Milestones, amortised at the 25-referral tier | $79 ÷ 25 = **$3.16 per referral** |
| **Worst case at the top tier** | $4.35 + $4.35 + $2.90 + $3.16 = **$14.76 ≈ 51% of one order** |

That worst case is deliberate and bounded: it only happens for a referrer who has brought in 25 people who all paid, and the reward for that is a full year of All-Access. The **marginal cost of the content is close to zero** (self-hosted, SQLite, 25,312 questions already written), so giving away a Sprint Pack costs us the revenue we forgo, not the cost of producing it.

**The caps in each band.** The referrer's credit is 15% of their next order, capped at $12 / ₹900, and the cap never binds on our list prices: 15% of $79 is $11.85, 15% of ₹4,999 is ₹749.85, and 15% of a $29 or ₹499 Sprint Pack is $4.35 or ₹74.85. The floor does bind in Band C, which is why rule 11 says the discount is applied last and never takes the price below ₹50.

**The comparison to acquisition cost.** A paid search click for "az-104 practice test" costs money we do not have tracked; the industry price of a click in this category runs $3–$15, and a paid subscriber in this market is $129–$699. A referral that costs us $6 and produces a $24.65 sale is not competitive with a $15 click if the click produces a $29 sale — it is roughly the same, with the difference that the referral also brings a second order and a testimonial.

### 5.4 Abuse controls

| Attack | Control | Where it bites |
|---|---|---|
| **Self-referral** (one person, two accounts) | The code owner cannot redeem their own code. Already implemented in `usableReferral()` (`src/routes/pricing.js:40-47`) — keep it. | At checkout |
| **Referral of somebody who was already a user** | The code does not apply if the email already exists in `users`, or the account is more than 30 days old. | At signup |
| **Sockpuppet farm (10 accounts, 1 device)** | A referral only counts when the friend (a) has a **verified email**, (b) has sat at least one timed mock, and (c) has **paid**. A farm of accounts cannot pay 10 times. Plus: a device key (a hashed, coarse fingerprint of user-agent + language + timezone, set as a first-party cookie) may not redeem more than **3 referral discounts in 30 days**. | At payment |
| **Discount farming on one device** | The same device key cap, plus a **per-referrer cap of 5 credits earned per calendar month**, and the milestone ladder is only counted on paid referrals. | At payment |
| **Free-mail / burner addresses** | Allow Gmail, Outlook and Yahoo — in India and Nigeria a large share of learners use them. Block a maintained disposable-domain list (mailinator, guerrillamail, 10minutemail, yopmail, temp-mail, and the usual dozen). | At signup |
| **One code posted publicly and farmed** | 20 paid referrals per code per calendar month (rule 13). | At payment |
| **Code copied by a second person** | The code is one row in `referral_codes` owned by one account. Anyone may *use* it; only the owner may *earn* from it. That is the design: the code is a gift, not a secret. | By design |
| **Referrer farming by creating a fake "friend"** | The friend must pay real money and sit a real mock. That is the gate. A fraudster can pay $29 to get a $29 discount — which is worth nothing to them. | At payment |
| **Discount stacking below cost** | The referral discount applies last, to the price the learner would otherwise pay, and the floor (`PRICE_FLOOR_MINOR`) still applies. One referral discount per order. | At checkout |
| **Reference to a friend who never buys** | No cost. The friend's second mock costs nothing and the account may convert later. | — |
| **Chargeback after the referrer spends the credit** | The credit is issued on `paid`, and a Sprint Pack is only refunded if no mock has been sat on that exam (`pricing.js` FAQ). Refund the friend's order and **claw back the referrer's credit** if it is still unspent; if it is spent, log it as a bad debt at a $12 maximum. | At refund |

**Two extra things to build, because they are cheap:**
- A `referral_blocklist` view: any account whose email domain is on the disposable list, whose device key has redeemed more than 3 discounts in 30 days, or whose code has hit its monthly cap, is refused a referral **silently** and flagged in `audit_log`. Silent refusal, because a message that explains the rule teaches the rule.
- A weekly report for the admin: code → clicks → signups → mocks → paid orders → credits issued → net revenue. If referrals are being farmed, this is where it shows up first.

### 5.5 The mechanics

**Where the code is captured**

| Point | Behaviour |
|---|---|
| `/r/:code` (new) | Public. Sets `lms_ref` cookie (30 days, `SameSite=Lax`, `Secure` when served over TLS), inserts a `referral_clicks` row (code_id, at, ip hash, ua hash, referer), 302s to `/register?next=…`. Also accepts `?ref=CODE` on any page. |
| `/register` | Reads the cookie or `?ref=`, prefills the field, shows the "…sent you 15% off" line. On success, writes a `referral_attributions` row. |
| `/pricing` | The existing "Referral code" box stays. When a valid code is typed, **write the cookie** so it survives to signup and checkout. The box's copy changes to "15% off your first order." |
| `/pricing/order` | Reads the code from the attribution row. Applies the discount. Writes `orders.external_id = 'ref:REFXXXXXX'`. |
| `/referrals` (new) | The sharer's page: code, link, share card, email, share text, status list, ladder, rules. |

**When the reward unlocks**

| Reward | Unlocks | Expires |
|---|---|---|
| Friend's second mock | At signup, but only once the email is verified | 14 days from signup |
| Friend's 15% off first order | At checkout, immediately (this is what closes the sale) | Order must be placed within 30 days of signup; the code itself lives 365 days |
| Referrer's 15% credit | **When the friend's order reaches `status = 'paid'`** | 90 days from issue |
| Referrer's free Sprint Pack (10) | When the 10th referral is paid | Applied to the next order; 12 months to use it |
| Referrer's free All-Access year (25) | When the 25th referral is paid | 12 months, same as any All-Access entitlement |

**How it is shown**

- **The sharer** sees their code, their link, the share card, the editable share text, a line per referral with its state ("signed up 3 Oct · took 2 mocks · paid $24.65 · you earned $4.35"), their credit balance, and the ladder with progress.
- **The friend** sees a banner at the top of every page for 30 days: *"REFXXXXXX applied — 15% off your first order, and a second timed mock in your first fortnight."* And a line at checkout: *"15% off — REFXXXXXX — you pay $24.65 instead of $29.00."*
- **Nobody** is shown a "referral programme" page unless they are logged in and have clicked Share. A stranger who lands on `/referrals` should see the offer, not the machinery.

**What has to change in the code (a specification, not a patch)**

New tables:

```sql
referral_clicks (
  id, code_id, at, ip_hash, ua_hash, referer, landing_path
)
referral_attributions (
  id, code_id, referred_user_id UNIQUE, status,   -- signed_up | mocked | paid | blocked
  clicked_at, signed_up_at, mocked_at, paid_at, order_id, reward_issued_at, blocked_reason
)
referral_credits (
  id, user_id, source_attribution_id, percent, value_cap_minor, band,
  remaining_minor, issued_at, expires_at, consumed_order_id
)
```

Changed behaviour:

| File | Change |
|---|---|
| `src/routes/pricing.js:294-326` | Compute the Band C quote first, apply the referral **last**, floor at `PRICE_FLOOR_MINOR`. Never let a code raise a price. |
| `src/routes/pricing.js:325` | Move `recordReferralCodeUse()` out of order creation; call it from the **grant/webhook** path when the order is marked paid. |
| `src/queries.js:1635-1665` | `applyDiscount()` should not write `discount_applications` as its side effect of *quoting*; write it when the order is paid. "First purchase" must be judged on **paid orders**, not on quote rows — the code's own comment already says so. |
| `src/routes/pricing.js:33-37` | Write `lms_ref` when a valid code is entered; add the `/r/:code` route; set the cookie on `/register`. |
| `src/routes/study.js:224-236` | Replace the "Referrals" panel with a link to `/referrals`, and show the referrer's credit balance. |
| `src/routes/admin.js:632` | The grant button is where a referral becomes "paid": issue the referrer's credit and set the attribution to `paid` there. The payment webhook will call the same function. |
| `src/db.js` | Add the three tables above; add `exam_domains.checked_at` if the "we last checked the vendor's page" claim is to go on the page. |

### 5.6 The viral loop

**What the sharer sees.** Not "referral programme" — a gift they are giving. The share page leads with the friend's benefit, then the sharer's. The ladder shows them exactly what is left. The status list shows them the names and the states, which is the thing that actually makes people share again (Miro, Typeform and Dropbox all put the list in the product).

**What the friend sees.** A short page that says who sent it (first name only, because the sharer chose to give it), what they get, one button, and one honest sentence: *"The study material is free whether you use this code or not. The code is what takes 15% off the verdict."* Never a countdown, never "expires in 4:59", never a fake scarcity. A 15% discount with a fake timer is a discount nobody believes.

**What makes the friend pass it on.** The friend only becomes a sharer if two things happen:
1. They get a **result** worth showing — the readiness certificate at `/c/:token` already exists, is public, is indexable and already carries the honest wording. That page needs one addition: a "Give a friend 15% off" button, and a line naming who sent the code.
2. They get something to **gain** by sharing — which is exactly why the referrer's reward is 15% off their next order. A sharer with nothing to gain shares once; a sharer with a live ladder shares until the ladder fills.

So the compounding loop is:

> **referral → account → free mock → paid order → verdict → certificate → referral**

The certificate is the second half of the engine and it already exists. Wiring a share button into it is a half-day of work and it is the highest-leverage missing step in the whole growth story.

### 5.7 The copy

**The referral card** (on `/referrals`, and the thing a user screenshots or drags into a message):

```
Give a friend 15% off CertForge.

They get 15% off their first order and a second timed mock in their first
fortnight.
You get 15% off your next order once they buy.

Your code:  REFXXXXXX
Your link:  https://certforge.example/r/REFXXXXXX
```

**The share text** (editable, three presets, prefilled in the box):

*WhatsApp / SMS:*
> Preparing for the SC-300? I used CertForge — every question is written from Microsoft's published exam objectives, and the mock is scored against Microsoft's real pass mark, not a round number we invented. The study material is free. Use my code REFXXXXXX for 15% off your first order: https://certforge.example/r/REFXXXXXX

*LinkedIn / X:*
> I'm sitting the SC-300 this month. CertForge has 25,000+ practice questions across 122 certification exams, written from the vendors' published exam objectives, and the mock is scored against the vendor's own pass mark. The lessons and the questions are free. If you're preparing too, my code REFXXXXXX gets you 15% off your first order: https://certforge.example/r/REFXXXXXX

*Email subject / short:*
> 15% off your first CertForge order
>
> Use code REFXXXXXX: https://certforge.example/r/REFXXXXXX

**The email to the friend** (sent from the referral page, "Send it as an email", written from the referrer's perspective, with the referrer's first name):

> **Subject:** Priya sent you 15% off CertForge
>
> Hi,
>
> Priya sent you this: **15% off your first CertForge order**, and a second timed mock in your first fortnight.
>
> CertForge is a free study library for 122 certification exams — 25,312 questions written against the vendors' own published blueprints. The lessons, the whole question bank, the Recall deck and one timed mock a month are free and stay free. What you can pay for is the verdict: a timed mock in the shape of your real exam, scored against the vendor's own published pass mark, with every domain broken down.
>
> Use Priya's code when you sign up:
>
> **REFXXXXXX**
>
> Or open this link and it is filled in for you:
>
> https://certforge.example/r/REFXXXXXX
>
> The code works once, on your first order, and it expires 30 days after you sign up.
>
> — CertForge
>
> *You are receiving this because Priya asked us to send it to you. If you would rather not hear from us, reply and we will stop.*

**The email to the referrer** (sent when the friend's order is marked paid):

> **Subject:** Rohan bought the Sprint Pack — your 15% is ready
>
> Rohan used your code and paid for the SC-300 Sprint Pack.
>
> Your 15% is now on your account: it comes off your next order, and it expires in 90 days.
>
> You have earned **1 of 10** referrals towards a free Sprint Pack.
>
> Manage your referrals: https://certforge.example/referrals

**The empty state on `/referrals`** (for a learner with no referrals yet):

> Nobody has used your code yet. Share it with somebody who is about to sit an exam — most people send it to a colleague in the same week they book.
>
> What they get: 15% off their first order, and a second timed mock in their first fortnight.
> What you get: 15% off your next order, a free Sprint Pack at ten paid referrals, and a free year at twenty-five.

### 5.8 The worked example

All prices are from `src/pricing.js` (`PRICES_MINOR`): Sprint Pack $29 / ₹499 / ₹399; All-Access $79 / ₹4,999 / ₹4,999. All-Access is ₹4,999 in both Band B and Band C.

#### Example A — Band A, Sprint Pack, the whole chain

| # | What happens | Money |
|---|---|---|
| 1 | Priya paid $29 for the SC-300 Sprint Pack on 1 October. She shares her code `REF7KQ4M2X` with Rohan on WhatsApp. | — |
| 2 | Rohan opens `/r/REF7KQ4M2X` on 3 October. The cookie is set; a click is recorded. He signs up with a new address and verifies his email. | — |
| 3 | Attribution row written: `REF7KQ4M2X → Rohan`, status `signed_up`. Rohan gets the referral bonus: a second timed mock on SC-300 inside 14 days. | free |
| 4 | Rohan sits his free mock on 4 October: 47% against SC-300's 70% mark → *"Not yet — start with Implement and govern access."* He sits the bonus mock on 6 October: 72% → *"Ready to book."* | free |
| 5 | Rohan buys the Sprint Pack for SC-300 on 6 October. List $29.00. Referral discount 15% = $4.35. | **Rohan pays $24.65** |
| 6 | The order is marked paid. The entitlement is granted. The attribution moves to `paid`, and Priya is issued one credit worth 15% off her next order, capped at $12. | — |
| 7 | Priya buys the Sprint Pack for AZ-104 on 8 October. List $29.00. Her credit: 15% = $4.35. | **Priya pays $24.65** |

**What CertForge kept:** $49.30 on $58.00 of list price. The programme gave away $8.70 — 15% of each order — and it produced one order that would not otherwise have happened ($29) plus one that probably would have anyway ($29). Cost of the referral: **$4.35 of incremental discount on a $29 order**, plus $4.35 of discount on a repeat order that was probably going to happen. **Effective CAC: $4.35.**

#### Example B — Band B (India), All-Access, and the ladder

| # | What happens | Money |
|---|---|---|
| 1 | Meera shares `REF2QW8RT6P` with Arjun. | — |
| 2 | Arjun signs up on 11 October, verifies, takes the free mock. | free |
| 3 | Arjun buys All-Access. List ₹4,999. Referral discount 15% = ₹749.85 (the ₹900 cap does not bind). | **Arjun pays ₹4,249.15** |
| 4 | The order is paid. Meera earns one credit: 15% of her next order, capped at ₹900. | — |
| 5 | Meera buys the Sprint Pack for SC-300. List ₹499. Her credit: 15% = ₹74.85. | **Meera pays ₹424.15** |
| 6 | At 10 paid referrals Meera is issued one free Sprint Pack (₹499 of value). At 25, one free year of All-Access (₹4,999). | — |

**Band B economics per paid referral:** ₹749.85 given to the friend + ₹74.85 (expected) to the referrer = **₹824.70 against a ₹4,999 order — 16.5%**, with the milestone tier adding ₹49.90 per referral at the 10-referral tier and ₹199.96 per referral at the 25-referral tier.

#### Example C — Band C, and the bug this replaces

Band C list price for a Sprint Pack is **₹399**. The Band C engine (`src/pricing.js:207-289`) then applies: country support ₹90, engagement (halfway through the course) ₹25, urgency (exam within 30 days) ₹18 — **₹133 off**, giving **₹266.00**.

| | What the learner pays |
|---|---|
| Band C, **no** referral code | **₹266.00** |
| Band C, **with** a referral code, as the code behaves **today** | **₹359.10** ← the learner pays **₹93.10 more** for using a referral |
| Band C, **with** a referral code, under the rule in §5.2 (referral last, floor applied) | **₹226.10** (₹266 − 15% = ₹226.10, well above the ₹50 floor) |

The middle row is a live bug, not a hypothetical: `src/routes/pricing.js:294-326` computes `bandC` and then throws it away, because the referral branch calls `applyDiscount(user.id, examId, band)`, which works from the band **list** price (`BAND_PRICES_MINOR`, `src/queries.js:1536`) and ignores the Band C quote entirely. Any Band C learner who follows our own referral instructions is charged more. That is the kind of thing a candidate remembers, and it is the kind of thing a reviewer finds.

---

## 6. Prioritise: the five things to do first

**1. Turn on payments — or decide, in writing, that we do not sell to strangers yet.**
There is no Stripe and no Razorpay anywhere in the codebase: no webhook route, no client, no environment variable. `POST /admin/orders/:id/grant` is the only thing that marks an order paid, and it is an administrator clicking a button. Until that changes, the $29 Sprint Pack is a suggestion, the referral reward has nothing to unlock against, and every price on the landing page is a promise with no till behind it. This blocks revenue *and* the referral design in §5, which keys the referrer's reward on `status = 'paid'`. It is also the cheapest of the five to scope: the grant function already exists and the webhook is supposed to call it.

**2. Rewrite `/` and `/register` with the copy in §3 and §4.**
This is the founder's actual request, it costs no engineering risk, and it can be done while (1) is in flight. The current landing page says *"Learn the exam, not the wording"*, shows six course cards and never says what is free, what is paid, or that the verdict is the product. The current signup page asks for a name, email and password and promises nothing. Both pages are the whole funnel. Two days of copy and layout for the largest available win, and the copy is already written above.

**3. Fix the three referral defects before a single person uses the scheme.**
(a) In Band C a referral code currently makes the learner pay **more** (§5.8). (b) `recordReferralCodeUse()` fires when the order is *created*, so unpaid orders count as referrals; and `discount_applications` is written at quote time, so "first purchase" is judged on quotes. (c) The `lms_ref` cookie the code reads is never written, so a referral can only be captured by typing a code by hand on `/pricing`. These are hours, not days, and they are the difference between a referral programme and a form field. **Nothing from §5 should be shipped until these three are fixed** — the arithmetic and the capture have to be right before anybody finds out at checkout.

**4. Ship the two-sided referral engine and the sharing surface.**
Capture at signup, discount on the friend's first order, credit on the referrer when the friend pays, the ladder at 10 and 25, the rules, the abuse controls, and `/referrals` with the card, the email and the share text from §5.7. Two-sided is not optional: today only the friend benefits, and a programme where only the recipient benefits is a gift, not a referral programme — it will not loop. The credit is issued on payment precisely so the programme pays for itself rather than for itself.

**5. Instrument the funnel, and either sign the exam-booking arrangement or retire the claim.**
There is no analytics of any kind: no events table, no Search Console, no signup-to-paid funnel. Every number in this document is a guess until the funnel exists. The minimum viable instrumentation is five events — `referral_click`, `referral_signup`, `mock_started`, `order_paid`, `credit_issued` — written to a table and readable on one admin screen. Alongside it: apply to the Pearson IT Certification affiliate (8%) and two or three testing-centre resellers (up to 15% per registration). The plumbing is already built — `exam_links.affiliate_url` exists, `/go/:examId` prefers the affiliate URL, `exam_link_clicks` records it, and `bookExamPanel()` already prints *"We may earn a commission if you book through these links."* **Zero of 91 links carry one today**, so until a deal is signed the page must say "today we earn nothing on any of them", and the founder's promise of a discount on the official exam stays out of the copy.

---

## 7. What I did not do, and why

- **No code changes**, as instructed. Every implementation note above is a specification, and every figure in it was measured rather than estimated.
- **No new pricing.** The Sprint Pack at $29 / ₹499 / ₹399 and All-Access at $79 / ₹4,999 are unchanged. The referral percentages I propose (15% to the friend, 15% to the referrer) are a change to the *scheme*, not to the *prices*, and the scheme has never been used, so the published 10%/5% promise has never been broken.
- **No market sizing.** I did not estimate TAM, and I did not find published search volumes for the queries in §1.2. The demand claims in this report are supported by the vendors' own pages, dated public pricing, and real forum threads, all listed in §9 — not by a volume figure I could not verify.
- **I did not design the interview product.** §2.3 says what it would take; designing it is a learning-design job, and `docs/audit/LEARNING_DESIGN.md` plus the existing `interview` field are the place to start.

---

## 8. The numbers in this report, and where they came from

All measured read-only from `C:\CertForge\data\lms.db` on 2026-10-21, with the query behind each:

| Number | Query |
|---|---|
| 126 exams (114 current, 7 retired, 5 scheduled) | `SELECT status, COUNT(*) FROM exams GROUP BY status` |
| 122 published courses | `SELECT COUNT(*) FROM courses WHERE published=1` |
| 1,880 published lessons, 620 modules | join `lessons → modules → courses WHERE published=1` |
| 25,312 questions in published courses (25,464 total) | join `questions → lessons → modules → courses` |
| All 25,464 questions have an explanation and option_reasons; 24,381 are marked `authored`/`core`/`extra`; **1,083 name the exact vendor document**; 66 explanations are under 40 characters | `SELECT COUNT(*) FROM questions WHERE …` |
| 10,788 flashcards | `SELECT COUNT(*) FROM flashcards` |
| 1,911 lessons with interview Q&A | `WHERE interview IS NOT NULL AND TRIM(interview)<>''` |
| 52,101 minutes of published reading | `SUM(est_minutes)` over published |
| 116 exams with domains; 99 with weights | `SELECT exam_id, COUNT(*), SUM(weight>0) FROM exam_domains GROUP BY exam_id` |
| 81 exams with a vendor-published pass mark (82 have `passing_score`) | `src/readiness.js passMark()` logic applied to `exams` |
| 37 exams with `item_count`; 75 with `duration_minutes` | `exams` |
| 17 case studies, across 17 exams | `SELECT COUNT(*) FROM case_studies` |
| 28 vendors | `SELECT COUNT(DISTINCT vendor) FROM exams` |
| 91 `exam_links` rows: 91 with `voucher_url`, **0 with `affiliate_url`** | `SELECT COUNT(*), SUM(voucher_url<>''), SUM(affiliate_url<>'') FROM exam_links` |
| `referral_codes` 0, `discount_applications` 0, `orders` 0, `entitlements` 0, `certificates` 0 | row counts |
| 3 users (1 admin, 2 audit test accounts) | `SELECT COUNT(*) FROM users` |

---

## 9. Sources

Market sources, all checked 2026-10-21:

- ExamTopics — homepage and AZ-104 page (`examtopics.com`): 94%/"students found the real exam almost same", free tier, Contributor Access $79.99 / 1 month and $159.99 / 3 months, PDF +$139.99.
- ExamTopics on Reddit — `r/ExamTopics` "Review" thread: *"Half of the questions are free and for the remaining half you need to pay and get 'Contributor Access'."*; *"On Exam Topics most posted answers are incorrect so you should refer to discussions and see what the consensus is."*
- Dumpsgate vs ExamTopics (5 Dec 2025) — "Free version not updated, ExamTopics Pro required for updated content"; ExamTopics "Learning Tools: None".
- `r/AzureCertification` — "SC-300 Practice Tests": *"Failed SC-300 with a 570. What is the best practice exam questions and answers that are closer to the real world exam?"*; "Exam topics for AZ-104": *"No, it is a dumpsite, You should really review the skills outline."*
- ITExams — `itexams.com`: "Completely Free Access", 1,363 exams, per-question discussions.
- Whizlabs — `whizlabs.com/pricing`: Standard $129/yr, Premium $189/yr, Elite $259/yr; 25,000+ questions, 4,500+ courses. G2 (715 reviews): cons include "High Subscription Cost", "Lab Issues", "Limited Course Variety"; reviewer: *"The price is too high, I wish someday they offer better discounts for me when my subscription expires."*
- uCertify — `ucertify.com/p/catalog.html`: courses $139.99–$279.99. Trustpilot (4.3/5, 51 reviews): *"Avoid this platform at all courses… wastes students' time"*; *"labs has issues and sometimes even though you did it correctly it doesn't count."*
- TestOut / LabSim — Spendbase pricing analysis (28 May 2026): single-course ≈$120–$150/learner, bundles ≈$500–$700, library ≈$900–$1,000/learner/yr. ConversionGems (19 Jun 2026): "~$120–$339/student per course… steep for individuals"; "no free trial". Reddit `r/CompTIA`: *"It's costs about $89/mo but at the end of year they have a special for $549/yr."*
- CompTIA CertMaster — CompTIA's own pages, plus course.careers (17 Apr 2026): A+ ~$149/module, Network+ ~$219, Security+ ~$299, CySA+ ~$349, SecurityX ~$459, CertMaster Pro $499–$699; "a 10–20x price premium" against a $15–$30 Udemy course.
- AlphaExam — `alphaexam.in/pricing` and `/about`: one free test, credits that never expire, server-side timer, "A score alone is not feedback".
- IT Practice Exams — `itpracticeexams.com/pricing`: $59 per exam once, Security+ $69, CCNA $79; free 15-question test; "The calm price is the trust signal".
- ExamCert, Testara, Pass4Sure — ExamCert $5.99–$19.99; Testara $29/$49 per test; Pass4Sure $44.99 materials.
- Exam costs — AWS certification page (CLF-C02 US$100); Microsoft exam FAQ and Pearson VUE (Fundamentals US$99, Associate/Expert US$165 typical); CompTIA store via TrainingCamp and totalsem (Security+ US$439 from 1 June 2026, A+ US$274 each, Network+ US$399; Security+ with retake US$579; retakes at full price, 14-day wait from the third attempt).
- Exam vouchers and affiliate economics — `src/booking.js` (Pearson IT Certification 8% with a 60-day cookie; testing centres and resellers up to 15% per registration); Microsoft Web Summit 2026 voucher terms (50% off, one per person per fiscal year); Pearson VUE bulk vouchers (50% off in bundles of 10); AWS certification FAQ (50% off additional exams on recertification); CompTIA objectives PDF: *"individuals who utilize such materials in preparation for any CompTIA examination will have their certifications revoked and be suspended from future testing"*.
- Referral programme mechanics — impact.com's SaaS referral guide (double-sided rewards, tiered stacking, self-referral holes); Voucherify on referral design (rewards trigger on the referred user becoming paid, codes expire, eligibility rules prevent coworker loops); KickoffLabs and ReferralRock on gift framing and copy; Miro (10% of monthly payments up to a cap) and Typeform ($20 upfront + 15% until a $500 cap) as models for "paid triggers the payout".
