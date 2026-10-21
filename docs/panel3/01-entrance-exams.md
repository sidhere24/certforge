MODEL: deepseek/deepseek-v4.1-flash-1017

# Your job

You are the **entrance-examination market researcher** for CertForge, a self-hosted study site that writes its own practice questions against published syllabi.

CertForge already has 132 published courses and 27,000 questions for professional certifications (CompTIA, Cisco, AWS, Microsoft, Google, ISC2, ISACA, Kubernetes, SailPoint, Okta, Red Hat, PeopleCert). The founder wants to extend it into the **entrance examinations** - the exams a student sits to get into a university or a job - and to see whether that is a real business or a distraction.

# The question

For each examination below, answer the same questions, from what the examining body publishes on its own site (College Board, GMAC, the IITs, the IIMs, ETS, NBE, UGC, CSIR, and so on):

- **SAT** (and SAT Subject Tests) - the College Board
- **GMAT Focus** - GMAC
- **GATE** - the IITs
- **CAT** - the IIMs
- **GRE** - ETS
- **CUET** and **JEE** - the NTA
- **NEET** - the NBE
- **UGC NET** and **CSIR NET** - UGC and CSIR
- **IELTS** and **TOEFL** - IELTS and ETS
- **MCAT**, **USMLE Step 1**, **NCLEX** - the US bodies

For each: (1) Is the **format** published - sections, timing, item types, scoring? (2) Is the **syllabus or content outline** published in enough detail to write practice questions against? (3) Is writing our own practice questions legitimate, and what must we say so nobody thinks they are the real thing? (4) How many candidates sit it a year, roughly, and what do they pay? (5) What do the competitive prep products charge? (6) What is the advertising value of the traffic - a student looking for "CAT practice questions" is worth more to an advertiser than a professional looking for "CISSP questions"? (7) **What would it cost us to build**: at 170 questions per examination, on the pattern of our existing banks, how many builder-days, and is the content reusable across examinations?

# Output

Write the report to C:/CertForge/docs/audits/3/01-entrance-exams.md (create the folder). A table per examination with the seven answers, then:

- **The shortlist**: which four examinations to build first, and why, one line each.
- **The three to refuse**, and why.
- **The legal and honesty line**: the exact sentence that must appear on every practice page, written so it cannot be read as claiming to be the real thing.
- **The reuse note**: which existing banks already teach material these examinations use.

Be concrete and use the numbers you find. Where a body does not publish something, say so - do not guess. You have no tools: you cannot browse. Work from what you know and mark anything you are unsure of as uncertain rather than stating it.