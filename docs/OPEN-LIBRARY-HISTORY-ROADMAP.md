# The Open Library — History expansion: plan to complete World History and every country's history

Status: **Wave A shipped 2026-11-13**. This document is the working plan to finish the job — honest about scale, specific about sequencing, and reusable as a checklist for future articles.

## What is live today (the honest count)

| # | Article | source_key | Video (verified) |
|---|---|---|---|
| 1 | A Brief History of the World | `explore:world-history` | CrashCourse World History #1 — The Agricultural Revolution (Yocja_N5s1I) |
| 2 | A Brief History of the United States | `explore:united-states-history` | CrashCourse US History #1 (6E9WU9TGrec) |
| 3 | A Brief History of China | `explore:history-of-china` | CrashCourse World History #7 (ylWORyToTo4) |
| 4 | A Brief History of India | `explore:history-of-india` | CrashCourse World History #6 (8Nn5uqE3C9w) |
| 5 | A Brief History of Egypt | `explore:history-of-egypt` | CrashCourse World History #4 (Z3Wvw6BivVI) |
| 6 | A Brief History of Russia | `explore:history-of-russia` | CrashCourse World History #20 (etmRI2_9Q_A) |
| 7 | A Brief History of Brazil | `explore:history-of-brazil` | CrashCourse World History #31 (ZBw35Ze3bg8) |
| 8 | A Brief History of France | `explore:history-of-france` | CrashCourse World History #29 (lTTvKwCylFY) |
| 9 | A Brief History of Japan | `explore:history-of-japan` | CrashCourse World History #34 (Nosq94oCl_M) |
| 10 | A Brief History of Germany | `explore:history-of-germany` | CrashCourse European History #27 (KSjDe9_jZk8) |
| 11 | A Brief History of the United Kingdom | `explore:history-of-united-kingdom` | CrashCourse European History — The Industrial Revolution (zjK7PWmRRyg) |

Plus the pre-history Open Library subjects (internet, ML, photosynthesis, computers, rockets, sleep, jazz, money). **152 original questions total, strict-validator green, 121/121 smoke, 15/15 security.**

Every article carries: original prose (~900–1,200 words), one Commons figure with author/license attribution, a verified YouTube walkthrough, 5 hands-on tasks, a lab, 2 interview-style prompts, 8 original quiz items.

## Honest scale of "complete"

"Complete world history + all ~195 countries" is not a single deliverable; it is a phased editorial program. Each country article is roughly one person-day of research + writing + verification + publishing. The plan below sequences by **reader interest and educational value**, not alphabetical order.

## Phase A — shipped (2026-11-13)
World History spine + the 10 countries with the largest global search interest.

## Phase B — top ~30 by interest (target: next expansion wave)
Nigeria, Mexico, Argentina, Canada, Australia, Indonesia, Pakistan, Bangladesh, Turkey, Spain, Italy, Poland, Netherlands, Sweden, Ukraine, South Africa, Kenya, Vietnam, South Korea, Iran, Saudi Arabia, Israel, Thailand, Philippines, Colombia, Venezuela, Ethiopia, Ghana, Algeria, Morocco.

Per country, the same unit pattern (verify video → verify figure → author → validate → apply → verify → record). Suggested per-article video sources that are reliable:
- CrashCourse World History / European History / US History playlists (verified episode IDs)
- Extra History (checked), CrashCourse series siblings, PBS, Smithsonian, BBC
- **Never invent IDs**; every video must be confirmed via web search before embedding, and the title/channel must match on the live page.

Suggested figures (Commons, all with license metadata confirmed before use):
- Portland world map (PD), Lascaux (CC BY-SA), Taj Mahal (CC BY-SA 4.0), Great Wall (CC BY-SA 3.0), Cristo Redentor (CC BY-SA 4.0), Durandelle Eiffel (PD Getty), Hokusai (PD), Brandenburg Quadriga (CC BY-SA 2.5), Westminster (CC BY-SA 2.5) — already used in Phase A.
- Next candidates: Great Mosque of Djenné (CC BY-SA), Chichén Itzá (CC BY-SA), Machu Picchu (PD), Angkor Wat (CC BY-SA), Hagia Sophia (CC BY-SA), Christ the Redeemer (used), Table Mountain (CC BY-SA), Sydney Opera House (CC BY-SA).

## Phase C — remaining ~160 countries
Delivered in waves of ~10, same pattern, grouped by region:
- **West & Central Europe**: Austria, Switzerland, Belgium, Denmark, Finland, Norway, Portugal, Greece, Ireland, Czechia, Hungary, Romania, Slovakia, Slovenia, Croatia, Bulgaria, Lithuania, Latvia, Estonia, Luxembourg, Malta, Cyprus, Iceland, Andorra, Monaco, Liechtenstein, San Marino, Vatican.
- **Middle East & North Africa**: Egypt (done), Algeria, Tunisia, Libya, Morocco, Lebanon, Jordan, Syria, Iraq, Iran, Yemen, Oman, Qatar, Bahrain, Kuwait, UAE.
- **Sub-Saharan Africa**: Nigeria, Kenya, South Africa, Ethiopia, Ghana, Tanzania, Uganda, Senegal, Côte d'Ivoire, Angola, Zambia, Zimbabwe, Mozambique, Madagascar, Mauritius, Namibia, Botswana, Rwanda, Malawi, Congo, Sudan, Somalia, Mali.
- **Asia-Pacific**: India (done), China (done), Japan (done), Indonesia, Pakistan, Bangladesh, Vietnam, Korea, Thailand, Philippines, Malaysia, Singapore, Sri Lanka, Nepal, Myanmar, Cambodia, Laos, Mongolia, Kazakhstan, Uzbekistan, Georgia, Armenia, Azerbaijan, Hong Kong, Taiwan.
- **Americas**: US (done), Brazil (done), Canada, Mexico, Argentina, Colombia, Peru, Venezuela, Chile, Ecuador, Cuba, Puerto Rico, Uruguay, Paraguay, Bolivia, Panama, Costa Rica, Guatemala, Honduras, Nicaragua, El Salvador, Dominican Republic, Jamaica, Trinidad & Tobago.
- **Oceania**: Australia, New Zealand, Fiji, Papua New Guinea, Samoa, Tonga, Vanuatu, Solomon Islands.
- **Small states & territories**: every remaining UN member.

Phase C will likely ship 5–10 articles per week without a full editorial pass on each — acceptable because the template, questions and validation gate are uniform.

## Phase D — quality ceilings and follow-through
1. **Regional spines**: A Brief History of Asia, Africa, Europe, the Americas, Oceania (like World History but continental) — each is one article, not a book.
2. **Historiography capsule per country**: one paragraph on what makes the country's founding documents or story unusual (e.g., Japan's unbroken imperial line, Brazil's peaceful 1822).
3. **i18n**: article titles and summaries in Spanish/French/Portuguese/Hindi/Chinese after English coverage is ≥ 50 countries — large but mechanical.
4. **Reader analytics**: top 20 articles by signed-in quiz attempts; prioritize unfinished Phase B/C countries by demand, not by editorial whim.

## Article authoring checklist (copy-paste for every new country)

1. **Research** — open two reliable overviews (Britannica / Wikipedia / Library of Congress / Met Museum). Write from those; do not write from memory alone.
2. **Timeline** — build the 6–9 era timeline locally first; if you can't fit it on one page, the article is not ready.
3. **Video** — find a verified YouTube ID via web search (CrashCourse preferred). Confirm title/channel on the live page; never invent an ID; record actual duration only when the source shows it (otherwise leave `duration` out — the UI renders title/channel only).
4. **Figure** — Commons search → `imageinfo` with `iiprop=url|extmetadata` → confirm license (prefer PD/CC BY/CC BY-SA) → copy upload.wikimedia.org URL **untracked** → write the credit line with author + license.
5. **Write** — House style: `## Who this is for`, then 3–6 named sections, `![figure]`, `## Further reading` with verified links. Keep every fact defensible.
6. **Tasks** — 5 genuinely performable tasks (no "watch the video" tasks alone).
7. **Lab** — one real, doable activity (paper, pencil, notes, maps, museum of your own making). Always works offline.
8. **Quiz** — 8 original questions; 2 per difficulty 1–4; 4 options each; `correct` spread evenly (the rebalance tool will fix positions anyway); `optionReasons` for every option; `difficulty` integers 1–5.
9. **Validate** — `node tools/validate-content.mjs --strict seed/courses/open-library.json` must pass. Then `node tools/rebalance-answers.mjs --write --only=open-library`.
10. **Apply** — `node tools/apply-course-file.mjs --file=seed/courses/open-library.json --db --write` (never edits the DB directly). Sync any question text that changed since the DB merged (match by prompt) if doing an option-level fix after the fact.
11. **Verify** — restart LMS, curl each new `/explore/<slug>` for 200, Playwright screenshot + `naturalWidth` check on figures + iframe count, confirm figure attribution renders.
12. **Record** — update README article list, `docs/audits/2X_IMPROVEMENT_PLAN.md`, and this roadmap's shipped table.

## Known limitations and house rules
- Articles are **original** CertForge prose; no Wikipedia text is copied.
- Figures must carry **visible** author + license attribution on the article — never an image without a credit line.
- The quiz gate requires the Open Library to be a `NONE`-exam course; do not attach exam codes to articles.
- World History is a **spine**, not a survey — it cannot cover every battle. Each article ends in `Further reading` with honest pointers to deeper sources.
- Country articles cover the **skeleton**: founding → defining trauma/miracle → modern paradox. Anything longer belongs in an exam-prep track, not The Open Library.

## Acceptance for calling this "complete"
Phase A + B + C shipped; each article passes the checklist above; the roadmap file is updated with shipped dates and counts; `validate-content --strict`, `smoke`, `security` all green; and a public `/explore` index lists every country alphabetically with status live.
