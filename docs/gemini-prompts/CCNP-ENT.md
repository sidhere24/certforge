# CCNP-ENT — CCNP Enterprise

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

- **Exam code:** CCNP-ENT
- **Course slug:** ccnp-ent
- **Examining body:** Cisco
- **The bank has 228 questions. The floor is 300, so it needs 72 more — this round should bring 40.**

## The published blueprint

Architecture (15%)
Virtualization (10%)
Infrastructure (30%)
Network Assurance (10%)
Security (20%)
Automation and Artificial Intelligence (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html
- examTopics: https://learningnetwork.cisco.com/s/encor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-401-ENCORE-v1.2.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-ENT-d1s1 — 1.1 Enterprise Architecture, Cloud, and Wireless Concepts   (domain: Domain 1: Architecture (15%); 20 questions already)
- CCNP-ENT-d1s2 — 1.2 Device Virtualization and SDN Solutions   (domain: Domain 1: Architecture (15%); 20 questions already)
- CCNP-ENT-d2s1 — 2.1 Virtualization and SDN Solutions   (domain: Domain 2: Virtualization (10%); 20 questions already)
- CCNP-ENT-d3s1 — 3.1 Layer 2 and Layer 3 Infrastructure   (domain: Domain 3: Infrastructure (30%); 30 questions already)
- CCNP-ENT-d3s2 — 3.2 Wireless and IP Services   (domain: Domain 3: Infrastructure (30%); 25 questions already)
- CCNP-ENT-d4s1 — 4.1 Network Monitoring and Troubleshooting Tools   (domain: Domain 4: Network Assurance (10%); 20 questions already)
- CCNP-ENT-d5s1 — 5.1 Device Access and Infrastructure Security   (domain: Domain 5: Security (20%); 25 questions already)
- CCNP-ENT-d5s2 — 5.2 Security Protocols and API Security   (domain: Domain 5: Security (20%); 20 questions already)
- CCNP-ENT-d6s1 — 6.1 Network Automation and Programmability   (domain: Domain 6: Automation and Artificial Intelligence (15%); 14 questions already)
- CCNP-ENT-d6s2 — 6.2 AI and Machine Learning in the Network   (domain: Domain 6: Automation and Artificial Intelligence (15%); 10 questions already)
- CCNP-ENT-d6s3 — 6.3 Putting Automation and AI Together   (domain: Domain 6: Automation and Artificial Intelligence (15%); 14 questions already)
- CCNP-ENT-d7s1 — Exam Strategy and Review: CCNP Enterprise   (domain: Exam Strategy and Review: CCNP Enterprise; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-ENT-d1s1: You are designing a multi-building campus where leadership requires that any access switch failure stay contai
- CCNP-ENT-d1s1: Your organization is combining a campus, a regional WAN, and a data center into one enterprise design. Three e
- CCNP-ENT-d1s1: Your branch office reaches the corporate network through a single uplink and a single edge router. After a har
- CCNP-ENT-d1s1: You are monitoring a campus network when a distribution uplink fails. You need to measure the interval from th
- CCNP-ENT-d1s1: Your company committed to 99.99% uptime for its campus network. Redundant uplinks are already deployed, but le
- CCNP-ENT-d1s1: Your branches connect over MPLS, broadband, and LTE links, and today even a small policy change is configured 
- CCNP-ENT-d1s1: Your company is replacing access switches across 40 campus buildings, and manual configuration stretches the r
- CCNP-ENT-d1s1: Your company runs 300 access points across 30 buildings, and every change is applied by SSH to each device. Yo
- CCNP-ENT-d1s1: Your data center must reach workloads in a public cloud region, and policy forbids exposing internal subnets t
- CCNP-ENT-d1s1: Voice and video share your WAN links with bulk file transfers. Queuing is configured, but the WAN edge resets 
- CCNP-ENT-d1s1: Your branch gateway pair must keep a shared virtual IP reachable for local clients. The design team wants a Ci
- CCNP-ENT-d1s1: In a campus review, security policy sits on access switches, so every change means touching hundreds of ports.
- CCNP-ENT-d1s1: Your core routers receive thousands of prefixes from every building, and a single link flap triggers heavy com
- CCNP-ENT-d1s1: A clinical user on an active VoIP call walks during patient rounds between two access points serving the same 
- CCNP-ENT-d1s1: Your company is moving an on-premises application to a public cloud, and operations insists on patching the op
- CCNP-ENT-d1s1: You are evaluating SDN for a new campus. The controller must have a standard way to install flow tables on man
- CCNP-ENT-d1s1: You are designing a spine-leaf data center fabric for 48 racks. Each leaf switch offers four uplinks to the sp
- CCNP-ENT-d1s1: After a remote branch loses its uplink, your routers converge more slowly than operations can tolerate. You ar
- CCNP-ENT-d1s1: You are rewriting the design standard for a three-tier campus. The team wants the core to stay a fast, simple 
- CCNP-ENT-d1s1: Your team configures new sites by hand, and running configurations rarely match the documented design. Operati
- CCNP-ENT-d1s2: You are designing a router for a company that must keep two business units fully separate, each with its own o
- CCNP-ENT-d1s2: Your data center wants to cut hardware costs and speed deployment by replacing dedicated firewall, load balanc
- CCNP-ENT-d1s2: Your enterprise has users and devices moving between sites, and it also needs multihoming across several ISPs.
- CCNP-ENT-d1s2: You must extend a Layer 2 broadcast domain between two data centers joined by an IP WAN. The design must run o
- CCNP-ENT-d1s2: You are choosing a hypervisor for a production data center where virtual machines need maximum performance and
- CCNP-ENT-d1s2: Your team is modernizing a large data center fabric and needs a software-defined platform that automates fabri
- CCNP-ENT-d1s2: Your VXLAN fabric carries tenant traffic between racks across a Layer 3 underlay. Which component is responsib
- CCNP-ENT-d1s2: Your operations team is comparing virtualized network services with dedicated appliances for a branch refresh,
- CCNP-ENT-d1s2: Two VRFs on the same router both use the 10.10.10.0/24 prefix, and that prefix must be advertised as unique wh
- CCNP-ENT-d1s2: Your overlay network needs a control plane that distributes MAC and IP reachability so switches avoid excessiv
- CCNP-ENT-d1s2: You are comparing deployment models for a microservices platform and want lightweight isolation with far less 
- CCNP-ENT-d1s2: Your campus operations team wants one platform to automate fabric provisioning, enforce consistent policy, and
- CCNP-ENT-d1s2: Your architecture team is evaluating SDN for a campus refresh, where separating the control plane from the dat
- CCNP-ENT-d1s2: Your campus design calls for two physical switches to operate as one logical switch with a single management a
- CCNP-ENT-d1s2: Your VXLAN fabric is flooding unknown unicast and learning MAC addresses inefficiently as it grows. Which over
- CCNP-ENT-d1s2: Your architect is reviewing LISP for a campus mobility project in which endpoints move between sites and must 
- CCNP-ENT-d1s2: Your team is planning an NFV deployment that hosts firewall, load balancing, and routing functions as virtual 
- CCNP-ENT-d1s2: Your provider platform must let several customers share the same physical routers and switches while keeping e
- CCNP-ENT-d1s2: Your organization is deploying Cisco SD-WAN and needs the component that provides centralized management, conf
- CCNP-ENT-d1s2: Your architects are comparing VXLAN with traditional VLANs for a large multitenant fabric and need to confirm 
- CCNP-ENT-d2s1: Your virtualization project will consolidate several physical servers onto one host, and the team needs the la
- CCNP-ENT-d2s1: Your design uses a VXLAN overlay carried across a routed data center underlay, and new segments are added regu
- CCNP-ENT-d2s1: Your team is designing an NFV platform that must supply the compute, storage, and networking resources on whic
- CCNP-ENT-d2s1: Your automation team needs the SDN controller to configure switches through a standard southbound interface th
- CCNP-ENT-d2s1: Your VXLAN fabric must keep thousands of tenant segments separate as frames cross the IP underlay between rack
- CCNP-ENT-d2s1: Your Cisco SD-WAN deployment requires edge routers to build secure control channels so routing and policy info
- CCNP-ENT-d2s1: As a network architect, you are designing a VXLAN overlay fabric for a data center with thousands of hosts. Th
- CCNP-ENT-d2s1: A single enterprise router must isolate two routing domains that use overlapping addresses, and the design can
- CCNP-ENT-d2s1: Your production data center needs virtual machines to run with the lowest achievable overhead. Which hyperviso
- CCNP-ENT-d2s1: A service provider wants to launch and chain new network services quickly instead of waiting to install dedica
- CCNP-ENT-d2s1: A cloud platform hosts several customers on shared physical routers, and each customer must keep its routing i
- CCNP-ENT-d2s1: During a data center expansion, an ACI fabric spans the primary site and remote pods. The team needs the Cisco
- CCNP-ENT-d2s1: A service provider uses LISP so endpoints can move among locations without changing their endpoint identifiers
- CCNP-ENT-d2s1: As a VXLAN fabric expands, switches spend bandwidth flooding frames for unknown destinations and learning many
- CCNP-ENT-d2s1: A hypervisor maintenance window requires business-critical virtual machines to move to other compute hosts whi
- CCNP-ENT-d2s1: Your platform team is choosing between containers and virtual machines for a new service and wants the lighter
- CCNP-ENT-d2s1: After a company expands its Cisco SD-WAN deployment to dozens of branch sites, the network team needs one plat
- CCNP-ENT-d2s1: Two VRFs advertise the same prefix into a provider network, and each advertisement must remain unique. Which v
- CCNP-ENT-d2s1: Several tenants run workloads on the same physical hosts in your virtualized data center, and security teams w
- CCNP-ENT-d2s1: An NFV deployment includes several virtual network functions from different vendors, and the operations team n
- CCNP-ENT-d3s1: A network engineer is configuring a Layer 2 trunk between switches and needs a protocol that adds a VLAN ident
- CCNP-ENT-d3s1: A switching team must build a standards-based EtherChannel between devices while preserving automatic link neg
- CCNP-ENT-d3s1: An enterprise campus is replacing legacy 802.1D spanning-tree operation and needs faster convergence without l
- CCNP-ENT-d3s1: During an OSPF design review, an engineer identifies an area border router that is summarizing reachability be
- CCNP-ENT-d3s1: A routing engineer is reviewing an EIGRP configuration that has not customized its composite metric. Which met
- CCNP-ENT-d3s1: An enterprise autonomous system has two ISP exit points and receives several internal routes. Which BGP attrib
- CCNP-ENT-d3s1: A service provider advertises routes to a neighboring autonomous system and wants to influence how that neighb
- CCNP-ENT-d3s1: A data center needs first-hop gateway redundancy with several routers in one group forwarding traffic at the s
- CCNP-ENT-d3s1: A branch router must send selected application traffic through a specific ISP connection even though its routi
- CCNP-ENT-d3s1: An OSPF design must keep a branch area from accepting Type 5 external LSAs while still providing a default rou
- CCNP-ENT-d3s1: A network engineer is troubleshooting a switched access layer and must confirm which switch is the spanning-tr
- CCNP-ENT-d3s1: During a campus build, two Cisco switches are connected, and the engineer wants them to negotiate dynamic trun
- CCNP-ENT-d3s1: An engineer is selecting an egress path after receiving BGP routes from multiple neighbors. Cisco compares sev
- CCNP-ENT-d3s1: On a multiaccess LAN, several routers share the same segment and exchange OSPF adjacencies. The design must us
- CCNP-ENT-d3s1: During an STP change, the engineering standard requires an access port to be prevented from becoming the path 
- CCNP-ENT-d3s1: A network engineer is troubleshooting an enterprise routing design in which routes learned through redistribut
- CCNP-ENT-d3s1: A network engineer is reviewing the BGP routing state on an enterprise router and needs to inspect the BGP tab
- CCNP-ENT-d3s1: A campus access switch connects several user workstations to an edge router. The design requires access ports 
- CCNP-ENT-d3s1: An OSPF-enabled router connects two autonomous system areas and redistributes external routes into OSPF. The e
- CCNP-ENT-d3s1: An enterprise router is running EIGRP. After a topology change, the router recalculates feasible successors an
- CCNP-ENT-d3s1: A network engineer reviews a BGP route received from a neighboring AS and must determine which attribute is pr
- CCNP-ENT-d3s1: A layer 2 engineer is troubleshooting a switch port-channel after a topology change and needs to confirm its a
- CCNP-ENT-d3s1: A campus design team wants to reduce spanning-tree overhead while retaining multiple spanning-tree instances a
- CCNP-ENT-d3s1: An engineer is explaining how an interior gateway protocol calculates its topology database and best paths aft
- CCNP-ENT-d3s1: A switch trunk must carry selected business VLANs while excluding other VLANs from traversing that link. The e
- CCNP-ENT-d3s1: During a campus outage, an HSRP-enabled router takes over as the standby gateway after the active router stops
- CCNP-ENT-d3s1: A network engineer reviews Cisco BGP best-path selection for routes learned from multiple autonomous systems. 
- CCNP-ENT-d3s1: A branch office uses an OSPF not-so-stubby area because it must retain a default route while redistributing se
- CCNP-ENT-d3s1: After changing a route map and inbound prefix list, an engineer must apply the new BGP policy without restarti
- CCNP-ENT-d3s1: A switched network must maintain resilient Layer 2 forwarding when a unidirectional link failure stops receivi
- CCNP-ENT-d3s2: As a network engineer deploying lightweight Cisco access points, you need the control protocol that carries AP
- CCNP-ENT-d3s2: At a remote branch, a lightweight access point is managed by a controller in the data center, but the WAN link
- CCNP-ENT-d3s2: A corporate wireless deployment spans multiple controller service areas and several IP subnets. When a client 
- CCNP-ENT-d3s2: During a routine wireless survey at a campus, the operations team wants the controller to respond to interfere
- CCNP-ENT-d3s2: A branch office connects a small user group to the internet through one public IP address, and the edge router
- CCNP-ENT-d3s2: A campus switch connects users in several VLANs, and administrators suspect an unauthorized DHCP server is ass
- CCNP-ENT-d3s2: A service provider is deploying IP multicast across several routed sites. Routers must forward traffic to rece
- CCNP-ENT-d3s2: A campus network delivers a source-specific multicast stream to selected receivers. Users need to join a parti
- CCNP-ENT-d3s2: A branch router must regulate traffic leaving a congested WAN link. The design requires excess packets to be h
- CCNP-ENT-d3s2: A network edge device must enforce a bandwidth limit on traffic arriving from customers. When traffic exceeds 
- CCNP-ENT-d3s2: A network administrator needs to configure an enterprise router so its clock remains synchronized if one time 
- CCNP-ENT-d3s2: A security engineer is choosing an SNMP version for a new network monitoring platform. The requirement is to a
- CCNP-ENT-d3s2: An operations team is modernizing telemetry for a branch router deployment. The team wants the router to push 
- CCNP-ENT-d3s2: A wireless administrator is upgrading a small office to Wi-Fi Protected Access 3 in personal mode. The design 
- CCNP-ENT-d3s2: A network engineer is validating CAPWAP connectivity between lightweight access points and a wireless LAN cont
- CCNP-ENT-d3s2: A network architect supports 120 branch offices whose retail staff use wireless access. Each site has local In
- CCNP-ENT-d3s2: An enterprise supports live video from a central source to receivers across a routed WAN. The multicast design
- CCNP-ENT-d3s2: A network security engineer investigates a voice platform behind NAT, where SIP and RTP sessions traverse the 
- CCNP-ENT-d3s2: A network engineer is building a QoS policy for voice, video, and web traffic across routed links. The design 
- CCNP-ENT-d3s2: During a multicast incident, a network engineer must verify the IPv4 multicast routing table and its source-to
- CCNP-ENT-d3s2: During a wireless deployment, a site reports that neighboring access points share channels and interfere with 
- CCNP-ENT-d3s2: A branch office relies on DHCP to provide addressing information to clients. Which DHCP option should the admi
- CCNP-ENT-d3s2: A switch port connected to an access area must prevent users from adding unauthorized devices. Which switch fe
- CCNP-ENT-d3s2: A security audit finds inaccurate timestamps on certificate validation records and system logs. Which IP servi
- CCNP-ENT-d3s2: A multicast application is used on a routed network where group traffic should travel only to receivers that h
- CCNP-ENT-d4s1: During a security review, a network operations team must harden management access to production routers. It ne
- CCNP-ENT-d4s1: A network engineer is building a script that will retrieve and update configuration on several network devices
- CCNP-ENT-d4s1: A network engineer needs a programmable interface for retrieving and modifying configuration and operational s
- CCNP-ENT-d4s1: A security team needs to inspect live traffic originating on a branch switch from a central operations center.
- CCNP-ENT-d4s1: A network engineer is validating the quality of a service path by generating controlled test traffic and revie
- CCNP-ENT-d4s1: An engineer needs to automate a device response when a monitored condition changes, such as adjusting a route 
- CCNP-ENT-d4s1: A network engineer is validating basic IP connectivity from a branch router to an application host and must co
- CCNP-ENT-d4s1: After a routing change, an engineer needs to identify each Layer 3 hop between an origin router and a remote a
- CCNP-ENT-d4s1: During an incident, a network engineer must examine individual packets entering a router interface to identify
- CCNP-ENT-d4s1: A network engineer is building a streaming telemetry pipeline for IOS XE devices. The design requires structur
- CCNP-ENT-d4s1: As a campus network engineer, you need to inspect interface counters while troubleshooting a slow uplink. Whic
- CCNP-ENT-d4s1: During an SNMP-based configuration review, the management station must change a variable on a monitored networ
- CCNP-ENT-d4s1: A security analyst must observe traffic from one VLAN on a local switch port so it can be analyzed with a pack
- CCNP-ENT-d4s1: A network engineer is diagnosing a protocol-specific issue on an enterprise router. Which debugging approach e
- CCNP-ENT-d4s1: An operations team wants its SNMP manager to receive an event notification when a router interface changes to 
- CCNP-ENT-d4s1: During a support escalation, a network engineer must collect a one-time snapshot of a router's configuration a
- CCNP-ENT-d4s1: A network operations team wants to monitor interface counters continuously while reducing repeated polling req
- CCNP-ENT-d4s1: During a voice quality review, a network engineer must select an IP SLA operation that evaluates call jitter a
- CCNP-ENT-d4s1: An automation engineer is integrating a Cisco network platform with a REST-based controller and must select th
- CCNP-ENT-d4s1: A network engineer is building an EEM applet that should launch when an interface changes its operational stat
- CCNP-ENT-d5s1: An engineer must select an AAA protocol for a network where credentials and authorization data must be protect
- CCNP-ENT-d5s1: A security architect is standardizing authentication for switch ports and remote-access VPN concentrators. The
- CCNP-ENT-d5s1: A campus security lead must restrict access to a printer VLAN until each endpoint has authenticated through th
- CCNP-ENT-d5s1: An operations team needs an ACL that can distinguish traffic by both source and destination IP addresses and b
- CCNP-ENT-d5s1: During a traffic spike, an administrator needs to reduce denial-of-service pressure on the router's control pl
- CCNP-ENT-d5s1: An access switch has DHCP snooping enabled, and the security team wants the switch to reject forged ARP respon
- CCNP-ENT-d5s1: After a physical access switch is deployed in a branch office, the network manager must limit each access port
- CCNP-ENT-d5s1: A campus access switch is experiencing excessive broadcast traffic from a high-density client area, and the op
- CCNP-ENT-d5s1: A campus design requires encryption of Ethernet frames between adjacent switches on a shared access link, prov
- CCNP-ENT-d5s1: A corporate access-control design must use a standard for port-based network access control, with the authenti
- CCNP-ENT-d5s1: A security analyst must review which users accessed the corporate network, what resources they used, and which
- CCNP-ENT-d5s1: A network engineer is designing an ACL strategy for a routed campus and wants unwanted traffic filtered before
- CCNP-ENT-d5s1: After users report intermittent connectivity problems, a switch engineer finds traffic with source addresses t
- CCNP-ENT-d5s1: A company must connect two branch offices across an IP network and requires confidentiality for traffic betwee
- CCNP-ENT-d5s1: A security team needs certificates that authenticate VPN peers and secure TLS connections throughout the organ
- CCNP-ENT-d5s1: A network architect is consolidating access controls for employees, contractors, and IoT devices across a camp
- CCNP-ENT-d5s1: An automation engineer is integrating a monitoring platform with a Cisco REST API and needs bearer-token autho
- CCNP-ENT-d5s1: After submitting a valid GET request to a REST endpoint, a developer records the HTTP response returned by the
- CCNP-ENT-d5s1: An application must update an existing customer record through a REST API, and the design guide states that re
- CCNP-ENT-d5s1: An integration team must authenticate calls to a legacy REST service that expects a username and password enco
- CCNP-ENT-d5s1: A campus access switch connects several user ports to a distribution layer. Security staff suspect that a host
- CCNP-ENT-d5s1: During a switch security review, an engineer finds a trunk that advertises VLANs through Dynamic Trunking Prot
- CCNP-ENT-d5s1: An administrator needs to open a command-line session to a remote switch from an untrusted network segment and
- CCNP-ENT-d5s1: A network architect is selecting cryptographic algorithms for a new IPsec VPN between branch routers. Which sy
- CCNP-ENT-d5s1: After an intrusion-detection alert, a security analyst needs to collect messages from several switches, router
- CCNP-ENT-d5s2: A branch office requires an IPsec protocol that encrypts data while also protecting its integrity. Review the 
- CCNP-ENT-d5s2: A network engineer is selecting an IPsec protocol for traffic that requires packet integrity and authenticatio
- CCNP-ENT-d5s2: A network engineer is troubleshooting a site-to-site VPN. After the IKE peers establish their control relation
- CCNP-ENT-d5s2: A company is selecting an IPsec mode for a branch-to-branch VPN and requires protection of the entire original
- CCNP-ENT-d5s2: An enterprise needs scalable group encryption for a private WAN connecting many branch gateways. The design mu
- CCNP-ENT-d5s2: A web administrator must protect traffic exchanged between a user's browser and an HTTPS server. Which protoco
- CCNP-ENT-d5s2: A client must retrieve a REST resource from an API without changing server-side data. Which HTTP method should
- CCNP-ENT-d5s2: After a client submits a request to create a new API resource, the server completes the operation successfully
- CCNP-ENT-d5s2: An API gateway validates signed access tokens for a service that does not maintain login sessions. Which token
- CCNP-ENT-d5s2: A public API is receiving a high volume of requests from several automated clients, and the operations team mu
- CCNP-ENT-d5s2: A cloud portal accepts customer-supplied search values from a public API and passes them to a database query. 
- CCNP-ENT-d5s2: A web application calls a protected API on behalf of a user who has already obtained an OAuth access token. Th
- CCNP-ENT-d5s2: During a certificate lifecycle review, an engineer must identify the component responsible for issuing and sig
- CCNP-ENT-d5s2: During an authenticated TLS connection, a client must determine whether a server certificate has been revoked.
- CCNP-ENT-d5s2: An architecture team is reviewing a public API that exposes business entities as URI-addressable resources and
- CCNP-ENT-d5s2: During a security review, a network engineer must confirm which encryption algorithm is offered in modern TLS 
- CCNP-ENT-d5s2: While integrating a cookie-authenticated web API, a security engineer must select a control that prevents an a
- CCNP-ENT-d5s2: An enterprise network is building an IPsec VPN between two sites. During the initial connection, the devices m
- CCNP-ENT-d5s2: In a hub-and-spoke DMVPN deployment, spoke routers must create direct tunnels with other spokes without a sepa
- CCNP-ENT-d5s2: A production REST API handles errors caused by invalid requests, failed database operations, and unexpected ex
- CCNP-ENT-d6s1: As a network engineer, you are writing a Python script for a CCNP Enterprise lab. You need to store device ide
- CCNP-ENT-d6s1: A standards-based network team must describe the structure, hierarchy, and operational state of device configu
- CCNP-ENT-d6s1: An automation engineer needs to configure several network devices from a central control host without installi
- CCNP-ENT-d6s1: A network operations team is selecting configuration management software for a centrally managed estate. The s
- CCNP-ENT-d6s1: A network engineer uses RESTCONF on a Cisco platform to create a new configuration resource from an external a
- CCNP-ENT-d6s1: A network engineer configures Cisco Embedded Event Manager to detect an interface status change and then run a
- CCNP-ENT-d6s1: A network automation script receives a JSON document as a string and needs to convert it into Python objects b
- CCNP-ENT-d6s1: A network engineer is designing a YANG model for devices that support several similar interface records. Each 
- CCNP-ENT-d6s1: A network engineer is configuring a Cisco device over a secure, session-oriented transport and needs to use NE
- CCNP-ENT-d6s1: A network engineer is reviewing a YANG model before automating device configuration. One schema statement defi
- CCNP-ENT-d6s1: A platform team is integrating with Cisco Catalyst Center to roll out configuration at scale. The team needs t
- CCNP-ENT-d6s1: An operations team wants to provision and monitor the SD-WAN overlay from a service catalogue rather than by h
- CCNP-ENT-d6s1: A team wants network configuration to live under version control and be applied from a pipeline. The product i
- CCNP-ENT-d6s1: A team is choosing orchestration software for a mixed estate of network devices and servers. Some targets will
- CCNP-ENT-d6s2: After a Catalyst Center alert fires, an operator opens Cisco AI Assistant to shorten root-cause analysis. Cisc
- CCNP-ENT-d6s2: A deployment of Cisco's agentic model keeps producing confident but wrong diagnoses. Cisco describes Deep Reas
- CCNP-ENT-d6s2: Cisco's AgenticOps model structures every agent-driven action into a fixed sequence. An operator needs to know
- CCNP-ENT-d6s2: A security team is deciding how much autonomy to allow Cisco's agentic operations in the estate. Which two sta
- CCNP-ENT-d6s2: A team wants low-code automation that runs the same steps every time, and wants the AI Assistant to be able to
- CCNP-ENT-d6s2: A senior engineer is asked why an AI recommendation should be trusted over a reviewed playbook. Cisco's own wr
- CCNP-ENT-d6s2: Two proposals are on the table for a nightly job. One applies a known configuration template to 400 switches. 
- CCNP-ENT-d6s2: A team is planning study time for Domain 6 of the 350-401 ENCOR exam, which Cisco now titles Automation and Ar
- CCNP-ENT-d6s2: A network architect is writing a design note on the AI features Cisco publishes for network operations. Which 
- CCNP-ENT-d6s2: An operations team is deciding what Cisco AI Assistant will be used for in its workflow, and the lead wants th
- CCNP-ENT-d6s3: Telemetry shows packet loss rising at the same times as the traffic a branch sends over a shared path. An auto
- CCNP-ENT-d6s3: Cisco's agentic model separates the AI's job from the automation's job. Which two statements describe that spl
- CCNP-ENT-d6s3: A team is choosing between a playbook and an AI-assisted workflow for a recurring fault. Which situation is th
- CCNP-ENT-d6s3: A team is reviewing a proposal to let an AI agent remediate faults on its own across the estate. Which two ris
- CCNP-ENT-d6s3: Cisco says autonomy is set per action type, per network domain and per change window. A campus team wants unat
- CCNP-ENT-d6s3: An agent has applied a change on its own during an incident. Cisco's model puts a validation stage after remed
- CCNP-ENT-d6s3: An operator is deciding which part of an incident workflow to hand to an AI assistant and which to keep as a s
- CCNP-ENT-d6s3: A team wants AI to find the cause of a recurring fault, but the recommendations are consistently wrong. Before
- CCNP-ENT-d6s3: An operations team runs a configuration automation job every night. The job must be safe to rerun after a part
- CCNP-ENT-d6s3: A Catalyst Center script posts a request to start a configuration deployment and receives HTTP 202 with a job 
- CCNP-ENT-d6s3: A network operations team wants its service desk to raise a ticket automatically when a Catalyst Center event 
- CCNP-ENT-d6s3: An operations team is deciding how much of its analysis to hand to an AI system, and the lead wants Cisco's ow
- CCNP-ENT-d6s3: A network team has read Cisco's worked example of packet loss correlated with the traffic an organisation send
- CCNP-ENT-d6s3: A platform team is reviewing how Cisco's agentic operations are presented to its engineers, and the lead wants
- CCNP-ENT-d7s1: With the CCNP ENCOR exam approaching, a candidate reviews the official domain weighting and wants to prioritiz
- CCNP-ENT-d7s1: A CCNP Enterprise candidate has one week left before taking ENCOR and has mapped each official domain to its e
- CCNP-ENT-d7s1: After completing a timed ENCOR practice quiz, a candidate sees several incorrect responses and a few items tha
- CCNP-ENT-d7s1: On exam day, you encounter a question whose answer is not immediately clear. With limited time remaining, you 
- CCNP-ENT-d7s1: While preparing for ENCOR, a candidate can study only on selected days and wants to retain unfamiliar networki
- CCNP-ENT-d7s1: You are planning your CCNP Enterprise exam block and reviewing the domain weighting specified for this review.
- CCNP-ENT-d7s1: During preparation for a CCNP Enterprise exam session, a candidate is comparing the domain percentages specifi
- CCNP-ENT-d7s1: A candidate has four weeks before sitting the CCNP Enterprise exam and wants practice sessions that reflect ex
- CCNP-ENT-d7s1: During a CCNP Enterprise practice session, a candidate reaches a difficult item near the end of the allotted t
- CCNP-ENT-d7s1: A CCNP Enterprise candidate encounters several scenario-based questions with detailed conditions and competing

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
