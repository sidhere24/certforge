# Payment gateway scout — 2026-10-25

The question: one gateway, all buyer countries, cards + local currencies. The answer
depends on two separate geographies that people constantly conflate:

1. **Where buyers are** — cards from 195+ countries work on every gateway below.
   Buyer geography is never the constraint.
2. **Where the merchant (CertForge's owner/entity) is registered** — this is the
   real constraint. It decides which gateways will even onboard you.

## CertForge's relevant facts

- Prices: Sprint ₹399–₹499 / $29; All-Access ₹4,999 / $79 — **low-ticket one-time
  payments**, so the fixed per-transaction fee dominates the fee math.
- Bands: A = USD row/world, B = India/INR, C = lower-income countries (priced in
  INR today — see the drift note at the bottom).
- The codebase (src/pricing.js, src/routes/admin.js) already anticipates a
  webhook-driven flow: provider webhook → mark order paid → grantEntitlement.
  Razorpay Orders API and Stripe Checkout both fit it with no new dependencies
  (plain HTTPS + HMAC signature check).
- One admin, zero-dependency stack, no finance team. India-based (git identity
  +05:30). Whether there is a **registered Indian business entity** is the one
  fact that picks the primary gateway.

## Shortlist

| Option | Domestic INR + UPI | International cards | Local currencies at checkout | Tax (GST/VAT) handled | Cost on ₹499 sprint | Cost on $29 sprint |
| --- | --- | --- | --- | --- | --- | --- |
| **Razorpay** (India merchant) | ✓ native | 135 currencies, global cards, 90–95% success claim | Prices in INR; international cards auto-convert | No — you handle GST | ~2%+GST ≈ ₹12 (₹18 intl) | ~3%+GST ≈ $1.03 |
| **Stripe direct** (US/UK/EU entity only) | ✗ (India invite-only, no domestic INR) | 135+ currencies, 195+ buyer countries | Adaptive Pricing auto-localizes to 150+ countries (buyer pays 2–4%) | No | n/a from India | ~2.9%+30¢ ≈ $1.14 |
| **Dodo Payments** (MoR, India-origin) | UPI among 25+ local methods | 150+ countries | Adaptive Currency (live FX, PPP discounting) | ✓ full MoR | 4%+40¢+1.5% intl ≈ ₹54 (11%) | ~5.5% ≈ $1.60 |
| **Paddle** (MoR) | ✗ (cards only) | 228 seller countries | Checkout localized | ✓ full MoR incl. chargebacks | 5%+$0.50 ≈ ₹67 (13.4%) | $1.95 (6.7%) |
| **Lemon Squeezy** (MoR) | ✗ | 119 seller countries | — | ✓ | same as Paddle | same | 
| Stripe Managed Payments (MoR) | India？ invite-gated | Stripe's 135+ currencies | Adaptive Pricing | ✓ (+fraud, support) | standard fee +3.5% | 2.9%+30¢+3.5% ≈ $2.16 |

## Fee math in plain numbers (per ₹499 Sprint Pack)

- Razorpay domestic card/UPI: **~₹12** (2% + 18% GST; plus GST you owe on the sale itself).
- Razorpay international card: **~₹18**.
- Dodo: **~₹54** (4% + $0.40 + 1.5% international).
- Paddle: **~₹67** (5% + $0.50) but includes global VAT, fraud and chargebacks.
- PayPal-as-bridge: 4.4% + fixed — worse than all of the above and no domestic INR.

On a ₹499 product, a MoR costs 3–4× the per-transaction fee of Razorpay — but the
MoR price buys you out of GST filings, FEMA/FIRC export paperwork, and disputes.

## What each option means

### Option 1 — Razorpay primary (registered Indian entity required)

The only gateway that is **native in your Band B** (INR checkout, UPI, netbanking,
Rupay) *and* accepts global cards in 135 currencies, settling per FEMA rules with
FIRA/e-FIRS generated. For the entire row/world Band A it charges ~3%+GST on
international cards — comparable to Stripe's own cross-border stack, without an
invite-only gate. Razorpay Routes/Captures and webhooks map 1:1 to the
`orders` table + `grantEntitlement` flow already anticipated in the code.

Fit: best price on both low-ticket bands; matches the existing webhook
anticipation verbatim; India-based support. Cost: GST and export-compliance
paperwork stay yours; no tax handling for foreign customers (relevant if Band A
sales grow — VAT registration obligations abroad technically exist, though most
B2C SaaS ignore them until volume).

### Option 2 — Merchant of Record primary (no entity, or zero-tax-admin wanted)

The MoR *becomes the seller of record*: it charges your buyers in their local
currency across 190+ jurisdictions, collects/remits VAT-GST-sales-tax, eats fraud
and chargebacks, and pays you out as a single "export of software services"
receipt — which is exactly the paperwork shape an Indian individual wants.

- **Dodo Payments** is the best-fit MoR: India-origin (UPI, INR docs, GST
  invoices), 4% + 40¢ + 1.5% international, adaptive currency with purchasing
  power parity — which matches Band C's discount idea natively. The IndieKit
  case study is literally "Indian solo founder rejected by Stripe and Lemon
  Squeezy, launched on Dodo".
- **Paddle** is the mature default (5% + 50¢, 228 seller countries, chargeback
  coverage) but pricier at CertForge's ticket size and India onboarding for solo
  (individual, non-company) sellers should be confirmed at signup.
- Lemon Squeezy is being folded into Stripe Managed Payments (~2.9%+30¢+3.5%);
  avoid picking it new.

Fit: zero tax/compliance burden, local-currency checkout everywhere including
local methods (Dodo even offers UPI for Indian buyers). Cost: 3–4× the
per-transaction fee on a ₹499 product.

### Option 3 — Stripe direct (needs a non-India entity)

Best-in-class developer flow and Adaptive Pricing (auto local currency, buyer
pays the 2–4% FX), 135+ currencies, but India is invite-only and has no domestic
INR acquiring. Only correct if CertForge later runs on a US/UK/EU entity.

### Band C (Kenya, Nigeria, etc.) — the honest gap

Every option above can **charge a Kenyan or Nigerian buyer's Visa/Mastercard**.
The real friction is that many Band C buyers don't have international-capable
cards — M-Pesa, mobile money, local bank transfer dominate. None of the global
options above is strong there. The specialists:

- **Paystack** (Stripe-owned): merchants in Nigeria/Ghana/Kenya/SA; M-Pesa 1.5%,
  intl cards 3.8–3.9%; only usable if you ever register an African entity.
- **Flutterwave**: broadest pan-African coverage (12 markets), but 4.8% on
  international cards and T+5 settlement; also serves *international* merchants
  via its cross-border collection product (quote-based).
- **dLocal**: built precisely for "global merchant wants emerging-market local
  methods" (quote-based, volume-oriented — not worth it at day one).

Pragmatic call for launch: ship with Razorpay or an MoR and let Band C buyers pay
by card; revisit a local-methods partner when Band C volume justifies it. The
Band C panel's honest framing ("two signals: where you are from, will sit the
exam") already accommodates card-only reality.

## Recommendation

1. **If a registered Indian entity exists (or will)**: Razorpay as the single
   primary gateway. Cheapest on both low-ticket bands, native INR+UPI for Band B,
   global cards for Bands A and C, zero new dependencies, and the webhook fits
   the flow already written in `src/pricing.js`.
2. **If launching from an individual with no entity, or tax admin is to be avoided**:
   **Dodo Payments** as primary (MoR, 4%+40¢+1.5%, PPP pricing matches Band C's
   existing discount premise, UPI for Indian buyers). Paddle as the conservative
   alternative.
3. Defer Stripe-direct and any Africa/EM specialist gateway until volume or
   entity structure justifies them.

Either choice keeps the promise already in the code: the provider's webhook
marks the order paid and calls the same grant the admin button does.

## Drift note to fix when the gateway lands

`src/routes/pricing.js`'s Band C panel promises "the price you see is the price
you pay", but `BANDS.C.currency` is INR for buyers in every lower-income country
(KES, NGN, GHS…). When the gateway is chosen, either localize Band C presentment
currency honestly per gateway capability, or soften the copy. Flagged in the
panel notes; not yet fixed.
