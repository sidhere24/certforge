# CCDE — Cisco Certified Design Expert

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

- **Exam code:** CCDE
- **Course slug:** ccde-cisco-certified-design-expert
- **Examining body:** Cisco
- **The bank has 186 questions. The floor is 300, so it needs 114 more — this round should bring 40.**

## The published blueprint

Business Strategy Design (15%)
Control, Data, Management Plane, and Operational Design (25%)
Network Design (30%)
Service Design (15%)
Security Design (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccdew.html
- examTopics: https://learningnetwork.cisco.com/s/ccde-v3-1-unified-exam-topics
- examTopicsPreviousVersion: https://learningnetwork.cisco.com/s/ccde-written-exam-topics-400-007
- examOverview: https://learningnetwork.cisco.com/s/ccde-design-expert
- labExam: https://learningnetwork.cisco.com/s/certification-exam-topics

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCDE-d1s1 — 1.1 Project Management Methodologies and the Design Lifecycle   (domain: Domain 1: Business Strategy Design; 15 questions already)
- CCDE-d1s2 — 1.2 Business Continuity, Cost Analysis, and the AI Business Case   (domain: Domain 1: Business Strategy Design; 14 questions already)
- CCDE-d2s1 — 2.1 End-to-End IP Traffic Flow and Plane Separation   (domain: Domain 2: Control, Data, Management Plane, and Operational Design; 17 questions already)
- CCDE-d2s2 — 2.2 Automation, Orchestration, and Controller-Based Design   (domain: Domain 2: Control, Data, Management Plane, and Operational Design; 14 questions already)
- CCDE-d2s3 — 2.3 Visibility, Observability, Assurance, and User Experience   (domain: Domain 2: Control, Data, Management Plane, and Operational Design; 15 questions already)
- CCDE-d3s1 — 3.1 Requirements, Constraints, and the Modular Design Baseline   (domain: Domain 3: Network Design; 14 questions already)
- CCDE-d3s2 — 3.2 Implementation Planning, Migration, and Transformation   (domain: Domain 3: Network Design; 14 questions already)
- CCDE-d3s3 — 3.3 Automation Goals and AI-Assisted Network Design   (domain: Domain 3: Network Design; 13 questions already)
- CCDE-d3s4 — 3.4 Resilient Routing and Overlay Foundations   (domain: Domain 3: Network Design; 15 questions already)
- CCDE-d4s1 — 4.1 Application-Aware Network Design   (domain: Domain 4: Service Design; 14 questions already)
- CCDE-d4s2 — 4.2 Cloud and Hybrid Service Design   (domain: Domain 4: Service Design; 14 questions already)
- CCDE-d5s1 — 5.1 Segmentation, Access Control, Visibility, and Policy Enforcement   (domain: Domain 5: Security Design; 14 questions already)
- CCDE-d5s2 — 5.2 Zero Trust, the CIA Triad, Compliance, and AI Security Policy   (domain: Domain 5: Security Design; 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCDE-d1s1: You are the lead architect on a bank that must finish a 200-branch router replacement before a regulator-impos
- CCDE-d1s1: A public-sector customer wants its wireless refresh pilot and the municipal data centre interconnect proven be
- CCDE-d1s1: You are gathering requirements for a redesigned campus network and find that the finance director wants a two-
- CCDE-d1s1: At the end of a network design engagement the sponsor asks for a document that explains why each major design 
- CCDE-d1s1: Your waterfall project discovers during implementation that a new regulation invalidates an assumption written
- CCDE-d1s1: An enterprise customer has no in-house lab and must validate a new data centre interconnect design before comm
- CCDE-d1s1: A steering committee wants the network design judged against business outcomes rather than technology, and ask
- CCDE-d1s1: Two architects on your design team disagree about the routing protocol for a 40-site overlay and neither can p
- CCDE-d1s1: A customer has committed to a rollout date and asks whether a staged agile pilot is acceptable for the network
- CCDE-d1s1: You are writing the design lifecycle plan for an engagement that mixes a fixed regulatory deadline with a new 
- CCDE-d1s1: A design review panel challenges your implementation plan because it shows the network being cut over in a sin
- CCDE-d1s1: A customer has moved three of six data centre projects to agile delivery and asks you to standardise the remai
- CCDE-d1s1: You have completed a design for a customer whose stated goal is reduced operating cost. Which evidence best sh
- CCDE-d1s1: A stakeholder group challenges the design on the grounds that a rival proposal in the same tender scores highe
- CCDE-d1s1: A sponsor has frozen the scope, written a fixed delivery date into the contract and asked for a formal sign-of
- CCDE-d1s2: A payment platform must lose no more than five minutes of committed transactions and be back in service within
- CCDE-d1s2: Two designs pass a reliability review equally well, and design A costs more to buy but carries a lower subscri
- CCDE-d1s2: A customer proposes replacing ageing branch routers with new hardware rather than continuing to run and mainta
- CCDE-d1s2: A retail group wants the disposal of end-of-life branch hardware included in the design review, and the financ
- CCDE-d1s2: A customer wants to train a machine learning model on documents that must stay inside the country, and asks wh
- CCDE-d1s2: A design introduces machine learning that scores insurance claims automatically, and the compliance team asks 
- CCDE-d1s2: A bank wants its AI workload to scale with claim volume without weekly capacity work from the operations team.
- CCDE-d1s2: A customer asks who is accountable when an AI-assisted network recommendation turns out to be wrong, and the v
- CCDE-d1s2: A design review is asked to confirm that the proposed AI infrastructure supports the customer strategy rather 
- CCDE-d1s2: An operations director estimates that a proposed AI-driven capacity tool will pay for itself in eighteen month
- CCDE-d1s2: A customer runs a design review where three teams each describe a different tolerance for service disruption d
- CCDE-d1s2: A customer wants to automate decisions about where a new application workload should be placed between on-prem
- CCDE-d1s2: A sponsor asks why the design raises the business continuity target for the customer-facing platform but leave
- CCDE-d1s2: A business service may be down for at most five minutes and may lose at most fifteen minutes of data before it
- CCDE-d2s1: You are reviewing a branch design where the central controller applies a policy set that references prefixes l
- CCDE-d2s1: A design places a single controller cluster in one data centre and every branch depends on it for policy updat
- CCDE-d2s1: A customer wants branch routing decisions computed locally by the devices while global security policy is cent
- CCDE-d2s1: A campus refresh replaces manual polling with streaming telemetry from the access switches, and a reviewer ask
- CCDE-d2s1: An operations team wants to limit the impact of a compromised management session on a branch router. Which pro
- CCDE-d2s1: A customer asks which model-driven interface a new automation platform should use to configure devices across 
- CCDE-d2s1: A design team wants a shared reference model to align fault handling, configuration, performance, accounting a
- CCDE-d2s1: A customer asks whether policy should be enforced by the devices themselves or pushed from a controller. Which
- CCDE-d2s1: A branch design routes traffic over a tunnel that encrypts it end to end, and the designer notes that the tunn
- CCDE-d2s1: A customer asks how traffic engineering should appear in an end-to-end flow analysis for a dual-homed site wit
- CCDE-d2s1: A design places a router in a DMZ and asks whether a distributed control plane is required for that branch. Wh
- CCDE-d2s1: A service provider plans to advertise customer prefixes into a partner network and wants to avoid carrying the
- CCDE-d2s1: A customer is choosing between a model-driven management approach and a traditional polling approach for a new
- CCDE-d2s1: A reviewer challenges a design because the branch routers keep forwarding when the controller is unreachable. 
- CCDE-d2s1: A design review asks why a proposed design separates the management plane from the control plane rather than c
- CCDE-d2s1: A customer with 300 branch sites wants to add a service that changes every prefix advertised to a transit prov
- CCDE-d2s1: A design must keep the routing protocol safe from a line card that is being flooded, and the operations team m
- CCDE-d2s2: A customer wants to automate configuration changes across a mixed estate but will not allow the automation to 
- CCDE-d2s2: A retail chain is adding 600 new stores over eight months and the operations team wants each site to come up w
- CCDE-d2s2: A bank wants network configuration managed as reviewed artefacts so that changes can be traced, tested and rev
- CCDE-d2s2: A customer has automated its network and now wants the automation treated as a product with owners, releases a
- CCDE-d2s2: A company wants to steer voice and video traffic away from the public internet link onto the underlay circuit.
- CCDE-d2s2: A design replaces a branch MPLS WAN with SD-WAN but the customer refuses any change window in business hours. 
- CCDE-d2s2: A service provider designs an overlay across a provider MPLS core. Which layer of the design determines where 
- CCDE-d2s2: A retail customer wants to prove that voice quality will hold on the new WAN before the service goes live. Whi
- CCDE-d2s2: A customer runs a CI/CD pipeline that promotes network configuration from test to production. Which governance
- CCDE-d2s2: An architect proposes automating the entire change process for a customer with no automated test environment. 
- CCDE-d2s2: A customer wants to expose tenant services programmatically to its own systems through an interface. Which des
- CCDE-d2s2: A design uses an SD-WAN fabric across a branch and a public cloud region with a single provider edge. Which qu
- CCDE-d2s2: A customer’s automation platform writes intent to a controller, and a reviewer asks how the design proves the 
- CCDE-d2s2: A global company standardises on one controller platform but keeps local platform teams in each region. Which 
- CCDE-d2s3: A customer can see every device and link state in their tooling but cannot explain why users in one building r
- CCDE-d2s3: A design team must prove that a new campus wireless design meets the user’s application needs during the rollo
- CCDE-d2s3: A security architect needs deep packet inspection to detect policy violations that flow counters alone cannot 
- CCDE-d2s3: A customer wants assurance that the network matches the policy it was designed around, not only that the devic
- CCDE-d2s3: A design review must confirm that an IPv6 deployment is treated as a first-class citizen rather than an add-on
- CCDE-d2s3: A company wants to monitor a hybrid estate from one place and correlate network signals with application behav
- CCDE-d2s3: A customer asks how a design should measure the effect of a QoS change on voice calls without waiting for a us
- CCDE-d2s3: A design review challenges the proposal because the estate exposes device state but does not retain the applic
- CCDE-d2s3: A bank asks which validated design guidance to use as the starting reference for a regulated branch transforma
- CCDE-d2s3: A design adds a new service and the reviewer asks which objective requires the design to be validated against 
- CCDE-d2s3: A customer wants to show the business that a network change improved user experience rather than simply added 
- CCDE-d2s3: A design team asks whether assurance should be provided only at commissioning or continuously after the servic
- CCDE-d2s3: A customer runs a campus and a data centre estate and wants one assurance view across both. Which architectura
- CCDE-d2s3: An application team reports that a service meets its latency target from one region but not from another. Whic
- CCDE-d2s3: A customer wants to know not only whether a device is up but why a customer's video calls are degrading, and t
- CCDE-d3s1: A design places two redundant core switches in separate racks but both connect to the same fibre conduit and t
- CCDE-d3s1: A customer plans to grow a regional hub from 40 to 400 sites in three years and asks what the design must prov
- CCDE-d3s1: An architect is told the customer requires a three-year hardware refresh but the operating system on the insta
- CCDE-d3s1: A design review asks how a planned network refresh will serve the applications that run over it. Which set of 
- CCDE-d3s1: A customer wants each of its four business units to have its own address plan, policy set and failure domain w
- CCDE-d3s1: An engineer proposes removing the secondary link between two distribution blocks because traffic rarely uses i
- CCDE-d3s1: A design must support a customer requirement that certain traffic is confined to a specific geography. Which d
- CCDE-d3s1: A customer's operations team can only support one full outage per year, and the design under review requires f
- CCDE-d3s1: A design review needs to confirm that the proposed modular structure actually isolates failures as intended. W
- CCDE-d3s1: A customer asks why the design treats the underlay and the overlay as separate requirement sets. Which reason 
- CCDE-d3s1: A design is proposed for a business that must open a new regional site every six weeks for two years. Which mo
- CCDE-d3s1: A customer business unit asks for a design that isolates its traffic completely from the rest of the estate. W
- CCDE-d3s1: A design review asks for the evidence that the proposed design meets today's requirements without foreclosing 
- CCDE-d3s1: A design has to satisfy business, technical, operational and application requirements before any platform is c
- CCDE-d3s2: A customer asks why the migration plan cannot simply list the sequence of configuration steps. Which reason be
- CCDE-d3s2: A branch refresh must move 400 sites to a software-defined fabric while the existing WAN keeps carrying traffi
- CCDE-d3s2: A customer moves from a dedicated branch appliance model to a cloud-managed model and the network team loses v
- CCDE-d3s2: A plan schedules the core replacement before the circuit that carries its traffic, and the carrier lead time i
- CCDE-d3s2: A customer wants to validate a new design before it carries production traffic. Which step in the implementati
- CCDE-d3s2: A branch refresh is repeated at 400 sites. Which characteristic should drive the decision on how much of the c
- CCDE-d3s2: A customer must move an estate to a design where IPv4 and IPv6 are both supported, and the plan treats IPv6 as
- CCDE-d3s2: A plan moves a single core router in a two-hour window with no rollback position because the replacement is id
- CCDE-d3s2: A customer wants a migration plan that avoids any change to the branch estate this year and moves the core fir
- CCDE-d3s2: A design team wants a migration technique that lets the estate keep running while the new fabric is introduced
- CCDE-d3s2: A customer's implementation plan has no verification step after the final cutover, and the reviewer asks what 
- CCDE-d3s2: A customer asks how the implementation plan should treat a step that requires the customer to re-sign a contra
- CCDE-d3s2: A customer has two estates moving to the same target design in the same year and asks for one combined plan. W
- CCDE-d3s2: The estate runs legacy equipment that has to be replaced over eighteen months while the business keeps working
- CCDE-d3s3: A customer lists "reduce manual configuration errors" and "use NETCONF rather than command-line scripting" in 
- CCDE-d3s3: A customer asks which AI technique fits the task of identifying the recurring reason behind intermittent packe
- CCDE-d3s3: A network team wants an assistant that answers natural-language questions about the estate and drafts configur
- CCDE-d3s3: A proposal routes AI-assisted configuration changes straight into production because the model is accurate in 
- CCDE-d3s3: A bank wants the AI model that recommends routing changes to be trained only on data that stays inside the cou
- CCDE-d3s3: A customer asks how AI changes the design of an AI workload that traverses a data centre fabric. Which conside
- CCDE-d3s3: A design team wants to justify adding an AI-assisted recommendation engine to the network. Which argument sati
- CCDE-d3s3: An organisation has run AI projects for two years and now wants to scale one into the network operations proce
- CCDE-d3s3: A customer asks whether an AI assistant that drafts configuration should be allowed to write directly to produ
- CCDE-d3s3: A design team wants to automate the compliance check that every access device matches an approved template. Wh
- CCDE-d3s3: A customer has an AIOps platform that raises a recommended action for a routing change. Which step makes the r
- CCDE-d3s3: A designer proposes training a network model on traffic and configuration data taken from a business unit that
- CCDE-d3s3: A customer has implemented AI-driven capacity prediction and asks how it should be justified in the design rev
- CCDE-d3s4: A customer has an estate that still runs Frame Relay on some circuits and wants a transport plan that meets th
- CCDE-d3s4: A design review asks why the layer two design must consider interface convergence characteristics alongside do
- CCDE-d3s4: A customer has a large layer two estate with a slow spanning tree convergence and asks for the options Cisco l
- CCDE-d3s4: A design must place a multicast group across a routed domain and the review asks how the source and receiver r
- CCDE-d3s4: A customer runs an enterprise network with a provider core and wants to advertise a single aggregate while kee
- CCDE-d3s4: A provider needs to steer specific customer traffic onto a partner's transit path, and the local metric cannot
- CCDE-d3s4: A design review asks which factors can slow convergence in a large routed domain beyond the protocol choice it
- CCDE-d3s4: A customer wants to place tenant layer two services across a routed fabric and asks which mechanism carries th
- CCDE-d3s4: A design team is choosing between segment routing and label distribution with LDP for a provider core. Which c
- CCDE-d3s4: A customer requires isolation between tenants on a shared access switch and the design must pick from Cisco's 
- CCDE-d3s4: A customer asks how a tunnelling design should be judged when the tunnel changes what the routing protocol see
- CCDE-d3s4: A customer is designing a WAN refresh and wants to understand how to add encrypted tunnelling over an existing
- CCDE-d3s4: A design review asks why the network hierarchy must be designed rather than left to the default. Which aspects
- CCDE-d3s4: A customer asks how the design should treat the routing table and the forwarding table as distinct structures.
- CCDE-d3s4: The overlay must keep working when the underlay beneath it fails, and the design has to separate many tenants 
- CCDE-d4s1: A customer adds a video conferencing service to a branch estate where voice already works well. Which statemen
- CCDE-d4s1: A design gives backup traffic the same treatment as voice on a branch link, and users report call quality prob
- CCDE-d4s1: A customer asks what the design must capture for the internet of things devices joining the estate. Which set 
- CCDE-d4s1: A hybrid design must carry data centre replication between an on-premises site and a cloud region. Which requi
- CCDE-d4s1: A customer asks why storage traffic behaves badly on an oversubscribed access link while the same link carries
- CCDE-d4s1: A design team is asked to record what each application needs from the network. Which pairing of requirement to
- CCDE-d4s1: A customer runs a voice service over an IP network and the design team wants to describe the end-to-end behavi
- CCDE-d4s1: A customer is moving a video distribution service to multicast and asks which design elements must be reviewed
- CCDE-d4s1: A design must carry a mix of voice, video, backup and replication over one shared link. Which approach best sa
- CCDE-d4s1: A customer asks why the design must record the operational effort of running a service, and not only its techn
- CCDE-d4s1: A design review finds that a voice service meets its delay target but not its jitter target during peak hours.
- CCDE-d4s1: A customer wants the design to state which applications are supported and where each is placed across a hybrid
- CCDE-d4s1: A customer asks how the design should protect the data centre replication path across the provider WAN. Which 
- CCDE-d4s1: A new service carries voice calls, nightly backups and replicated database writes, and the design has to treat
- CCDE-d4s2: A customer wants to place a business-critical operation in a cloud region and asks what must be checked first.
- CCDE-d4s2: A regulated customer asks whether its data can be processed in a particular cloud region. Which consideration 
- CCDE-d4s2: A customer wants its cloud interconnect to sit in the same carrier relationship as its existing MPLS WAN. Whic
- CCDE-d4s2: A customer already runs an SD-WAN fabric across its branches and wants the same application-aware policy insid
- CCDE-d4s2: A customer is choosing between SaaS, PaaS and IaaS for a new business-critical operation and asks what the des
- CCDE-d4s2: A customer plans to place an AI training workload in the cloud and asks what the network design must account f
- CCDE-d4s2: A customer does not own the path to its SaaS applications and wants the protection applied at the service edge
- CCDE-d4s2: A customer asks what makes a hybrid design resilient rather than simply redundant. Which answer best reflects 
- CCDE-d4s2: A customer reviews a hybrid design in which the regulated records are copied to a cloud region that the data g
- CCDE-d4s2: A customer asks how the design should handle the security of a hybrid service where traffic crosses the enterp
- CCDE-d4s2: A customer runs a hybrid design in which a small number of very large sessions dominate the interconnect. Whic
- CCDE-d4s2: A design review asks the architect to justify a cloud interconnect choice against the business-critical operat
- CCDE-d4s2: A customer wants the same policy to govern a user in a branch, in a home office and in a cloud application. Wh
- CCDE-d4s2: A customer must keep regulated workloads inside one country for sovereignty reasons and still connect them to 
- CCDE-d5s1: A hotel needs guest ports in one VLAN to be isolated from each other while the ports still reach the hotel ser
- CCDE-d5s1: A customer has two sites that use the same address range for different internal networks and needs them to rem
- CCDE-d5s1: An office refresh brings printers, cameras and laptops onto the same access switch. Which access control desig
- CCDE-d5s1: A security reviewer asks why the design needs EAP chaining when 802.1X is already in use. Which reason matches
- CCDE-d5s1: A customer asks where the policy that decides who may reach which segment should come from. Which set does Cis
- CCDE-d5s1: A design must confine a server group to a single access switch so that a server cannot reach a neighbouring se
- CCDE-d5s1: A customer's link between two data centres must be protected at layer two against observation on the provider 
- CCDE-d5s1: A reviewer asks why security visibility is listed inside the security design objective and not only in the ope
- CCDE-d5s1: A customer needs the firewalls to be introduced into an existing routed environment without renumbering the se
- CCDE-d5s1: A design must apply a policy that depends on the identity of the user and on where that user is located. Which
- CCDE-d5s1: A customer asks where an intrusion prevention system should be placed when false positives on a production lin
- CCDE-d5s1: A design review finds that the security control only protects the boundary of the estate and not the traffic b
- CCDE-d5s1: A customer wants the security design to include visibility of what policy is actually applied, and not only of
- CCDE-d5s1: Two tenants share the same physical switches and must never see each other's traffic, and the design has to sc
- CCDE-d5s2: A customer asks how the security design preserves the three properties of the CIA triad for a payment service.
- CCDE-d5s2: A bank must satisfy a specific regulatory requirement on the retention and protection of customer records. Wha
- CCDE-d5s2: A customer wants users to reach a specific application on a public cloud platform with access granted by ident
- CCDE-d5s2: A customer with a perimeter-based estate wants to introduce zero trust without replacing the estate at once. W
- CCDE-d5s2: A customer wants to use AI to draft the security policy that governs user access. Which part of Cisco's zero t
- CCDE-d5s2: A company lets employees paste customer records into an external AI assistant. Which of Cisco's AI policy impa
- CCDE-d5s2: A customer reviews an AI-driven policy recommendation that will be applied automatically to production access 
- CCDE-d5s2: A customer wants the security design to preserve the integrity of the configuration that devices load at boot.
- CCDE-d5s2: A design review asks how the estate demonstrates that a security control is operating as intended. Which answe
- CCDE-d5s2: A customer has a strong perimeter and wants to extend protection to traffic between hosts inside the estate wi
- CCDE-d5s2: A customer asks why the security design must state which regulation applies rather than referring to complianc
- CCDE-d5s2: A customer is adding AI to a service and asks what the security design must state about the external AI servic
- CCDE-d5s2: A customer review asks which design element protects the availability property of a service during a single de

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
