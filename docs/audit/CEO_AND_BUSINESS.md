# CertForge — CEO / Business Audit

**Date:** 2026-10-20
**Author:** CEO/founder audit (business only; no code was modified)
**Scope:** `C:\CertForge` (schema, routes, content pipeline, docs) and the running app at `http://127.0.0.1:3000`
**Method:** read `src/db.js`, `src/queries.js`, `src/routes/*`, `src/settings.js`, `src/publicExam.js`, `src/mail.js`; queried `data/lms.db` read-only; fetched and read the live pages `/`, `/catalog`, `/vendors`, `/courses/:slug`, `/lessons/760`, `/lessons/760/quiz`, `/practice/SC-300`, `/flashcards`, `/exam`, `/progress`, `/settings`, `/admin`, `/sitemap.xml`, `/robots.txt`; read `docs/HOSTING_AND_PAYMENTS.md`, `docs/EXAM_BUILD_SPEC.md`, `docs/CONTENT_TEACHING_SPEC.md`, `docs/CONTENT_POLISH_SPEC.md`, `docs/UX_RESEARCH.md`, `docs/LEARNING_SCIENCE.md`, `docs/SEO_AND_CONTENT_PROTECTION.md`, `docs/KNOWLEDGE_BANK_PROGRESS.md`; checked market prices for comparable products.

---

## 0. The verdict, up front

**The product is genuinely good. The business is exactly zero.** Not "under-built" — literally zero: there is no way to pay for anything, no pricing page, no checkout, no entitlements table, no lead capture, no email list, no sharing loop, and — the detail that decides everything — **the site is not even deployed**. `HOST` defaults to `127.0.0.1`, `LMS_PUBLIC_URL` is unset, and the sitemap that Google would crawl points at `http://127.0.0.1:3000/`. The SEO engine, the 78 indexable pages, the sample-questions-per-exam surface, the referral codes, the three price bands, the discount engine — all of it is built, switched off, and pointed at nothing.

Meanwhile the library is over-built by an order of magnitude: **92 exams, 75 published courses, 16,893 published questions, 1,068 lessons, 4,062 spaced-repetition cards, 9 case studies — and 11 users, 10 of which are the smoke-test bot, 1 of which is the founder.** One lesson completed. One quiz attempt. Zero practice attempts. Zero referral codes generated, zero discount quotes issued.

You have built a university and there are no students, and the lecture hall is not open for business.

The good news is in §3: the marginal cost of the content you have already built is **$0.00**, and the marginal cost of serving one more exam to one more paying subscriber is **$0.00**. That is the entire business case. Everything else in this document is packaging, distribution, and one structural change to how the product is sold.

---

## 1. What the product actually is, from a buyer's point of view

CertForge is a browser-based study-and-practice system for one IT, cloud or vendor certification at a time. A working professional — no prior exposure to the subject, a phone or a laptop, twenty minutes in the evening, no access to the product console — lands on it four to eight weeks before an exam that costs $165 (SC-300) and often three times that for a professional-level track. What they get is a structured reading of the subject written for a beginner rather than a summary, with every term defined on first use; a per-lesson knowledge check; a large question bank for that exam (150–450 items) in which **every one of the four options carries its own written reason for being wrong**, not just the right answer; a difficulty-graded, domain-weighted, never-repeating practice draw; a timed exam simulator with case studies; spaced-repetition cards generated from the lessons' own key terms; and a readiness score that tells them which of the exam's official domains they are weakest in. It is free to read, free to quiz, free to practise, free to simulate. It does not yet cost anything, and there is nowhere to pay.

That is the product. **Its value is the explanation, the structure, and the honesty of the material — not the question count.** A buyer with a $165 exam and a deadline will pay for a trustworthy verdict, not for 443 more questions they cannot tell apart from a free dump site.

---

## 2. The revenue model

### 2.1 What exists today (all of it unused)

The revenue machinery was sketched and then never connected:

| Asset | Where | State |
|---|---|---|
| Band price list `{ A: 900, B: 50000, C: 50000 }` (=$9 / ₹500 / ₹500) | `src/queries.js:1424` | Hard-coded constant |
| Referral discount 10% first / 5% after | `src/queries.js:1425-1426`, `1496-1526` | Live endpoint `POST /settings/discount` returns a quote — for a purchase that cannot happen |
| Referral code minting + `/settings` UI | `src/queries.js:1440-1487`, `src/routes/study.js:365-373`, `:210-215` | Live. `referral_codes` table: **0 rows** |
| `discount_applications` table | `src/db.js:357-370` | **0 rows** |
| `payments` / `entitlements` / `price_bands` / `price_quotes` / `coupons` tables | — | **Do not exist.** `src/queries.js:1493-1495` says so explicitly |
| Three-band pricing + Band C discount engine | `docs/HOSTING_AND_PAYMENTS.md` §2 | A well-reasoned **plan**. The doc's own status table: "Payments, entitlements, checkout, quotes, coupons, ads — **Not built**" |
| Free-to-study promise on every public page | `src/publicExam.js:141-148` | Hard-coded: "Every lesson, lab, question and explanation in this course is free" |

The schema in `src/db.js` has 30 tables. **None of them is about money.** There is no organisation, no seat, no licence, no plan, no trial, no invoice, no entitlement. Roles are `admin` and `learner` only (`src/db.js:31`).

### 2.2 The three SKUs I would put on it

#### SKU 1 — **Exam Sprint Pack** (consumer, per exam, one-time)

- **What it contains:** the timed exam simulator (case study + non-reversible drill), three full-length mocks built from that exam's official domains and weights, a scored readiness report with a pass/fail verdict against the vendor's published passing score, the "final revision" pack (notes + SRS cards for that exam only), and — after the change in §5.2 — the remainder of that exam's question bank beyond the free diagnostic slice.
- **Price:** **$29** Band A · **₹499** Band B (India) · **₹399** Band C.
- **Why $29 and not the $9 already in the code:**
  - The exam voucher for the same certification is **$165** (SC-300, vendor price). $29 prep against a $165 exam is a 5.6x discount — easy to justify. $49 would be 3.4x. $9 is 18x, which is the price of a coffee, and signals "free with a tip jar".
  - The comparable market is far above $9: **MeasureUp SC-300 practice test $99; Mindhub $99; Boson $99–149; CertsInfinity $55/exam; CertsQill $29–79 (most $49); Pocket Prep $35; TutorialsDojo $14.99–$20; Certstud $50–100/cert; ExamTopics paid contributor access $79.99–229 for a single exam.** CertForge's bank is a superset of what $49 buys (200–450 questions *with per-option reasoning*, plus lessons, plus SRS, plus a simulator).
  - **$9 is a 3–5x giveaway in Band A.** It is the single largest, cheapest pricing error in the business and it is one constant in one file (`src/queries.js:1424`).
- **Why keep ₹499 and not convert it:** the founder's own reasoning in `docs/HOSTING_AND_PAYMENTS.md` is right and I am not going to argue with it — ₹500 is not a converted $9, converting would price the exam out of reach for exactly the people who need it, and India is the reach market. Keep Band B/C as *prices*, not conversions.
- **One correction to the current plan:** `HOSTING_AND_PAYMENTS.md` says the paid layer is "3–5 near-exam-style practice quizzes". **That is worth close to nothing.** A buyer who already has 16,893 free questions with per-option explanations will not pay $29 for five more quizzes. The paid layer must be the *verdict* (mock + readiness + readiness certificate), not more questions. See §7.

#### SKU 2 — **All-Access Pass** (consumer, annual) — **this is the SKU that matters**

- **What it contains:** every one of the 75 tracks, plus every exam added or refreshed during the 12 months, plus the simulator and mocks for all of them.
- **Price:** **$79/yr** (Band A) · **₹4,999/yr** (Band B/C). Not a rolling monthly subscription — see below.
- **Why an annual pass and not monthly:** the buyer is studying for *one* exam over four to eight weeks and then they are gone. A monthly subscription creates guaranteed churn, needs recurring-billing compliance (`HOSTING_AND_PAYMENTS.md` already flags that one-time payments dodge the RBI e-mandate rules that subscriptions bring back), and under-sells the catalogue. An annual pass matches the actual usage pattern and keeps the relationship alive past the exam.
- **Why $79 and not $29:** the All-Access buyer is the buyer who has already decided to take more than one cert, or who wants the library on their shelf. $79 is 2.7 Sprint Packs; the buyer who takes two exams a year breaks even and the buyer who takes four is pure margin.
- **Why this is the SKU with the best economics:** the marginal cost of the 2nd…75th exam to a subscriber is **$0.00** (one SQLite file of 33 MB on a free Oracle VM; `data/lms.db` is 34,725,888 bytes). One $79 subscriber returns the same revenue as **8.8 buyers at $9** — with 1/8.8 of the sales effort, 1/8.8 of the payment fees and 1/8.8 of the support. It is the only lever that scales revenue without scaling work.

#### SKU 3 — **Self-Hosted / White-Label Licence** (B2B, per organisation or per seat)

- **Who buys:** IT training academies and bootcamps (there are thousands in India alone), corporate L&D teams running a certification cohort, colleges and universities with a cyber/security track, and consultancies that already resell "exam prep + labs" bundles. They want to *own* the content under their own brand, because their student is buying their course, not yours.
- **What they get:** the deploy kit that already exists and works (`Dockerfile`, `docker-compose.yml`, `deploy/DEPLOY.md`, `deploy/backup.sh`, `deploy/systemd/`, `.env.example` at 8.3 KB), the admin console (course/module/lesson/question CRUD, user approval, role management), their own content alongside CertForge's, white-label branding, their own domain, their own infrastructure. Zero inbound ports, Cloudflare tunnel, SQLite, no npm dependencies — an academy admin can run it.
- **Price:** **$2,400/yr for up to 50 named users, or $12/seat/yr with a 25-seat minimum ($300/yr floor); $6,000/yr for an unlimited-seat licence with their branding and priority support.**
- **Why the price is defensible:** a training academy charging ₹15,000–₹40,000 per student for a certification course needs a per-student practice bank; at 40 students that is a $480/yr spend against a revenue of $50k+/yr. The alternative is ExamTopics paid access ($80–229 per exam per student) or writing their own (which is exactly what you would be competing with — and which you built in three days).
- **Why this SKU has the best margin per engineering hour:** the content is a sunk cost, the hosting is on *their* servers, and support is a forum/email. But it needs an organisation model that does not exist today (no `orgs` table, no seats, no licence key, no branding flags), so it is **M–L effort, ~2 weeks**, and it needs a different buyer (sales, not product). Do it third, and only after SKU 1 has produced three paying customers you can reference.

#### What I would NOT build

- **A content marketplace for third-party authors.** Cold start both ways: no authors until there are buyers, no buyers until there is differentiated content, and your authors are exactly the people with the same free-tier LLM tooling you have, so they will build it themselves. Plus a moderation and exam-dump-contamination burden you cannot afford. Revisit in 12 months, if ever.
- **The ad slot on free pages.** `HOSTING_AND_PAYMENTS.md` §2 lists it as a promise. At this traffic scale ad revenue is pennies, and it costs you the one thing you own: the trust of a learner who is trying to pass a $165 exam. Delete the line.
- **A monthly subscription.** Covered above — wrong shape for a one-exam buyer, and it drags in recurring-billing compliance.

### 2.3 Price summary

| SKU | Band A | Band B (India) | Band C | Unit | Effort to ship |
|---|---|---|---|---|---|
| Exam Sprint Pack (per exam, one-time) | $29 | ₹499 | ₹399 | per exam | part of SKU 1 build |
| All-Access Pass (annual) | $79/yr | ₹4,999/yr | ₹3,999/yr | per person | S (1 entitlement kind) |
| Self-Hosted Licence | $2,400/yr (≤50 seats) · $12/seat above 25 · $6,000/yr unlimited | — | — | per org | M–L (~2 wks) |

---

## 3. Unit economics

### 3.1 What a bank costs to produce

The honest answer: **almost nothing in cash, and the real cost is your attention, which is why you are currently over-building.**

Evidence from the repo:

- The build pipeline is `tools/generate-content.mjs` (48 KB), which drives **Gemini, OpenAI or OpenRouter** with a free-model default (`DEFAULT_MODELS` at line 86 includes `nvidia/nemotron-3-ultra-550b-a55b:free`); the only API key set in this environment is `OPENROUTER_API_KEY`. The polish pass currently running on this very machine is `tools/polish-exam.mjs --file=seed/courses/aws-solutions-architect-professional.json --model=minimax/minimax-m3.1-flash:free` — a free model.
- `docs/KNOWLEDGE_BANK_PROGRESS.md` records the entire 92-exam library landing **between 2026-10-17 and 2026-10-20** — three days of wall clock, with parallel agents. The closing entry reads: "92 of 92 exams now have a real bank… 75 published courses, 17,713 questions, 1,220 lessons."
- Git history: 300 commits, of which the overwhelming majority are `Auto-save <timestamp>` at five-minute intervals. First commit 2026-10-17, last 2026-10-20.

**So: an exam bank costs ~1/92 of three days of parallel agent time — roughly 45 minutes of elapsed build time — plus one polish session, plus a human/agent verification pass.** In cash terms, at free-tier models, **$0.00**.

### 3.2 Realistic cost per 1,000 questions

| Component | Estimate | Basis |
|---|---|---|
| LLM generation | **$0** | free-tier models (`nvidia/nemotron-3-ultra:free`, `minimax/minimax-m3.1-flash:free`, Gemini free tier). At a *paid* rate of ~$3/M output and ~4k tokens/question of prompt+output, 1,000 questions ≈ 4M tokens ≈ **$12** — i.e. even if every free tier vanished tomorrow, the whole library costs ~$215 to regenerate. |
| Polish pass | **$0** | same free models; `tools/polish-exam.mjs` reuses one |
| Verification / QA / repair | **the real cost** | the validator, the gold-check, the duplicate scans, the ~30 one-off patch scripts, and the human review behind them. At ~1 minute of attention per question, 1,000 questions ≈ 17 hours; at a loaded $30/hr that is **~$500**. |
| **All-in, cash** | **~$15** | if you only count API spend |
| **All-in, loaded** | **~$500–900 per 1,000 questions** | if you count your own review time at $30–50/hr |

Per exam bank (≈225 questions average): **$110–200 all-in, or ~$5 in cash.**

### 3.3 Serving cost

| Item | Cost | Basis |
|---|---|---|
| Hosting | **$0/mo** | Oracle Cloud Always Free (4 OCPU / 24 GB / 50 GB) + Cloudflare Tunnel + $10/yr domain — `docs/HOSTING_AND_PAYMENTS.md` §1 and the working `docker-compose.yml` |
| Database | $0 | one 33 MB SQLite file |
| Per-learner marginal cost | **≈ $0.00–0.01/mo** | SQLite on a 4-core VM; a learner does a few hundred queries per session |
| Stripe (Band A) | 2.9% + $0.30 | on $29 = $1.14 (**3.9%**); on $79 = $2.59 (**3.3%**) |
| Razorpay (Band B) | ~2% | on ₹499 = ~₹10 (**2.0%**) |
| Band C | the danger zone | at ₹399 a flat-fee gateway's ₹15–20 minimum is **4–5%**; the founder's own "floor set in money, above the fee" rule in `HOSTING_AND_PAYMENTS.md` is correct and must be honoured |
| Support | ~0 | no chat, no tickets, no phone |

### 3.4 The margin that follows

| SKU | Price | Fee | Content cost | Gross margin | Incremental margin on the 2nd…75th exam |
|---|---|---|---|---|---|
| Sprint Pack $29 | $29 | $1.14 | ~$0 (sunk) | **96%** | 100% |
| All-Access $79/yr | $79 | $2.59 | ~$0 (sunk) | **97%** | 100% |
| Band B ₹499 | ₹499 | ~₹10 | ~₹0 | **98%** | 100% |
| White-label $2,400/yr | $2,400 | ~$0 | ~$0 | **~99%** (support is the only cost) | 100% |

**Gross margin is not the constraint. Customer acquisition cost is.**

At $9, no realistic CAC works: even a $2 CAC (a Reddit post, a YouTube mention) is 22% of revenue, and a $10 affiliate commission is a 111% loss. At $29 a $10 CAC is 34%. At $79 a $40 CAC is 51% and the business still works. **The price is not a pricing decision; it is the acquisition budget.** Which is why the per-exam $9 price is not just underpriced — it is structurally unviable, and why the All-Access pass is the answer to the question "what doubles revenue without doubling the work".

### 3.5 What a real target looks like

| Line | 12-month target | Note |
|---|---|---|
| All-Access subscribers | 500 | $39,500 |
| Sprint Pack purchases | 2,000 | $58,000 gross, ~$55,700 net of fees |
| White-label organisations | 15 | $36,000 |
| **Revenue** | **~$131,000** | gross costs: hosting $0, payment fees ~$4,000, tools $0 → **~97% gross margin** |
| CAC assumption | blended $15 | almost entirely SEO + AEO + two affiliate partners |
| **Contribution** | **~$101,000** | before your own time |

To get 2,500 buyers you need somewhere north of 250,000 qualified visitors a year at a realistic 1% paid conversion, or ~50,000 at 5%. **That traffic does not exist yet and will not exist until the site is deployed.** This is why "deploy" is not an operations task in §5; it is the revenue plan.

---

## 4. The funnel, and where it leaks

### 4.1 The funnel as it actually is today

```
Stranger
   │  Google: "sc-300 practice questions"
   ▼
/courses/sc-300-...                    ← PUBLIC, indexable, shows 6 real questions with per-option reasons
   │  "Sign in to enroll"
   ▼
/register                               ← creates the account
   │
   ▼
/pending  "An administrator needs to approve your account before you can sign in."
   │                                    ← ★ LEAK 1: hard stop. No email is sent (see below).
   ▼                                    ← ★ LEAK 2: never happens
Learner reads lessons, quizzes, practises, flashes, simulates — ALL FREE
   │
   ▼                                    ← ★ LEAK 3: there is no price, no checkout, no way to buy anything
   ▼                                    ← ★ LEAK 4: no email list, no newsletter, no capture, no reminder
Revenue: $0
```

### 4.2 The leaks, ranked by how much they cost

**LEAK 1 — The approval queue kills 100% of signups. (Fatal.)**
`src/settings.js:31-40` — `getRegistrationMode()` returns the stored setting, else `LMS_REGISTRATION`, else **`'approval'`**. The `meta` table has no `registration_mode` key and `LMS_REGISTRATION` is not set in this environment, so **the live site is in approval mode**. `src/routes/auth.js:201-207` renders: *"An administrator needs to approve your account before you can sign in."* There is one admin (you). The `/admin` console shows **10 pending accounts, all of them smoke-test bots from 2026-10-19**. A real stranger who signs up today waits forever for a human who is not watching. **Fix: one setting change (`open`), plus a daily auto-approve if you keep a queue.** Cost: zero engineering.

**LEAK 2 — Email goes to a file. (Fatal for retention.)**
`src/mail.js` falls back to the `file` transport and writes to `data/outbox/`. That directory holds **66 messages, every one of them a smoke-test password reset** (I read them: `To: recover+1792159639441@example.com`). There is no `LMS_MAIL_API_URL` and no `LMS_SMTP_HOST` set. So: no email verification, no password reset for a real user, no welcome, no exam-date reminder, no re-engagement. The site is a sealed box. **Fix: configure Resend (free tier) — 30 minutes of work.**

**LEAK 3 — There is nothing to buy and nowhere to buy it. (Fatal.)**
`/pricing` returns 404. The router has 74 routes and not one of them is a checkout, a cart, a plan, a subscription, a coupon, an invoice or a payment webhook. The schema has no `payments`, no `entitlements`, no `price_bands`, no `price_quotes`, no `coupons` — only `referral_codes` (0 rows) and `discount_applications` (0 rows). And there is a live, reachable `POST /settings/discount` endpoint (`src/routes/study.js:376-394`) that will happily quote you $9 minus 10% for an exam — a pricing engine attached to a purchase that cannot occur.

**LEAK 4 — No owned audience. (Severe.)**
Grepping the whole of `src/` for `newsletter|subscribe|waitlist|lead` returns nothing. There is no email capture, no lead magnet, no waitlist, no "free 40-question diagnostic" landing page, no comparison page, no affiliate slot. The only audience you will ever have is whatever Google sends you, and Google cannot send you anything while the sitemap says `http://127.0.0.1:3000/`.

**LEAK 5 — The site is not deployed. (Fatal, and the cheapest to fix.)**
`server.js` binds `HOST=127.0.0.1` by default; `LMS_PUBLIC_URL` is unset; `docs/HOSTING_AND_PAYMENTS.md` §1 has a complete, working Oracle + Cloudflare Tunnel kit; `docker-compose.yml` is written and correct; `deploy/DEPLOY.md` exists. **None of it is switched on.** The 78 indexable URLs, the JSON-LD, the `robots.txt` that blocks 20 AI training crawlers while allowing Googlebot and Bingbot, the per-exam sample questions with per-option reasoning — the entire organic engine — is aimed at localhost.

**LEAK 6 — No return loop. (Severe.)**
The product has a streak, 4,062 SRS cards with due dates, a readiness score, a `user_prefs.exam_date` field, an onboarding wizard that already asks for the exam date, and a `daysRemaining` calculation. That is a complete re-engagement machine — and there is no channel to run it on. A learner who signs up on Monday and does not return on Tuesday is gone forever, and you will never know they existed.

**LEAK 7 — Nothing is shareable. (Moderate.)**
The referral code generator works, the settings page renders the code, the copy reads "A learner's first purchase gets 10% off" — **and there is no purchase.** `referral_codes`: 0 rows. There is no share button, no result page that can be screenshotted, no "your exam is in 12 days" card, no certificate of readiness to post to LinkedIn. **A referral programme with no product to refer is a dead branch, and it is the cheapest viral loop you have.**

**LEAK 8 — The landing page does not ask for anything. (Moderate.)**
The signed-out `/` shows the hero ("Learn the exam, not the wording"), the counts (1,068 lessons / 16,893 questions / 75 tracks / 15 vendors), a vendor breakdown, six featured tracks, and three links: **Sign in / Create account / Browse the library.** There is no "Get the SC-300 pack", no price, no "free diagnostic", no email field, no exam picker that leads somewhere. The strongest asset on the page — a 75-track library across 15 vendors — is presented as a statistic, not as an offer.

### 4.3 What is missing, as a list

- Pricing page. Checkout. Payment provider. Entitlement table. Webhook handler. Receipt. Refund. Coupon redemption (a `coupons` table, referenced by the discount design, does not exist).
- Email capture, welcome sequence, exam-date reminder, SRS-due nudge, re-engagement/win-back, post-exam "you passed / you didn't" flow.
- Any sharing surface.
- A deployment, a domain, and `LMS_PUBLIC_URL` set.
- A lead magnet. (The best one you already have: **"Free SC-300 readiness check — 40 questions, 15 minutes, a score and your weakest three domains."** It costs you a query you have already written and it converts.)
- Any instrumented funnel. There is no analytics, no event table, no conversion metric. `audit_log` records `login.failed`, `account.registered`, `login.success`, `password.reset_requested` — 261 registrations and 258 logins, **all smoke-test bots**, and **not a single one of them a real person**.

---

## 5. The three highest-leverage changes

### Change 1 — **Ship the money path: payments, entitlements, a `/pricing` page, and a real paid Exam Sprint Pack**

**What it is.**
Add three tables (`payments`, `entitlements`, `price_bands`), one checkout, one signed webhook handler, one entitlement check inside the quiz/practice/exam routes, and one `/pricing` page that says what free is and what $29 buys. Wire the existing `BAND_PRICES_MINOR` constant to a real quote, and change `A: 900` to `A: 2900`.

**Why it moves revenue.**
Everything else is arithmetic on a number that is currently zero. It also converts the largest sunk asset in the business — 16,893 questions of explained content — into something billable, and it makes the referral machinery (10%/5%, code minting, `discount_applications`) real for the first time.

**Effort.** **M** — about 5–8 engineering days: schema + migration (0.5d), checkout page + server-side band selection (1d), Stripe (1d), Razorpay (1d), webhook + idempotency + entitlement grant (1d), the entitlement gate in the quiz/practice/exam routes (1d), `/pricing` page + copy (1d), receipt + failure handling (1d).

**Engineering cost.** 5–8 days. Plus a business entity and KYC before Razorpay will pay out — `HOSTING_AND_PAYMENTS.md` correctly identifies this as the longest lead time in the plan. **Start the entity and KYC the day you read this, before writing code**, because it is the one item on the critical path that is not engineering.

**Do this first, and do not do anything else until it is done.**

---

### Change 2 — **Open the gate and turn the free product into the funnel**

**What it is.**
(a) Set registration to `open` (one admin setting, zero code). (b) Configure a real mail transport (Resend free tier) and turn on email verification. (c) Put an email capture and a "free readiness check" on every public course page and on `/`. (d) Send a four-message sequence: welcome → "your exam is in N days, here is your weakest domain" → SRS cards due → "your readiness is 62%, here is what moved". Every field you need already exists: `user_prefs.exam_date`, `daysRemaining`, the readiness computation, `flashcard_reviews.due_at`. (e) Put a real CTA on the landing page. (f) Make the referral code pay: the discount and the code are already wired to a quote; they need to attach to a completed purchase and to a shareable result.

**Why it moves revenue.**
Leak 1 currently converts 100% of signups into 0% learners. Fixing that is worth more than any feature you could build. And the re-engagement email is the difference between a learner who buys a $29 pack in week 3 and one who never comes back. In a business whose only asset is a 4–8 week attention window, **the weekly return is the revenue**.

**Effort.** **M** — 5–7 engineering days: open registration + verification (0.5d), mail transport + templates (1d), capture + lead magnet endpoint (1d), the sequence scheduler (2d), landing-page CTA (0.5d), referral-to-purchase wiring (1d).

**Engineering cost.** 5–7 days. **Plus, and do not skip this: deploy the site.** Setting `LMS_PUBLIC_URL`, running `docker compose up -d --build` on the Oracle Always Free VM, wiring the Cloudflare Tunnel, and pointing the domain at it is roughly one day of work (the kit and the docs are already written) and it is the precondition for every single number in this document.

---

### Change 3 — **Sell the catalogue, not the exam: add the All-Access pass and raise the Sprint Pack to $29**

**What it is.**
One new entitlement kind (`all_access`), one price row, one checkout variant. Alongside it, raise `BAND_PRICES_MINOR.A` from `900` to `2900` and `BAND_PRICES_MINOR.B/C` from `50000` to `49900`/`39900`.

**Why it moves revenue — this is the "one thing that doubles revenue without doubling the work."**
The marginal cost of the 2nd…75th exam is **$0.00**. The catalogue is 75 exams of content that already exists and already costs nothing to serve. Today the plan monetises **one exam per customer for $9** — that is 1/75th of the asset, sold once, forever. Two consequences follow:

1. **One $79 All-Access subscriber returns the same revenue as 8.8 Sprint-Pack buyers at $9**, while costing 1/8.8 of the sales, fee and support effort. Packaging, not production.
2. **It fixes the CAC problem.** At $9 no acquisition channel can work (a $10 affiliate commission is a 111% loss). At $79 a $40 CAC is survivable. The price *is* the marketing budget, and the current price is set below zero.

It also gives the free tier a job: a free starter pack that creates a reason to come back, with All-Access as the "I'm serious, give me the library" answer.

**Effort.** **S** — 1–2 engineering days (one entitlement kind, one price row, one checkout option, one pricing page section). **This is the highest revenue-per-day change in the document.**

**Engineering cost.** 1–2 days.

---

### Runner-up (do it next, not now): the self-hosted white-label licence

$2,400/yr × 15 orgs ≈ $36,000/yr at ~99% margin, using content you already own and infrastructure the customer runs. It requires an organisation model that does not exist (no `orgs`, no seats, no licence key, no branding flags) — **M–L, ~2 weeks** — plus a sales motion you have never run. Build it after Change 1 has three paying customers to reference, and after Change 2 has a live site to point at.

---

## 6. What to stop doing

I am going to be blunt, because this is where the money is being burned.

**1. Stop expanding the catalogue. Freeze content at 75 tracks.**
92 exams are built. 6 are already retired (ANS-C01, AZ-204, AI-102, AZ-500, SAP-ABAP, SC-400) and 3 more retire within weeks — **MS-102 on 2026-11-30, DVA-C02 on 2026-11-30, SAP-C02 on 2026-11-16**. Every new exam is a permanent maintenance liability with no revenue attached, because the funnel converts 0% of visitors. The library is already 20x more than your distribution can absorb. **Spend the next 90 days on payment and distribution, not on exams.** If you want to spend content effort, spend it on the 20 tracks with the best search demand and the worst current quality — not on track #93.

**2. Stop the one-off patch-script treadmill. This is the most expensive habit in the repo.**
`tools/` holds ~160 scripts, and a large share of them are single-use surgical fixers written against a JSON file that is then re-seeded into the database. There are **9** `patch-polish{,2..8}.mjs`, **12** `ledger-append{,2..11}.mjs`, **13** `add-styles{,2..12}.mjs`, plus `dbg-*`, `db-*`, `show-*`, `fix-*`, `patch-*`. Roughly 34 of them are the same idea with a different number. This is what a pipeline with **no single source of truth** looks like: every content change requires a new write-only script to reconcile the seed file with the database, and the scripts accumulate forever.

The bill is visible in the data. On the live bank I measured **4.4% of the 70,747 per-option reason strings are truncated mid-word** — 956 of SC-300's 1,772 (54% of that course's reasons), 433 of SC-400's. On the public page for your flagship track, a learner reads:

> *"Correct. Custom roles support all three scopes: tenant, app registration, and administrative unit. **This reflects the.**"*

That is the single most-compromised surface in the product: the public page that Google indexes and that strangers read to decide whether to trust you. **Fix the pipeline, not the symptom.** One canonical path (`seed/courses/*.json` → validate → apply → DB), a validator that rejects a reason string ending mid-word, and delete the 34 patch scripts. If you need to correct content, correct it in the seed file and re-apply.

**3. Stop chasing the "gold" texture metric.**
Your own spec (`CONTENT_POLISH_SPEC.md` §1) targets: prompt 200–280c, scenario grounding 40%+, explanation 200–260c, option reasons 95–120c. Measured on the live bank:

| Metric | Target | Actual |
|---|---|---|
| Prompt length | 200–280c | **206c** (in band) — but **18.7%** are under the 180c floor |
| Scenario grounding | ≥40% | **21.1%** |
| Explanation length | 200–260c | **223c** (in band) |
| Option reason length | 95–120c | 96c (in band) |
| Correct-vs-distractor ratio | 0.95–1.15 | **1.05** (in band) |

Two thirds of the bank is at gold. Polishing all 17,713 questions to move a scenario-grounding statistic from 21% to 40% is a large agent-time spend on something a buyer cannot observe and a reviewer cannot measure reliably. **Ship the "reads like the real exam" fix on the 20 highest-traffic tracks and let the rest be.** Also: the fix must be paired with the truncation fix above, or you will polish 9,000 strings and truncate them again.

**4. Stop the six design themes.**
`user_prefs.design` ships Pro, Campus, Arcade, Balance, Zen and Studio, each a complete CSS direction, plus 8 colour themes and 8 accents — a large fraction of the `add-styles{,2..12}.mjs` tail. The UX research you commissioned says it plainly: *"Deliberately neutral. It will not feel like a personality, it will feel like a tool."* For a $29 buyer that is worth $0. For a $2,400/yr institution buyer, white-label branding is worth real money — but that is **one** `brand_name`/`primary_colour` field, not six directions. Keep `studio` + `studio-light`; delete the rest.

**5. Stop building features nobody has used.**
`lesson_labs` has **29 rows** for a 1,220-lesson library. `case_studies` has **9**. The dashboard carries a heatmap, badges, habits, a widget picker, 6 designs, a streak-freeze economy, a "next best action" engine and a mastery matrix. The usage data is unambiguous: **11 users total, 10 of them the smoke-test bot, 1 lesson completed, 1 quiz attempted, 0 practice attempts, 53 enrolments and 1 `lesson_progress` row.** Features are not your constraint. Distribution and a way to take money are your constraint. Put a freeze on new learner-facing surface area until Change 1 and Change 2 are done and you have 100 real learners.

**6. Stop the ad-slot plan.** Covered in §2.2. Delete the line from `HOSTING_AND_PAYMENTS.md`.

**7. Stop the "3–5 near-exam-style practice quizzes" paid layer.** It is the wrong thing to charge for. Charge for the *verdict*. See §7.

---

## 7. The single biggest risk, and the cheapest hedge

### The risk

**The free tier gives away precisely the thing that makes CertForge better than the free alternatives, and the paid layer as currently designed is worth close to nothing to a buyer who already has 16,893 free questions with per-option reasoning.**

This is the risk that survives even after the payment path ships. Here is the trap in full:

- `src/publicExam.js:141-148` states, on every public page: *"Every lesson, lab, question and explanation in this course is free."*
- `HOSTING_AND_PAYMENTS.md` plans to charge for "3–5 near-exam-style practice quizzes".
- Meanwhile the free product already contains the *practice draw*: unlimited, 10/20/40 questions, difficulty-balanced, weighted to the exam's own domains, with questions already seen held back. And `/exam` gives a timed case study and a non-reversible drill to any signed-in user ("Open to any signed-in user", `src/routes/exam.js:2`).

So the paid layer is a *thinner version of something the buyer already has for free, unlimited*. Expected paid conversion: near zero. And the free tier's existence creates a second-order problem — a buyer comparing CertForge to ExamTopics (free, ad-funded, and carrying *real leaked exam content*) will conclude that the legitimate, explained, vendor-faithful product is worth less than the illegitimate one, because that is literally what the pricing says.

**This is the risk that decides the business, because it makes the whole monetisation architecture irrelevant.** Change 1 alone will produce a beautiful checkout that nobody uses.

*(Runner-up, and it becomes risk #1 the moment you have volume: **content decay and provenance.** The bank is AI-generated from vendor documentation across 15 vendors, and vendor documentation changes constantly — but nothing re-verifies it. Worse: `docs/KNOWLEDGE_BANK_PROGRESS.md` records that AZ-104 was "imported from the AZ-104 PDF question bank", and `docs/CONTENT_POLISH_SPEC.md` §"Exam-dump-derived banks" names AZ-104 explicitly — **and AZ-104 is the gold-standard template the entire pipeline is measured against** ("`seed/courses/az-104.json` is the reference bank", `EXAM_BUILD_SPEC.md`). The most load-bearing content in the product is the least defensible. `EXAM_BUILD_SPEC.md` §"Truthfulness" says leaked material "is stolen material… and copying it into the product would make CertForge a copyright problem and a certification-fraud problem". Replace AZ-104's bank with a clean rebuild from the vendor guide, and make "no dump-derived content, ever" a validator rule rather than a convention.)*

### The cheapest hedge

**Gate the verdict, not the questions — and prove it before you build it.**

The paid product should be the thing a free site cannot credibly reproduce:

1. **A real mock.** Timed, non-reversible, weighted to the exam's **official domain weights** (already in `exam_domains.weight`, populated on 288 of 385 rows), scored against the **vendor's published passing score** (already in `exams.passing_score`), in the **real exam format** (40 questions, the real time limit). The simulator already does most of this (`src/routes/exam.js`); it just grades and reports instead of just grading.
2. **A readiness verdict.** "You would pass this exam. Your weakest domain is Domain 2 (61%) and you have 3 of 4 domains above 75%." The readiness number already exists and is already shown on the Insights page.
3. **A certificate of readiness** — a shareable, dated, per-exam artifact. (There is no certificate feature in the codebase today; `grep certificate` returns nothing. This is the cheapest new thing you could add and it is the only feature I would add ahead of Change 1.)

A learner with a $165 exam and 3 weeks left pays for **certainty**, not for questions. And "certainty" is exactly what a free dump site cannot sell and what you can, because you have the domain weights and the passing score and the simulator.

**The pre-sell, which costs almost nothing and settles the whole question:**

> Put up a single landing page for **"SC-300 Exam Sprint — $29"** with a Stripe Payment Link (no code, no checkout integration, no entitlements). Point it at the 30 most recent visitors to the SC-300 course page, and at 10 people in one Telegram/Discord/Reddit community of SC-300 candidates.
> **If 10 strangers do not pay $29 for a product they can already use for free, no amount of engineering will fix it** — the problem is the offer, and you should change the offer (price, packaging, or the paid layer), not the code.
> Cost: one page, one payment link, two days. This is cheaper than the smallest change in §5 and it de-risks all of them.

Do that this week, before writing a line of checkout code.

---

## 8. Evidence index

| Claim | Where to verify |
|---|---|
| No payments / entitlements / orgs / seats tables | `src/db.js:23-371` (30 tables; only `referral_codes` and `discount_applications` touch money) |
| Band prices $9 / ₹500 / ₹500; referral 10%/5% | `src/queries.js:1424-1426` |
| "no payments table exists yet" | `src/queries.js:1493-1495` |
| Live discount-quote endpoint with no purchase behind it | `src/routes/study.js:376-394` |
| Free-to-study promise on every public page | `src/publicExam.js:141-148` |
| Registration defaults to `approval` | `src/settings.js:31-40` |
| "An administrator needs to approve your account" | `src/routes/auth.js:201-207` |
| Mail falls back to a file outbox | `src/mail.js`; `data/outbox/` (66 files, all smoke-test resets) |
| 92 exams / 108 courses (75 published) / 1,220 lessons / 17,713 questions (16,893 published) / 4,062 cards / 29 labs / 9 case studies | read-only queries against `data/lms.db` |
| 11 users, 10 smoke-test bots, 1 lesson completed, 1 quiz attempt, 0 practice attempts, 0 referral codes, 0 discount quotes | read-only queries against `data/lms.db` |
| 261 registrations / 258 logins in `audit_log`, all bots | `audit_log` action counts |
| 6 retired + 3 scheduled exams; MS-102 & DVA-C02 retire 2026-11-30, SAP-C02 2026-11-16 | `exams.status`, `exams.retires_on` |
| Site not deployed; sitemap points at 127.0.0.1; 78 indexable URLs | `http://127.0.0.1:3000/sitemap.xml`, `robots.txt`; `server.js` `HOST` default |
| 4.4% of option-reason strings truncated mid-word (SC-300: 956 of 1,772) | measured over all 70,747 `option_reasons` entries |
| Live bank is at 21.1% scenario grounding vs a 40% target; prompt avg 206c, 18.7% under the 180c floor | measured over all 17,713 questions vs `CONTENT_POLISH_SPEC.md` §1 |
| AZ-104 is dump-derived **and** is the gold-standard template | `docs/KNOWLEDGE_BANK_PROGRESS.md` ("imported from the AZ-104 PDF question bank"); `docs/CONTENT_POLISH_SPEC.md` ("Exam-dump-derived banks… e.g. AZ-104"); `docs/EXAM_BUILD_SPEC.md` ("`seed/courses/az-104.json` is the reference bank") |
| ~160 tool scripts, ~34 of them numbered one-off patch/ledger/style fixers | `tools/` directory listing |
| 6 design themes, 8 colour themes, 8 accents | `src/db.js:406` (`user_prefs.design`); `src/settings.js`; `src/appearance.js` |
| Free-tier LLM providers used for generation and polish | `tools/generate-content.mjs:39-86`; running process `tools/polish-exam.mjs --model=minimax/minimax-m3.1-flash:free` |
| $0/month hosting plan | `docs/HOSTING_AND_PAYMENTS.md` §1; `docker-compose.yml`; `deploy/DEPLOY.md` |
| Market prices cited | MeasureUp $99 (SC-300); Mindhub $99; Boson $99–149; CertsInfinity $55/exam; CertsQill $29–79 (most $49); Pocket Prep $35; TutorialsDojo $14.99; Certstud $50–100; ExamTopics paid $79.99–229; Microsoft Learn practice assessments free; SC-300 exam voucher $165 |

---

*Prepared by the CertForge founder/CEO audit, 2026-10-20. No file in `C:\CertForge` was modified in the production of this audit other than this document.*
