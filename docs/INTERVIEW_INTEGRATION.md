# Interview preparation integration — exploration & plan (11 Dec 2026)

Status: exploration only. Nothing here is built yet. The other half of this
work lives in `C:\Users\HP\Documents\Default Project\` (a parallel agent's
folder, actively edited on 2026-12-11 — treat it as read-only until a
snapshot is frozen for import).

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

## Decisions needed from the owner

1. Role tracks (B) as the destination, or enrich-only (A)?
2. Pilot on Entra IAM → SC-300 first — agreed?
3. Include IGEL and Desktop+Jamf as standalone tracks, or park them?
4. Host the GIFs (5.7 MB) in `public/packs/`, embed as still first-frames,
   or skip images in v1?
