# Certification Coverage Audit

**Audit date:** 2026-10-21
**Method:** every vendor certification catalogue below was read from the vendor's own web page on the date shown. Where a vendor's page could not be loaded, that is stated explicitly and no list was filled in from a reseller, blog, forum or partner summary.
**Registry compared against:** `seed/raw/MICROSOFT_EXAM_CATALOG.json` (131 entries, 28 vendors) and `seed/raw/EXAM_CONTRACTS.json` (127 contracts).
**Machine-readable companion:** `seed/raw/COVERAGE_GAPS.json` (607 rows: 472 real gaps, 115 covered, 7 retired-in-ours, 13 unreachable-page placeholders).

**Headline:** we hold **115 of the 538 exams** that the 28 registry vendors currently offer — about **one in five (21%)**. The three vendors we cover most completely (Google Cloud 15/15, ISC2 9/9, AWS 13/14) are the three we have invested in. Everywhere else coverage is 1–3 exams against a catalogue of 10–80.

| | vendors | exams the vendor offers | we cover | we are missing |
|---|---|---|---|---|
| Registry vendors (28) | 28 | 538 | 115 | 423 |
| Managerial space | 8 | 40 + 3 unreachable | 0 | 40 |
| Pharma / life sciences | 7 | 9 verifiable + 5 unreachable | 0 | 9 |

13 of the 28 registry vendor pages (plus 5 in the pharma space) could not be reached; their catalogues are recorded as placeholders and are excluded from every count above.

---

## 1. Vendor-by-vendor

Ordered by registry. "Buildable" means the vendor publishes an outline or objectives document on its own site, so a mock can be written to a published blueprint.

### ACRP — `https://www.acrpnet.org/certification/`
- **Offers:** ACRP-CP (Certified Professional), CCRC (Certified Clinical Research Coordinator), CCRA (Certified Clinical Research Associate), CPI (Certified Principal Investigator), ACRP-MDP (Medical Device Professional), ACRP-PM (Project Manager).
- **We cover 1 of 6.** ACRP-CP.
- **Missing 5:** CCRC, CCRA, CPI, ACRP-MDP, ACRP-PM. **Not buildable to a published blueprint** — no per-exam objectives document was reachable from the credential pages read on 2026-10-21. ACRP publishes *how* exams are developed, not the outlines.
- **Contradiction:** our entry is `ACRP-CCRP` / code `CCRP` / "ACRP Certified Professional (ACRP-CP)". ACRP uses **ACRP-CP** for the Certified Professional and **CCRC** for Certified Clinical Research Coordinator. Our code is wrong and the entry conflates two credentials.

### AWS — `https://aws.amazon.com/certification/`
- **Offers:** AI Business Strategist (beta, new); Cloud Practitioner, AI Practitioner (foundational); SAA-C03, MLA-C02, DEA-C01, SOA-C03, DVA-C02/C03 (associate); SAP-C03, DOP-C02 (professional); SCS-C03, ANS-C01 (specialty).
- **We cover 13 of 14.** Best-covered registry vendor after Google Cloud and ISC2.
- **Missing 1:** **AWS Certified AI Business Strategist (beta)** — 85 questions / 170 minutes / USD 50 beta price published, but the linked exam guide (`docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01.html`) returned a 607-byte stub with no readable content on 2026-10-21, so **no domains or weights are actually published**. Not buildable yet.
- **Contradiction:** our registry marks **ANS-C01 as retired on 2026-08-25 with no successor**. AWS's own certification page lists it as *"AWS Certified Advanced Networking - Specialty (retires December 31, 2026)"*. **It is not retired, and the date is wrong.** Pull it back into the live catalogue with a 31 Dec 2026 last-day-to-test.
- All other AWS weights and pass marks in our contracts match the vendor's published exam guides.

### Cisco — `https://www.cisco.com/site/us/en/learn/training-certifications/exams/list.html`
- **Offers:** 57 current exams we do not carry, plus 12 we do — across AI, AppDynamics, Automation, Collaboration, Cybersecurity, Data Center, Design, Enterprise, Field Technician, Meraki, Security, Service Provider, Support Technician and Wireless tracks, plus 24 channel/partner exams.
- **We cover 12.** CCST Networking (100-150), CCST Cybersecurity (100-160), CCNA (200-301), CCNA Cybersecurity / CBROPS (200-201), CCNA Automation (200-901), and the six core written exams ENCOR (350-401), SPCOR (350-501), DCCOR (350-601), SCOR (350-701), CLCOR (350-801), AUTOCOR (350-901), plus CCDE (400-007).
- **Missing 57.** All **buildable**: Cisco publishes exam topics (a blueprint) on every exam detail page. But Cisco publishes **no domain weights and no passing score for any exam** — our existing note that 825/1000 is a community estimate, not a Cisco number, remains correct for all of them.
- Biggest single blocks: **the entire Wireless track (350-101 WLCOR, 300-110 WLSD, 300-120 WLSI)** — CCIE Wireless and CCNP Wireless are brand new and completely absent from our catalogue; **24 of the 300-xxx concentration exams** (we carry only the 350-xxx core exams, so every concentration is a gap); and the new AI/OT/Field-Technician/Meraki credentials.
- Cisco's retired-exam table also confirms 300-720 SESA / 300-725 SWSA / 300-730 SVPN (last test 27 Aug 2026), 300-425 ENWLS / 300-430 ENWLSI (18 Mar 2026) and 300-910 DEVOPS (2 Feb 2026) are gone — we correctly never carried them.

### CompTIA — `https://www.comptia.org/certifications`
- **Offers:** A+, Security+, Network+, Cloud+, Linux+, DataSys+, AutoOps+, CySA+, PenTest+, SecurityX, and a large new block: **Project+ (PK0-005), Data+ (DA0-002), Server+ (SK0-005), SecAI+ (CY0-001), SecOT+ (SOT-001), CloudNetX (CNX-001), DataAI (DY0-001), Tech+ (FC0-U71)**, plus seven lab-style "Pro" competency assessments.
- **We cover 10 of 27.** All ten are **buildable** — CompTIA publishes objectives, exam version, exam series code, question count and pass mark on every credential page.
- **Missing 17.** All buildable except that the seven competency assessments (Ethical Hacker Pro, CyberDefense Pro, Security Pro, Client Pro, Cisco Networking Pro, Hybrid Server Pro I & II) are lab/practical assessments with published objectives but **no exam series code and no published pass mark**.
- **Contradiction 1 — wrong code:** our registry gives PenTest+ the code **PT-001**. CompTIA publishes **PT0-003** (V3). Fix the code.
- **Contradiction 2 — out of date:** our Security+ entry is **SY0-701 (V7)**. CompTIA now lists **V8 / SY0-801** as current (V7 retires English 11 Jun 2027). Add SY0-801.
- **Contradiction 3 — out of date:** our CySA+ entry is **SY0-701 (V3)**. CompTIA lists **CySA+ V4** as the new version (V3 English exam retires 22 Dec 2026). The V4 series code was not printed on the page read — confirm it, then re-point.
- **Contradiction 4 — incomplete:** we carry A+ Core 1 (220-1201) only. A+ is **two** exams (220-1201 and 220-1202) and both must be from the same version.
- DataSys+ DS0-002 is correct (V2), but note V1's English exam retires 16 Apr 2027.

### CyberArk — `https://training.cyberark.com/certification`
- **Vendor page did not load.** `training.cyberark.com` serves a JavaScript SPA that returns only a "Loading" shell, and `www.cyberark.com` now 302s to `paloaltonetworks.com/idira` after the Palo Alto acquisition. **The CyberArk catalogue could not be read from a vendor page on 2026-10-21.** Our one CyberArk credential (PAM-DEF) is therefore **unverified** — re-check by hand.

### Databricks — `https://www.databricks.com/learn/certification`
- **Offers:** Data Analyst Associate, Data Engineer Associate, Data Engineer Professional, Machine Learning Associate, Machine Learning Professional, Generative AI Engineer Associate, Context Engineer Associate, Apache Spark Developer Associate, plus a Data Engineering Associate renewal exam and a Platform Administrator accreditation (not an exam).
- **We cover 1 of 8.** Data Engineer Professional.
- **Missing 7.** All **buildable** (Databricks publishes blueprint and objectives on each credential page) but Databricks prints **no exam series code, no domain weights and no pass mark** on the pages read.

### EC-Council — `https://www.eccouncil.org/certifications`
- **Offers:** C|EH, E|CES, C|PENT, C|SA, C|TIA, C|CT, E|CSS, C|AIPM, C|OASP.
- **We cover 1 of 9.** C|EH.
- **Missing 8.** EC-Council publishes an outline/objectives document per credential, so these are **buildable**; the index page publishes **no domain weights and no pass mark**.

### Google Cloud — `https://cloud.google.com/certification`
- **Offers:** 15 certifications (Cloud Digital Leader, Generative AI Leader, Associate Cloud Engineer, Associate Workspace Administrator, Associate Data Practitioner, Agentic Architect, and the 8 Professional Cloud credentials: Architect, Cloud Database Engineer, Cloud Developer, Data Engineer, Cloud DevOps Engineer, Cloud Security Engineer, Cloud Network Engineer, Machine Learning Engineer, plus Security Operations Engineer).
- **We cover 15 of 15. Zero gaps.** Every certification on Google's own index has a contract.
- All Google Cloud weights come from the official exam-guide PDFs and are stated as approximate ("~NN% of the exam"). **Google publishes no passing score for any certification**, so every Google contract correctly has `passMark: null`.
- Watch items, not gaps: Google warns its exams are being updated for Google Cloud Next '26 products (Gemini); the Agentic Architect GA exam is due mid-November; the DevOps Engineer guide is being revised.

### HashiCorp — `https://developer.hashicorp.com/certifications`
- **Offers:** Terraform Associate, Terraform Infrastructure Engineer Professional, Terraform Authoring and Operations Advanced, Vault Associate, Vault Authoring and Operations Advanced.
- **We cover 1 of 5.** Terraform Associate.
- **Missing 4.** All publish an "Exam Objectives" list, so **buildable against objectives** — but HashiCorp publishes **no domain weights and no pass mark**, and the two Advanced exams are lab-based (Terraform 1.6 / Vault 1.6 product versions).

### IAPP — `https://iapp.org/certify`
- **Offers:** AIGP, CIPP, CIPM, CIPT.
- **We cover 1 of 4.** CIPP/E.
- **Missing 3:** AIGP, CIPM, CIPT. All **buildable** — IAPP publishes a free study guide per certification with domains and weights, and publishes the passing standard. This is one of the cheapest high-value gaps in the catalogue. Note CIPP is a family with regional variants (A/C/E/US/L) — decide whether those are separate builds.

### ISACA — `https://www.isaca.org/credentials`
- **Offers:** 12 certifications (CISA, CISM, CRISC, CGEIT, AAIA, AAISM, AAIR, AAIG, CCOA, CDPSE, CCS, plus the CMMC family CCA/CCI/CCP/LCCA) and 12 certificates (COBIT 19 Foundation, COBIT 2019 Design & Implementation, AI/Blockchain/Cloud/Cybersecurity Audit/Cybersecurity/Data Science/Digital Trust Ecosystem Framework/IoT/IT Audit/IT Risk Fundamentals).
- **We cover 3 of 15 certifications and 0 of 12 certificates.**
- **Missing 24.** All **buildable** — ISACA publishes a candidate guide per credential with domains and weights and a 700 pass mark. The CMMC family and the four "Advanced in AI" credentials are the largest coherent block, and COBIT 19 Foundation / COBIT 2019 Design & Implementation sit squarely in the managerial space the user asked about.

### ISC2 — `https://www.isc2.org/certifications`
- **Offers:** CC, CISSP, SSCP, CCSP, CGRC, CSSLP, ISSAP, ISSEP, ISSMP.
- **We cover 9 of 9. Zero gaps.** ISC2 publishes the exam outline and the eight CISSP domains on the credential page, plus a pass mark.
- Two live items, not gaps: ISC2 has a **"New AI Security Certification Under Development"** (not yet offered, so nothing to build); and the CISSP exam moves to a **new exam outline on 15 April 2027**, which will invalidate our CISSP-domain work if it is not refreshed.

### Kubernetes / CNCF — `https://www.cncf.io/training/certification/`
- **Offers:** CKA, CKAD, CKS, KCNA, KCSA, PCA (Prometheus), ICA (Istio), CCA (Cilium), CAPA (Argo), CGOA (GitOps), CBA (Backstage), OTCA (OpenTelemetry), KCA (Kyverno), CNPA, CNPE, and CNF (beta).
- **We cover 2 of 16.** CKA, CKAD.
- **Missing 14.** All **buildable** — CNCF has open-sourced the curricula. No domain weights and no pass mark published. CKS is the obvious next one (security demand, open curriculum, performance-based).

### LPI — `https://www.lpi.org/en/our-certifications/summary-of-lpi-certifications/`
- **Offers:** Linux Essentials, Security Essentials, Web Development Essentials, Open Source Essentials, LPIC-1, LPIC-2, LPIC-3 (300 / 303 / 305 / 306), DevOps Tools Engineer, BSD Specialist.
- **We cover 1 of 11.** LPIC-1.
- **Missing 11.** All **buildable** — LPI publishes the exam objectives as a free PDF for each. No weights, no published pass mark. The four Essentials exams (010-100 / 010-200 / 010-300 / 010-500) are very high candidate volume and are the cheapest volume play in this audit.

### Linux Foundation — `https://training.linuxfoundation.org/certification/`
- **Vendor page did not present an enumerable credential list.** The LF certification page renders a course/exam-bundle catalogue ("CKA Exam + THRIVE-ONE Subscription Bundle") rather than a list of LF-issued credentials, and the CKA/CKAD/CKS/KCNA/PCA/ICA/CAPA credentials it sells are CNCF-issued and are audited above under Kubernetes. Our LFCS entry could not be re-confirmed against the index — re-check by hand.

### Microsoft — `https://learn.microsoft.com/en-us/credentials/certifications/`
- **Offers:** ~80 exams across the 96 certification records in Microsoft's Learn index (74 distinct exam codes are extractable from those pages). That includes the new AB-xxx (Copilot / Agent / Dynamics AI) family, AI-300 / AI-500 / AI-900, AZ-120 / AZ-140 / AZ-400 / AZ-401 / AZ-700 / AZ-802, the DP-xxx data and Fabric family, the MB-xxx Dynamics family, the MO-xxx Office Specialist family, and the GitHub credentials hosted on Learn.
- **We cover 18 of 76. Missing 58.** Every one is **buildable** — Microsoft publishes a study guide / skills outline with domains and weights for every exam.
- **Contradiction 1 — retired exam we still sell:** our registry marks **DP-203 (Azure Data Engineer Associate) as current**. Microsoft's exam page states *"This certification and the renewal assessment are retired"* with a **retirement date of 03/31/2025**. This must be relabelled retired-in-ours.
- **Contradiction 2 — renamed credential:** our SC-401 is called *"Information Protection and Compliance Administrator Associate"*. Microsoft renamed the successor to **"Microsoft Certified: Information Security Administrator Associate"** (SC-400 was the old Information Protection and Compliance Administrator, and is retired).
- **Contradiction 3 — retirement date not on the vendor page:** our AZ-204 (2026-07-31) and AI-102 (2026-06-30) dates are plausible but Microsoft's exam pages only print *"This certification and the renewal assessment are retired"* without a date. AZ-500's 2026-08-31 date **is** printed and matches.
- **Contradiction 4 — retiring soon:** MS-102 retires 30 Nov 2026 (our date is right). PL-400 retires 30 Oct 2026.
- GitHub Administration / Foundations / Advanced Security / Actions / Copilot / Agentic AI Developer / Agentic AI Business Professional appear in the Learn catalogue but are **GitHub-issued** credentials — verify on GitHub's own pages before treating them as Microsoft exams.

### Offensive Security — `https://www.offsec.com/certifications`
- **Offers:** OSCP, OSEP, OSWE, OSED, OSIR, EXP-401, the CyberCore family (SOC-200, TH-200, IR-200, SEC-100, AI-300, SJD-100), the "OffSec CyberCore Certified" umbrella, and the Kali Linux Certified Professional.
- **We cover 1 of 14.** OSCP.
- **Missing 13.** OffSec publishes curriculum/topic documents, so **buildable**, but publishes **no weights and no pass mark**. OSEP and OSED are the natural next tier.

### Okta — `https://certification.okta.com/page/core-certification-exams`
- **Offers:** Okta Certified Professional (OKPROP1/OKPROM1), Okta Certified Administrator (OKADMP1/OKADMM1), Okta Certified Consultant (OKCONP1/OKCONM1), Okta Certified Developer (OKDEV1/OKDEVM1), Okta Certified Technical Architect, Okta Certified Workflows – Specialty (OKWF1), Okta Certified Access Gateway – Specialty (OKAG1/OKAG3/OKAGP1).
- **We cover 2 of 7.**
- **Missing 5.** Okta publishes a study guide and free practice exam per credential, so **buildable**, but publishes **no domain weights and no pass mark**.
- Okta also labels OKADM1H (Administrator Hands-On Configuration) "Discontinued" and OKPRO1JAH (Professional Hands-On Configuration) discontinued 1 June 2024 — we correctly do not carry them.

### Oracle — `https://www.oracle.com/education/certification/`
- **Offers:** 60 credentials across OCI (AI Foundations, Architect Associate/Professional, Application Integration, Cloud Ops, Data Science, Developer, DevOps, Enterprise AI, Migration Architect, Networking, Observability, Security, Sunbird ED, Exadata, Multicloud, Redwood, AI Database@AWS/Azure/GCP Architect, Agentic AI Foundations, AI Database Foundations, AI Data Platform), Database (Administration I and II, 19c Performance/Data Guard/RAC, PL/SQL, Security, Foundations, SQL, AI Database Administration Associate/Professional, AI Database SQL), and ~20 Oracle Cloud ERP / HCM / Fusion implementation credentials.
- **We cover 3 of 60.** 1Z0-071, 1Z0-1072-24, 1Z0-183.
- **Missing 57.** Oracle publishes the exam objectives and the certification exam information sheet per credential, so these are **buildable** — but the weights must be read from each certification's own exam information sheet, not from the index page, and Oracle publishes **no passing score on the index**.
- **Contradiction:** our registry stores the OCI Architect Associate code as `OR-OCAA-1072`, which is not an Oracle code — the real code is **1Z0-1072-24**. Our `OR-OCAAP-1067` id also contradicts its own code 1Z0-183.

### PMI — `https://www.pmi.org/certifications`
- **Vendor page did not load.** Every `www.pmi.org` URL returns **HTTP 403 from an Akamai bot manager** (checked `/certifications`, `/certifications/project-management-pmp`, `/certifications/certified-associate-capm`, `/learning`, `/about`, with both a plain and a browser-style request). **PMI was not re-verified on 2026-10-21 and no gap list could be built from the vendor's own page.** Our PMP and CAPM entries stand but are unverified — re-check by hand.

### PeopleCert — `https://www.peoplecert.org/browse-certifications`
- **Offers:** the PRINCE2 family (Project Management, Agile, Programme, Portfolio, Risk/MoR, P3M), COBIT, Lean and Lean Six Sigma, Change Management, the ITIL 4 practitioner/specialist/leader/sales modules (~30), the ITIL (Version 5) module set (Managing Professional, AI Governance, Foundation Bridge, Product, Service, Experience, Strategy, Transformation, MPT), and the SDI service-desk certificates.
- **We cover 2 of 50.** ITIL 4 Foundation, ITIL 5 Foundation.
- **Missing 48.** PeopleCert's product pages publish the exam, format and **pass mark** (ITIL 4 Foundation: *"Minimum required score to pass: 65%"* — matches our contract) but **do not list domains or weights**, and the published syllabus PDF was not captured from the page read. **Fetch the syllabi before building** — this vendor is the single biggest managerial opportunity and it hinges on whether the syllabus PDFs can be retrieved.
- Also note: Axelos no longer runs its own programme — it is all PeopleCert now, so there is no separate Axelos catalogue to build.

### Red Hat — `https://www.redhat.com/en/services/certifications`
- **Offers:** 25 exams — EX200 (RHCSA), EX294 (RHCE), EX342 (Advanced System Administrator in Enterprise Linux), EX180/EX156 (technologist), EX280/EX380 (OpenShift admin), EX282/EX316/EX336/EX370/EX430/EX432/EX229/EX480 (OpenShift specialists), EX210/EX260/EX358/EX362/EX403/EX415/EX436/EX442 (Linux specialists), EX267 (Developer in AI).
- **We cover 3 of 25.** EX200, and EX294 twice (proctored exam + free skills assessment).
- **Missing 22.** All **buildable** — Red Hat publishes the exam objectives for each. Red Hat publishes **no domain weights and no pass mark**.
- **Contradiction — wrong code:** our registry stores **RHCE as EX342**. Red Hat's own index shows **EX294 = "Red Hat Certified Engineer exam"** and **EX342 = "Red Hat Certified Advanced System Administrator in Enterprise Linux"**. Fix RHCE to EX294 and add EX342 as a separate credential.

### SAP — `https://learning.sap.com/certifications/`
- **Vendor index did not render an enumerable list.** `learning.sap.com/certifications/` is a Next.js application that fetches its catalogue client-side; the server HTML contained 13 text lines and no `C_` exam codes, and no Contentstack delivery key was exposed. **Individual SAP certification pages do render and were read successfully**, so the catalogue can be enumerated by probing SAP's own pages — a complete SAP list was not obtained on 2026-10-21.
- **We cover 3 of the 3 we could verify.** C_ACT (SAP Activate Project Manager — a managerial credential), C_TS4FI, C_ABAPD. All **buildable**: SAP publishes "Exam topics" with weights and a pass score on each certification page (C_ABAPD: *"Using ABAP and Building Data Models (61%) Designing Effective Object-Oriented Code (21-30%) Applying Basic Techniques and Concepts (11-20%)"*, pass score 67% — matches our contract).
- **Retired in ours:** C_TAW12 (ABAP with SAP NetWeaver 7.5), retired 2023-07-31, replacement C_ABAPD. SAP no longer lists it.

### SHRM — `https://www.shrm.org/certification`
- **Offers:** SHRM-CP, SHRM-SCP, the People Manager Qualification (PMQ) and the AI + HI Specialty Credential.
- **We cover 1 of 4.** SHRM-SCP.
- **Missing 3:** SHRM-CP, PMQ, AI + HI Specialty Credential. All **buildable** — SHRM publishes the BASK, the exam preview and the passing standard. Note SHRM-CP and SHRM-SCP are sold from the same page, so we are carrying the senior credential only.

### SailPoint — `https://community.sailpoint.com/programs/certifications-and-credentials`
- **Offers:** SailPoint Certified Identity Security Engineer, Certified Identity Security Administrator, Certified IdentityIQ Engineer, Certified IdentityIQ Associate, plus three knowledge credentials: Identity Security Leader, Identity Security Professional, Identity Security Expert.
- **We cover 4 of 7.**
- **Missing 3** (the three knowledge credentials). SailPoint publishes an exam preparation guide for each (KB0022224 / KB0022223 / KB0022232), so **buildable against the prep guide**, but no domain weights and no published pass mark.

### Salesforce — `https://trailhead.salesforce.com/credentials`
- **Offers:** ~53 credentials we do not carry across the administrator, architect, developer, consultant, marketing, designer, associate and analyst tracks (Agentforce, Business Analyst, Marketing Cloud, MuleSoft, Tableau, Omnistudio, Revenue Management, Data 360, Experience Cloud, Slack, B2C Commerce, and more).
- **We cover 2 of 55.** Platform Administrator, Platform App Builder.
- **Missing 53.** All **buildable** — Salesforce publishes the exam guide with domains, weights and a pass score per credential. Our published pass scores (68 for Administrator, 73 for App Builder) match the vendor.
- **Contradiction — retired exam we still sell:** our registry sells **SF-PDI, "Salesforce Certified Platform Developer I"**. Salesforce's own developer-track index now lists **"Salesforce Certified Platform Developer"** and **"Salesforce Certified Platform Developer II"** — there is no longer a Platform Developer I. Relabel ours retired-in-ours and point at Platform Developer as the successor.
- **Pharma-relevant:** **Salesforce Certified Agentforce Life Sciences Consultant** is a life-sciences credential we do not carry.

### ServiceNow — `https://www.servicenow.com/services/training-and-certification.html`
- **Vendor page did not load.** `www.servicenow.com/services/training-and-certification.html` and `/products/training.html` both time out from this environment, and `learning.servicenow.com/page/credential-catalogue` redirects to ServiceNow SSO. ServiceNow's own KB article KB0011554 **did** load and confirms the *"Certified System Administrator (CSA) Mainline Exam Blueprint"* exists, so SN-CSA is buildable, but the full catalogue could not be read.

### Snowflake — `https://learn.snowflake.com/en/certifications/`
- **Offers:** SnowPro Core (COF-C03, new umbrella), SnowPro Specialty: Gen AI (GAI-C02), Native Apps (NAP-C02), Snowpark (retiring 1 Nov 2026), SnowPro Advanced: MLOps Engineer, Security Engineer (retiring 1 Dec 2026), Architect (ARA-C01), Data Engineer (DEA-C02), Data Scientist (DSD-C03, retiring 1 Nov 2026), Administrator (ACD-C02), Data Analyst (retiring 1 Dec 2026).
- **We cover 1 of 11.** SnowPro Advanced: Data Engineer.
- **Missing 10, but only 5 are worth building.** Four of the gaps are **being retired by Snowflake** (Snowpark 1 Nov 2026, Data Scientist 1 Nov 2026, Security Engineer 1 Dec 2026, Data Analyst 1 Dec 2026) — do not build them. The real gaps are **SnowPro Core (COF-C03)**, Architect, Administrator, MLOps Engineer, Gen AI and Native Apps.
- Snowflake publishes the exam outline but **no domain weights and no pass mark**.
- **Watch item:** Snowflake's own domain is the *Industry Cloud for Life Sciences*; the SnowPro Core certification is the natural anchor for life-sciences data-platform learners.

---

## 2. The managerial and project-leadership space

We have **nothing** here. The space is large, cheap to enter in terms of build cost, and split cleanly into two camps: vendors that publish an exam blueprint, and vendors whose "certification" is really a course certificate.

**Vendor pages read:** Scrum Alliance (`scrumalliance.org/certifications` + the CSM credential page), Scrum.org (`scrum.org/pathway/psm-i`), Axelos (`axelos.com/certifications`), PeopleCert (`peoplecert.org/browse-certifications` and its ITIL / PRINCE2 / Lean Six Sigma / change-risk category pages), APM (`apm.org.uk/qualifications-and-training`), Prosci (`prosci.com/solutions/training-programs/change-management-certification-program`), ASQ (`asq.org/certification`), IASSC (`iassc.org/lean-six-sigma-certifications` and `/lean-certifications`), Scaled Agile (`scaledagile.com/certification`).

**The blueprint question, answered per issuer:**

| Issuer | Credential | Publishes an exam blueprint? | Notes |
|---|---|---|---|
| PeopleCert | PRINCE2 (6 variants) | **Yes, as a separate syllabus PDF** — not linked from the product page text we read | Pass mark published per product; no weights on the page |
| PeopleCert | ITIL 4 (10 practitioners, 10 specialists, leader, sales, modules) | **Yes, as a syllabus PDF** | ITIL 4 Foundation pass mark 65% published on page |
| PeopleCert | ITIL (Version 5) module set | Syllabus PDF | New release, sold alongside ITIL 4 |
| PeopleCert | Lean Six Sigma (IASSC delivery) | Syllabus PDF | IASSC now routes all Lean Six Sigma to PeopleCert (products 43 and 47) |
| PeopleCert | COBIT, Change Management | Syllabus PDF | Governance/managerial |
| APM | PMQ, PFQ, Risk Certificate, EVM | **Yes** — full syllabus, 24 study areas mapped to the APM Competence Framework, plus a sample paper | No weights, no numeric pass mark |
| Scrum Alliance | CSM, A-CSM, CSP-SM, CSPO, A-CSPO, CSP-PO, CSD, A-CSD, CSP-D, CAF, CAL 1/2, CASP | **Partial** — learning-objective lists (CSM Learning Objectives, Scrum Foundations objectives) but **no weighted outline and no pass mark** | 15 credentials; buildable against objectives only |
| Scaled Agile | SAFe SP, SSM, POPM, SA, SPC, LPM, RTE, SASM, SDP, ARCH, ASE, LSSP, APM, SHWP, ASPC + 3 AI-Native | **Partial** — competencies per exam, **no weights, no pass mark**, and certification is tied to an authorised course | 18 credentials |
| Scrum.org | PSM I, PSM II, PSO I/II, PSLS | **Unknown — page did not load** (HTTP 202, empty body, bot protection) | Must be re-read by hand |
| Prosci | Prosci Change Management Certification | **No.** It is a 3-day instructor-led programme with a PCT assessment and a capstone, not a proctored exam. Prosci publishes ADKAR and the ProChange Model (its own methodology, free) but no exam domains, no weights, no pass mark | The archetypal "training-course certificate" |
| ASQ | CQE, CQA, CMQ, CQIA, Six Sigma / Lean Six Sigma belts | **Unknown — page did not load** (Cloudflare "Just a moment…" 403). ASQ is known to publish exam outlines, but nothing was read from the vendor's page, so nothing is asserted here | Must be re-read by hand |
| Axelos | — | **Does not exist any more.** Axelos was absorbed into PeopleCert; there is no separate Axelos catalogue to build | PRINCE2/MSP/MoR/ITIL/Change all live under PeopleCert |

**Findings in a sentence:** the managerial space is buildable where a vendor publishes a syllabus PDF (PeopleCert and APM), partially buildable where only learning objectives exist (Scrum Alliance and Scaled Agile), and **not buildable at all** where the "certification" is a course (Prosci, and the ASQ/IASSC belt programmes once they are retrieved). Two of the biggest names in the space — **Scrum.org (PSM I / PSM II)** and **ASQ** — could not be read at all and need a manual check before anything is promised.

---

## 3. The pharmaceutical and life-sciences space

We have **nothing** here either, and the evidence is more sobering than the managerial space.

**Vendor pages read:** ISPE (`ispe.org/training/certificate-programs` plus the GAMP Essentials certificate page), Veeva (`veeva.com`), BioPlan Institute, ACRP (`acrpnet.org/certification` — the main clinical-research body), ICH (`database.ich.org`).

| Issuer | What it offers | Publishes an exam blueprint? |
|---|---|---|
| **ISPE** | 9 certificate programmes: GAMP® Essentials, GMP Refresher, Pharmaceutical Water Systems, Good Engineering Practices, Biopharmaceutical Essentials, Quality Management Maturity, Quality Essentials, Regulatory CMC Essentials, QC Lab Testing Fundamentals | **No, and it is not a certification exam.** ISPE's own site describes each as *"Type: Certificate – Learning Pathway"* with *Key Learning Objectives* and a knowledge assessment. ISPE also states plainly: *"Certificates issued are recognized by ISPE; they are not currently recognized by any regulatory authority or any other external agency."* No weights, no pass mark. |
| **ACRP** | ACRP-CP, CCRC (Clinical Research Coordinator), CCRA (Clinical Research Associate), CPI (Principal Investigator), ACRP-MDP, ACRP-PM | **Not reachable.** No per-exam objectives document was found on the credential pages read. ACRP is the most credible clinical-research exam body and we carry one credential under a wrong code. |
| **Veeva** | Veeva's life-sciences product suite (Veeva Study, Veeva Training, Veeva Safety, Veeva SafetyDocs, Veeva Safety Workbench, Veeva Safety Signal, Veeva EHS, Medical CRM, Falcon) | **Unreachable.** `certification.veeva.com` and `veevauniversity.com` both fail DNS resolution; `www.veeva.com` loads but is a product-marketing site with no certification programme listed. Veeva is *the* life-sciences SaaS vendor and a recruiter requirement in most pharma — worth a manual hunt. |
| **BioPlan Institute** | Bioprocess / biosimilar process-engineering credential family | **Unreachable** — `bioplaninstitute.com` and `www.bioplaninstitute.com` both fail DNS resolution. |
| **ICH-GCP** | The E6(R3) Good Clinical Practice guideline itself | **Not a certification body.** ICH publishes a guideline, not an exam. ACRP has a page on how ICH E6(R3) changes affect *its* exams. |
| **RAPS** | Regulatory affairs certifications | **Not retrieved in this pass.** Regulatory affairs is the largest remaining pharma gap. |
| **ACON** | Clinical research certifications | **Not retrieved in this pass.** |
| **ASQ** | CQE, CQA, CQIA, CMQ, Six Sigma belts (also a quality body relevant to pharma GMP) | **Unreachable** (Cloudflare 403). ASQ's CQE/CQA are the credentials a pharma quality professional most often holds, and ASQ does publish exam outlines — but we could not read the vendor's page, so no list is asserted. |

**Findings in a sentence:** the life-sciences space is the weakest of the three: the one body we could actually read (**ISPE**) publishes *learning-pathway certificates*, explicitly **not recognised by any regulatory authority**, which means there is no certification exam to mock; the most credible exam body (**ACRP**) publishes no reachable objectives document; and the two most commercially important vendors for pharma professionals (**Veeva** and **BioPlan**) plus **ASQ** could not be reached at all. The one genuinely buildable, high-demand pharma credential we can see is **Salesforce Certified Agentforce Life Sciences Consultant** (a Salesforce credential, in the Salesforce vendor row) — and **ACRP CCRC/CCRA/CPI** if their outlines can be obtained.

---

## 4. What to build next

Ordered by (candidates likely to sit the exam) × (whether a vendor blueprint is published). Fifteen entries, one line each.

| # | Vendor | Exam | Blueprint? | Why |
|---|---|---|---|---|
| 1 | CompTIA | **Project+ (PK0-005, V5)** | **Yes** | The single largest unmanaged-vendor gap we can build today: project-management exam, objectives published, maximum 90 questions, and it lands directly in the managerial space the user asked for. |
| 2 | PeopleCert | **ITIL 4 Foundation syllabus-driven module set (10 practitioner + 10 specialist + leader + sales)** | **Yes** (syllabus PDF) | Enormous candidate volume across IT service management; modules are short and share one syllabus style, so 30 exams from one blueprint template. Must pull the syllabus PDFs. |
| 3 | PeopleCert | **PRINCE2 Foundation/Practitioner/Professional + Agile + Programme + Portfolio + MoR + P3M** | **Yes** (syllabus PDF) | The most widely held governance credential in the UK and Europe, and the managerial space's centre of gravity. Six product pages, one syllabus pattern. |
| 4 | LPI | **Linux Essentials (010-100) + Security Essentials (010-200) + Web Development Essentials (010-300) + Open Source Essentials (010-500)** | **Yes** (free objectives PDF) | Highest candidate-per-effort ratio in the audit: four free public objectives PDFs, entry-level exams, enormous Linux-course funnel. |
| 5 | ISACA | **COBIT 19 Foundation + COBIT 2019 Design & Implementation** | **Yes** (candidate guide) | Direct answer to the managerial/governance request; both are short, heavily-sited credentials with published objectives and a pass mark. |
| 6 | Microsoft | **Azure Fundamentals AI-900 + Azure Data Fundamentals DP-900 + Power Platform Fundamentals PL-900** | **Yes** (study guide) | Three cheap fundamental exams, published study guides, and a large funnel from the Microsoft fundamentals track we already own two of. |
| 7 | CompTIA | **Data+ (DA0-002) + Server+ (SK0-005) + SecAI+ (CY0-001)** | **Yes** (objectives + exam series code) | Fills three of the four holes in our CompTIA fundamental line; all publish version, code, question count and pass mark. |
| 8 | Cisco | **CCNP Wireless / CCIE Wireless core (350-101 WLCOR) + CCNP Wireless concentrations (300-110, 300-120)** | **Yes** (exam topics) | A brand-new Cisco track that is entirely absent from our catalogue; wireless is one of the largest Cisco hiring segments. Cisco publishes topics but no weights or pass mark. |
| 9 | Kubernetes / CNCF | **CKS (Certified Kubernetes Security Specialist)** | **Yes** (open-sourced curriculum) | Strong demand, fully public curriculum, and the natural companion to the CKA/CKAD we already carry. |
| 10 | Red Hat | **EX294 RHCE + EX342 Advanced System Administrator in Enterprise Linux** | **Yes** (exam objectives) | Fixes a wrong code we are shipping (we call RHCE EX342) and adds the genuinely high-demand enterprise-Linux engineer exam. |
| 11 | CompTIA | **Security+ SY0-801 (V8)** | **Yes** (objectives) | Our Security+ entry is on the retiring V7; V8 is the current exam and Security+ is the largest exam taker base in the industry. Rebuild on V8 rather than V7. |
| 12 | Databricks | **Data Engineer Associate + Data Analyst Associate + Machine Learning Associate** | **Yes** (blueprint + objectives) | The Databricks path every customer uses, and we only carry the Professional. One blueprint template, three exams, and it maps to the data-engineering demand we already serve. |
| 13 | Snowflake | **SnowPro Core (COF-C03)** | **Yes** (outline) | Snowflake's new umbrella certification that replaces the four exams it is retiring; build the one that will still exist in 2027 rather than the four that will not. |
| 14 | APM | **APM Project Management Qualification (PMQ)** | **Yes** (syllabus, 24 study areas) | The strongest pure-managerial credential whose blueprint is confirmed readable on a vendor page — no PDF hunting required, and a sample paper is published. |
| 15 | HashiCorp | **Vault Associate (003) + Terraform Infrastructure Engineer Professional** | **Yes** (exam objectives) | Cheap, objective-led builds on top of the Terraform Associate we already own, in a market with heavy self-study demand. |

**Explicitly not on the list, and why:** Prosci (course certificate, no exam); ISPE (learning-pathway certificate, not recognised by any regulator, no weighted outline); Scaled Agile (18 credentials but no weights, no pass mark, and certification is welded to an authorised course); the four retiring Snowflake exams (Snowpark, Data Scientist, Security Engineer, Data Analyst); and every Cisco and Red Hat exam where the only thing missing is a domain weight — those are buildable but need a house-style decision on how to present an unweighted blueprint, which is a product question, not a sourcing one.

**Before any of this is promised, five vendor pages must be read by hand** (all were blocked to automated access on 2026-10-21): **PMI** (HTTP 403, Akamai), **CyberArk** (JS app / now Palo Alto's Idira), **ServiceNow** (timeout + SSO redirect), **Scrum.org** (HTTP 202 bot protection), and **ASQ** (Cloudflare challenge). **SAP's** catalogue index also needs a manual enumeration, and **Veeva** and **BioPlan** need a DNS/route check.

---

## 5. Contradictions with what we already hold

Ordered by how much they will hurt.

| Severity | Vendor | What we hold | What the vendor's page says |
|---|---|---|---|
| **Critical** | Microsoft | DP-203 = *Azure Data Engineer Associate*, status `current` | *"This certification and the renewal assessment are retired"*, retirement date **03/31/2025**. **A retired exam we are still selling.** |
| **Critical** | Salesforce | SF-PDI = *Salesforce Certified Platform Developer I*, status `current` | The developer track now lists *Salesforce Certified Platform Developer* and *Platform Developer II* only. **The credential no longer exists; relabel and point at the successor.** |
| **High** | AWS | ANS-C01 = *Advanced Networking Specialty*, status `retired` 2026-08-25, no successor | AWS lists it as *"AWS Certified Advanced Networking - Specialty (retires December 31, 2026)"*. **Wrong status and wrong date — it is still on sale.** |
| **High** | Red Hat | RHCE = **EX342** | EX294 is the *"Red Hat Certified Engineer exam"*; EX342 is the *"Red Hat Certified Advanced System Administrator in Enterprise Linux"*. **Wrong exam code.** |
| **High** | CompTIA | PenTest+ = **PT-001** | CompTIA publishes **PT0-003 (V3)**. **Wrong code.** |
| **High** | CompTIA | Security+ = SY0-701 (V7) | **V8 / SY0-801** is now the current version (V7 retires English 11 Jun 2027). **Out of date.** |
| **High** | CompTIA | CySA+ = SY0-701 (V3) | **CySA+ V4** is the new version (V3 English exam retires 22 Dec 2026). **Out of date** (and the V4 code needs confirming). |
| **Medium** | Microsoft | SC-401 = *Information Protection and Compliance Administrator Associate* | Microsoft renamed it ***Information Security Administrator Associate***. SC-400 (the old name) is retired. **Renamed credential.** |
| **Medium** | ACRP | id `ACRP-CCRP`, code `CCRP`, name *ACRP Certified Professional (ACRP-CP)* | ACRP uses **ACRP-CP** for Certified Professional and **CCRC** for Certified Clinical Research Coordinator. **Wrong code and two credentials conflated.** |
| **Medium** | Oracle | OCI Architect Associate code = `OR-OCAA-1072` | The real Oracle code is **1Z0-1072-24**. **Not a real exam code.** Our id `OR-OCAAP-1067` also contradicts its own code `1Z0-183`. |
| **Medium** | CompTIA | A+ = 220-1201 only | A+ is **two** exams: 220-1201 Core 1 **and 220-1202 Core 2**, same version required. **Incomplete.** |
| **Low** | Google Cloud | `GCP-PDO` contract `examUrl` = `…/certification/cloud-database-engineer` | That is the **Cloud Database Engineer** page; DevOps Engineer is `…/certification/cloud-devops-engineer`. The `GCP-PCDE` contract has the same URL. **The two contract URLs are swapped.** |
| **Low** | Microsoft | `SC-401` contract `examUrl` = `…/information-security-administrator` and the registry name says "Information Protection and Compliance" | The URL is right (Microsoft did rename it); the registry *name* is stale. |
| **Low** | Snowflake | `SF-CERT-ADV` code `DEA-C02` | Correct for Snowflake, but **collides with the AWS Data Engineer code space** (AWS is DEA-C01, Snowflake is DEA-C02). Always qualify with the vendor. |

Two further data-quality notes. First, our `EXAM_CONTRACTS.json` still records the **AWS SOA** entry as needing to be read as CloudOps Engineer — that note is now closed (the guide slug is still `sysops-administrator-associate-03`, and the credential is genuinely named CloudOps Engineer). Second, `data/exam-status.json` was flagged in that same note as still saying `SOA-C02`; that file was not modified by this audit.

---

*Audit performed 2026-10-21. Every URL checked is recorded per row in `seed/raw/COVERAGE_GAPS.json` (`checkedUrl`, `checkedAt`). Placeholder rows with `examCode: "UNKNOWN"` and `placeholder: true` mark the 13 vendor pages that could not be reached; they are not exams and are excluded from all gap counts in this report.*
