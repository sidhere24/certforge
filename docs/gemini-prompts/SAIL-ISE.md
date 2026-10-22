# SAIL-ISE — SailPoint Certified Identity Security Engineer

You are writing **original practice questions** for CertForge, an exam-preparation
site. Your work goes into a live question bank that learners are marked against, so the
standard is higher than "plausible": every question must be answerable, every distractor
must be wrong for a reason that is worth learning, and every fact must be true.

## The rules that are not negotiable

1. **Original questions only.** Write new questions to the published syllabus. Never
   reproduce, quote or reconstruct a question from a real exam, a past paper, a dump, a
   brain dump, or a memory of someone else's questions. If a question feels like you have
   seen it before, write a different one.
2. **No claim the body does not publish.** Do not invent a pass mark, an exam duration, a
   weight, or a domain. If the blueprint does not state it, it does not go in the question.
3. **Every wrong option gets a reason that says why it is wrong *for this question*.**
   "Incorrect" is not a reason. "Wrong: the appliance requires a routed subnet, and this
   design has no layer-3 interface" is a reason.
4. **The right option's reason says why it is right**, and it may add the reasoning the
   learner needs.
5. **The explanation** says why the answer is right and gives the reasoning, in two or
   three sentences. It does not repeat the question.
6. **The answer key is spread across the four options.** No option may hold more than
   about 40% of the key. If you wrote four questions in a row with the answer in the same
   place, move them.
7. **The arithmetic is checked.** For any question with numbers, work out every option by
   hand, longhand, and confirm that exactly one is right. The reason for a numeric option
   shows the working that produces it. If you cannot do a calculation reliably, write a
   different question.
8. **At least three of the questions in each lesson are multiple-response** (more than one
   correct option). Mark them with an array for "c": [0, 2]. Every option in a
   multiple-response item needs a reason, and every option that is not correct needs a
   "Wrong:" reason.
9. **The difficulty is honest.** 1 is recall, 2 is a single step, 3 is a decision, 4 needs
   two domains at once, 5 needs the scenario worked through.
10. **No filler.** A question that any reader of the subject could answer without thinking
    is not worth a learner's time. If you cannot make it harder, make it different.

## How much to write

**Write 40 questions.** That is the most that fits in one answer without being cut
off. Write more if you can keep them good — but never at the cost of the checks below.
Spread them across the lessons: every lesson in the list below should get at least one, and
the lessons with more syllabus in them should get more.

## The shape of the answer

Return **only** a JSON object, no prose before it, in exactly this shape:

```json
{
  "exam": "EXAM-ID",
  "slug": "the-course-slug",
  "questions": [
    {
      "k": "the lesson's source key, copied from the lesson list below",
      "p": "the question, as one string",
      "o": ["first option", "second option", "third option", "fourth option"],
      "c": 0,
      "d": 3,
      "e": "why the answer is right, and the reasoning behind it",
      "r": ["Correct: ...", "Wrong: ...", "Wrong: ...", "Wrong: ..."],
      "s": "the URL of the page you took the facts from"
    }
  ]
}
```

- "c" is the index of the correct option, counting from zero. Use an array like [0, 2]
  for a multiple-response question.
- "r" has one entry per option, in the same order as "o". The right option's entry
  starts with "Correct:" and the others start with "Wrong:".
- "s" is the page the facts came from, on the examining body's own site.

**Before you answer, check your own work:** every numeric option worked out longhand,
exactly one right answer in every single-response item, the key spread across the four
options, every lesson covered, and no question that repeats one of the questions already
in the bank (they are listed below, cut short — do not write the same question again).

Then, after the JSON, add two short lines: how many questions you wrote, and how many
you hand-checked the arithmetic on.

---

# This examination

- **Exam code:** SAIL-ISE
- **Course slug:** sailpoint-certified-identity-security-engineer
- **Examining body:** SailPoint
- **The bank has 169 questions. The floor is 300, so it needs 131 more — this round should bring 40.**

## The published blueprint

Identity and Lifecycle Management
Provisioning
Access Management
Virtual Appliances
Sources
General knowledge for an Identity Security Engineer
Platforms
Supporting Governance
Architecture
Rules and Transforms

## Where the facts come from

- the examination page: https://university.sailpoint.com/sailpoint-certified-identity-security-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SAIL-ISE-d1s1 — 1.1 Authoritative sources and identity profiles   (domain: Domain 1: Identity and Lifecycle Management; 7 questions already)
- SAIL-ISE-d1s2 — 1.2 Identity attributes, mappings and the identity model   (domain: Domain 1: Identity and Lifecycle Management; 6 questions already)
- SAIL-ISE-d1s3 — 1.3 Lifecycle states, joiner-mover-leaver work and manager correlation   (domain: Domain 1: Identity and Lifecycle Management; 7 questions already)
- SAIL-ISE-d2s1 — 2.1 Creating accounts and the provisioning transaction   (domain: Domain 2: Provisioning; 7 questions already)
- SAIL-ISE-d2s2 — 2.2 Attribute sync and the multi-account identity   (domain: Domain 2: Provisioning; 6 questions already)
- SAIL-ISE-d2s3 — 2.3 Roles, role assignment and troubleshooting provisioning   (domain: Domain 2: Provisioning; 6 questions already)
- SAIL-ISE-d3s1 — 3.1 The access model: entitlements, access profiles and roles   (domain: Domain 3: Access Management; 7 questions already)
- SAIL-ISE-d3s2 — 3.2 Access requests, approvals, segments and reminders   (domain: Domain 3: Access Management; 7 questions already)
- SAIL-ISE-d4s1 — 4.1 What a virtual appliance is and how it talks to the cloud   (domain: Domain 4: Virtual Appliances; 6 questions already)
- SAIL-ISE-d4s2 — 4.2 Deploying and configuring the virtual appliance   (domain: Domain 4: Virtual Appliances; 5 questions already)
- SAIL-ISE-d4s3 — 4.3 Updates, keys and the health of the appliance   (domain: Domain 4: Virtual Appliances; 5 questions already)
- SAIL-ISE-d4s4 — 4.4 Clusters, availability and troubleshooting the appliance   (domain: Domain 4: Virtual Appliances; 5 questions already)
- SAIL-ISE-d5s1 — 5.1 Sources, connectors and how they are configured   (domain: Domain 5: Sources; 6 questions already)
- SAIL-ISE-d5s2 — 5.2 Aggregation: bringing accounts and entitlements in   (domain: Domain 5: Sources; 5 questions already)
- SAIL-ISE-d5s3 — 5.3 Correlation, entitlements and service desk integration   (domain: Domain 5: Sources; 5 questions already)
- SAIL-ISE-d6s1 — 6.1 Identity governance, compliance, authentication and authorization   (domain: Domain 6: General knowledge for an Identity Security Engineer; 6 questions already)
- SAIL-ISE-d6s2 — 6.2 Federation, identity providers and microservices   (domain: Domain 6: General knowledge for an Identity Security Engineer; 5 questions already)
- SAIL-ISE-d6s3 — 6.3 The REST API and the SailPoint developer platform   (domain: Domain 6: General knowledge for an Identity Security Engineer; 5 questions already)
- SAIL-ISE-d7s1 — 7.1 The Admin Panel and the permission model   (domain: Domain 7: Platforms; 5 questions already)
- SAIL-ISE-d7s2 — 7.2 Search and the activity records   (domain: Domain 7: Platforms; 6 questions already)
- SAIL-ISE-d7s3 — 7.3 Workflows: triggers, actions and operators   (domain: Domain 7: Platforms; 9 questions already)
- SAIL-ISE-d8s1 — 8.1 Certification campaigns: types, filters and reviewers   (domain: Domain 8: Supporting Governance; 7 questions already)
- SAIL-ISE-d8s2 — 8.2 Separation of duties, approvals and what can be certified   (domain: Domain 8: Supporting Governance; 7 questions already)
- SAIL-ISE-d9s1 — 9.1 Components, redundancy and how data is protected   (domain: Domain 9: Architecture; 7 questions already)
- SAIL-ISE-d9s2 — 9.2 Tenants, URLs and granting support access   (domain: Domain 9: Architecture; 8 questions already)
- SAIL-ISE-d10s1 — 10.1 Rules and transforms in identity processing   (domain: Domain 10: Rules and Transforms; 7 questions already)
- SAIL-ISE-d10s2 — 10.2 Writing, testing and keeping rules safe   (domain: Domain 10: Rules and Transforms; 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SAIL-ISE-d1s1: A retail group has an HR system and a directory, and the directory also holds service accounts. The team needs
- SAIL-ISE-d1s1: An identity consultant finds three identity profiles and notices the agency portal profile was created last, s
- SAIL-ISE-d1s1: An analyst is told that a contractor appearing in three systems must end up as three identities, one per syste
- SAIL-ISE-d1s1: Two administrators claim the platform created duplicate identities for one senior manager. The review finds th
- SAIL-ISE-d1s1: A security architect is planning the identity model for a company with employees, agency contractors and volun
- SAIL-ISE-d1s1: Northwind Traders must keep one identity per person while the directory still holds accounts for people the HR
- SAIL-ISE-d1s1: A governance lead reviews a tenant where two identity profiles overlap and wants one authoritative owner for e
- SAIL-ISE-d1s2: A retail group must correlate 25,000 directory accounts to the right people, and its draft criteria compare th
- SAIL-ISE-d1s2: An administrator configured a new source and ran its first aggregation before creating any correlation criteri
- SAIL-ISE-d1s2: A university loads students and staff from two authoritative sources into one identity model and wants a singl
- SAIL-ISE-d1s2: Two administrators each mapped a different account attribute into the same identity attribute, and the value t
- SAIL-ISE-d1s2: An engineer reviews a tenant where every identity carries displayName, email and uid, and asks which of those 
- SAIL-ISE-d1s2: An integration team is preparing a new source for aggregation and asks which two configuration steps must both
- SAIL-ISE-d1s3: A support engineer notices that identities never leave the active lifecycle state, so leavers keep their acces
- SAIL-ISE-d1s3: A leaver moves into the terminated state and the directory account is disabled, but the finance system still s
- SAIL-ISE-d1s3: A certification campaign is meant to send each review to the employee manager, but the campaigns come back wit
- SAIL-ISE-d1s3: Two engineers describe how the manager of an identity is chosen when several authoritative sources could each 
- SAIL-ISE-d1s3: A pharmacy chain hires 600 seasonal workers every summer. Operations want access granted before day one and wi
- SAIL-ISE-d1s3: A company moved its HR roster to a new system and now has two authoritative sources that both carry a manager 
- SAIL-ISE-d1s3: A charity prepares for a wave of leavers and wants one change to withdraw their access and another to route ap
- SAIL-ISE-d2s1: A clinic grants an access profile when a nurse enters the active lifecycle state. The nurse already has an acc
- SAIL-ISE-d2s1: A university loads student records from a nightly file and wants accounts created in the learning management s
- SAIL-ISE-d2s1: A source owner is worried that automatic account changes will fire on a legacy system during a migration weeke
- SAIL-ISE-d2s1: An administrator wants to know exactly which account attributes will be set when a new account is created on a
- SAIL-ISE-d2s1: A project manager asks how many accounts a proposed role will create for 400 joiners next month, given that th
- SAIL-ISE-d2s1: A food distributor runs an ordering system the platform writes to directly and a stock system that only arrive
- SAIL-ISE-d2s1: A security engineer prepares a source for production and must stop the platform creating accounts on it during
- SAIL-ISE-d2s2: A hospital wants the department attribute on a payroll system to follow a change made in the HR system. The de
- SAIL-ISE-d2s2: One identity holds three correlated accounts on a single source, and a configured attribute changes on the ide
- SAIL-ISE-d2s2: A project team wants to prove that a new role will set the correct cost centre on the payroll account before t
- SAIL-ISE-d2s2: An engineer argues that attribute sync will create the missing email account for a new joiner because the iden
- SAIL-ISE-d2s2: A non-technical reviewer asks why the platform needs an entitlement on an account when the identity already re
- SAIL-ISE-d2s2: A utilities company wants the cost centre on the payroll account to follow a change made in the HR system, and
- SAIL-ISE-d2s3: A hospital wants every consultant in the emergency department to hold the same access, and wants new consultan
- SAIL-ISE-d2s3: A new consultant has the emergency department role but still cannot open the rota system. Identity processing 
- SAIL-ISE-d2s3: An engineer is asked which role type to use for a group whose access depends on job title, department and loca
- SAIL-ISE-d2s3: A support engineer is told a role assignment never happened for one new joiner. The joiner started last Monday
- SAIL-ISE-d2s3: A team discovers that two different objects can grant exactly the same entitlement to the same person, and rev
- SAIL-ISE-d2s3: A healthcare provider reviews why a role grant did not put the expected access in place on a source. The provi
- SAIL-ISE-d3s1: A bank wants one grant that covers a cashier role in both the core banking system and the reporting system, an
- SAIL-ISE-d3s1: A reviewer opens a certification for a support engineer and finds one access profile holding six entitlements 
- SAIL-ISE-d3s1: A security analyst is asked to report which entitlements carry the highest risk in a tenant of forty thousand 
- SAIL-ISE-d3s1: A hospital wants a doctor to hold elevated access to the records system for eight hours during a night shift, 
- SAIL-ISE-d3s1: Two administrators disagree about whether an access profile can be used on its own or only inside a role. The 
- SAIL-ISE-d3s1: A bank wants one grant that reaches two systems and wants reviewers to see a small number of objects. The bank
- SAIL-ISE-d3s1: An auditor asks how a night-shift doctor should get elevated record access for eight hours without holding it 
- SAIL-ISE-d3s2: A university wants exam system entitlements requestable only by staff, while library entitlements stay open to
- SAIL-ISE-d3s2: An administrator set an approval process on each role and access profile, but one entitlement is still approve
- SAIL-ISE-d3s2: A team lead needs to request access on behalf of a new starter who is travelling and cannot approve anything h
- SAIL-ISE-d3s2: An approver has left the company and forty access requests are stuck with them. The requests are for a new fin
- SAIL-ISE-d3s2: A requester says they cannot see the payroll entitlement they expect to request in the Request Center, althoug
- SAIL-ISE-d3s2: A university configures access requests so that only staff see the staff entitlements, and wants a request to 
- SAIL-ISE-d3s2: A help desk leader reviews how access requests are approved for three different kinds of item. The leader is w
- SAIL-ISE-d4s1: A hospital runs its patient record system inside its own data centre and the platform team cannot reach it fro
- SAIL-ISE-d4s1: A network engineer proposes opening an inbound rule on the firewall so the SailPoint cloud can push connector 
- SAIL-ISE-d4s1: A customer wants the virtual appliance clock to show the local office time so that log timestamps match the op
- SAIL-ISE-d4s1: An operations team wants to add a local support account on the virtual appliance so that engineers can log in 
- SAIL-ISE-d4s1: A retail group stores its point of sale system in a private cloud that only its own staff can reach. The proje
- SAIL-ISE-d4s1: A company is deploying virtual appliances and the network team has to decide how the appliances will reach the
- SAIL-ISE-d4s2: A bank cannot send traffic directly to the internet from the segment that holds its payment systems, but the a
- SAIL-ISE-d4s2: A platform team deploys an appliance on a local virtualisation platform with a dynamic address, and the connec
- SAIL-ISE-d4s2: An infrastructure team is told it must meet system, network and geography requirements before a virtual applia
- SAIL-ISE-d4s2: A security architect wants the appliance to keep the systems it serves close by and to survive the loss of one
- SAIL-ISE-d4s2: A university is preparing a virtual appliance deployment and has to meet the documented requirements. The segm
- SAIL-ISE-d4s3: A cluster of four appliances has one that stopped connecting to the cloud after a network change. The other th
- SAIL-ISE-d4s3: A change window is planned for a Sunday night, and the documentation says long-running aggregations can be int
- SAIL-ISE-d4s3: A change manager asks how much notice the organisation gets before a virtual appliance image update lands. The
- SAIL-ISE-d4s3: A platform team wants to send appliance metrics and log information to the monitoring tool the organisation al
- SAIL-ISE-d4s3: A platform team is working through the update behaviour of a virtual appliance cluster. The support team has t
- SAIL-ISE-d4s4: A connector that reads from the student record system has stopped returning records. The engineer opens the cl
- SAIL-ISE-d4s4: A virtual appliance did not restart itself after a scheduled image update, and the update errors page shows th
- SAIL-ISE-d4s4: A platform engineer explains how work is distributed inside a virtual appliance cluster. The engineer is writi
- SAIL-ISE-d4s4: A team wants one place to look when it asks whether a virtual appliance cluster is healthy. The on-call engine
- SAIL-ISE-d4s4: A support engineer is called to a tenant where connectors have stopped and the customer wants a quick answer. 
- SAIL-ISE-d5s1: A health group loads a directory directly, a student system that only sends a nightly export, and a payroll se
- SAIL-ISE-d5s1: A platform team notices that manual provisioning tasks on a disconnected source show several owners rather tha
- SAIL-ISE-d5s1: An engineer has named a source and entered its credentials, but the first aggregation produced accounts with t
- SAIL-ISE-d5s1: A multi-service provider wants the platform to raise access requests on behalf of customers but needs each cus
- SAIL-ISE-d5s1: A customer is choosing how each of their systems should connect to SailPoint Identity Security Cloud. The cust
- SAIL-ISE-d5s1: A platform team is working through the configuration a new source needs before any data is aggregated. The sou
- SAIL-ISE-d5s2: A team changes the correlation criteria on a directory source and then runs the nightly aggregation as usual. 
- SAIL-ISE-d5s2: A source owner asks which sources can load only the data that changed, been added or been removed since the la
- SAIL-ISE-d5s2: A customer using Quick Compliance finds that a source refuses a fourth aggregation in one day. The source owne
- SAIL-ISE-d5s2: A platform team reviews a set of sources that are all aggregated every hour, including a large directory, and 
- SAIL-ISE-d5s2: A source owner asks which aggregation type to choose for a nightly run on a large source. The run happens over
- SAIL-ISE-d5s3: A connector exposes an account identifier of 200 characters, and every account from that source fails to reach
- SAIL-ISE-d5s3: An administrator fixes an entitlement display name by hand in the platform, and the next entitlement aggregati
- SAIL-ISE-d5s3: A customer has retired a group in the directory and the entitlement still appears in the platform. The group w
- SAIL-ISE-d5s3: A university wants a user who asks for elevated access to have their support ticket validated before the acces
- SAIL-ISE-d5s3: A connector engineer is debugging why accounts from one source never reach an identity. The connector team is 
- SAIL-ISE-d6s1: An auditor asks a university to show that each grant of the student record system was approved by an accountab
- SAIL-ISE-d6s1: A developer asks why a system that has verified a user with multifactor authentication still has to check what
- SAIL-ISE-d6s1: A governance team claims that because the access was approved once, it will always be appropriate. The team ha
- SAIL-ISE-d6s1: A new identity governance analyst is asked what least privilege means in practice. The new analyst is preparin
- SAIL-ISE-d6s1: An auditor asks an identity governance team to explain what the platform does and why it matters. The presenta
- SAIL-ISE-d6s1: A security team is assessing an integration that trusts an identity provider assertion. The integration runs u
- SAIL-ISE-d6s2: A university wants its staff to sign in to a research portal using the same identity provider that issues thei
- SAIL-ISE-d6s2: An integration team is issued a client credential for the SailPoint platform and is told to scope it to a sing
- SAIL-ISE-d6s2: A reviewer reads an integration that trusts an identity provider assertion and then grants full administrator 
- SAIL-ISE-d6s2: An architect explains why the SailPoint platform is described as being built from microservices. The architect
- SAIL-ISE-d6s2: An integration team is planning how its program will talk to the SailPoint platform. The team has to support t
- SAIL-ISE-d6s3: An integration team wants to read identity profiles from the platform every night and has been told to pin an 
- SAIL-ISE-d6s3: A hospital builds an integration that grants elevated access automatically whenever a ticket is closed. The in
- SAIL-ISE-d6s3: A developer is writing an integration against the SailPoint platform and needs to know which HTTP method to us
- SAIL-ISE-d6s3: A team is asked to prove that a nightly integration is reading the platform the supported way. The audit asks 
- SAIL-ISE-d6s3: A hospital builds an integration that raises an access request when a new starter is confirmed. The integratio
- SAIL-ISE-d7s1: A university wants one person to manage roles across the tenant and another to administer a single source. The
- SAIL-ISE-d7s1: An administrator tries to give one contractor both the Role Admin level and the Source Sub-Admin level, and th
- SAIL-ISE-d7s1: A reviewer running a quarterly campaign sees an administrator listed with an entitlement that looks like a job
- SAIL-ISE-d7s1: A tenant is configured so that Role Admins and Source Admins may also manage user level entitlements. The chan
- SAIL-ISE-d7s1: A governance lead is writing the delegation policy for a new identity governance platform and has to decide ho
- SAIL-ISE-d7s2: A connector engineer needs to see whether the nightly account aggregation is still running. The connector has 
- SAIL-ISE-d7s2: An analyst wants every access request decision in the tenant for the last quarter and plans to query the audit
- SAIL-ISE-d7s2: A reviewer sees an account activity record with the status complete and concludes that the access revocation t
- SAIL-ISE-d7s2: A team asks the same question every Monday morning: which identities hold privileged access on the directory. 
- SAIL-ISE-d7s2: A new analyst writes the query displayName:john.smith to find identities and then asks why the results include
- SAIL-ISE-d7s2: An auditor asks for the record of every account change the platform made in a quarter, including the changes t
- SAIL-ISE-d7s3: A team wants a workflow that opens a ticket whenever an access request is approved on one sensitive source. Th
- SAIL-ISE-d7s3: A workflow calls a ticketing system that has been slow to respond lately. The documentation gives every action
- SAIL-ISE-d7s3: An administrator is asked to give a team the ability to build and edit workflows for their own services. The t
- SAIL-ISE-d7s3: A tenant has just had workflows enabled and the administrator builds one to test it, but errors appear while t
- SAIL-ISE-d7s3: A tenant runs a high volume of workflow executions and the team notices that some of them are running more slo
- SAIL-ISE-d7s3: An action in a workflow needs the name of the person who requested the access. The workflow sends the requeste
- SAIL-ISE-d7s3: A platform team builds a workflow that grants temporary access at the end of a security exercise. The exercise
- SAIL-ISE-d7s3: A reviewer wants to build an approval policy inside a workflow and asks which trigger is required. The reviewe
- SAIL-ISE-d7s3: A tenant has just enabled workflows and the administrator builds the first one, but errors appear while it is 
- SAIL-ISE-d8s1: A university runs a quarterly manager campaign for academic staff, and eleven lecturers who joined last quarte
- SAIL-ISE-d8s1: A support team owns two systems where the access must be reviewed by the system owners rather than by line man
- SAIL-ISE-d8s1: An administrator generates a manager campaign on Monday and a new manager starts on Wednesday. The campaign is
- SAIL-ISE-d8s1: A campaign was created with email notifications switched off, and the reviewers say they never knew about it. 
- SAIL-ISE-d8s1: A governance team is deciding how a certification campaign should be closed when several reviewers have not si
- SAIL-ISE-d8s1: An administrator is preparing a certification campaign for a new year and wants the definition of what it cove
- SAIL-ISE-d8s1: A university is preparing its quarterly access review and has to decide how to cover staff whose manager relat
- SAIL-ISE-d8s2: A trading firm wants to stop anyone holding both payment approval and ledger posting. The firm is regulated, s
- SAIL-ISE-d8s2: An administrator builds a separation of duties policy and leaves one of the two access lists empty. The admini
- SAIL-ISE-d8s2: A risk team has identified conflicts but wants to stop them happening rather than only reporting them. The ris
- SAIL-ISE-d8s2: An access request was raised last month and is still pending. The organisation then changed its approval setti
- SAIL-ISE-d8s2: A reviewer opens a certification and finds a role that was assigned by automated criteria. The reviewer is wor
- SAIL-ISE-d8s2: A hospital wants its approval policy to work in two different ways at once, and asks the platform team which p
- SAIL-ISE-d8s2: A trading firm wants to both report on conflicting access and stop new requests from creating it. The complian
- SAIL-ISE-d9s1: A security questionnaire asks how identity data is protected while it travels between the platform and a custo
- SAIL-ISE-d9s1: An architect explains why an integration can be given access to one endpoint on one SailPoint microservice. Th
- SAIL-ISE-d9s1: A customer asks what happens if one component of the SailPoint platform fails while the virtual appliances in 
- SAIL-ISE-d9s1: A customer is told that the virtual appliance stores a copy of their identity data in the data centre so that 
- SAIL-ISE-d9s1: A platform architect describes the SailPoint product family in one sentence for a new joiner. The architect is
- SAIL-ISE-d9s1: A customer asks how the platform keeps one customer from seeing another customer data. Both customers are on t
- SAIL-ISE-d9s1: An engineer is asked to describe how the platform is built so that an integration team can scope a credential.
- SAIL-ISE-d9s2: A customer opens a support case and support asks for access to the tenant to troubleshoot directly. The admini
- SAIL-ISE-d9s2: A university has 900 servers across three data centres and wants to manage them as groups rather than as 900 s
- SAIL-ISE-d9s2: A platform engineer adds a firewall rule so the virtual appliances can call the SailPoint cloud. The rule is b
- SAIL-ISE-d9s2: An administrator grants external tenant access for a support investigation and selects an expiry date one mont
- SAIL-ISE-d9s2: A customer asks whether their data is visible to another customer who uses the same service. The customer is a
- SAIL-ISE-d9s2: A platform team is consolidating 600 identical servers into groups and wants one change to the account creatio
- SAIL-ISE-d9s2: A platform team is preparing a large appliance deployment and has to decide how the sources will be grouped. T
- SAIL-ISE-d9s2: A customer is asked how the platform is reached from the virtual appliances in their network. The appliances s
- SAIL-ISE-d10s1: A team changed a role definition on Friday evening and wants the access it governs recalculated. The change wa
- SAIL-ISE-d10s1: An administrator configures time-based processing and the platform ignores the date it was given. The value ca
- SAIL-ISE-d10s1: A seasonal workforce contract ends on 31 March and the platform must remove access that day without an adminis
- SAIL-ISE-d10s1: A governance team asks when the platform recalculates the access of an identity whose data did not change. The
- SAIL-ISE-d10s1: An administrator maps the nextProcessing attribute to a start date and an end date and wants the platform to p
- SAIL-ISE-d10s1: A platform engineer explains how identity processing keeps the access model in step with the data. The platfor
- SAIL-ISE-d10s1: A university wants a seasonal worker to lose access on the day the contract ends without an administrator edit
- SAIL-ISE-d10s2: A connector writes a directory attribute that the platform needs in a different shape, and the team wants the 
- SAIL-ISE-d10s2: A transform is attached to a mapping and a colleague worries that a value that is sometimes empty will produce
- SAIL-ISE-d10s2: Two identity profiles in the same tenant both calculate a working pattern attribute, and the two copies have s
- SAIL-ISE-d10s2: A hospital is about to attach a newly written transform to an identity profile that already carries several th
- SAIL-ISE-d10s2: An engineer explains to a colleague what a transform can change in the platform. The engineer is writing the o
- SAIL-ISE-d10s2: A platform team is about to put a new transform into a source that carries live accounts. The source carries l
- SAIL-ISE-d10s2: An engineer explains what a transform can and cannot do in the platform. The engineer is answering a question 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
