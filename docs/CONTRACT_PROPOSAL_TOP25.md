# Contract proposal — the 15 pending top-25 additions (REVIEW COPY, 2026-10-28)

**File:** `seed/raw/EXAM_CONTRACTS.proposal-top25.json` — a review artifact only.
**The operator-owned `seed/raw/EXAM_CONTRACTS.json` was NOT touched.** Nothing may be
merged from this proposal or registered without the operator's explicit approval.

All 15 entries follow the existing schema exactly (175-key file, AZ-900/CCNA shape):
`vendor, examUrl, logistics{items,minutes,passMark,scale,itemTypes}, domains[{name,weight}],
style{scenarioShare,promptChars,explanationChars,reasonChars,notes}, notes,
taking{delivery,session,items,navigation,marking,materials,proctor,note}, sources, checkedAt`.
`checkedAt` = 2026-10-28. All numeric style bands are null (no vendor in this set publishes
sample items or length data anonymously), mirroring the CCNA precedent. Microsoft boilerplate
sentences are reused **verbatim** from the operator's own verified AZ-900 entry so wording
states identically on every copy surface.

## At a glance (15 entries)

| Key | Vendor | View | minutes | items | passMark/scale | Domains source |
|---|---|---|---|---|---|---|
| AI-900 | Microsoft | Fundamental | 45 | null | 700/1000 | catalogue (study guide) |
| AZ-400 | Microsoft | Expert | 100 | null | 700/1000 | catalogue (study guide) |
| AZ-700 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| DP-700 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| DP-420 | Microsoft | Specialty | 100 | null | 700/1000 | catalogue (study guide) |
| DP-600 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| AZ-140 | Microsoft | Specialty | 100 | null | 700/1000 | catalogue (study guide) |
| AZ-800 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| AZ-801 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| PL-400 | Microsoft | Associate | 100 | null | 700/1000 | catalogue (study guide) |
| DA0-002 | CompTIA | Associate | 90 | 90 (max) | 675/900 | certification page |
| DCA | Docker | Associate | 90 | 55 (13 MC + 42 DOMC) | null (not published) | catalogue + Mirantis study guide |
| NCA-GENL | NVIDIA | Associate | 60 | null (50-60 band) | null (pass/fail) | **corrected, NVIDIA page** |
| GH-300 | GitHub | Intermediate | 100 | null | 700/1000 | **corrected, GH-300 study guide** |
| GH-900 | GitHub | Beginner | 100 | null | 700/1000 | catalogue (study guide) |

## Vendor facts newly pinned today (page-sourced)

- **Microsoft duration table**: Fundamentals 45 min exam / 65 seat; role-based Associate+
  without labs 100/120, "that may contain labs" 120/140 — and Microsoft publishes no list of
  which exams have labs, so all nine role-based entries carry 100 flat with the caveat stated.
- **GH-300**: study guide pins "Skills measured as of August 7, 2026" — six domains with
  ranges. Cert page: "You will have 100 minutes to complete this assessment", proctored,
  24-hour retake, 2-year validity (GitHub cert, transitioning to MS recertification),
  pass ≥ 700 via the scoring link.
- **GH-900**: cert page: "You will have 100 minutes to complete this assessment"; languages
  En/Es/Pt-BR/Ko/Ja; 24-hour retake; **does not require renewal**; sandbox
  GHCertDemo.starttest.com.
- **DA0-002**: CompTIA page prints everything: V2 code DA0-002, launch 2025-10-14, max 90
  questions (MC + performance-based), 90 minutes, 675 on 100–900, English + Japanese.
- **DCA**: Mirantis page prints "13 multiple choice and 42 discrete option multiple choice
  (DOMC) questions in 90 minutes", remotely proctored, English, US$199/€200, results
  immediately; passing score officially unpublished ("Docker does not publish exam passing
  scores"); 2-year validity; 14-day retake; start window ±15 min or no-show.
- **NCA-GENL**: NVIDIA page: 1 hour, $125, 50–60 MC, English, 2-year validity, pass/fail with
  no published cut score; the page's exam-prep section prints the true blueprint weights.

## Flagged for the operator (things this proposal corrects or that need a parallel fix)

1. **NCA-GENL catalogue domains are stale.** The catalogue row lists "LLM Concepts 34 / Data
   preparation 14 / Model architecture and optimization 18 / Deployment and inference 20 /
   Evaluation and improvement 14". NVIDIA's live blueprint (printed on the certification page)
   is **Core Machine Learning and AI Knowledge 30% / Data Analysis 14% / Experimentation 22% /
   Software Development 24% / Trustworthy AI 10%**. The proposal carries the corrected set;
   `MICROSOFT_EXAM_CATALOG.json` row should be refreshed by the operator on acceptance. The
   existing NCA-GENL partial bank (65 Q) was built against the old domain set and will need a
   domain-map audit if this contract is accepted.
2. **GH-300 catalogue domains are stale.** The row carries three domains with null weights and
   its own "confirm before build" warning. The study guide now pins six domains (15-20% /
   25-30% / 10-15% ×4, as of Aug 7 2026). Proposal carries the corrected set; catalogue row
   should be refreshed on acceptance.
3. **Pages that 404'd under the standard slug**: `/credentials/exams/gh-300/` does not exist;
   the GH exams live under `/credentials/certifications/github-copilot/` and
   `/credentials/certifications/github-foundations/` (used as `examUrl` accordingly). The ten
   Microsoft `examUrl`s use the `/credentials/certifications/<code>/` pattern (as the
   operator's AZ-900 entry does); their `sources.examPage` uses the
   `/credentials/exams/<code>/` slug — spot-check those load when wiring.
4. **CompTIA delivery channel**: the Data+ page prints exam facts but not the delivery
   vendor. The proposal describes Pearson VUE as CompTIA's customary channel and flags it
   as a working assumption, not a quote. Adjust if the operator knows otherwise.
5. **Two exams on death watch** (both carried inside the proposals, never hidden):
   **PL-400** registration closed 2026-10-16, last test day 2026-10-30 (successor AB-400
   already open); **AZ-400** retires 2027-02-01 (successor AZ-401, GA planned Dec 2026).
   If the operator prefers to contract the successors instead of the dying codes, the
   PL-400 contract is best skipped altogether.
6. **AI-900 currency**: the catalogue flags AI-900 as superseded by MS-AI-901 (Azure and AI
   Fundamentals); the contract is written against the live AI-900 study guide. Same decision
   space as PL-400: contract current code or wait for MS-AI-901 exposure.

## After approval (each step still needs the operator's go)

1. Operator merges chosen entries into `seed/raw/EXAM_CONTRACTS.json` (I can apply the merge
   on request).
2. Catalogue refreshes for NCA-GENL/GH-300 domains (+ optional `registered: true` flips).
3. `node tools/register-missing-exams.mjs` re-registers the contract-backed rows en masse.
4. Only then: resume building (DP-600 at 94/150 and DCA at 111/150 are closest to done;
   GH-300/GH-900/NCA-GENL partials need re-audit against the corrected blueprints above).
