# CertForge LMS — product and growth plan 2026

**Status:** working plan, with the first implementation pass already in the repository.  
**Audience:** product, engineering, content and the commercial owner.  
**Related evidence:** `docs/AUDIT_2026-10-23.md` and `docs/audit-2026-10-23/`.

---

## 1. The position

CertForge is not another question dump. It is a **free study library attached to a paid readiness verdict**.

That sentence resolves the tension in the brief:

- **Learning is free for life.** Every lesson, every practice question with per-option reasoning, the Recall deck and the exam simulator stay open. No trial clock, no locked lesson, no card.
- **The verdict is the product.** A timed mock in the shape of the real exam, scored against the vendor’s own published pass mark, broken down by the vendor’s own domains, with a printable readiness certificate.
- **The exam booking is a service, not a markup.** The provider sets the fee. CertForge sends the learner to the provider with the facts in front of them and earns a partner rate only when a written partner rate exists.
- **Discounts are on CertForge’s own courses**, through the referral scheme, unless a provider-funded partner rate is live and labelled.

This is the only version of “free learning + exam discount” that survives contact with the vendors’ pricing pages and with a reader’s trust.

---

## 2. The six promises and where each one lives

| Promise | Landing section | Product surface | What “done” looks like | Primary metric |
| --- | --- | --- | --- | --- |
| **Learning free for life** | Hero, `#free`, pricing free column | Every lesson, every question, Recall, Exam Sim | A visitor can complete a lesson without a card or a trial banner | Landing → free account; first lesson in 24 h |
| **Preparing for an exam shortly? We have you covered** | `#exam-soon`, countdown on Today | Exam date, study plan, required minutes/day, weak-domain lessons | The learner can see the date, the gap and the next lesson in one screen | Plan created; mock started |
| **Take our tests and attend the exam with confidence** | `#exam-soon`, sample verdict | Practice draws, timed mocks, domain verdict, readiness certificate | The learner knows the pass mark, their gap, and the domain costing the most | Mock completion; practice sets/week |
| **Preparing for an interview? We have your back** | `#interview` | Interview panel in every lesson; scenario questions; follow-up answers | The learner can explain why the other three options are wrong | Interview panel opens; repeat practice |
| **Take our exam, revise weak portions, book the exam and get a discount** | `#book`, `#exam-soon` | Weak-domain list → lessons → next mock → booking desk; voucher route; partner rate when live | The learner fixes the named domain, re-tests, then books at the provider | Weak-domain lesson completion; booking-desk click; voucher/partner attach |
| **Share with friends and get a discount on our courses** | `#refer` | `/referral`, credit ledger, share link | A friend gets 20% off the first Sprint Pack (15% otherwise); the referrer earns credit | Invite rate; paid referral conversion |

### The honest boundary

The brief asks for “book the exam from us and get a discount on the official exam”. That is a **commercial partnership**, not a copy change. It can be true in one of three ways:

1. A provider or voucher reseller pays CertForge an affiliate commission, and the learner pays the provider’s price.
2. A partner funds a discount code or a negotiated rate.
3. CertForge funds a credit out of its own margin, with a cap and clear terms.

Until one of those exists in writing, the product must say: **the fee is the provider’s; no discount is promised on a fee we do not control; every partner rate is labelled next to the link.** The current booking desk and landing page do exactly that. The plan below is how to earn the right to say more.

---

## 3. What the customer actually buys

| Tier | Price today | What it is for | Why someone upgrades |
| --- | --- | --- | --- |
| **Free** | $0 | The whole study library, one timed mock per exam, practice, Recall, interview panels | They want to learn without risk |
| **Sprint Pack** | $29 / one exam | Unlimited timed mocks on one exam, full domain verdicts, printable certificate | The exam is soon and they need to know if they are ready |
| **All-Access** | $79 / year | Everything, every exam, new banks for a year | They are between exams, changing roles, or collecting certifications |
| **Self-hosted licence** | from $2,400 / year | A training provider, bootcamp or enterprise runs its own instance | They need their own brand, data and cohort reporting |

The free tier is not a funnel trick. It is the trust asset. The paid tier is **certainty before an expensive exam**, not access to knowledge.

### The guarantee

An unused Sprint Pack — no timed mock sat on that exam — is refunded the same day. This lowers the risk of the first paid step and is cheap to honour because an unused pack has delivered no paid value.

### What not to do

- Do not call the free tier a trial.
- Do not lock a lesson that the landing page says is free.
- Do not invent a pass rate, a testimonial, a user count or an official-exam discount.
- Do not put a countdown timer on a deadline the learner never agreed to.
- Do not sell “exam dumps”. The material is original and mapped to the vendor’s published blueprint.

---

## 4. Funnel and screen jobs

```
Landing
  ├─ exam search ──────────────► Catalog / course page
  ├─ Start free ───────────────► Register ─► Onboarding ─► Today
  └─ Free timed mock ──────────► Mock (guest path to account)

Today
  ├─ exam countdown / plan
  ├─ one Start now card
  ├─ readiness ring + weak domains
  ├─ daily habits + activity
  └─ recent results + verdicts

Study
  ├─ Library ─► Course ─► Lesson ─► Check yourself
  ├─ Practice ─► Review ─► weak-domain lesson
  ├─ Mock ─► Verdict ─► certificate
  └─ Recall ─► due cards

Exam soon
  ├─ weak domain ─► lesson ─► practice ─► re-test
  └─ booking desk ─► provider / voucher / partner rate

After the exam
  ├─ Refer a friend ─► credit
  ├─ All-Access ─► next exam
  └─ Feedback ─► content QA
```

### Screen jobs

| Screen | One job | Primary action | The mistake to avoid |
| --- | --- | --- | --- |
| Landing | Explain free-for-life and the verdict | Start free | Asking for a card before value |
| Register | Create a free account | Create account | A gate that feels like a paywall |
| Onboarding | Pick an exam, date and study rhythm | Build my plan | A long form with no skip |
| Today | Say what to do now | Start lesson / take mock | Repeating the same next lesson three times |
| Course | Show the path and the next step | Continue / enroll | Two identical CTAs in one viewport |
| Lesson | Teach and check | Mark complete / take check | Chrome taller than the content |
| Practice | Draw a set and explain every option | Submit answers | A reshuffle on reload |
| Mock | Rehearse the real shape | Submit / review | A score with no domain breakdown |
| Recall | Bring back weak terms | Grade the card | A global due count that is not actionable |
| Insights | Prove progress | Fix the weakest domain | A matrix that collapses to one column |
| Booking | Send the learner to the provider with facts | Official booking link | Pretending to control the exam fee |
| Pricing | Make the free tier obvious and the paid tier concrete | Start free / Get Sprint | A comparison table nobody can read on a phone |
| Referral | Give a code and show the ledger | Copy link | Terms that do not match the code |
| More | Hold the sitemap without hiding the core | Book / Insights / Refer | A junk drawer with no order |

---

## 5. The stack decision

### What exists

- Zero-dependency Node HTTP server, server-rendered HTML, SQLite, hand-written CSS and a small vanilla JS layer.
- A PWA manifest and a conservative service worker: versioned app-shell assets are cache-first; navigations are network-first; authenticated HTML is never cached; an offline page is served when the network is gone.
- Security headers, CSP, CSRF tokens, session cookies, rate limiting, password reset and a security log.
- No payment provider. Orders are recorded and granted by an administrator.
- No native iOS or Android app.

### Recommendation: keep the stack, add a shell, do not rewrite

The current architecture is a strength, not a legacy:

- **Server-rendered HTML is why the landing, course and booking pages score 100 on SEO and performance.** A client-side SPA would make the marketing pages slower and harder to index.
- **SQLite is enough** for the current content and learner volume. It is a single-writer database, so the migration trigger is write contention or a need for multiple app instances — not “we want to look modern”.
- **The UI is already responsive.** The audit found layout defects, not an architectural inability to be mobile-first. Those defects are fixed.
- **A PWA is the correct next distribution step.** It installs from the browser, works on iOS and Android, and costs a fraction of two native codebases. The manifest, icons and service worker are already in place.

### When to change

| Trigger | Change | Do not change |
| --- | --- | --- |
| More than one app server or sustained write contention | Move to Postgres; keep the query layer and HTML | Do not rewrite the views |
| Large video/audio libraries or learner uploads | Object storage + CDN; signed URLs | Do not put media in SQLite |
| Email, exports and webhooks take longer than a request | Background job queue | Do not block the request |
| Push notifications and offline downloads become retention drivers | Capacitor shell first; React Native only if the shell cannot meet the requirement | Do not build two native apps from scratch |
| Enterprise cohorts need SSO, seats and audit exports | Add organisation, membership and SSO tables; licence portal | Do not fork the learner app |

### PWA now, native later

**PWA (now):** installable, fast, one codebase, instant updates, works on both platforms. iOS supports home-screen web apps, but push and background sync are more limited than Android.

**Capacitor shell (next):** wrap the existing web app, add native push, biometric unlock, share sheet, offline downloads and store presence. The web app remains the source of truth. This is the cheapest path to the App Store and Play Store.

**React Native / Flutter (only if):** the product needs heavy offline video, background downloads, complex native navigation or a store-first growth strategy that the shell cannot satisfy. That is a later decision, not a 2026 prerequisite.

The product does **not** need a rewrite to be “best-in-class”. It needs a payment provider, a partner route for booking, a smaller mobile reading load, and a retention loop.

---

## 6. Booking and discount economics

### What the learner sees today

- The exam code, name, format, duration, fee, official booking route and voucher route where the vendor sells one.
- Their latest mock score next to the pass mark.
- A “Study free” link back to the course.
- A plain disclosure: no partner route is live; CertForge earns nothing on the booking; the provider’s price is the price.

### The partner ladder

| Stage | What is true | What the page may say | What it must not say |
| --- | --- | --- | --- |
| 0. No agreement | Official links only | “Official booking links. No partner rate is live today.” | “Get a discount on the official exam” |
| 1. Affiliate link | A commission is paid, price unchanged | “Partner link. We may earn a commission; you pay the provider’s price.” | “Cheaper exam” |
| 2. Partner-funded code | The partner funds a discount | “Partner rate: X% off, terms and expiry as shown.” | A rate the partner has not approved |
| 3. CertForge-funded credit | CertForge absorbs the discount | “CertForge credit of $X on this booking, capped and disclosed.” | An uncapped promise |
| 4. Bundle | Course + voucher/booking support, priced together | “Bundle price, what is included, what is not” | A fake “official” discount |

### Which partners to pursue

The realistic routes are:

- **Pearson VUE** and the vendors that use it for scheduling (Microsoft, Cisco, CompTIA and others). The booking link is the vendor’s registration page; a voucher reseller may sit in between.
- **Vendor partner programmes** (Microsoft, AWS, Cisco, Google Cloud) — training partner or affiliate programmes, where they exist and where certification prep qualifies.
- **Voucher resellers** — the practical route for a discount because they already sell at a margin. Only work with resellers that state expiry, refund and exam-code rules.

Do not claim a relationship before the agreement is signed. Do not use a vendor logo in a way that implies endorsement.

### Revenue model

- **Sprint Pack:** the primary paid conversion. It is bought when the exam is close and the learner wants a verdict.
- **All-Access:** the retention product. It is bought by people between exams or collecting certifications.
- **Licence:** the contract product. It is sold to training providers and enterprises, not to individuals.
- **Booking:** a trust and conversion feature first, a revenue line second. If a partner rate exists, it is upside. If not, the desk still earns its place by reducing the learner’s uncertainty and by keeping them inside the product until they book.

### Unit economics to measure before scaling spend

Do not invent a margin. Measure:

- payment processing fee and failed-payment rate;
- refund rate on Sprint Packs;
- support minutes per manual order;
- free-to-paid conversion by source;
- booking-desk click-through and partner revenue per click;
- content cost per new exam bank;
- infrastructure cost per active learner (currently low, because SQLite and one process).

---

## 7. The referral loop

The mechanics already implemented:

- A friend who uses the link gets **20% off the first Sprint Pack** or **15% off anything else**, plus an extra timed mock.
- When the friend pays, the referrer earns credit towards their next order.
- At **10 paid referrals**, a Sprint Pack is free.
- At **25 paid referrals**, a year of everything is free.
- Free accounts can refer. The study material stays free for the friend either way.

Why this shape:

- The reward is a discount on CertForge’s own product, not a fake discount on an exam fee.
- The friend’s benefit is immediate and understandable.
- The referrer’s reward is a ledger, not a promise.
- The thresholds are reachable for a study group or a cohort, not just for an influencer.

Next improvements:

- A native share sheet on mobile.
- A referral card in the Today page only after the learner has completed a lesson (earned ask).
- A “study group” view for cohorts, so one code can cover a team.
- A clear expiry and anti-abuse policy.

---

## 8. Roadmap

### Phase 0 — the audit pass (done)

- Mobile and desktop defects fixed: topbar, habits, mastery, tables, booking desk, pricing comparison, course CTA, activity states, tap targets.
- Landing rewritten around the six promises.
- Registration reworked around free-for-life.
- Booking desk built and linked from the landing, More and the course page.
- Pricing reworked free-first, with an honest manual-order notice.
- Referral copy corrected to the real mechanics.
- PWA manifest enriched; conservative service worker and offline page.
- Smoke suite repaired and held at 108/108; Lighthouse 100/100/100/100 on `/` and `/book`.

### Phase 1 — convert and retain (next 30 days)

| Work | Why | Acceptance |
| --- | --- | --- |
| Stripe + Razorpay checkout | The manual order is the conversion ceiling | A learner can pay, receive an entitlement, and see the order without an administrator |
| Webhook + idempotency | Do not grant twice or lose a payment | Replayed webhook is safe; failed payment leaves the account unchanged |
| Lifecycle email | Most learners need a nudge after the first lesson | Welcome, first-lesson, mock-ready, exam-week, win-back; unsubscribe honoured |
| Product analytics | You cannot improve the funnel you cannot see | Events for landing CTA, exam search, signup, first lesson, mock start/finish, booking click, referral |
| Landing sticky CTA test | The page is long on a phone | A sticky “Start free” after the hero, measured against the current page |
| Lesson tabs / video collapse | 5,000 px is a long lesson | Practice and reference available without a 5,000 px scroll |
| Recall history padding | Small inline links | Each history row is a block target |
| Checkbox target | 13 px native control | A larger custom control or a larger label target |

### Phase 2 — distribution and depth (31–60 days)

| Work | Why |
| --- | --- |
| Partner outreach (Pearson VUE, voucher resellers, vendor programmes) | The only honest route to an exam discount |
| Partner-rate data model and disclosure | A rate must be labelled, dated and tied to a written agreement |
| PWA push (where supported) and email reminders | Bring the learner back to the habit loop |
| Saved lessons / offline reading | The PWA becomes useful on a commute |
| Mock review deep links | “Fix this domain” goes straight to the lesson |
| Referral share sheet and cohort code | Make the loop easy to use in a study group |
| Admin bulk import + content QA queue | Cut the cost of adding a vendor |
| Accessibility pass on native controls and focus order | Keep the 100 score and the real experience aligned |

### Phase 3 — native shell and contracts (61–90 days)

| Work | Why |
| --- | --- |
| Capacitor shell for iOS and Android | Store presence and native push without a rewrite |
| Native share sheet, biometric unlock, offline downloads | The things a browser cannot do well |
| App Store / Play Store listings and review | Distribution |
| Licence portal: organisation, seats, SSO, cohort report | The contract product |
| B2B onboarding and invoicing | The larger cheque |
| Content expansion plan by vendor demand | Library growth without a content dump |

### Phase 4 — 6–12 months

- Adaptive study plan: time-to-exam, domain gap, available minutes per day.
- Interview mode: a dedicated drill with follow-up questions and a rubric.
- Regional pricing and local payment rails.
- Multi-language content where demand is proven.
- AI explanations only with guardrails: cite the lesson, never invent a vendor fact, never replace the human-reviewed answer key.

---

## 9. Metrics

### North star

**Weekly learners who finish a timed mock and can name their weakest domain.** It combines study, assessment and action. It is the behaviour the product exists to produce.

### Funnel

| Stage | Metric | Target to set after baseline |
| --- | --- | --- |
| Acquisition | Landing → exam search or Start free | Baseline in week 1 |
| Signup | Register completion | Improve with the value panel and no-card promise |
| Activation | First lesson within 24 h | The first real value moment |
| Assessment | First practice set / first mock | The bridge to the paid verdict |
| Conversion | Free → Sprint or All-Access | Measure by source and exam |
| Booking | Booking-desk click-through | Track outbound clicks with consent |
| Referral | Invite rate and paid referral conversion | Measure the loop, not the vanity code count |
| Retention | D7 / D30 return, streak, mock re-take | The habit loop |
| Quality | Lighthouse, a11y, error rate, p95 latency | Hold 100/100/100/100 on the public pages |

### Guardrail metrics

- Refund rate.
- Failed payments.
- Support tickets per 100 orders.
- Content corrections per 1,000 questions.
- Mobile horizontal overflow and sub-44 px standalone controls.
- Time from a vendor blueprint change to a content update.

---

## 10. Experiments worth running

1. **Hero promise:** “Free to learn, for life” vs “Pass the exam without paying to learn”. Measure signup and first-lesson completion, not clicks alone.
2. **Sticky CTA:** landing with and without a post-hero sticky “Start free”.
3. **Free mock limit:** one per exam vs one total. The first is generous and supports the exam-soon promise; the second may push conversion but risks trust.
4. **Pricing anchor:** Sprint first vs All-Access first. The current order is Sprint, All-Access, licence; test whether All-Access first raises revenue per visitor without hurting the free start.
5. **Referral threshold:** 10 vs 5 paid referrals for the free Sprint. Measure paid referral quality, not just code shares.
6. **Booking desk placement:** More vs bottom navigation vs course completion. The desk belongs where the learner is ready to book.
7. **Interview mode:** a dedicated landing section vs a separate page. Measure interview-panel opens and return visits.

Each experiment needs one primary metric, a guardrail and a stop rule. Do not run a discount test that makes the free tier look temporary.

---

## 11. Risks and guardrails

| Risk | Why it matters | Guardrail |
| --- | --- | --- |
| Fake or implied exam discount | Reputational and legal damage; vendors control the fee | Only claim a rate with a written agreement and a labelled link |
| Vendor trademark misuse | Implies endorsement | Nominative use only; no logo without permission; a clear “not affiliated” line where needed |
| Content drift after a blueprint change | The promise is “the vendor’s own blueprint” | Source keys, review dates, a QA queue, a visible “last verified” note |
| Payment fraud and chargebacks | Manual orders hide the problem today | Provider-hosted checkout, webhook verification, refund policy, risk rules |
| Privacy | Learning data is personal | Data minimisation, export, deletion, consent for analytics, no ad pixels |
| PWA limitations on iOS | Push and background sync are constrained | Set expectations in install copy; add a native shell when the retention data justifies it |
| SQLite single writer | Growth can stall writes | Monitor lock time; move to Postgres at the trigger, not before |
| Support load from manual orders | The owner becomes the payment processor | Automate before scaling acquisition |
| AI-generated explanations | Invented facts destroy trust | Human-reviewed answer keys; AI may draft, never publish unreviewed |

---

## 12. What was implemented in this pass

| Area | Change | File |
| --- | --- | --- |
| Recall count | `flashcardDueCount(userId, examId)` scopes the dashboard to the learner’s exam | `src/queries.js` |
| Today | Removed the duplicate Continue card and bottom “Next up”; one Start now card with a working widget target | `src/routes/dashboard.js` |
| Today | “Most-missed domains in quizzes” replaces the ambiguous “Weakest” | `src/routes/dashboard.js` |
| Today | Sparse activity is shown as active days, not a blank heatmap | `src/components.js` |
| Habits | 44 px cells, full habit names, `aria-label` and `aria-pressed` | `src/components.js`, `public/styles.css` |
| Mastery | `span-6` full width; 44 px mobile cells; stacked module titles | `src/mastery.js`, `public/styles.css` |
| Topbar | 55 px mobile chrome; breadcrumbs and duplicate title hidden; Sign out nowrap | `public/styles.css` |
| Booking desk | Vendor groups collapsed until search or selection; 15,170 → 5,021 px on mobile | `src/routes/book.js` |
| Pricing | Comparison becomes labelled cards on a phone | `public/styles.css` |
| Course | One sticky CTA; key facts stack; multi-track code no longer prints `ALL` | `src/routes/catalog.js`, `src/publicExam.js` |
| Catalog | Safe code badges and stacked rows under 560 px | `public/styles.css` |
| Landing | Visible FAQ that matches the `FAQPage` JSON-LD; “Book & verify” wording | `src/routes/dashboard.js` |
| Mobile targets | Inputs, chips, summaries, view switches, password toggles and primary buttons at least 44 px | `public/styles.css` |
| PWA | Enriched manifest; conservative service worker; offline page | `public/manifest.json`, `public/sw.js`, `server.js` |
| Test suite | Data-derived flashcard, multi-select and domain assertions | `tools/smoke.mjs` |
| Audit harness | 24 screenshots, overflow and small-target measurements | `tools/audit-shots.mjs` |

Verification at the time of writing:

- `node tools/smoke.mjs` → **108 passed, 0 failed**.
- Lighthouse `/` mobile → **100 / 100 / 100 / 100**.
- Lighthouse `/book` mobile → **100 / 100 / 100 / 100**.
- Zero horizontal overflow at 390 px on all measured pages.

---

## 13. The honest answer to “will people spend more time and money?”

**More time:** yes, if the product earns the return visit. The levers are already visible in the data model: a date, a plan, a weak domain, a daily habit, a due recall card, a score that moves. The fixes in this pass remove the friction that was suppressing those levers on a phone. The remaining constraints are the long landing and lesson pages and the absence of push/email reminders. Phase 1 addresses both.

**More money:** yes, but not automatically. The free tier is generous enough to build trust; the paid verdict is concrete enough to sell; the $29 Sprint Pack is a low-risk first purchase; the $79 All-Access is the retention product. The blockers are commercial, not conceptual:

1. There is no automated checkout. A learner who decides to pay at 23:00 cannot complete the purchase without an administrator.
2. There is no live partner booking rate, so the “book the exam and get a discount” promise cannot yet be made in full.
3. There is no native app or push channel, so the habit loop depends on the learner remembering to return.

Fix those three and the same content can produce more revenue without taking anything away from the free tier.

**Do not promise the outcome before the evidence.** The plan sets targets to measure, not numbers to advertise. The one number that is safe to publish is the one the database can prove: the library size, the pass marks the vendors publish, and the learner’s own score.
