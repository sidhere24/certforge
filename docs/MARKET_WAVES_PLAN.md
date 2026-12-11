# Market waves plan — certification demand vs our catalogue (11 Dec 2026)

Status: **Wave A built 11 Dec 2026** (SOC Analyst, Azure Administrator,
AWS Architect, Data Engineer, ServiceNow, Network Engineer, Salesforce
Administrator — all verified per track and committed). Waves B, C and D
below remain **awaiting owner go-ahead** on the decisions at the end.

## Method (read this before trusting any number below)

- ~200 job postings/listings reviewed across batches (Dec 2026 indexed
  pages): India (Bengaluru, Hyderabad, Pune, Chennai, Noida, Kochi,
  remote-India) and global (US, UK/EU, remote). ~25 read in full text
  (Entra deep-dive: 5; Azure/AWS/GCP/SOC/data/AI/ServiceNow/Kubernetes/
  Salesforce/SAP/fresher-IT batches: the rest from detailed listings).
- Aggregate datasets cited with their own methodologies, never blended
  into my counts: CertDemand H1 2026 (US Adzuna, 101 certs, weekly
  snapshots Jan–Jul 2026), Programs.com (2,694 deduplicated cyber
  postings, Apr 2026), infosecjobs.io (live employer boards, Dec 2026:
  CISSP in 20.3% of 3,781 security postings), Ashney India PM market
  (1,160 postings read in full, Nov 2026).
- Board-size numbers (Naukri/Glassdoor keyword totals) are volume
  context only — never counted as postings reviewed.
- Catalogue state measured locally: 223 exam courses + 10 interview
  tracks (Entra IAM, MD-102, MS-102, Intune, Exchange, SharePoint, SCCM,
  Okta, Desktop+Jamf, IGEL — all built and verified 11 Dec 2026; IGEL
  landed last, from its method-style pack with pack L3 as the Expert band).

## What the market is asking for (evidence-tiered)

### Tier 1 — multiple independent signals

- **AI engineering.** CertDemand: AI category +450% H1 2026 (US weekly
  postings), AI-102 +725% (68→561/wk). India postings (Novartis, Micron,
  ABB, NTT DATA, Avanade, Genpact): RAG/agent systems end-to-end —
  Python, embeddings/chunking/reranking, evaluation (groundedness,
  latency, cost), Bedrock/Azure AI Foundry/Vertex, MLOps/LLMOps, CI/CD,
  guardrails. Certs named as differentiators: AI-102, DP-100, AWS ML/
  AI Practitioner, Databricks GenAI.
- **Data engineering.** CertDemand Data +146%; SnowPro +194%; Databricks
  Data Engineer 1,676 US postings (~$140k). India postings (Novartis,
  Wipro, NTT DATA, Capco, Bidgely): SQL + Python mandatory-grade,
  dbt/Airflow, Spark/PySpark, Delta/Iceberg lakehouse, medallion
  architecture, data governance/lineage, Terraform/Git/CI-CD, plus
  GenAI/RAG enablement now expected inside data roles.
- **Cloud architecture (not associate admin).** US: GCP-PCA 1,380
  postings (~$155k), AWS-SA 2,254, AZ-305 present in live boards;
  AZ-104 −36% and GCP-ACE −43% H1 2026 while architect-level held/grew.
  India postings (Wipro, TCS, HCLTech, Randstad, Amazon/AWS, Accenture,
  PwC): landing zones, migrations/modernisation, Well-Architected
  trade-offs, cost/FinOps, IaC (Terraform/Bicep/CDK) + pipelines,
  presales/RFP solutioning at senior levels. AZ-104/AZ-305 still named
  as preferred in the India admin postings sampled — decline is
  US-aggregate, not India-absence.
- **Platform/Kubernetes/DevOps.** CKA +232% (228→758/wk US). India
  postings (Palo Alto Networks Bengaluru, Arm, McAfee, Target, BusPatrol,
  FWC): EKS/GKE/AKS operation, Terraform modules, GitOps (ArgoCD/Flux),
  Helm, observability (Prometheus/Grafana), Backstage/IDP, policy-as-code
  and image signing as senior signals.
- **Security governance + SOC.** CISSP is #1 in every dataset (17.6% of
  2,694 cyber postings; 20.3% of 3,781 live Dec 2026 roles; 388+
  employers). CISM/CISA next; OSCP dominates pentest niche (73% of
  pentester ads name it, US Oct 2026). Security+ has the highest *hard-
  requirement* rate (41% when mentioned; gov/DoD baseline). India fresher
  SOC volume is large and consistent: SIEM triage (Splunk/QRadar/Sentinel),
  EDR/XDR, MITRE ATT&CK, phishing analysis, scripting — Security+/CEH
  named as entry differentiators, skills weighted over certs.
  Caution from Programs.com: 74.8% of cyber postings mention **no**
  certification at all — skills evidence beats cert-name chasing.
- **Project/agile.** US: PMP in 24% of PM-titled ads (14,183 ads);
  TOGAF +233% (2,623/wk, ~$150k), PRINCE2 +213%, CAPM +115%, COBIT +168%.
  India (Ashney, 1,160 full readings): 1,199 open PM roles; PMP named
  30%, PRINCE2 15%, Agile 39%; skills asked: AI/ML 11%, Power BI 11%,
  Azure DevOps 9%, SQL 6%. Jira/MS Project + stakeholder skills constant.
- **Networking.** CCNP in 20% / CCNA 16% of US network-engineer ads.
  India postings (Wipro CCNP-mandatory, Celestica, Blue Yonder, Noida/
  Chennai/Bengaluru): routing/switching depth + SD-WAN, ACI/ISE,
  firewalls (Fortinet/Palo Alto), Azure networking crossover, Python/
  Ansible automation as differentiator, ITIL change discipline.
- **Identity (our home turf).** Entra sample (prior deep-dive, ~50
  postings): Conditional Access, MFA/passwordless, PIM, lifecycle/
  provisioning, governance, PowerShell/Graph automation, SSO protocols,
  AD depth, Sentinel/KQL. SC-300 repeatedly named/preferred. MS-102
  itself **retired 30 Nov 2026** (verified live) — catalogue still
  carries it with status `scheduled` (see hygiene wave).
- **ServiceNow.** India postings (Ameriprise, Siemens Healthineers,
  Datamatics, Northern Trust): CSA required/preferred in most; ITSM/
  CSM/CMDB/catalog depth, Flow Designer/IntegrationHub, ATF, upgrade
  governance, ITIL pairing constant.
- **Salesforce admin.** ADM-201 mandatory/preferred across sampled India
  postings (Numerix, Equifax, Jonas, Emerson): Flow automation, security/
  sharing model, CPQ, reports/dashboards, Agentforce/AI features rising.

## Catalogue gaps (measured, not guessed)

In catalogue today: AZ-900/104/305/400/500/700/800/801/140/204, SC-100/
200/300/400/401/500/900, MS-102, MD-102, MS-700/721, DP-600/700/420,
PL-300, AI-102/103/200/900, AWS (SAA/SAP/DVA/SOA/DEA/MLA/AIF/CCP/SCS/
ANS/DOP), GCP (PCA/PDE/PCD/PCSE/PCNE/PCML/WSA/AGENTIC/SOE…), all main
CompTIA tracks, CCNA/CCNP/CCIE, CKA/CKAD, Terraform Associate, PMP/
CAPM, PRINCE2 (Fdn+Prac), CISSP/CCSP/CISM/CISA/CRISC, OSCP/CEH,
Security+/CySA+/Pentest+, CSA-class ServiceNow, Salesforce ADM-track,
SAP ABAP/FIN (narrower than the S/4HANA consulting market sampled),
Snowflake DEA, Databricks DE Pro, ITIL.

**Missing despite demand evidence:**
TOGAF (+233%) · COBIT Foundation (+168%; CRISC exists, COBIT does not) ·
DP-100 (named differentiator in AI postings) · CSM/PSM/SAFe (22% of
scrum ads) · Google Workspace Administrator · ACCA (+328%, finance
audience) · CSCP/CPIM supply chain (+222%, audience shift) · GIAC family
(GCIH/GSEC/GPEN appear in demand rankings — see legal caution below) ·
Databricks Generative AI Engineer (catalogue has DE Pro; GenAI cert
itself unverified in catalogue).

**Hygiene findings:** MS-102 catalog status is `scheduled` despite the
30 Nov 2026 retirement (course page will not show retired handling);
MS-203 correctly retired as a control check. Several 2026 India postings
still name stale codes (SAA-C02) — our AWS courses are current-code;
postings lagging is normal and not a defect.

## Proposed waves (in order — awaiting go-ahead)

Same operating system as prior waves: subagent per course/track, claims
in `incoming/lab-queue/claims/`, teaching + strict-validator gates,
orchestrator re-verification, manual commits while autosave stays paused.

### Wave A — Interview tracks for proven-demand roles (no pack exists; authored from job evidence + exam theory, Entra-pattern)
A1. SOC Analyst (L1→L2): Security+/CySA+ theory, SIEM triage scenarios,
    MITRE-structured investigations, scripting basics. *Fresher volume in
    India is the largest single funnel we can serve.*
A2. Azure Administrator (AZ-104→305 ladder): landing zones, networking,
    IaC pipelines, cost/governance, incident operations from sampled JDs.
A3. AWS Cloud Engineer → Solutions Architect ladder (SAA theory,
    migration/presales senior band).
A4. Data Engineer (Snowflake/Databricks/DP-600 theory; dbt/Spark/SQL
    labs; AI-readiness/RAG foundations band).
A5. ServiceNow Administrator (CSA theory; ITSM/CMDB/catalog operations).
A6. Network Engineer (CCNA→CCNP ladder; SD-WAN, automation, Azure
    networking crossover).
A7. Salesforce Administrator (ADM theory; Flow/CPQ/Agentforce ops).
Order inside A by (India fresher/mid volume × our existing theory depth):
SOC → Azure Admin → AWS → Data → ServiceNow → Network → Salesforce.

### Wave B — New exam courses for missing demanded certs
B1. TOGAF (demand +233%, $150k medians) — architecture audience.
B2. COBIT Foundation (ISACA governance; pairs with existing CRISC/CISA).
B3. DP-100 Azure Data Scientist (completes the AI ladder beside AI-102).
B4. Scrum certs — pick ONE entry point first (CSM or PSM; SAFe as follow-up).
B5. Google Workspace Administrator (verify current cert name/status first).
Decisions flagged: ACCA and CSCP/CPIM are audience shifts (finance/
supply-chain) — build only on explicit owner say-so. GIAC: demand is
real (GCIH/GSEC in top-10 rankings) but SANS/GIAC content ecosystem is
legally sensitive — recommend **against** building GIAC prep; revisit
only with a licensing decision.

### Wave C — Gap-fill existing high-demand exam courses (Entra-gapfill pattern)
Per-exam, from sampled JD skills: AZ-104 (IaC/GitOps, landing zones,
cost ops, Linux+Windows hybrid admin), AWS SAA (migration strategy,
Well-Architected presales trade-offs, Bedrock/genAI patterns),
GCP PCA (Vertex AI/Gemini, data platforms, presales/PSO patterns),
Security+ (SOC operations depth, MITRE, scripting for analysts),
CCNA/CCNP (SD-WAN, Python automation, cloud networking crossover),
CKA (GitOps/ArgoCD, platform engineering), DP-600/PL-300 (Fabric ops,
governance). Each fill = 1–3 lessons + interview items via harvested
probing questions, gates strict.

### Wave D — Currency & hygiene (small, do early regardless)
D1. MS-102 → retired everywhere (catalog status, course page notice,
    successor guidance; interview track already created carries the note).
D2. Retirement/version sweep of the whole catalogue against vendor
    pages (dates + successors), ordered by demand tier above.
D3. Stale-code mentions in course copy (e.g. SAA-C02-era references).

## Sequencing & effort notes

- Wave D is days, not weeks — do it with Wave A launch.
- Wave A tracks are Entra-pattern builds (1 subagent each, our proven
  pipeline incl. media/labs/verification): roughly a day of pipeline
  time per track in waves of 4–5 parallel agents.
- Wave B courses are full exam builds (the existing BUILD_ALL_EXAMS
  pattern) — the expensive wave; order by demand evidence strength.
- Wave C fills are Entra-gapfill-sized (half-day each) and can interleave
  with A/B by demand.
- Every wave refreshes its own dated market sample inside the product
  (intro lessons / course descriptions) using the honest-labelling rules
  from the Entra sample: counts only where explicitly asked, sample size
  and date printed, indicative not census.

## Risks & limits of this evidence

- Search-index bias: India IT-services/GCC boards and US remote boards
  over-represent; board keyword totals inflate (Naukri "PMP" 50k hits
  includes mere mentions). Aggregate datasets are US-weighted except
  where India postings were sampled directly.
- Cert-name demand ≠ skill demand (Programs.com: 74.8% of cyber postings
  name no cert). Waves therefore teach skills/hands-on ops, with certs as
  the spine — never the reverse.
- Vendor churn is live (MS-102 retired mid-sample; AZ-104 −36% US while
  India postings still name it). Re-verify status at each wave's start.
- GIAC/SANS material sensitivity (see Wave B note).

## Decisions needed from owner

1. Approve wave order A → B → C (+ D immediately), or reprioritise?
2. Wave A first two tracks: SOC Analyst + Azure Administrator as drafted?
3. Wave B scope: TOGAF + COBIT + DP-100 first? Scrum entry point — CSM
   or PSM? Google Workspace Admin in or out?
4. Audience shifts (ACCA, CSCP/CPIM): in or out? GIAC: confirm exclusion?
5. Parallelism: keep 4–5 subagents per wave as before?
