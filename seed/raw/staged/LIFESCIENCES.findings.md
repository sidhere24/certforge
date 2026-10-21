# Life sciences and pharmaceutical certifications — what I found, and what I built

Research date: 21 October 2026. Every URL below was fetched on that date by me; where a site blocked or
refused an automated fetch I say so rather than filling the gap from a reseller or a blog.

**Built: two examinations, 327 questions across thirty lessons.**

- `SF-LS-AGENTFORCE` — Salesforce Certified Agentforce Life Sciences Consultant — 164 questions, 15 lessons.
- `RAPS-RAC-DRUGS` — RAPS Regulatory Affairs Certification, Pharmaceuticals (RAC-Drugs) — 163 questions, 15 lessons.

Everything else in this file is an honest answer to "does this body run an examination, and does it publish a
blueprint?". A body that runs an exam but publishes no readable blueprint is reported as such and **no bank was
built for it**, because a bank built against a remembered outline is a bank claiming to prepare somebody for an
exam it has not read.

---

## Salesforce — the Agentforce Life Sciences Consultant (BUILT)

Salesforce publishes a full exam guide on its own help site (article `005305357`) and it is the only credential in
this space whose blueprint is a *configuration* blueprint rather than a knowledge one: the exam is about
implementing Agentforce Life Sciences for Customer Engagement. The guide gives the audience description, the exam
facts and every objective with its domain weight: **Foundations and Administration 36%**, **Engagement Planning
21%**, **Engagement Execution 28%**, **Sampling Inventory Management 15%** — 60 multiple-choice questions and up
to five unscored, 105 minutes, passing score 62%, Spring '26 release, prerequisite Salesforce Certified Platform
Administrator, registration US$200 and retake US$100, proctored at a testing centre or online, in English, French
and Spanish. I confirmed the four weights and the exam facts myself on 21 October 2026 from Salesforce's own blog
post of 23 April 2026 and the Trailhead certification page, and the outline line by line from the vendor's own
search index; the help article itself is a client-rendered page whose text does not come back to an automated
fetch, and the Trailhead preparation trail carries the same four domains module for module. **Built**:
`sf-ls-agentforce.json`, every objective carried verbatim, the contract at
`seed/raw/staged/LIFESCIENCES.contract.json`.

## RAPS — Regulatory Affairs Professionals Society (BUILT)

RAPS runs the **Regulatory Affairs Certification** in two flavours, RAC-Drugs and RAC-Devices, and publishes the
blueprint itself. The 2026 RAC-Drugs Candidate Guide states 120 multiple-choice questions, two and a half hours,
computer-based, three question formats (recall, application and analysis), can be taken at a testing facility or
online, with scores reported on a scale of 0 to 550 — and it publishes **no passing mark**, so none is stated
anywhere in the bank. Appendix A of the guide is the 2026 RAC-Drugs Content Outline, published separately by RAPS:
five domains with their approximate weights — **Regulatory Intelligence and Research ≈27%**, **Submissions ≈27%**,
**Collaboration ≈13%**, **Strategy ≈22%**, **Project Management ≈11%** (approximate, and the guide says the
weightings may vary by ±2%) — and the task list under each domain. The guide also publishes the jurisdictional
split of the examination: 30% United States FDA requirements, 30% European regulations and guidance, 40%
globally applicable ICH and WHO practice. Eligibility is published (degree plus years of experience, or ten years
of experience alone) and so is the renewal cycle (every three years, 36 recertification credits). URLs reached:
`https://www.raps.org/certifications/rac/exam-overview`,
`https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf`,
`https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf`. **Built**:
`raps-rac-drugs.json`, 163 questions in fifteen lessons, three per domain, every domain carrying at least three
multiple-response items.

## Veeva — the life sciences software vendor (EXAM + BLUEPRINT; NOT BUILT)

Veeva runs real certification examinations: Vault Platform Administrator, Vault CRM Administrator, Veeva DQS
Clinical Data Programmer, Veeva EDC Study Builder, Veeva RIM Associate, Vault CRM Associate and Veeva Quality
Associate, at US$300 each, with a US$300 annual Certification Maintenance Fee that covers every credential a holder
has. The vendor's own certification FAQ (fetched 21 October 2026) states the mechanics: three item types
(single-select, multiple-select and discrete-option multiple choice), a pass/fail result with no numerical score, a
breakdown by content domain, and open-book maintenance exams of up to twenty questions. The product pages publish
the exam format directly — the Vault Platform Administrator page says **"Exam Format 50 items | 120 minutes | English
language"** — and link to an exam guide "for a list of exam subject areas", so **a blueprint does exist**. It is
also gated: the guide is served from a token-gated Veeva Vault viewer, and the linked document is the "Vault
Platform Admin Cert Exam Guide". I found and downloaded that PDF from the viewer's own download endpoint, but the
document is laid out in multi-column CID-encoded text that my extractor could not put into reading order, so I could
not read the subject-area list and **built nothing**: a bank built against a subject-area list I have not read
would be exactly the failure this file exists to prevent. URLs reached:
`https://education.veeva.com/certification/`, `https://education.veeva.com/products/vault-platform-administrator-exam`.

## ASQ — American Society for Quality (EXAM + BLUEPRINT; NOT BUILT)

ASQ runs exam-based certifications and publishes a **Body of Knowledge** for each, with subtext and the cognitive
level at which each topic is tested. The **CQE** (Certified Quality Engineer) is one part: I confirmed on 21
October 2026 from ASQ's own certification page that it is a 175-question multiple-choice examination of which
**160 are scored and 15 unscored**, with a total appointment time of five and a half hours and exam time of 5 hours
18 minutes, and the programme is accredited by ANAB under ISO 17024. The CQE Body of Knowledge is published as a
downloadable PDF and splits into seven sections with the number of questions in each. The **CQA** (Certified Quality
Auditor) has a new Body of Knowledge effective 1 April 2026 with five weighted sections, and ASQ also runs the Six
Sigma belts and the **CPGP** (Certified Pharmaceutical GMP Professional), which is the most directly pharmaceutical
of its certifications. URLs reached: `https://www.asq.org/cert/quality-engineer`,
`https://www.asq.org/cert/resource/pdf/certification/cqe-cert-insert.pdf`. **Buildable from ASQ's own Body of
Knowledge; not built in this pass.**

## RAPS's neighbours in the same space (surveyed, no bank)

- **SQA, Society of Quality Assurance** — runs the RQAP registry examinations (RQAP-GCP, RQAP-GLP, RQAP-GMP), 165
  multiple-choice questions of which 15 are unscored, three and a half hours computer-based, with a Detailed Content
  Outline in the Candidate Handbook giving each section as a percentage of the exam.
  `https://sqa.org/rqap-faq`. **Buildable from its own outline.**
- **ACRP, Association for Clinical Research Professionals** — runs the flagship **ACRP Certified Professional
  (ACRP-CP)** plus the CCRA, CCRC and CPI designations, and publishes an Examination Content Outline PDF for each
  exam; ACRP does not publish a "CCRP" any more.
  `https://acrpnet.org/download/acrp-certification-handbook`,
  `https://acrpnet.org/wp-content/uploads/2024/10/ECO_ACRP_CP.pdf`. **Buildable from its own ECO.**

## ISPE — International Society for Pharmaceutical Engineering (NOT AN EXAMINATION — CONFIRMED)

ISPE is the body most often mistaken for a certification provider. **GAMP 5 is a good practice guide, not an
exam**: ISPE describes GAMP as a Community of Practice producing guidance that "facilitates the interpretation of
regulatory requirements" and "establishes a common language and terminology", and the guide itself states that it
"is not a regulation, standard or regulatory guideline document". The **CPGP certificates** (GAMP Essentials, GMP
Refresher, Biopharmaceutical Essentials, Pharmaceutical Water Systems, Pharmaceutical Technologies) are
learning-pathway certificates issued after a post-instruction knowledge assessment with a minimum score of 80%.
The position is stated in ISPE's own words in the FAQ on its certificate-programmes page, which I read on 21 October
2026: *"Are your certificates recognized by regulatory bodies or external agencies? Certificates issued are
recognized by ISPE; they are not currently recognized by any regulatory authority or any other external agency."*
That is the confirmation the brief asked for, and it is ISPE's own sentence. URLs reached:
`https://ispe.org/training/certificate-programs`, `https://ispe.org/initiatives/regulatory/what-gamp`,
`https://ispe.org/training/gamp-training`. **No bank**, because there is no examination and no blueprint.

## BioPlan (NOT AN EXAMINATION)

There are two unrelated organisations with this name and neither runs a certification exam. BioPlan
(`bioplan.co.il`) is an Israeli regulatory affairs consultancy selling registration, GMP/GDP and batch-release
services, with no exam and no blueprint on its site. BioPlan Associates (`bioplanassociates.com`) is a market
research firm publishing the annual biopharmaceutical manufacturing capacity surveys; its work on training and
certification in manufacturing is explicitly about the *absence* of an accredited certification system.
**No bank.**

## Other bodies in the space (surveyed, no bank)

- **FDA and EMA** — the regulators themselves; they publish guidance, not examinations.
- **DIA, CDISC, PDA, SCDI, IRCA/IQA** — run programmes, conferences, data standards and registered-auditor
  schemes, but none of them publishes a free item-level blueprint for an exam-based credential that could be built
  against.
- **Training and consultancy vendors** (GAMP, GMP and CSV course providers) — sell certificates at the end of a
  course. Nothing in this space is a regulatory credential.

---

## What the pharmaceutical certification market actually offers

It offers three quite different things, and it is worth being clear about which is which.

1. **Vendor configuration examinations.** Salesforce's Agentforce Life Sciences Consultant and Veeva's
   administrator exams are examinations about configuring software. They are the closest thing to a "pharmaceutical
   certification" in the sense of being marketed to pharma, and they are vendor credentials: they certify that you
   can set up and run a particular product, and they are recognised by that vendor and by employers who run that
   product. Salesforce's is the only one of the two whose full blueprint is published free of charge; Veeva's is
   published but served from a gated viewer.
2. **Professional credentials from the specialist bodies.** RAPS's RAC, ASQ's CQE and CQA, ACRP's ACRP-CP and
   SQA's RQAP are real professional qualifications with a syllabus, an examination and, in most cases, a code of
   ethics. These are the ones that mean something on a CV. All of them publish a blueprint of some kind — RAPS gives
   domains, weights and tasks; ASQ gives a section-by-section Body of Knowledge with cognitive levels and item
   counts; ACRP gives a domain-and-task Examination Content Outline — and none of them is free to sit, and several
   are renewed on a cycle. The RAC-Drugs is the one that is specifically about pharmaceuticals, and the only one of
   them in this space that RAPS renews with credits every three years.
3. **Training certificates and good practice guides.** This is the largest group and the one most often sold as a
   qualification. ISPE's GAMP 5 is a guide, not an exam, and ISPE's certificates are explicitly "not currently
   recognized by any regulatory authority or any other external agency". The same is true of the certificate
   programmes sold by training vendors in GxP and GMP. A recruiter who asks for "a GAMP 5 certification" is usually
   asking for evidence of a training course.

The honest summary for anybody shopping in this space: in life sciences and pharmaceuticals the recognised
examinations are the professional credentials from RAPS, ASQ, ACRP and SQA, and the vendor exams from Salesforce and
Veeva are employer-recognised rather than profession-recognised. Everything else in the space is training with a
certificate at the end of it. The blueprints for the recognised exams are published — by the issuing body, usually
inside a candidate handbook or a content outline — which is why a bank can be built against them honestly, and why a
bank built against a blog's recollection of an outline is a liability rather than a help.
