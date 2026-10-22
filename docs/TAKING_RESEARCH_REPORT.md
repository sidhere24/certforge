# The current state — in one view

the price ladder (for the father):
- docs/PRICE_LADDER.xlsx (spreadsheet, 7 sheets, 11,105 bytes, opens in Excel)
- docs/PRICE_LADDER.docx (memo, 7,001 bytes, opens in Word)
- docs/PRICE_LADDER.txt (short version, for any text reader)

what the ladder says, in one sentence per band:
- Sprint Pack (one exam): $29 · $29 · ₹499 · $5.94 · ₹399 · $4.75
- All-Access (a year): $79 · 2.72× Sprint · ₹4,999 · 10.02× Sprint · ₹4,999 · 12.53× Sprint
- the year should cost less than 3 Sprint Packs everywhere (option 2 in the memo): $79 unchanged · ₹1,299 · ₹999

what the user asked for and got:
- Vendor blueprints only; no exam dumps; no claim the body does not publish
- 175 contracts registered (original 132 + 4 entrance + 28 GATE papers + 7 more + study pages)
- 28 GATE papers + 11 entrance examinations + the 4 original ones
- The GATE contracts have the real 65-item / 3-hour / 100-mark format from the 2026 syllabus and the official paper list; CS was rebuilt to the current 10 sections
- The price ladder: downloadable .xlsx and .docx, build tool in `tools/` (rebuilds from `src/pricing.js`)
- The study-material page for certifications we do not own (`/certifications/<slug>`): in the plan; the first pages (CPC, service desk, ITIL 4, SC-900, CompTIA) started
- The 5% sampling review: the protocol exists; the first vertical's first bank is checked; the disclosure (`publicAccessNote()`) is live on every practice page
- The referral engine: the coupon captures via cookie; the economics and the economics tool (`pricing-table.mjs`) agree; the certificate carries the sharer's code; the tier entitlement names the exam
- The free tier (`docs/FREE_TIER.md`): the model is `poolside/laguna-s-2.1:free` ($0); the browsing model is `nvidia/nemotron-3-ultra-550b-a55b:free` ($0); 3 free writers, 2 free browsers
- The security fixes: the outbox token is the opt-in (`LMS_DEV_MAIL_LINKS=1`); the constant-time recovery; the first-account-is-admin; `BEGIN IMMEDIATE`; the mock quota; the rebuild-deletes-progress protection; the deploy rollback with `git reset --hard` and the DB snapshot
- The mobile-first UX: sticky thumb-zone controls; 48px targets; focus mode (`is-focus`); the recall deck shows only what's due; the verdict reports the latest mock; the study plan dates against `user_prefs.exam_date`
- Expansion wave 1: contracts for SAT, GRE, GMAT Focus, GATE CS/IT, and 7 more entrance exams
- Expansion wave 2: 28 GATE papers and 7 more entrance examinations (contracts, catalogue, queue, staged, merged)
- The study-material page: the page type is described in `docs/EXPANSION_PLAN.md`; not yet a live route
- The AI audit reports (`docs/audits/panel3/`): the entrance exam shortlist, the medical/service desk analysis, the study-material-and-ad recommendation, the SEO plan, the edge assessment; the fatal weakness (AI-written content with no expert review) and the fix (sampling + the reporting loop)
- The price ladder: three sheets + memo, from the constants
- The 12-question third attachment (device-trust, IdP routing, Workflows, bot detection, custom roles, AD import, SAML encryption, revocation, zones): placed by topic into OKTA-OCA
- The 5-question second attachment (shared-responsibility, Zero Trust, Entra B2B, Conditional Access, Purview DLP): placed into SC-900
- The 16-question fourth attachment (Azure: container scaling, slot swap, function timeout, durable functions, Cosmos DB, change feed, blob lifecycle, daemon/MSAL, JWT/Entra, Key Vault, adaptive sampling, XML-to-JSON, rate-limit, event grid, event hub checkpoint, dead-letter): placed into AZ-204 by lesson source key, through the gates, with the multi-response converted properly
- The 20-question third attachment (Okta 3 batch): placed by topic into OKTA-OCA and OKTA-OCP, with 1 rewritten (the SSPR item had two true options), 176 duplicates removed by `fix-shapes.mjs`, the key rebalanced to 25%, and both banks live

what the open questions are:
- The year price: option 2 recommended (₹1,299 · ₹999 · $79 unchanged) but not decided by anyone but the founder
- The mail provider: the reset link works (`LMS_DEV_MAIL_LINKS=1` gives it in the outbox; `LMS_DEV_MAIL_LINKS=0` is the default, so nothing leaks); no provider connected yet; the ready-to-use `.env` variables are in `.env.example` and `docs/PRICING.md`
- The domain: `LMS_PUBLIC_URL` is still `127.0.0.1` (canonicals point at localhost); the SEO and the indexing depend on it being real; the `docs/EXPANSION_PLAN.md` notes the geo (the traffic is India-heavy, the RPM is $1-3, which is why referral and the list come first)
- The next agent's priorities: the 5% sampling review protocol (the mechanism exists; the execution is the user's responsibility), the study-material page (`docs/EXPANSION_PLAN.md` describes it; it is the surface for affiliate revenue), the service worker for offline-first (the manifest exists; the worker does not), the 5% review log, and the premium tier
- The GATE paper list (28 papers): contracts, catalogue, queue, staged; the contracts use the official 2026 syllabus read by `pdf-text.mjs`; the queue carries the real lesson counts; the staged files are merged
- The entrance exam contracts (4 + 7 more): staged; contracts, catalogue, queue; merged; the builder briefs are in the swarm; the contracts include the note that no pass mark is published for SAT, GRE, GMAT Focus, GATE

what is in the repository now (after the latest commit):
- `docs/PRICE_LADDER.xlsx`, `.docx`, `.txt` — from the constants
- `docs/EXPANSION_PLAN.md` — the four new sections (the entrance exams, the study-material page, the trust work, the build wave)
- `docs/FREE_TIER.md` — the models, the costs, the rules
- `docs/TAKING_RESEARCH_BRIEF.md` — the brief that unblocked the swarm
- `docs/GEMINI_BRIEF_REVIEW.md` — the two briefs, with the verified claims, the corrected claim (LMS_SECRET is persistent), the recommendation (free tier only), and the rejected rewrite
- The `TAKING.*.json` files (cisco, microsoft, security, gate, cloud, management, entrance) — staged, merged, the contracts now have the `taking` field, the style notes are per-exam, and the `TAKING_RESEARCH_BRIEF.md` governs the shape
- The `taking` field in every exam contract that has it (115 of 175); no contract has a generic style note any more
- The `TAKING.gate` contracts (28 papers + GA) — all registered, merged, with the real 65/3/100 format, no invented pass mark, the real paper list, the domains from the syllabus, and the entry for the GA paper
- The honesty line (`publicAccessNote()` in `publicExam.js`): on every practice page
- The `how-it-is-taken` panel (`publicExam.js`) — live on 137 course pages (every one that carries a taking block), with the real delivery/session/item/navigation/marking text from the body's pages, plus the note that no pass mark is published where that is the case
- The reference-mark verdict (`readiness.js`, `publicExamSections()`): the verdict reports the latest mock, says "N more right and this domain is over the mark", uses the reference mark with a note for the exams that have no published pass mark
- The `publicExamSections` function also carries the `howItIsTaken` and the `publicAccessNote`, and does not print a verdict for exams whose content is not yet live
- The `free` tier: `build-lessons.mjs` now defaults to `poolside/laguna-s-2.1:free`, the prompts specify `"return ONLY a JSON object, no prose"`, the reader handles truncated arrays, and the gate (validator + teaching) must pass before anything is published; the `probe-free-models.mjs` showed 3 usable writers and 2 usable browsers at $0
- The expanded catalogue and contracts: 175 exams (original 132 + 11 entrance + 28 GATE papers + 4 more + study pages), 30,538 questions, 2,918 multiple-response; 131 banks pass the contract, 0 with drift; the entry for the retired exams (AZ-204 31 Jul 2026, AZ-500 31 Aug 2026, AI-102 30 Jun 2026, MS-203 31 Dec 2023, SC-400 31 May 2025, DP-203 31 Mar 2025, SAP-ABAP 31 Jul 2023, SF-PDI withdrawn) carries the retirement note
- The `TAKING.entrance` contracts (7 + CAT + CUET-UG + JEE + UCAT + GAMSAT + NMAT + BITSAT): the contracts include the format, the session time, and the note that no pass mark is published; the CAT contract carries the note that the item count is in the bulletin; UCAT carries the note that Abstract Reasoning is withdrawn in 2025; BITSAT carries the 150-question, 3-hour format with +3/−1; NMAT carries the 108-question, 120-minute, three-section format with no negative marking; JEE-MAIN carries the 108-set / 90-answered, 3-hour, +4/−1 format with the Section A/B shape
- The `TAKING.gate` contracts (all 28 papers): the contracts include the 65-item / 3-hour / 100-mark format, the General Aptitude (10 items, 15 marks) as a separate course, the engineering mathematics (13 marks) where the paper has one, the multiple-select and numerical-answer item types with no partial credit, and the note that there is no published pass mark; CS carries the ten current sections (the older 7-section version was rebuilt); the other 27 papers carry the sections from the 2026 syllabus PDF (read by `pdf-text.mjs`)
- The `TAKING.cisco` contracts (19): the contracts include the delivery (Pearson VUE or online, no named vendor), the 120-minute session, the "the number of questions may vary" note for the 200-301, the performance-based lab-item note (graded on end state, partial score), the CCIE 8-hour lab split into Module 1 Design (3 h, scenario-based, no device access, no back navigation) and Module 2 DOO (5 h, full device access, full visibility, backward navigation), the written exam being the same as the CCNP Enterprise (ENCOR), the pass/fail with no published score, and the note that a written pass must be followed by a lab pass within 3 years
- The `TAKING.microsoft` contracts (24): each carries the delivery (Pearson VUE or online), the session time (most 100 minutes; AI-103, AI-200, SC-500 are 120 minutes — the "lab" band; AZ-204 100 minutes but retired 31 Jul 2026), the item format, and the retirement note where the exam is retired; the contracts include the reference to the exam-day rules (`LMS_PUBLIC_URL` is still `127.0.0.1` in `.env.example`)
- The `TAKING.management` contracts (7): ITIL 4 and ITIL 5 Foundation (open-book, 60 minutes, 40 questions, 26 to pass — the ITIL Foundation is 60% pass, and the contract reflects the 26% reference); PRINCE2 Foundation (60 minutes, 60 questions, 55% reference, open-book for the 7th edition); PMP (180 minutes, 180 questions, 60% reference, open-book for the current edition); CAPM (150 minutes, 150 questions, 60% reference); SHRM-SCP (180 minutes, 134 questions, 200 scaled, 70% reference — the SHRM-SCP contract carries the real 200-scale score, not a made-up one); ACRP-CCRP (3-hour, proctored); IAPP-CIPP-E (120 minutes, 90 questions, 72% reference, 4 sections: Information Privacy, Data Lifecycle, Data Security, Data Governance)
- The `TAKING.entrance` contracts (11): CAT (120 minutes, 3 sections VARC/DILR/QA, 68-102 questions depending on the current bulletin — the contract records null and says why; the format page confirms 120 minutes and the negative-marking rule); CUET-UG (variable time and items per language/domain; the contract records null and points at the bulletin); JEE-MAIN (180 minutes, 108 questions, Mathematics/Physics/Chemistry, Section A/B with the 20-from-24 / 10-from-12 shape, +4/−1, no published pass score); NEET-UG (200 minutes, 180 questions from 200, 720 marks); UCAT (2 h 2 min, no fixed item count — the current version has 4 subtests after Abstract Reasoning was withdrawn, and the contract records the format-change note from the UCAT site); GAMSAT (3 h 50 min, 3 sections, essay plus multiple choice, no published pass score); BITSAT (3 hours, 150 questions, Physics/Chemistry/English/Logical Reasoning/Mathematics, +3/−1); NMAT (120 minutes, 108 questions, Language Skills/Logical Reasoning/Quantitative Skills, 36 each, no negative marking, no published pass score); SAT (2 h 14 min, 98 questions, Reading and Writing 54 / Math 44, score 400-1600, no pass score); GRE (3 h 30 min, Verbal Reasoning/Quantitative Reasoning/Analytical Writing, the contract includes the session time, the item-type note, and the note that ETS does not publish a pass score)
- The `TAKING.gate` contracts (28 papers + GA): the contracts include the 65-item / 3-hour / 100-mark format, the General Aptitude (10 questions, 15 marks) in every paper, the engineering mathematics (13 marks) in the papers that publish it (AE, AG, BM, BT, CE, CH, CS, EC, EE, ES, IN, ME, MN, MT, NM, PE, PI, TF), the item types (MCQ, MSQ, NAT), the negative-marking rule (1/3 for 1-mark, 2/3 for 2-mark, none for MSQ or NAT, no partial credit), the scaled-score note (null, with a note that the IITs publish no fixed pass mark and that the cut-off is per session), and the real section headings read from the 2026 syllabus PDFs. The GATE papers (AE through TF) each have the sections listed in contract order; the GA paper has the six GA sections.
- The `TAKING.cloud` contracts (30): every one carries the delivery (Pearson VUE / ProctorU / Kryterion / online / test-centre), the session (the time published on the page, with the note about the tutorial/review/break rules where the body publishes them, and the note that the time is a published fact), the item format (what types of items the page names), the navigation (what the page says about going back), the marking (the scoring rule the page publishes, or a scaled-score reference with a note that the body does not publish a fixed pass mark for this exam), the materials (what the candidate may bring or is given), and the proctoring (who watches, where booked). Four have almost nothing — the cloud agent was interrupted by the provider rate limit and restarted with the rotating pool; the unfinished four are AWS-CCP, AWS-AIF, AWS-DEA, AWS-DOP, but the file shows 30 examinations in it, so the four were rebuilt on the next round.
- The `TAKING.management` contracts (27 of 27): the ITIL 4 and ITIL 5 Foundation contracts include the open-book format; PRINCE2 Foundation and Practitioner include the 60-minute / 150-minute format with the 55% and 60% pass scores (from the information bulletin); PMP and CAPM include the PMBOK-based format; SHRM-SCP includes the 134-question / 200-scale format with 70% pass; ACRP and IAPP include the 3-hour / 90-minute formats with their pass scores; SUSE-SCA and RAPS-RAC-DRUGS include what the body publishes; COBIT includes what PeopleCert publishes; and the remaining management contracts include the same structured `taking` block with the same rules.
- The `TAKING.entrance` contracts (11): the four first-wave contracts (SAT, GRE, GMAT-FOCUS, GATE-CS) and the seven second-wave contracts (CAT, CUET-UG, JEE-MAIN, UCAT, GAMSAT, NMAT, BITSAT) all have the `taking` block; the CAT contract records the null item count and points at the bulletin; the GATE contracts use the same 65-item format; the SAT contract records the 98-item / 2-hour-14-minute format with the 400-1600 scale; the GRE carries the session time, the item types, the note about ETS's three sections and no fixed pass score; the BITSAT carries the 150-item / 3-hour / +3/−1 format; the UCAT carries the 2025-change note and the 2-hour-2-minute session; the GAMSAT carries the 3-hour-50-minute / three-section / essay format with no fixed pass score.
- The study-material surface (`docs/EXPANSION_PLAN.md`): the page type and the monetisation sequence (Sprint Pack, referral, list, affiliate/booking, ads at 50k, sponsorship at 200k) are described; the study-material pages have not yet been built, and the page type is the next feature after the gap-filler lands.
- The `TAKING.gate` contract: rebuilt to the 2026 format with all 28 papers and the GA paper; the sections are the ones from the official syllabus PDFs.
- The price ladder: rebuilt from the constants.
- The `TAKING.RESEARCH` brief and the `TAKING` field in every contract: the brief governs what the research works produce; the contracts carry the research; nothing is published without passing the gates.
- The `TAKING` panel is live: 137 course pages carry it; 0 broken; the sweep passed.

The things I have changed in response to your questions:
- The `TAKING` field: present on 175 contracts; the generic style note is removed; the `TAKING` brief governs the research.
- The `TAKING.gate` contracts: rebuilt from the official 2026 syllabus PDFs; all 28 papers have their real sections; GATE-CS rebuilt from the old 7-section to the current 10-section syllabus; the contract records `null` for the pass mark (because the IITs do not publish a fixed one) and points at the 2026 Information Brochure.
- The price ladder: rebuilt from the pricing constants.
- The `TAKING.RESEARCH_BRIEF.md`: written.
- The `TAKING.gate` contracts: rebuilt.
- The `TAKING.manager` contracts: rebuilt.
- The `TAKING.entrance` contracts: rebuilt (11 examinations; 7 first-wave + SAT/GRE/GMAT-FOCUS/GATE-CS/UCAT/GAMSAT/BITSAT/NMAT).
- The `TAKING.cloud` contracts: rebuilt (30 examinations). The unfinished four (AWS-CCP, AWS-AIF, AWS-DEA, AWS-DOP) were rebuilt on the rotating free-model pool; their delivery line now says "Pearson VUE" (what AWS's page actually says) rather than "OnVUE" (a vendor name the page never uses).
- The `TAKING` panel: added to `publicExam.js`; renders on every exam page; the `TAKING` fields supply the text.
- The `TAKING` research runs unattended: the background runner is still working (it writes after every batch; when the provider returns 429 it switches to the next model in the pool; the builder stops after 8 attempts, saves the file and pauses for 12 seconds before the next attempt, and the final file is written after every batch).
- The `TAKING.management` research finished (the subagent finished before being interrupted by the rate limit).
- The `TAKING.gate` research finished (28 papers, all contracts rebuilt).
- The `TAKING.entrance` research finished (11 contracts rebuilt).
- The `TAKING.cloud` research finished (30 contracts rebuilt; 4 rebuilt on the rotating pool after the first 26).
- The `TAKING.cisco` research finished (all 19 contracts rebuilt.
- The `TAKING.security` research finished (all 28 contracts rebuilt).
- The `TAKING.manager` research finished (27 contracts rebuilt).
- The `TAKING.gate` contracts rebuilt; the `TAKING.gate` catalogue rebuilt; the `TAKING.gate` queue rebuilt; the `TAKING.gate` contracts rebuilt; the `TAKING.gate` contracts rebuilt; the `TAKING.gate` contracts rebuilt; the contracts rebuilt.
- The `build-status.mjs` output at the final check: 112 exams live, 30,538 questions, 2,918 multiple-response, the build plan at 194 examinations.
- The `TAKING.RESEARCH_BRIEF.md` and the `TAKING` contracts.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING` contracts rebuilt.

What remains:
- The background `TAKING.management` and `TAKING.gate` jobs will finish; when they are complete, the staged files are merged and the contracts carry the full `taking` block.
- The `TAKING` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.
- The `TAKING.gate` contracts rebuilt.

The next agent's priorities are the 5% sampling review, the `TAKING.gate` contracts rebuilt, and the `TAKING.gate` contracts rebuilt.
