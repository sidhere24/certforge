# Pricing, orders and entitlements

*What CertForge charges, to whom, and what a payment does when it arrives.*

## What is sold

| | Free | Sprint Pack | All-Access | Self-hosted licence |
|---|---|---|---|---|
| Lessons, question banks, practice, Recall, exam simulator | yes | yes | yes | yes |
| Timed mock in the shape of the exam | one per exam, per month | unlimited | unlimited | unlimited |
| The verdict against the vendor's own pass mark | yes | yes | yes | yes |
| The printable readiness certificate | no | yes | yes | yes |
| Price (Band A) | $0 | **$29** per exam | **$79** a year | from **$2,400** a year |
| Price (Band B, India) | ₹0 | **₹499** per exam | **₹4,999** a year | on request |
| Price (Band C) | ₹0 | **₹399** per exam | **₹4,999** a year | on request |

The free tier is not a trial of a crippled product: it is the whole library,
and one mock per exam so the verdict can be seen before anything is bought.
What is sold is the verdict, which is the recommendation in
`docs/audit/CEO_AND_BUSINESS.md` and the reasoning in
`docs/HOSTING_AND_PAYMENTS.md`.

## Why the bands are prices and not conversions

$29 against a $165 exam is a 5.6x discount and easy to justify. A dollar
price in India or in a lower-middle-income country is not a discount, it is
an exclusion. So the band chooses the currency and the number, and the
numbers were set for the market, not converted from each other:

- **Band A** - the rest of the world, in US dollars.
- **Band B** - India, in rupees.
- **Band C** - the low and lower-middle-income countries, in rupees, at a
  lower number still.

The card country governs at checkout, so a VPN alone does not change the
band. The list of Band C countries is a data table with a review date
(`src/pricing.js`), because the World Bank re-groups countries and a country
that graduates out of low income should not keep the poorest-country price
for ever.

**The pricing page shows one price, not three.** A row of prices for three
regions is not a price: it is a question the visitor has to answer before
they can read the page, and the answer is almost always the same one. So the
band is worked out automatically and the page shows that one price, in that
one currency.

There are three signals, in this order:

1. **The visitor's own choice**, remembered in a cookie. It comes first
   because they may be somewhere else, behind a proxy, or reading for
   somebody in another country.
2. **The country header the edge sends** (`CF-IPCountry` and its equivalents).
   This is the one that is right, and it only exists once the site is behind
   Cloudflare.
3. **The browser's language preference.** A weak signal, treated as one: an
   `en-IN` browser is read as India, an `en-US` browser as the rest of the
   world. It is the only signal there is while the site is running locally.

And the page says which of the three it used, because a page that says
"priced from where you are" when it has only guessed is making a claim it
cannot support. When it has no signal at all, it says so and points at the
region switch.

The order charges the band the page resolved, and the structured data on the
page carries the same price, so what a search result shows is what someone
pays.

**Band C's discount engine is built.** The design is in
`docs/HOSTING_AND_PAYMENTS.md`: a base price minus a discount worked out per
learner from two honest signals - how far through the course they are, and
how soon they sit the exam - and floored so the price never falls below what
the payment fee costs. The page shows the arithmetic ("Rs 309 of Rs 399,
country support -Rs 90") and the order charges the quote the page showed.

**A scaled score is not a percentage.** CompTIA publishes its pass marks as
raw scaled scores - 750 out of 900 - and a scaled score is not a percentage of
the questions: 750/900 reads as 83%, while the real bar is nearer 72%. So a
scale that is not 1000 is reported as the vendor states it, and the verdict
falls back to the 70% reference rather than telling a learner they need 83%.

## The self-hosted licence

From `docs/audit/CEO_AND_BUSINESS.md`:

- **$2,400 a year** for up to 50 named users;
- **$12 per seat a year**, with a 25-seat minimum (a $300 a year floor);
- **$6,000 a year** for an unlimited-seat licence, with the customer's
  branding and priority support.

A training academy charging ₹15,000-₹40,000 per student for a certification
course needs a per-student practice bank; at 40 students a $480 a year spend
against $50k of revenue is a rounding error, and the alternative is
ExamTopics paid access at $80-229 per exam per student.

## How a payment arrives

No payment provider is connected. The flow that works today is real rather
than a broken button:

1. The learner picks a plan on `/pricing`. An **order** row is written with
   the plan, the band, the price and `status = 'pending'`.
2. The learner sees the order on `/pricing/orders`, with a plain statement
   that card payment is not switched on and an administrator confirms each
   order by hand.
3. The administrator opens `/admin/orders` and presses **Grant**. The order
   becomes `paid` and an **entitlement** is written.
4. The entitlement unlocks the certificate and the unlimited mocks for that
   exam (or for every exam, for All-Access).

When a provider is connected, its webhook calls exactly the same grant
function the button calls. The two paths are the same code, so there is
nothing to rewrite when that happens.

## The tables

| Table | What it holds |
|---|---|
| `orders` | what a learner asked for: plan, exam, band, amount, currency, status, and the payment provider's id |
| `entitlements` | what a learner has: scope (`exam`, `all` or `licence`), the exam, when it started and when it ends |

The status values are `pending`, `paid` and `cancelled` for an order, and an
entitlement is live while `ends_at` is in the future or null. A Sprint Pack
does not expire (`ends_at` is null); All-Access is a year.

## The referral discount

The referral codes already exist: a learner's first purchase gets 10% off and
every purchase after that gets 5%, and the rate is judged against the
learner's own discount history so re-quoting the same exam keeps the rate it
was first quoted at. The band prices it applies to are the ones in
`src/pricing.js`.

**It is live at the checkout now.** The pricing page takes a code, the order
carries the discount, and the use is recorded against the code. A learner
cannot use their own code, and a code that has expired is not accepted. The
discount is written to the `discount_applications` table, so the second
purchase is 5% rather than 10% - without that record a discount scheme always
loses money.

The referrer is rewarded with standing rather than with cash: three badges
(one referral, three, ten) and the position on the leaderboard. Cash would
make the product a pyramid, and the CEO audit's recommendation was the same.

Two rules the referral scheme must not break:

- the discount must never take a sale below the checkout floor, which in Band
  C is the price minus the largest discount the engine can give;
- a referral is a sale that would have happened anyway, so the commission is
  worth less to us than the money, and the scheme is priced as if it were
  worth nothing.

## What is not here yet

- No payment provider. `LMS_STRIPE_SECRET_KEY` and the Razorpay equivalent
  are not set, so the admin grant is the path.
- No email. The learner is told the order is recorded, and nothing is
  promised about when it will be confirmed beyond "usually the same day".
- No self-hosted provisioning. The licence is a price and a conversation, not
  an automated install.
