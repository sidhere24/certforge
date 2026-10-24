# CertForge — marketing strategy & landing/sign-up copy plan, 24 October 2026

Research basis: live product walk, competitor/voucher-reseller landscape (Pearson VUE Voucher Store,
CompTIA partner/academy pricing, PeopleCert & LPI partner programs, EC-Council Partner eStore +
affiliate), and the psychology constants already in `RESEARCH_UI_UX_PSYCHOLOGY.md`.

The current landing is already close: it argues free → exam-soon → interview → referral → booking →
price, in that order, and every promise card lands on the section that answers it. This document does
not propose a rewrite. It proposes **four funnel repairs and a copy upgrade layer** that make the same
argument convert.

---

## 1. The one-line positioning (make it explicit, not implied)

> **Learn free for life. Pay once to know you'll pass. Book your exam cheaper — through us.**

The top of the landing should say this in nine words. Today the hero says "Free to learn, for life.
Walk in knowing." — beautiful for learners, silent for the two revenue lines (verdict + booking).
Do not replace the emotional line; **subtitle** it with the positioning line.

- Eyebrow: `Certification prep · free for life`
- H1 (unchanged): `Free to learn, for life. Walk in knowing.`
- New sub-line under the CTAs: `Every lesson free forever. Pay once for the verdict. Book the exam through us and keep the difference.` — set with the *current* honesty constraints (no discount promised until a partner rate exists → then "keep the difference" becomes literal).

---

## 2. The four funnel repairs (marketing value > feature value)

### Repair A — Guest gets value before the gate (highest ROI change in the product)

The hero CTA "Take a free timed mock" currently dead-ends in a login wall for the exact persona it
promises to help. Marketing fix, in product terms:

- **New primary CTA for guests: "Find out where you stand" → a 5-question, 3-minute guest diagnostic**
  (one domain of the exam the visitor picked or searched). The verdict panel shows the score against the
  vendor's pass mark and a single email capture: "Create a free account to keep this verdict, run the
  full mock free, and get your per-domain gaps." This is the classic show-value-then-ask pattern and it
  sits perfectly on the existing `/readiness` contract. Implementation: guest session + 10-line
  `readiness.js` path; email walls only the *saved* verdict.
- While it's built, the hero mock CTA (for guests) becomes the diagnostic; for signed-in learners it
  stays a timed mock. `/mock/:code` for guests should at least change the login page dialect:
  "It's free — create an account and your mock is ready." (The current "Welcome back, pick up where you
  stopped" reads to the same visitor like they have an account they don't own.)

### Repair B — The first 10 minutes must produce one competence story

The wizard claims "based on your diagnostic" while grading a random different set (P0, see AUDIT panel).
Marketing consequence: a cold visitor's first data point about themselves is wrong, and the "plan"
feels arbitrary. After the fix, the plan page should *name the moment*:

- "You answered 6 of 10 cold. Here is exactly what that means for your date: you're 4 domains from
  passing-shaped." (honest, specific, and their own).
- One explicit "why this plan" line below the step-4 preview, using the real stored diagnostic.
- Add the missing *I-haven't-booked-yet* option ("I don't have a date — plan for 90 days") — currently
  the date field is `required` and honest learners with no booking simply cannot proceed.

### Repair C — Make "Book the exam from us" a real promise, gently

Research verdict: the voucher-reseller path is the legitimate way to deliver the user's dream line
("book the exam from us and get a discount on the official exam"):

- **Phase-now (truth-preserving):** landing booking band copy already says no partner rate is live —
  keep it. Add one honesty-forward line that turns the waiting into anticipation without a fake claim:
  "We are negotiating voucher rates. Join the notify list and be first in line when the price drops."
- **Phase-1 (the real thing):** CompTIA vouchers via a partner/CAPP rate are the highest-volume,
  cheapest-entry partnership (individual SY0-701 sells at ~$395 vs $439 list through existing resellers;
  Pearson VUE's Voucher Store handles fulfillment; minimums are low, no per-unit margin requirement).
  PeopleCert (ITIL/PRINCE2) and LPI follow the identical pattern. EC-Council additionally runs a true
  affiliate program — apply the day the affiliate page is live.
- **The micro-mechanic:** voucher codes purchased in bulk → stored in a `voucher_codes` table → the
  booking desk vendor row gains "Discounted voucher — $X" next to the provider fee; the existing
  disclosure machinery switches automatically because it already keys on `exam_links.affiliate_url`.
  The build cost is one admin bulk-importer (already an open P2) + one payout-reconciliation view —
  not a payment integration.
- **The claim ladder for all copy** (already 90 % true in `pricing.js`): never advertise a specific
  exam discount until the voucher row exists for that *specific exam code*; the desk's honesty band
  ("provider's price is the price today") is a trust asset — it converts skeptics the day a real
  discount appears.

### Repair D — Referral: fix the lie, then amplify the truth

The share text promises "+ an extra mock" that cannot be redeemed (dead code, `pricing.js:366-370`).
Marketing consequence: your most motivated advocates (people with a code) hit a false promise on their
own certificate share page. Two moves:

- **Make the extra mock real** (Phase 1): the friend gets one *extra* free mock on signup-with-code,
  granted at capture time (no order needed) — mechanically: a `mock_credits` row the draw actually
  checks. This also fixes the credit-burn race.
- **Then amplify:** the referral band gets one number line added when ≥1 real redemption exists:
  "Already 214 verdicts passed with a friend's code." (Daily-computed, honest, specific.) Social proof
  objects — one sentence from one real learner — beat stat strips; put a single quote with first name +
  exam code + verdict line ("Moved from 52 % to pass-shaped in 11 days") under the proof strip once
  content quality allows it (no invented quotes; the DB will supply real ones via the post-mock
  feedback box + explicit consent checkbox).

---

## 3. Copy deck — the landing upgrades, section by section

**Hero**
- Add the positioning sub-line (below).
- Search placeholder stays; add one line under it: "31 666 questions · 137 exam tracks · scoring against
  the vendor's own pass mark" — keep numbers server-computed like today.
- CTA pair for guests: **"Find where you stand" (primary, → guest diagnostic)** + "Start free — no
  card" (ghost, → register). Signed-in: unchanged mock/play CTA pair.
- Sticky "Start free" bar after the hero stays the recommended-but-unshipped P1 from yesterday's audit;
  ship it with the guest diagnostic (test one change per week).

**Promise cards (unchanged labels, sharpened sub-copy)**
- Free for life → "No trial clock. No locked lesson. No card."
- Exam soon → "Know before you book the fee."
- Interview next → "The answer underneath the answer."
- Book & verify → "Fees, formats, vouchers — the facts."

**Proof strip** — add the missing *human* proof line below the numbers:
`Every question traces to the vendor's own published blueprint. If we can't cite it, we don't print it.`
(one sentence = differentiation from question-dump sites; and it is already your actual editorial rule,
per docs/EXAM_CONTRACTS.md).

**Free band (#free)** — keep as-is; it is the strongest section. Only add one line at the bottom:
`Why free? The lessons are the opinion. The verdict is the product.` (convert readers who think
"free" = "ad-supported junk").

**Exam-soon band (#exam-soon)** — keep. Upgrade the CTA copy: primary becomes
`See what a verdict looks like` → for guests, the guest diagnostic; the ghost stays "Take the free
readiness check".

**Interview band (#interview)** — keep. Add the honest bullet it already deserves:
"Interview panels read debajo the certification line: 'walk me through your worst outage'. Our lesson
panels are built from that question." (it's already the product's literal behavior).

**Referral band (#refer)** — now public (repair D) with fixed mechanics; keep numbers as-is
(20 %/15 %, Sprint at 10, year at 25). Add: "Both sides win or we don't run it."

**Booking band (#book)** — position the partner waitlist + the notify list (repair C), and keep the
existing truth column visible. Once CompTIA vouchers are live, this band leads with the actual numbers
("SY0-701 fee: $439 list · $395 through us").

**FAQ (#faq)** — add two entries: "How can it be free?" (one paragraph: the verdict is the product,
lessons are the proof) and "What's a readiness verdict?" (the pass-mark comparison, in plain words).
Both feed FAQPage JSON-LD in the same edit.

**Final CTA** — for guests: primary "Find where you stand — 3 minutes" (guest diagnostic), ghost
"Start free — no card". Price anchors already present; keep $29/$79 line unchanged.

**Sign-up page (right panel)** — tighten to three beats:
1. `Free for life — the whole library. No trial clock.`
2. `One timed mock per exam free — the full 40 minutes against the vendor's pass mark.`
3. `Bring a friend's code? Your first Sprint Pack is 20 % off.` (render conditionally when `lms_ref`
   cookie exists — the data is already in `routes/auth.js:41-44, 75-78`.)
Plus the live library-count sentence (already implemented; keep).

---

## 4. Psychology mapping (why the repairs convert)

| Principle | Where it lands |
| --- | --- |
| Commitment & consistency | Guest diagnostic → "create an account to keep this verdict" (they invested 3 minutes; the account is the completion of a childhood promise, not a gate). |
| Loss aversion | Verdict panel shows **specific losses**: "Domains 3.1 and 4.2 are below the pass mark" — a number to fix, not a vibe. |
| Zeigarnik (open loops) | Plan page states the open loop: "4 domains from passing-shaped by Jan 20." Positive-framed, their own data. |
| Contrast/anchoring | Exam fee ($165+ list, real at Pearson) sits next to Sprint Pack $29 "the verdict costs less than one question paper round". Anchored next to the provider price, never to $0. |
| Social proof (honest) | One real learner sentence once DB supplies it; zero invented testimonials — your brand's honesty is the moat. |
| Reciprocity | The free-for-life band states the uncommon favor plainly. The referral loop *pays forward* to friends, not to the referrer only — matches the actual mechanics (friend gets 20 % first). |
| Simplicity/choice effect | Guest CTA count = 1 primary + 1 ghost (hero); the current 14 CTAs on landing are already architected per band, not per temptation. Keep one primary action per band. |

---

## 5. Measurement (instrument before you amplify)

Add to the weekly digest query set (does not exist yet):
1. Guest → diagnostic-start rate (landing views / guest diagnostic starts).
2. Guest → account conversion after a shown verdict (the funnel that Repair A fixes).
3. Diagnostic-corrected score → wizard completion rate (today P0 measurement is impossible; after the fix, watch it).
4. Mock start → mock completion rate by device type (Repair B protects this number).
5. Referral share-link opens → sandbox registrations attributable to codes (`lms_ref` capture is already wired).
6. Band C urgency orders per week (88-day countdown quotes in the sandbox were correct).

---

## 6. Sequencing with the engineering plan

Every repair in this doc maps to a phase in `AUDIT_2026-10-24-PLAN.md`:

- Repairs A+B → Phase 0/1 (guest diagnostic, wizard fix, mock persistence).
- Repair C → Phase 2/3 (notify list now; voucher importer + desk rows when a partner says yes —
  outreach email template attached there).
- Repair D → Phase 1 (make the extra mock real) then Phase 2 (public referral explainer + proof line).
- Copy layer → ship with each phase's code, one message per page, no big-bang relaunch.
