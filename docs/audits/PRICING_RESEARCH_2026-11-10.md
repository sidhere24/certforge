# CertForge — pricing research & price architecture review (2026-11-10)

**Method:** independent research on 2026 market prices (sources dated, §9), freemium
conversion benchmarks, PPP evidence, price-ending research, plus the numbers the site
already charges and collects. No owner input was used except quality gates.
**Not legal or financial advice.** Prices are USD list figures from the vendors' own
stores or their dated resellers, checked Nov 2026; they move.
**Status: research + recommendation. No live prices were changed from this document's
recommendations — those are owner decisions.** (The 2026-11-10 owner-set ladder below is
what the site actually charges today.)

---

## 1. What the site charges today (baseline, owner-set 2026-11-10)

| Plan | Band A | Band B (India) | Band C (lower-income) |
|---|---|---|---|
| Sprint (one exam) | $9.14 | ₹499 | ₹399 |
| All-Access (year) | $60 | ₹3,000 | ₹2,500 |
| Self-hosted licence | per-seat = Sprint price, volume-discounted 1–10/11–25/26–50/51–200 (0/10/15/20% off), 200+ quote |
| Students (Sprint/All) | Band A random 25–50% once per learner | Band B/C flat 10% | |

Free layer: all lessons/labs/checklists, first 20% of every question bank, first 20% of
every case study, Recall deck, drill, **one free mock per exam per week**. No payment
provider is connected; orders are manual admin-grants ($0 received to date).

## 2. The market, measured Nov 2026

### 2.1 What the exam itself costs (the anchor that matters)

| Exam | Attempt price | Source |
|---|---|---|
| AWS Cloud Practitioner / AIF-C01 | ~$100 | AWS |
| AWS Associate exams | ~$150–165 | AWS |
| Microsoft Fundamentals (AZ-900/SC-900) | $99 | Pearson VUE |
| AWS Professional / Specialty | ~$300 | AWS |
| Network+ $399 · Linux+/Cloud+ ~$399 | $399 | CompTIA (June 2026 increase) |
| Security+ SY0-701 | **$439** (was $425 before June 1 2026) | CompTIA |
| CySA+ / PenTest+ | $439 | CompTIA |
| A+ (two exams) | $548 | CompTIA |
| CISSP (Americas) | ~$749 | ISC2 |

**Consequence:** at $9.14, US Sprint ≈ 2.1% of a Security+ voucher and 5.5% of an AZ-104
x ≈ 5.5% of $165 — the strongest anchor claim we can make is "one retake avoided pays for
this many times over" (retake avoided = $439 saved vs $9.14; ROI framing).

### 2.2 What competitors charge (practice material, 2026)

| Product | Model | Price |
|---|---|---|
| IT Practice Exams | one-time, one exam | **$59** (Security+ $69, CCNA $79); free 15-question test |
| IT Practice Exams competitor (Archon/etc.) | subscription | $50–70/yr |
| ExamTopics | subscription for "Contributor Access" | $79.99 1 mo / $159.99 3 mo per exam |
| ExamTopics PDF | add-on | $139.99 |
| uCertify | course + virtual labs | $139–280 per course |
| Whizlabs | subscription | $129/yr Standard, $189 Premium, **$259 Elite** |
| TestOut (LabSim) | subscription | $89/mo or $549/yr |
| TestOut per-course | single | $120–339 |
| CompTIA CertMaster Learn/Practice | vendor-own | **$599 / $209**; voucher bundles from $593 |
| CompTIA CertMaster Practice (in bundle) | vendor-own | ~$14 effective inside Practice+Exam+retake bundle |
| Udemy prep (sale) | course | $15–40 typical (Udemy frequent $5–25 sales) |
| CertMaster for A+/Network+ | vendor-own | $149–219 |
| Dump-style (illegal) | — | $5.99–19.99 (illegal, not a valid anchor) |
| LinkedIn Learning individual | subscription | $239.88/yr ($19.99/mo billed annually) |
| LinkedIn Learning for Teams | B2B | $379.88/license/yr |
| Udemy Business Team | B2B | $360/user/yr (2–50 seats; promo $252 first yr = 30% off) |
| Coursera for Teams | B2B | ~$399/user/yr |
| Pluralsight Teams | B2B | $399/$499/$565 per user/yr |
| TalentLMS Core | B2B | $119/mo for up to 40 users |
| Skillsoft Teams | B2B | $319/user/yr |

### 2.3 Conversion benchmarks (freemium), ChartMogul/ProductLed, Feb 2026

| Model | Good | Great |
|---|---|---|
| Freemium self-serve | **3–5%** | **8–12%** |
| Ungated freemium (no signup wall) | 7–9% | 8–12% |
| Free trial (no card) | 4–6% | 10–15% |
| Free trial (card required) | 25–35% | 50–60% |
| Reverse trial | 4–6% | 8–12% |
| **EdTech specifically** | **~2.1%** (first Page Sage) | — |

Median across 200 B2B products: ~8%. 57% of products lead with free trial; 26% with
freemium; 7% reverse trial. Freemium yields ~2× the sign-ups of trial models at
~half the conversion — compatible economics overall.

**Design implication for us:** our free tier is unusually generous (full lessons free),
which pushes sign-ups up and conversion% down — exactly the freemium math. Do **not**
add a card requirement. Instrument and watch the funnel weekly; adjust the free mock
cadence (currently 1/wk — good), not the lessons.

## 3. Price science, one paragraph each, applied to us

**Anchoring.** Price anchors set reference frames. Our page sets $9.14 — no anchor
visible anywhere. Fix: show the exam-voucher anchor next to the plan ("AZ-104 costs
$165 to book; one failed retake costs $165; our Sprint is $9.14") — 2.1¢ per voucher
dollar. Cheap to render; copy-only.

**Charm pricing & left-digit effect.** Robust only when the leftmost digit changes
($2.99 vs $3.00). 9-endings signal *value*, round prices signal *premium*
(Wadhwa & Zhang, JCR; Strulov-Shlain 2023 REStud — 1–4% gross profit left on the
table when applied blindly). Implications:
- **Keep $9.14** as a *precise* price — it reads as emphatic honesty, not a sale, and
  $9.14 keeps left digit 9. Left-digit discipline argues for **$9 vs $10**, not for
  $8.99 vs $9.14. (Our $60 is round and premium-signalled — fine.)
- **Band C ₹399 → ₹349** would preserve value-signalling with the left digit intact —
  optional; do not spend capital on it.
**Decoy pricing.** A third option shifts mix toward your target SKU. Today we have
Sprint ($9.14) and All-Access ($60). A buyer of 4 exams does the math (ratio Sprint:All
= 6.6×); many buyers never do — they anchor on "cheapest". A **3-exam bundle at ~$19.99**
is the missing rung: not a best-seller, but a compliant decoy that makes All-Access
($60) look like the obvious grown-up choice and makes Sprint look safe.
**Students.** Norm: 40–50% flat + annual re-verification (Perplexity Education Pro 50%
off $10/mo; Prime Student 50% off; Spotify Student ~50%; SheerID'd). Our random-draw
25–50% is *better marketing and equal margin* (zero marginal cost; average 37.5%
discount), and .EDU verification is the same trust path. Keep. Consider wording
"between 25% and 50%, drawn once" as the offer itself — it IS the offer; untested so I
flag it, not change it.
**PPP localization.** ProfitWell/Monetizely report 18% higher growth with regional
pricing; conversion lifts are real but the win comes only when localisation covers
*both* price and rails (INR + UPI, not PayPal). Our Band C list already absorbs the
deepest poverty band; Band C checkout still needs UPI to cash it in — the payment
provider is a build-blocker for Band C specifically, more than Band A.
**Subscription fatigue.** 2026 subscriptions are resented by everyone (see 474 r/Reddit
threads on TestOut/Whizlabs $89/mo). A **one-time payment for one exam** is the single
strongest message on that axis, and we already have it — we should never add a
recurring fee to Sprint/All-Access.

## 4. The research's verdict on today's ladder

| Ladder element | Verdict | Why |
|---|---|---|
| Free layer | **Keep, watch** | 2–3% freemium conversion is the honest ceiling for EdTech; ours pushes volume, which is what funds the 1-in-30 mock cadence economics |
| Sprint $9.14 | **Correct, keep** | 2.1% of Security+; works against the anchoring and retake-aversion evidence; margin fine |
| All-Access $60 | **Correct, watch** | 6.6× Sprint = buyers need ~7 exams to break even vs separate Sprints; cannibalisation risk is real for the casual cert-taker (the modal buyer!) — introduce the 3-exam bundle to steer |
| Student 25–50% random | **Excellent** | cheaper than 50% flat, better engagement, same risk posture as .EDU-verified norms |
| Self-hosted per-seat = Sprint price | **Underpriced by ~10–40×** | Udemy Business: $360/seat/yr; LinkedIn $380/seat/yr. $9.14/seat is a *gift* at 200 seats ($1,828/yr), not a business. Even undercutting aggressively, $49–99/seat/yr (13–27% of Udemy, still emphatic) pays for itself at 40 seats |
| Band C ₹399 | **Defensible** | only $4.5 equiv; India ₹499 ≈ ₹6.5 at 76.6 INR/USD — PPP consistent |
| Weekly free mock | **Keep** | weekly > monthly; paywall touchpoints rise without dark-pattern pressure |

## 5. Recommendations (NOT applied — owner decisions)

Priority-ordered, measurable:

1. **Add the decoy rung: 3-Sprint "Combo Pack" at $19.99** (Band A; ₹1,499 / ₹1,099 Band B/C).
   Explicitly labelled stack, not a discount on All-Access. Moves the mix: single-exam → combo → All-Access.
2. **Raise self-hosted licence to $49/seat/yr (min 25 seats)** ≈ 13.6% of Udemy Business.
   Keep the per-seat volume table (1–10/11–25/26–50/51–200) applied on top; 200+ stays quote.
   Raise only Band A — or hold Band B/C aligned to per-seat All-Access if the owner keeps
   symmetric frugality.
3. **Add 7-day money-back guarantee to Sprint and All-Access** (not the licence).
   2026 conversion data overwhelmingly favours it; the Sprint's price is low enough that
   refunds are rare and cheap; it's the highest-ROI conversion lift available.
4. **Fix the rusty copy: show the anchor everywhere.** "This exam costs $X to sit. One
   retake is $X. Our Sprint is $9.14." One line, same JS everywhere, in `views.js` or the
   pricing renderer.
5. **UPI/India rails for Band C+B.** The PPP price exists in code; the payment rail that
   makes it real doesn't. Razorpay = UPI, RuPay, NB per the Razorpay India desk. This is
   the one real next infra milestone, not a copy edit.
6. **Band C: keep ₹399 list; consider ₹349 only after measuring conversion** — don't tinker
   before the funnel has 4+ weeks of data under weekly mocks.
7. **Add a 3+ referral tier perk** (cosmetic: "Founding Sharer" badge) — zero margin cost,
   extends the referral tier ladder below the 10/25 thresholds.
8. **Counter-referral idea:** mutual discount (friend 10% AND sharer 10%) — held back on
   purpose; churn the existing scheme only if the funnel shows referral share < 15%.
9. **License tier for training providers** (not self-hosted): $X = 15% off above tier —
   already in the plan by owner decision; fine.
10. **Automated re-verification reminder** for students at renewal — the 2026 norm
    (Rockxy/Spotify auto-flag after 12 months). Otherwise free verification is a leak —
    add a 12-month `student_reverify_at` column and an "ask to re-verify" email. **Free even
    to strictly comply with 2026 norms.**

## 6. What NOT to do

- **No subscription on Sprint.** The entire market resents subscription fatigue; our
  one-time price is the message.
- **No "was $59, now $19.99!!!" nonsense.** Fake reference pricing kills trust in a category
  where trust is the whole sale (dump sites write it and they get sued or ignored).
- **No card-required trial.** 25-35% conversion vs 3-5% is not worth the funnel-halving in
  a free, mass-market EdTech shape.
- **No lifetime plan before year one of data.** "For life" can't be honoured against a 24-month
  payback horizon without knowing exam cadence per market.
- **Don't raise Sprint above $14.99** without field data — that's the impulse-vs-considered
  boundary the $165/$439 exam-fee anchor tolerates; beyond it, buyer hesitation exceeds
  £-comparable field data from $15→$25 Udemy-featured price points.
- **Don't bundle Band C with Band A promo codes.** Keep bands independent of marketing;
  they are not conjured by coupons.

## 7. How to read the result (measurement plan)

All of §5's impact bets route through the existing funnel (`/admin/funnel` + the digest):
signups → enrollments → quiz takers → practice runs → paid. A $X/price change is good if,
**and only if,** `paid_orders` and `revenue` rise more than the price rose; volume⊂revenue
at the same price point. Run for 28 days, no mid-test copy changes, then judge. Renew CTA
click-through and refund % are the two guard metrics — watch them like a hawk for the
first 10 paid orders. If refund % > 5% on Sprint, something in the product promise vs
delivery is broken, not the price.

## 8. Sources (dated, 2026 unless marked)

1. CompTIA US pricing post-June-2026 increase — Security+ $439, A+ $548, Network+ $399
   (Simpliaxis/CompTIA store 2026-08-26; HackerDNA 2026-01-28; ExamPractice 2026-08-31).
2. AWS pricing $100/~$150/~$300 tiers (ExamPractice 2026-08).
3. ISC2 CISSP ~$749 Americas (ExamPractice 2026-08-31).
4. LinkedIn Learning $239.88/yr individual; $379.88 Teams (ScoreBeyond 2026-08-04;
   CompanyLMS 2026-09).
5. Udemy Business Team $360/user/yr; promo $252 (TrainingCost 2026-04-27, verified 2026-09-23;
   Compono 2026-11-03). LinkedIn vs Udemy head-to-head (Toolradar 2026-10/12).
6. Coursera for Teams ~$399/user/yr; Pluralsight $399–565; Skillsoft Teams $319;
   TalentLMS $119/mo (TrainingCost 2026-06-27–2026-09).
7. ChartMogul Conversion Report (2026-02-04): freemium good 3–5% / great 8–12%; ungated
   7–9%; trials 4–6% / 10–15%; card-required 25–35%; EdTech ~2.1–2.6% (First Page Sage 2026-09).
8. PPP pricing evidence (SaasDash 2026-05; PriceParity 2026-04; GreyRadius 2026-08) — ProfitWell
   18% growth with regional pricing (cited via whiteboard sources); UPI/India rails reference.
9. Charm pricing evidence (Thomas & Morwitz 2005 JCR; Strulov-Shlain 2023 REStud; Wadhwa & Zhang
   (JCR ref.); Ecom 2026-03-19 analysis — charm conversion +3.2%).
10. Student discounts norm (Proxi 2026-03-02; Perplexity Education Pro $10/mo 2026-06/09
    (50% off); Spotify/Prime Student ~50% (PriceHacker 2026-10)); annual re-verification norm
    (Rockxy-compliant 2026-06; Proxi guide).
11. Competitor logos/prices: IT Practice Exams ($59 per exam, free 15-question test 2026);
    Whizlabs $129–259; TestOut ~$549/yr; uCertify $139–280; ExamTopics $79.99→$159.99;
    CompTIA CertMaster $599/$209 + bundles $593→$1,058 (2026 sources), Udemy prep sale $15–40.
12. CertMaster inside $593 bundle ≈ $14 effective vs our $9.14 — vendor's own price gap.

*End of research. Next decision point: owner read-through, then apply §5's top-3 changes
(Combo rung, licence reposition, 7-day refund) if wanted. The instrument to judge them is
already built: /admin/funnel.*
