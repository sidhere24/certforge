<!-- qwen/qwen3.8-omni-flash · 2026-10-21T15:55:16.523Z · $0.033386 -->

C:\CertForge\docs\audits\2\02-referral-economics.md

# CertForge — referral economics, audit 2

**Role:** growth and unit economics  
**Scope:** the referral engine as built in `src/pricing.js`, `src/routes/pricing.js`, `src/routes/referral.js`, `src/queries.js`, and `src/db.js`  
**Deliverable:** whether the engine makes money, where it leaks, and what it should be instead

---

## Bottom line

The engine is **not catastrophic on a clean, same-band Band A Sprint Pack**: the worst-case variable cost of one converted referral is about **28% of list** if the friend discount is the advertised 15% and the referrer redeems the full credit.

But as built it has three economic faults:

1. **The page promises 15% off, while the checkout currently applies 10% first / 5% repeat.**  
   That is a trust bug and an arithmetic bug in the same place.

2. **Referral credits are stored as untagged minor units.**  
   A ₹ credit earned in Band B or Band C can be spent as if it were a $ credit in Band A. One Band C referral can erase a Band A Sprint Pack.

3. **The 25-referral free year is the wrong prize in the low bands.**  
   With the current 15%/15% variable cost, 25 fully discounted Band C Sprint referrals produce a **net obligation of ₹900.50 more than the cash received**.

The referral engine should not be a discount machine. It should be a **verdict distribution machine**. The friend should get another readiness verdict, not a coupon. The sharer should get another readiness verdict, not a deferred cash credit. The tiers should be achievable, band-aware, and should not include a free year at 25 in Band C.

---

# 1. The arithmetic, exactly

## Code facts that decide the maths

These are the rules visible in the supplied code.

### Prices

| Plan | Band A | Band B | Band C |
|---|---:|---:|---:|
| Sprint Pack | $29.00 | ₹499.00 | ₹399.00 |
| All-Access | $79.00 | ₹4,999.00 | ₹4,999.00 |

Band A minor units are cents. Bands B and C minor units are paise.

### Band C price before referral

`bandCPrice()` only runs for **Band C Sprint Pack with an exam ID**:

```js
if (band === 'C' && plan === 'sprint' && examId) {
  bandC = bandCPrice(user.id, examId, amount);
  amount = bandC.finalMinor;
}
```

Band C Sprint list price is ₹399.00.

The Band C discount components are:

- Country support: ₹90.00
- Engagement: ₹0.00 to ₹35.00
- Urgency: ₹0.00 to ₹25.00
- Floor: ₹50.00

So the Band C Sprint price before referral ranges from:

| Band C learner state | Discount | Price before referral |
|---|---:|---:|
| Browsing / no engagement | ₹90.00 | ₹309.00 |
| Halfway through | ₹115.00 | ₹284.00 |
| 80%+ ready and exam within a week | ₹150.00 | ₹249.00 |

Band C All-Access does **not** get the Band C quote in the current order route. It stays at ₹4,999.00.

### Friend discount actually applied at checkout

`src/routes/pricing.js` uses `referralPercent(user.id, key)`.

The visible comment in `src/queries.js` says:

> a learner's first purchase made with a referral earns 10% off, and every purchase after that earns 5%.

So the implemented first-purchase friend discount is **10%**, not 15%.

The share page and `REFERRAL_DISCOUNT_PCT` say **15%**.

This report shows both:

- **Implemented:** friend gets 10% on first purchase.
- **Advertised:** friend gets 15%, as the referral page promises.

### Referrer credit actually issued on settlement

`settleOrder()` uses:

```js
REFERRAL_DISCOUNT_PCT = 15;
creditMinor = Math.min(
  Math.round((order.amount_minor * REFERRAL_DISCOUNT_PCT) / 100),
  Math.round(order.amount_minor * REFERRAL_MAX_DISCOUNT_SHARE),
);
```

The 30% share cap never binds because 15% is lower.

The referrer credit is **15% of the friend's final paid amount**, rounded.

### Extra mock

`settleOrder()` grants the friend one extra mock only if:

```js
if (order.exam_id) { ... }
```

So:

- Sprint Pack order: friend gets an extra mock.
- All-Access order: `exam_id` is null, so the friend gets **no extra mock**, despite the referral page saying they get one.

### What “cost” means here

The marginal cost of serving one more digital mock is approximately zero. The real cash cost of a referral is:

```text
friend discount + referrer credit if redeemed
```

The tables below show:

- **Price before referral:** list price, or Band C quoted price before the referral discount.
- **Friend discount:** the discount applied to the friend.
- **Friend pays:** immediate cash received.
- **Referrer credit:** deferred liability created for the sharer.
- **Referral cost:** friend discount + referrer credit.
- **Margin left:** price before referral − referral cost.

This excludes payment fees. The code’s floor is the only explicit fee guard:

| Band | Floor |
|---|---:|
| A | $1.00 |
| B | ₹50.00 |
| C | ₹50.00 |

The floor is applied to the Band C quote, but **not after referral credits or referral discounts** in the checkout route.

---

## Table A — implemented first-purchase arithmetic: friend 10%, referrer credit 15%

| Band / order | Price before referral | Friend discount 10% | Friend pays | Referrer credit 15% | Referral cost | Margin left |
|---|---:|---:|---:|---:|---:|---:|
| A Sprint | $29.00 | $2.90 | $26.10 | $3.92 | $6.82 | $22.18 |
| A All-Access | $79.00 | $7.90 | $71.10 | $10.67 | $18.57 | $60.43 |
| B Sprint | ₹499.00 | ₹49.90 | ₹449.10 | ₹67.37 | ₹117.27 | ₹381.73 |
| B All-Access | ₹4,999.00 | ₹499.90 | ₹4,499.10 | ₹674.87 | ₹1,174.77 | ₹3,824.23 |
| C Sprint — browsing | ₹309.00 | ₹30.90 | ₹278.10 | ₹41.72 | ₹72.62 | ₹236.38 |
| C Sprint — halfway | ₹284.00 | ₹28.40 | ₹255.60 | ₹38.34 | ₹66.74 | ₹217.26 |
| C Sprint — ready + week | ₹249.00 | ₹24.90 | ₹224.10 | ₹33.62 | ₹58.52 | ₹190.48 |
| C All-Access | ₹4,999.00 | ₹499.90 | ₹4,499.10 | ₹674.87 | ₹1,174.77 | ₹3,824.23 |

## Table B — advertised arithmetic: friend 15%, referrer credit 15%

| Band / order | Price before referral | Friend discount 15% | Friend pays | Referrer credit 15% | Referral cost | Margin left |
|---|---:|---:|---:|---:|---:|---:|
| A Sprint | $29.00 | $4.35 | $24.65 | $3.70 | $8.05 | $20.95 |
| A All-Access | $79.00 | $11.85 | $67.15 | $10.07 | $21.92 | $57.08 |
| B Sprint | ₹499.00 | ₹74.85 | ₹424.15 | ₹63.62 | ₹138.47 | ₹360.53 |
| B All-Access | ₹4,999.00 | ₹749.85 | ₹4,249.15 | ₹637.37 | ₹1,387.22 | ₹3,611.78 |
| C Sprint — browsing | ₹309.00 | ₹46.35 | ₹262.65 | ₹39.40 | ₹85.75 | ₹223.25 |
| C Sprint — halfway | ₹284.00 | ₹42.60 | ₹241.40 | ₹36.21 | ₹78.81 | ₹205.19 |
| C Sprint — ready + week | ₹249.00 | ₹37.35 | ₹211.65 | ₹31.75 | ₹69.10 | ₹179.90 |
| C All-Access | ₹4,999.00 | ₹749.85 | ₹4,249.15 | ₹637.37 | ₹1,387.22 | ₹3,611.78 |

## Repeat-purchase note

If the friend is not first-time, the implemented friend discount drops to 5%. Because the friend pays more, the referrer credit rises slightly.

Examples:

| Band / order | Friend discount 5% | Friend pays | Referrer credit | Referral cost |
|---|---:|---:|---:|---:|
| A Sprint | $1.45 | $27.55 | $4.13 | $5.58 |
| A All-Access | $3.95 | $75.05 | $11.26 | $15.21 |
| B Sprint | ₹24.95 | ₹474.05 | ₹71.11 | ₹96.06 |
| C Sprint — ready + week | ₹12.45 | ₹236.55 | ₹35.48 | ₹47.93 |

The scheme is still positive same-band on a repeat referral.

---

## What the referrer gets, and what we get

For one converted referral, same-band, first purchase, advertised 15% design:

### Band A Sprint

- Friend pays: **$24.65**
- Referrer gets: **$3.70 credit**
- Friend also gets: **one extra mock** if the order has an exam ID
- We get: **$24.65 cash now**, one attributable paid customer, and a deferred $3.70 liability
- Worst-case referral cost: **$8.05**, or **27.8% of $29.00**

### Band B Sprint

- Friend pays: **₹424.15**
- Referrer gets: **₹63.62 credit**
- Friend also gets: one extra mock
- We get: ₹424.15 cash now and a deferred ₹63.62 liability
- Worst-case referral cost: **₹138.47**, or **27.8% of ₹499.00**

### Band C Sprint, fully discounted learner

- Price before referral: **₹249.00**
- Friend pays: **₹211.65**
- Referrer gets: **₹31.75 credit**
- Friend also gets: one extra mock
- We get: ₹211.65 cash now and a deferred ₹31.75 liability
- Worst-case referral cost: **₹69.10**
- Margin left from the pre-referral Band C price: **₹179.90**

### All-Access, any band

- The friend gets the percentage discount.
- The friend gets **no extra mock**, because `order.exam_id` is null.
- The referrer gets 15% of the paid amount as credit.
- On Band A All-Access, worst-case referral cost is **$21.92**.
- On Band B/C All-Access, worst-case referral cost is **₹1,387.22**.

---

## Where a referral makes us lose money

### Loss path 1 — cross-band credit arbitrage

`referral_credits` stores `minor`, but not currency or band. The checkout consumes credits by comparing raw minor units to the new order’s raw minor units.

That means a credit earned in paise can be spent as if it were cents.

#### Example: Band B Sprint referral spent on Band A Sprint

Implemented first-purchase Band B Sprint:

- Friend pays: ₹449.10 = 44,910 paise
- Referrer credit: ₹67.37 = 6,737 minor units

Referrer then orders Band A Sprint:

- Band A Sprint price: $29.00 = 2,900 cents
- Credit consumption: `min(6737, 2900) = 2900`
- Final order amount: **$0.00**

We receive ₹449.10 from the friend and give away a $29.00 Band A Sprint Pack.

At a rough ₹80/$ exchange rate, the friend payment is about **$5.61**. The Band A product given away is **$29.00**. The direct economic loss is about **$23.39**, before payment fees and before the friend discount.

#### Example: Band C Sprint referral spent on Band A Sprint

Advertised Band C fully discounted Sprint:

- Friend pays: ₹211.65 = 21,165 paise
- Referrer credit: ₹31.75 = 3,175 minor units

Band A Sprint price: 2,900 minor units.

The credit erases the Band A Sprint order.

We receive about **$2.65** at ₹80/$ and give away **$29.00** of product. Loss: about **$26.35**, before fees.

This is the single most dangerous arithmetic hole in the engine.

---

### Loss path 2 — the 25-referral free year in Band C

Current tiers:

- 10 paid referrals: free Sprint Pack
- 25 paid referrals: free All-Access year

Take 25 Band C Sprint referrals, fully discounted learner state, advertised 15%/15%.

Per referral:

- Friend pays: ₹211.65
- Referrer credit: ₹31.75

For 25 referrals:

| Line | Amount |
|---|---:|
| Cash received from 25 friends | 25 × ₹211.65 = **₹5,291.25** |
| Referrer credits created | 25 × ₹31.75 = **₹793.75** |
| Free Sprint Pack at tier 10 | **₹399.00** |
| Free All-Access year at tier 25 | **₹4,999.00** |
| Total obligations | ₹793.75 + ₹399.00 + ₹4,999.00 = **₹6,191.75** |
| Net | ₹5,291.25 − ₹6,191.75 = **−₹900.50** |

Using the implemented 10% friend discount instead:

| Line | Amount |
|---|---:|
| Cash received | 25 × ₹224.10 = **₹5,602.50** |
| Credits | 25 × ₹33.62 = **₹840.50** |
| Free Sprint | **₹399.00** |
| Free year | **₹4,999.00** |
| Total obligations | **₹6,238.50** |
| Net | **−₹636.00** |

Even if only 40% of credits are redeemed, the Band C free-year tier still loses:

- Advertised: cash ₹5,291.25; obligations ₹317.50 + ₹5,398.00 = ₹5,715.50; net **−₹424.25**
- Implemented: cash ₹5,602.50; obligations ₹336.20 + ₹5,398.00 = ₹5,734.20; net **−₹131.70**

The free year at 25 is not a safe prize in Band C under the current variable cost.

---

### Loss path 3 — no floor after credits and referral discounts

The Band C floor is applied before the referral discount:

```js
bandC = bandCPrice(...);
amount = bandC.finalMinor;
```

Then credits and referral discounts are applied:

```js
amount -= value;
discountMinor = ...
amount = baseMinor - discountMinor;
```

There is no final:

```js
amount = Math.max(amount, PRICE_FLOOR_MINOR[band]);
```

So an order can be pushed below the payment-fee floor, including to zero, by credits.

The cross-band example already shows this: a Band A Sprint can become $0.00.

---

# 2. Is the two-sided design right?

The advertised design has four moving parts:

1. Friend gets 15% off.
2. Friend gets an extra mock.
3. Referrer gets 15% off their next order.
4. Referrer gets a free Sprint Pack at 10 paid referrals and a free year at 25.

## Which parts actually drive a referral?

### The extra mock is the real driver

The extra mock is:

- immediate;
- specific to the exam;
- attached to the product’s unique claim: the readiness verdict;
- marginal cost approximately zero.

This is the only part of the current design that is economically elegant.

It should be promoted from “bonus” to **the main referral reward**.

### The friend 15% discount is a cost, and a bad one

The friend discount:

- discounts the only paid SKU;
- is certain cash cost;
- is small in absolute terms in low bands;
- is large enough to damage price anchoring in high bands;
- creates the “free for life” contradiction: the material is free, so the discount applies to the verdict, the one thing we sell.

Band A advertised cost: **$4.35** per converted referral.  
Band B advertised cost: **₹74.85** per converted referral.  
Band C fully discounted advertised cost: **₹37.35** per converted referral.

That is real money for a discount on a product whose value proposition is “know whether you are ready before you pay the vendor $99/$165/$439”.

### The referrer 15% credit is weak and dangerous

The referrer credit is:

- deferred;
- only useful if the referrer buys again;
- small in absolute terms;
- administratively messy;
- cross-band exploitable because it has no currency.

Advertised credit values:

| Band / order | Referrer credit |
|---|---:|
| A Sprint | $3.70 |
| A All-Access | $10.07 |
| B Sprint | ₹63.62 |
| B All-Access | ₹637.37 |
| C Sprint, fully discounted | ₹31.75 |
| C All-Access | ₹637.37 |

If only 40% of credits are redeemed, the expected value to the referrer is even lower:

| Band / order | Expected credit value at 40% redemption |
|---|---:|
| A Sprint | $1.48 |
| B Sprint | ₹25.45 |
| C Sprint, fully discounted | ₹12.70 |

That is not a compelling reason to share.

### The tiers are mostly cost, not motivation

Ten and twenty-five paid referrals are too high for a search-led product. They will not motivate the median sharer. They will motivate only:

- rare community hubs;
- professional referrers;
- abuse.

The free Sprint at 10 can be affordable. The free year at 25 is not affordable in Band C under the current variable cost.

---

# 3. The tiers and expected paid referrals per sharer

## Expected paid referrals per sharer

This product is mostly search-led. Learners arrive with intent, study alone, and leave when they pass or abandon. They are not arriving through a social graph.

A conservative model:

| Assumption | Low | Central | High |
|---|---:|---:|---:|
| Activated learners who ever share | 3% | 5% | 10% |
| Peers contacted per sharer | 2 | 3 | 5 |
| Friend click-to-paid conversion | 2% | 4% | 8% |
| Expected paid referrals per sharer | 0.04 | 0.12 | 0.40 |

If we condition only on people who actually share, and assume sharers are self-selected extroverts or study-group members, a more generous central planning number is:

```text
0.2 to 0.5 paid referrals per sharer over 12 months
```

I would plan on **0.3**.

That means:

- 10 paid referrals is roughly **33× the central expectation**.
- 25 paid referrals is roughly **83× the central expectation**.

Ten and twenty-five are not behavioural thresholds. They are tail thresholds.

## Are 10 and 25 the right thresholds?

No.

- **10** is too high to influence normal behaviour, but not high enough to protect against a determined farmer.
- **25** is too high to motivate, and the free-year prize is too large for Band C.

## Is a free year the right prize?

No, not at 25 across all bands.

With the current 15%/15% variable cost, Band C fully discounted Sprint referrals leave:

```text
margin per referral before tiers = ₹249.00 − ₹69.10 = ₹179.90
```

The two tier prizes are worth:

```text
₹399.00 + ₹4,999.00 = ₹5,398.00
```

Break-even tier threshold:

```text
₹5,398.00 / ₹179.90 ≈ 30.0
```

So under the current variable cost, Band C needs **31 paid referrals** before the free Sprint plus free year is safely paid for. Twenty-five is below break-even.

## What I would set the tiers to

Set the ladder around the verdict, not around cash.

| Tier | Reward | Why |
|---:|---|---|
| 1 paid referral | Referral badge + one extra mock for the sharer | Immediate, zero marginal cost, reinforces the product |
| 3 paid referrals | Free Sprint Pack, band-aware | Achievable for real advocates; costly enough to feel real |
| 10 paid referrals | One month of All-Access, or 25% All-Access credit | Recognises sustained sharing without giving away a year |
| 25 paid referrals | 50% All-Access credit, same currency, capped at band price | Top-tier recognition without a loss-making free year |

Do not give a free All-Access year as a default referral prize.

If the founder insists on a free year:

- Band A: 25 paid referrals is acceptable.
- Band B: move to 30 or 35.
- Band C: move to at least 31 under the current variable cost, or preferably remove the free year entirely.

Better: replace the free year with a **capped credit**.

---

# 4. Four things to change, with before and after numbers

## Change 1 — make the promise match the arithmetic

### Before

The referral page says:

```text
15% off their first order
```

`REFERRAL_DISCOUNT_PCT` is 15.

But the checkout uses `referralPercent()`, whose visible scheme is:

```text
10% first purchase, 5% repeat
```

The friend-visible gap on a first Band A Sprint:

| Promise | Actual | Difference |
|---|---:|---:|
| Friend pays $24.65 | Friend pays $26.10 | Friend pays $1.45 more |

Band B Sprint:

| Promise | Actual | Difference |
|---|---:|---:|
| Friend pays ₹424.15 | Friend pays ₹449.10 | Friend pays ₹24.95 more |

Band C fully discounted Sprint:

| Promise | Actual | Difference |
|---|---:|---:|
| Friend pays ₹211.65 | Friend pays ₹224.10 | Friend pays ₹12.45 more |

### After

Either implement 15% everywhere, or remove the percentage promise.

Recommended: remove the percentage promise.

New promise:

```text
Your link gives them a second timed mock with the full verdict, free for 14 days.
```

Cash gap: **$0.00 / ₹0.00**.

Trust gap: **closed**.

---

## Change 2 — replace the friend’s 15% discount with a second verdict

### Before

Advertised friend discount cost:

| Band / order | Friend discount |
|---|---:|
| A Sprint | $4.35 |
| A All-Access | $11.85 |
| B Sprint | ₹74.85 |
| B All-Access | ₹749.85 |
| C Sprint, fully discounted | ₹37.35 |
| C All-Access | ₹749.85 |

Implemented first-purchase friend discount cost:

| Band / order | Friend discount |
|---|---:|
| A Sprint | $2.90 |
| B Sprint | ₹49.90 |
| C Sprint, fully discounted | ₹24.90 |

### After

Friend gets:

- one extra timed mock;
- full domain breakdown;
- score against the vendor’s pass mark;
- valid for 14 days;
- one per referred account.

Cash cost:

```text
$0.00 / ₹0.00
```

Marginal cost: approximately zero.

Perceived value: up to the Sprint Pack price:

| Band | Perceived value |
|---|---:|
| A | $29.00 |
| B | ₹499.00 |
| C | ₹399.00 list, ₹249.00–₹309.00 effective |

Conservative cannibalisation test:

Assume 10% of friends would otherwise buy a Sprint Pack solely because of the reward.

| Band | 10% of Sprint price | Current advertised variable cost |
|---|---:|---:|
| A | $2.90 | $8.05 |
| B | ₹49.90 | ₹138.47 |
| C fully discounted | ₹39.90 | ₹69.10 |

Even under that pessimistic assumption, the zero-cost mock is cheaper than the current cash referral cost.

---

## Change 3 — replace the referrer’s 15% credit with an immediate mock, and kill cross-currency credits

### Before

Referrer credit created per converted referral, advertised:

| Band / order | Referrer credit |
|---|---:|
| A Sprint | $3.70 |
| A All-Access | $10.07 |
| B Sprint | ₹63.62 |
| B All-Access | ₹637.37 |
| C Sprint, fully discounted | ₹31.75 |
| C All-Access | ₹637.37 |

Combined variable cost, advertised:

| Band / order | Friend discount + referrer credit |
|---|---:|
| A Sprint | $8.05 |
| A All-Access | $21.92 |
| B Sprint | ₹138.47 |
| B All-Access | ₹1,387.22 |
| C Sprint, fully discounted | ₹69.10 |
| C All-Access | ₹1,387.22 |

Cross-band hole:

- Band B Sprint credit: 6,737 minor units.
- Band A Sprint price: 2,900 minor units.
- Result: Band A Sprint becomes free.

- Band C fully discounted Sprint credit: 3,175 minor units.
- Band A Sprint price: 2,900 minor units.
- Result: Band A Sprint becomes free.

### After

Referrer gets:

- one extra mock on any exam;
- valid 14 days;
- maximum 3 per month;
- no cash credit by default.

Cash cost:

```text
$0.00 / ₹0.00
```

If a monetary credit is retained for paid customers only:

- store the earning order’s currency;
- only allow consumption in the same currency;
- cap it at a small absolute amount, e.g. $2.00 / ₹20.00;
- apply the floor after all credits and discounts.

Example after same-currency rule:

- Band B credit of ₹67.37 can reduce a Band B or Band C INR order by ₹67.37.
- It cannot reduce a Band A USD order.
- Band A Sprint remains at least $1.00 under the floor.

---

## Change 4 — reset the tier ladder and remove the default free year

### Before

Current tiers:

| Tier | Prize |
|---:|---|
| 10 paid referrals | Free Sprint Pack |
| 25 paid referrals | Free All-Access year |

Band C fully discounted, advertised 15%/15%, 25 referrals:

| Line | Amount |
|---|---:|
| Cash received | ₹5,291.25 |
| Credits | ₹793.75 |
| Free Sprint | ₹399.00 |
| Free year | ₹4,999.00 |
| Net | **−₹900.50** |

Band A, advertised, amortised tier cost at 25 referrals:

| Line | Amount |
|---|---:|
| Free Sprint amortised over 25 | $29.00 / 25 = $1.16 |
| Free year amortised over 25 | $79.00 / 25 = $3.16 |
| Variable referral cost | $8.05 |
| Total cost per referral | $12.37 |
| Percent of $29.00 | 42.7% |

If the Sprint tier is amortised over its own 10-referral threshold and the year over 25, the effective tier load is:

```text
$29.00 / 10 + $79.00 / 25 = $2.90 + $3.16 = $6.06 per referral
```

Total worst-case Band A cost:

```text
$8.05 + $6.06 = $14.11 per referral
```

That is **48.7% of the $29.00 list price**.

### After

Recommended ladder:

| Tier | Prize | Band A value | Band B value | Band C value |
|---:|---|---:|---:|---:|
| 1 | Extra mock for sharer | $0 cash | ₹0 cash | ₹0 cash |
| 3 | Free Sprint Pack | $29.00 | ₹499.00 | ₹399.00 |
| 10 | One month All-Access or 25% credit | $6.58 or $19.75 | ₹416.58 or ₹1,249.75 | ₹416.58 or ₹1,249.75 |
| 25 | 50% All-Access credit, same currency | $39.50 | ₹2,499.50 | ₹2,499.50 |

No free year by default.

Band C fully discounted, 25 referrals, no friend/referrer cash discount, proposed prizes:

| Line | Amount |
|---|---:|
| Cash received: 25 × ₹249.00 | ₹6,225.00 |
| Free Sprint at tier 3 | ₹399.00 |
| One month All-Access at tier 10 | ₹416.58 |
| 50% All-Access credit at tier 25 | ₹2,