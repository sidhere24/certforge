# Turning on payments, and adding a partner route

*Status: 2026-10-23. This is the implementation runbook for the two commercial
gaps: taking card/UPI money for the verdict, and earning a commission when a
learner books the real exam through a tracked partner.*

The code is authoritative for prices, plans and referral rates. Some older
planning documents still show earlier numbers ($9 / ₹500, 10% referrals); do
not copy prices from them.

---

## 0. What already exists

| Piece | State |
|---|---|
| Plans and regional bands | Built in `src/pricing.js` |
| `orders` and `entitlements` tables | Built |
| Manual checkout: order → admin **Grant** | Built |
| Referral discounts and credits | Built |
| Order/receipt email through the outbox | Built |
| Booking redirect and click logging | Built (`/go/:examId`) |
| Affiliate slots on `exam_links` | Built (`affiliate_url`, `network`, `affiliate_id`) |
| Payment-provider integration | **Not built** |
| Live affiliate URLs | **0 of 91** rows |
| Paid orders | **0** |

The data model is roughly half the work. The remaining half is a merchant
account, a safe order lifecycle, two provider calls (create checkout, verify
webhook) and the operational rules around tax/refunds.

---

## 1. Choose the merchant path before writing code

There are three realistic routes. The right one depends on where the business
is registered, not on the code.

| Path | Best for | What you need | Tax | Indicative cost |
|---|---|---|---|---|
| **Merchant of record** (Paddle, Lemon Squeezy) | Fastest global launch; no company in a Stripe country; want VAT/GST handled | Identity/business KYC, bank/payout account, website with terms/privacy/refund pages, product review | They collect and remit sales tax/VAT; you are paid net | Roughly 5% + fixed fee; check current terms |
| **Stripe direct** | A registered business in a Stripe-supported country; global cards; best margin | Legal entity, tax ID, bank account, representative ID, website, statement descriptor | You are the merchant: VAT/GST/sales tax is your responsibility (Stripe Tax can calculate) | Roughly 2.9% + fixed fee; varies by country |
| **Razorpay** | India-first: UPI, cards, netbanking, wallets; INR | Indian business, PAN, GSTIN if applicable, bank account, KYC, website | GST (18% on digital services) and invoicing are yours | Roughly 2% + GST; check current schedule |

**Recommendation for the first launch:** pick **one** provider and **one**
band, not all three.

- If the business is in India: Razorpay for Band B (INR), then Stripe or a
  merchant of record for Band A (USD).
- If there is no entity in a supported country: a merchant of record is the
  shortest honest path. It costs more per sale but removes tax registration
  from the critical path.
- Do not launch Band C in INR for Kenya/Nigeria just because the price table
  says INR. A Kenyan card being charged in rupees is a poor experience and
  may not be supported. Launch Band C with a local rail (Paystack,
  Flutterwave, Xendit, Mercado Pago) or charge a USD price through the
  merchant of record. Decide this before the checkout code is written.

### Can this be run by a private individual?

Usually **yes, as a sole proprietor or individual merchant** — but not anonymously and not without tax/consumer obligations.

- A payment provider will verify your **legal name, address, ID, tax number and bank account**. The terms/privacy/refund pages must identify the seller. "Private individual" cannot mean "unnamed seller".
- **Merchant of record** (Paddle, Lemon Squeezy) is often the easiest route for an individual: they are the seller of record, handle sales tax/VAT, and pay you net. They still run KYC and may reject a product or country.
- **Razorpay** in India can onboard a sole proprietor with PAN, bank account, address proof and business proof. **Stripe** supports sole proprietors in some countries; India onboarding is more restricted. Check the current requirements before choosing.
- In India a sole proprietorship is **not a separate legal entity**. You are personally liable for refunds, chargebacks, tax and disputes. Use a separate bank account and keep business records from the first sale. A private limited company can come later; it is not required to validate demand.
- Tax is still due: income tax on the profit, GST if registered/required, and export-of-services rules for foreign customers. Confirm the thresholds and invoicing with a CA; do not rely on a payment provider to file your tax.
- B2B buyers and the self-hosted licence may expect a company name, GST invoice or vendor paperwork. An individual can sell B2C first, but may lose some B2B deals.

If "private individual" means "without registering a company", yes. If it means "without revealing who is behind the site", no.

### The Band C currency problem

`PRICES_MINOR.C` is currently in paise, and Band C includes countries such as
Kenya, Nigeria, Ghana, Nepal and Vietnam. Razorpay is an India-focused
provider; Stripe may not settle INR for a non-India entity. Do not assume the
Band C price can be charged as INR everywhere.

Three honest options:

1. **Merchant of record** that supports local currencies and handles tax.
2. **USD for Band C** until a local rail is live. Change the currency in the
   table and say so on the page; do not display ₹399 and charge dollars.
3. **One local provider per region**, starting with the region that actually
   produces sales.

This is a pricing/product decision, not a coding detail.

---

## 2. What you need before the first live payment

### Business and legal

- [ ] Legal entity or sole proprietorship, with the exact legal name and
      registered address the provider will verify.
- [ ] Tax ID: PAN (India), GSTIN if registered, VAT number if applicable,
      or the equivalent for the entity's country.
- [ ] Business bank account in the entity's name; cancelled cheque or bank
      statement for payouts.
- [ ] Representative ID and proof of address for KYC.
- [ ] A public domain with HTTPS. The Cloudflare Tunnel kit in `deploy/` is
      sufficient; webhooks need a public URL.
- [ ] A support email that a human reads.
- [ ] **Terms of service**, **privacy policy**, **refund policy** and
      **contact** pages. The site currently has none of these as pages. A
      payment provider will ask for them during review, and the checkout must
      link to them.
- [ ] A cookie policy if affiliate or analytics cookies are used. EU/UK
      visitors need consent before non-essential cookies.
- [ ] A refund and chargeback policy that matches the pricing FAQ: a Sprint
      Pack that has not been used is refunded; a used mock or an issued
      certificate changes that.
- [ ] An accounting decision: who issues the invoice, in which currency, and
      whether displayed prices are tax-inclusive. The pricing page currently
      says "the price you see is the price you pay", so **tax-inclusive** is
      the least surprising choice.

### Provider account

- [ ] Test-mode account and API keys.
- [ ] Live-mode keys only after the test checklist passes.
- [ ] Webhook signing secret.
- [ ] Payout bank account and statement descriptor (`CERTFORGE`).
- [ ] Tax settings: Stripe Tax, Razorpay GST, or the merchant of record's
      tax engine.
- [ ] A test card / UPI flow and a way to trigger a declined payment, a 3-D
      Secure challenge and a refund.

### Decisions to write down

- [ ] Which plan is sold first: Sprint Pack or All-Access.
- [ ] Which band/currency is live first.
- [ ] Whether prices include tax.
- [ ] Refund window and what counts as "used".
- [ ] What happens to the entitlement on refund or chargeback.
- [ ] Who handles support and disputes, and within what time.

---

## 3. Five things in the current code that must change first

These are not optional polish. Each one can lose money or grant access twice.

> **Status: 2026-10-28 — all five are fixed.** The shapes below are what was
> specified; the code that landed differs in two places, and both differences
> are deliberate:
>
> | | Landed |
> |---|---|
> | 3.1 | `GET /pricing/order` now only redirects to `/pricing`; the order is created by `POST /pricing/order` alone. There is no `/pricing/checkout` yet because no provider session can be created — the amount is still resolved server-side from `priceFor()`/`bandCPrice()`, and the browser's price is never trusted. |
> | 3.2 | A `reserved_order_id` column on `referral_credits`. Reserved in the same transaction that writes the order; spent inside the settlement transaction; released by `setOrderStatus()` on any terminal non-paid status. The discount breakdown is stored on the order (`discount_minor`, `discount_percent`). |
> | 3.3 | `referral_code`, `provider`, `provider_payment_id`, `provider_session_id`, `provider_event_id` added; `referral_code` backfilled from `external_id` where it starts with `ref:`; `external_id` kept as history and no longer written with codes. |
> | 3.4 | `fulfillOrder(orderId, event)` in `src/pricing.js`, used by the admin button (`src/routes/admin.js`) and by the webhook (`src/routes/webhooks.js`). One `tx()` call; `grantEntitlement()` also refuses a second entitlement for the same (order, user). |
> | 3.5 | `readRawBody()` in `src/util.js`; `server.js` exempts exactly `/webhooks/stripe` and `/webhooks/razorpay` from CSRF and reads them raw; `src/routes/webhooks.js` verifies the HMAC signature over those bytes before it parses or touches an order, and settles through `fulfillOrder()`. |
>
> One thing the spec did not call for and the code needed: the
> first-purchase referral rate was recorded at order **creation**, so an
> abandoned order spent the learner's one-time discount. It is now recorded
> inside the settlement transaction, against money actually taken.
>
> Tests: `node tools/test-referral.mjs` (25 assertions, 7–10 are the new
> ones), plus HTTP probes for the webhook pipeline and the Grant button.

### 3.1 An order is created by a GET request

`GET /pricing/order` writes an order and sends an email every time it is
loaded. A refresh creates a second order. A crawler or a prefetch can create
orders. Replace it with:

- `GET /pricing/order` — a review page showing the quote and a **Pay** form.
- `POST /pricing/checkout` — CSRF-protected; validates plan, exam, band and
  referral code; creates the order/quote; creates the provider session;
  redirects to the hosted checkout.

The amount must never come from the browser. Resolve it server-side from
`priceFor()` and the validated quote.

### 3.2 Referral credit is consumed before payment

`consumeReferralCredit()` runs while the order is being created. If the
learner abandons checkout, the credit is gone. Move to a reservation:

- `referral_credit_reservations(credit_id, order_id, reserved_at, expires_at)`
  or a `reserved_order_id` column on `referral_credits`.
- Reserve when the quote is created; consume inside the paid transaction;
  release on cancel/expiry.
- The order stores the discount breakdown so the charged amount can be
  explained later.

### 3.3 `orders.external_id` is doing two jobs

It currently stores `ref:<CODE>` for referrals. `setOrderStatus(id, status,
externalId)` can overwrite it with a provider payment ID, which destroys the
referral attribution. Add separate columns:

- `referral_code`
- `provider`
- `provider_payment_id`
- `provider_session_id`
- `provider_event_id`

Backfill `referral_code` from `external_id` where it starts with `ref:`, then
stop writing referral codes into `external_id`.

### 3.4 Admin grant is not idempotent

`settleOrder()` returns early if the order is already paid, but the admin
route grants an entitlement unconditionally afterwards. A double-click or a
replayed POST creates a second entitlement.

Create one `fulfillOrder(orderId, event)` used by **both** the admin button
and the webhook. It must be transactional and idempotent:

```js
// src/pricing.js — shape, not final code
export function fulfillOrder(orderId, { provider = 'manual', paymentId = null, eventId = null } = {}) {
  return transaction(() => {
    const order = get('SELECT * FROM orders WHERE id = ?', orderId);
    if (!order) throw new Error('Unknown order');
    if (['refunded', 'disputed'].includes(order.status)) return order;

    if (order.status !== 'paid') {
      run(`UPDATE orders
              SET status = 'paid', paid_at = datetime('now'),
                  provider = ?, provider_payment_id = COALESCE(?, provider_payment_id),
                  provider_event_id = COALESCE(?, provider_event_id)
            WHERE id = ? AND status IN ('pending', 'failed')`,
        provider, paymentId, eventId, orderId);
    }

    // Grant once. An entitlement keyed by order_id is the idempotency key.
    if (!get('SELECT 1 FROM entitlements WHERE order_id = ?', orderId)) {
      grantEntitlement({
        userId: order.user_id,
        orderId: order.id,
        scope: order.plan === 'all' ? 'all' : 'exam',
        examId: order.plan === 'all' ? null : order.exam_id,
        source: provider,
        externalId: paymentId || `order:${order.id}`,
        days: order.plan === 'all' ? 365 : null,
      });
    }

    // Referral rewards exactly once, recorded by referral_settled_at.
    if (!order.referral_settled_at) {
      applyReferralRewards(order);
      run("UPDATE orders SET referral_settled_at = datetime('now') WHERE id = ?", orderId);
    }
    return get('SELECT * FROM orders WHERE id = ?', orderId);
  });
}
```

The SQLite transaction is `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`. Export a
small `transaction(fn)` helper from `src/db.js` so both paths use it.

### 3.5 Webhooks cannot pass the current request pipeline

`server.js` parses every POST before routing and enforces CSRF on all of them.
Stripe and Razorpay both require the **raw** request bytes for signature
verification, and a webhook has no CSRF token.

Add a raw-body reader to `src/util.js`:

```js
export function readRawBody(req, limitBytes = 1_000_000) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limitBytes) {
        reject(Object.assign(new Error('Request body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
```

Then, in `server.js`, before the normal body parse:

```js
const isWebhook = url.pathname === '/webhooks/stripe'
  || url.pathname === '/webhooks/razorpay';

let body = {};
let rawBody = null;
if (req.method === 'POST') {
  if (isWebhook) {
    rawBody = await readRawBody(req);
  } else {
    body = await parseBody(req);
    if (!verifyCsrf(req, body)) { /* existing 403 */ }
  }
}
await matched.handler(req, res, { params: matched.params, body, rawBody });
```

Keep the bypass limited to the exact webhook paths. Verify the provider
signature inside the handler; a webhook without a valid signature is a 400.

---

## 4. Schema changes

Run these as additive migrations in `src/db.js` (`addColumnIfMissing` already
exists), after a backup.

```sql
ALTER TABLE orders ADD COLUMN provider TEXT;
ALTER TABLE orders ADD COLUMN provider_payment_id TEXT;
ALTER TABLE orders ADD COLUMN provider_session_id TEXT;
ALTER TABLE orders ADD COLUMN provider_event_id TEXT;
ALTER TABLE orders ADD COLUMN referral_code TEXT;
ALTER TABLE orders ADD COLUMN discount_minor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN list_amount_minor INTEGER;
ALTER TABLE orders ADD COLUMN tax_minor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN fee_minor INTEGER NOT NULL DEFAULT 0;
ALTER TABLE orders ADD COLUMN quote_expires_at TEXT;
ALTER TABLE orders ADD COLUMN fulfilled_at TEXT;
ALTER TABLE orders ADD COLUMN referral_settled_at TEXT;
ALTER TABLE orders ADD COLUMN refunded_at TEXT;

UPDATE orders
   SET referral_code = substr(external_id, 5)
 WHERE external_id LIKE 'ref:%' AND referral_code IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_provider_payment
  ON orders(provider, provider_payment_id)
  WHERE provider_payment_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS payment_events (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  provider      TEXT NOT NULL,
  event_id      TEXT NOT NULL,
  type          TEXT,
  received_at   TEXT NOT NULL DEFAULT (datetime('now')),
  processed_at  TEXT,
  payload_hash  TEXT,
  UNIQUE(provider, event_id)
);
```

If you introduce a separate `price_quotes` table, the order should reference
it and checkout must read the frozen quote, never recompute a moving Band C
price. For the first fixed-price launch, the fields above are enough; for
Band C's engagement/urgency discount, a quote is mandatory.

---

## 5. Provider module and checkout

Keep providers behind one interface so the order/entitlement code does not
know which one is live.

```
src/payments/
  config.js      reads env, reports whether payments are enabled
  index.js       createCheckout(order), verifyWebhook(rawBody, headers)
  stripe.js
  razorpay.js
  paddle.js      (if a merchant of record is chosen)
```

### Environment

```ini
LMS_PAYMENTS_PROVIDER=stripe            # stripe | razorpay | paddle | disabled
LMS_PUBLIC_URL=https://lms.example.com
LMS_STRIPE_SECRET_KEY=sk_test_...
LMS_STRIPE_WEBHOOK_SECRET=whsec_...
LMS_RAZORPAY_KEY_ID=rzp_test_...
LMS_RAZORPAY_KEY_SECRET=...
LMS_RAZORPAY_WEBHOOK_SECRET=...
```

Startup should print `Payments: disabled` when no provider is configured, and
the pricing page should keep the manual-order notice in that state. Do not
show a **Pay** button that cannot work.

### Stripe Checkout (test mode first)

- Server creates a Checkout Session with `mode: 'payment'`.
- `line_items[0].price_data.currency` and `unit_amount` come from the frozen
  quote, not from the request.
- Put `order_id` in `metadata` and `client_reference_id`.
- `success_url` goes to `/pricing/orders?paid=1`; `cancel_url` to
  `/pricing?cancelled=1`.
- Use `customer_email` from the signed-in user.
- Redirect the browser to `session.url`.
- Do not mark the order paid on the success redirect. The redirect is only a
  UI hint; the webhook is the source of truth.

### Razorpay (India)

- Create an Order server-side with `amount` in paise, `currency: 'INR'`,
  `receipt: 'order_<id>'`, and `notes.order_id`.
- Either open Razorpay Checkout with `key_id` and the created order, or use a
  Razorpay Payment Link and redirect. A Payment Link is simpler for a
  server-rendered app and still supports webhooks.
- Verify the payment signature (`razorpay_order_id|razorpay_payment_id` with
  the key secret) **and** verify the webhook signature. Do not rely on the
  browser callback alone.
- Handle `payment.captured`, `payment.failed`, `order.paid` and refund events.

### Success and failure pages

- `/pricing/orders?paid=1` shows "Payment received — unlocking" while the
  webhook catches up, then the entitlement.
- If the webhook has not arrived after a short poll, say "Payment is
  confirming" rather than granting access from the query string.
- A failed payment keeps the order `failed` and offers a retry link.
- A cancelled order is `cancelled`; the referral reservation is released.

---

## 6. Webhook handling

### Stripe

- Read `stripe-signature`.
- Compute the expected signature over the **raw bytes** with
  `STRIPE_WEBHOOK_SECRET`; reject on mismatch with 400.
- Handle:
  - `checkout.session.completed` — if `payment_status === 'paid'`, call
    `fulfillOrder(order_id, { provider: 'stripe', paymentId: session.payment_intent, eventId: event.id })`.
  - `checkout.session.expired` — mark the order `expired`, release the credit.
  - `charge.refunded` — mark `refunded_at`, apply the refund policy.
  - `charge.dispute.created` — flag `disputed`, revoke access pending evidence.
- Store the event id in `payment_events` before processing; a duplicate returns
  200 without doing anything.
- Return 2xx after the order is durably updated; return 500 on a transient
  database error so Stripe retries.

### Razorpay

- Verify `X-Razorpay-Signature` = HMAC SHA256 of the raw body with the webhook
  secret.
- Handle `payment.captured` / `order.paid` (call `fulfillOrder`),
  `payment.failed`, `refund.processed`, and disputes if available.
- Use the Razorpay order id / payment id as the idempotency key.

### General rules

- One event may arrive twice, out of order, or after a refund.
- Never grant from the browser redirect.
- Never trust an amount or user id from the webhook alone: look up the order,
  compare amount/currency, and reject a mismatch.
- Log every event id and outcome. Alert on signature failures and on paid
  events that do not match an order.

---

## 7. Refunds, tax and accounting

- **Refund policy:** Sprint unused → full refund; used mock or issued
  certificate → no automatic refund. All-Access follows the same usage test;
  write the exact rule into the terms and the pricing FAQ.
- **Refund flow:** admin requests a refund through the provider, the provider
  webhook confirms it, then the order becomes `refunded` and the entitlement
  is revoked if the policy says so. Do not mark it refunded on the API call
  alone.
- **Tax:** decide inclusive pricing. If direct, use Stripe Tax or Razorpay's
  GST tooling; if merchant of record, they remit and you record the net
  payout. Keep tax and fee separate from gross for reporting.
- **Invoices:** provider receipt for consumers; a proper tax invoice for
  business buyers and the self-hosted licence.
- **Reconciliation:** daily pull of provider balance transactions matched to
  `provider_payment_id`; alert on paid orders with no payout line and payouts
  with no order.

---

## 8. Test checklist before live keys

- [ ] Test card succeeds → order becomes paid **once**.
- [ ] Entitlement is granted **once**; refresh does not grant again.
- [ ] Duplicate webhook → 200, no second entitlement.
- [ ] Out-of-order webhook → no downgrade or duplicate.
- [ ] Declined card → order failed, no entitlement, credit released.
- [ ] 3-D Secure challenge → success and failure paths.
- [ ] Abandoned checkout → order expired, no charge, credit released.
- [ ] Refund → order refunded, entitlement revoked per policy.
- [ ] Chargeback → order disputed, access revoked.
- [ ] Amount/currency mismatch → rejected and logged.
- [ ] Bad signature → 400, no state change.
- [ ] Manual admin grant still works and is idempotent.
- [ ] Receipt email arrives once, with the correct amount and invoice link.
- [ ] `/pricing` shows the manual notice when payments are disabled.
- [ ] `node tools/smoke.mjs` still passes.

---

## 9. Launch sequence

1. **Week 0 — paperwork.** Entity, tax ID, bank, terms/privacy/refund pages,
   support email, accounting decision. Start provider KYC now; it is the
   critical path.
2. **Week 1 — order core.** Fix GET order creation, referral reservation,
   `external_id` split, transactional `fulfillOrder`, schema migration.
   Add tests for duplicate grant and abandoned checkout.
3. **Week 2 — one provider in test mode.** Checkout, webhook, receipt,
   refund. Run the checklist above.
4. **Week 3 — live, one plan, one band.** Low volume. Watch webhook failures,
   entitlement grants, refunds and support.
5. **Later — second provider and Band C.** Add Razorpay or Stripe only when
   the first path is stable. Add local rails when the region produces sales.

Do not enable a second currency until the first one reconciles.

---

# Part 2 — The partner route

## 10. Who actually pays for an exam booking

The certification vendors generally do **not** run public affiliate
programmes for exam registrations. The money, where it exists, sits with the
organisations that take the registration or voucher payment:

| Route | What it can pay | Reality |
|---|---|---|
| Vendor direct (Microsoft, AWS, Cisco, CompTIA) | Usually nothing | The link is a convenience, not an affiliate link |
| Authorised voucher resellers | A commission or a resale margin | The realistic route; requires authorisation and terms |
| Testing centres | A per-registration commission | Varies by centre and country |
| Training providers / learning partners | A course affiliate commission | Larger per sale, but it is someone else's course |
| Unauthorised voucher marketplaces | Often below face value | Avoid: expiry, refund, fraud and vendor-terms risk |

**"Authorised" means authorised by the certification vendor or its testing
partner to sell that vendor's vouchers.** It does not automatically mean the
reseller pays affiliates. You need both: authorisation to sell, and a
written affiliate/reseller agreement with you.

## 11. How to apply

### Build a partner pack first

- Legal entity name, country, website, support email.
- What CertForge is: original study material, vendor-blueprint coverage, no
  dumps, free tier, paid verdict.
- Audience: exam pages, monthly visitors, geography, traffic sources. Be
  honest when the numbers are small; a new site with 20 booking clicks is not
  a proven funnel.
- Content samples: one lesson, one question with per-option reasoning, one
  mock verdict. This is the evidence that the site is not a dump.
- Compliance: disclosure policy, `rel="sponsored"`, no trademark bidding, no
  "official" claims, privacy/cookie approach.
- Commercial ask: which exams, which geographies, what tracking (subid or
  server-to-server postback), and what reporting you will receive.

### Shortlist and verify

1. Start with the voucher resellers and testing centres listed by the exam
   vendor or its testing partner. Check the vendor's official partner
   directory where one exists.
2. Ask for the reseller authorisation letter or partner ID.
3. Check the checkout: currency, taxes, voucher expiry, refund policy,
   delivery method, support contact and invoice entity.
4. Reject anyone selling far below face value, selling "exam dumps", or
   unable to state expiry/refund terms in writing.
5. Apply to **two or three**, not twenty. A rejected application teaches you
   what the partner pack is missing.

### Questions to ask before signing

- What is the commission, and is it a percentage or a fixed amount?
- Does it apply to exam registrations, vouchers, or both?
- What is the cookie/attribution window? Last click or first click?
- Can we pass a `subid`/click id and receive a server-to-server postback?
- What reporting is available, and how often?
- When are commissions approved and paid? Net 30/60? Minimum payout?
- How are refunds, cancellations and chargebacks clawed back?
- Are there geo restrictions, brand-bidding rules or price-display rules?
- Can we show the partner's price/discount, or only link to it?
- Who is the merchant of record for the voucher, and who handles support?
- What tax documents are required?

Get the answers in the contract or terms, not only in an email.

### Disclosure and trademarks

- A commission is a material connection. Put a clear sentence next to the
  link, not only in the footer.
- Use `rel="sponsored noopener"` on affiliate links.
- Do not call yourself "official", imply vendor endorsement, or use a vendor
  logo without permission.
- Do not bid on vendor trademarks in paid search.
- If you use affiliate cookies, update the privacy/cookie policy and obtain
  consent where required.

## 12. Integrating the route in this repository

The plumbing is already here:

| Piece | Where |
|---|---|
| Per-exam links | `exam_links` (`book_url`, `voucher_url`, `affiliate_url`, `network`, `affiliate_id`) |
| Seeder | `tools/seed-exam-links.mjs` |
| Input file | `seed/raw/EXAM_AFFILIATES.json` |
| Redirect | `src/routes/links.js` → `/go/:examId`, `/go/:examId/voucher` |
| Click record | `exam_link_clicks` |
| Disclosure | `src/booking.js` (`DISCLOSURE`, `DIRECT_DISCLOSURE`) |
| Admin visibility | `/admin` shows “Affiliate links set” |

### Step 1 — put the approved link in the seeder input

Create `seed/raw/EXAM_AFFILIATES.json` (there is an example file beside it):

```json
{
  "SC-300": {
    "affiliate_url": "https://partner.example.com/exam/SC-300?aff=certforge",
    "network": "partner-name",
    "affiliate_id": "certforge",
    "note": "Commission and terms confirmed on 2026-..-.."
  }
}
```

Then run:

```bash
node tools/seed-exam-links.mjs --report
node tools/seed-exam-links.mjs
```

The seeder does not overwrite an existing affiliate setting, so re-running it
is safe. It only fills the rows you name.

### Step 2 — make the disclosure match each link

`bookingLinks()` currently returns one `hasAffiliate` flag based on
`affiliate_url`. The voucher button uses `voucher_url`, which may be a
different partner (or a direct vendor page). If only the voucher is
affiliate, the page would show the no-commission sentence on an affiliate
link. If only the booking is affiliate, the voucher link would inherit a
commission sentence that is not true.

Add separate fields, for example:

```sql
ALTER TABLE exam_links ADD COLUMN voucher_affiliate_url TEXT;
ALTER TABLE exam_links ADD COLUMN voucher_network TEXT;
ALTER TABLE exam_links ADD COLUMN voucher_affiliate_id TEXT;
```

Then label each link:

- **Book with …** — commission disclosure only if `affiliate_url` exists.
- **Buy a voucher** — commission disclosure only if
  `voucher_affiliate_url` exists.
- A single combined sentence is acceptable only if every link it covers is
  affiliate; otherwise label the specific link as **Partner link**.

Do not use one blanket "we may earn" sentence for a page that mixes direct
and affiliate links.

### Step 3 — add attribution

A redirect that records a click but has no click id cannot tell you which
click converted. Change `recordExamLinkClick()` to return the inserted id:

```js
const info = run('INSERT INTO exam_link_clicks ...', ...);
return Number(info.lastInsertRowid);
```

Append that id to the affiliate URL as the network's subid parameter, after
checking the network's parameter name:

```js
const url = new URL(affiliateUrl);
url.searchParams.set('subid', String(clickId)); // or sub_id / aff_sub
```

Add a `partner_conversions` table:

```sql
CREATE TABLE IF NOT EXISTS partner_conversions (
  id                 INTEGER PRIMARY KEY AUTOINCREMENT,
  network            TEXT NOT NULL,
  conversion_id      TEXT NOT NULL,
  click_id           INTEGER REFERENCES exam_link_clicks(id) ON DELETE SET NULL,
  exam_id            TEXT,
  order_value_minor  INTEGER,
  commission_minor   INTEGER,
  currency           TEXT,
  status             TEXT NOT NULL DEFAULT 'pending',
  occurred_at        TEXT,
  paid_at            TEXT,
  raw                TEXT,
  UNIQUE(network, conversion_id)
);
```

### Step 4 — receive the conversion

Preferred: a server-to-server postback from the partner. Protect it with a
shared secret or HMAC, accept only the fields you need, and never trust an
amount without checking it against the partner report.

```
POST /partners/:network/postback
  subid, conversion_id, exam_id, order_value, commission, currency, status
```

If the partner only provides a CSV/report, import it on a schedule and key
each row by `conversion_id`; do not hand-enter revenue.

### Step 5 — report the truth

Add an admin view or query for:

- clicks by exam/kind/network;
- conversions, approved/pending/reversed;
- earnings per click (EPC) and conversion rate;
- commission earned vs paid;
- refunds/clawbacks.

Without a conversion feed, you only have click counts. Do not call that
revenue.

### Step 6 — test with one exam

Set one exam, click through `/go/<examId>`, confirm:

- the `via=affiliate` click row exists;
- the redirect carries the subid;
- the disclosure says commission;
- a test postback maps to the click;
- an unapproved/reversed conversion does not count as paid.

Then expand to the rest of the exams only after the partner confirms the
tracking works.

## 13. Partner economics and sequence

A commission on a $165 exam at 8% is about $13. At 1,000 booking clicks a
month and a 2% conversion rate, that is roughly $260/month. It is a real line,
but it is smaller and less predictable than the paid verdict. Do not shape the
product around it.

Sequence:

1. Apply to one voucher reseller or testing centre with a clear exam list.
2. Wire one exam, one subid, one postback/CSV.
3. Run for 60 days; measure clicks, conversions, approval rate, EPC and
   reversals.
4. Expand only if EPC is positive after refunds and the partner pays on time.
5. Keep the official vendor link as the fallback for every exam without a
   partner.

## 14. What to do next

**Payments:** decide the entity country and the first provider. If the entity
is in India, Razorpay for INR is the shortest path; if not, a merchant of
record is usually faster than creating a company just to accept cards. Once
that is chosen, the engineering work is:

1. Fix the order lifecycle and idempotent fulfillment (section 3).
2. Add schema and provider module (sections 4–5).
3. Add the webhook path and tests (section 6).
4. Add terms/privacy/refund pages and checkout links.
5. Run test mode, then live with one plan and one band.

**Partner route:** prepare the partner pack, verify authorisation, apply to
two or three resellers, then add one exam to `EXAM_AFFILIATES.json` and test
the click id end to end. Do not add a commission sentence until a tracked
link exists.
