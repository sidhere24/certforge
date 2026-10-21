# Life sciences and pharmaceutical certifications — what I found, and what I built

Research date: 21 October 2026. Every URL below was fetched on that date; where a site blocked an
automated fetch I say so rather than filling the gap from a reseller or a blog.

**Built: one exam, `SF-LS-AGENTFORCE` — 164 questions across fifteen lessons.**
Everything else in this file is an honest answer to "does this body run an examination, and does it
publish a blueprint?" A body that runs an exam but publishes no blueprint is reported as such and
no bank was built for it, because a bank built against a remembered outline is a bank claiming to
prepare somebody for an exam it has not read.

---

## Salesforce — the Agentforce Life Sciences Consultant (BUILT)

Salesforce publishes a full exam guide on its own help site, and it is the only credential in this
space whose blueprint is a *configuration* blueprint rather than a knowledge one: the exam is about
implementing Agentforce Life Sciences for Customer Engagement. The guide (article `005305357`,
read 21 October 2026) gives the audience description, the exam facts and every objective with its
domain weight: **Foundations and Administration 36%**, **Engagement Planning 21%**, **Engagement
Execution 28%**, **Sampling Inventory Management 15%** — 60 multiple-choice questions and up to five
unscored, 105 minutes, passing score 62%, Spring '26 release, prerequisite Salesforce Certified
Platform Administrator, registration US$200 / retake US$100, proctored at a testing centre or
online, in English, French and Spanish. The Trailhead certification page and the Trailhead Academy
page carry the same facts, and Salesforce's own blog post of 23 April 2026 announces the credential
with the same four weights. URLs reached: `https://help.salesforce.com/s/articleView?id=005305357&language=en_US&type=1`,
`https://trailhead.salesforce.com/credentials/agentforcelifesciences`,
`https://trailheadacademy.salesforce.com/certificate/exam-agentforce-life-sciences-consultant---Als-Con-201`,
`https://www.salesforce.com/blog/agentforce-life-sciences-consultant-certification/`. The help
article is an Aura/LWC page whose text does not render to an automated fetch; I read it through the
search index and confirmed the outline line by line against a second copy of the same text and
against the Trailhead module structure. **Built**: `sf-ls-agentforce.json`, every objective carried
verbatim, the contract at `seed/raw/staged/LIFESCIENCES.contract.json`.

## Veeva — the life sciences software vendor (NOT BUILT: guide exists but I could not read it)

Veeva runs real certification exams and publishes an exam guide for each one: the Vault Platform
Administrator, Vault CRM Administrator, Vault CRM Associate, EDC Study Builder, DQS Clinical Data
Programmer and Quality Associate exams are all sold on `education.veeva.com`, with the product
pages publishing the format (for example "50 items | 120 minutes" for the Vault Platform
Administrator and "40 items | 100 minutes" for the EDC Study Builder) and a "View Exam Guide" link
for "a list of exam subject areas". That link goes to a token-gated Veeva Vault viewer
(`veeva-customer-services.veevavault.com/ui/approved_viewer?token=…`); its document download
endpoint answered my requests with HTTP 400, so I could not read the subject-area list itself. Veeva
also publishes the mechanics of its programme: three item types, open-book maintenance exams of up
to 20 questions, and a US$300 annual maintenance fee that renews every credential a holder has.
Because the subject areas are the blueprint and I could not read them, **no bank was built**. What I
can say is that Veeva's exams are product-configuration exams for the software a pharma company
runs, which is a different kind of credential from the regulatory and quality ones below.

## ASQ — American Society for Quality (blueprint published, NOT BUILT in this pass)

ASQ runs exam-based certifications and publishes a **Body of Knowledge** for each one as a PDF on its
own domain, with subtext and the cognitive level at which each topic is tested. The **CQE** (Certified
Quality Engineer) is one-part, 175 multiple-choice questions of which 160 are scored, 5 hours 18
minutes of exam time in a 5½-hour appointment, and its BoK splits into seven sections with the
question count for each: Management and Leadership 17, The Quality System 18, Product, Process and
Service Design 21, Product and Process Control 23, Continuous Improvement 26, Quantitative Methods and
Tools 34, Risk Management 21 — 160 scored items in total. The **CQA** (Certified Quality Auditor) has
a new BoK effective 1 April 2026 with five weighted sections (37, 45, 30, 23 and 15 scored items),
165 questions with 15 unscored, open book, and case studies worth about 10–15% of the exam. ASQ also
runs the six Sigma belts and a **CPGP** (Certified Pharmaceutical GMP Professional), which is the
most directly pharmaceutical of its certifications. URLs reached:
`https://www.asq.org/cert/quality-engineer`, `https://www.asq.org/cert/resource/pdf/certification/cqe-cert-insert.pdf`,
`https://www.asq.org/cert/quality-auditor`, `https://www.asq.org/cert/resource/pdf/certification/2026%20CQA%20Body%20of%20Knowledge.pdf`.
A bank for the CQE or the CQA is buildable from ASQ's own BoK; neither was built in this pass.

## RAPS — Regulatory Affairs Professionals Society (blueprint published, NOT BUILT in this pass)

RAPS runs the **Regulatory Affairs Certification** in two flavours, RAC-Drugs and RAC-Devices, and
publishes the content outline inside the Candidate Guide PDF on raps.org. The 2026 RAC-Drugs guide
states 120 questions, two and a half hours, computer-based, three question formats (recall,
application and analysis), and content updated every summer; its Appendix A weights five domains:
Regulatory Intelligence and Research ≈27%, Submissions ≈27%, Collaboration ≈13%, Strategy ≈22%,
Project Management ≈11%, with the tasks under each domain and the note that the weightings are
approximate and may be ±2%. Scores are reported on a scale of 0–550. The Candidate Guide also
publishes eligibility (degree plus years of regulatory experience, or ten years of experience
alone), fees, windows and the Code of Ethics. URLs reached:
`https://www.raps.org/certifications/rac/exam-overview`,
`https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf`,
`https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf`.
This is the clearest "pharmaceutical certification with a published blueprint" after Salesforce.

## ACRP — Association for Clinical Research Professionals (blueprint published, NOT BUILT in this pass)

ACRP runs exam-based certifications: the flagship **ACRP Certified Professional (ACRP-CP)** plus the
CCRA, CCRC and CPI designations and the ACRP-MDP and ACRP-PM specialty credentials. The credential
is now ACRP-CP — ACRP does not publish a "CCRP" — and the handbook states 125 multiple-choice
questions of which 25 are pre-test items, three hours for all of them, a single optional ten-minute
break, one best answer with no penalty for guessing. Each exam has a published Examination Content
Outline PDF: the 2024 ACRP-CP ECO is organised into domains with weights and knowledge statements
(1 Ethical and Participant Safety Considerations 18, 2 Clinical Research Standards and Guidelines 17,
3 Clinical Trial Operations 25, and the study, site, scientific and data-management domains that
follow), and ACRP's own note is that "each question on the exam is based on this outline". URLs
reached: `https://acrpnet.org/download/acrp-certification-handbook`,
`https://acrpnet.org/wp-content/uploads/2024/10/ECO_ACRP_CP.pdf`,
`https://acrpnet.org/certification/exam-preparation`. Buildable from ACRP's ECO; not built here.

## ISPE — International Society for Pharmaceutical Engineering (NOT an examination)

ISPE is the body most often mistaken for a certification provider. **GAMP 5 is a good practice
guide, not an exam** — "The ISPE GAMP 5 Guide: A Risk-Based Approach to Compliant GxP Computerized
Systems" is a book that the Guide itself says "is not a regulation, standard or regulatory guideline
document", and ISPE says it "cannot ensure and does not warrant that a system managed in accordance
with this Guide will be acceptable to regulatory authorities". The **CPGP certificates** (GAMP
Essentials, GMP Refresher, Biopharmaceutical Essentials, Pharmaceutical Water Systems, Pharmaceutical
Technologies) are learning-pathway certificates issued from training courses, with a
post-instruction knowledge assessment rather than a certification examination. ISPE states the
position in its own words on the certificate programmes page: *"Certificates issued are recognized by
ISPE; they are not currently recognized by any regulatory authority or any other external agency."*
That is the answer to the question the brief asked me to confirm, and it is confirmed from ISPE
itself: `https://ispe.org/training/certificate-programs`, `https://ispe.org/initiatives/regulatory/what-gamp`,
`https://ispe.org/training/gamp-training`. **No bank**, because there is no examination and no
blueprint.

## BioPlan (NOT an examination)

There are two unrelated organisations with this name and neither runs a certification exam.
BioPlan (`bioplan.co.il`) is an Israeli regulatory affairs consultancy offering pharmaceutical
registration, device registration, GMP/GDP support and batch release services; its own site sells
services, not credentials, and publishes no exam blueprint. BioPlan Associates
(`bioplanassociates.com`) is a market research firm that publishes the annual biopharmaceutical
manufacturing capacity surveys; its 2018 research on training certification in manufacturing is
explicitly about the *absence* of an accredited certification system, quoting the variability of
programmes from training providers. **No bank**.

## Other bodies in the space (surveyed, no bank)

- **SQA, Society of Quality Assurance** — runs the RQAP registry examinations (RQAP-GCP, RQAP-GLP,
  RQAP-GMP), 165 multiple-choice questions of which 15 are unscored, 3½ hours computer-based, with a
  Detailed Content Outline in the Candidate Handbook that gives each section as a percentage of the
  exam. `https://sqa.org/rqap-faq`, `https://www.sqa.org/common/Uploaded%20files/1-education_and_career/rqap_credential/SQA.cp.RQAPCandHB_2023_Aug23_GLP_ContentOutline.pdf`.
  Buildable from its own outline.
- **IRCA / IQA** — the International Register of Certified Auditors runs CQE (ISO 9001, ISO 14001,
  food safety) examinations under a joint programme; the bodies publish candidate information rather
  than a free, item-level blueprint, and the exams are paid for through the registered certification
  bodies.
- **SCDI, DIA, PDA, CDISC** — all run programmes, conferences and guidance in clinical research,
  data standards and regulatory affairs, but none of them runs an exam-based credential with a
  published outline that could be built against.
- **FDA and EMA** — the regulators themselves publish guidance, not examinations.

---

## What the pharmaceutical certification market actually offers

It offers three quite different things, and it is worth being clear about which is which.

1. **Vendor configuration exams.** Salesforce's Agentforce Life Sciences Consultant and Veeva's
   administrator exams are examinations about configuring software. They are the closest thing to a
   "pharmaceutical certification" in the sense of being marketed to pharma, and they are vendor
   credentials: they certify that you can set up and run a specific product, and they are only
   recognised by that vendor and by employers who run that product. Salesforce's is the only one of
   the two whose full blueprint is published free of charge.
2. **Professional credentials from the specialist bodies.** RAPS's RAC, ASQ's CQE and CQA, ACRP's
   ACRP-CP and SOC/SQA's RQAP are real professional qualifications with a syllabus, an exam, and in
   most cases a code of ethics. These are the ones a CV line means. All of them publish a blueprint
   of some kind, but they publish it in different places and at different levels of detail: RAPS
   gives domains, weights and tasks; ASQ gives a section-by-section BoK with cognitive levels and
   item counts; ACRP gives a domain-and-task ECO. None of them is free to sit, and several are
   renewal-maintained on a cycle.
3. **Training certificates and good practice guides.** This is the largest group and the one most
   often sold as a qualification. ISPE's GAMP 5 is a guide, not an exam, and ISPE's certificates are
   explicitly "not currently recognized by any regulatory authority or any other external agency".
   The same is true of the certificate programmes sold by training vendors in GxP and GMP. A recruiter
   who asks for "a GAMP 5 certification" is usually asking for evidence of a training course.

The honest summary for anybody shopping in this space: in life sciences and pharmaceuticals, the
recognised examinations are the professional credentials from RAPS, ASQ, ACRP and SQA, and the
vendor exams from Salesforce and Veeva are employer-recognised rather than profession-recognised.
Everything else in the space is training with a certificate at the end of it. And the blueprints for
the recognised exams are published — by the issuing body, usually inside a candidate handbook — which
is why a bank can be built against them honestly, and why a bank built against a blog's recollection
of an outline is a liability rather than a help.
