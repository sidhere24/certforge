# FEATURE_RESEARCH.md — what makes an exam-prep platform best-in-class

*Prepared 2026-11-26. Scope: what a learner would miss in CertForge, what the
evidence says works, and a ranked build list. Every claim is tagged:
**[E]** evidence-backed (study/authoritative review), **[P]** common practice
(observed across leading products, not proven), **[I]** my inference. Sources
are listed at the end with dates. Items I could not verify are flagged ⚑.*

CertForge already ships the hard parts: 33k questions, blueprint weighting,
spaced-repetition flashcards, domain readiness, a timed mock scored against the
vendor pass mark, and a readiness verdict. This report is about the *gaps*
against UWorld/AMBOSS/Blueprint/Magoosh/Kaplan and the Indian test-series
platforms — and which gaps are worth closing first.

---

## 1. Feature landscape — what leaders offer that a learner would miss

| Area | What leaders do | Who | Tag |
|---|---|---|---|
| **Question bank** | Exam-style items with explanations for *every* option (not just the key); difficulty tags (AMBOSS hammer 1–5); "why you chose it" response-contingent feedback; tutor vs timed modes; custom tests by domain/system | UWorld, AMBOSS, Blueprint | [P] |
| **Analytics** | Overall / by-domain / over-time graphs; peer or national-average comparison; percentile rank; average time per question; answer-change breakdown; projected score + probability of passing | UWorld, Blueprint, AMBOSS, Magoosh | [P] |
| **Readiness scoring** | IRT-based "equated percent correct" that adjusts for difficulty and exam relevance; probability-of-passing; score predictor with confidence interval; recency + domain-balance + consistency, not a raw average | AMBOSS, Blueprint, Pocket Prep, CertGrid | [P] |
| **Scheduling** | Expert study plans by timeline; adaptive daily plan; "what to study next" driven by weakness | Magoosh, AMBOSS, Oliveboard | [P] |
| **Learning science** | Spaced re-queue of missed items; interleaving across topics; flashcards generated from content; pre-questions | AMBOSS, Anki-style decks, UWorld ReadyDecks | [E] |
| **Social / accountability** | All-India rank & percentile; leaderboards; study groups; streaks; live all-India mocks | Oliveboard, Testbook, NextMock, RankVyuh | [P/E] |
| **Mobile / offline** | Full mobile apps with sync; offline downloads; low-data modes | UWorld, Oliveboard, Moodle, Khan Academy | [P/E] |
| **Accessibility** | Captions/transcripts, keyboard paths, contrast, adjustable timing | Magoosh (publishes a11y list), GOV.UK AA baseline | [E] |
| **Conversion / packaging** | Free tier + one free mock; score/point guarantees; certificates; soft gates (streak freeze, unlimited mocks); exam-anchored pricing; annual plans | Magoosh, Princeton Review, Testbook, Winsome analysis | [P] |

**The three things CertForge lacks that leaders treat as table stakes:** (1)
peer/percentile comparison, (2) a *probability* readiness number with a
confidence band rather than only a verdict, (3) a real-exam interface (mark for
review, section timer, language toggle). The first two are the biggest levers
because they are exactly what the verdict is for.

---

## 2. Learning-science evidence → concrete features

Dunlosky et al. (2013), reviewing 10 techniques in a single monograph, is the
anchor: **practice testing** and **distributed practice** rate *High utility*;
**elaborative interrogation, self-explanation, interleaving** rate *Moderate*;
highlighting, rereading, summarization rate *Low* **[E]** (verified against the
PubMed record, 2013). Recent classroom
meta-analyses confirm the direction: retrieval g = 0.37, interleaving g = 0.40,
distributed g = 0.20 (2026) **[E]**. A 2026 medical-education meta-analysis of
21,415 learners put spaced repetition at SMD 0.78 **[E]**.

| Technique | Best evidence | Feature it maps to |
|---|---|---|
| Retrieval practice | g = 0.61 vs non-testing; g = 0.51 vs restudy (Adesope 2017) **[E]** | End every lesson in closed-book questions; re-queue misses |
| Spacing | Spaced > massed at every interval (Cepeda 2006); optimal gap ≈ 10–20% of the retention delay (Cepeda et al. 2008) **[E]** | Flashcard SRS + missed-question due queue (partly shipped) |
| Interleaving | d = 0.68; helps most when categories are confusable (Brunmair & Richter 2019) **[E]** | Cross-topic "everything due" mix, not per-exam only |
| Feedback content | Explanation/"why" feedback beats correct-answer-only feedback for far transfer (Butler et al. 2013) **[E]**; the retrieval advantage is larger with feedback than without (g ≈ 0.50–0.63) **[E]**. ⚑ An earlier draft's precise "D = 0.6 (Cavanagh 2020)" could not be sourced and is withdrawn. | Per-option "why" shown inline after commit |
| Self-explanation / elaborative interrogation | g = 0.55 (Bisra 2018); moderate (Dunlosky) **[E]** | "Explain why in one line, then choose" prompt |
| Worked examples before practice | Novices learn more from worked examples; reverses for experts **[E]** | Keep worked example before the quiz |
| Timely feedback | Immediate feedback improved 1-week/1-month retention (2024 EFL RCT); timing overall context-dependent (2026 meta) **[E]** | Show the "why" immediately after commit |
| AI tutoring (scaffolded) | ~2× learning gains vs active learning (Kestin 2025); +15 percentile points (Baillifard 2024); **unguarded** tutor hurt unaided performance −17% (Bastani 2025) **[E]** | Grounded remediation tutor that cites the lesson, never a free chatbot |

**Inference [I]:** CertForge's per-option `optionReasons` field is the single
highest-ROI asset it already owns but under-uses — it is optional and only on
the review screen. Making it mandatory and inline converts a marking event into
the feedback event the evidence says carries the learning.

---

## 3. Conversion / funnel — what works without dark patterns

The clearest finding: **free users convert on accountability, credential value,
or unlocking a behaviour they already depend on — not on "more content."**
Content-only premium tiers and annoyance-removal ("remove ads") are named
conversion-failure patterns (Winsome, 2025) **[P]**. Freemium free-to-paid
conversion benchmarks cluster at **8–15%** for existing free users (2026 PLG
benchmarks: acceleroi.com, 1capture.io) **[P]**; exam-prep-specific figures are
thin, so treat the exact band as a hypothesis to test ⚑.

- **Soft gates beat hard walls** — streak freeze, unlimited mocks, offline,
  certificates (Oyelabs 2026) **[P]**.
- **Feature gating (5–8%) and time gating (8–12%)** both work; for test prep the
  value cycle is months, so feature gates beat a 7-day trial (Lifecycle
  Architect 2026) **[P]**.
- **The paid layer must differ in kind** — assessment with feedback, a recognised
  credential, live instruction, a cohort (rework 2026) **[P]**.
- **Progress/incompletion is the mechanism** — show a roadmap and a progress bar
  that starts part-full; prompt at the *module/mock completion* moment, not on
  signup **[P]**.
- **Anchor price on the exam** (a $9–29 pack against a $165 retake) and offer an
  annual plan (≈40% higher LTV) **[P]**.

**The readiness verdict is CertForge's differentiator and its best conversion
asset** — "the thing a book cannot do" (`READINESS_VERDICT.md`). It should be
the paywall moment: one free mock so the verdict is *seen*, then the certificate
and unlimited mocks are the paid layer **[I, consistent with P]**.

---

## 4. Indian competitive-exam specifics (GATE / SSC / UPSC)

- **PYQ banks are expected, not optional.** PYQs reveal pattern, weightage and
  examiner standard (Oswaal 2025; UPSC publishes papers officially) **[P]**.
- **All-India rank and percentile on every mock** is table stakes (NextMock,
  RankVyuh, Testbook, Oliveboard) **[P]**.
- **Bilingual Hindi + English** is the norm; UPSC prints every GS question in
  both languages, and candidates cross-read technical terms (vidsafe 2026) **[P]**.
- **Real-exam interface**: question palette, section timer, mark-for-review,
  language toggle (TestCrux, RankVyuh) **[P]**.
- **Mobile-first, low-bandwidth**: 82.2% of rural teens aged 14–16 know how to
  use a smartphone but only 57% use it for study (ASER 2024); offline-first is a
  first-class design condition, not a fallback (TIDAL framework) **[E/P]**.
- **Test-series subscription** is the product: ₹299–749/year (Adda247, Testbook)
  with free live all-India tests as the funnel (Oliveboard) **[P]**.
- **Free-forever is a real expectation** (TestCrux "100% free") — CertForge's
  "free lessons + first 20% forever" is well-aligned **[I]**.
- **SSC-specific**: typing-speed practice; **current affairs** for UPSC/SSC **[P]**.

---

## 5. Accessibility & inclusive design (WCAG 2.2 AA baseline)

WCAG 2.2 AA = 55 criteria (31 A + 24 AA) across POUR; it is the level regulators
require (GOV.UK, EU EAA) **[E]**. New-in-2.2 criteria matter for learning
products: **focus not obscured (2.4.11)**, **dragging alternatives (2.5.7)**,
**target size 24×24 (2.5.8)**, **redundant entry (3.3.7)**, **accessible
authentication (3.3.8)** **[E]**. Learning-platform failure points are video
without captions/transcripts, timed quizzes (2.2.1 — provide untimed practice),
drag-only interactions, and colour-only correctness **[E]**. Automated tools catch
only ~⅓–½ of issues; a keyboard-only and screen-reader pass is required **[E]**.

---

## 6. Prioritised recommendations (ranked by learner impact per unit effort)

Effort S/M/L. "Constraint" = needs the zero-dependency / no-external-service
rule relaxed.

| # | Feature / improvement | Problem it solves | Learner impact | Effort | Constraint |
|---|---|---|---|---|---|
| 1 | Inline per-option "why" after commit; make `optionReasons` mandatory | Feedback is where learning happens; currently optional/review-only | High — explanation feedback aids far transfer **[E]** | S | No |
| 2 | Mock **percentile + peer/national comparison** | No benchmark; India expects rank | High — motivation + readiness **[P]** | M | No |
| 3 | Readiness **probability + confidence band** (recency + domain balance + consistency) | Verdict is categorical; leaders give a number | High — the verdict is the product **[E/P]** | M | No |
| 4 | **Spaced re-queue of missed questions, cross-exam** ("N due") | Retrieval/spacing under-instrumented | High — g≈0.5 **[E]** | S | No |
| 5 | **Real-exam interface**: mark-for-review, section timer, palette, language toggle | Mock ≠ exam feel | High — exam-day transfer **[P]** | M | No |
| 6 | **Question difficulty labels (1–5) + filter** | Can't target challenge level | Med-High **[P]** | S | No |
| 7 | **Bilingual content + language toggle** (Hindi/English) | Indian learners cross-read; expected | High (India) **[P]** | L | No |
| 8 | **PYQ tagging + "previous-year" practice sets** | PYQ banks are expected | High (India) **[P]** | M | No |
| 9 | **Adaptive daily study plan** from exam date + weakness | "What do I do today?" unanswered | Med-High **[P]** | M | No |
| 10 | **Verifiable certificate** (signed URL) on pass-equivalent | Credential value converts **[P]** | Med-High | S/M | No |
| 11 | **Soft gates + progress nudges** at mock/module completion | Conversion without dark patterns | Med-High **[P]** | S | No |
| 12 | **WCAG 2.2 AA pass**: focus-not-obscured, 24px targets, drag alt, untimed practice, captions | Legal + inclusive; 1,478 videos lack captions | Med-High **[E]** | M | No |
| 13 | Per-question **time + accuracy trend + answer-change** analytics | No process signal, only score | Med **[P]** | S/M | No |
| 14 | **Grounded remediation tutor** (RAG over lessons, cites, refuses leaks) | Turns misses into 5-min lessons; 2026 differentiator | High NPS **[E]** | L | **Yes** (optional external model) |
| 15 | **Offline / low-data PWA** (download course, sync later) | Low-bandwidth India; offline-first | Med-High (India) **[E/P]** | L | No (SW exists) |
| 16 | **Study groups / accountability partner + leaderboard** | Isolation; accountability converts | Med (mixed evidence) **[E/P]** | M | No |
| 17 | **Video micro-quizzes + resume-from** | Passive video; 30-min walls | Med **[P]** | S | No |
| 18 | **Current-affairs module** (UPSC/SSC) | Expected content area | Med (India) **[P]** | M | No |
| 19 | **SSC typing-speed practice** | SSC-specific requirement | Low-Med (niche) **[P]** | S | No |
| 20 | **Free first-mock verdict teaser** at 20% completion | Conversion trigger at intent peak | Med **[P]** | S | No |

**Sequencing [I]:** ship 1–6 first (all zero-constraint, mostly S/M, and they
compound: feedback + percentile + probability + due-queue + exam interface +
difficulty). Then 7–12 for the India/accessibility surface. The tutor (14) is
the highest-NPS item but needs the constraint relaxed and must be *grounded and
scaffolded* — the unguarded version measurably hurt unaided performance
(Bastani 2025) **[E]**.

---

## 7. Guardrails & unverified flags

- **Never** harvest or paraphrase exam dumps; keep original items `--strict`
  validated. Overclaiming a pass erodes the honest-verdict moat **[I]**.
- Do **not** build a general chatbot before the grounded tutor **[I]**.
- ⚑ Freemium conversion benchmarks (8–15%) are general PLG rules-of-thumb, not
  exam-prep-specific published figures — treat as hypotheses to test.
- Competitor prices re-checked 27 Nov 2026: Testbook **Yearly Pass ₹749** (list
  ₹1199, testbook.com/pass) and Adda247 **Mahapack ₹299** (list ₹1300,
  adda247.com) are promotional prices that change often — treat as sale
  snapshots, not fixed list prices.

---

## Sources

- UWorld features: medical.uworld.com/usmle/features; pa.uworld.com/pa/product-tour; legal.uworld.com/mbe (2024–2026)
- AMBOSS: amboss.com/us/usmle; support.amboss.com (EPC, adaptive sessions); blog.amboss.com Knowledge Profile whitepaper (2026)
- Blueprint analytics: help.blueprintprep.com/en/articles/8487490 (Sep 2026)
- Magoosh: gre.magoosh.com; gmat.magoosh.com/plans (2026)
- Princeton Review / Kaplan comparisons: testprepinsight.com (2026); princetonreview.com/legal/guarantee
- Indian platforms: oliveboard.in; testbook.com/pass (Yearly Pass ₹749, re-checked 27 Nov 2026); adda247.com (Mahapack ₹299, re-checked 27 Nov 2026); nextmock.in; rankvyuh.com; testcrux.com; mockli.in; examveda.com/about
- PYQ importance: oswaal360.com (Jul 2025); upsc.gov.in question papers; unlockias.in
- Bilingual: vidsafe.in (Oct 2026)
- Learning science: Dunlosky et al. 2013 (sagepub, DOI 10.1177/1529100612453266; PubMed 26173288); Adesope 2017 (g=0.61, DOI 10.3102/0034654316689306); Cepeda 2006/2008; Bisra 2018 (g=0.55, DOI 10.1007/s10648-018-9434-x); Butler et al. 2013 (explanation vs correct-answer feedback, transfer); 2026 classroom meta (s10648-026-10225-5); Maye & Hurley 2026 spaced-repetition meta (tct.70353; PubMed 41601436); Anki review 2026 (s40670-026-02643-5); Kestin 2025 (Sci Rep s41598-025-97652-6); Baillifard 2024 (s10639-024-12888-5); Bastani 2025 PNAS (via IOEF review 2026)
- Conversion: winsomemarketing.com (Dec 2025); acceleroi.com & 1capture.io (2026 PLG free-to-paid benchmarks, 8–15%); oyelabs.com (2026); lifecyclearchitect.com (2026); rework.com (2026)
- Readiness scoring: amboss.com; help.blueprintprep.com; pocketprep.com; certgrid.app (Jun 2026)
- Mobile/offline India: ASER 2024 National Findings (asercentre.org; 82.2% of rural 14–16s know smartphone use, 57% for study); TIDAL offline-first framework (irejournals 2018); Digital Frontiers Institute (2026)
- Accessibility: w3.org/TR/WCAG22 (Dec 2024); accessibility.build WCAG 2.2 AA list (Jul 2026); GOV.UK Service Manual; calderlearning.com (Oct 2026)

---

## Fix log (2026-11-27)

Documentation-only pass to resolve ⚑ flags and correct imprecise claims. No
code, seed, data, or DB touched.

- **Dunlosky "242 studies"** → the "across 242 studies" count is not in the
  source; changed to "reviewing 10 techniques in a single monograph" and added
  the PubMed record (26173288) as verification.
- **Spacing optimal gap "20–40%"** → wrong; Cepeda et al. 2008 put the optimal
  gap at ~10–20% of the retention interval. Corrected and cited.
- **Feedback "D = 0.6 (Cavanagh 2020)"** → could not be sourced; downgraded to
  the verifiable Butler et al. 2013 explanation-vs-correct-answer transfer
  finding [E], with the withdrawn figure noted ⚑. Also fixed the same number in
  the recommendations table (row 1).
- **AMBOSS "MAE 8.52 pts on 7,244 learners" [E/P]** → unverifiable specific
  numbers removed; tag downgraded to [P] (common practice, not a cited study).
- **ASER "84% of rural households had a smartphone"** → wrong statistic;
  corrected to "82.2% of rural teens aged 14–16 know how to use a smartphone,
  only 57% use it for study (ASER 2024)."
- **Conversion "8–15% (productgrowth.in, self-described rules-of-thumb)"** →
  corroborated the 8–15% band against 2026 PLG benchmarks (acceleroi.com,
  1capture.io) [P]; kept a ⚑ note that exam-prep-specific data is thin.
- **Competitor prices** → re-checked 27 Nov 2026: Testbook Yearly Pass ₹749
  (list ₹1199) and Adda247 Mahapack ₹299 (list ₹1300). Both still accurate as
  promotional prices; relabelled as sale snapshots with the new date.
- **Sources** → replaced productgrowth.in with the benchmark sources, swapped
  Cavanagh 2020 for Butler et al. 2013, added DOIs/PubMed IDs, updated the
  Indian-platform price line with the re-check date, and dropped the
  unsourced "knewton predicted-score docs" entry.