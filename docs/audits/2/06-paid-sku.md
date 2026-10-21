<!-- google/gemini-4-argon · 2026-10-21T16:16:48.163Z · $0.240828 -->

An operational write to `C:\CertForge\docs\audits\2\06-paid-sku.md` is not possible in this read-only environment, so the complete deliverable is presented below ready to save directly to that path.

***

# CertForge — Paid SKU & Commercial Architecture Decision

**File:** `C:\CertForge\docs\audits\2\06-paid-sku.md`  
**Author:** Chief Product Officer, Panel  
**Status:** Final Binding Resolution  

---

## 1. The Decision

**What we sell, in one sentence:**  
We sell a **variance-reduced readiness programme** (the Sprint Pack) that takes a candidate from their first free baseline mock to exam day through unlimited blueprint-weighted timed mocks, a multi-attempt score trend with domain confidence bands, a dated study plan, and targeted weak-domain drills so they do not pay a $99–$439 exam retake fee.

**What we stop selling:**  
1. **The readiness certificate** — unpaywalled immediately and converted into our free viral referral artifact.  
2. **The "exam booking discount"** — killed completely as a marketing claim; replaced with an honest direct scheduler link and transparent affiliate disclosure where applicable.  
3. **The $2,400/yr self-hosted licence SKU** — removed as a pricing-page card until SSO, multi-tenant dashboards, and a buyer exist; demoted to a footer link (`mailto:hello@certforge.example`).  
4. **The "Ready-ish" free practice verdict** — removed from `src/routes/practice.js:270` so the free practice surface stops issuing unlimited counterfeit readiness claims against a made-up 70% house mark.  
5. **Paid verdicts on exams without published vendor pass marks or live certifications** — retired exams (DP-203, SF-PDI), zero-question shells, and reference-mark-only vendors are demoted out of the primary paid promise.

---

## 2. The Three Paid SKU Options

To make any paid SKU honest, the **minimum viable truth build** (prerequisite for all options, **2.5 engineer-days**) is:
- Fix `tools/build-exam-contracts.mjs` to use `COALESCE(logistics.items, item_count)` and `COALESCE(logistics.minutes, duration_minutes)` so the 31 broken exams (including CISSP, Security+, CISA, PMP) run at their real item count and clock instead of falling back to 40 items / 60 minutes.
- Replace the `bestMock` (`ORDER BY (score/total) DESC LIMIT 1`) winner's-curse query in `src/readiness.js:203` and `src/routes/readiness.js:666` with the latest attempt plus a 3-mock rolling average and per-domain standard-error band.
- Delete the `"Ready-ish"` practice banner in `src/routes/practice.js:270`.

### Comparison of the Three Options

| Dimension | Option A: Status Quo Repaired ("Pay for Unlimited Mocks + Certificate") | Option B: The Diagnostic Gate ("Pay for the Verdict & Domain Breakdown") | Option C (CHOSEN): The Variance-Reduction Sprint ("Free Baseline + Free Cert; Pay for the Repeat Mocks, Trend & Drill") |
|---|---|---|---|
| **One-sentence buyer proposition** | Buy unlimited timed mocks and a printable readiness certificate once you pass. | Take the timed mock for free, and pay $29 to unlock your domain-by-domain readiness verdict and gap analysis. | Get 1 free mock/month and a free shareable readiness certificate when you pass; pay $29 for unlimited mocks, 3-mock trend confidence, dated countdown plan, and weak-domain drills. |
| **Certificate status** | **Paid** (locked behind Sprint Pack / All-Access). | **Paid** (bundled with the unlocked verdict). | **Free** (unlocked for any user who hits `ready`, with embedded referral code). |
| **Smallest build above the 2.5-day truth baseline** | **0.5 days** (wire Stripe/Razorpay webhook to `settleOrder()`). Total: **3 days**. | **2 days** (blur/gate `/mock/review/:id` domain table for non-payers; wire Stripe). Total: **4.5 days**. | **6.5 days** (remove cert paywall in `src/routes/readiness.js:205,495`, embed `/r/:code` on `/c/:token`, build 10-item interleaved weak-domain drill + dated countdown plan). Total: **9 days**. |
| **Value to the buyer** | **Low ($0–$10).** One mock is a noisy coin flip (+/-20.5% domain SE), and a self-disclaiming PDF has zero professional credential value. | **Negative trust.** Letting a user spend 90–180 minutes on a timed mock and holding their score hostage behind a paywall mimics the worst dark patterns in exam prep. | **High ($29–$79 against a $165–$439 retake).** Solves the candidate's real problem: knowing whether a 72% is a fluke or true readiness, and drilling the exact domain that will fail them. |
| **Effect on site economics** | **Kills the referral loop.** `0` free users can share a certificate. Conversion relies 100% on cold traffic buying a receipt. | **High immediate rage-quit; 0% organic advocacy.** Word-of-mouth dies because the "free mock" is perceived as a bait-and-switch trap. | **Maximises LTV and lowers CAC.** Free users get a real 1-mock verdict and generate public `/c/:token` pages carrying `/r/:code` referral links. Candidates 2–4 weeks from an exam convert at peak urgency to buy variance reduction (Mocks 2, 3, 4+) and the weak-domain drill. |

**Why Option C wins:** Option A contradicts the growth model (a paid certificate cannot be a top-of-funnel viral loop). Option B destroys brand trust by ambushing the learner after 2 hours of labour. Option C resolves the panel contradiction: the first mock and the certificate are the **acquisition and referral engine**; the second mock onward, the multi-mock trend band, and the weak-domain prescription drill are the **revenue engine**.

---

## 3. The Certificate, Plainly

### What `src/certificates.js` is today
Reading `src/certificates.js` and its callers in `src/routes/readiness.js` (`GET /c/:token`, `GET/POST /certificate/:id/share`, `GET /certificate/:id`):
1. **Data model:** It generates a 16-byte random alphanumeric token (`ABCDEFGHJKMNPQRSTUVWXYZ23456789`) and inserts a row into `certificates` (`token, user_id, attempt_id, exam_id, display_name, score, total, pass_mark, published, created_at`).
2. **Surface:** It renders an HTML panel at `/certificate/:id` (with a `window.print()` button) and a public, indexable share page at `/c/:token` showing the learner's chosen display name, exam name, percentage score, raw score (`score of total right`), pass mark, timestamp, and a mandatory disclaimer: *"This records a practice mock on CertForge. It is not issued by the certification vendor, it is not a credential, and it does not mean the real exam will be passed."*
3. **Gate:** In `src/routes/readiness.js:205` and `495`, creating or viewing the certificate is hard-gated behind `hasEntitlement(user.id, 'exam', exam.id) || hasEntitlement(user.id, 'all', exam.id)`, redirecting non-payers to `/pricing`.

### Who it is for, and whether we should sell it
It is **not** for employers, HR departments, or compliance auditors—nobody hires or promotes a candidate based on a self-asserted practice test receipt where the user can type any string into `<input name="name">` (`src/routes/readiness.js:184`). 

It is for **peers, study groups, Discord/Reddit communities, and LinkedIn connections** as a milestone brag ("I just hit 78% on a full-length CISSP mock"), or for a team lead reimbursing an exam voucher who wants proof the candidate practiced before booking. **It should never be the thing we sell.** Charging $29 for a self-disclaiming HTML print view insults the buyer and throttles our only built-in social proof loop to zero.

### What it becomes instead, and what that does to the referral design
1. **Free upon readiness:** Remove the `hasEntitlement` check from `POST /certificate/:id/share` (`src/routes/readiness.js:205`) and `GET /certificate/:id` (`src/routes/readiness.js:495`). Any learner who reaches `verdict.level === 'ready'` (or passes a 3-mock rolling average for Sprint Pack holders) can mint and share `/c/:token` for free.
2. **Honest badge differentiation:** Free certificates state *"Verified Single Timed Mock (`attempt.total` items)"*; Sprint Pack certificates state *"Verified Multi-Mock Readiness (`N` timed mocks across `M` days)"*.
3. **The referral engine hook:** When `createCertificate()` runs or `/c/:token` renders, look up (or auto-mint via `getOrCreateReferralCode(cert.user_id)`) the learner's referral code. Replace the dead generic buttons on `/c/:token` (`<a href="/catalog">Prepare for it</a>` and `<a href="/pricing">See the plans</a>` at `src/routes/readiness.js:154-155`) with:
   - Primary CTA: **`Take the free ${cert.exam.short_code} readiness mock →`** linking to `/r/${code}?exam=${cert.exam_id}` (which sets the `lms_ref` cookie, grants the friend a **2nd free timed mock in their first 14 days**, and takes **15% off** their first paid order).
   - Secondary CTA: **`Get 15% off the ${cert.exam.short_code} Sprint Pack`** (automatically applying `${code}`).
4. **Resolution of the Growth vs. Learning conflict:** By making the certificate free, the 95% of learners who never pay still generate public, exam-specific landing pages (`/c/:token`) when they pass their monthly free mock, feeding the two-sided referral loop at zero marginal cost.

---

## 4. The Price Ladder

### Audit of Current Prices in `src/pricing.js`
Today, `PRICES_MINOR` in `src/pricing.js:76-79` defines:
- **Band A (Rest of World, USD):** Sprint Pack = `2900` ($29.00) | All-Access = `7900` ($79.00/yr)
- **Band B (India, INR):** Sprint Pack = `49900` (₹499 / ~$5.95) | All-Access = `499900` (₹4,999 / ~$59.50/yr)
- **Band C (67 Low/Lower-Middle Income Countries, INR):** Sprint Pack = `39900` (₹399 list, dropping via `bandCDiscount` up to ₹150 off down to ₹249; floor `5000` = ₹50) | All-Access = `499900` (₹4,999/yr)

### Are the prices right?
1. **Band A ($29 Sprint / $79 All-Access) is right and should stay.** It sits calmly below the subscription resentment threshold while capturing strong margin.
2. **Band B All-Access (₹4,999) is mispriced (a 10.0x multiple of the ₹499 Sprint Pack).** In Band A, All-Access ($79) is **2.72x** the Sprint Pack ($29)—meaning anyone sitting 3 exams in a year upgrades automatically. In Band B, ₹4,999 is **10.02x** the Sprint Pack—a learner would have to sit **eleven exams in one year** for All-Access to make sense! Worse, ₹4,999 (~$60) is 76% of the US price while the Sprint Pack is 20% of the US price.
3. **Band C is broken in two ways:** First, pricing Nigeria (`NG`), Kenya (`KE`), Ghana (`GH`), and Bangladesh (`BD`) in **Indian Rupees (`INR`)** creates card-issuer rejections and cognitive friction outside South Asia. Second, All-Access in Band C is `499900` (₹4,999)—a **12.5x multiple** of the ₹399 Sprint Pack list price and **20.1x** the ₹249 engaged price, with `bandCPrice()` (`src/routes/pricing.js:285`) only running when `plan === 'sprint'`.

### The Corrected Price Ladder & Market Arithmetic

| SKU | Band A (RoW — USD) | Band B (India — INR) | Band C (Lower-Income — USD display / local card, or INR) |
|---|---|---|---|
| **Sprint Pack** (1 exam, no expiry) | **$29** (`2900` cents) | **₹499** (`49900` paise, ~$6) | **$9** (`900` cents) / **₹399** list (`39900` paise) -> **₹249** (`24900` paise) with max ₹150 progress/urgency discount |
| **All-Access** (all exams, 1 year) | **$79** (`7900` cents) | **₹1,499** (`149900` paise, ~$18) | **$25** (`2500` cents) / **₹999** (`99900` paise, ~$12) |
| **All-Access : Sprint Ratio** | **2.72x** (breakeven at 3 exams) | **3.00x** (breakeven at 3 exams) | **2.78x** USD / **2.50x** INR list (breakeven at 3 exams) |
| **Referral Net (15% off 1st order)** | **$24.65** Sprint / **$67.15** All | **₹424** Sprint / **₹1,274** All | **$7.65** (₹212 engaged) Sprint / **$21.25** (₹849) All |

#### Arithmetic Against the Market Anchors (from `GROWTH.md` §1.1 & §1.3)
1. **Against the Exam Retake Fee (the primary buyer anchor):**
   - **CompTIA Security+ / CySA+ / PenTest+ ($439 US attempt, full price on retake):** A $29 Sprint Pack is **6.61%** of one exam attempt (`29 / 439 = 0.06605`). Saving one retake yields a **15.1x return** (`439 / 29 = 15.14`).
   - **CompTIA A+ ($274 x 2 = $548 total):** $29 is **10.58%** of one core exam (`29 / 274`).
   - **Microsoft Associate/Expert (AZ-104, SC-300, MD-102 — $165 US; ~₹4,800 + 18% GST = ₹5,664 in India):**
     - In Band A: $29 is **17.58%** of the exam fee (`29 / 165`), a **5.69x return** on avoiding one retake.
     - In Band B: ₹499 is **8.81%** of the ₹5,664 Indian exam fee (`499 / 5664`), an **11.35x return** on avoiding one retake.
   - **AWS Cloud Practitioner / Microsoft Fundamentals ($100 / $99 US; ~₹3,696 + GST = ₹4,361 in India):**
     - In Band A: $29 is **29.0%–29.3%** of the exam fee (`3.4x` retake ROI).
     - In Band B: ₹499 is **11.4%** of the Indian exam fee (`8.7x` retake ROI).
2. **Against Competing Prep Products:**
   - **ExamTopics Contributor Access ($79.99 / 1 month, $159.99 / 3 months per exam):** Our $29 non-expiring Sprint Pack is **63.7% cheaper** than 1 month and **81.9% cheaper** than 3 months of ExamTopics, with zero certification-revocation risk.
   - **IT Practice Exams ($59–$79 per exam once):** Our $29 Sprint Pack is **50.8%–63.3% cheaper**.
   - **Whizlabs ($129–$259/yr):** Our $79 All-Access year is **38.8%–69.5% cheaper**.
   - **uCertify ($139–$280/course) & TestOut ($120–$339/course or $549/yr):** Our $29 Sprint Pack is **75.8%–91.4% cheaper**; our $79 All-Access is **85.6% cheaper** than TestOut's annual special.
   - **CompTIA CertMaster ($219–$699):** Our $29 Sprint Pack is **86.8%–95.9% cheaper** (`1/7.5` to `1/24` the price).

---

## 5. The Exam Booking Question

### The Honest Path
Today, `exam_links` holds 91 rows and **0 affiliate URLs**. Meanwhile, `src/booking.js:295` unconditionally prints `DISCLOSURE` (*"We may earn a commission if you book through these links..."*) on every exam page, and `src/routes/dashboard.js:354` prints *"Today, no exam link carries a commission arrangement"*, while 5 vendors (`ISC2`, `EC-Council`, `LPI`, `LF`, `OffSec` — 18 exams including CISSP) are missing from `VENDORS` in `src/booking.js`, causing `/go/ISC2-CISSP` to 302 into the 24,240 px `/catalog` page.

**Our decision:**
1. **Never promise an exam discount.** We do not control vendor pricing. Remove any copy suggesting users get a discount by booking through us.
2. **Fix the broken routing today, keep the direct vendor links as a free utility, and apply for three specific affiliate programmes in parallel.** Even where an exam pays $0 commission, a one-click jump to the exact Pearson VUE / CertMetrics scheduler (`examUid=exam.AZ-104`) at the moment a learner hits `Ready to book` is a high-trust convenience feature.
3. **Only render the affiliate disclosure on pages where `links.hasAffiliate === true` (or use a two-state disclosure).** Do not claim a commission where none exists, and do not hide it when one is active.

### Programmes to Apply For & Expected Payouts
| Programme | Network / Application Path | Commission Rate | Dollar Yield per Booking | Target Exams Covered |
|---|---|---|---|---|
| **1. Pearson IT Certification / InformIT** | Direct / Rakuten Advertising (`pearsonitcertification.com/affiliates`) | **8% of sale** (60-day cookie) | **$8.00 – $35.12** per voucher/bundle ($100–$439 list) | CompTIA (Security+, A+, CySA+, PenTest+), Cisco, Microsoft Press vouchers |
| **2. Authorised CompTIA & IT Voucher Resellers** (e.g., Dion Training / Totalsem / SuperVoucher / Pearson VUE reseller partners) | Partnerize / Impact / Direct reseller affiliate programmes | **5% – 15% per registration voucher** | **$13.70 – $65.85** on CompTIA ($274–$439); **$8.25 – $24.75** on Microsoft ($165) | CT-SEC-PLUS-V8, CT-A-PLUS, CT-PENTEST-PLUS, CT-CYSA-PLUS |
| **3. Linux Foundation / CNCF Affiliate Programme** | Impact (`cncf.io` / Linux Foundation Training) | **15% – 20% of exam registration** | **$63.75 – $85.00** per $425 CKA/CKAD/CKS/LFCS registration | Kubernetes (CKA, CKAD, CKS) and Linux Foundation (LFCS) |

*(Note: We will **not** add Udemy/Coursera course affiliate links (`src/booking.js:211`). Sending our learners to a competitor's training course for a $6 commission cannibalises our own $29 Sprint Pack and signals that our study material is insufficient.)*

### The Exact Disclosure Sentence
Replace `DISCLOSURE` in `src/booking.js:221` and `bookExamPanel()` (`src/booking.js:295`) with conditional rendering based on `links.hasAffiliate`:

- **When `links.hasAffiliate === true` (FTC 16 CFR Part 255 & EU DSA Art. 27 compliant, placed immediately adjacent to the button):**
  > **Disclosure sentence:** `"Affiliate link: if you buy an exam voucher or register through this link, CertForge earns a commission from the provider at no extra cost to you. We do not set exam fees or issue discounts."`
- **When `links.hasAffiliate === false` (today's state on all 91 links):**
  > **Direct-link sentence:** `"Direct link to the official exam scheduler. CertForge has no commercial arrangement with this provider and earns nothing when you book."`

---

## 6. The Catalogue Cut

### Argument FOR the Cut
I **strongly endorse cutting the commercially promoted, verdict-bearing catalogue to 20 exams (12 Tier A + 8 Tier B)**. Here is why:
1. **Our product sentence requires four vendor facts:** domain weights, item count, duration, and pass mark. Today, only **25 of 122 published courses** have all four in the `exams` table (rising to **56** once `build-exam-contracts.mjs` is fixed).
2. **23% of our catalogue (all 14 Google Cloud and all 14 Cisco courses) can never support our core claim** because neither Google nor Cisco publishes passing scores.
3. **Active trust liabilities are live in production:**
   - **6 published courses have 0 questions:** `CCIE-AUTO`, `CCIE-COL`, `CCIE-DC`, `CCIE-SEC`, `CCIE-SP`, and `AZ-500` (which advertises "1 lesson, 80h" and an empty bank).
   - **3 duplicate pairs split SEO authority and share questions:** `CT-SEC-PLUS` (V7) vs `CT-SEC-PLUS-V8`; `AWS-SAP` vs `AWS-SAP3`; `AWS-DVA` vs `AWS-DVA3`.
   - **2 retired certifications are still sold as current:** `DP-203` (retired by Microsoft in March 2025) and `SF-PDI` (retired by Salesforce).

### The Criterion
> **Tier A (Full Paid Verdict):** The vendor publishes all four contract parameters (weighted domains, item count, time limit, passing score), the certification is currently active, and candidate volume × exam fee ($165–$749) makes a $29 retake-insurance purchase a no-brainer.  
> **Tier B (High-Volume Funnel & Reference Verdict):** Massive search volume or strategic vendor anchor where either the exam fee is lower ($99–$100 fundamentals) or the vendor withholds the exact pass mark (requiring an explicit "70% house reference mark" label).

### The 20 Exams

#### Tier A — The 12 Flagship Paid-Verdict Exams
| # | Exam ID | Exam Name | Vendor Pass Mark | Weighted Domains | Items / Clock | Exam Fee Anchor | Required Fix Before Selling |
|---|---|---|---|---|---|---|---|
| 1 | **CT-SEC-PLUS-V8** | CompTIA Security+ (SY0-701) | 750 / 900 | 5 | 90 / 90m | US$439 | Unpublish retiring `CT-SEC-PLUS` V7 duplicate; propagate contract items/clock. |
| 2 | **CT-A-PLUS** | CompTIA A+ (220-1101 / 1102) | 675 / 900 | 9 | 90 / 90m | US$274 × 2 | Propagate contract items/clock; label Core 1 / Core 2 scope clearly. |
| 3 | **CT-PENTEST-PLUS** | CompTIA PenTest+ (PT0-003) | 750 / 900 | 5 | 90 / 165m | US$439 | Propagate contract items/clock; update displayed code from PT-001 to PT0-003. |
| 4 | **CT-CYSA-PLUS** | CompTIA CySA+ (CS0-003) | 750 / 900 | 4 | 85 / 165m | US$439 | Propagate contract items/clock; align V3/V4 blueprint label. |
| 5 | **ISC2-CISSP** | ISC2 CISSP | 700 / 1000 | 8 | 100 / 180m | US$749 | Propagate contract items/clock (`NULL` in `exams` today); add `ISC2` to `src/booking.js`. |
| 6 | **AZ-104** | Microsoft Azure Administrator | 700 / 1000 | 5 | 65 / 100m | US$165 | Ready; add 10 STAR behavioural prompts and domain SE bands. |
| 7 | **SC-300** | Microsoft Identity & Access Admin | 700 / 1000 | 4 | 45 / 45m | US$165 | Ready (453Q bank, largest in library). |
| 8 | **SC-200** | Microsoft Security Operations Analyst | 700 / 1000 | 3 | 45 / 45m | US$165 | Ready; scope daily habits away from generic KQL where not applicable. |
| 9 | **SC-500** | Microsoft Security Track | 700 / 1000 | 4 | 50 / 120m | US$165 | Verify active Microsoft exam code mapping; propagate clock. |
| 10 | **MD-102** | Microsoft Endpoint Administrator | 700 / 1000 | 4 | 45 / 45m | US$165 | Ready. |
| 11 | **AWS-SAA** | AWS Solutions Architect Associate (SAA-C03) | 720 / 1000 | 4 | 65 / 130m | US$150 | Ready; contract and table match. |
| 12 | **AWS-DOP** | AWS DevOps Engineer Professional (DOP-C02) | 750 / 1000 | 6 | 75 / 180m | US$300 | Ready; highest-ticket AWS pro exam with 6 weighted domains. |

#### Tier B — The 8 Funnel & Reference-Mark Anchors
| # | Exam ID | Exam Name | Mark Status | Items / Clock | Exam Fee Anchor | Role in the Catalogue |
|---|---|---|---|---|---|---|
| 13 | **AZ-900** | Microsoft Azure Fundamentals | 700 / 1000 (Published) | 45 / 45m | US$99 | Top-of-funnel Microsoft entry point; feeds AZ-104 and All-Access upgrades. |
| 14 | **SC-900** | Microsoft Security, Compliance & Identity Fundamentals | 700 / 1000 (Published) | 45 / 45m | US$99 | Top-of-funnel security entry point; feeds SC-300 / SC-200. |
| 15 | **AWS-CCP** | AWS Certified Cloud Practitioner (CLF-C02) | 700 / 1000 (Published) | 65 / 90m | US$100 | Top-of-funnel AWS entry point; feeds AWS-SAA. |
| 16 | **CISA** | ISACA Certified Information Systems Auditor | 450 / 800 (Published) | 150 / 240m | US$575–$760 | Audit anchor; requires `build-exam-contracts.mjs` propagation + raising 180m cap in `readiness.js:308` to 240m. |
| 17 | **CISM** | ISACA Certified Information Security Manager | 450 / 800 (Published) | 150 / 240m | US$575–$760 | Security management anchor; requires contract propagation + 240m clock cap fix. |
| 18 | **CRISC** | ISACA Certified in Risk and Information Systems Control | 450 / 800 (Published) | 150 / 240m | US$575–$760 | Risk anchor; requires contract propagation + 240m clock cap fix. |
| 19 | **GCP-PCA** | Google Cloud Professional Cloud Architect | **70% Reference** (Unpublished) | 50 / 120m | US$200 | Mandatory GCP flagship presence; explicitly badged *"70% Reference Mark (Google does not publish pass marks)"*. |
| 20 | **PMP** | PMI Project Management Professional | **70% Reference** (Unpublished) | 180 / 230m | US$405–$655 | Highest-volume global management cert; badged as Reference Mark; requires contract propagation + 240m clock cap fix. |

### Disposition of the Remaining 102 Courses
1. **Immediate Unpublish (`published = 0` + 410/301 redirect, Day 1):**
   - **6 zero-question shells:** `CCIE-AUTO`, `CCIE-COL`, `CCIE-DC`, `CCIE-SEC`, `CCIE-SP`, `AZ-500`.
   - **3 superseded duplicate courses:** `CT-SEC-PLUS` (301 redirect to `CT-SEC-PLUS-V8`), `AWS-SAP` (301 to `AWS-SAP3`), `AWS-DVA` (301 to `AWS-DVA3`).
   - **12 retired/contradictory registry courses** (`COVERAGE_AUDIT.md` §5), starting with `DP-203` and `SF-PDI`.
2. **Keep Live as Free Study & Reference-Mock Tracks (~81 courses):**
   - Do **not** delete their lessons, questions, or flashcards—they represent ~19,000 indexed scenario questions that drive long-tail organic search (`<exam code> practice questions`) at zero hosting cost.
   - However, on every non-Tier-A exam where `passing_score IS NULL` (including the remaining 13 Google Cloud and 9 non-CCIE Cisco tracks), **suppress the Sprint Pack upsell banner** and label the mock **"Practice Simulation (70% Reference Benchmark — Vendor Pass Mark Not Published)"** while nudging multi-cert learners toward the $79 All-Access pass.

---

## 7. The Next Ninety Days (Ordered, 10 Items Maximum)

| Order | Action (Build / Stop / Measure) | Target Outcome | How We Know It Worked (Verification Metric) |
|---|---|---|---|
| **1** | **BUILD: Close the 5 Critical Security Findings & Configure Real Email (Days 1–5).** Remove dev-outbox reset token from HTTP responses and wire Resend SMTP (F1); bind mock quota check to session creation + submission properly (F2); add per-account daily question draw budget and rate limit to stop 3-request bank harvesting (F3); block first-user auto-admin when registration is `closed` (F4); strip `data/lms.db` and `seed/raw/` paid banks from public git/runtime image and fix `deploy.sh` rollback (`git reset --hard`) + `BEGIN IMMEDIATE` (F5 + ARCH). | The site can be exposed to public traffic and accept payments without leaking accounts, the question bank, or corrupting SQLite on rollback. | **0** critical findings reproducible in security regression script; CI backup restore drill passes `PRAGMA integrity_check` on the 55.6 MB DB; `tools/bench.mjs` shows `/` > **100 req/s** (up from 8 req/s) after hoisting `listCourses()`. |
| **2** | **STOP: Unpublish Broken/Retired Courses & Freeze New Exam Authoring (Days 6–8).** Set `published = 0` on the 6 zero-question courses (`CCIE-*`, `AZ-500`), 301-redirect the 3 duplicate pairs (`CT-SEC-PLUS`, `AWS-SAP`, `AWS-DVA`), unpublish retired exams (`DP-203`, `SF-PDI`), and halt all new exam bank authoring (`#123+`) for 90 days. | Zero learners land on an empty course, a duplicate URL, or a retired certification. 100% of engineering/content capacity moves to the 20 wedge exams. | SQL query confirms **0** published courses with `question_count = 0`, **0** duplicate active exam codes in `/sitemap.xml`, and **0** retired exams offered for sale. |
| **3** | **BUILD: Propagate Blueprints to `exams` & Make the Verdict Statistically Honest (Days 9–16).** Fix `tools/build-exam-contracts.mjs` (`COALESCE`), repair contract typos (`OKTA-OCP`, `LFCS`), raise the 180-minute ceiling in `src/routes/readiness.js:308` to 240 minutes (for CISA/CISM/CRISC/PMP), replace `bestMock` with latest + 3-mock rolling average and per-domain binomial standard-error bands (`+/- SE%`), fix the `"one question in forty"` copy bug (`src/readiness.js:187`), and delete `"Ready-ish"` from `src/routes/practice.js:270`. | The mock for all 20 wedge exams runs at the vendor's real item count and clock (e.g., CISSP = 100 items / 180 min), and the verdict reports honest confidence intervals and trends instead of lucky single-attempt peaks. | All 12 Tier A exams have non-null `item_count`, `duration_minutes`, `passing_score`, and weighted `exam_domains` in `data/lms.db`; `/mock/review/:id` displays 3-mock trend slope and domain confidence bands. |
| **4** | **BUILD: Re-cut the Paid SKU, Unpaywall the Certificate, and Adjust the Price Ladder (Days 17–24).** Remove `hasEntitlement` from `/certificate/:id` and `/certificate/:id/share`; update `PRICES_MINOR` in `src/pricing.js` (Band B All-Access -> `149900` [₹1,499]; Band C All-Access -> `99900` [₹999] / $25); demote Self-Hosted Licence to a footer `mailto:` link; reframe Sprint Pack around unlimited mocks, 3-mock trend, dated plan, and weak-domain drill. | The paid product matches what candidates value (variance reduction and gap closure), while the certificate becomes a friction-free viral asset for every user who reaches `ready`. | Any free account scoring `>= mark.pct` on a mock can generate `/c/:token` without hitting `/pricing`; `/pricing` displays the 3.0x All-Access ladder in Bands A, B, and C. |
| **5** | **BUILD: Wire Stripe & Razorpay Checkout Webhooks (Days 25–30).** Connect Stripe Checkout (Band A/C USD) and Razorpay (Band B/C INR) to `createOrder()` and call `settleOrder(orderId)` + `grantEntitlement()` on verified webhook completion (`checkout.session.completed` / `payment.captured`). Enforce card-country band verification at checkout. | Strangers on the internet can pay us money and get instant automated entitlement without waiting for manual admin granting. | End-to-end live test transaction in USD ($29) and INR (₹499) transitions `orders.status` from `pending` to `paid`, creates the `entitlements` row in **< 2 seconds**, and sends a Resend receipt. |
| **6** | **BUILD: Ship the Prescriptive Weak-Domain Drill & Exam-Date Countdown Plan (Days 31–42).** Turn `"Fix <Domain>"` on `/mock/review/:id` and `/` into a 1-click **10-item mixed drill** (6 items from weakest domain + 4 from strong domains, feedback deferred to end of set, scheduled for re-test at +2/+7/+21 days) gated to Sprint Pack / All-Access after the first free sample drill. Surface `user_prefs.exam_date` on `/`, `/onboarding`, and `/mock/review/:id` (`"18 days left · 2 domains below 70% · 3 mocks remaining"`). | The product bridges the gap between *diagnosing* weakness and *fixing* it, creating a daily habit loop anchored on the candidate's real exam date. | **>= 35%** of users who complete a mock set an `exam_date` within 7 days, and **>= 25%** of Sprint Pack buyers complete at least 2 weak-domain drills per week. |
| **7** | **BUILD: Fix the Referral Engine & Wire it to the Free Certificate (Days 43–50).** Create `GET /r/:code` to set `Set-Cookie: lms_ref=<code>; Max-Age=2592000; Path=/; SameSite=Lax`; set the cookie when applied on `/pricing` or `/register`; grant referred signups **1 extra free mock token** valid for 14 days; ensure referral discount applies *after* `bandCPrice()` (never raising a price) and only records usage on `status = 'paid'`; embed the user's `/r/:code` link directly on the primary CTA of `/c/:token`. | Every shared certificate and referral link reliably attributes signups, gives the friend immediate day-one value (a 2nd mock + 15% off), and rewards the sharer on paid conversion without losing money in Band C. | `lms_ref` cookie is set on 100% of `/r/:code` visits; Band C referred order for a ₹266 quote charges **₹226.10** (never ₹359.10); **>= 15%** of minted `/c/:token` pages generate at least 1 `/r/:code` click. |
| **8** | **BUILD: Fix the Front Door, Broken Course Links, and 24,000 px Lists (Days 51–62).** Point signed-out course lesson links (`src/routes/catalog.js:219`) to `/lessons/:id` so the enrollment gate runs instead of reloading the page; rewrite `/` hero with band-aware pricing and one uncollapsed sample question with 4-option reasoning; collapse the 28 vendor pills into `<details>`; cap `/catalog`, `/practice`, and `/onboarding` with sticky search-and-pin; fix `/Today` empty-enrollment fallback (`src/queries.js:1239`). | Visitors understand the product in 5 seconds, their first click on any of the 122 course pages works, and mobile users can navigate without scrolling 24,000 pixels. | Signed-out click on any lesson title navigates to `/lessons/:id` (0 self-reloads); `/catalog` and `/onboarding` initial DOM height drops below **2,500 px**; visitor-to-signup conversion on `/courses/*` exceeds **4%**. |
| **9** | **BUILD: Fix Booking Routing, Apply for 3 Affiliate Programmes, and Clean Up Lesson Cargo-Culting (Days 63–76).** Add `ISC2`, `EC-Council`, `LPI`, `LF`, `OffSec` to `VENDORS` in `src/booking.js` so `/go/ISC2-CISSP` goes to ISC2 instead of `/catalog`; render the new conditional `DISCLOSURE` sentence; submit affiliate applications to Pearson IT Certification, CompTIA voucher resellers, and Linux Foundation; relabel lesson interview sections honestly (`"Questions an interviewer asks on this topic"`), add 10 STAR rubrics to the 12 Tier A exams, remove unrendered `screenshotPlan`, and scope `habits` to the learner's exam. | Every exam page has a working, legally compliant booking panel, affiliate revenue begins accruing on outbound clicks, and lesson pages contain zero fake claims ("hands-on labs" on 122 pages, KQL habits for CISSP). | **0** `/go/:examId` links redirect to `/catalog`; at least **1** affiliate programme is live in `exam_links.affiliate_url` before Day 75; **120** STAR behavioural items are live across the 12 Tier A courses. |
| **10** | **MEASURE: Instrument the 5 Core Funnel Events & Run the Day-90 Cohort Audit (Days 77–90).** Log five first-party SQLite events (`referral_click`, `referral_signup`, `mock_started`, `mock_completed`, `order_paid`) plus `predicted_score` vs self-reported real exam result, surfaced on a single `/admin/funnel` page. | Every product and pricing hypothesis in this document is judged by cohort conversion and calibration data rather than intuition. | By Day 90, `/admin/funnel` reports: (a) Mock-1 completion rate (**target >= 60%** of starters), (b) Free-Mock-to-Sprint-Pack conversion on Tier A exams (**target >= 3.5%**), (c) Certificate share rate (**target >= 20%** of `ready` verdicts), and (d) Referral share of paid orders (**target >= 15%**). |