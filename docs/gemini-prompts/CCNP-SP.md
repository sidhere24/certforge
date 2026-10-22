# CCNP-SP — CCNP Service Provider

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

- **Exam code:** CCNP-SP
- **Course slug:** ccnp-sp
- **Examining body:** Cisco
- **The bank has 245 questions. The floor is 300, so it needs 55 more — this round should bring 40.**

## The published blueprint

Architecture (15%)
Networking (30%)
MPLS and Segment Routing (20%)
Services (20%)
Automation and Assurance (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/spcor.html
- examTopics: https://learningnetwork.cisco.com/s/spcor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-501_SPCOR_v.1.1.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-SP-d1s1 — 1.1 Service Provider Architectures, Transport Technologies and Routed Optical Networking   (domain: Domain 1: Architecture (15%); 12 questions already)
- CCNP-SP-d1s2 — 1.2 Cisco Network Software Architecture and Service Provider Virtualization   (domain: Domain 1: Architecture (15%); 11 questions already)
- CCNP-SP-d1s3 — 1.3 QoS Architecture: MPLS QoS Models, TE QoS, DiffServ, IntServ and Trust Boundaries   (domain: Domain 1: Architecture (15%); 13 questions already)
- CCNP-SP-d1s4 — 1.4 Control Plane, Management Plane and Data Plane Security   (domain: Domain 1: Architecture (15%); 13 questions already)
- CCNP-SP-d2s1 — 2.1 IS-IS and OSPF: Interior Gateway Protocols for the Service Provider Underlay   (domain: Domain 2: Networking (30%); 12 questions already)
- CCNP-SP-d2s2 — 2.2 BGP Operations: Neighbours, Address Families, Attributes and Path Selection   (domain: Domain 2: Networking (30%); 13 questions already)
- CCNP-SP-d2s3 — 2.3 BGP Policy and Scale: Route Maps, Route Reflectors, Additional Paths and PIC   (domain: Domain 2: Networking (30%); 11 questions already)
- CCNP-SP-d2s4 — 2.4 IPv6 Transition Mechanisms: NAT44, NAT64, CGNAT, MAP-T and DS-Lite   (domain: Domain 2: Networking (30%); 13 questions already)
- CCNP-SP-d2s5 — 2.5 Routing Protocol Troubleshooting and High Availability   (domain: Domain 2: Networking (30%); 12 questions already)
- CCNP-SP-d3s1 — 3.1 MPLS Forwarding, LDP and Unified MPLS   (domain: Domain 3: MPLS and Segment Routing (20%); 12 questions already)
- CCNP-SP-d3s2 — 3.2 Traffic Engineering: TE Extensions, RSVP-TE and Fast Reroute   (domain: Domain 3: MPLS and Segment Routing (20%); 12 questions already)
- CCNP-SP-d3s3 — 3.3 Segment Routing: Segments, Control Plane, SR-TE, Flexible Algorithm and SRv6   (domain: Domain 3: MPLS and Segment Routing (20%); 13 questions already)
- CCNP-SP-d4s1 — 4.1 VPN Services: EVPN, Inter-AS VPN, CSC and mVPN   (domain: Domain 4: Services (20%); 12 questions already)
- CCNP-SP-d4s2 — 4.2 Layer 2 Services and Carrier Ethernet: E-Line, E-Tree, E-LAN and OAM   (domain: Domain 4: Services (20%); 13 questions already)
- CCNP-SP-d4s3 — 4.3 Layer 3 VPN and Shared Services: Intra-AS VPN, Extranet and Internet   (domain: Domain 4: Services (20%); 12 questions already)
- CCNP-SP-d4s4 — 4.4 Multicast Services: PIM, IGMP and MLD   (domain: Domain 4: Services (20%); 13 questions already)
- CCNP-SP-d4s5 — 4.5 QoS Services: Classification, Marking, Policing and Shaping   (domain: Domain 4: Services (20%); 12 questions already)
- CCNP-SP-d5s1 — 5.1 Automation Models and Programmable APIs: NETCONF, RESTCONF, gNMI, YANG and NSO   (domain: Domain 5: Automation and Assurance (15%); 12 questions already)
- CCNP-SP-d5s2 — 5.2 Secure Zero Touch Provisioning, gRPC Dial-Out and Device Certificates   (domain: Domain 5: Automation and Assurance (15%); 11 questions already)
- CCNP-SP-d5s3 — 5.3 SNMP, NetFlow and IPFIX: Configuration, Verification and Assurance   (domain: Domain 5: Automation and Assurance (15%); 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-SP-d1s1: A wholesale provider runs a metro Ethernet service for banks and an internet transit service across the countr
- CCNP-SP-d1s1: A mobile operator asks which part of its network carries subscriber data between the radio network and the int
- CCNP-SP-d1s1: You are planning a fibre access build for a residential area and a campus backbone between two cities 800 kilo
- CCNP-SP-d1s1: You are writing a design note for a new metro build and must justify the transport choice to a reviewer. Which
- CCNP-SP-d1s1: A reviewer asks you to justify why an access network that used DOCSIS is not a routed optical network, even th
- CCNP-SP-d1s1: A national carrier wants to replace separate optical and packet management with one system and asks what Cisco
- CCNP-SP-d1s1: An operator wants one architecture for metro Ethernet access, MPLS Layer 3 VPN in the core and segment routing
- CCNP-SP-d1s1: Your study group asks which written exam they must pass to sit the CCIE Service Provider lab, and whether the 
- CCNP-SP-d1s1: A carrier upgrades its core so that one label-based forwarding plane carries both Ethernet services and routed
- CCNP-SP-d1s1: An engineer claims that SRv6 and Segment Routing Traffic Engineering are the same thing because both steer tra
- CCNP-SP-d1s1: You must present the architecture landscape to a junior team and want to avoid the classic error of mixing the
- CCNP-SP-d1s1: A provider must document which software runs which service in the network. Which mapping between the Cisco sof
- CCNP-SP-d1s2: A provider edge router carries Layer 3 VPN services for hundreds of customers, and the change window allows on
- CCNP-SP-d1s2: An engineer tells a study group that IOS XE and IOS XR differ only in release schedule and pricing, and that t
- CCNP-SP-d1s2: A provider wants to run its own monitoring agent directly on the routers rather than on a separate server. Whi
- CCNP-SP-d1s2: A carrier is moving its firewall from dedicated appliances to software and asks what has to be sized before th
- CCNP-SP-d1s2: A team wants to list every item in objective 1.3 in the right order for a study note, because one of the four 
- CCNP-SP-d1s2: An operations manager asks why the provider would not simply run every network function as a container on the 
- CCNP-SP-d1s2: A lab group wants a cheap way to practise the difference between a classic device and a modern programmable on
- CCNP-SP-d1s2: A provider standardises on one platform for its provider edge and asks you to name the deciding architectural 
- CCNP-SP-d1s2: A trainee believes that because IOS XE and IOS XR both expose structured configuration, they are the same arch
- CCNP-SP-d1s2: A provider reviews its platform plan and notes that one forwarding function must stay on dedicated hardware fo
- CCNP-SP-d1s2: An exam candidate writes a revision list for the Architecture domain and wants to be sure the platform and vir
- CCNP-SP-d1s3: A bank buys an MPLS Layer 3 VPN and asks that its own marking survive into the provider core so the voice trea
- CCNP-SP-d1s3: A provider wants guaranteed bandwidth for the voice class of a service while the data class of the same servic
- CCNP-SP-d1s3: A carrier's core classifies packets on their marking and applies a different treatment per class without keepi
- CCNP-SP-d1s3: A review finds customer packets arriving at the provider edge with an internal marking. Which behaviour belong
- CCNP-SP-d1s3: An engineer asks how IPv6 traffic can be steered along a label-switched path when IPv6 has no label field. Whi
- CCNP-SP-d1s3: A provider wants voice and data traffic from one customer to follow different paths so the voice class keeps i
- CCNP-SP-d1s3: You are comparing the pipe and short pipe models for a customer that marks its own traffic but buys a fixed co
- CCNP-SP-d1s3: An operations lead wants one paragraph for a design review that explains why the core cannot run IntServ behav
- CCNP-SP-d1s3: A provider wants a revision sheet that names every QoS item in objective 1.4 without mixing the models. Which 
- CCNP-SP-d1s3: A design puts a customer edge and a provider edge next to each other and you must document where the customer 
- CCNP-SP-d1s3: You are comparing the three MPLS QoS models in a study group and one member insists the difference is about ba
- CCNP-SP-d1s3: An exam candidate wants one clean sentence per QoS fact before the exam. Which sentence set matches the bluepr
- CCNP-SP-d1s3: A service provider must guarantee a voice service end to end, and the customer edge router marks the traffic b
- CCNP-SP-d1s4: A flood of routing protocol updates is consuming the CPU of a provider edge router. Which pair of mechanisms p
- CCNP-SP-d1s4: Traffic arrives at your provider edge with source addresses that the sender could not have used. Which data pl
- CCNP-SP-d1s4: A provider is the target of a flood against one customer destination. The plan is to discard that traffic at t
- CCNP-SP-d1s4: A provider wants one mechanism that carries traffic filtering, redirecting and rate limiting actions across th
- CCNP-SP-d1s4: A security review asks how LDP is protected from a router that joins the label distribution mesh without permi
- CCNP-SP-d1s4: A provider wants every management session authenticated, authorised and accounted for against a central server
- CCNP-SP-d1s4: An operator wants to find the hop where a customer's traffic is being discarded inside the provider core. Whic
- CCNP-SP-d1s4: A provider opens the REST API on its edge routers and needs to control who may reach it and what they may chan
- CCNP-SP-d1s4: A network is being asked which mechanism protects customer traffic between two directly connected devices from
- CCNP-SP-d1s4: A revision list for the Architecture domain must name the security items of all three planes without mixing th
- CCNP-SP-d1s4: A peer starts sending withdrawals and withdrawals at a volume that threatens to flood the provider core. Which
- CCNP-SP-d1s4: A provider asks which pair of controls it needs so that only genuine BGP peers can form a session and cannot b
- CCNP-SP-d1s4: A provider router must keep its routing protocol and its own administration safe while the customer side of it
- CCNP-SP-d2s1: A provider merges two backbones, one running IS-IS and one running OSPF, and wants a single protocol across th
- CCNP-SP-d2s1: An engineer must configure an IS-IS router in area 49.0001 and wants to know what the router identifier contai
- CCNP-SP-d2s1: A customer site needs an OSPF area where it can originate its own external routes and have them reach the rest
- CCNP-SP-d2s1: On a provider multi access segment, six routers run OSPF. Which routers form a full adjacency with each other,
- CCNP-SP-d2s1: A provider wants IPv6 traffic to follow a different path from IPv4 across the same IS-IS network. Which topolo
- CCNP-SP-d2s1: An operator reviews an IS-IS deployment and finds that the metric values are small and truncate on a busy core
- CCNP-SP-d2s1: A designer must choose an OSPF area for a set of customer routers that only needs a default route to the rest 
- CCNP-SP-d2s1: A provider is choosing between IS-IS and OSPF for a new metro core and one criterion is the address the router
- CCNP-SP-d2s1: A provider wants the traffic between two areas to follow the fastest available path and has configured a refer
- CCNP-SP-d2s1: A team must write one sentence per IG[P] objective for the study notes and is about to mix up the two protocol
- CCNP-SP-d2s1: An engineer asks why an IS-IS Level 1 and Level 2 router exists at the edge of an area. Which answer explains 
- CCNP-SP-d2s1: A service provider runs IS-IS as the underlay that carries the MPLS services, and the same design has to reach
- CCNP-SP-d2s2: A BGP session stays in the active state for several minutes and never reaches established. What should the eng
- CCNP-SP-d2s2: Two paths to the same prefix arrive from two different neighbouring autonomous systems, and the operator expec
- CCNP-SP-d2s2: A provider wants to steer traffic inside its own autonomous system without changing anything in the neighbouri
- CCNP-SP-d2s2: A revision sheet must list the attribute categories from objective 2.4.e with two examples each. Which groupin
- CCNP-SP-d2s2: A service provider runs one BGP process and needs to carry customer Layer 3 VPN routes, EVPN routes and global
- CCNP-SP-d2s2: A provider core must not advertise a customer's prefixes into the global table, but the same router still need
- CCNP-SP-d2s2: A trainee explains that BGP is a link state protocol because every router floods its whole routing table. Whic
- CCNP-SP-d2s2: A provider copies routes from its IGP into BGP and a customer prefix later appears in the global table. Which 
- CCNP-SP-d2s2: A provider wants one session between two routers to carry both the customer's VPN routes and the provider's ow
- CCNP-SP-d2s2: A provider wants its own internal policy to send traffic to one exit and away from another without touching th
- CCNP-SP-d2s2: A service provider runs the same BGP process for its global table and for its customer VPNs. Which pair of ide
- CCNP-SP-d2s2: You are asked to list the BGP decision process steps in the order Cisco applies them. Which sequence is correc
- CCNP-SP-d2s2: A provider has more edge routers than it can full-mesh between them, and the customer is asking for more than 
- CCNP-SP-d2s3: A provider reflects routes between clients, and a route keeps coming back to the client that first advertised 
- CCNP-SP-d2s3: A route map has three clauses and the second one denies the prefix. What happens to a prefix that matches the 
- CCNP-SP-d2s3: A provider injects its own infrastructure prefixes into BGP and then redistributes BGP routes into its IGP. A 
- CCNP-SP-d2s3: After a core link fails, traffic to a remote customer takes several seconds to move even though a second path 
- CCNP-SP-d2s3: A provider core must advertise two equal cost paths for the same customer prefix to different neighbours so th
- CCNP-SP-d2s3: A provider wants one policy definition that several neighbours can use, with the evaluation order written into
- CCNP-SP-d2s3: A provider tags a customer prefix with a community at the edge so that later policy can treat it differently. 
- CCNP-SP-d2s3: A provider with sixty core routers cannot maintain the full internal BGP mesh any more. Which design replaces 
- CCNP-SP-d2s3: A provider policy must accept a customer prefix only when it arrives with a particular community value. Which 
- CCNP-SP-d2s3: A reviewer asks why the provider tags every route it redistributes from the IGP into BGP. Which answer explain
- CCNP-SP-d2s3: A study group wants one line per scale item in objective 2.4 before the exam. Which set of terms must be on th
- CCNP-SP-d2s4: A provider has IPv6-only residential customers who must reach IPv4-only game servers, and it cannot give every
- CCNP-SP-d2s4: A provider's engineer claims that MAP-T encapsulates the whole IPv4 packet inside an IPv6 packet. Which correc
- CCNP-SP-d2s4: A provider enables MAP-T on its border router and the configuration guide lists three mapping rules. Which set
- CCNP-SP-d2s4: A regulator asks the provider to show which subscriber used a public IPv4 address on a given date. Which mecha
- CCNP-SP-d2s4: A provider wants IPv4-only hosts in two different sites to reach each other across an IPv6-only core, without 
- CCNP-SP-d2s4: An engineer must describe DS-Lite to a customer. Which statement is accurate about where the subscriber is ide
- CCNP-SP-d2s4: A provider has more IPv4 subscribers than public IPv4 addresses and must keep the existing customer base worki
- CCNP-SP-d2s4: A team wants one line per transition mechanism for the study notes. Which set matches objective 2.7 exactly? N
- CCNP-SP-d2s4: An engineer describes the two NAT64 variants and needs to correct one error. Which statement is accurate? The 
- CCNP-SP-d2s4: A design review asks where MAP-T translation takes place. Which answer names both ends of the translation corr
- CCNP-SP-d2s4: A provider runs an IPv6-only core and needs IPv4 customers at both ends to reach each other without any transl
- CCNP-SP-d2s4: A subscriber behind a shared public IPv4 address opens a session to a game server and the server sees an addre
- CCNP-SP-d2s4: IPv6-only customers have to reach IPv4-only services during the transition, and the design has to share the pr
- CCNP-SP-d2s5: A BGP session to a transit provider stays in the active state and never reaches established. Which check shoul
- CCNP-SP-d2s5: A provider configures BFD on the core links to speed up failure detection, and the convergence time barely imp
- CCNP-SP-d2s5: A provider core router restarts its control plane and the traffic keeps flowing, but the peers withdraw the re
- CCNP-SP-d2s5: An internal BGP session is up but the neighbour has no routes for the customer prefixes. Which check is most l
- CCNP-SP-d2s5: A provider needs the control plane state to survive a switchover with no reconvergence at all. Which mechanism
- CCNP-SP-d2s5: A customer edge router and a provider router are neighbours, but the IS-IS adjacency stays in the initializing
- CCNP-SP-d2s5: A provider bundles four links between two core routers and one member develops a duplex mismatch. Which outcom
- CCNP-SP-d2s5: A provider's prefixes reach its transit provider, but the transit provider's own routes never come back to the
- CCNP-SP-d2s5: A study group wants the high availability items of objective 2.8 in one line each. Which set is correct? The e
- CCNP-SP-d2s5: An engineer claims that configuring graceful restart on the provider router is enough to stop the peers withdr
- CCNP-SP-d2s5: A provider finds that one of its customer prefixes is missing on the far side of the core but present on the l
- CCNP-SP-d2s5: An operations team wants one sentence per resilience feature for the runbook. Which set of sentences is accura
- CCNP-SP-d3s1: Traffic to some destinations is blackholed for a few seconds every time a core link recovers. The IGP has alre
- CCNP-SP-d3s1: A provider engineer explains what a label is to a new team member. Which description matches Cisco's own docum
- CCNP-SP-d3s1: A link between two core routers fails and an alternative path exists, but the labels for that path have to be 
- CCNP-SP-d3s1: A provider wants to run one label-based forwarding core that carries both the Ethernet services and the routed
- CCNP-SP-d3s1: A fault in the label plane is suspected, but ordinary traceroute shows only IP hops. Which tool set is designe
- CCNP-SP-d3s1: An engineer lists the protocols that Cisco's MPLS documentation names as able to distribute label information.
- CCNP-SP-d3s1: A team must explain how LDP finds its neighbours and keeps the sessions healthy. Which statement is accurate? 
- CCNP-SP-d3s1: A reviewer asks what the label space identifier is for and which question it answers. Which answer is correct?
- CCNP-SP-d3s1: A packet crosses a provider core and the last label is removed before the packet reaches the customer router. 
- CCNP-SP-d3s1: A provider builds both Layer 2 Ethernet services and Layer 3 VPN services over its label core. Which statement
- CCNP-SP-d3s1: A study group wants one line per item in objective 3.1. Which set of terms must be on the list? Every change i
- CCNP-SP-d3s1: A provider labels the packets so that the service traffic follows a chosen path through the core of its own ne
- CCNP-SP-d3s2: A provider wants its voice service to follow a specific path with a guaranteed bandwidth, and it has to surviv
- CCNP-SP-d3s2: An engineer describes the two RSVP messages and their direction. Which description is correct? The provider ha
- CCNP-SP-d3s2: A voice path has fast reroute with link protection and a fibre cut still interrupts the call. What does that t
- CCNP-SP-d3s2: A provider runs a shortest path interior protocol and wants the calculation to prefer a lightly loaded link ov
- CCNP-SP-d3s2: A link fails and the traffic on a protected path recovers in tens of milliseconds. What has the fast reroute m
- CCNP-SP-d3s2: A reviewer asks why RSVP state is kept on every hop of a traffic engineering path rather than only at its ends
- CCNP-SP-d3s2: A provider must choose between link protection and node protection for its traffic engineering paths. Which st
- CCNP-SP-d3s2: A study group wants one line per item in objective 3.2 for the study notes. Which set must be on the list? A n
- CCNP-SP-d3s2: A provider calculates a traffic engineering path over a network where some links carry both customer traffic a
- CCNP-SP-d3s2: An engineer wants the traffic engineering path to avoid a link that is expensive to use, without changing the 
- CCNP-SP-d3s2: A provider runs RSVP-TE and the reservation disappears after a while without any failure. Which mechanism expl
- CCNP-SP-d3s2: A provider wants its traffic engineering paths to be computed by a central controller that also tells the rout
- CCNP-SP-d3s3: A provider has moved its core to segment routing and needs a path that takes one specific link rather than onl
- CCNP-SP-d3s3: Every router in a provider core advertises the same segment routing global block, with a start of 16000 and a 
- CCNP-SP-d3s3: A provider wants to steer its voice traffic onto a path built from a list of segments, and the list is calcula
- CCNP-SP-d3s3: A provider needs one network to carry a default traffic class and a second class that must follow a different 
- CCNP-SP-d3s3: A failure in a complex topology briefly sends traffic into a loop after the ordinary fast reroute acts. Which 
- CCNP-SP-d3s3: A provider runs SRv6 in one region and segment routing with MPLS labels in another, and traffic has to cross b
- CCNP-SP-d3s3: A provider builds an SRv6 network and the engineers cannot agree what the locator and the micro-segment each d
- CCNP-SP-d3s3: A provider has to describe how the SRv6 segment list reaches the routers on the path. Which answer is accurate
- CCNP-SP-d3s3: A team must write one line for each item in objective 3.3 and one member keeps mixing up the protection mechan
- CCNP-SP-d3s3: A provider wants the control plane of its segment routing network to distribute SIDs for its own prefixes and 
- CCNP-SP-d3s3: A reviewer asks how traffic is directed into a segment routing path and what the path object contains. Which d
- CCNP-SP-d3s3: A provider wants the topology of its network to be available to an external controller that computes paths. Wh
- CCNP-SP-d3s3: A provider wants to steer the traffic without a per-hop label distribution, and it needs a path that the route
- CCNP-SP-d4s1: A provider is asked for a layer 2 service between the sites of a customer with four hundred sites, and the des
- CCNP-SP-d4s1: A provider edge router in an EVPN network must advertise that a mac address is reachable behind it. Which EVPN
- CCNP-SP-d4s1: A customer has sites in two different providers and the two border routers exchange the labelled VPN routes di
- CCNP-SP-d4s1: A national provider wants to resell a regional provider's connectivity to enterprise customers as its own serv
- CCNP-SP-d4s1: A customer buys a multicast service from a provider that also sells Layer 3 VPNs. Which mechanism keeps that c
- CCNP-SP-d4s1: A customer's two sites are both dual-homed to different provider edge routers, and the customer wants both lin
- CCNP-SP-d4s1: A study group wants one line per item in objective 4.1 for the revision notes. Which set must be on the list? 
- CCNP-SP-d4s1: A provider engineer compares EVPN with VPLS and writes a design note. Which statement is accurate? The custome
- CCNP-SP-d4s1: A provider wants to offer a customer a layer 2 service across a VXLAN overlay as well as across its MPLS core.
- CCNP-SP-d4s1: An examiner asks why a provider needs the labelled exchange between the two border routers in inter-AS option 
- CCNP-SP-d4s1: A provider runs an EVPN service and wants to know which identifier distinguishes one service instance from ano
- CCNP-SP-d4s1: A customer asks whether the layer 2 service they buy will flood traffic for unknown destinations across all of
- CCNP-SP-d4s2: A customer connects four sites and needs them all in one broadcast domain because it runs a protocol that reli
- CCNP-SP-d4s2: A provider must carry a customer frame whose tag has to stay visible at the far end, and it has to distinguish
- CCNP-SP-d4s2: A provider metro ring carries an Ethernet service and one link fails. The service recovers in a fraction of a 
- CCNP-SP-d4s2: A customer reports that one of three Ethernet services has stopped passing traffic while the others are fine. 
- CCNP-SP-d4s2: At the service boundary the provider must strip the customer tag on the way in and put the customer's own tag 
- CCNP-SP-d4s2: A provider must carry a customer frame across its core without changing anything in the customer frame itself.
- CCNP-SP-d4s2: A customer buys a hub and spoke Ethernet service in which every site connects to a single root site and no oth
- CCNP-SP-d4s2: A review of the provider's ring design finds that two switches disagree about which link should be blocked. Wh
- CCNP-SP-d4s2: A team must write the five items of objective 4.2 for the study notes. Which set must be on the list? The metr
- CCNP-SP-d4s2: A provider wants one physical port at the customer edge to carry several Ethernet services, with each service 
- CCNP-SP-d4s2: A provider's Ethernet service passes traffic correctly but the customer's own VLAN tag is not what the custome
- CCNP-SP-d4s2: A provider needs to prove that the far end of one Ethernet service is still reachable, without generating traf
- CCNP-SP-d4s2: A provider sells a point-to-point Ethernet service between two customer sites and has to prove where a fault s
- CCNP-SP-d4s3: Two customers use the same private address space and both connect to the same provider. Which mechanism keeps 
- CCNP-SP-d4s3: A customer packet leaves the ingress provider edge router and crosses three core routers before reaching the f
- CCNP-SP-d4s3: A customer wants its VPN to reach the internet, and the provider must not advertise the customer's whole VPN t
- CCNP-SP-d4s3: A customer with two business units wants them to share one server platform and nothing else. Which design meet
- CCNP-SP-d4s3: A large customer wants its branches to reach a shared server platform in the hub site but not to reach each ot
- CCNP-SP-d4s3: Two provider edge routers in the same VPN cannot reach each other's loopback interfaces, so no VPN session for
- CCNP-SP-d4s3: A reviewer asks how the provider keeps the routing between the customer and the provider separate from the rou
- CCNP-SP-d4s3: A study group wants one line per item in objective 4.3 for the revision notes. Which set must be on the list? 
- CCNP-SP-d4s3: A provider's customer reports that traffic from one site to another arrives with the wrong source address. Whi
- CCNP-SP-d4s3: A provider exchanges the VPN routes between its edge routers with multiprotocol BGP. Which address families do
- CCNP-SP-d4s3: A provider offers the internet access service and must decide what to advertise to the internet from the custo
- CCNP-SP-d4s3: An engineer explains the role of the VPN label in a Layer 3 VPN. Which description is accurate? The provider h
- CCNP-SP-d4s4: A provider carries a live sport stream to subscribers who are told exactly which channel to watch. The subscri
- CCNP-SP-d4s4: A provider must release the multicast forwarding state on an access switch as soon as the last receiver leaves
- CCNP-SP-d4s4: A reviewer asks which protocols do the host to router and the router to router parts of a multicast service. W
- CCNP-SP-d4s4: A provider does not want one rendezvous point to be the single point of failure for its video service. Which d
- CCNP-SP-d4s4: A provider must carry an IPv6 multicast service and the access network runs IPv6 only. Which membership protoc
- CCNP-SP-d4s4: A provider has many receivers in many sites and the traffic concentrates heavily at the rendezvous point. Whic
- CCNP-SP-d4s4: A provider must tell all its routers where the rendezvous point for a group is. Which mechanisms does the desi
- CCNP-SP-d4s4: A study group wants one line per item in objective 4.4 for the revision notes. Which set must be on the list? 
- CCNP-SP-d4s4: An engineer describes the two trees in PIM sparse mode and the point at which the traffic changes between them
- CCNP-SP-d4s4: A provider's access segment has two routers and twenty receivers of one group. Which behaviour does IGMP versi
- CCNP-SP-d4s4: A provider must build a multicast service that a customer uses for financial market data, where the receivers 
- CCNP-SP-d4s4: A provider's design review asks why the multicast service needs both a shared tree and a source tree in the sp
- CCNP-SP-d4s4: A provider has to carry one video stream to many receivers across the core, and the receivers sit on a mixed I
- CCNP-SP-d4s5: A customer buys one megabit of voice and a hundred megabits of data, and complains that the voice degrades whi
- CCNP-SP-d4s5: A provider must stop a customer sending more than it bought without adding any delay to the traffic that is in
- CCNP-SP-d4s5: A provider's police drops a customer's traffic even though its average rate is well inside the committed rate.
- CCNP-SP-d4s5: A provider's core queue is full and the latency for every class rises sharply before the queue finally drops p
- CCNP-SP-d4s5: A provider has to enforce a customer's rate without delaying it, and a customer complains that its voice traff
- CCNP-SP-d4s5: A provider's customers send their own class markings, and the provider's core has to carry the class across th
- CCNP-SP-d4s5: A review finds that a customer can set any class it likes and the provider's core honours it. Which mechanism 
- CCNP-SP-d4s5: A provider's design review asks which mechanism protects the provider's core from a customer that sends far mo
- CCNP-SP-d4s5: A study group wants one line per item in objective 4.5 for the revision notes. Which set must be on the list? 
- CCNP-SP-d4s5: An engineer explains why a provider sets a different committed rate and excess rate on a customer service. Whi
- CCNP-SP-d4s5: A provider wants the voice class to be served ahead of the data class in a congested queue. Which mechanism do
- CCNP-SP-d4s5: A provider's core is congested and the latency for every class has already risen sharply before anything is dr
- CCNP-SP-d5s1: A provider is choosing the interface its automation tool will use against two thousand provider edge routers. 
- CCNP-SP-d5s1: A provider's automation tool sends a request that changes one interface on a provider edge router and the devi
- CCNP-SP-d5s1: A reviewer asks why a provider should publish and consume a data model rather than let the tools and the devic
- CCNP-SP-d5s1: A provider wants one orchestration platform that turns a service intention into the configuration of many diff
- CCNP-SP-d5s1: A team must read a script that configures a device over a REST API and decide what it does. Which set of thing
- CCNP-SP-d5s1: A provider applies the same configuration change to five hundred devices from a playbook and runs it twice. Wh
- CCNP-SP-d5s1: A provider needs streaming telemetry as well as configuration from the same device interface. Which interface 
- CCNP-SP-d5s1: A provider's team has to choose between Ansible and Terraform for rolling a change across the provider core. W
- CCNP-SP-d5s1: A study group wants one line per item in the Automation and Assurance domain. Which set must be on the list? N
- CCNP-SP-d5s1: A provider's orchestration platform holds the configuration it believes the network has. What is that store ca
- CCNP-SP-d5s1: A provider has a multi-vendor network and the team wants one service model that every vendor's device can be r
- CCNP-SP-d5s1: A provider wants the orchestrator to reach devices that only offer a command line interface. Which component o
- CCNP-SP-d5s2: A provider ships a thousand access switches to sites with no engineer on the delivery day. Which mechanism pro
- CCNP-SP-d5s2: A device that is booting for the first time has no configuration and must find the bootstrapping server. Which
- CCNP-SP-d5s2: A provider's access devices sit on customer networks where inbound connections are not permitted. Which gRPC m
- CCNP-SP-d5s2: A device dials out to a collector it has never spoken to before. Which security mechanism lets the collector b
- CCNP-SP-d5s2: A reviewer asks what stops anyone on the network from pretending to be the bootstrapping server during a secur
- CCNP-SP-d5s2: A provider compares the two gRPC connection models and has to explain the difference to a customer. Which stat
- CCNP-SP-d5s2: A provider has to verify the collector's certificate on a device that dials out. What must be configured on th
- CCNP-SP-d5s2: A study group wants one line for each item in objectives 5.6 and 5.7. Which set must be on the list? The opera
- CCNP-SP-d5s2: A provider has to explain why the exchange between a new device and the onboarding controller has to be encryp
- CCNP-SP-d5s2: A provider's devices are managed with a gRPC dial out session and the collector reports that the sessions drop
- CCNP-SP-d5s2: An engineer says that secure zero touch provisioning differs from plain zero touch provisioning because it add
- CCNP-SP-d5s3: A provider must let a customer poll the counters of their own service interface with SNMP. Which configuration
- CCNP-SP-d5s3: A provider has applied a flow monitor to its interfaces but the collector receives no records at all. Which co
- CCNP-SP-d5s3: A provider's collector receives flow records and knows what every field means, but a new field appears after a
- CCNP-SP-d5s3: A provider finds that enabling flow accounting on its busiest interfaces has cost it forwarding performance. W
- CCNP-SP-d5s3: A provider wants to know both the state of its interfaces and the traffic pattern of its customers. Which prot
- CCNP-SP-d5s3: A provider's SNMP version 3 configuration has a user with an authentication digest but no encryption. Which ri
- CCNP-SP-d5s3: A provider wants to know which export format to use so that the collector can be a standard IPFIX server rathe
- CCNP-SP-d5s3: A provider reviews its SNMP deployment and finds that the version 2c community string is known to a customer. 
- CCNP-SP-d5s3: A provider's flow monitor has a cache and a timer, but the collector's traffic matrix does not match what the 
- CCNP-SP-d5s3: A study group wants one line for each item of objectives 5.8 and 5.10. Which set must be on the list? The oper
- CCNP-SP-d5s3: A provider wants the flow records to reach a collector that speaks the IETF standard rather than a Cisco speci
- CCNP-SP-d5s3: An engineer explains what the SNMP version 3 access control does and why a provider needs it for customer acce
- CCNP-SP-d5s3: The provider has to show the customer what the traffic on the link looked like, and it also has to collect the

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
