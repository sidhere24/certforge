# CertForge — the interview story, point by point (25 October 2026)

Purpose: a point-by-point account of what was done on this project, each point carrying (a) what
happened, (b) why it is interesting, and (c) the artifact that proves it — so the owner can reshuffle
the points to fit any interview and answer follow-ups with evidence instead of adjectives.

---

## 0. The 30-second narrative (memorize this)

> "I built and ran a certification-exam learning platform as a solo human operator using AI agent
> teams as the build crew. The stack is deliberately zero-dependency — no npm packages, no
> frameworks, no build step — and it holds a certified 100/100/100/100 Lighthouse sweep with a
> 108-check test suite. I ran multi-expert panel audits across twenty review roles, did a payment
> and jurisdiction analysis for the monetization, and finished with a red-team/blue-team
> engagement where I exploited and then fixed two high-severity holes in my own code. Everything —
> every defect, every decision — is committed as a document in the repo, so the story is
> pinnable, not pitchable."

---

## 1. The project in one sentence

CertForge is an exam-prep platform for professional certifications (cloud, security, ERP, HR —
131 courses seeded) where **learning is free forever** and **the verdict is paid**: unlimited timed
mocks scored against the vendor's own pass mark, the full question banks and case studies, and a
printable readiness certificate.

---

## 2. Phase-by-phase, point by point

### Phase 1 — Architecture on a constraint
- **What:** chose a zero-dependency stack: plain Node built-ins (`node:http`, `node:sqlite`), no
  Express, no ORM, no bundler. ~13.7k lines of hand-rolled source in 51 files (routes, views,
  queries, auth, CSRF, rate limiting, mail, admin).
- **Why it is interesting:** it was not nostalgia, it was a *risk decision* — team-of-one + zero
  audit surface + no supply-chain attacks + nothing to rebuild when an npm package breaks. The
  audit panel explicitly evaluated "adopt Express?" and rejected it with reasons.
- **Artifact:** `docs/BUILD_PLAN.md`, `docs/BUILD_GATES.md`, `docs/PLAN_LMS_2026.md`.
- **Interview phrasing:** "I made 'no dependencies' a test gate, not a preference."

### Phase 2 — A content engine, not hand-typed lessons
- **What:** built a repeatable prompt-and-gate pipeline that turns a certification vendor's
  blueprint into a seeded course: per-exam prompt libraries (AWS, Salesforce, SAP, Snowflake,
  ServiceNow, Microsoft SC-… series and many more), automated content audits against format/polish
  specs, and vendor ground-truth probes (research notes on Microsoft, AWS, Google, CompTIA, ISACA,
  ISC², EC-Council, Cisco, Okta, SailPoint, PeopleCert…).
- **Why:** the content *had to* be generated to reach 131 courses; the *quality* had to be audited
  against gates; the result shipped with per-exam domain mappings that power the readiness
  breakdowns.
- **Artifact:** the `docs/gemini-prompts/` library, `docs/CONTENT_QUALITY_AUDIT.md`,
  `docs/BUILD_ALL_EXAMS.md`, `docs/probes/*.md`.
- **Interview phrasing:** "I treated course content as CI: prompts are code, audits are tests."

### Phase 3 — Quality as measurement, not vibes
- **What:** certified the front door with Lighthouse **100/100/100/100 (Performance,
  Accessibility, Best Practices, SEO, mobile form factor)** on the landing and booking pages, zero
  failing audits, and built a **108-check end-to-end smoke suite** that runs against the live HTTP
  surface (register → enroll → lesson → quiz → mock → certificate → admin).
- **Why:** a single-human team cannot hire QA; measurable gates are the substitute.
- **Artifact:** `docs/AUDIT_2026-10-23.md` (Lighthouse tables), `tools/smoke.mjs`.
- **Interview phrasing:** "the suite talks HTTP the way a penetration tester would — it checks
  behavior, not unit-internal trivia."

### Phase 4 — Twenty-role adversarial review of my own product
- **What:** convened a written panel audit where the product was walked live by twenty roles
  (CEO, CTO, CIO, CMO, PM, Sales, Ops, psychologist, behavioral scientist, lead dev, UX designer,
  performance engineer, security lead, forensics, QA, copy editor, data analyst, accessibility
  reviewer, legal, ethicist).
- **Findings that mattered:** a P0 where the onboarding diagnostic grades a *different random
  question set* than the one shown (verified live: 10 correct answers scored 1/10); a timed mock
  that dies on refresh (the money flow loses 30-minute sittings); a login wall dead-ending the
  hero CTA; a certificate "sold in one place and given away in another".
- **Why:** this produced the fix-backlog that the following phases implemented, and it taught the
  owner to separate *copy truth* from *code truth* (the zero-drift rule).
- **Artifact:** `docs/audits/AUDIT_2026-10-24-PANEL.md` (and the 23 October full audit).
- **Interview phrasing:** "I audited my own product funded-by-no-one; that is cheaper than
  hiring a consultant and more brutal."

### Phase 5 — Business design: the free/paid line
- **What:** decided and implemented what is free vs paid and enforced it in code:
  - lessons, Recall deck, drill: free;
  - question banks, practice draws, case-study simulator: metered to the first 20%
    (`FREE_SHARE`, computed **per lesson shard** so no lesson ever renders empty);
  - mocks: 1 free per exam per rolling 30 days from the full pool;
  - certificate: web share free, printable paid (the tier decision of problem 4);
  - the same rule re-checked **server-side at grading time** (a hand-built POST cannot grade past
    the wall) — this was already a fixed bug class in the quiz route.
- **Why:** metering on *render* only is security theater; the meter lives at the grading surface.
- **Artifact:** `src/queries.js` (`examFreeIds`, `FREE_SHARE`), `src/routes/quiz.js`,
  `docs/PRICING_AND_ENTITLEMENTS.md`.
- **Interview phrasing:** "every gate is a function of the account, not of the page."

### Phase 6 — Payments strategy and honest pricing
- **What:** researched and documented (then committed) the whole gateway decision: Razorpay (if an
  Indian entity exists) vs merchant-of-record launch (Dodo) vs self-hosted crypto rails (BTCPay)
  vs Stripe-stablecoin; a **jurisdiction analysis** concluding that only an Indian entity can
  legally acquire domestic INR/UPI streams, which made India + Razorpay the decidable default;
  region-based pricing in three world bands computed from the learner's own progress; referral
  economics with consumable credits and anti-abuse discount records.
- **Why it is interesting:** pricing honesty (UPI fees, VDA 30% crypto tax for an India entity,
  FEMA territory) entered the decision the same way performance numbers did.
- **Artifact:** `docs/PAYMENT_GATEWAY_SCOUT_2026-10-25.md`.
- **Interview phrasing:** "the gateways were chosen by constraint analysis; the price bands were
  chosen by learner-signal analysis; both documents are in the repo."

### Phase 7 — Fixing what was verified, one defect at a time
- **What:** implemented, tested and committed the chosen fixes: the honest login wall (problem 3),
  the tier-certificate/zero-drift copy sweep (problem 4), and the metering core (problem 6) —
  each time with the smoke suite held at 108 green.
- **Why:** the discipline was "explain the remaining problems first, then fix the chosen one, then
  re-measure" — no shotgun refactoring.
- **Artifact:** commits `440dd0b`, `bac4819`.
- **Interview phrasing:** "the backlog came from audits; the order came from money impact."

### Phase 8 — Red team, then blue team (the closing act)
- **What:** attacked only a sandboxed twin of the production site (throwaway DB, port-isolated).
  Round one as an unauthenticated outsider was **defeated by the app's own defenses** (flat 403 on
  every token-less POST, strict CSP with per-request nonce, COOP, frame-deny, rate-limit
  lockout). Round two returned with a valid session and a valid CSRF token — the way a real
  attacker works — and found two high-severity holes in the money path:
  1. **V1:** the case-study grading POST skipped the entitlement gate and returned the complete
     paid answer key (verified live: 2 review items + 2 explanations against a zero-entitlement
     account).
  2. **V2:** order placement was a state-mutating **GET** — CSRF-immune by definition — that minted
     orders, irreversibly spent referral credits, and accepted a URL band parameter for
     price self-selection (verified live: two forged orders in two bands).
- **Then the blue phase:** V1 fixed by extracting one shared lock gate used by both GET and POST
  (documented in `src/routes/exam.js`), V2 fixed by making the GET inert and moving order
  placement behind the CSRF-checked POST with the band taken from server-side detection only
  (commit `e717f4c`). Verified both fixes live, entitlements unaffected, 108/108 green.
- **Also verified:** 13 other vector classes attacked and defended (IDOR, XSS in three surfaces,
  path traversal, open redirect, brute force, certificate spoofing…).
- **Artifact:** `docs/audits/AUDIT_2026-10-25-REDTEAM.md` with the defended-vector table and the
  honest residual-risk list.
- **Interview phrasing:** "the most useful thing I learned from the red team is that the second
  round — with valid tokens — is the one that matters; round one lands safe and wrong."

### Phase 9 — Tooling the loop
- **What:** installed/committed project-level agent skills for accessibility, best-practices,
  core-web-vitals, performance, SEO, threat-modeling, webapp-testing, web-quality-audit — plus the
  Firecrawl build-skills set (vendored, pinned, ISC-licensed) for future web-data features.
- **Why:** the review processes that produced the audits became *reusable installed machinery*,
  not one-off chat prompts.
- **Artifact:** `.opencode/skills/` in the repo.

---

## 3. The numbers cheat sheet (memorize exactly these)

| Number | Fact |
| --- | --- |
| **0** | external dependencies (npm packages) in the product |
| **~13.7k** | lines of hand-rolled TypeScript-free ESM JavaScript across 51 source files |
| **108** | end-to-end smoke checks, kept green through every change |
| **100/100/100/100** | Lighthouse Performance / A11y / Best-Practices / SEO (mobile) on `/` and `/book`; re-run on `/pricing` with zero failures |
| **20** | expert roles played in the written panel audit |
| **131** | seeded certification courses from a prompt-pipeline content engine |
| **2 / 13** | high-severity vulnerabilities found and fixed / vector classes attacked-and-defended |
| **218** | committed documents (decisions, audits, research) in `docs/` |
| **3** | world pricing bands; 1 free mock per exam per rolling 30 days |

---

## 4. Likely interview questions, with the answers

**Why no frameworks? No npm at all?**
"Team of one. Dependencies are future-incident surface: CVEs, breaking majors, maintenance cliffs.
I decided the honest work of routing, sessions, CSRF, rate limiting and SQLite access was smaller
than the trust budget I would have spent. It also means I can hold the entire app in my head —
hence 100/100/100/100 without loading a single third-party script."

**How do you know the quality is real, not vibes?**
"Three measurements: a Lighthouse sweep at max in all four categories on the money pages, a
108-check black-box suite that walks the learner journey over real HTTP, and two successive
written panel audits that each produced a defect list I then fixed commit-by-commit."

**What did your red team find? Tell me the best one.**
"My favorite is the mutating GET. `GET /pricing/order` created orders, spent earned referral
credits irreversibly, and let a URL parameter re-price the order. A navigation GET can never carry
a CSRF token check, so this painful-by-design hole was *invisible to my token middleware*. I only
found it because I attacked round two with a valid session, the way a real attacker would."

**How did you fix it?**
"Split reads from writes. The GET became a pure redirect; placement moved to a POST inside the
CSRF-checked path with the price band computed server-side from visitor detection, never from the
URL. Then I re-attacked: token-less POST now 403s, the GET is inert, entitled learners are
unaffected, 108/108."

**How does the free/paid boundary work?**
"Ten percent of every bank... — precisely: the first 20% of each question bank and case-study set,
all lessons, the Recall deck and drill are free; one full timed mock per exam per rolling 30
days; and crucially the meter is re-applied server-side at grading time. The render-side wall is
UX; the grading-side wall is security."

**What is the business model and why?**
"Learning is free forever — that is the trust engine. You pay for the verdict: full banks,
unlimited timed mocks, printable readiness certificate. Pricing is per-region (three bands) and
computed honestly; the gateway decision (Razorpay vs merchant-of-record) ran through a
jurisdiction analysis: only an Indian entity can legally acquire domestic INR streams, so the
entity decision gates the payment decision."

**What would you do differently?**
"I would have written the four flow-tests (diagnostic grades what it shows; mock survives reload;
unpaid order leaves credits intact; grant-twice = one entitlement) before the panel audit — those
four tests would have caught every P0/P1. Processes beat heroics; I process that lesson by
committing rerun cadences, not guilt."

**Where is the AI in all this?**
"Everywhere except the decisions and the guarantees. Agents drafted, attacked, audited and
verified; I chose what truth gets kept, killed the drafts that lied, and signed every commit. The
result reads as one coherent owner's product — that coherence is the human part."

---

## 5. Delivery notes

1. **Lead with the constraint story, not the feature list.** "Zero dependencies" opens the
   technical conversation and forces the interviewer to engage.
2. **Carry numbers, not adjectives.** Every claim above has a number and a doc name; say the doc
   name ("the audit of 24 October") — specificity is credibility.
3. **Own the defects.** Retired-exam display bugs and the dead referral reward are in the docs and
   in *my plan*. Interviewers trust people who show their open defects with owners.
4. **The security story is the differentiator.** Red-team/blue-team on your own product, sandboxed,
   with live exploitation evidence, is rare at any seniority.
5. **If asked "did you really do this alone":** the truthful answer is stronger than the lie —
   "I was the operator, architect and reviewer; AI was my build team; every decision and every
   guarantee is committed under my name."
