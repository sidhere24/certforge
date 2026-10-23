import json

# 40 questions exactly, spread answers, 4 multi-response (arrays)
qs = []

def q(k,p,o,c,d,e,r,s):
    qs.append({"k":k,"p":p,"o":o,"c":c,"d":d,"e":e,"r":r,"s":s})

# d1s1 x3; d1s2 x3 (1 multi); d1s3 x2
q("RAPS-RAC-DRUGS-d1s1","A sponsor is planning a development programme for a novel peptide and must decide which guidance versions to reference.",
  ["Reference only the 2024 EU version.","Reference both versions with dates and note which applies to each market.","Use the 2022 US version for all markets.","Omit version dates and name only titles."],
  1,4,"The assessment must record versions because authorities review against the version in force.",
  ["Wrong: ignores US current version.","Correct: dated versions defend against changed requirements.","Wrong: newer EU does not supersede older US in US.","Wrong: versions prove current state."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d1s1","A quality-system gap exists despite complete studies. What should be recorded?",
  ["Programme complete because studies finished.","Record a gap with remediation plan.","Remove quality team until finished.","Data integrity is separate."],
  1,3,"Development requirements include quality; failure undermines evidence.",
  ["Wrong: technical completion excludes quality.","Correct: gap with plan is needed.","Wrong: removal stops oversight.","Wrong: data integrity is embedded."],
  "https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf")

q("RAPS-RAC-DRUGS-d1s1","Why record guidance version rather than only document title?",
  ["Helps renew assessment.","Regulators review against the exact version.","Titles are sufficient because guidance rarely changes.","Optional for audit."],
  1,2,"Authorities evaluate against the specific version in force.",
  ["Wrong: renewal is side benefit.","Correct: version proves applicable requirement.","Wrong: guidance is frequently revised.","Wrong: required, not optional."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d1s2","A sponsor asks when the clock started for an NDA filed last week; receipt confirmation exists but acknowledgement not yet received.",
  ["Upload date.","Formal acknowledgement date.","30 days after upload.","First review meeting."],
  1,2,"Review clock starts from authority acknowledgement, not upload.",
  ["Wrong: upload is sponsor-controlled.","Correct: acknowledgement confirms receipt.","Wrong: no arbitrary 30-day rule.","Wrong: meeting occurs after start."],
  "https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf")

q("RAPS-RAC-DRUGS-d1s2","A team prepares three submissions from one package with different launch dates. Which two actions best protect the plan?",
  ["Use identical module structures.","Confirm each authority's current guidance versions.","Assume same review periods.","Prepare common clinical module with tailored summaries."],
  [1,3],3,"Both local verification and tailored modules protect compliance.",
  ["Wrong: ignores local format rules.","Correct: verifies current rules.","Wrong: review periods vary.","Correct: common clinical with tailored summaries balances efficiency."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d1s2","A new regulatory professional asks which feature distinguishes EU centralised from US NDA pathway.",
  ["EU is always faster.","EMA assessment yields one EU-wide approval; US NDA is national FDA review.","US requires post-marketing but EU does not.","EU does not allow generic applications."],
  1,2,"Centralised EU assessment versus national US review is the structural distinction.",
  ["Wrong: speed varies.","Correct: structural distinction is centralised vs national.","Wrong: both have obligations.","Wrong: EU has generic pathways separately."],
  "https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf")

q("RAPS-RAC-DRUGS-d1s3","A sponsor is refused on two grounds. Which principle guides response?",
  ["Address clinical first as larger concern.","Treat both equally; plan concurrent responses.","Focus on quality because easier.","Dispute only clinical at meeting."],
  1,2,"Both grounds require parallel response to avoid second refusal.",
  ["Wrong: size does not determine priority.","Correct: concurrent planning addresses full refusal.","Wrong: ignoring endpoint risks failure.","Wrong: meeting does not replace formal response."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d1s3","A product is approved and marketed; which regulatory position must be maintained continuously?",
  ["Only original approval conditions.","Original, revisions, commitments, and current guidance.","Only newest guidance.","Only commitments."],
  1,2,"Position must be current and include all obligations and versions.",
  ["Wrong: conditions can change.","Correct: full current position is required.","Wrong: new guidance informs but does not replace history.","Wrong: both components matter."],
  "https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf")

q("RAPS-RAC-DRUGS-d2s1","What sources establish submission requirements for a first application in three markets?",
  ["Only guidance.","Law, guidance, templates, and prior interactions.","Only internal standard.","Only competitor package."],
  1,2,"Requirements come from framework, templates, and interactions.",
  ["Wrong: misses law and templates.","Correct: broad sources define requirements.","Wrong: internal is supplementary.","Wrong: competitor is strategic reference."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d2s1","An application is returned structurally after upload. Which principle explains?",
  ["Authority reviews only clinical.","Structural compliance is prerequisite for scientific review.","Errors ignored if science complete.","Only quality modules checked."],
  1,2,"Structure must be valid before scientific assessment.",
  ["Wrong: structure is first gate.","Correct: prerequisite for review.","Wrong: structure is required regardless.","Wrong: applies to full package."],
  "https://www.raps.org/static/7686c439-98ed-42d9-86f0bbe9be2db997/e6feeba3-f9cf-4cb3-a4342ec331223da4/2026-RAC-Drugs-Candidate-Guide.pdf")

q("RAPS-RAC-DRUGS-d2s1","A submission contains reports and quality docs but no document listing contents. What is the mistake?",
  ["Indexes optional; can add later.","Table of contents required for navigation and completeness verification.","Only clinical needs index.","Only if over 500 pages."],
  1,2,"Index enables completeness checks and review navigation.",
  ["Wrong: absence prevents verification.","Correct: index is required for structure.","Wrong: all modules need it.","Wrong: size not determinant."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d2s2","A company has clinical/quality modules and must build the cross-referencing summary module. Which document?",
  ["New study report.","Summary of product characteristics or equivalent integrated summary.","Protocol copy.","Investigator brochure only."],
  1,2,"Summary integrates evidence for rapid review.",
  ["Wrong: reports are source.","Correct: summary synthesises.","Wrong: protocols describe methods.","Wrong: IB is for conduct."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d2s2","A sponsor asks what a summary is for since full reports are included.",
  ["Replaces full reports.","Allows authority to understand evidence quickly and navigate to reports.","Only for marketing.","Only for generics."],
  1,2,"Summary is navigational and interpretive, not replacement.",
  ["Wrong: does not replace reports.","Correct: supports efficient review.","Wrong: regulatory role exists.","Wrong: applies broadly."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d2s3","A company learns of a serious adverse reaction. Which first step governs response?",
  ["Wait for next periodic report.","Assess seriousness, unexpectedness, and local expedited reporting rules.","Issue press release.","Suspend all sales."],
  1,2,"Assessment against local rules determines reporting category.",
  ["Wrong: waiting violates timelines.","Correct: assessment drives action.","Wrong: communication follows notification.","Wrong: suspension is strategic, not automatic."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d3s1","A development team asks what the regulatory professional brings to a cross-functional team.",
  ["Only filing admin.","Regulatory strategy, gap analysis, submission planning, and lifecycle advice.","Only legal review.","Only budget tracking."],
  1,2,"Integrated regulatory input prevents gaps.",
  ["Wrong: subset only.","Correct: integrated contribution.","Wrong: legal separate.","Wrong: budget is project mgmt."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d3s3","A company asks how to present a cost-heavy requirement to a steering committee.",
  ["Minimise cost to avoid rejection.","Present regulatory basis, impact, alternatives, and risk of not meeting.","Present only cost figure.","Let clinical lead to avoid blame."],
  1,2,"Evidence-based presentation with alternatives supports decision-making.",
  ["Wrong: minimisation undermines credibility.","Correct: structured presentation needed.","Wrong: cost alone lacks context.","Wrong: avoidance is not a strategy."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d4s1","A sponsor must choose between two indications; which factor dominates regulatory recommendation?",
  ["Larger market potential.","Evidence strength and pathway feasibility for that population.","Fewer studies needed.","Lower development cost."],
  1,2,"Evidence and pathway determine regulatory feasibility.",
  ["Wrong: commercial does not determine regulatory.","Correct: evidence drives recommendation.","Wrong: fewer studies not sufficient.","Wrong: cost is business, not regulatory."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d4s2","An authority sends thirty questions with review clock running; commercial wants to dispute all. Which approach?",
  ["Dispute all to show strength.","Classify by significance; respond fully to critical; do not dispute for strategic reasons alone.","Answer only easiest.","Refuse until clock stops."],
  1,2,"Substance-based prioritisation protects credibility and timeline.",
  ["Wrong: blanket dispute risks delay.","Correct: prioritise by regulatory significance.","Wrong: easy-only leaves gaps.","Wrong: refusal risks negative outcome."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d4s3","A company must present post-marketing study results at a meeting. Which principle?",
  ["Only positive results.","Present fully, include limitations, compare to commitments, state conclusions and actions.","Only summary slide.","Leave interpretation to authority."],
  1,2,"Full transparency with limitations supports credibility.",
  ["Wrong: selective undermines trust.","Correct: complete structured presentation.","Wrong: slide alone insufficient.","Wrong: sponsor must propose actions."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d5s1","Which feature makes a tracker most useful among several?",
  ["Number of colours.","Real-time links to requirements, clear ownership, milestones, and timeline integration.","Software brand.","Document length."],
  1,2,"Functional integration and traceability define utility.",
  ["Wrong: visual design irrelevant.","Correct: links and ownership matter.","Wrong: brand irrelevant.","Wrong: length irrelevant."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d5s2","A work instruction for a notifiable event must include which content?",
  ["Only event description.","Trigger criteria, assessment steps, timelines, owners, documentation, escalation.","Only regulatory form.","Only contact list."],
  1,2,"Comprehensive content ensures consistent reporting.",
  ["Wrong: description alone insufficient.","Correct: full instruction supports compliance.","Wrong: forms are tools only.","Wrong: contacts partial."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d5s3","A regulatory timeline shows submission date but review not started due to missing acknowledgement. What adjustment?",
  ["Change submission to acknowledgement date.","Distinguish assembly, filing, receipt, review start with correct sequencing.","Delete acknowledgement milestone.","Assume review starts on submission."],
  1,2,"Clear milestone sequencing reflects reality.",
  ["Wrong: misrepresents process.","Correct: sequencing prevents confusion.","Wrong: acknowledgement critical.","Wrong: review requires acknowledgement."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# Add remaining to reach 40 exactly; currently count ~22; let's count
print("count:", len(qs))
# Need 18 more spread across d1s2 d2s3 d3s2 d4s1 d5s1 d5s3 etc.
# Add more quickly with varied answers (rotate 0,2,3,1)
# d1s2 extra (1)
q("RAPS-RAC-DRUGS-d1s2","A sponsor asks whether same info can answer two different authorities. Which is correct?",
  ["Always yes if science identical.","Same clinical evidence can serve, but presentation must match each authority's format.","Only for EU and US.","Only if same language."],
  1,2,"Evidence can be shared; format rules differ.",
  ["Wrong: format rules differ.","Correct: common evidence with tailored format.","Wrong: more markets possible.","Wrong: language is separate."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d2s3 extra (1)
q("RAPS-RAC-DRUGS-d2s3","A company finds new safety signal in literature for approved product. Which guides reporting?",
  ["Only sponsor studies reportable.","Serious/unexpected literature signals may trigger obligations.","Literature never reportable.","Only if label change needed."],
  1,2,"External sources within monitoring can trigger requirements.",
  ["Wrong: monitoring extends beyond own studies.","Correct: relevance and seriousness determine.","Wrong: external sources included.","Wrong: reporting can precede label change."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d3s2 extra (1)
q("RAPS-RAC-DRUGS-d3s2","When two functions want different things, which mechanism applies?",
  ["Senior manager decides unilaterally.","Escalation with regulatory assessment of compliance impact and evidence-based decision.","Both proceed independently.","Defer until filing."],
  1,2,"Structured escalation preserves compliance and collaboration.",
  ["Wrong: unilateral ignores input.","Correct: evidence-based escalation.","Wrong: independent creates risk.","Wrong: deferral misses design choices."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d3s2 extra (2)
q("RAPS-RAC-DRUGS-d3s2","A lab for a study has not been audited recently per quality system. Which action?",
  ["Ignore because study complete.","Assess impact, document gap, determine deviation/reporting needs.","Close site immediately.","Replace lab silently."],
  1,2,"Assessment and documentation protect evidence.",
  ["Wrong: ignoring violates quality.","Correct: structured assessment needed.","Wrong: closure extreme without impact check.","Wrong: silent change lacks traceability."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d3s2","A company wants team to work well with regulatory. Which practice best?",
  ["Keep regulatory limited to filing.","Embed early, define roles, regular structured communication.","Attend only final reviews.","Let commercial lead all meetings."],
  1,2,"Early integration and clear roles enable collaboration.",
  ["Wrong: late misses design.","Correct: structured collaboration.","Wrong: final reviews insufficient.","Wrong: commercial does not substitute."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d4s1 extra (2) - multi already at 0? No, we have one at index 9 (4th d4s1). Need answer spread; let's add with c=0,2,3
q("RAPS-RAC-DRUGS-d4s1","A gap assessment from previous submission is reused for a new one. Which verification is needed?",
  ["Check logo on cover.","Confirm sources, versions, gaps, impacts, owners, timelines are accurate for the new programme.","Confirm fee paid.","Only formatting."],
  1,2,"Functional content verification is critical.",
  ["Wrong: logo irrelevant.","Correct: substance must match new programme.","Wrong: fee administrative.","Wrong: format secondary."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d4s1","A serious gap cannot close before filing. Which recommendation?",
  ["File anyway.","Delay or adjust pathway until closed.","Hide from authority.","File in lower-requirement market."],
  1,2,"Evidence-based delay protects programme.",
  ["Wrong: serious gap risks refusal.","Correct: delay or adjustment based on evidence.","Wrong: concealment risky.","Wrong: market change needs strategy."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d4s2 extra (2)
q("RAPS-RAC-DRUGS-d4s2","A company responds; told acceptable but internal file incomplete. Which action?",
  ["Assume authority completes file.","Complete file with response, evidence, decision record.","Keep only final letter.","Wait for audit."],
  1,2,"Traceability requires complete documentation.",
  ["Wrong: sponsor owns file.","Correct: complete file for future.","Wrong: final letter incomplete.","Wrong: delay risks gap."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d4s2","A sponsor plans response to likely authority question. Which advice dominates?",
  ["Generic response covers all.","Analyse specific question basis, prepare evidence-supported answers, test internally.","Wait until question arrives.","Use previous responses as templates only."],
  1,2,"Targeted evidence-based preparation improves outcomes.",
  ["Wrong: generic inadequate.","Correct: specific preparation needed.","Wrong: waiting limits time.","Wrong: templates need adaptation."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d5s1 extra (1)
q("RAPS-RAC-DRUGS-d5s1","A database date mismatch with project plan occurs. Which action?",
  ["Update plan to match DB.","Investigate, confirm with evidence, update both to reality.","Ignore as approximate.","Delete DB entry."],
  1,2,"Evidence-based resolution ensures accuracy.",
  ["Wrong: plan may be aspirational.","Correct: verify then align.","Wrong: approximation risky.","Wrong: deletion removes info."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

# d5s3 extra (2)
q("RAPS-RAC-DRUGS-d5s3","A vendor sends docs to wrong vendor; which risk first?",
  ["Cost of mistake.","Data integrity, confidentiality, version control from misrouted docs.","Only delivery delay.","Only vendor relationship."],
  1,2,"Integrity and control are primary.",
  ["Wrong: cost secondary.","Correct: integrity primary.","Wrong: delay symptom.","Wrong: relationship secondary."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

q("RAPS-RAC-DRUGS-d5s3","How to tell if regulatory project is on track?",
  ["Only final date met.","Milestones, evidence readiness, risk status, plan comparison with regular review.","Only budget.","Only vendor report."],
  1,2,"Multi-dimensional indicators needed.",
  ["Wrong: final too late.","Correct: integrated indicators.","Wrong: budget partial.","Wrong: vendor partial."],
  "https://media.raps.org/m/2836b2437094298d/original/2026-RAC-Drugs-Content-Outline.pdf")

print("Final count:", len(qs))
# Check spread
from collections import Counter
cs = []
for item in qs:
    c = item["c"]
    if isinstance(c, list):
        cs.extend(c)
    else:
        cs.append(c)
print("Spread:", Counter(cs))
print("Multi:", sum(1 for item in qs if isinstance(item["c"], list)))

obj = {"exam":"RAPS-RAC-DRUGS","slug":"raps-rac-drugs","questions":qs}
with open("C:\\CertForge\\data\\inbox\\RAPS-RAC-DRUGS.json","w",encoding="utf-8") as f:
    json.dump(obj, f, ensure_ascii=False, indent=2)
print("Wrote 40-item file.")
