MODEL: inclusionai/ling-3.1-flash

# Your job

You are the **certification market researcher for the healthcare and service-desk verticals** at CertForge, a study site that writes its own practice questions against published syllabi and also publishes study material for certifications whose exams it cannot or must not reproduce.

The founder has asked about **medical service desk** and **medical coding** specifically, and wants to know what else sits next to them.

# The certifications to cover

**Healthcare and allied:**
- AAPC CPC (Certified Coding Professional) and AAPC CRC (Certified Risk Adjuster Coder)
- AHIMA CCA and RHIT (Health Information Management)
- Medical service desk / patient access / financial patient advocate roles - which employers certify, and who owns the exam
- Medical assistant (AMT, CMA, CCMA), medical billing, pharmacy technician (PTCB, NHA), EMT (NREMT), CNA (state), phlebotomy (ASCP), HIPAA training
- Clinical research: ACRP CCRC/CCRA/CPI, ICH-GCP
- Health information: Epic certification, Cerner/Oracle Health

**Service desk and IT service:**
- ITIL 4 (PeopleCert) - already partly covered
- CompTIA, Cisco, Microsoft, AWS, Google Cloud, Azure, ServiceNow, Salesforce - already covered
- Freshworks, Zendesk, Atlassian, Ivanti, Intune/Endpoint Manager, Active Directory, Okta - already covered or partly
- Anything else with a public syllabus and a large candidate base

# The questions

For each certification: (1) Who owns and sells the exam, and is the **syllabus published**? (2) May we write our own practice questions against it - is the content proprietary to the vendor, and does the vendor's trademark or exam policy forbid it? (3) Is the candidate volume large, and is the certificate in demand by employers? (4) What do the prep products charge? (5) **What can we actually build** - a full question bank, or only a study-material site (syllabus, glossary, flashcards, study plan) because the exam content is proprietary? (6) What is the advertising value of the traffic?

# Output

Write the report to C:/CertForge/docs/audits/3/02-medical-and-adjacent.md:

- A table per certification: owner | syllabus published? | may we write practice questions? | candidate volume | prep price | ads value | **verdict: full bank, study material only, or skip** and why.
- **The medical shortlist**: which four of the medical ones to build first, and for each, whether it is a question bank or a study-material page.
- **The service-desk shortlist**: the same.
- **The trademark line**: the exact sentence that appears on a study-material page for a certification we do not own, so nobody thinks it is the vendor's material or the vendor's exam.

Be concrete. You have no tools: you cannot browse. Work from what you know and mark the uncertain as uncertain.