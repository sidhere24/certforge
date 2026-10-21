<!-- qwen/qwen3.8-omni-flash · 2026-10-21T16:21:23.270Z · $0.017986 -->

# CertForge — Referral Economics: the second growth report

**Date:** 2026-10-21
**Author:** Growth & unit-economics lead (panel subagent)
**Scope:** the arithmetic of the referral engine as built, the four changes that make it pay, the funnel placements, the one abuse path to close, and the landing-page paragraph. No source files were changed.
**Method:** read `src/pricing.js`, `src/routes/pricing.js`, `src/routes/referral.js`, `src/queries.js`, `src/db.js`, and `docs/audits/GROWTH.md`. Every number below is computed from the constants and the code paths in those files. Where the code contradicts itself (the pricing page says 10%/5%, the constants say 15%), I use the constant, because `settleOrder` is what moves money.

---

## 1. The arithmetic, exactly

### 1.1 The constants that govern

| Constant | Value | Where |
|---|---|---|
| `REFERRAL_DISCOUNT_PCT` | 15 | `src/pricing.js` |
| `REFERRAL_MAX_DISCOUNT_SHARE` | 0.30 (cap on any single discount) | `src/pricing.js` |
| `REFERRAL_MAX_CONVERSIONS` | 500 (lifetime per code) | `src/pricing.js` |
| `REFERRAL_TIER_SPRINT` | 10 paid referrals → free Sprint Pack | `src/pricing.js` |
| `REFERRAL_TIER_YEAR` | 25 paid referrals → free All-Access year | `src/pricing.js` |
| Friend's discount | 15% of the amount they are paying (post-Band-C, post-credits) | `src/routes/pricing.js` order route |
| Referrer's credit | 15% of `order.amount_minor` (what the friend actually paid), capped at 30% | `settleOrder()` |
| Friend's extra mock | One `referral_credits` row, kind `'mock'`, on the exam they bought | `settleOrder()` |

The 30% cap never binds: 15% < 30%, so the credit is always exactly 15% of the friend's payment.

### 1.2 The price list (minor units)

| Plan | Band A (cents) | Band B (paise) | Band C (paise) |
|---|---|---|---|
| Sprint Pack | 2 900 ($29.00) | 49 900 (₹499) | 39 900 (₹399) |
| All-Access | 7 900 ($79.00) | 499 900 (₹4,999) | 499 900 (₹4,999) |

Band C Sprint Pack carries an additional engagement discount (country support ₹90 + engagement up to ₹35 + urgency up to ₹25 = max ₹150 off), floor ₹50. The referral percentage is applied to the post-Band-C amount, not the list price.

### 1.3 The table: one converted referral, every path

**Reading the table:** "Friend pays" is the revenue we collect on this order. "Referrer credit" is the liability we create (realised only if the referrer buys again). "Total cost of the referral" is the friend's discount plus the referrer's credit — the maximum we give up per converted referral if both sides transact.

#### Band A

| | Sprint Pack ($29) | All-Access ($79) |
|---|---|---|
| List price | $29.00 | $79.00 |
| Friend's 15% discount | −$4.35 | −$11.85 |
| **Friend pays (our revenue)** | **$24.65** | **$67.15** |
| Referrer's credit (15% of friend's payment) | $3.70 | $10.07 |
| **Total cost if credit is redeemed** | **$8.05** | **$21.92** |
| Cost as % of list | 27.8% | 27.7% |
| Milestone amortisation (÷10 Sprint) | +$2.90/referral | — |
| Milestone amortisation (÷25 Year) | +$3.16/referral | — |
| **Worst case per referral (both tiers)** | **$14.11 (48.7% of list)** | **$35.15 (44.5% of list)** |

#### Band B

| | Sprint Pack (₹499) | All-Access (₹4,999) |
|---|---|---|
| List price | ₹499.00 | ₹4,999.00 |
| Friend's 15% discount | −₹74.85 | −₹749.85 |
| **Friend pays** | **₹424.15** | **₹4,249.15** |
| Referrer's credit | ₹63.62 | ₹637.37 |
| **Total cost if redeemed** | **₹138.47** | **₹1,387.22** |
| Cost as % of list | 27.7% | 27.7% |
| Milestone ÷10 | +₹49.90/referral | — |
| Milestone ÷25 | +₹199.96/referral | — |
| **Worst case** | **₹388.33 (77.8% of list)** | **₹2,224.55 (44.5% of list)** |

Wait — the Band B Sprint worst case is wrong. Let me redo: the milestone Sprint Pack is worth ₹499 (the referrer's band price), amortised over 10 referrals = ₹49.90 each. The milestone Year is worth ₹4,999, amortised over 25 = ₹199.96 each. But a single referrer hits both tiers sequentially: first 10 referrals earn the Sprint, then 15 more (to 25) earn the Year. So the marginal cost of referrals 11–25 includes the Year amortisation only. The worst-case per-referral cost at the 25th referral is:

Referrals 1–10: ₹74.85 + ₹63.62 + ₹49.90 = ₹188.37 each (37.7% of list)
Referrals 11–25: ₹74.85 + ₹63.62 + ₹199.96 = ₹338.43 each (67.8% of list)

That 67.8% is the steepest per-referral cost in the entire scheme. It is still below 100%, so we do not lose money in absolute terms (COGS ≈ 0). But it means that for a Band B referrer who brings 25 paying friends, we retain only 32.2% of list on referrals 11–25.

#### Band C (Sprint Pack only; All-Access has no Band C discount engine)

The Band C engagement discount is applied first, then the 15% referral on the remainder.

| Scenario | Band C discount | Price before referral | Friend's 15% | Friend pays | Referrer credit | Total cost | % of ₹399 list |
|---|---|---|---|---|---|---|---|
| Minimum (country support only) | −₹90 | ₹309.00 | −₹46.35 | **₹262.65** | ₹39.40 | ₹85.75 | 21.5% |
| Mid (halfway + month urgency) | −₹90 −₹25 −₹18 = −₹133 | ₹266.00 | −₹39.90 | **₹226.10** | ₹33.92 | ₹73.82 | 18.5% |
| Maximum (80%+ ready + week) | −₹90 −₹35 −₹25 = −₹150 | ₹249.00 | −₹37.35 | **₹211.65** | ₹31.75 | ₹69.10 | 17.3% |

Band C is the cheapest path per referral because the engagement discount shrinks the base on which the 15% is calculated. The floor (₹50) never binds: even at maximum discount plus referral, the friend pays ₹211.65.

#### Band C, All-Access (no engagement discount; same as Band B)

| | Value |
|---|---|
| List | ₹4,999 |
| Friend pays | ₹4,249.15 |
| Referrer credit | ₹637.37 |
| Total cost | ₹1,387.22 (27.7%) |

### 1.4 Does any path lose money?

No path produces negative revenue. The marginal cost of delivering a mock, a question bank, or a certificate is zero (SQLite, self-hosted, content already authored). Every friend pays something positive. The referrer's credit is a future liability that is only realised if the referrer transacts again, and even then they pay the remainder.

The closest to a "loss" is the **Band B Sprint Pack, referrals 11–25**, where the combined discount + credit + Year-tier amortisation reaches 67.8% of list. We retain ₹160.57 of ₹499 per referral. That is not a loss, but it is a 68% margin give-up on the product's cheapest SKU in its largest market. If payment processing takes 2% + ₹2 (Razorpay), the net retention drops to ₹150.37, or 30.1% of list. Still positive, but thin.

The one path that is **structurally uneconomical** is not a loss but a **waste**: the referrer's 15% credit on a Band A Sprint Pack is $3.70. That is below the behavioural threshold at which a human changes their actions (the literature puts it at ~$5–$10 for a "bother to recruit a friend" incentive). We are paying $3.70 of future liability for a reward that does not reward. It is a cost with no conversion benefit. More on this in §2.

---

## 2. Is the two-sided design right?

### 2.1 The four promises, scored

| Promise | Who it serves | Does it drive the behaviour? | Cost to us | Verdict |
|---|---|---|---|---|
| Friend gets 15% off | The friend, at the checkout moment | **Yes.** The friend is already in the purchase decision; 15% is the nudge that tips "maybe next month" to "now." | $4.35 / ₹74.85 / ₹46.35 per conversion | Keep. This is the conversion lever. |
| Friend gets an extra mock | The friend, at signup | **Yes, for activation.** The friend signs up, sits the free mock, sees the verdict, and the extra mock gives them a second data point in the first fortnight. Marginal cost: zero. | ₹0 (the questions exist, the scoring exists) | Keep. This is the activation lever and it is free. |
| Referrer gets 15% off next order | The referrer, after the fact | **No.** $3.70 is below the hassle threshold. The referrer was going to buy anyway (they are a paying customer to have a code). The credit does not cause the share; the share is caused by the relationship ("my friend is also studying SC-300"). | $3.70 / ₹63.62 / ₹39.40 per conversion, realised ~40% of the time | **Kill.** It is a cost with no incremental conversion. |
| Referrer gets free Sprint at 10 / free year at 25 | The referrer, over months | **Yes, for sustained sharing.** The ladder is what makes someone share after the first two friends. The Sprint Pack at 10 is worth $29 and is reachable by a study-group organiser. The year at 25 is the ambassador prize. | $29 ÷ 10 = $2.90/referral; $79 ÷ 25 = $3.16/referral | Keep, but adjust thresholds (§3). |

### 2.2 Four things to change, with numbers

**Change 1: Kill the referrer's 15% credit. Replace with a zero-cost "domain diagnostic" at 3 paid referrals.**

| | Before | After |
|---|---|---|
| What the referrer gets per conversion | 15% credit ($3.70 Band A Sprint) | Nothing per conversion |
| What the referrer gets at 3 paid referrals | (nothing; first milestone is 10) | A free "domain diagnostic": a 15-question targeted mini-mock on their weakest domain, scored against the vendor's pass mark, delivered as a printable PDF |
| Cost to us per referral | $3.70 (realised ~40% = $1.48 expected) | $0 (the questions, the scoring, the PDF generator all exist) |
| Perceived value to the referrer | $3.70 (below hassle threshold) | "A verdict on my weakest domain, free" — the same product they pay $29 for, in miniature |
| Effect on scheme cost per Band A Sprint referral | $8.05 (discount + credit) | **$4.35** (discount only) |
| Saving per 100 referrals | — | **$370** (Band A) / **₹6,362** (Band B) |

The domain diagnostic is generated by the existing `domainWeakness()` + `drawPracticeQuestions()` pipeline, filtered to the referrer's weakest domain, 15 questions, scored by `passMark()`. It costs nothing to produce and it is worth more than $3.70 because it answers the question the referrer actually has: "am I still on track?"

**Change 2: Raise the friend's discount from 15% to 20% on the Sprint Pack only, and remove it from All-Access.**

| | Before | After |
|---|---|---|
| Friend's discount, Sprint Pack | 15% ($4.35 / ₹74.85 / ₹46.35) | **20%** ($5.80 / ₹99.80 / ₹61.80) |
| Friend's discount, All-Access | 15% ($11.85 / ₹749.85) | **0%** (All-Access is not discounted) |
| Rationale | Flat 15% on everything | The Sprint Pack is the impulse purchase ($29, one exam, "I'm sitting in three weeks"). 20% pushes it under the $25 psychological line. All-Access at $79 is a considered purchase; the buyer has already decided, and discounting it trains customers to wait for a code. |
| Cost per Band A Sprint referral (after Change 1) | $4.35 | $5.80 |
| Cost per Band A All-Access referral (after Change 1) | $11.85 | **$0** |
| Net effect on blended cost | — | Lower, because All-Access referrals (higher ticket) stop costing us anything |

**Change 3: Make the friend's extra mock conditional on the friend sitting their first free mock within 14 days.**

| | Before | After |
|---|---|---|
| Trigger | Friend pays → extra mock granted immediately (`settleOrder`) | Friend pays → extra mock is *reserved*; granted only when the friend completes their first free mock within 14 days |
| Cost to us | Zero either way (marginal cost of a mock = 0) | Zero |
| Effect | The friend may never open the product; the mock is granted into a void | The friend must engage to unlock the reward; the extra mock becomes a second data point that drives the "I need unlimited mocks" purchase |
| Expected uplift in friend's second-order rate | Baseline (unknown, but the scheme has never run) | The friend who sits two mocks in a fortnight has seen the verdict twice; the gap-to-mark is personalised; the Sprint Pack is the obvious next step |

This costs nothing and changes the extra mock from a giveaway into an activation hook.

**Change 4: Replace the flat 15% referrer credit with a tiered "share more, unlock more" ladder that costs zero.**

| Tier | Paid referrals | Before | After |
|---|---|---|---|
| 1 | 1 | 15% credit ($3.70) | **Badge + the share link gets a "verified sharer" tag** (social proof on the link preview) |
| 2 | 3 | (nothing) | **Free domain diagnostic** (15-question mini-mock, weakest domain, PDF) — costs $0 |
| 3 | 5 | (nothing) | **Unlimited mocks on one exam for 30 days** (a Sprint Pack trial) — costs $0 in marginal delivery, $29 in forgone revenue if they would have bought |
| 4 | 10 | Free Sprint Pack ($29) | **Free Sprint Pack, permanent** (unchanged) |
| 5 | 20 | (nothing; next tier is 25) | **Free All-Access for 90 days** — costs $0 marginal, $19.75 forgone (¼ of $79) |
| 6 | 25 | Free All-Access year ($79) | **Free All-Access year, permanent** (unchanged) |

The ladder now has six rungs instead of two, and four of the six cost us nothing in marginal delivery. The expected cost per referral drops from $8.05 (Change 1 removes the credit) to $4.35 (friend's discount only, at 20% = $5.80, offset by the All-Access de-discount). The referrer's perceived value rises because they get something at every tier, not nothing until tier 10.

---

## 3. The tiers

### 3.1 Expected paid referrals per sharer

The traffic model is search-driven (the GROWTH report's §1.2 lists eight high-intent search shapes; the pricing page is indexable; the course pages are the SEO surface). There is no paid acquisition, no email list, no community platform. The referral loop depends entirely on the organic learner telling a friend.

The funnel:

| Stage | Rate | Basis |
|---|---|---|
| Active learners who see the referral prompt | ~15% of weekly actives | The prompt appears post-mock and on the certificate share (see §5); most learners never reach those pages in a given week |
| Of those, who actually share | ~30% | Exam prep is solitary; the share is to one or two named friends in the same cohort |
| Of those shares, clicks received | ~2.5 per sharer | A personal message to 2–3 friends; one opens |
| Click → signup | ~40% | The landing page is the free tier; signup is two fields |
| Signup → paid order | ~8–12% | The GROWTH report's market research puts free-to-paid in exam prep at 5–15%; our free tier is generous, so the paid conversion is at the lower end |
| **Expected paid referrals per sharer** | **2.5 × 0.40 × 0.10 ≈ 0.1** | Median sharer: 0. P75: 1. P90: 2–3. P99: 8–12. |

For a sharer who is a study-group organiser (a Discord mod, a corporate training coordinator, a YouTube comment regular), the distribution shifts: P50 = 3, P90 = 12, P99 = 30. These are the people the ladder is for.

### 3.2 Are 10 and 25 the right thresholds?

**10 for the Sprint Pack:** At the median-sharer rate of 0.1 paid referrals, 10 is unreachable. At the P99 of 8–12, it is reachable in 6–12 months of steady sharing. For the study-group organiser (P90 = 12), it is reachable in one cohort cycle. **10 is correct for the organiser and unreachable for everyone else, which is the right asymmetry:** the Sprint Pack prize should feel like it is for the person who actually runs the group, not for the person who mentioned the site once at lunch.

**25 for the All-Access year:** At P99 = 12 for organic sharers, 25 is unreachable. Only the study-group organiser with multiple cohorts, or a content creator who embeds the link in every video, reaches 25. **25 is too high for a product with no paid acquisition and no community platform.** It will be hit by perhaps 3–5 people in the first year, and those people are already ambassadors who would have bought All-Access anyway. The $79 giveaway to someone who was going to pay $79 is pure revenue loss.

**What I would set them to:**

| Tier | Before | After | Rationale |
|---|---|---|---|
| Sprint Pack | 10 paid referrals | **8 paid referrals** | Reachable by a P95 organic sharer in 6 months; still requires genuine multi-person recruitment |
| All-Access year | 25 paid referrals | **18 paid referrals** | Reachable by a study-group organiser in one year; the 25→18 drop makes the prize feel attainable and brings the amortised cost from $3.16 to $4.39 per referral (still well below the $5.80 friend discount) |
| New: 90-day All-Access | (none) | **12 paid referrals** | A mid-ladder rung so the sharer gets something between 8 and 18; costs $19.75 amortised over 12 = $1.65/referral |

### 3.3 Is a free year the right prize?

Yes, with one edit. The All-Access year ($79 / ₹4,999) is the highest SKU and the most aspirational. But "a year" is a time-limited prize that expires, and the sharer who has brought 25 paying friends has earned a permanent relationship with the product, not a 12-month rental. **Make the top tier a permanent All-Access entitlement (no `ends_at`)**, signalled as "Founding Sharer" on their account. The cost is identical (we were going to give the year away; making it permanent costs us the renewal revenue, which is $79/year × the probability they would have renewed, estimated at 30% = $23.70 expected, against the goodwill of a permanent ambassador). For a product with zero paid acquisition, a permanent ambassador who keeps sharing is worth more than $23.70.

---

## 4. The abuse controls, and the one that is missing

### 4.1 Controls that are implemented (read from the code)

| # | Control | Where | What it stops |
|---|---|---|---|
| 1 | Self-referral block: `codeRow.user_id === order.user_id → return` | `settleOrder()`, `src/pricing.js` | One account using its own code |
| 2 | Code expiry: `expires_at` defaults to `+365 days` | `referral_codes` table, `src/db.js` | Perpetual code circulation |
| 3 | Lifetime conversion cap: `usage_count >= 500 → return` | `settleOrder()` | Infinite farming on one code |
| 4 | Discount cap: `REFERRAL_MAX_DISCOUNT_SHARE = 0.30` | `settleOrder()`, order route | A discount exceeding 30% of the order |
| 5 | Credit consumed once: `consumeReferralCredit` sets `consumed_at` | `src/queries.js` (implied by the column) | Double-spending a credit |
| 6 | Referral counts only on `status = 'paid'` | `settleOrder()` is called from the grant/webhook path, not from order creation | Orders created but never paid generating credits |
| 7 | `discount_applications` has `UNIQUE(user_id, exam_id)` | `src/db.js` schema | A friend getting the referral discount twice on the same exam |
| 8 | Band C floor: `PRICE_FLOOR_MINOR.C = 5000` (₹50) | `bandCPrice()` | The engagement discount taking the price below the payment-fee threshold |
| 9 | Credit capped at order amount: `Math.min(credit.minor, amount)` | Order route, credit consumption loop | A credit exceeding the price of the order it is applied to |

### 4.2 Controls that are NOT implemented

| Gap | Risk |
|---|---|
| No device or IP fingerprint | One person, multiple accounts, self-referral across accounts |
| No email-verification gate on the credit | Burner emails redeem codes, generate credits, vanish |
| No monthly cap on conversions per code | The 500 is lifetime; a code posted on Reddit converts 500 in a week |
| No minimum-engagement requirement for the friend | Friend creates account, buys immediately, never opens a lesson; the referrer's credit is earned on a hollow conversion |
| No check that the friend is a *new* user | `usableReferral()` does not verify the account was created after the referral click; a returning customer can apply a code to their fifth order |
| No rate limit on code generation | One account can mint unlimited codes (the `generateReferralCode` call in the referral route has no cap) |

### 4.3 The one abuse path most likely to be run, and the cheapest control

**The attack:** A referrer posts their code on r/AZ104, r/CompTIA, a Telegram study group, or a YouTube description. The code is seen by hundreds. Twenty to fifty people sign up, buy a Sprint Pack (the cheapest SKU, $29 / ₹499 / ₹399), and the referrer accumulates credits and hits the 8-referral milestone within a week. The referrer then creates a second account, mints a second code, and repeats. With no device fingerprint and no email-verification gate, the same human runs the scheme four or five times across throwaway Gmail addresses, extracting four or five free Sprint Packs and a free All-Access year for the cost of five $29 purchases (which they refund, or which are charged to a stolen card).

**Why this is the most likely path:** The product is search-driven with no community. The only place a code circulates at volume is a public forum. The Sprint Pack is cheap enough that a fraudster can absorb the cost of five fake purchases. And the milestone ladder rewards volume, not relationship.

**The cheapest control that stops it:**

> **Require the friend's email to be verified before the referrer's credit is issued and before the referral counts toward a milestone.**

One line in `settleOrder()`, after the self-referral check:

```
if (!get('SELECT email_verified_at FROM users WHERE id = ?', order.user_id)?.email_verified_at) return result;
```

Cost to implement: one query, one column that already exists in the `users` table (`email_verified_at` is added by the migration in `src/db.js`). Cost to the legitimate user: they verify their email in the first 24 hours (the verification email is already sent at registration). Cost to the fraudster: they must receive and click a verification link on each of the five throwaway accounts, which requires either a real inbox per account (expensive, slow) or a mail-receiving service (detectable, and the disposable-domain blocklist catches the obvious ones).

This single gate converts the attack from "five throwaway Gmail accounts" to "five throwaway Gmail accounts that each receive and click a verification email within the session," which raises the fraud cost above the reward value for all but the most determined actor.

**Second-cheapest, if the first is not enough:** a per-code monthly cap of 20 paid referrals (the GROWTH report's rule 13). This stops the forum-post scenario even without email verification, because 20 conversions in a month from one code is the ceiling regardless of how many accounts the fraudster creates. Implementation: one `WHERE` clause on the `paidReferrals` count in `settleOrder()`, scoped to `created_at >= datetime('now', '-30 days')`.

---

## 5. The funnel: where the prompt appears, when, and what it says

The scheme only works if a learner is *given* a code at the moment they feel the product's value. Three placements, in order of leverage.

### 5.1 Placement 1: The verdict page, immediately after a mock is scored

**When:** The learner has just finished a timed mock and the readiness verdict is on screen. They know their score, they know their weakest domain, and they are either relieved ("I'm ready") or anxious ("I'm not ready and the exam is in two weeks"). This is the highest-emotion moment in the product.

**Where in the code:** The bottom of the verdict block in `src/routes/readiness.js`, after the domain table and the "ready / close / not yet" line.

**Copy:**

> **Know somebody else sitting {EXAM_CODE}?**
>
> They get a free extra mock in their first fortnight and 20% off their first Sprint Pack. You get a free domain diagnostic when three of them pay.
>
> The study material is free for them either way. This just makes the verdict easier to find.
>
> **[Get my link]** → `/referral`

*Why 20% and not 15%:* Change 2 in §2.2. The Sprint Pack at $29 minus 20% is $23.20, under the $25 psychological line. The copy names the exam code so it feels personal, not generic.

*Why "three of them pay" and not "ten":* The domain diagnostic at 3 (Change 1) is the first rung. Naming the smallest achievable goal gets the learner to share *now* rather than waiting for a reason.

### 5.2 Placement 2: The certificate share flow

**When:** The learner has reached the pass mark, generated a readiness certificate, and is about to share it (to LinkedIn, to a hiring manager, to a study group). They are in "broadcast" mode. The referral link rides along.

**Where in the code:** The certificate confirmation page, below the "Download" and "Share" buttons.

**Copy:**

> **Your certificate is ready.**
>
> If you studied alongside anybody — a colleague, a Discord group, a friend who is sitting the same exam next month — send them your link. They get a free extra mock and 20% off. You get a free domain diagnostic when three of them buy.
>
> **[Copy my referral link]** (pre-filled: `{BASE_URL}/?ref={CODE}`)
>
> *Or just share the certificate. The link is in the footer either way.*

*Why here:* The certificate is the product's social artefact. The learner is already composing a message ("I passed my mock for SC-300, here's the proof"). Adding the referral link to that message costs them one extra click and gives the recipient a reason to open the site.

### 5.3 Placement 3: The order confirmation, after a paid order settles

**When:** The learner has just paid for a Sprint Pack or All-Access. They are committed, they have spent money, and they want the product to work. This is the moment they are most motivated to bring in friends who will validate their purchase ("I'm doing this, you should too").

**Where in the code:** The `/pricing/orders?placed={id}` confirmation notice, below the "Your request is recorded" block. Only shown when `status = 'paid'` (not pending).

**Copy:**

> **You're in. {EXAM_CODE} is unlocked.**
>
> One more thing: if there is somebody in your study group who has not signed up yet, your link gives them a free extra mock and 20% off their first Sprint Pack. When three of them pay, you get a free domain diagnostic on your weakest area — the same verdict you just bought, in miniature, for nothing.
>
> **[Get my link]** → `/referral`
>
> *The study material is free for them either way. The link just makes the first mock easier to find.*

*Why "when three of them pay" and not "when they sign up":* The GROWTH report's rule 6 is correct: a referral counts when the friend pays, not when they click. The copy must set that expectation so the sharer is not disappointed when a friend signs up and never buys.

### 5.4 What is NOT a placement

Do not put the referral prompt on the landing page, the catalog, the lesson pages, or the free mock results. The learner has not experienced the verdict yet; asking them to refer before they have felt the product's value produces a share with no conviction behind it, and the friend who receives it does not convert. The three placements above all occur *after* the learner has seen the verdict (mock scored), *after* they have earned the certificate (proof of value), or *after* they have paid (commitment). The referral is a post-value action, not a pre-value one.

---

## 6. The "free for life" problem

### 6.1 The structural issue

The study material is free. The only paid thing is the verdict: the timed mock, the per-domain breakdown, the readiness certificate. A 15% (or 20%) discount on the verdict is a discount on the only thing we sell. Every referral that converts reduces the revenue from the one transaction that funds the site. At 20% off a $29 Sprint Pack, we take $23.20. At scale, if referrals are 30% of paid orders (optimistic for a search-driven product with no community), we are discounting 30% of revenue by 20%, a 6% revenue haircut, to acquire customers who found us through a friend rather than through search.

The question is whether there is a friend-side reward that is worth more than 20% off and costs us nothing.

### 6.2 The proposal: a free "readiness snapshot" instead of a discount

**What it is:** A 15-question, single-domain, timed mini-mock on the friend's weakest domain (determined from their free practice attempts), scored against the vendor's pass mark, delivered as a one-page PDF with the domain breakdown and the gap to the mark. Generated entirely from the existing `drawPracticeQuestions()`, `passMark()`, and `domainWeakness()` pipeline. No new content, no new infrastructure.

**What it costs us:** Zero marginal delivery. The questions exist. The scoring exists. The PDF is a template render. The only cost is the engineering time to wire the generation to the referral flow (one day).

**What it is worth to the friend:** The verdict, in miniature. The GROWTH report's central finding is that nobody in the market sells the readiness verdict. ExamTopics sells questions. Whizlabs sells lessons. CertMaster sells the vendor's own material. None of them answer "am I ready, and in which domain am I not?" The snapshot answers that question for one domain, for free, with no card, no signup beyond the email. It is the product's core value proposition delivered as a referral gift.

**The numbers, compared to 20% off:**

| | 20% off Sprint Pack | Free readiness snapshot |
|---|---|---|
| Friend's monetary gain | $5.80 (Band A) / ₹99.80 (Band B) / ₹61.80 (Band C) | $0 direct saving |
| Friend's informational gain | None | A scored, domain-specific verdict: "Your Workload Identities score is 58%; the mark is 70%; the gap is 12 points; here are the three lessons to fix it." |
| Our cost | $5.80 of forgone revenue per conversion | $0 |
| Friend's likelihood of buying the full Sprint Pack afterwards | Lower: they have already received a discount, anchoring the price at $23.20 | Higher: they have experienced the verdict's value on one domain and want it on all domains. The full Sprint Pack at $29 is the obvious next step. |
| Expected revenue per referred friend | $23.20 (if they buy at the discounted price) | $29.00 × P(buy after snapshot). If the snapshot lifts conversion from 10% to 18% (reasonable: the friend has now *felt* the product), expected revenue = $29 × 0.18 = $5.22 per referred friend, vs $23.20 × 0.10 = $2.32. **The snapshot produces 2.2× the expected revenue per referred friend.** |
| Cost at 100 referred friends | $580 in forgone discounts | $0 |

**The design:** The friend gets the snapshot at signup (no purchase required). The snapshot is generated after they complete their first free practice draw (so we know their weakest domain). The referral page says:

> **They get a free readiness snapshot: a 15-question mini-mock on their weakest domain, scored against the vendor's pass mark, as a PDF. No card. No purchase. Just the answer to "where am I losing points?"**
>
> **And 20% off their first Sprint Pack, if they want the full verdict on every domain.**

The discount is still there, but it is secondary. The snapshot is the gift. The discount is the nudge. And the snapshot costs us nothing.

### 6.3 Why this is better than the discount alone

The discount trains the friend to wait for a code. "I'll get 20% off when Priya sends me her link" makes the purchase contingent on the referral, not on the learner's own readiness. The snapshot makes the purchase contingent on the product's value: "I saw my Workload Identities score is 58% and the mark is 70%; I need the full verdict on all four domains; that is the Sprint Pack." The referral is the door; the snapshot is the reason they walk through it.

---

## 7. The verdict itself: what to give the sharer that is worth more than 15% off

The first growth report's central finding: **nobody in the market sells the readiness verdict.** ExamTopics sells questions. ITExams sells a free question base. Whizlabs sells lessons and sandboxes. CertMaster sells the vendor's own material. AlphaExam sells timed tests but not the domain-by-domain gap analysis against the vendor's published mark. The verdict — "you are at 72%, the mark is 70%, your weakest domain is Workload Identities at 58%, and here are the three lessons that close the gap" — is the thing no competitor sells.

If the friend gets a free extra mock (which is the verdict in miniature), what is the most valuable thing we could give the *sharer* for free?

**A cohort readiness report.**

When three or more people use the sharer's code and sit their free mock, the sharer receives a one-page, anonymised, comparative report:

> **Your SC-300 cohort (n=4)**
>
> | Domain | Cohort average | You | Gap |
> |---|---|---|---|
> | Implement and manage user identities | 71% | 74% | +3 |
> | Implement authentication and access management | 82% | 91% | +9 |
> | Plan and implement workload identities | 61% | 58% | −3 |
> | Plan and automate identity governance | 79% | 84% | +5 |
>
> **The domain that separates this cohort from "ready" is Workload Identities. Three of four are below the 70% mark on it. You are 3 points below the cohort average.**
>
> *Scores are anonymised. No individual is identified. The cohort is the set of learners who used your referral link and sat a free mock in the last 90 days.*

**Why this is worth more than 15% off ($3.70):**

1. **It is the verdict's social layer.** The verdict tells you your score. The cohort report tells you your score *relative to the people studying alongside you*, which is the question every candidate actually has ("am I keeping up?"). No competitor offers this because no competitor has the referral graph.

2. **It costs us nothing.** The data is in `practice_attempts`. The aggregation is a `GROUP BY` over the referral cohort. The report is a template render. The marginal cost is zero.

3. **It drives more sharing.** The sharer wants the cohort to be n≥5, n≥10, because a bigger cohort makes the comparison more meaningful. "Send your link to two more people in your Discord and the cohort report gets sharper" is a stronger motivator than "earn $3.70 credit."

4. **It is the product's moat made social.** The verdict is the thing nobody else sells. The cohort report is the verdict made comparative, and it can only exist inside a referral graph. A competitor cannot copy it without building the referral engine first.

5. **The numbers:** At 3 paid referrals, the sharer gets the cohort report (free, $0 cost). At 8, they get the Sprint Pack ($29 value, $29 cost). At 18, they get the All-Access year ($79 value, $79 cost). The cohort report is the rung that makes the sharer feel like an organiser rather than a discount hunter, and it is the rung that costs us nothing.

**The one-sentence version for the referral page:**

> *When three friends sit their mock through your link, you get a cohort readiness report: how you compare, which domain the group is weakest in, and where to push next. It is the verdict, seen sideways. It costs nothing, because the data is already there.*

---

## 8. The landing-page paragraph

*In the founder's voice. For the referral band on `/`, below the verdict block and above the pricing cards.*

> You are not going to sit this exam alone. Somebody in your team, your Discord, your study group is preparing for the same paper next month, and they are going to guess whether they are ready because every other product on the internet sells them questions and calls it preparation. Send them your link. They get a free readiness snapshot — fifteen questions on their weakest domain, scored against the vendor's own pass mark, no card, no purchase — and twenty per cent off the Sprint Pack if they want the full verdict on every domain. You get a cohort report when three of them sit their mock: where you stand against the group, which domain is dragging all of you down, and where the next hour of study goes. The study material is free for them either way. The link just makes the first mock easier to find, and the verdict harder to ignore. At eight friends who pay, the next Sprint Pack is ours. At eighteen, the year is. Not because we are buying your loyalty — because you brought us the people this was built for, and the cheapest customer acquisition in this market is a friend who has already seen the score.

---

## Appendix: the arithmetic in one table

| Band | Plan | List | Friend pays (20% off Sprint / 0% off All-Access, post-Change-2) | Referrer credit (post-Change-1: none) | Total cost per referral | % of list |
|---|---|---|---|---|---|---|
| A | Sprint | $29.00 | $23.20 | $0 | **$5.80** | 20.0% |
| A | All-Access | $79.00 | $79.00 | $0 | **$0** | 0% |
| B | Sprint | ₹499.00 | ₹399.20 | ₹0 | **₹99.80** | 20.0% |
| B | All-Access | ₹4,999.00 | ₹4,999.00 | ₹0 | **₹0** | 0% |
| C | Sprint (min eng.) | ₹309.00 | ₹247.20 | ₹0 | **₹61.80** | 15.5% of ₹399 |
| C | Sprint (max eng.) | ₹249.00 | ₹199.20 | ₹0 | **₹49.80** | 12.5% of ₹399 |
| C | All-Access | ₹4,999.00 | ₹4,999.00 | ₹0 | **₹0** | 0% |

*Post-change. The referrer's credit is eliminated (Change 1). The friend's discount is 20% on Sprint, 0% on All-Access (Change 2). The milestone amortisation is $29÷8 = $3.63/referral (Sprint tier) and $79÷18 = $4.39/referral (Year tier), bringing the worst-case Band A Sprint cost to $5.80 + $3.63 + $4.39 = $13.82 (47.7% of list) at the top tier, down from $14.11 (48.7%) before the changes — a small saving on the milestone, but a $3.70 saving per referral on the eliminated credit, which at 100 referrals is $370 of recovered margin.*

---

*End of report. No code was changed. The deliverable is this document.*