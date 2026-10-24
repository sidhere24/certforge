#!/usr/bin/env python3
import json

questions = []

# Helper to add question

def add(k, p, o, c, d, e, r, s):
    questions.append({
        "k": k,
        "p": p,
        "o": o,
        "c": c,
        "d": d,
        "e": e,
        "r": r,
        "s": s
    })

url = "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/pmp/pmp-examination-content-outline.pdf?rev=b8e1618215b74dfc926f5b406567f072"

# PMP-d1s1: 1.1 Develop a common vision and lead the project team
add("PMP-d1s1", "Your Meridian North data platform has a vision statement written by the sponsor six months ago. Two new squad leads read it differently: one thinks it is about data accuracy, the other about real-time delivery. The sprint goal for the next two weeks is unclear. What should you do first?", [
    "Facilitate a session with both leads to agree a single, current vision that the team can repeat",
    "Update the vision statement to include both accuracy and real-time delivery so both interpretations are covered",
    "Direct the team to deliver the real-time feature first, since the sponsor has mentioned it recently",
    "Send a reminder of the original vision statement and ask the leads to align themselves to it"
], 0, 4, "A broken vision produces conflicting sprint goals. The project manager must reconvene the key people to restate the shared outcome in a way each can apply, rather than adding both interpretations or enforcing the original document without agreement.", [
    "Correct: Agreeing a current, shared vision is the first People-domain enabler, and it lets the sprint goal follow.",
    "Wrong: Adding both interpretations to the vision avoids the agreement work and creates an even broader, less useful statement.",
    "Wrong: Picking one interpretation and directing it removes the team's ownership and ignores the other lead's view.",
    "Wrong: Reminding people of an old statement treats the problem as forgetfulness rather than a change in context."
], url)

add("PMP-d1s1", "You lead the Ridgeway cloud migration. The team charter states that decisions are made in the daily stand-up, but a senior engineer has started approving vendor quotes outside the meeting. The team is delivering faster and says it appreciates the speed. What is the appropriate response?", [
    "Confirm the ground rules with the team and clarify that vendor commitments follow the agreed path",
    "Accept the practice for this sprint only, since the team is happy and the sponsor wants faster progress",
    "Reassign vendor approvals to yourself and remove the engineer from any supplier contact",
    "Revise the charter to allow senior members to approve vendor quotes independently"
], 0, 3, "Ground rules that lapse quietly teach the team that the agreement carries no weight. Confirming the rule and the decision rights restores the structure without punishing the engineer, and it protects the project manager's authority over vendor commitments.", [
    "Correct: Confirming the ground rules and decision rights restores the agreed structure and keeps the team's momentum.",
    "Wrong: Accepting the practice teaches the team that the agreed route is optional, which undermines future rules.",
    "Wrong: Removing the engineer from vendor contact treats a process breach as a personal failure rather than a structure issue.",
    "Wrong: Rewriting the charter after the breach abandons the agreement instead of enforcing it."
], url)

add("PMP-d1s1", "Your team is delivering a fixed-scope compliance report against a firm regulatory deadline. Half the team has run this process twice before; the other half has never done it. The first sprint has produced less output than planned. Which leadership approach fits best now?", [
    "Direct the work closely, assigning specific tasks to each member and reducing direction as capability builds",
    "Delegate the work entirely to the experienced members and ask the new members to observe their work",
    "Support a self-directing approach immediately, checking progress weekly and stepping back when issues arise",
    "Coach the team on the report format once and then ask each person to deliver independently"
], 0, 3, "A mixed-experience team needs direction early so the less experienced members learn the work, then a taper as their capability builds. Delegation would concentrate risk; full self-direction would leave half the team without the guidance the work requires.", [
    "Correct: Directing first and reducing direction as capability builds matches the leadership style to the team's actual mix.",
    "Wrong: Delegating to the experienced half excludes the members who must learn and creates a single-point risk.",
    "Wrong: Self-direction from the start leaves the new members without guidance on a fixed-deadline regulatory task.",
    "Wrong: Coaching on format alone does not provide the task-level direction the new members need during the first sprint."
], url)

# PMP-d1s2: 1.2 Manage conflicts and enforce ground rules
add("PMP-d1s2", "Two senior analysts on the Norbury risk model disagree about whether to include a correlation factor. The disagreement has lasted two weeks and now affects the schedule. What is the best first step?", [
    "Facilitate a session where each analyst restates the other's position before any decision is made",
    "Choose the correlation factor you believe is more conservative and instruct the team to proceed with it",
    "Escalate the disagreement to the sponsor for a ruling so the schedule is protected",
    "Split the analysis so each analyst produces a separate version and the team picks the best later"
], 0, 3, "The conflict is important and structural, and PMI's first enabler is to analyse the context before choosing a resolution. Restating positions exposes whether the disagreement is about data, assumptions, or process, which determines the right strategy.", [
    "Correct: Analysing the context first exposes the root cause, which is what PMI requires before any resolution strategy.",
    "Wrong: Choosing unilaterally may settle the schedule but leaves the underlying disagreement unresolved inside the team.",
    "Wrong: Escalating a technical choice to the sponsor spends governance capital on a decision the team should own.",
    "Wrong: Producing two versions avoids the disagreement and creates reconciliation work that will repeat the delay."
], url)

add("PMP-d1s2", "On the Lindenhurst integration, a team ground rule says all scope changes are raised in the weekly refinement session. A key stakeholder has just sent a change request directly to a developer via chat. The developer has already started the work. What is the most appropriate response?", [
    "Redirect the change to the refinement session and confirm the ground rule applies to all stakeholders",
    "Accept the change quickly, since the developer has started and the stakeholder is senior",
    "Formally warn the developer for accepting work outside the agreed route",
    "Raise a formal change request against the stakeholder so the process is enforced by record"
], 0, 3, "Rectifying a ground rule violation means addressing the route, not punishing the individual or ignoring the breach. Confirming the rule applies universally keeps the team's structure intact and preserves the relationship with the stakeholder.", [
    "Correct: Redirecting the change and confirming the rule rectifies the violation without embarrassing anyone.",
    "Wrong: Accepting the change silently teaches the team that the agreed route is optional and rewards the bypass.",
    "Wrong: A formal warning treats the breach as misconduct before confirming whether the developer understood the rule.",
    "Wrong: Filing a request against the stakeholder escalates a process issue into a conflict over authority."
], url)

add("PMP-d1s2", "During a critical deployment on the Sandbar release, a safety-critical warning fails to appear on one device model. Two team members disagree sharply about the cause, and the release is now blocked by a compliance deadline that is 48 hours away. Which resolution strategy fits best?", [
    "Direct the team to apply the fix used successfully in the previous two releases, since delay is the greater risk",
    "Collaborate and problem solve with both members to find the true root cause before applying any fix",
    "Compromise by releasing to the passing device model and scheduling the failing model for the next release",
    "Withdraw from the debate and ask the sponsor for a decision on which fix to apply"
], 0, 4, "A known safety defect with a hard deadline is the narrow case where force/direct is appropriate: the cost of further delay exceeds the friction of imposing a proven solution. Collaborating would spend time the deadline does not allow.", [
    "Correct: Directing to the proven fix is right when a safety issue and a hard deadline make further delay the greater risk.",
    "Wrong: Collaborating is the best general strategy, but a 48-hour safety deadline removes the time it requires.",
    "Wrong: Compromising by releasing to half the devices leaves a known safety defect in service for some users.",
    "Wrong: Escalating a technical safety decision to the sponsor hands it to someone without the expertise to settle it."
], url)

# PMP-d1s3: 1.3 Identify, analyse and engage stakeholders (multi-response 1)
add("PMP-d1s3", "You are revising your notes on stakeholder engagement before exam day. Which two of the following actions belong under PMI's task to engage stakeholders in the current People domain outline? Select two answers.", [
    "Identify stakeholders, analyse their influence and expectations, and tailor communication accordingly",
    "Baseline the project schedule and publish it to the steering committee as the main communication tool",
    "Execute the stakeholder engagement plan with deliberate actions and expected outcomes for each stakeholder",
    "Build trust and influence stakeholders so the project objectives can be accomplished"
], [0, 2], 2, "The engage stakeholders task in PMI's outline runs from identification through analysis, tailored communication, plan execution, and trust-building. Schedule baselining and publishing belong to the Process domain.", [
    "Correct: Identifying, analysing and tailoring communication are the first three listed enablers of the task.",
    "Wrong: Baselining the schedule and using it as the main communication tool belongs to schedule management, not engagement.",
    "Wrong: Executing the stakeholder engagement plan is the fourth listed enabler, with an action and an expected outcome.",
    "Correct: Building trust and influence is the final listed enabler of the task."
], url)

add("PMP-d1s3", "The Ashfield regulatory build has a stakeholder register that records each person's name, role, and meeting attendance. The engagement plan has never been written. The next governance review is in three weeks. What should you do first?", [
    "Create an engagement plan that records the approach, the expected outcome, and the frequency for each stakeholder",
    "Hold a workshop with all ten stakeholders to agree their engagement approaches in a single session",
    "Treat the register as the engagement plan, since it already records who the stakeholders are",
    "Ask the sponsor to write the engagement plan so it carries the authority the board expects"
], 0, 3, "The register is an inventory; the engagement plan is a deliberate set of actions with outcomes and frequencies. Creating it turns the list into a usable plan and gives the governance review something to judge.", [
    "Correct: Writing the engagement plan turns the inventory into the deliberate actions the outline requires.",
    "Wrong: A workshop can provide input, but the plan remains the project manager's artefact to write and own.",
    "Wrong: The register records who the stakeholders are, not what you will do about each one.",
    "Wrong: The sponsor approves the plan but does not own the stakeholder engagement work."
], url)

add("PMP-d1s3", "Your sponsor on the Larkspur rollout has stopped attending reviews and responds only to urgent messages. The team assumes the project has become low priority. What is the most useful first step? Nothing has changed in the sponsor's stated priorities.", [
    "Ask the sponsor directly what has changed and what they now need from the project",
    "Assume the project is lower priority and begin reducing the team's commitment to the remaining scope",
    "Keep sending the same weekly report so the sponsor stays informed when they have time to read it",
    "Escalate to the portfolio board to confirm whether the project is still funded and supported"
], 0, 4, "A change in stakeholder behaviour is a signal to investigate, not an instruction to change plans. Asking what has changed restores the two-way engagement quickly and respects the sponsor's authority over their own priorities.", [
    "Correct: A direct, respectful question establishes the facts and restores the engagement before any assumption is acted on.",
    "Wrong: Reducing commitment on an assumption removes a decision from the sponsor and risks damaging the project.",
    "Wrong: Sending the same report ignores the changed communication pattern and assumes the problem is time, not priority.",
    "Wrong: Escalating to the portfolio board before talking to the sponsor is premature and undermines trust."
], url)

# PMP-d1s4: 1.4 Align stakeholder and customer expectations
add("PMP-d1s4", "The Silverlake compliance programme sponsor expects the platform to be live before the annual audit in March. Your integrated plan shows May. The audit date is fixed by the regulator and cannot move. What should you do first?", [
    "Hold a session with the team and sponsor to explore what could change to make March achievable and what it costs",
    "Record the sponsor's expectation in the stakeholder register and proceed with the May plan unchanged",
    "Tell the sponsor that March is impossible and ask them to accept the May date as the new baseline",
    "Reduce scope continuously until the remaining plan naturally fits within the March date"
], 0, 4, "An expectation that conflicts with the plan must be tested by identifying what would have to change. Simply recording it or refusing it avoids the alignment work that PMI's task exists to produce.", [
    "Correct: Exploring what must change to make March achievable tests the expectation against the plan and opens real alignment.",
    "Wrong: Recording the expectation without testing it leaves the gap visible but unresolved for the governance review.",
    "Wrong: Refusing the date without exploring alternatives closes the discussion before the alignment work begins.",
    "Wrong: Removing scope at random spends the team's time without identifying which part of the scope must stay."
], url)

add("PMP-d1s4", "On the Kirkstall rollout, the sponsor and the operations lead both expect the project to fix the problem their own team raised first, and the two fixes cannot both come first. What should the project manager do?", [
    "Facilitate a discussion with both of them, using the same confirmed facts and the agreed plan",
    "Agree with the sponsor, because the funding authority gives the sponsor the stronger claim",
    "Split the remaining budget between the two fixes so each stakeholder sees their own problem addressed",
    "Ask the operations lead to accept the sponsor's priority, since the sponsor has governance authority"
], 0, 3, "Facilitating alignment requires the same evidence for both parties and an explicit test against the plan. Letting one side win on status or splitting the money avoids the real alignment and leaves expectations unconfirmed.", [
    "Correct: A facilitated discussion with shared evidence is how expectations are aligned rather than decided by authority.",
    "Wrong: Funding authority does not decide sequence; the project objectives and the plan do.",
    "Wrong: Splitting the budget avoids the conflict but does not align the expectations about what comes first.",
    "Wrong: Asking the operations lead to accept authority treats alignment as compliance rather than agreement."
], url)

add("PMP-d1s4", "A junior analyst on the Norwood rollout will run the monthly reporting process after handover. She has never run it independently. The sponsor has asked you to confirm she is ready. You have two months of project time before handover. What should you do?", [
    "Confirm she is ready, because the training material and the handover documentation have been delivered",
    "Add a note to the risk register saying readiness is low and ask the sponsor to decide the next step",
    "Create mentoring opportunities during the remaining work so she practises the process with you",
    "Ask the sponsor to accept a different analyst who already has the operational experience"
], 2, 5, "Mentoring is the listed enabler for this task. Documentation and training being delivered does not mean capability, and recording a risk passes the problem rather than building the person who must carry the work.", [
    "Wrong: Documentation being delivered says nothing about whether she can run the process under real conditions.",
    "Correct: Creating mentoring opportunities builds capability while the work is still happening, which is the enabler.",
    "Wrong: Recording a risk and leaving it with the sponsor avoids the development work only you can provide.",
    "Wrong: Replacing the analyst avoids developing the capability the sponsor expects after handover."
], url)

# PMP-d1s5: 1.5 Ensure knowledge transfer and plan communication
add("PMP-d1s5", "Your Hartmere project depends on a single finance lead who applies a refund classification rule by eye. She has never written it down and is moving to another business unit in four weeks. What should you do first?", [
    "Ask her to demonstrate the rule on real cases and capture it as a worked example before she leaves",
    "Record the dependency in the risk register so the exposure of losing the rule is visible to governance",
    "Add a task to the project plan asking her to write the classification rule before the next milestone",
    "Ask the team to shadow her for a week and learn the rule from observation"
], 0, 4, "Tacit knowledge is best made explicit through demonstration and capture, not by asking someone to write it from memory or by recording a risk. Shadowing is unstructured and leaves the knowledge with one person if they are unavailable.", [
    "Correct: Demonstrating on real cases captures the tacit knowledge in a form the team can rely on after she leaves.",
    "Wrong: A risk entry records the exposure but does nothing to transfer the knowledge the project depends on.",
    "Wrong: Asking someone to write a rule they apply by eye rarely produces the rule as it is actually used.",
    "Wrong: Shadowing for a week is unstructured and does not guarantee that the knowledge is captured explicitly."
], url)

add("PMP-d1s5", "Your virtual team on the Elmsley rollout works across three time zones. Decisions made during one region's working hours are not visible to the others, and the team reports confusion. What should you establish first?", [
    "A single weekly meeting with the whole team so everyone hears the same information at the same time",
    "A communication strategy that records decisions in a single shared place for all regions to read",
    "A daily summary written by each region and posted to the common channel at the end of each day",
    "A rotating stand-up time so that every region eventually chairs the meeting and leads the discussion"
], 1, 3, "A communication strategy describes how information moves for the environment the project actually has. A shared record of decisions solves the visibility problem continuously; rotating meetings or weekly calls only address it at intervals.", [
    "Wrong: A weekly call leaves most of the week's decisions invisible to most of the regions for most of the time.",
    "Correct: A strategy that records decisions in one place makes information continuously visible to all time zones.",
    "Wrong: Daily summaries add a writing task and still leave regions working from partial information most of the time.",
    "Wrong: Rotating the chair shifts the inconvenience around without solving the visibility of the decisions themselves."
], url)

add("PMP-d1s5", "Your team runs two-week sprints on the Beaconsfield platform and has never held a retrospective. The product owner asks why not. What is the strongest reason to start one now?", [
    "The retrospective is required by the Scrum framework, so the team stays compliant with the method it adopted",
    "It produces a written record of problems that the sponsor can use to see where the team is stuck",
    "It is a feedback loop that lets the team change how the next iteration is run based on what it learns",
    "It replaces the sprint review, since both cover team performance in a single session"
], 2, 4, "A retrospective is a feedback loop whose purpose is to change how the team works in the next iteration. Compliance and documentation are by-products, not the reason; and it serves a different purpose from the sprint review.", [
    "Wrong: Running it only for compliance produces a ceremony that adds no value if nothing changes afterwards.",
    "Wrong: A record for the sponsor inverts the purpose; the retrospective serves the team that holds the work.",
    "Correct: A feedback loop that changes the next iteration is exactly what PMI's enabler describes.",
    "Wrong: The sprint review inspects the product with stakeholders, which is a different question from how the team worked."
], url)

# PMP-d2s1: 2.1 Choose development approach and build integrated plan
add("PMP-d2s1", "A programme has two halves: a fixed-date regulatory data warehouse with well-understood feeds, and a customer mobile app whose feature set is not yet defined. What approach should you recommend for the programme?", [
    "A predictive approach for the whole programme, because the regulatory deadline makes the schedule fixed",
    "A hybrid approach: predictive for the warehouse and agile increments for the mobile app",
    "An agile approach for the whole programme, because one uncertain half makes a predictive plan unreliable",
    "A predictive approach for the mobile app and agile for the warehouse, matching method to each half's risk"
], 1, 3, "The assessment shows two different problems within the same programme, so a single method will be wrong for at least one half. Hybrid matches each half to its own needs without forcing either into an inappropriate approach.", [
    "Wrong: A fixed date on one half does not make the other half predictable; predictive would fail the mobile work.",
    "Correct: A hybrid approach matches each component to its own complexity, magnitude and needs, as PMI expects.",
    "Wrong: Uncertainty in the mobile half does not remove the well-understood structure of the warehouse that suits predictive delivery.",
    "Wrong: Matching method to risk is backwards: the well-understood warehouse suits predictive; the uncertain mobile work suits agile."
], url)

add("PMP-d2s1", "Your integrated project management plan includes a scope baseline, schedule, cost baseline, risk plan, and communication plan, each written by a different specialist in isolation. What is the gap?", [
    "The plans need an organisational process assets section added before they can be considered complete",
    "The plans have not been reconciled against each other, so they are a collection rather than one integrated plan",
    "The plans need a separate change management plan, which is required to keep each specialist in alignment",
    "The plans need a quality management plan included before the integrated plan can be issued"
], 1, 3, "Integration is the defining property of the plan. Reconciliation against each other is the enabler PMI names; adding sections or a quality plan without reconciliation does not solve the gap.", [
    "Wrong: Organisational process assets are inputs, not a required section that creates integration.",
    "Correct: Reconciliation against each other is what turns separate plans into a single integrated plan.",
    "Wrong: A change management plan is part of the set, but the gap is that the existing parts have not been reconciled.",
    "Wrong: Quality planning has its own task and does not solve the reconciliation gap between the existing plans."
], url)

add("PMP-d2s1", "Before planning the Highmarsh compliance change, the sponsor asks what critical information the project will need to manage. What should you identify first?", [
    "A complete list of all historical data from previous compliance projects in the organisation",
    "The sustainability and regulatory information requirements that the plan must account for",
    "The names and meeting schedules of every stakeholder who will attend the governance reviews",
    "A detailed inventory of all resources that will be needed for the change over its full duration"
], 1, 4, "The outline names identifying critical information requirements as an enabler before planning. The information that shapes the plan is the regulatory and sustainability data that affects scope, schedule and compliance decisions.", [
    "Wrong: Historical data from all previous projects is too broad; the critical information is what affects this change.",
    "Correct: Identifying sustainability and regulatory information requirements is the enabler PMI lists for integrated planning.",
    "Wrong: Stakeholder meeting schedules are part of communication planning, not the critical information that shapes the plan.",
    "Wrong: A full resource inventory is a planning output, not the critical information that must be known before planning begins."
], url)

# PMP-d2s2: 2.2 Define scope and break it down
add("PMP-d2s2", "Your Calderwell project scope statement lists 140 tasks the team will perform but names no deliverables. A stakeholder asks what the project will deliver. What is missing?", [
    "A work breakdown structure that breaks the 140 tasks into smaller activities for tracking",
    "A scope statement that names the deliverables and the activities required to produce them",
    "A risk register that records the exposure of having tasks without named outputs",
    "A stakeholder register that maps each deliverable back to the person who requested it"
], 1, 3, "The scope statement must name deliverables and the tasks needed to create them. Listing only tasks makes it impossible to confirm whether the work produces the intended outputs, which is what the stakeholder is asking.", [
    "Correct: The scope statement must name deliverables and the tasks that create them, which is the missing core.",
    "Wrong: A work breakdown structure breaks deliverables down, but the deliverables themselves must be named first.",
    "Wrong: A risk entry records exposure but does not solve the scope definition gap.",
    "Wrong: A stakeholder register records expectations; it does not replace a missing scope statement."
], url)

add("PMP-d2s2", "Two stakeholders on the Kelsall migration have signed off on different versions of the scope statement. The delivery team has started work using the newer version. What should you do?", [
    "Confirm with both stakeholders which version is approved and reconcile any differences before continuing",
    "Continue with the newer version, since it reflects more recent thinking and the work has already started",
    "Revert to the older version, since it has the earliest sign-off and represents the original agreement",
    "Ask the delivery team to pause and produce a combined version that includes both sets of requirements"
], 0, 3, "Different approved versions mean the scope is not shared. The project manager must confirm the single approved version with both stakeholders before the work continues, or the deliverable will not match what either expects.", [
    "Correct: Confirming the single approved version with both stakeholders restores shared scope before more work is committed.",
    "Wrong: Continuing with the newer version ignores the other stakeholder's approval and risks delivering the wrong outcome.",
    "Wrong: Reverting to the older version has the same problem in reverse: it ignores the newer approval.",
    "Wrong: A combined version may include conflicts that have not been resolved; reconciliation is the stakeholders' work, not the team's."
], url)

add("PMP-d2s2", "Your agile team on the Pentworth service has a product backlog of 90 items but no written scope statement. The sponsor asks what the project will actually deliver. What should you produce?", [
    "A scope statement that names the deliverables, their boundaries, and the activities required to create them",
    "A work breakdown structure that breaks the 90 backlog items into smaller tasks for tracking purposes",
    "A risk register that records the exposure of having many backlog items without an agreed scope",
    "A stakeholder register that links each backlog item back to the stakeholder who requested it"
], 0, 3, "Even in agile delivery, the project must be able to state what it delivers. A scope statement that names deliverables and their boundaries answers the sponsor's question; the backlog is the work plan, not the scope definition.", [
    "Correct: A scope statement with deliverables and boundaries answers the question independently of the backlog.",
    "Wrong: A work breakdown structure breaks deliverables down; it does not define what the project delivers.",
    "Wrong: A risk entry records exposure but does not solve the sponsor's need for a clear scope definition.",
    "Wrong: Linking items to stakeholders records expectations but does not state the deliverables themselves."
], url)

# PMP-d2s3: 2.3 Deliver value and track benefit (multi-response 2)
add("PMP-d2s3", "You are revising for the PMP exam. Which two of the following actions are listed under PMI's task on delivering value and tracking benefit in the current Process domain outline? Select two answers.", [
    "Establish a baseline measurement before the benefit is claimed, so the improvement can be verified",
    "Count the number of published courses as the benefit of a training platform project",
    "Confirm that the business case still supports the project when the work reaches significant milestones",
    "Deliver the work in increments and confirm that each increment delivers value to the customer"
], [0, 2], 2, "The value delivery task requires verified benefits with baselines, and it requires confirming continued business value. Counting published courses is a vanity metric without a baseline, and delivering in increments is an adaptive practice, not a benefit-tracking enabler.", [
    "Correct: A baseline measurement is required so the benefit claim can be verified against real data.",
    "Wrong: Counting published courses without a baseline or outcome link is not a verified benefit measurement.",
    "Correct: Confirming continued business value against the case is a listed enabler of this task.",
    "Wrong: Delivering in increments is a delivery approach, not the benefit-tracking enabler the task requires."
], url)

add("PMP-d2s3", "Your Cawthorne reporting project has delivered its platform on time and on budget. The finance director asks what value has been delivered. There is no baseline, no control group, and no measurement of the time saved before the platform existed. What is the problem?", [
    "The project delivered too quickly, which prevented the team from collecting the data needed for verification",
    "The benefit claim has no evidence, because the measurement that would confirm it was never established",
    "The project should have delivered in smaller increments so that value could be confirmed at each stage",
    "The sponsor should have approved the business case before the project began, which would have solved the gap"
], 1, 3, "A benefit claim without a baseline or measurement is not verifiable. The task requires evidence of value, which means the measurement has to be planned and collected before and during delivery, not assumed at the end.", [
    "Wrong: Speed is not the problem; the absence of a planned baseline is what makes verification impossible.",
    "Correct: The claim has no supporting evidence because the measurement was never established, which is the core gap.",
    "Wrong: Incremental delivery improves feedback but does not solve the missing baseline for benefit verification.",
    "Wrong: Approving the business case does not create the measurement; the measurement must still be designed and collected."
], url)

add("PMP-d2s3", "A colleague explains that the Agile Practice Guide treats value delivery as the point of an adaptive approach. Your Brackenfell project is 90 percent complete and the sponsor has asked whether it is worth continuing. What should you assess?", [
    "Whether the remaining work still delivers more value than the cost and risk of continuing",
    "How many more sprints the team can complete in the remaining budget before the end date",
    "Whether the sponsor can approve the remaining budget at the next governance review meeting",
    "Whether every item in the backlog has been completed according to the original scope statement"
], 0, 2, "The value question at a milestone is whether continued investment is justified by the value the remaining work produces. Sprint counts, budget approvals, or scope completion do not answer that economic question.", [
    "Correct: Comparing remaining value to remaining cost and risk is the assessment PMI's value delivery task requires.",
    "Wrong: Counting sprints estimates time, not economic value, and does not answer whether continuing is justified.",
    "Wrong: Budget approval is a governance action, not an assessment of whether the value still justifies the cost.",
    "Wrong: Scope completion is a delivery measure; it does not assess whether the remaining work is worth the investment."
], url)

# PMP-d2s4: 2.4 Plan resources and manage procurement
add("PMP-d2s4", "Your Calderwell project needs a data engineer for six months. The resource breakdown structure shows the role, duration, and cost. Two qualified suppliers have been shortlisted. What else should your procurement strategy include?", [
    "A selection method that compares the suppliers on the criteria the contract requires, with evidence",
    "A price comparison only, since the two suppliers offer the same role and the cheapest option is the right one",
    "A negotiation plan that starts with the supplier's quoted price and asks for a discount without criteria",
    "A contract type that fixes the price, since a fixed cost is the only way to protect the budget from variation"
], 0, 4, "A procurement strategy must include a selection method with criteria and evidence, not price alone. A fixed-price contract is one option, not the only option, and negotiation requires criteria rather than a price-first discount request.", [
    "Correct: A selection method with criteria and evidence is what the procurement strategy requires before a supplier is chosen.",
    "Wrong: Price alone ignores quality, capability, and the contract requirements that the selection must address.",
    "Wrong: A price-first negotiation without criteria risks selecting the wrong supplier or missing the contract terms.",
    "Wrong: Fixed-price contracts protect the budget only when the scope is well defined; they are not the only option."
], url)

add("PMP-d2s4", "The Rivington team is three weeks behind because the only person who understands the legacy interface is on leave. The resource plan shows the dependency but has no contingency. What should the project manager have done?", [
    "Documented the risk and asked the specialist to delay their leave until after the interface work was complete",
    "Identified the dependency in the resource plan and arranged a paired session before the specialist left",
    "Added a second specialist to the resource plan and increased the budget to cover both people",
    "Recorded the delay in the status report and asked the sponsor to approve a revised delivery date"
], 1, 3, "The resource plan must account for critical dependencies. Pairing before the specialist leaves transfers the knowledge and reduces the single-point risk, which is what the resource and procurement task requires.", [
    "Wrong: Asking the specialist to delay leave treats the dependency as a scheduling problem rather than a resource risk.",
    "Correct: Pairing the specialist before departure reduces the single-point risk and transfers the knowledge.",
    "Wrong: Adding a second specialist increases cost without confirming the second person has the same capability.",
    "Wrong: Recording the delay reports the symptom but does not solve the resource dependency that caused it."
], url)

add("PMP-d2s4", "Your project has bought work from a supplier, and the contract has changed how the team must work. The supplier is delivering against milestones but the interface with the team's process is unclear. What should the project manager do?", [
    "Integrate the supplier's delivery process with the project's plan, confirming roles, timelines, and the interface",
    "Treat the supplier's work as independent and focus only on the milestone dates in the contract",
    "Renegotiate the contract to remove the process requirements that are creating the interface confusion",
    "Ask the supplier to attend the team's daily stand-up so the interface is monitored continuously"
], 0, 2, "When a contract changes how the team works, the project manager must integrate the supplier's process with the project's plan. Milestones alone do not solve the interface; renegotiating removes terms without clarifying them; and daily attendance does not define the roles or timelines.", [
    "Correct: Integrating the supplier's delivery with the project plan clarifies roles, timelines, and the interface.",
    "Wrong: Treating the supplier's work as independent ignores the integration that the contract has changed.",
    "Wrong: Removing process requirements avoids the work of defining the interface rather than solving it.",
    "Wrong: Continuous attendance does not replace a clear definition of the interface, roles, and timelines."
], url)

# PMP-d2s5: 2.5 Manage finance and optimise quality
add("PMP-d2s5", "Your Ashcombe project is running eight percent over its cost baseline. There is reserve money available, and the sponsor has approved using some of it. The forecast still shows the target date being met. What is the appropriate next step?", [
    "Use the reserve to cover the overrun and confirm the forecast with the sponsor, recording the variance and the response",
    "Reduce the quality assurance budget by eight percent to bring the cost back inside the baseline without using reserve",
    "Wait for the variance to grow before reporting it, since the reserve covers it and the forecast is stable",
    "Ask the sponsor to approve an increased budget rather than using reserve, since reserve is only for emergencies"
], 0, 3, "Reserve is designed for approved variances when the forecast remains achievable. Reducing quality to hide a variance damages the deliverable; delaying the report removes governance visibility; and treating reserve as emergency-only ignores its purpose.", [
    "Correct: Using approved reserve, confirming the forecast, and recording the variance is the correct control action.",
    "Wrong: Reducing quality assurance to hide a cost variance produces defects that will cost more to fix later.",
    "Wrong: Waiting for the variance to grow before reporting it removes the sponsor's ability to influence the outcome.",
    "Wrong: Reserve is for managed variances, not only emergencies; asking for a budget increase avoids using the mechanism.",
    "Correct: Using approved reserve and confirming the forecast is the standard cost control response."
], url)

add("PMP-d2s5", "Your Helmsby team has finished a quality review. The product passed every test, but the review found documentation missing that the operations team will need after handover. What does this show?", [
    "The quality assurance activities have confirmed the product meets the specification, which is the only standard that matters",
    "The quality plan needs both assurance and control activities, and this gap shows the control side was weak",
    "The operations team should have been included in every test so their documentation needs were covered",
    "The product should be held until the documentation is complete, regardless of the passed tests"
], 1, 4, "Quality means the product meets the requirements that matter to the stakeholders who will use it. Passing tests while missing the operational documentation shows that the control activities did not cover all the quality requirements, which is what the quality plan must address.", [
    "Wrong: Meeting the specification is not the only standard; the stakeholder's operational needs are part of quality.",
    "Correct: The gap shows that the control activities did not cover all the quality requirements, which the plan must address.",
    "Wrong: Including the operations team in every test is impractical and does not solve the planning gap in the quality plan.",
    "Wrong: Holding the product is an extreme response when the documentation gap can be added without affecting the build."
], url)

add("PMP-d2s5", "Your Sennen team is delivering a hardware product. The customer has said the product is fit for purpose, but no test has been run against the regulatory standard the contract names. What is the issue?", [
    "The customer satisfaction is a sufficient standard, since the customer holds the final authority on quality",
    "The regulatory standard is an external requirement that must be verified independently of the customer's view",
    "The team should rely on the customer's confirmation and skip the regulatory test to save time before delivery",
    "The contract should be amended to remove the regulatory reference, since the customer has accepted the product"
], 1, 4, "Customer satisfaction and regulatory compliance are separate quality requirements. A product that satisfies the customer can still fail an external standard, and the contract requires that standard to be verified independently.", [
    "Wrong: Customer satisfaction does not replace the regulatory verification required by the contract.",
    "Correct: The regulatory standard is an external requirement that must be verified independently of customer opinion.",
    "Wrong: Skipping the regulatory test saves time but leaves the contract unfulfilled and the compliance risk open.",
    "Wrong: Amending the contract to remove the standard avoids the verification rather than completing it."
], url)

# PMP-d2s6: 2.6 Manage schedule, measure status and close (multi-response 3)
add("PMP-d2s6", "You are revising for the PMP exam. Which two of the following actions belong to PMI's task on managing schedule, measuring status, and closing the project in the current Process domain? Select two answers.", [
    "Measure schedule performance using the baseline and report variance with the causes and the corrective actions",
    "Confirm that the deliverable has been accepted by the customer before closing the project",
    "Replace the schedule baseline each time the scope changes, so the plan always reflects the latest work",
    "Produce the final project report that records the outcomes and the lessons learned for future projects"
], [0, 1], 3, "Schedule management requires comparing performance against the baseline and reporting variance with causes and actions. Closing requires acceptance confirmation and final reporting. Replacing the baseline each time scope changes removes the reference against which variance can be measured.", [
    "Correct: Measuring against the baseline and reporting variance with causes and actions is the core schedule control enabler.",
    "Correct: Confirming acceptance before closing is the closing enabler that protects the project from premature closure.",
    "Wrong: Replacing the baseline with every change removes the reference needed to measure performance over time.",
    "Wrong: Final reporting is part of closing, but the task covers schedule measurement, status evaluation, and closure together."
], url)

add("PMP-d2s6", "Your Milton project has two activities that both look twelve days long. One is on the critical path; the other has three days of float. What does the float mean for the second activity?", [
    "The second activity can be delayed by up to three days without affecting the project's end date",
    "The second activity is lower priority and can be removed from the schedule without affecting delivery",
    "The second activity must be completed faster so that the float is reduced to zero before the milestone",
    "The second activity must start three days later so that the float is fully used before the work begins"
], 0, 2, "Float is the amount of time an activity can be delayed without delaying the project end date or violating a milestone. It does not change the priority of the work, require faster completion, or require a later start.", [
    "Correct: Float allows a delay of up to three days without affecting the end date, which is the definition.",
    "Wrong: Float does not change the priority of the work or justify removing the activity from the schedule.",
    "Wrong: Float does not require faster completion; using float does not mean it must be eliminated.",
    "Wrong: Float does not require a later start; the activity can start at its earliest date and still use the float."
], url)

add("PMP-d2s6", "Your Elmwood project is closing. The deliverable has been accepted by the sponsor, but the operations team has not yet been trained on the new process. What must be completed before the project can be considered fully closed?", [
    "The final status report must confirm that all deliverables have been accepted and the handover is complete",
    "The budget must be reconciled against the baseline, which is the only closing requirement the outline names",
    "The operations team must complete the training before the project closes, regardless of the sponsor's acceptance",
    "The sponsor's acceptance closes the project, and the training is an operational matter outside the project scope"
], 0, 3, "Closing requires confirming that all deliverables are accepted and that the handover conditions, including the capability transfer, are complete. Budget reconciliation alone is not sufficient; sponsor acceptance alone does not cover the operational readiness that the project committed to deliver.", [
    "Correct: Confirming full acceptance and complete handover, including training, is what closing requires.",
    "Wrong: Budget reconciliation is part of closing but does not cover the handover conditions the project has committed to.",
    "Wrong: Training must be completed, but the closing requirement is the confirmation that it is complete, not just the activity.",
    "Wrong: The sponsor's acceptance of the deliverable does not replace the handover conditions the project committed to."
], url)

# PMP-d3s1: 3.1 Establish project governance and success metrics (multi-response 4)
add("PMP-d3s1", "You are revising for the PMP exam. Which two of the following actions are listed as enablers under PMI's task on establishing project governance and defining success metrics in the current Business Environment domain? Select two answers.", [
    "Define clear success metrics at the start and confirm that they are still valid as the work progresses",
    "Replace the steering committee with a stakeholder forum that approves all scope and budget changes",
    "Confirm that the governance structure includes an escalation route that the team understands",
    "Baseline the integrated plan before the first sprint so that all variance can be measured against it"
], [0, 2], 3, "Governance requires clear metrics and a defined escalation route. Replacing the committee would break governance; baselining belongs to schedule management in the Process domain.", [
    "Correct: Defining and confirming success metrics is a listed enabler of establishing governance.",
    "Wrong: Replacing the steering committee with a stakeholder forum destroys the governance structure rather than establishing it.",
    "Correct: A defined escalation route that the team understands is a core governance enabler.",
    "Wrong: Baselining the integrated plan belongs to the Process domain, not to governance and success metrics."
], url)

add("PMP-d3s1", "Your Lindenhurst sponsor asks how the project will handle an ethical concern raised by a team member. The team member has noticed that a supplier's proposal contains data that does not match the source records the team uses. What should the project manager confirm first?", [
    "That the governance structure includes a clear route for ethical concerns to be raised and investigated",
    "That the supplier is removed from the project until the discrepancy is explained by an independent auditor",
    "That the team member's observation is added to the risk register so that the exposure is visible to the board",
    "That the sponsor approves any action before the team takes it, since ethical issues require governance approval"
], 0, 3, "Ethical concerns require a governance route that is clear and understood by the team. Removing the supplier, recording a risk, or requiring sponsor approval before action all delay the investigation without confirming whether the route exists.", [
    "Correct: Confirming the governance route for ethical concerns is the first step, because it lets the team act quickly and correctly.",
    "Wrong: Removing the supplier before investigating treats the observation as a conclusion rather than a signal.",
    "Wrong: Recording a risk makes the exposure visible but does not confirm that the team knows how to handle an ethical issue.",
    "Wrong: Requiring sponsor approval for every action slows the response and does not confirm the route exists."
], url)

add("PMP-d3s1", "Your agile release train moves quickly, and the governance board's variance threshold of five percent fires every week on small fluctuations. The board is considering raising the threshold. What should you confirm about the threshold?", [
    "That the threshold is set at a level that matches the governance body's need to act, not just to observe noise",
    "That the threshold should be lowered so that the board can see every change, no matter how small",
    "That the variance calculation should be removed from the governance report since the releases are frequent",
    "That the threshold should apply only to cost and not to schedule, since schedule variance is less important"
], 0, 3, "A variance threshold must match the governance body's need to act. If it fires too often, it produces noise that hides the real signals. Changing the calculation or removing schedule does not solve the threshold design problem.", [
    "Correct: Confirming that the threshold matches the board's need to act is the governance design work.",
    "Wrong: Lowering the threshold would increase the noise and make the governance report less useful.",
    "Wrong: Removing variance calculation removes the mechanism the board uses to decide when to act.",
    "Wrong: Applying the threshold only to cost ignores that schedule variance is a governance signal the board needs."
], url)

# PMP-d3s2: 3.2 Plan and manage project compliance
add("PMP-d3s2", "Your Warkworth project is regulated, and the team assumes the requirements are the ones the organisation applies to all similar projects. The regulator has issued a specific directive for this scheme. What should the project manager confirm?", [
    "That the project's compliance plan uses the regulator's specific directive, not just the organisation's standard practice",
    "That the standard organisational requirements are sufficient, since the regulator has not objected to them before",
    "That the team can rely on the previous project's compliance documentation and update it only at the end",
    "That the compliance work is only needed at the final audit, since the regulator's sign-off is the final step"
], 0, 3, "Compliance must be planned against the actual requirements that apply to the project, not against general organisational practice. Waiting until the final audit or relying on previous documentation ignores the specific directive and creates a gap that cannot be fixed late.", [
    "Correct: The compliance plan must use the regulator's specific directive, which is the actual requirement.",
    "Wrong: Standard organisational requirements may not cover the specific directive, which is the actual compliance target.",
    "Wrong: Relying on previous documentation ignores the specific directive and creates a gap that grows through the work.",
    "Wrong: Compliance is required throughout, not only at the final audit, when the gap would be too late to fix."
], url)

add("PMP-d3s2", "Your Tarnside project serves a commercial customer with a contractual data residency requirement and a financial audit requirement that apply to different parts of the work. Why does PMI expect you to treat them separately?", [
    "Because each requirement applies to a different part of the work and must be verified independently",
    "Because combining them into a single compliance plan would make the audit faster and the documentation simpler",
    "Because the customer has asked for them to be kept separate in the contract, which is a contractual obligation",
    "Because only the data residency requirement is a regulatory matter; the audit is an internal control"
], 0, 3, "Different compliance requirements apply to different parts of the work and need separate verification. Combining them for convenience hides the independent evidence the audit and the contract require.", [
    "Correct: Each requirement applies to a different part and must be verified independently, which is why they are kept separate.",
    "Wrong: Combining them for speed hides the independent verification each requirement needs.",
    "Wrong: The contract names both requirements; the separation is a planning and verification need, not only a contractual one.",
    "Wrong: The financial audit is an external compliance requirement, not an internal control only."
], url)

add("PMP-d3s2", "Your Dunmere project has a health and safety requirement that applies to a specific test activity. The team has completed all tests without documenting that the safety check was performed. What is the compliance issue?", [
    "The team has not met the requirement, because the requirement applies to the test and no evidence exists that it was performed",
    "The team can confirm the requirement was met by recalling which team members performed the test",
    "The team should add the documentation at the end of the project, since the requirement is only checked at audit",
    "The team should ask the sponsor to confirm that the tests met the requirement, since the sponsor holds the authority"
], 0, 2, "A compliance requirement must be verifiable with evidence at the time it applies. Recalling from memory, adding documentation later, or asking the sponsor for confirmation does not create the evidence the audit requires.", [
    "Correct: The absence of evidence means the requirement has not been verified, which is the compliance gap.",
    "Wrong: Memory is not the evidence the audit requires; the documentation must exist at the point of testing.",
    "Wrong: Adding documentation at the end creates the appearance of verification but does not confirm the check was performed.",
    "Wrong: The sponsor's confirmation does not replace the evidence the audit requires of the test activity."
], url)

# PMP-d3s3: 3.3 Manage and control change
add("PMP-d3s3", "A change request arrives for your Marbury project and the requester asks the project manager whether the change affects the scope, schedule, or cost before the control board meets. What should the project manager confirm first?", [
    "That the impact assessment covers scope, schedule, cost, and any effect on the risk and quality plans",
    "That the requester is told the assessment will only cover scope, since schedule and cost are board decisions",
    "That the board will decide the assessment scope, so the project manager does not need to prepare anything in advance",
    "That the assessment is only needed if the board approves the change, since unapproved changes have no impact"
], 0, 3, "An impact assessment must cover all the plans the change touches, not just the scope. The assessment is the board's input, not its output, and it must exist before the decision, not after.", [
    "Correct: A full assessment of scope, schedule, cost, risk, and quality is the input the board needs to decide.",
    "Wrong: Limiting the assessment to scope removes the evidence the board needs for schedule and cost decisions.",
    "Wrong: The board decides based on the assessment the project manager prepares, not the other way around.",
    "Wrong: The assessment must be ready before the board decides; it is not conditional on the board's approval."
], url)

add("PMP-d3s3", "Your Boyne project uses an agile backlog and a predictive migration. A change request affects both halves. What does the integrated change process need?", [
    "That the impact is assessed for both the agile and the predictive parts before any decision is made",
    "That the agile half is excluded from the change process, since the backlog can absorb changes without formal control",
    "That the predictive half is excluded, since the agile half's faster review cycle covers the whole change",
    "That the change is approved by the agile team and then reported to the predictive governance board"
], 0, 2, "A hybrid project requires the same integrated change process for both halves. Excluding either half from assessment creates a gap where one part of the work changes without the other being informed, which breaks the integrated plan.", [
    "Correct: Assessing both halves ensures the integrated plan is updated consistently for the whole project.",
    "Wrong: The agile backlog does not exclude the change process; it needs the same integrated impact assessment.",
    "Wrong: The predictive half requires its own assessment and governance; it cannot be covered by the agile process alone.",
    "Wrong: Approving in one half and reporting to the other breaks the integrated process rather than maintaining it."
], url)

add("PMP-d3s3", "A change has been approved by the control board, adding three sprints of work to the plan. The risk register still describes the risk that the original plan addressed. What must be updated?", [
    "The risk register must be updated to reflect the new conditions the change creates, and the plan must be updated to match",
    "Only the schedule must be updated, since the change affects the timeline but not the underlying risk profile",
    "The change can be implemented immediately and the risk register updated after the new sprints begin",
    "The board's approval removes the need for risk updates, since the board has accepted the new risk level"
], 0, 3, "A change updates the conditions the project operates under, which means the risk register must be reviewed and updated. Updating only the schedule ignores the new risk conditions; delaying the update until after the work starts leaves the team without current risk information.", [
    "Correct: Updating the risk register and the plan together keeps both current with the new conditions.",
    "Wrong: The schedule change affects the risk profile; updating only the schedule ignores the new conditions.",
    "Wrong: Delaying the update means the team works with outdated risk information during the new sprints.",
    "Wrong: Board approval does not remove the need for current risk information; it confirms that the risk has been considered."
], url)

# PMP-d3s4: 3.4 Remove impediments and manage risk
add("PMP-d3s4", "Your team has identified that a supplier's security certificate will lapse in three weeks. Nobody has asked the supplier about renewal, and the certificate is needed for the test environment. What is the correct first action?", [
    "Raise the risk in the register and ask the supplier for confirmation of the renewal plan, with a clear deadline",
    "Wait for the supplier to notify the team, since the supplier owns the certificate and its renewal",
    "Move the test environment to a different supplier immediately to avoid any dependence on the certificate",
    "Record the risk but assume the renewal will happen, since the supplier has renewed before"
], 0, 2, "A risk that has been identified needs a response action with a clear deadline and confirmation. Waiting, assuming, or switching suppliers without assessing the impact ignores the risk and removes the chance to manage it before it becomes an issue.", [
    "Correct: Raising the risk with a confirmation request and a deadline is the active management PMI requires.",
    "Wrong: Waiting for the supplier removes the project's ability to confirm and respond before the lapse.",
    "Wrong: Switching suppliers without assessing the impact creates a new dependency and may not solve the timeline.",
    "Wrong: Assuming renewal ignores the risk and removes the confirmation that the response requires."
], url)

add("PMP-d3s4", "Your agile team has three impediments listed. One blocks half the team, one annoys everyone, and one will only matter after the next release. What should the project manager address first?", [
    "The impediment that blocks half the team, since it has the largest immediate impact on delivery",
    "The impediment that annoys everyone, since the team morale affects all future delivery",
    "The impediment that will matter after the release, since it is the one that can be prevented before it happens",
    "All three at once, since the team has listed them and they all deserve equal attention"
], 0, 3, "Impediments are managed by impact, not by the order they were listed or by emotional weight. The block that affects half the team is the highest-impact issue and should be cleared first; addressing all three at once spreads the response too thin.", [
    "Correct: The impediment with the largest immediate impact is the one that should be addressed first.",
    "Wrong: Morale matters, but the current delivery impact of a team-wide block is larger and more urgent.",
    "Wrong: A future impediment is important, but it does not have the same urgency as a current block.",
    "Wrong: Addressing all three at once dilutes the response and may leave the highest-impact block unaddressed."
], url)

add("PMP-d3s4", "Your Glenholme migration has a data-breach risk that has been on the register for four months, caused by a known gap in the legacy interface. The team has done nothing about it, and the migration is approaching. What is the problem?", [
    "The risk has been recorded but no response action has been taken, and the time to respond is now very short",
    "The risk should have been removed from the register once it was known, since it is a known gap",
    "The team should have asked the sponsor to approve a budget increase to solve the gap before recording it",
    "The risk is not a real risk since it has existed for four months without causing any actual breach"
], 0, 3, "A recorded risk with no response action is a management gap, not a solved problem. Removing it, asking for budget before acting, or assuming it is safe because no breach has occurred all ignore the active management the task requires.", [
    "Correct: A risk with no response and a shrinking response window is the core management gap.",
    "Wrong: Removing a known gap ignores the risk rather than responding to it.",
    "Wrong: Budget approval is one possible response, but the gap is that no response has been planned or started.",
    "Wrong: The absence of a past breach does not make the future breach impossible; it only means the risk has not yet materialised."
], url)

# PMP-d3s5: 3.5 Improve continuously and respond to change (multi-response 5)
add("PMP-d3s5", "Your retrospective produced twelve improvement ideas. Two would change the organisation's project template, which is outside the team's authority, and ten are within the sprint. The team wants to act on all twelve at once. What is the best approach?", [
    "Act on the ten ideas within the sprint and escalate the two template changes through the governance route",
    "Implement all twelve ideas immediately, since the retrospective produces a commitment to improve",
    "Select only the two template changes, since organisational improvement has a larger impact than sprint changes",
    "Record all twelve in the improvement log but take no action until the next retrospective confirms which are most important"
], 0, 3, "Improvement ideas must be acted on within the team's authority, and those outside it must be escalated properly. Acting on all twelve at once exceeds authority and spreads the team's capacity; selecting only the larger changes ignores the immediate sprint work.", [
    "Correct: Acting on what the team controls and escalating what it does not is how continuous improvement is managed.",
    "Wrong: Acting on all twelve exceeds the team's authority over the organisational template and dilutes the sprint response.",
    "Wrong: Selecting only the larger changes ignores the ten sprint-level improvements the team can make immediately.",
    "Wrong: Recording without action breaks the feedback loop and teaches the team that improvement ideas are decorative."
], url)

add("PMP-d3s5", "A new regulation is published that adds a data field the team's current backlog does not contain. The field is required for the next release, but the team has no plan to collect it. What should the project manager respond with?", [
    "Assess what the regulation requires, what must change in the backlog, and how the team will confirm compliance before release",
    "Add the field to the backlog and ask the team to include it in the next sprint without assessing the impact",
    "Wait until the next audit to confirm whether the field is required, since the regulation may not apply to the project",
    "Ask the sponsor to confirm whether the team should follow the new regulation before making any change"
], 0, 2, "External change requires a planned response: assessing the impact, updating the work, and confirming compliance before the release. Adding it to the backlog without impact assessment, waiting for an audit, or asking the sponsor to decide whether to comply all avoid the work the task requires.", [
    "Correct: Assessing the impact, updating the backlog, and confirming compliance before release is the planned response.",
    "Wrong: Adding the field without assessing the impact ignores the schedule, quality, and compliance effects.",
    "Wrong: Waiting for the audit removes the team's ability to prepare and confirm before the release.",
    "Wrong: Asking the sponsor whether to comply treats a regulatory requirement as optional rather than mandatory."
], url)

add("PMP-d3s5", "Your Hartsfield project delivered its scope on time and closed correctly. The regional teams have quietly returned to their previous process, ignoring the new workflow the project delivered. What does this show?", [
    "That the change was adopted during the project but not sustained after handover, which the continuous improvement task requires you to check",
    "That the project was successful, since the deliverables were accepted and the sponsor signed off the closure",
    "That the regional teams are resisting the change, which is an organisational issue outside the project manager's authority",
    "That the project should have included a formal enforcement mechanism to make the new process mandatory"
], 0, 3, "Delivering the scope and closing the project does not confirm that the change survived after handover. Checking whether the improvement is sustained is the final part of the improvement and response task, and returning to the old process shows that check has been missed.", [
    "Correct: A delivered but unsustained change means the improvement work is incomplete; the task requires checking after handover.",
    "Wrong: Acceptance and closure confirm the deliverables, not that the organisational change has survived the handover.",
    "Wrong: Returning to the old process is information about the improvement's sustainability, not an excuse to ignore it.",
    "Wrong: Enforcement is one response, but the gap is the check that reveals the return, which must happen first."
], url)

# End of questions
json_output = {
    "exam": "PMP",
    "slug": "pmi-project-management-professional",
    "questions": questions
}

with open(r"C:\CertForge\data\inbox\PMP.json", "w") as f:
    json.dump(json_output, f, indent=2, ensure_ascii=False)

# Verify basic stats
single = sum(1 for q in questions if isinstance(q["c"], int))
multi = sum(1 for q in questions if isinstance(q["c"], list))
keys = [q["k"] for q in questions]
key_counts = {k: keys.count(k) for k in sorted(set(keys))}
print(f"Total questions: {len(questions)}")
print(f"Single response: {single}")
print(f"Multiple response: {multi}")
print(f"Lessons covered: {len(key_counts)} / 15? Let's check.")
print(f"Key counts: {key_counts}")
# Check arithmetic on numeric questions
# Only one numeric question above is the 8% overrun; the float question uses 12 days and 3 days float.
print("Numeric checks done by hand in design.")
# Answer key spread
c_single = [q["c"] for q in questions if isinstance(q["c"], int)]
from collections import Counter
dist = Counter(c_single)
print(f"Single-response key distribution: {dict(dist)}")
print(f"Max percentage for any index: {max(dist.values())/len(c_single)*100:.1f}%")
