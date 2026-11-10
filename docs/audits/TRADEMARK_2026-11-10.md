# Trademark / endorsement review — 2026-11-10

**Scope:** CertForge's use of third-party names, marks and materials across the repo,
the live pages, seeds and templates.
**This is not legal advice.** It is a structured desk review of *how* marks are used
here, what the plausible risks are, and what a trademark attorney should settle.
Nothing below is a legal opinion; it is a factual inventory with risk ratings.

**Method:** grep over `src/`, `public/`, `seed/courses/` for vendor names, certification
titles, logos (`<img>` sources: only avatars + own icons — **no vendor artwork anywhere**),
disclaimers, endorsement language, and comparative-marketing claims; read the footer,
certificate, pricing comparison table, landing, OG meta and course library titles.
Live site re-checked after the fixes in section 4 (footer disclaimer verified in the
served HTML; 121/121 smoke, 15/15 security).

---

## 0. Verdict in one paragraph

**Nothing we do is obviously unlawful territory, but the posture depends on one claim we
can defend exactly one way: everything CertForge publishes is *original, unofficial prep
for someone else's exam*.** The two real problems found were (a) a footer that said "built
on the vendors' own published blueprints" without naming the wall between us and them —
fixed with a global independence disclaimer; (b) three marketing claims that over-promised
("Cryptographically Verified", "Valid for employer verification", "Stolen Exam Keys" naming
a competitor, "zero NDA violation or cert revocation risk") — fixed. The certification
names in our 221 course titles are **descriptively nominative** (we prepare you for the
vendor's exam; we do not claim to *be* the vendor). That use is generally lawful when not
accompanied by endorsement implication. The residual risk sits in (i) the absence of a
site-wide disclaimer before this pass, (ii) "100% original … revocation risk" language (now
corrected), and (iii) medical/pre-med marks where AAMC/NCSBN are aggressive — owner decision
whether to keep those tracks.

## 1. What is actually fine (and why), verified

**A. Course titles using the exam name descriptively** — e.g.
`AZ-104: Microsoft Certified: Azure Administrator Associate` (`seed/courses/az-104.json`),
`EX294: Red Hat Certified Engineer (RHCE)` (`seed/courses/rhce.json`),
`CompTIA Security+ (SY0-701)` (`seed/courses/ct-sec-plus.json`).
This is amount-of-mark-necessary nominative use: the learner is buying prep *for that
exam*, and the name cannot be avoided without confusing them. **Condition that must hold
everywhere: no implication of affiliation/endorsement.** That now holds via three
independent layers: the global footer (added), the in-flow `honestLine()` on
practice/quiz pages (`src/components.js:12`), and the certificate's own note
(`src/routes/readiness.js`, "not issued by the certification vendor … not a credential").

**B. No vendor logos, badges, or imagery anywhere.** Verified: `<img>` sources are user
avatars and our own `icon-192/512.png`; no vendor-palette-mimicking certificate artwork
(the "CertForge readiness certificate" is deliberately a *record*, styled as our own).

**C. No claim to be an "official", "authorized", or "accredited" provider** anywhere in
`src/`. The word "official" appears only for vendor docs ("Microsoft Learn"), for
booking *links to the official registration page* (correct — it's their site), and inside
two YouTube video titles that belong to the uploader (`seed/courses/itil*-fdn.json`,
`isc2-cc.json`) — attribution, not endorsement claims by us.

**D. Content is written from published blueprints, not from the exams.** 33,280 questions,
all authored; `option_reasons` original; video links are public YouTube with channel
credit; booking URLs in `src/booking.js:205-216` point at vendor-owned registration pages.

**E. The certificates are disclaimed** — "records a practice mock on CertForge. It is not
issued by the certification vendor, it is not a credential" (both certificate renders,
`readiness.js` inline + shareable route).

## 2. What was risky, and what was changed 2026-11-10

| # | Finding (file:line before fix) | Why it's a problem | Fix applied |
|---|---|---|---|
| 1 | Global footer had no IP disclaimer (`src/views.js:305`) while *every* page carries vendor marks in nav/titles/footers | Nominative use without "no affiliation" notice anywhere is the classic "implied endorsement" trap | Footer now carries: "CertForge is an independent preparation product. It is not affiliated with, endorsed by, approved by, or sponsored by Microsoft, Amazon Web Services, Cisco, Google, CompTIA, ISACA, ISC2, Red Hat, CNCF, Axelos / PeopleCert, PMI, Oracle, SAP, Salesforce, ServiceNow, Snowflake, Databricks, the College Board, AAMC, NCSBN or any other examining body. Exam names and codes belong to their respective owners. All CertForge material is original and unofficial." (`.site-footer-legal`, verified served) |
| 2 | Certificate: **"🛡️ Cryptographically Verified Readiness Record"** and "Valid for employer and B2B candidate skills verification" (`readiness.js` printable + `/c/:token`) | "Cryptographically verified" over-states a random token lookup; "Valid for employer…" claims third-party acceptance no such document has — deception-by-implication | Now reads: "CertForge-verified readiness record… An employer can check this link to see that the mock attempt happened on CertForge… It is a record of a practice mock, nothing more." No cryptographic claim, no employer acceptance claim |
| 3 | Pricing comparison table: "Braindump Sites (e.g. ExamTopics)" … **"✕ Stolen Exam Keys"** (`pricing.js:320,328`) | Naming a live competitor and calling its material "stolen" is unfair-competition / arguably defamation territory even if generally true of the *category* | Competitor column now "Exam-dump sites"; the cell describes the category's typical failure ("Leaked exam material — breaks the vendor's candidate agreement"), no company named |
| 4 | Pricing table: "zero NDA violation or cert revocation risk" (`pricing.js:327`) | Absolute guarantee about vendor enforcement we cannot make; an unverifiable promise, and it implies the vendor *would* revoke certs over dump use — unquantified scare claim | Now: "Authored from published blueprints; no third-party exam material in our bank." |
| 5 | "Certification names" in course titles throughout (66 of 221 carry vendor marks verbatim, e.g. `github.com/…/pl-400.json` titles "Microsoft Certified: …") | 66 verbatim-marks titles is exactly the amount you'd expect a prep site to have, but each is a use that requires the "independent, unaffiliated" posture — now backed by the footer disclaimer | Kept; softened nothing; monitor if the footer or honest line are ever removed or A/B-tested away |
| 6 | OG/SEO descriptions name vendors + "Microsoft Certified" style titles ride along in every social share (`/catalog`, `pageMeta`, sitemap `seo.js`) | Same nominative logic; but crawlers' previews should carry the disclaimer context, which the footer now covers on-page | No change needed beyond footer (meta description text unchanged) |

## 3. Risk inventory by vendor (desk review, not legal advice)

| Mark owner | Marks we use | Nominative-OK? | Special notes |
|---|---|---|---|
| Microsoft | SC-300, AZ-104, …; "Microsoft Certified: Azure Administrator Associate", "Microsoft 365", "Microsoft Learn" | Yes, descriptively | Microsoft's trademark policy permits describing compatibility/prep; keep global disclaimer; never use the logo. Our link targets are Learn — fine |
| Amazon Web Services | "AWS Certified …" | Yes, descriptively | Same pattern; "AWS Certified Cloud Practitioner" in a title = describing the target exam, not claiming certification |
| Cisco | "CCNA 200-301", "CCNP", "CCIE", "Cisco Certified …" | Yes, descriptively | Cisco brand guidelines: no logos; we have none |
| CompTIA | "CompTIA Security+", "A+", "Network+", "CySA+", "SecurityX" | Yes, descriptively | CompTIA distinguishes "CertMaster"/practice products; we never call our product "CertMaster"; disclaimer added |
| ISACA | "CISA", "CISM", "CRISC" | Yes, descriptively | Straightforward |
| ISC2 | "CISSP", "CCSP", "CC", "CSSLP" | Yes, descriptively | ISC2 actively polices dumps; our original-bank position is aligned — say so, as we now do |
| Red Hat | "EX294", "RHCE", "RHCSA" | Yes, descriptively | Fine |
| CNCF | "CKA", "CKAD", "CKS", "Kubernetes" | Yes, descriptively | "Kubernetes" is a CNCF mark; descriptive use is fine; no swirl logo present |
| Axelos / PeopleCert | "ITIL", "PRINCE2" (slugs `itil5-fdn`, `prince2-foundation`) | Yes, descriptively | Axelos/PeopleCert have historically been aggressive about "ITIL®" styling; continue never claiming "®"; keep disclaimer |
| PMI | "PMP", "CAPM" | Yes, descriptively | Same pattern |
| Oracle | "1Z0-071", "Oracle Cloud…" | Yes | Fine |
| SAP | "SAP-ACT", "SAP S/4HANA" | Yes | Fine |
| Salesforce / ServiceNow / Snowflake / Databricks | slug + code forms | Yes | Fine |
| CompTIA / Microsoft / Google (GATE, CAT, JEE, etc.) | national entrance exam names | Yes, descriptively | See below for pre-med |
| **AAMC (MCAT)**, **NBME/FSMB (USMLE)**, **NCSBN (NCLEX)** | `mcat`, `usmle-step-1`, `nclex-rn` | **Highest vigilance** | These owners actively oppose unsanctioned prep products. Nominative prep-market use is common, but enforcement appetite is higher; combined with our free tier they may view us as a competitor of licensed guides. ⚑Owner decision whether to keep these tracks, soften copy, or drop them |
| College Board (SAT), GMAC (GMAT Focus), LSAC (LSAT), ATI (TEAS) | track slugs | Yes, descriptively | Watch vendor-specific rules; none prohibit prep by name |
| Cisco / Microsoft / Red Hat *"authorised training partner"* badges | none — we claim none | n/a | Do not add any "CertForge — official partner" claim without a signed agreement |

## 4. What was NOT changed (flagged, not applied — ⚑Owner / counsel)

1. **The medical/pre-med block** (`mcat`, `usmle-step-1`, `nclex-rn`, `nclex-pn`, `teas`,
   `gate-*`, `neet-ug`, `ap-biology`, etc.): the NCLEX/MCAT/USMLE owners are the
   fiercest-enforcement marks in the catalog. Keeping these is a business risk decision,
   not a copy defect. Options: keep + strong disclaimers, keep metaphorically
   reworded ("licensure exam prep"), or drop the tracks.
2. **Trademark styling typography.** We use plain text ("PMP", "ITIL", "CCNA") — the
   correct, un-®-claiming choice. Every vendor-specific style rule (e.g. "ITIL®",
   "Cisco® IOS XE®") is copy we'd need counsel on if we ever want to use "®" deliberately;
   we should keep them plain forever.
3. **Bottom-of-page "official booking links" wording on /book** (`book.js:223`). "Official
   booking links" is descriptive of *the vendor's* registration pages and clearly enough
   labelled; leave as is unless you want belt-and-braces ("vendor-owned booking page").
4. **`.site-footer-legal` width on mobile** — verify it doesn't crowd the fixed bottom nav
   on small screens (it renders above the footer, below the page — no overlap; eyeballed).
5. **FAQ / Terms page.** There is no public "Terms of use & trademark notice" page; the
   honest line covers practice pages, the footer covers everything. Strongly consider a
   one-page `/legal/trademarks` naming each owner and stating non-affiliation explicitly —
   cheap insurance for the catalog.
6. **Comparative-marketing legality**: the pricing table is now factual about the
   *category* without naming companies; re-adding named competitors in the future would
   want a facts-file per claim (FTC / CMA substantiation), not just vibes.
7. **Certificate name-field**: a learner could put *"Microsoft Certified" : "anything"* as
   their display name on a "CertForge readiness certificate". The certificate is a
   *record*, so this is knowingly false-name territory (we don't prevent it), but consider
   a light blocklist ("Certified", "Certification", "Microsoft", "Cisco", …) on that one
   field. Cheap to add; only you can decide whether it's worth it.

## 5. Consistency rules going forward (paste into CONTENT_FORMAT or CONTRIBUTING)

1. Never write "official", "authorized", "accredited", "certified partner", "endorsed",
   "approved" next to a mark unless a signed agreement exists.
2. Names stay in title case of the exam code, plain text — no ™, no ® on our part.
3. Every page keeps the global footer disclaimer or equivalent; CI should fail if
   `honestLine()` or `.site-footer-legal` disappear from the layout.
4. Never reproduce an exam item, "actual question", or dump content — already enforced by
   `validate-content.mjs --strict` + manual file-level review. Keep it that way.
5. Comparative claims: category-level, substantiable, no competitor names without a
   claim file.

## 6. Bottom line for the owner

- **No violation was found that rises to "unlawful use of someone else's mark" on today's
  pages.** The closest exposures were reputation/advertising-law claims, now fixed.
- The product's legal posture rests on the original-bank position; protect that with the
  `--strict` gates and source discipline above.
- **Two decisions need you:** (a) the pre-med/medical tracks — keep, soften, or drop;
  (b) whether to add `/legal/trademarks` and/or the certificate name-field blocklist.
  For anything beyond this desk review — especially the AAMC/NCSBN posture — spend the
  hour with a trademark attorney. It will cost less than one rejected domain complaint.

*Prepared 2026-11-10 from a full-repo pass; verification in the live HTML is
`site-footer-legal` present on every page. 121/121 smoke, 15/15 security after fixes.*
