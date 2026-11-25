# Previous-Year Papers: what may be published, and what we do instead

Research note, 25 November 2026. **This is not legal advice.** It records what each
body publishes, and the pattern we use to build original questions from it.

## The one distinction that matters

Two separate questions get confused constantly:

1. **Is the paper publicly downloadable?** — a question of availability.
2. **May we republish its text in our product?** — a question of licence.

The answer to (1) is often yes. The answer to (2) is almost always **no**, because
copyright in the paper is retained by the examining body even when the PDF is free.
"Free to download" is not "free to redistribute".

So there are only three safe moves:

| Move | Safe? | Notes |
|---|---|---|
| Link to the body's own past-paper page | Yes | The learner downloads from the source. No copying. |
| Author original questions modelled on the published pattern | Yes | Facts and question *styles* are not copyrightable; the wording is ours. |
| Copy question text into our bank | **No** | Infringement, and it breaks our "100% Original" promise. |

## What each body publishes

Confidence: **high** where the official site was checked directly; **medium** where
the position is well-established practice but no licence page was read.

### Government and education bodies — papers published openly

| Body | Papers published | Answer keys | Copyright position |
|---|---|---|---|
| **GATE** (IITs / IISc) | Yes — 2007 to current, bulk download, no login | Yes, 2021 onward year-wise | "© Copyright GATE-20XX, IIT …" — retained |
| **UPSC** | Yes — Prelims and Mains, back to 2013+ | Some years | "Content Owned by Union Public Service Commission" |
| **SSC** | Yes, via ssc.gov.in; also widely mirrored | Yes | Retained; SSC has reportedly restricted circulation of some papers |
| **NTA** (NEET, JEE Main, CUET) | Yes — papers and keys per session | Yes | Retained |
| **State PSCs, CBSE, ICSE, NIOS** | Generally yes | Varies | Retained |

Practical read: these bodies *want* candidates to practise on real papers, which is
why they publish. That makes **linking** unambiguously fine, and makes
**pattern-based authoring** the right way to add volume.

### Professional certification bodies — papers NOT published

These sit under candidate agreements with confidentiality clauses. Reproducing
their questions can mean revocation of the certification and legal action; the
"braindump" sites they pursue are exactly this.

| Body | Our courses affected |
|---|---|
| **CompTIA** (A+, Network+, Security+, CySA+, PenTest+, …) | ct-*, comptia-* |
| **Microsoft** (AZ, SC, MS, AI, DP, PL) | az-*, sc-*, ms-*, ai-*, dp-*, pl-* |
| **Cisco** (CCNA, CCNP, CCIE, CCST) | ccna*, ccnp*, ccie*, ccst* |
| **AWS** | aws-* |
| **ISC2** (CISSP, CCSP, SSCP, CC, …) | isc2-* |
| **ISACA** (CISA, CISM, CRISC, CGEIT) | isaca-* |
| **PMI** (PMP, CAPM) | pmi-* |
| **Salesforce, Okta, SailPoint, ServiceNow, Snowflake, Databricks, HashiCorp, Red Hat, SUSE, Oracle, SAP, PMI, PeopleCert, Axelos** | sf-*, okta-*, sail-*, or-*, sn-*, dbx-*, tf-*, rh*, suse-*, pmi-*, itil*, prince2* |

### Partial publishers — some material released, full papers not

| Body | What is public | Notes |
|---|---|---|
| **ACCA** | Past exam questions with examiner reports | Genuinely published; a real exception |
| **CFA Institute** | Practice questions, some past-paper style items | Full exams secure |
| **FRM (GARP)** | Practice questions | Full exams secure |
| **AICPA / NASBA (CPA)** | Sample tests, blueprints | Full papers not released |
| **NCSBN (NCLEX)** | Sample items, test plans | Secure exam |
| **AAMC (MCAT)** | Section bank, practice exams | Actual items secure |
| **GMAC (NMAT/GMAT)** | Official practice questions | Actual items secure |
| **ETS (TOEFL/GRE)** | Practice tests, some released items | Full secure papers not public |
| **College Board (AP/SAT)** | Free-response questions, practice sets | Secure MC not public |

## What we do instead — the pattern-based method

This is what the authoring swarm already does, and it is both legal and effective:

1. **Take the published blueprint, not the paper.** Every GATE/UPSC/SSC paper's
   structure is public (domains, weights, question types, marking). We author
   against that.
2. **Mine recurring *topics*, never wording.** Past papers show which concepts
   repeat (GATE CS: cache mapping, deadlocks, normal forms; SSC CGL: percentage,
   series, blood relations). We write fresh items on those topics.
3. **Match the cognitive demand, not the sentence.** If the real paper asks for a
   two-step calculation with a distractor from a sign error, ours does the same —
   with different numbers and different wording.
4. **Keep every item original and labelled as such.** `source: "authored"`, and the
   site's "100% Original" claim stays true.
5. **Link out for the real thing.** Each exam page can carry an official
   past-paper link (the repo already has `exam_links` and `/go/:examId`), so a
   learner who wants the genuine paper gets it in one click from the source.

## Volume consequence

Pattern-based authoring scales with the blueprint, not with the number of papers
that exist. That is why the practical target is **4–5× the exam length** (e.g. 400+
for a 100-question exam): enough that repeated practice keeps producing unseen
items, which is what a real past-paper archive gives a learner.

## Open items

- Confirm the exact licence wording on each official downloads page before we add
  deep links (medium confidence above is not a substitute for reading the terms).
- Decide whether to surface official past-paper links per exam page (needs the
  `exam_links` wiring and a per-exam URL).
- ACCA is the one body where past questions are genuinely published; worth a
  separate look if we expand that course.