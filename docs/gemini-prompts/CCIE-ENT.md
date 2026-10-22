# CCIE-ENT — CCIE Enterprise Infrastructure - written exam 350-401 ENCOR (plus lab)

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

- **Exam code:** CCIE-ENT
- **Course slug:** ccie-ent
- **Examining body:** Cisco
- **The bank has 212 questions. The floor is 300, so it needs 88 more — this round should bring 40.**

## The published blueprint

Architecture (15%)
Virtualization (10%)
Infrastructure (30%)
Network Assurance (10%)
Security (20%)
Automation and Artificial Intelligence (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html
- certificationPath: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccie-enterprise-infrastructure/exams-and-training.html
- examTopics: https://learningnetwork.cisco.com/s/encor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-401-ENCORE-v1.2.pdf
- labExam: https://learningnetwork.cisco.com/s/article/ccie-enterprise-lab-exam-overview
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCIE-ENT-d1s1 — 1.1 Enterprise Network Design & Deployment Models   (domain: Domain 1: Dual Stack Architecture; 16 questions already)
- CCIE-ENT-d1s2 — 1.2 High Availability: SSO, NSF, BFD, and FHRP   (domain: Domain 1: Dual Stack Architecture; 13 questions already)
- CCIE-ENT-d2s1 — 2.1 Network Virtualization: VRFs, VSS, and LISP   (domain: Domain 2: Virtualization; 15 questions already)
- CCIE-ENT-d2s2 — 2.2 Overlay Technologies: VXLAN, GRE, and IPsec   (domain: Domain 2: Virtualization; 14 questions already)
- CCIE-ENT-d3s1 — 3.1 Layer 2: VLANs, STP, and EtherChannel   (domain: Domain 3: Infrastructure; 15 questions already)
- CCIE-ENT-d3s2 — 3.2 Routing Protocols: EIGRP, OSPF, IS-IS, and BGP   (domain: Domain 3: Infrastructure; 16 questions already)
- CCIE-ENT-d3s3 — 3.3 Path Control & IP Services: PBR, NAT, DHCP, NTP, SNMP, IP SLA   (domain: Domain 3: Infrastructure; 15 questions already)
- CCIE-ENT-d4s1 — 4.1 Infrastructure Security: ACLs, CoPP, and Layer 2 Defenses   (domain: Domain 4: Security; 15 questions already)
- CCIE-ENT-d5s1 — 5.1 Traffic Visibility: SPAN, RSPAN, ERSPAN, and NetFlow   (domain: Domain 5: Assurance; 15 questions already)
- CCIE-ENT-d5s2 — 5.2 Assurance: Streaming Telemetry, Syslog, and IP SLA   (domain: Domain 5: Assurance; 16 questions already)
- CCIE-ENT-d6s1 — 6.1 Network Programmability: APIs, NETCONF, RESTCONF, and YANG   (domain: Domain 6: Automation and Artificial Intelligence (15%); 15 questions already)
- CCIE-ENT-d6s2 — 6.2 SD-Access & SD-WAN: Controllers, Fabric, and Automation Tools   (domain: Domain 6: Automation and Artificial Intelligence (15%); 14 questions already)
- CCIE-ENT-d6s3 — 6.3 Python and JSON for Network Automation   (domain: Domain 6: Automation and Artificial Intelligence (15%); 11 questions already)
- CCIE-ENT-d6s4 — 6.4 YANG Data Models and the Cisco Controller APIs   (domain: Domain 6: Automation and Artificial Intelligence (15%); 11 questions already)
- CCIE-ENT-d6s5 — 6.5 API Responses, EEM Applets and Orchestration Models   (domain: Domain 6: Automation and Artificial Intelligence (15%); 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCIE-ENT-d1s1: A campus network uses a three-tier hierarchical design. Which function belongs to the core layer?
- CCIE-ENT-d1s1: A customer wants a smaller campus with fewer hops and less hardware by combining the core and distribution lay
- CCIE-ENT-d1s1: In a spine-and-leaf (Clos) campus fabric, how is traffic distributed between leaf and spine switches?
- CCIE-ENT-d1s1: Which WAN service is typically provisioned and managed by the service provider, with CE routers peer with PE r
- CCIE-ENT-d1s1: Which design gives an enterprise private, direct connectivity to a cloud provider while bypassing the public I
- CCIE-ENT-d1s1: In a campus fabric, what does the underlay network provide?
- CCIE-ENT-d1s1: Which design principle keeps a failure in one part of the campus from affecting the entire network?
- CCIE-ENT-d1s1: Which campus design is most common in data-center fabrics where predictable latency and east-west scaling matt
- CCIE-ENT-d1s1: Which WAN topology uses service-provider MPLS to connect many sites through a single provider-managed cloud?
- CCIE-ENT-d1s1: Which device type normally sits at the access layer of a campus network?
- CCIE-ENT-d1s1: A design requires redundant links between access and distribution switches with no single point of failure. Wh
- CCIE-ENT-d1s1: Which statement accurately describes the distribution layer in a three-tier campus design?
- CCIE-ENT-d1s1: An enterprise needs two geographically separated data centers to appear as one Layer-2 domain for application 
- CCIE-ENT-d1s1: What is the main advantage of route summarization at the distribution layer?
- CCIE-ENT-d1s1: A collapsed-core campus merges which two layers into one?
- CCIE-ENT-d1s1: Which WAN option is best for connecting a branch to headquarters over the public Internet with encrypted tunne
- CCIE-ENT-d1s2: A branch router uses redundant route processors. After the active route processor fails, which high-availabili
- CCIE-ENT-d1s2: A router's control plane is restarting during a maintenance operation, while its neighboring routers remain co
- CCIE-ENT-d1s2: An operations team is documenting the distinct failure scenarios addressed by two router high-availability fea
- CCIE-ENT-d1s2: A network engineer needs to detect a failed Layer-3 forwarding path quickly without relying on the hello timer
- CCIE-ENT-d1s2: Hosts in a subnet use a shared virtual IP and virtual MAC as their default gateway. When the active router sto
- CCIE-ENT-d1s2: An enterprise campus is deploying first-hop gateway redundancy and wants traffic distributed across several ro
- CCIE-ENT-d1s2: A network architect is selecting a standards-based first-hop redundancy protocol for a routed campus segment. 
- CCIE-ENT-d1s2: During an HSRP group operation, a router has been elected to forward packets addressed to the group’s virtual 
- CCIE-ENT-d1s2: After a campus uplink fails, the routing protocol must converge more quickly than its normal hello and dead-ti
- CCIE-ENT-d1s2: A campus distribution layer uses dual route processors and redundant core uplinks to improve availability. Fol
- CCIE-ENT-d1s2: During an FHRP deployment, hosts use a virtual gateway address and cache its virtual MAC through ARP. The acti
- CCIE-ENT-d1s2: In an HSRP group, Router A is active and Router B is standby. Router B receives hellos from Router A and must 
- CCIE-ENT-d1s2: A network engineer must detect a failed Ethernet link quickly between two core routers. OSPF dead timers are t
- CCIE-ENT-d2s1: An enterprise operates a shared edge router for finance and engineering. Each group uses overlapping RFC 1918 
- CCIE-ENT-d2s1: A campus network uses one shared switching platform to isolate departmental routes, but its design does not in
- CCIE-ENT-d2s1: An engineer is consolidating two physical Cisco switches into a resilient campus access layer. The switches mu
- CCIE-ENT-d2s1: An engineer is installing a VSS pair and must identify the interconnect that lets the physical members exchang
- CCIE-ENT-d2s1: An access switch has two uplinks to a Cisco VSS pair, and the campus design requires both paths to carry produ
- CCIE-ENT-d2s1: An engineer is designing a campus overlay that must let a mobile device retain its IP address as its forwardin
- CCIE-ENT-d2s1: During a LISP troubleshooting session, a specialist reviews the notation used for endpoint address and its cur
- CCIE-ENT-d2s1: In a LISP deployment, a router receives a map request for an endpoint whose address is known but whose current
- CCIE-ENT-d2s1: At the edge of a LISP domain, a router must forward traffic from a site whose devices are not LISP-capable to 
- CCIE-ENT-d2s1: A service provider operates a shared edge router for several enterprise customers whose internal networks use 
- CCIE-ENT-d2s1: How are routes moved between two VRFs on the same router?
- CCIE-ENT-d2s1: A company operates two physical switches as one resilient chassis and wants simplified Layer 2 design. Compare
- CCIE-ENT-d2s1: During a VSS deployment, an engineer must identify the link that joins the two physical chassis so their forwa
- CCIE-ENT-d2s1: In a LISP design, a site needs to advertise where an EID-prefix can be reached using its RLOC address. Which L
- CCIE-ENT-d2s1: A data center operator must move a virtual machine between sites without changing the IP address used by its a
- CCIE-ENT-d2s2: A network architect needs tenant VLANs to extend across routed IP links while retaining Layer-2 segment separa
- CCIE-ENT-d2s2: During a VXLAN deployment, an engineer reviews the path between two sites. Traffic from one tenant VLAN must r
- CCIE-ENT-d2s2: A capacity planner is sizing the segment identifier space for a VXLAN overlay. The design uses the standard 24
- CCIE-ENT-d2s2: An integration team must connect Layer-2 virtual segments across an IP underlay while preserving Ethernet fram
- CCIE-ENT-d2s2: A security engineer is choosing a tunneling technology for traffic that requires confidentiality and integrity
- CCIE-ENT-d2s2: A design engineer must connect two sites over the Internet and carry unicast, multicast, and routing updates t
- CCIE-ENT-d2s2: When an engineer adds GRE or IPsec encapsulation to routed links, packet headers increase the total size sent 
- CCIE-ENT-d2s2: A company operates branch offices connected through an untrusted public network. The network team must establi
- CCIE-ENT-d2s2: During a VXLAN fabric design, an engineer must identify the devices that encapsulate tenant frames and establi
- CCIE-ENT-d2s2: A network architect is translating tenant VLANs into identifiers for an extended VXLAN network across a routed
- CCIE-ENT-d2s2: A network engineer must protect transit traffic from unauthorized disclosure. Which IPsec ESP capability meets
- CCIE-ENT-d2s2: An architect is selecting a transport for a campus SD-Access fabric and also for a data-center overlay spannin
- CCIE-ENT-d2s2: A designer needs a tunneling method that can carry multicast and other multiprotocol traffic across an IP netw
- CCIE-ENT-d2s2: A branch router must form routing-protocol adjacencies with a data-center router through an Internet-based tun
- CCIE-ENT-d3s1: A network engineer is planning a new VLAN allocation for a campus switch. The design must use a standard VLAN 
- CCIE-ENT-d3s1: During a migration, an engineer verifies an 802.1Q trunk between two switches. The native VLAN is configured a
- CCIE-ENT-d3s1: An engineer is troubleshooting a mixed-switch environment in which advertisements must pass through a switch w
- CCIE-ENT-d3s1: After a topology change disrupts an access layer, a network engineer must select the spanning-tree implementat
- CCIE-ENT-d3s1: A large campus contains hundreds of VLANs, and an engineer wants to reduce spanning-tree resource use without 
- CCIE-ENT-d3s1: During a campus deployment, a network engineer must select an EtherChannel negotiation mode that interoperates
- CCIE-ENT-d3s1: A switch configuration must bundle several physical links without sending negotiation packets or waiting for a
- CCIE-ENT-d3s1: An access switch connects several employee workstations, but security policy permits only a defined number of 
- CCIE-ENT-d3s1: A branch access port is configured with PortFast because it connects a single endpoint. During an incident, an
- CCIE-ENT-d3s1: A distribution switch must prevent an access-facing port from becoming the STP root port when a connected devi
- CCIE-ENT-d3s1: During an STP election, a network engineer must identify the switch selected as root bridge. Which factor dete
- CCIE-ENT-d3s1: A campus network uses an 802.1Q trunk between an access switch and a distribution switch. Which two trunk-side
- CCIE-ENT-d3s1: An engineer is configuring an EtherChannel on a routed switch and needs traffic to be distributed according to
- CCIE-ENT-d3s1: After port security is applied to an access port, the engineer needs a violation response that drops packets f
- CCIE-ENT-d3s1: While troubleshooting a spanning-tree port, the engineer observes that it has completed synchronization and is
- CCIE-ENT-d3s2: An EIGRP router has a primary path to a remote network and needs a loop-free alternative that can be installed
- CCIE-ENT-d3s2: During maintenance of an EIGRP design, a network engineer must distribute traffic across multiple paths whose 
- CCIE-ENT-d3s2: An OSPF Area Border Router must advertise a destination learned in one area to routers in another area. Which 
- CCIE-ENT-d3s2: A design team needs an OSPF area where an internal router may originate external routes, but those routes must
- CCIE-ENT-d3s2: An OSPF ASBR advertises an external prefix into an OSPF domain. The network team wants the external metric to 
- CCIE-ENT-d3s2: During an IS-IS design review, a network engineer must identify the routing level used for route exchange betw
- CCIE-ENT-d3s2: A border gateway router receives several BGP paths from the same autonomous system. After the router compares 
- CCIE-ENT-d3s2: A Cisco router selects between multiple BGP paths, and an engineer identifies an attribute that influences the
- CCIE-ENT-d3s2: A routing table contains routes learned by several protocols. An engineer must verify the administrative dista
- CCIE-ENT-d3s2: An OSPF network connects several routers over a shared multi-access segment, and the engineer must determine w
- CCIE-ENT-d3s2: A network engineer is selecting an attribute that helps a neighboring autonomous system choose which path to u
- CCIE-ENT-d3s2: An engineer is documenting the addressing model of an IS-IS routing domain and must identify the protocol's na
- CCIE-ENT-d3s2: A provider must advertise a learned route to internal BGP peers while preventing its advertisement to external
- CCIE-ENT-d3s2: During a routing-design review, an engineer identifies the protocol that computes feasible successors and main
- CCIE-ENT-d3s2: In a multi-area OSPF design, a router connects a non-backbone area with area 0 and is responsible for summariz
- CCIE-ENT-d3s2: An enterprise border router is selecting a BGP best path. The network team is comparing candidate routes learn
- CCIE-ENT-d3s3: A branch router must send selected traffic toward a specific next hop based on source address, DSCP value, or 
- CCIE-ENT-d3s3: A campus edge device must let many internal hosts share one public IPv4 address for outbound Internet access. 
- CCIE-ENT-d3s3: A new workstation has no address configuration and begins the IPv4 address acquisition process. It needs to br
- CCIE-ENT-d3s3: Clients on a routed access subnet receive their addresses from a DHCP server in a different subnet. Which conf
- CCIE-ENT-d3s3: A switch connects user-facing access ports to an uplink toward the network edge. Security policy requires the 
- CCIE-ENT-d3s3: A network administrator is reviewing timestamp accuracy across routers, switches, firewalls, and authenticatio
- CCIE-ENT-d3s3: A security team is selecting an SNMP version for a new router estate. The design requires user-based authentic
- CCIE-ENT-d3s3: A network engineer must measure service quality toward a remote application endpoint before adjusting an edge 
- CCIE-ENT-d3s3: A designer is documenting a NAT translation on a firewall. The internal client uses a private address, while t
- CCIE-ENT-d3s3: A branch router has a static default route toward its primary ISP. The organization wants that route withdrawn
- CCIE-ENT-d3s3: A network engineer must measure packet delay variation between two Cisco devices for a VoIP quality assessment
- CCIE-ENT-d3s3: Which action does a route map used for PBR set to steer traffic?
- CCIE-ENT-d3s3: A branch office connects many private-addressed employee devices to the Internet through one router. The avail
- CCIE-ENT-d3s3: A campus administrator needs several switches, routers, and security appliances to obtain consistent time for 
- CCIE-ENT-d3s3: Which SNMP operation sends unsolicited alerts from an agent to a manager?
- CCIE-ENT-d4s1: During a network security review, an engineer must identify the ACL type that can match an IPv4 packet using o
- CCIE-ENT-d4s1: A branch office sends unnecessary traffic toward a central data center across a costly WAN link. The engineer 
- CCIE-ENT-d4s1: An engineer configures an IPv4 ACL on a router interface. After checking the explicit permit and deny statemen
- CCIE-ENT-d4s1: While creating numbered IPv4 access lists, a network engineer must select the valid numeric range for an exten
- CCIE-ENT-d4s1: A security team wants to filter traffic between devices in one campus VLAN while retaining a single access-map
- CCIE-ENT-d4s1: A branch office experiences control-plane instability after a misconfigured device floods traffic toward the l
- CCIE-ENT-d4s1: In a campus design, a network engineer must apply granular control-plane protection on a Cisco router. Traffic
- CCIE-ENT-d4s1: At an access switch, the security team is enabling DHCP snooping before connecting users. The engineer must pe
- CCIE-ENT-d4s1: A finance department connects several users through an access switch. After DHCP snooping is enabled, the engi
- CCIE-ENT-d4s1: Following DHCP snooping deployment on a user access switch, the engineer must restrict inbound traffic to addr
- CCIE-ENT-d4s1: An enterprise access switch is experiencing excessive broadcast and multicast traffic on one user port. The ne
- CCIE-ENT-d4s1: A network engineer is assigning ports in a private VLAN. One endpoint must reach the promiscuous host for mana
- CCIE-ENT-d4s1: During a private VLAN design review, the engineer must identify the port type whose endpoints can exchange tra
- CCIE-ENT-d4s1: A security analyst is reviewing a router ACL when no earlier statement matches a packet. The engineer wants to
- CCIE-ENT-d4s1: A network engineer is creating an ACL to allow traffic from a single host while blocking traffic from the rest
- CCIE-ENT-d5s1: A network engineer needs to capture live copies of frames from several switch ports on the same switch for tro
- CCIE-ENT-d5s1: A campus design requires a monitoring station to receive mirrored frames from access switches distributed acro
- CCIE-ENT-d5s1: A security team must monitor traffic originating on a remote site and transport the copied frames across a rou
- CCIE-ENT-d5s1: While reviewing an ERSPAN configuration, a network engineer identifies the encapsulation header used to carry 
- CCIE-ENT-d5s1: A capacity-planning analyst uses NetFlow data to distinguish traffic conversations between endpoints. Which se
- CCIE-ENT-d5s1: A network team needs detailed traffic accounting from Cisco routers. Compared with traditional NetFlow, what o
- CCIE-ENT-d5s1: A router is configured to export flow records to a central device used for bandwidth analysis. Which network c
- CCIE-ENT-d5s1: A security analyst reviews a campus network and must identify the hosts and applications responsible for high 
- CCIE-ENT-d5s1: An engineer configures ingress traffic monitoring on a switch and selects an unused port as the destination. W
- CCIE-ENT-d5s1: A monitoring platform needs an exporter to describe variable field sets before sending flow records to a colle
- CCIE-ENT-d5s1: A network engineer enables NetFlow on every routed interface across a campus distribution layer. Which operati
- CCIE-ENT-d5s1: A security engineer must give an intrusion detection system visibility into individual frames copied from mult
- CCIE-ENT-d5s1: Which protocol transports RSPAN traffic between switches?
- CCIE-ENT-d5s1: After exporting NetFlow data from campus routers, an analyst needs a central system where the received flow re
- CCIE-ENT-d5s1: A network team sends ERSPAN traffic to a remote analysis appliance and must correlate the received mirrored tr
- CCIE-ENT-d5s2: An enterprise network team is replacing periodic polling of switches and routers with a model-driven observabi
- CCIE-ENT-d5s2: A network architect is selecting a transport and application-layer protocol for model-driven telemetry from ro
- CCIE-ENT-d5s2: During incident triage, an engineer reviews device messages received by a central syslog manager. A router rep
- CCIE-ENT-d5s2: An operations team must centralize syslog records from branch routers so engineers can review events outside t
- CCIE-ENT-d5s2: After a WAN migration, a network engineer is asked to verify latency and reachability between two branch route
- CCIE-ENT-d5s2: A network engineer must quantify delay variation between a branch router and a data center router. Which IP SL
- CCIE-ENT-d5s2: A WAN service monitor reports rising jitter during peak periods. Which IP SLA feature should the engineer conf
- CCIE-ENT-d5s2: During an incident review, an operations team needs an SNMP notification whose receipt by the management stati
- CCIE-ENT-d5s2: A web application is served through a remote data center, and engineers need to measure the time required to c
- CCIE-ENT-d5s2: An IP SLA probe is intended to influence forwarding when a primary WAN path becomes unavailable. What should t
- CCIE-ENT-d5s2: A network engineer is building a streaming telemetry pipeline and needs a standardized schema that describes a
- CCIE-ENT-d5s2: During troubleshooting, an engineer needs to review recent router messages that remain in the device's local m
- CCIE-ENT-d5s2: An operations team is reviewing device logs after an incident and notices that events lack reliable date and t
- CCIE-ENT-d5s2: During a multi-device incident review, engineers discover that timestamps differ among routers, servers, and t
- CCIE-ENT-d5s2: A telemetry controller subscribes to interface counters, but many values remain stable between network events.
- CCIE-ENT-d5s2: During a network assurance review, an engineer needs to measure how long a host takes to resolve a domain name
- CCIE-ENT-d6s1: A network engineer is configuring a Cisco IOS XE device through a controller and needs to select the transport
- CCIE-ENT-d6s1: A systems architect is documenting how a controller exchanges configuration and operational-state information 
- CCIE-ENT-d6s1: An automation platform must access modeled network data through a web-oriented interface that supports HTTP an
- CCIE-ENT-d6s1: A developer is designing a controller that must understand the structure of configuration and operational-stat
- CCIE-ENT-d6s1: A RESTCONF client needs to create a new interface configuration resource beneath an existing collection on a n
- CCIE-ENT-d6s1: A network engineer is preparing a configuration change for a NETCONF-enabled router. The engineer must load th
- CCIE-ENT-d6s1: A network automation team is standardizing configuration across routers and switches. The selected platform mu
- CCIE-ENT-d6s1: A software developer is integrating a network controller with an application that consumes configuration and s
- CCIE-ENT-d6s1: During a scheduled change, a NETCONF client commits a candidate configuration to a router. The client must exp
- CCIE-ENT-d6s1: In a controller-based architecture, an application must request network services and configuration resources f
- CCIE-ENT-d6s1: A network engineer manages 200 campus devices through separate command-line sessions and needs to apply one po
- CCIE-ENT-d6s1: A Python automation developer must create a client that can establish a NETCONF session, exchange XML, and ret
- CCIE-ENT-d6s1: A network team stores automation playbooks and device configuration templates and needs revision history for p
- CCIE-ENT-d6s1: A NETCONF client is editing a device and must identify the datastore that contains the configuration currently
- CCIE-ENT-d6s1: A RESTCONF client retrieves a resource and then needs to modify selected fields without replacing the entire r
- CCIE-ENT-d6s2: A network architect is deploying SD-Access across an enterprise campus. The design requires one Cisco platform
- CCIE-ENT-d6s2: An operations team is administering a large SD-WAN deployment through one centralized interface. The team must
- CCIE-ENT-d6s2: During an SD-WAN design review, the architect identifies the component that runs the routing control plane and
- CCIE-ENT-d6s2: Several branch routers connect through NAT to SD-WAN services. The design needs a component that assists initi
- CCIE-ENT-d6s2: A network engineer is validating the SD-WAN overlay. The engineer needs to identify the protocol that carries 
- CCIE-ENT-d6s2: An enterprise campus has SD-Access enabled, but the design team must preserve access to the Internet, WAN reso
- CCIE-ENT-d6s2: A network architect is validating the control plane of a new SD-Access deployment before attaching endpoint ac
- CCIE-ENT-d6s2: During a fabric migration, an engineer must confirm how endpoint traffic is carried across the SD-Access IP un
- CCIE-ENT-d6s2: A branch network uses controller-based SD-WAN, and the security team requires traffic exchanged between sites 
- CCIE-ENT-d6s2: A company is planning a WAN policy change across dozens of branch routers managed by controller-based SD-WAN. 
- CCIE-ENT-d6s2: A company is onboarding branch routers to an existing SD-WAN deployment. Site staff can connect the devices bu
- CCIE-ENT-d6s2: During an SD-WAN design review, a team identifies the components that carry customer traffic between branches,
- CCIE-ENT-d6s2: A network architect is designing a new campus and must translate business policy into a centrally managed fabr
- CCIE-ENT-d6s2: A company plans to deploy identical branch configurations across hundreds of locations. Operators want to redu
- CCIE-ENT-d6s3: A customer's security team asks how a Python script running on a Catalyst switch is stopped from consuming the
- CCIE-ENT-d6s3: An engineer has upgraded a switch so that both Python 2 and Python 3 are present on it, and a scheduled job ha
- CCIE-ENT-d6s3: A team is moving a hand-built inventory file into the Catalyst Center API. The file lists each device as a quo
- CCIE-ENT-d6s3: A script is building a Catalyst Center request body and one field carries a device reachability value that the
- CCIE-ENT-d6s3: A Python script on a Catalyst switch pushes a list of configuration commands to twelve access switches in turn
- CCIE-ENT-d6s3: An operations team runs a Python script inside Guest Shell on a Cisco IOS XE device and wants to be clear abou
- CCIE-ENT-d6s3: A platform architect is documenting the on-box programmability feature and needs to state the use cases Cisco 
- CCIE-ENT-d6s3: A RESTCONF client has issued a PATCH with a YANG-Patch document against a Cisco IOS XE device, and the enginee
- CCIE-ENT-d6s3: A client calls the Cisco Catalyst Center API and needs to know what the platform expects on the wire and what 
- CCIE-ENT-d6s3: A scheduled job in an operations platform calls the Catalyst Center API every hour to pull the device inventor
- CCIE-ENT-d6s3: A device team runs a Python script from Guest Shell with an argument that names the interface the script has t
- CCIE-ENT-d6s4: A modelling team maintains one enterprise YANG module that many controllers consume, and it must not duplicate
- CCIE-ENT-d6s4: A controller supports both YANG 1.0 and YANG 1.1 devices and must build one reliable model list. Cisco's docum
- CCIE-ENT-d6s4: A customer depends on a long-standing feature on Cisco IOS XE that Cisco has deliberately not modelled, and th
- CCIE-ENT-d6s4: A company must push one interface template to 4,000 access switches and then read the resulting state back for
- CCIE-ENT-d6s4: A platform team is mapping its automation work to the published Catalyst Center API domains. Which group of th
- CCIE-ENT-d6s4: An architect is building a closed-loop workflow on the Cisco Catalyst Center platform and needs the interfaces
- CCIE-ENT-d6s4: A network architect is integrating a tool with the SD-WAN Manager API. The tool has to push overlay configurat
- CCIE-ENT-d6s4: A developer must add a monitoring query that returns aggregated site health, and it is not a configuration ope
- CCIE-ENT-d6s4: A company runs an estate built by more than one supplier and the team wants one model that works across it. Wh
- CCIE-ENT-d6s4: A NETCONF client holds a candidate configuration on a Cisco IOS XE device and must replace the whole candidate
- CCIE-ENT-d6s4: A company runs a mixed campus and WAN estate and wants one standard for the way it is automated. Which TWO of 
- CCIE-ENT-d6s5: A script sends a RESTCONF DELETE to remove a configuration resource on a Cisco IOS XE device, and the operatio
- CCIE-ENT-d6s5: An integration team must choose the right status code when a request to a network API is syntactically valid b
- CCIE-ENT-d6s5: An engineer is registering an EEM policy on a Cisco IOS XE device. The policy must react to a single interface
- CCIE-ENT-d6s5: A campus operations team wants an EEM policy to fire when a router logs a particular message, and it also want
- CCIE-ENT-d6s5: A team is choosing between the tools Cisco documents for configuration management and wants the agent question
- CCIE-ENT-d6s5: A team is choosing between an Ansible playbook and a hand-written script that issues a fixed sequence of comma
- CCIE-ENT-d6s5: A customer has chosen Chef for a campus estate of Catalyst switches and has read Cisco's guidance on the tool 
- CCIE-ENT-d6s5: A device has to keep reacting to events when the path to its management station has failed, and the engineer i
- CCIE-ENT-d6s5: A company has to show an auditor what a configuration change did and prove that it can be reviewed before it r
- CCIE-ENT-d6s5: An engineer wants a Python script to run as an EEM policy on a Cisco IOS XE device and has to work out the reg
- CCIE-ENT-d6s5: A company runs a Catalyst Center estate and wants every configuration change to be repeatable, reviewable and 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
