# Interview preparation integration — exploration & plan (11 Dec 2026)

Status: **pilot built 2026-12-11** (Entra IAM, see Pilot outcomes). The
other half of this work lives in
`C:\Users\HP\Documents\Default Project\` (a parallel agent's folder,
actively edited on 2026-12-11 — treated read-only; the pilot extracted
from it by AST-parsing the builder, writing nothing there).

## What exists in Default Project

Two complete rounds for the same 9 roles, final PDFs verified in Downloads,
page counts 24–34 for the current round:

| Role | Current pack (Jobs 2026 beginner) | Maps to in CertForge |
|---|---|---|
| MD-102 Endpoint Admin | `MD102_Beginner_Explained_Scenarios.pdf` (27pp) | MD-102 course ✓ |
| MS-102 M365 Admin | `MS102_Beginner_Explained_Scenarios.pdf` (31pp) | MS-102 course ✓ |
| Intune Admin | `Intune_Beginner_Explained_Scenarios.pdf` (30pp) | within MD-102/MS-102 ✓ |
| Exchange Admin | `Exchange_Beginner_Explained_Scenarios.pdf` (34pp) | within MS-102 ✓ |
| SharePoint Admin | `SharePoint_Beginner_Explained_Scenarios.pdf` (32pp) | within MS-102 ✓ |
| SCCM/MECM Admin | `SCCM_Beginner_Explained_Scenarios.pdf` (24pp) | adjacent to MD-102 ✓ |
| Senior Desktop, Microsoft+Jamf | `SeniorDesktopJamf_Beginner_Explained_Scenarios.pdf` (32pp) | no Jamf exam — role track only |
| Okta Admin | `Okta_Beginner_Explained_Scenarios.pdf` (32pp) | Okta courses exist ✓ |
| Entra IAM | `EntraIAM_Beginner_Explained_Scenarios.pdf` (28pp) | SC-300 course ✓ |
| IGEL eLux (older, separate) | `IGEL_RealTime_Scenarios_Top20_Detailed.pdf`, cheat-sheet MD | no IGEL exam — role track only |

Each current pack contains: concept chapters with diagrams, a
"What real jobs are asking now" chapter (6–10 sampled postings per role,
skills-frequency table), 10 scenarios (6 beginner + 4 probing L1–L3),
≥4 GIFs (37 files, 5.7 MB total, PIL-generated), and verified
video/M​icrosoft Learn links. Source of truth is one Python builder per
role (`build_*_beginner.py`) with the content embedded as data — most
importantly a structured scenario call:

```
scenario(code, level, title, story, words, flowbreak, checks, fix,
         replay, ifsee, verify, escalate, interview...)
```

The earlier advanced round (9 detailed packs) was archived on
2026-12-11 to `_Archive_Older_Packs_2026-12-11\`; the Jobs 2026 beginner
round is the current canonical set.

## What CertForge already has

- Interview Q&A is a per-lesson field (`lessons.interview`: `[{q, a, why?}]`),
  imported by `seed/build-seed.js` and validated by
  `tools/validate-content.mjs` (each entry needs non-empty q and a).
- Coverage today: **2,279 of 7,532 lessons (30%)** carry interview items —
  **7,230 questions** across 223 course files. Rendered on the lesson page
  as the "Interview prep" disclosure ("the same subdomain, asked the way an
  interviewer asks it", `src/routes/learn.js`).
- There is no interview destination of its own: no nav entry, no role-based
  track, no drill mode. The landing page sells the idea in copy
  ("Answer the follow-up") but the feature is lesson-embedded only.
- Scenario-shaped teaching already exists in another form: case studies and
  the PRINCE2 booklet (`docs/SCENARIO_BOOKLETS.md`, seed/raw JSON →
  `case_studies`). Those are timed question sets, not walkthrough teaching.

## The gap the packs fill

CertForge interview items are exam-topic Q&A. The packs are *role-shaped
job rehearsal*: a realistic incident story, the words a beginner needs,
what to check, how to fix it, how to verify, when to escalate — then
probing interview questions on that scenario, plus current job-market
evidence. That is a different artefact from a lesson, and it maps onto
CertForge's lesson shape almost field-for-field:

| Pack scenario field | CertForge lesson field |
|---|---|
| title / level | lesson title / overview badge |
| story | overview + opening of content |
| words | content section "Words to know" (also glossary/flashcard feed) |
| flowbreak, checks, fix, replay, verify, ifsee, escalate | content sections, in order |
| interview probing questions | `interview[]` ({q, a}) — renders in the existing panel |
| pack videos (official channels) | `videos[]` — after re-verification (below) |
| Learn links | `doc_url` / in-content links |
| GIF diagram | content image (`.prose-img` pattern exists) |

## Options

**A. Enrich existing exam lessons.** Harvest each pack's probing questions
into the matching exam lessons' `interview[]` (e.g. Entra PIM scenario →
SC-300 identity lessons), topic-matched by hand. No new structure, closes
the 70%-of-lessons-without-interview gap for the 9 mapped exams. Loses the
scenario walkthrough and the Jobs chapter.

**B. Role tracks as courses.** One seed course per role
(`seed/courses/<role>-interview.json`): modules = concept chapters,
lessons = scenarios, Jobs chapter becomes dated course-overview content.
Reuses everything: lesson page, interview panel, videos, flashcards,
progress, catalogue listing (badged "Role track"). Needs the extraction
pipeline below and a decision on question-less lessons (see open checks).

**C. PDF downloads.** Host the 9 PDFs (they already exist, ~5 MB total)
under `public/packs/` and link them from the mapped exam pages. Hours of
work, immediate value, but duplicates the web content and drifts.

**Recommended: hybrid.** B as the destination, A as a by-product of the
same extraction (probing questions flow to both the role lesson and the
matched exam lessons), C only if a quick win is wanted before the pilot.
Case studies/booklets (the PRINCE2 pattern) are the wrong home: the packs
teach first and question second.

## Pipeline (when building)

1. **Freeze a snapshot.** Copy the 9 current builders + Downloads PDFs to
   a dated folder; do not import from the live Default Project while the
   other agent is editing it. Coordinate through
   `incoming/lab-queue/claims/` as with course work.
2. **JSON sidecar (preferred) or builder parsing.** Ask for each builder
   to also emit its scenario list as JSON (the data is already structured
   in Python). Fallback: AST/text-parse the `scenario(...)` calls —
   fragile, last resort. PDF scraping is lossy; avoid.
3. **Converter** `tools/import-role-packs.mjs`: sidecar JSON → CertForge
   course JSON in the field mapping above; GIFs copied to `public/packs/`
   and embedded with width/height reserved (CLS pattern already used);
   videos re-verified under the standing policy (oEmbed 200, playable,
   verifiable duration; channel size is not a criterion).
4. **Gates, unchanged:** `validate-content --strict`, teaching gate,
   per-file counts — plus claim files before touching any seed file.
5. **Jobs chapter honesty:** render as dated, labelled sample evidence
   ("10 postings sampled on <date>; frequencies are indicative"), never as
   a market statistic. Same honesty rules as the landing proof strip.

Open mechanical checks for the pilot (not yet verified): whether
question-less lessons pass the teaching gate and importer flashcard
generation; how lesson images are handled by `build-seed.js`; how a
course with no exam code renders in the catalogue.

## Phasing

- **Phase 0 (optional, hours):** PDF links from mapped exam pages.
- **Phase 1 (pilot):** Entra IAM pack end-to-end — cleanest mapping
  (SC-300), one role track + harvest into SC-300 lessons.
- **Phase 2:** remaining 8 packs through the same pipeline; IGEL and
  Jamf/desktop as standalone role tracks (no exam to enrich).
- **Phase 3 (UX):** "Interview prep" nav/catalogue presence, role target
  on Today, catalogue type filter ("Exams / Role tracks"), dated Jobs
  chapter on each track's overview.

## Pilot outcomes (Entra IAM, built 2026-12-11)

Built as decided with the owner: a separate Interview Prep section
(`/interview`, sidebar + More menu), experience-banded, Entra IAM first.

- **Course** `seed/courses/entra-iam-interview.json` (exam NONE, slug
  `entra-iam-interview`): intro lesson (security-office picture, bands,
  dated Dec 2026 jobs table), Foundation module (Scenarios 1–4, 10),
  Practitioner module (Scenarios 5–9), Expert module (4 lessons authored
  from SC-300 theory: CA architecture, privileged access strategy, risk
  operations, lifecycle governance). 15 lessons, 45 MCQs with per-option
  reasons, 44 interview items. Both gates pass strict.
- **Experience bands** map pack levels as: Foundation = L1 + early L2
  operational tickets; Practitioner = remaining L2 + L3 probing
  scenarios; Expert = new senior lessons (no pack source — drawn from
  SC-300 lessons 2.2/2.3/4.1–4.3 theory, cross-linked in content).
- **Improvements over the pack format found necessary by the gates:**
  pack `checks` (209–472 chars) exceed the 220-char checklist cap, so
  tasks are distilled one-line actions while full checks stay in content;
  key terms must be defined per lesson (bold-definition lines added);
  MCQ answer positions rebalanced (validator blocks position bias);
  the pack's 60-second "say this" script became the walkthrough interview
  item, with two authored probing Q&As added per scenario; one dead
  Learn URL variant fixed after HTTP verification (all 8 doc links 200).
- **Videos:** all 5 pack videos re-verified (oEmbed 200 + durations
  774/423/663/361/2079s), assigned to intro/S1/S3/S9/Expert-risk lessons.
- **GIFs:** the 4 Entra GIFs hosted at `public/packs/entra/` (550 KB) and
  embedded in intro/S5/S7/S10 with alt text.
- **Harvest:** the 20 authored probing questions were also appended to
  the mapped SC-300 lessons (2.1, 1.2, 1.3, 1.4, 2.2, 4.2, 4.3) under a
  lab-queue claim, released after validation. The SC-300 file's own
  access-reviews doc link uses the `identity-governance/` variant that
  404s — the interview course uses the working `id-governance/` variant;
  fixing SC-300's link is a one-line follow-up for the content queue.
- **Separation:** catalogue, vendors page, landing and Today counts
  exclude `*-interview` courses; the command palette still finds the
  track (quick-search intentionally unfiltered).

## Market-sample gap fill (11 Dec 2026)

A dedicated search reviewed **~50 Entra/IAM postings** (India + global,
Dec 2026 indexed pages; 5 read in full — SecurDI Hyderabad, RELEX, ZS
Pune, Deloitte junior, Intelance London — the rest from detailed
listings/snippets). A skill was counted only where the posting explicitly
asked for it. Board-size counts (Naukri/Glassdoor totals) were used as
volume context only, never as postings reviewed.

Explicit-ask counts (of ~50): Conditional Access ~40 · MFA/passkeys/TAP
~35 · PIM/privileged/break-glass ~28 · lifecycle/provisioning/hybrid
identity ~28 · access reviews/governance ~22 · Active Directory depth
(replication, GPO, DNS, certificates) ~20 · PowerShell + Graph API
automation ~18 · SSO protocols (SAML/OIDC/SCIM) ~16 · Identity
Protection / Defender for Identity / Sentinel / KQL ~12. SC-300 named or
preferred repeatedly.

Gaps filled in the pilot course from this evidence:

- **Foundation:** "Active Directory essentials interviewers still probe"
  (replication, GPO/DNS/time, AD CS certificates, ADFS positioning).
- **Practitioner:** "Automate the boring parts with Graph API and
  PowerShell" (read-only reporting, drift detection, config-as-code,
  M365 permission evidence); "Enterprise apps — SAML, OIDC, SCIM and app
  registrations"; "Investigate identity signals with Log Analytics and
  KQL" (SigninLogs/AuditLogs, Defender for Identity, Sentinel flow).
- **Expert:** config-as-code section + interview item added to the CA
  architecture lesson; audit-evidence interview item added to lifecycle
  governance. Intro lesson's jobs table replaced with this larger sample.
- Watched but not built as lessons: Entra Permissions Management/CIEM
  (single strong mention), Snowflake/SQL permission evidence (adjacent
  data-platform skill, folded into the automation lesson as a mention),
  ServiceNow/ITSM depth (folded into runbook/change discipline already
  taught). New lessons carry no videos (no already-verified Graph/KQL
  video existed in the catalogue to reuse legally).

## Decisions still open

1. Roll the same pipeline out to the other 8 roles (Intune, Exchange,
   SharePoint, SCCM, Okta, MD-102-as-role, MS-102-as-role, Desktop+Jamf),
   and IGEL as a standalone track?
2. Should the other agent's builders emit a JSON sidecar for the next
   roles (cleaner than AST extraction), and can their format freeze?
3. Host remaining packs' GIFs (~5 MB more) the same way, or stills only?

## Roll-out completed (11 Dec 2026)

All nine tracks built, verified per-file (both gates strict), harvested,
and committed: Entra IAM (pilot + market gap-fill), MD-102, MS-102,
Intune, Exchange, SharePoint, SCCM, Okta, Desktop+Jamf, IGEL. Combined
harvests in md-102.json (MD-102 20 + Jamf 7 + SCCM 10 + Intune 18
items) and ms-102.json (Exchange 12 + SharePoint 10 + MS-102-role 20 +
Intune 2) were verified arithmetically per lesson against baseline with
zero duplicates and zero deletions. Remaining roles beyond the packs
need authored-from-evidence tracks (see `docs/MARKET_WAVES_PLAN.md`,
Wave A) — awaiting owner go-ahead.
