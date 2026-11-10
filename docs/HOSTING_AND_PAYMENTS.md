# Hosting on Oracle, and the region-wise payment plan

> **Pricing as of 2026-11-10 (supersedes the numbers below):** Sprint Pack
> **$9.14** international / **₹499** India / **₹399** lower-income (Bands B/C
> unchanged from below). All-Access **$60**/yr international / **₹3,000** India /
> **₹2,500** lower-income (Band C reduced). Self-hosted licence: per seat per
> year equal to the Sprint price — $9.14 / ₹499 / ₹399 — with volume discounts
> 1-10 seats at list, 11-25 at **10% off**, 26-50 at **15% off**, 51-200 at
> **20% off**, 200+ by quote. Student discount: verified EDU email — Band A
> draws 25-50% once per learner, Bands B/C flat 10%; applies to Sprint and
> All-Access. Band C's progress engine is untouched and floors at ₹50.
>
> The historical text below documents the original plan; where it says $29,
> $79, $2,400, read the paragraph above instead.

Two diagrams: one for **how the app is hosted** (this is built — the kit is in
`deploy/`), and one for **how payments will be added**, region by region (this is a
**plan**; no payment code exists yet).

The picture is now **three price bands, not two**. Band A and Band B are fixed. Band C
is for the countries *poorer than India*, and its price is **not fixed**: it is a ₹500
base minus a **₹90–150 discount** that is worked out per learner from two honest
signals — how far through the course they are, and how soon they sit the exam. That
engine is the section called *The Band C discount engine*, below.

---

## 1. Hosting — Oracle Cloud Always Free + Cloudflare Tunnel

Total running cost: **$0/month**, plus roughly $10/year for the domain name.

```
        LEARNER  (any browser, any country)
             │
             │  https://lms.yourdomain.com
             ▼
  ┌────────────────────────────────────────────────┐
  │  CLOUDFLARE   (free plan)                      │
  │   • DNS for yourdomain.com                     │
  │   • TLS ends here — learners always see HTTPS  │
  │   • routes the hostname into your tunnel       │
  └───────────────────┬────────────────────────────┘
                      │
                      │  this is not an open port.
                      │  The VM dialled OUT to Cloudflare
                      │  and keeps that connection open, so
                      │  nothing ever connects IN from outside.
                      ▼
  ┌────────────────────────────────────────────────┐
  │  ORACLE CLOUD — Always Free  ·  $0/month       │
  │  Ampere A1 (ARM): 4 OCPU · 24 GB RAM · 50 GB   │
  │  Ubuntu 24.04 LTS · NO inbound ports open      │
  │                                                │
  │  docker compose   (project "certforge")         │
  │                                                │
  │   ┌──────────────┐        ┌─────────────────┐  │
  │   │     lms      │        │   cloudflared   │  │
  │   │  Node 24     │◄───────┤  tunnel agent   │  │
  │   │  :3000       │lms:3000│  outbound only  │  │
  │   │  /healthz    │        │  no ports       │  │
  │   └──────┬───────┘        └─────────────────┘  │
  │          │                                     │
  │   ┌──────▼───────────┐    ┌──────────────────┐ │
  │   │ SQLite lms.db    │    │  ./backups       │ │
  │   │ (WAL) in volume  │    │  VACUUM INTO     │ │
  │   │ certforge_lms-   │    │  daily 03:15     │ │
  │   │ data → /app/data │    │  prune > 30 days │ │
  │   └──────────────────┘    └────────┬─────────┘ │
  └────────────────────────────────────│───────────┘
                                       │ rclone (optional)
                                       ▼
                          Cloudflare R2 / Backblaze B2
                          offsite backup — 10 GB free
```

### Why it is built this way

| Choice | What it buys |
|---|---|
| **Cloudflare Tunnel** instead of open ports | No inbound firewall rules, no static IP, no TLS certificate to renew, and the VM's real IP is never exposed. It also works behind CGNAT. |
| **Docker named volume** for `lms.db` | The database survives every restart, redeploy and image rebuild. |
| **Zero npm dependencies** | There is no `npm install` anywhere in the deploy. Builds take seconds. |
| **`restart: unless-stopped` + Docker `HEALTHCHECK`** | The app revives itself after a crash or a VM reboot. This replaces the Windows watchdog task. |
| **`VACUUM INTO` snapshot** | A consistent backup taken while the server is still running. No downtime, no blocked writers. |

### The four settings that must be right on the real host

```ini
LMS_SECRET=<openssl rand -base64 48>   # or every session dies on restart
LMS_PUBLIC_URL=https://lms.yourdomain.com
LMS_TRUST_PROXY=1                       # or all learners share one IP and get throttled together
CLOUDFLARE_TUNNEL_TOKEN=<from Cloudflare>
```

### The two traps that cost people an evening

1. **`lms:3000`, not `localhost:3000`.** In the Cloudflare public-hostname setting,
   the URL must be the Compose *service name*. `cloudflared` is its own container, so
   `localhost` inside it means itself. Getting this wrong gives a 502.
2. **Oracle's iptables blocks Docker forwarding by default.** The Ubuntu images ship
   with a `FORWARD` REJECT rule, so containers silently lose outbound networking and
   the tunnel shows "No connections". The fix is three commands, in `deploy/DEPLOY.md` Step 2.

### Day-to-day

```bash
docker compose ps                 # both containers up?
docker compose logs -f lms        # app logs
git pull && docker compose up -d --build   # update
```

If you would rather skip Docker entirely, `deploy/DEPLOY.md` Appendix A does the same
job with **systemd** (`Restart=always` is the watchdog). Appendix B covers **Caddy**
if you ever want a real public IP with automatic HTTPS.

---

## 2. Payments — region-wise (PLAN, not built)

The business model is already decided elsewhere in the project:

- **Preparation is free.** Anyone can study.
- **No ad slots.** The CEO audit recommended deleting the ad-slot line, and it
  is deleted: at this traffic an ad slot earns pennies, and it costs the one
  thing the product owns - the trust of a learner who is trying to pass a
  $165 exam. The free pages are the shop window; they are not inventory.
- **Paid:** the VERDICT - a timed mock in the shape of the real exam, scored
  against the vendor's own pass mark, with every domain broken down, and a
  readiness certificate. The earlier plan here was "3-5 near-exam-style
  practice quizzes", and the audit is right that that is worth close to
  nothing: a buyer who already has 18,000 free questions with per-option
  explanations will not pay $29 for five more quizzes.
- **Three price bands**, so the price is affordable where the learner lives:

  | Band | Who pays it | Price |
  |---|---|---|
  | **A** | high-income and upper-middle-income countries | **$9** |
  | **B** | India, and the lower-middle-income countries | **₹500** (≈ the same money) |
  | **C** | the countries poorer than India — the low-income countries | **₹500 − ₹90–150 = ₹350–410** |

  Band B is the one that matters for reach. ₹500 is deliberately *not* a converted
  $9 — a converted price would put the exam out of reach for the learners who need
  it most, and they would simply not buy. Band C goes further still, for the learners
  for whom even ₹500 is a month's data budget.

Band C is the only band whose price moves. The rest of this note is about how it moves,
and about the rules that keep it honest rather than manipulative.

The design goal is that the learner never has to understand any of this. They click
"Unlock practice quizzes", pick their country, and pay with whatever is normal where
they live.

```
   BAND A  ·  $9            BAND B  ·  ₹500            BAND C  ·  ₹350–410
   high-income +            India, and the             poorer than India
   upper-middle-income      lower-middle-income        (the low-income
   countries                countries                  countries)
        │                        │                          ▲
        │                        │                          │
        │                        │              ┌───────────┴────────────┐
        │                        │              │  BAND C DISCOUNT       │
        │                        │              │  ₹500 − ₹90 … ₹150     │
        │                        │              │                        │
        │                        │              │  country support  ₹90  │
        │                        │              │  engagement     0–35   │
        │                        │              │  urgency        0–25   │
        │                        │              │  coupon         extra  │
        │                        │              └───────────┬────────────┘
        │                        │                          │
        └────────────┬───────────┴──────────────────────────┘
                     ▼
     ┌──────────────────────────────────────────────────┐
     │  ONE checkout page                               │
     │                                                  │
     │  The SERVER picks the band, in this order:       │
     │    card country  →  band  →  price  →  provider  │
     │  The IP is only a hint, and the browser never    │
     │  sends a price — if it did, it is ignored.       │
     │                                                  │
     │  The quoted price is then LOCKED for 30 min.     │
     └───────────┬──────────────────────────┬───────────┘
                 │ India                    │ everywhere else
                 ▼                          ▼
     ┌────────────────────────┐   ┌────────────────────────────┐
     │ RAZORPAY   (India)     │   │ STRIPE   (everywhere else) │
     │  UPI, cards,           │   │  cards, Apple Pay,         │
     │  netbanking, wallets   │   │  Google Pay, SEPA          │
     │  ₹500 — settles in ₹   │   │  charges that country's    │
     │  GST handled here      │   │  band price (A, B or C)    │
     └───────────┬────────────┘   └─────────────┬──────────────┘
                 │  signed webhook              │  signed webhook
                 └──────────────┬───────────────┘
                                ▼
     ┌──────────────────────────────────────────────────┐
     │  POST /webhooks/<provider>                       │
     │   1. verify the signature — reject if it fails    │
     │   2. ignore an event id already processed         │
     │   3. record the payment AND the discount breakdown │
     │   4. grant the entitlement                       │
     └───────────────────┬──────────────────────────────┘
                         ▼
     ┌──────────────────────────────────────────────────┐
     │  entitlements  (user, exam, expires_at)          │
     │      unlocks: 3–5 near-exam practice quizzes      │
     │      cheaper, never lesser — same in every band   │
     └──────────────────────────────────────────────────┘
```

### How the band is decided

| Signal | How it is used |
|---|---|
| **Card country (BIN)** | The authoritative signal. The country that issued the card decides the band, so a VPN alone does not change it. |
| **An explicit country picker** | Shown to the learner and pre-filled from a best guess. Their answer wins. |
| **IP address** | A hint for the pre-fill only. Never the deciding factor. |
| **Anything the browser sends as a price** | **Ignored, always.** The server sets the amount. |

Card country resolves the band — **A**, **B** or **C**. If it is **C**, the discount
engine described below runs and turns the ₹500 base into a quote for that learner. If
it is A or B, there is nothing to compute and the price is simply fixed.

| Band | Countries | Price | Provider | Methods they actually use |
|---|---|---|---|---|
| **A** | high-income + upper-middle-income | **$9** | **Stripe** | cards, Apple Pay, Google Pay, SEPA |
| **B — India** | India | **₹500** | **Razorpay** | UPI (dominant), cards, netbanking, wallets |
| **B — elsewhere** | lower-middle-income | **~₹500 in local money, set by hand** | **Stripe** (phase 1) | cards, Apple Pay, Google Pay |
| **C** | poorer than India — the low-income countries | **₹500 − ₹90–150 = ₹350–410**, re-quoted per learner | **Stripe** (phase 1) | cards, Apple Pay, Google Pay; local wallets in phase 2 |
| A country a provider cannot serve | — | — | — | a "contact us" fallback; never a fake checkout |

Three decisions worth spelling out:

- **₹500 is not a converted $9.** It is its own price. Converting would put the exam
  out of reach exactly where it is needed most.
- **Local prices are set by hand and reviewed, never auto-converted.** A currency
  moving 30% overnight must not silently change your price, and auto-conversion can
  drop a price below what the payment fees cost you.
- **Band C is the only band that moves, and only in one direction.** Its discount is
  computed for each learner (see *The Band C discount engine* below), but it can never
  make the price *higher* than
  the ₹500 base.

### The Band C discount engine — never a fixed number

Band C is for the countries poorer than India. The base price is ₹500; the learner pays
**₹350–410**, because a **₹90–150 discount** is worked out for them from two signals:
**engagement** (how far through the course they are) and **urgency** (how soon they sit
the exam or the interview). Samsung-coupon-style fixed amounts are not the point — the
number is meant to move.

#### The discount, line by line

| Part | Amount | What earns it |
|---|---|---|
| **Country support** | ₹90 | Living in a Band C country. Automatic — every qualifying learner gets it. |
| **Engagement** | ₹0–35 | Real progress, from data the app already stores. |
| **Urgency** | ₹0–25 | A close exam or interview date — but only once they have started. |
| **Subtotal** | **₹90–150** | This is the whole of the promised range. |
| Coupon | on top | A code: campaign, partner college, goodwill. Capped by the floor. |

Engagement reuses numbers the app already computes, so nothing new is instrumented:

| Signal (already in the database) | Discount |
|---|---|
| readiness ≥ 80% and best quiz ≥ 80% — the app's own auto-complete gate | ₹35 |
| readiness ≥ 50% | ₹25 |
| readiness ≥ 25% | ₹15 |
| started — at least one lesson or one quiz attempt | ₹8 |
| browsing only | ₹0 |

`readiness` is the figure already shown on Insights: 40% section coverage + 60%
best-quiz accuracy. The discount moves with the same number the learner is already
watching climb.

Urgency, from the exam or interview date they set. This is the date the onboarding
wizard already asks for and Settings already edits — `user_prefs.exam_date` — and
`daysRemaining` is already calculated from it for the dashboard. Urgency needs no new
field either:

| Days until their date | Discount |
|---|---|
| 7 or fewer | ₹25 |
| 8–30 | ₹18 |
| 31–90 | ₹10 |
| more than 90, or no date set | ₹0 |

Urgency only counts once engagement is at least "started". Somebody sitting the exam in
three days who has opened nothing is not a committed learner — they are a panic
purchase, and selling them a quiz they cannot use is not the business this is meant to
be.

#### What the learner actually sees

```
  AZ-900 exam practice

  ₹500   →   your price   ₹410

    − ₹90    supported country rate
    − ₹8     course progress  (you have started)
    − ₹0     exam date        (add yours → up to ₹25 more)
    − ₹0     coupon           (have a code?)
                                          held for 29:58
```

The breakdown is not decoration. It is what separates a discount from a trick: the
learner can see the base, every line, and the total, and can see how to lower it.

#### The five rules that keep it honest

Hard rules in code, not style preferences:

1. **A discount only ever lowers the price.** Engagement and urgency can never raise
   it. A learner who studies hard and then stops keeps the discount they earned.
2. **The reason is always shown.** No hidden personalisation, ever.
3. **The accepted price is locked.** The quote is snapshotted for 30 minutes, and
   checkout honours the snapshot. The *policy* is dynamic; the price you agree to is not.
4. **Never a fake countdown.** A timer may only show the real quote expiry, and when it
   runs out the price is simply re-quoted — it never jumps up to force a sale.
5. **A floor, set above the payment fees.** Live discount plus any coupon stops at the
   floor, so no code stack takes a sale below what the fee costs, and the price is never
   anchored at zero.

Rule 3 carries the most weight. Dynamic pricing is only tolerable while the number
stops moving the moment you decide to pay. A price that changes on every refresh reads
as a scam, and it will be called one.

#### Coupons, and what they are for

| Mechanism | What it gives the learner | What it is for |
|---|---|---|
| **Live on-site price** | transparency — they see exactly why their price is what it is | the everyday Band C price, and the study-more-pay-less loop |
| **Coupons** | something they *hold* — shareable, gifteable, personal | campaigns (Diwali, new year), partner colleges and NGOs, goodwill after a failed payment, routine support recovery |

Coupon rules: single use per learner per exam, a real expiry, a maximum-use count,
rate-limited guessing (the `rate_counters` table already exists), and they cannot push
the total discount past the floor.

The engagement loop is the point, and it is honest: *"your price is ₹410 — finish two
more sections and it drops to ₹400"* rewards commitment and moves the learner closer to
passing, which is the actual product. It would only be manipulative if studying less
made the price go *up* — rule 1 forbids that.

#### One honest caution

₹90–150 is a discount of 18–30%, not a giveaway. If Band C conversion turns out to be
close to zero, the lever to move is the **country-support figure** — the automatic ₹90 —
not the engagement and urgency amounts, which are the loyalty layer on top. Watch the
data before deciding, and change the country figure rather than inventing more codes.

### The objections, answered honestly

| Objection | The real answer |
|---|---|
| "Someone in London will use a VPN and pay the Band C price." | Card country governs, so a VPN alone does not change the band. Accept the small leakage — chasing every edge case costs more in friction than it recovers. |
| "Three prices feels unfair to the $9 buyer." | Pricing by purchasing power is normal and defensible. Do not apologise for it on the page. |
| "Why does my friend in the same country pay less than me?" | Because the price is not a secret: either they have studied further, or they set an exam date sooner. Every line of the discount is shown on their page and yours. It is a stated policy, not a hidden quote. |
| "Isn't changing the price a dark pattern?" | Only when it moves *against* the learner. Here it can only ever fall, the reason is printed line by line, and the quote freezes the moment they decide to pay. Studying more is the way to pay less — a reward, not a squeeze. |
| "Why not charge everyone $6?" | You would leave money on the table in markets that happily pay $9 — and that money is what funds the content. |
| "Why not charge Band B and C even less?" | ₹500 buys a real, exam-grade product. Pricing it near zero signals low value and funds nothing — and in Band C the floor has to clear the payment fee anyway. |
| "The poorest learners often cannot pay by card at all." | Correct, and it is the real blocker, not the price. That is what the phase-2 regional rails below are for: Paystack, Flutterwave, Xendit, Mercado Pago. A discount is useless if there is no rail to pay on. |

### What gets stored (sketch — no schema exists yet)

```
price_bands     country_code (ISO-2) · band ('A'|'B'|'C') · note
                — plain data, reviewed when the World Bank updates income groups.
                  Never hard-coded in the pricing logic.

discount_rules  id · kind ('country'|'engagement'|'urgency') · band ·
                threshold · value_minor · active
                — the tables in the engine section above, as rows, so a change
                  is a config edit and not a deploy.

coupons         code · kind ('amount'|'percent') · value · band_scope ·
                exam_scope · max_uses · uses · per_user_limit ·
                starts_at · expires_at · active · created_by

coupon_uses     coupon_id · user_id · payment_id · used_at

price_quotes    id · user_id · exam_id · band · base_minor · currency ·
                breakdown (JSON) · coupon_code · final_minor ·
                created_at · expires_at · consumed_at
                — the snapshot that makes "never fixed" safe. Checkout reads
                  this, never a live recomputation.

payments        id · user_id · exam_id · provider · provider_payment_id ·
                quote_id · amount_minor · discount_minor · currency ·
                country · price_band · status · created_at

entitlements    id · user_id · exam_id · kind ('exam_practice') ·
                source_payment_id · granted_at · expires_at
```

Three things this buys you:

- `amount_minor` is the amount in the smallest unit (paise, cents), recorded at the
  moment of purchase, so a later price change never rewrites history.
- `price_band`, `quote_id` and `discount_minor` sit beside it, so any sale can be
  explained months later — and you can see whether Band C actually converts, and
  whether the discount or the country did it.
- `price_quotes` is what the learner pays from. The live price is a *preview*; the
  quote is the *promise*, and it is the thing checkout honours.

The gate is a single question the quiz route asks: *does this user hold a live
entitlement for this exam?* If yes, the paid quiz sets appear. If no, the free ones do.

### The honest blockers — real, and worth knowing before you plan revenue

| Blocker | Why it matters |
|---|---|
| **Razorpay needs an Indian business entity, KYC and a bank account.** | It will not pay out to a personal account casually. This is the longest lead time in the whole plan — start it early. |
| **Stripe needs a business entity in a country Stripe supports.** | If you have no such entity, international collection needs a different provider or a merchant-of-record service. |
| **The price band is not the hard part — payment coverage is.** | Many Band B and Band C countries run on mobile money and local wallets, not international cards. A learner in Kenya or Nigeria may not be able to pay at all through a card-first provider, however cheap the price. This is the real constraint, and phase 2 below is aimed at it. |
| **India charges 18% GST on digital services.** | Razorpay's tooling helps, but you must be registered once turnover crosses the threshold. Price the ₹500 with tax in mind from day one. |
| **Some Band B and Band C countries also tax digital services.** | Kenya, Nigeria and others levy VAT on digital sales. Check before you switch a market on, not after. |
| **EU/UK sales attract VAT.** | Stripe Tax can calculate and collect it. Selling into the EU without handling it is not a grey area. |
| **One-time payments avoid RBI recurring-mandate rules.** | Good news: the model is a one-off purchase, so the strict e-mandate requirements for *subscriptions* do not apply. Moving to a subscription later brings them back. |
| **Ads must stay off paid screens.** | The promise is one non-invasive slot on free pages. Showing an ad to someone who just paid is the fastest way to lose them. |
| **At ₹350–410, the payment fee is a real share of the sale.** | A gateway with a flat minimum fee can eat a chunk of a small Band C sale. Check the current fee schedule before launch, keep the discount floor above the fee, and set the floor in money — not in percent. |
| **The Band C country list needs a keeper.** | The World Bank re-groups countries; a country that graduates out of low-income should not keep getting the poorest-country rate forever. Keep it as a data table with a review date, not a list buried in code. |

### Build order when you get to it

1. Decide the entity and start the **Razorpay KYC** — it is the critical path.
2. Add `payments` + `entitlements` tables, including `price_band`, and the gate in
   the quiz route. Get a plain paid unlock working with a fixed price first.
3. Add `price_bands` (the country list) and one checkout page: a country picker, a
   **server-side** band lookup, three prices.
4. Wire **one** provider first (Razorpay, for India) end to end, including the webhook
   and a replay-safe handler.
5. Add Stripe second, serving **all three** bands — the webhook handler is the same
   shape, so it is mostly configuration.
6. Only then build the **Band C discount engine**: `discount_rules`, the engagement
   lookup (reuse the readiness number the Insights page already computes) and the
   urgency lookup. Add `price_quotes` with the 30-minute lock in the same step — do
   **not** ship a moving price without a frozen quote.
7. Add `coupons` + `coupon_uses` after the engine, once there is a real reason for a
   code (a campaign, a partner, or a support case). Not before.
8. **Phase 2:** add a regional rail where card access blocks the sale — Paystack or
   Flutterwave (Africa), Xendit (South-East Asia), Mercado Pago (Latin America). Add
   one only when the volume in that region justifies the extra integration.
9. Add the ad slot on free pages last, and never on a paid quiz.

---

## Honest status

| Piece | State |
|---|---|
| Oracle + Cloudflare Tunnel hosting kit (`Dockerfile`, `docker-compose.yml`, `deploy/`, `.env.example`) | **Built and documented** |
| Backup, offsite sync, systemd and Caddy alternatives | **Built and documented** |
| The three-band price list and the Band C discount design | **Decided and written down** — this document |
| Payments, entitlements, checkout, quotes, coupons, ads | **Not built.** The diagrams above are a plan, and no payment code exists in the repository. |
| Whether the Band C discount actually converts | **Unknown and unknowable until it runs.** The numbers (₹90–150, the engagement and urgency tables) are a considered starting point, not a measurement. Expect to change the country-support figure after real data. |
