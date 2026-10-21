# The revenue stream, band by band

*Computed from `src/pricing.js` on 2026-10-21.* The Band B and Band C
prices are in rupees; the dollar column is a comparison only, at about ₹84/$1.

## 1. What the customer pays

| | Band A — rest of the world | Band B — India | Band C — lower-income countries |
|---|---|---|---|
| Currency | USD | INR | INR |
| **Sprint Pack** (one exam) | $29.00 · $29.00 | ₹499.00 · $5.94 | ₹399.00 · $4.75 |
| **All-Access** (every exam, a year) | $79.00 · $79.00 | ₹4,999.00 · $59.51 | ₹4,999.00 · $59.51 |
| All-Access as a multiple of the Sprint Pack | 2.72× | 10.02× | 10.02× (All-Access is the Band B price) |
| Price floor | $1.00 | ₹50.00 | ₹50.00 |

**The bands.**

- **Band A** — Rest of the world (USD)
- **Band B** — India (INR)
- **Band C** — Lower-income countries (INR)

**The ratio is the thing to look at.** Band A asks 2.7× the Sprint Pack for the
year; Band B asks 10×, and Band C asks the same 10× again because it uses the
Band B All-Access price. A learner who expects to sit three exams a year
should be indifferent between the two, and in Band B and C they are not.

## 2. What a Band C learner actually pays

Band C starts at the Band C list price and comes down with how engaged they are
and how close the exam is. Country support is a flat subsidy; engagement and
urgency stack on top; the floor stops it going below the cost of serving them.

| Step | Sprint Pack |
|---|---|
| List price | ₹399.00 |
| Country support | −₹90.00 |
| Engagement: started (any activity) | −₹8.00 → ₹301.00 |
| Engagement: 25% ready | −₹15.00 → ₹294.00 |
| Engagement: 50% ready | −₹25.00 → ₹284.00 |
| Engagement: 80% ready | −₹35.00 → ₹274.00 |
| Urgency: exam in 90 days | −₹10.00 |
| Urgency: exam in 30 days | −₹18.00 |
| Urgency: exam in 7 days | −₹25.00 |
| **Best case** (80% ready, exam next week) | **₹249.00** · $2.96 |

The floor is ₹50.00, so the deepest discount a Band C learner can reach is
₹349.00 off a ₹399.00 list price.

## 3. What the referral does to each price

The friend gets **20% off a Sprint Pack** and **15% off anything
else** on their first order, and an extra timed mock. After that first
order the rate is 5%. The referrer earns a credit worth **15% of what the friend
actually paid**, capped at 30% of that order, and it comes off their
next order.

| | Band A | Band B | Band C |
|---|---|---|---|
| Sprint Pack, list | $29.00 | ₹499.00 | ₹399.00 |
| Sprint Pack, after a referral | $23.20 | ₹399.20 | ₹319.20 |
| All-Access, list | $79.00 | ₹4,999.00 | ₹4,999.00 |
| All-Access, after a referral | $67.15 | ₹4,249.15 | ₹4,249.15 |
| Band C, after referral and full engagement | — | — | ₹319.20 |

The Band C referral line above is the referral applied to the *list* price. In
practice the Band C learner also carries the country support and the
engagement and urgency discounts, and the referral is a percentage of what
they are left with - so it can never make the price higher than the
discount-free price. That was a bug: it used to be applied to the list
price and made a Band C learner pay more for using a referral code.

## 4. What one converted referral costs us, and what it earns

Per referral, on a Sprint Pack:

| | Band A | Band B | Band C |
|---|---|---|---|
| What the friend pays us | $23.20 · $23.20 | ₹399.20 · $4.75 | ₹319.20 · $3.80 |
| The friend's discount (we give up) | $5.80 · $5.80 | ₹99.80 · $1.19 | ₹79.80 · $0.95 |
| The referrer's credit (a liability) | $3.48 · $3.48 | ₹59.88 · $0.71 | ₹47.88 · $0.57 |
| **Total cost of the referral** | $9.28 · $9.28 | ₹159.68 · $1.90 | ₹127.68 · $1.52 |
| As a share of the list price | 32% | 32% | 32% |
| What we keep from the friend’s order | $23.20 | ₹399.20 | ₹319.20 |

On an All-Access order the friend pays 15% off, we keep more in absolute
terms, and the credit is larger in absolute terms and smaller as a share.

| | Band A | Band B | Band C |
|---|---|---|---|
| What the friend pays us (All-Access) | $67.15 · $67.15 | ₹4,249.15 · $50.59 | ₹4,249.15 · $50.59 |
| The referrer's credit (All-Access) | $10.07 · $10.07 | ₹637.37 · $7.59 | ₹637.37 · $7.59 |

## 5. The tiers, and what they cost

At **10** paid referrals the referrer gets a free Sprint Pack; at
**25** a free year of everything. The prize is only worth what
it is worth if the referrer would have bought it, so the cost of a tier is
the price of the prize divided by the referrals that earned it.

| | Band A | Band B | Band C |
|---|---|---|---|
| Cost of the tier per referral (Sprint, 10 referrals) | $2.90 · $2.90 | ₹49.90 · $0.59 | ₹39.90 · $0.47 |
| Cost of the tier per referral (year, 25 referrals) | $3.16 · $3.16 | ₹199.96 · $2.38 | ₹199.96 · $2.38 |

The marginal referral is the expensive one: the 25th referral carries a
share of the free year, and at the top of the ladder the cost per referral in Band B
is close to a quarter of what that referral paid us. The scheme is still
positive - a referral is a customer who paid - but the deep end is thin.

## 6. The other revenue lines

| Line | What it is | What it earns |
|---|---|---|
| **The verdict** | The Sprint Pack: unlimited timed mocks, the verdict against the vendor's own pass mark, the domain breakdown, and the certificate (now free) | The whole of the Sprint Pack price |
| **All-Access** | Every exam for a year, and every new bank as it is published | The year's price |
| **The referral** | The friend's first order | The discount, which is a marketing cost against the friend's lifetime value |
| **The referrer** | Their credit, which comes off a future order | Deferred: it is a liability until they spend it |
| **The exam booking** | A link to the vendor's own scheduler | **Nothing today.** No affiliate arrangement exists on any of the 91 links, and the site says so rather than promising a discount it cannot deliver |
| **The self-hosted licence** | The whole system, for an organisation | Quoted per deal, not on the pricing page |
| **The flashcard deck** | Spaced repetition over the banks | Free, and it is what keeps people coming back |

## 7. What the vendor’s own exam costs the candidate

This is the price anchor the Sprint Pack is measured against, and the reason
a $29 pack is easy to say yes to:

| | Typical price | A retake |
|---|---|---|
| CompTIA, AWS, Microsoft fundamentals | $99 – $165 | the same again |
| A professional or specialty exam | $165 – $439 | the same again |
| A second attempt after a fail | — | $99 – $439 |

## 8. The questions for you

1. **Should the All-Access ratio be the same in every band?** At the moment
   Band A asks 2.7× the Sprint Pack for the year, Band B and Band C ask 10×.
   A learner who expects to sit three exams should not prefer the year, and
   in Bands B and C they do not.
2. **Should Band C be priced in rupees at all?** The Band C list is INR for
   66 countries, most of which are outside India, and the discount engine is
   built in paise. A dollar price with the same discounts would be easier to
   pay and easier to reason about.
3. **Is 15% of the friend's payment the right credit for the referrer?** It
   is money we have already given away, and the panel thought a free
   diagnostic on the referrer's weakest domain would be worth more to them
   and cost us nothing.
4. **The exam-booking line is empty.** If we want the referral to be worth
   more to a friend than a discount, the affiliate arrangement on the
   booking link is the thing to apply for - Pearson VUE and the testing
   centres take 8% to 15%, and the page would have to say so in words.
