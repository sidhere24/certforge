# CCNA — Cisco Certified Network Associate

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

- **Exam code:** CCNA
- **Course slug:** ccna-200-301
- **Examining body:** Cisco
- **The bank has 260 questions. The floor is 300, so it needs 40 more — this round should bring 40.**

## The published blueprint

Network Fundamentals (20%)
Network Access (20%)
IP Connectivity (25%)
IP Services (10%)
Security Fundamentals (15%)
Automation and Programmability (10%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccna.html
- examTopics: https://learningnetwork.cisco.com/s/ccna-v1-1-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/200-301-CCNA-v1.1.pdf
- examOverview: https://learningnetwork.cisco.com/s/article/200-301-ccna-overview
- sampleQuestions: https://learningnetwork.cisco.com/s/article/200-301-ccna-practice
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials
- itemCountNotPublished: https://www.pearsonitcertification.com/articles/article.aspx?p=2982442&seqNum=2

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNA-d1s1 — 1.1 Network Components, Device Roles, and Power over Ethernet   (domain: Domain 1: Network Fundamentals (20%); 13 questions already)
- CCNA-d1s2 — 1.2 Topology Architectures, Cabling Media, and Interface Faults   (domain: Domain 1: Network Fundamentals (20%); 12 questions already)
- CCNA-d1s3 — 1.3 Transport Protocols, IPv4 and IPv6 Addressing, and Client IP Parameters   (domain: Domain 1: Network Fundamentals (20%); 13 questions already)
- CCNA-d1s4 — 1.4 Wireless Principles, Virtualization, and Switching Concepts   (domain: Domain 1: Network Fundamentals (20%); 12 questions already)
- CCNA-d2s1 — 2.1 VLANs, Access Ports, and Inter-VLAN Connectivity   (domain: Domain 2: Network Access (20%); 13 questions already)
- CCNA-d2s2 — 2.2 Trunk Ports, 802.1Q Tagging, and the Native VLAN   (domain: Domain 2: Network Access (20%); 12 questions already)
- CCNA-d2s3 — 2.3 Layer 2 Discovery Protocols and EtherChannel with LACP   (domain: Domain 2: Network Access (20%); 12 questions already)
- CCNA-d2s4 — 2.4 Rapid PVST+ Spanning Tree, Port Roles, and Guard Features   (domain: Domain 2: Network Access (20%); 13 questions already)
- CCNA-d2s5 — 2.5 Wireless Architectures, AP Modes, WLAN Components, and Device Management Access   (domain: Domain 2: Network Access (20%); 12 questions already)
- CCNA-d3s1 — 3.1 Routing Table Components and Forwarding Decisions   (domain: Domain 3: IP Connectivity (25%); 14 questions already)
- CCNA-d3s2 — 3.2 IPv4 and IPv6 Static Routing   (domain: Domain 3: IP Connectivity (25%); 11 questions already)
- CCNA-d3s3 — 3.3 Single Area OSPFv2   (domain: Domain 3: IP Connectivity (25%); 15 questions already)
- CCNA-d3s4 — 3.4 First Hop Redundancy Protocols   (domain: Domain 3: IP Connectivity (25%); 12 questions already)
- CCNA-d4s1 — 4.1 Inside Source NAT, NTP, and the Role of DHCP and DNS   (domain: Domain 4: IP Services (10%); 15 questions already)
- CCNA-d4s2 — 4.2 SNMP, Syslog, DHCP Relay, QoS, SSH, and TFTP and FTP   (domain: Domain 4: IP Services (10%); 12 questions already)
- CCNA-d5s1 — 5.1 Security Concepts and the Elements of a Security Programme   (domain: Domain 5: Security Fundamentals (15%); 14 questions already)
- CCNA-d5s2 — 5.2 Device Access Control, Password Policy, and IPsec VPNs   (domain: Domain 5: Security Fundamentals (15%); 11 questions already)
- CCNA-d5s3 — 5.3 Access Control Lists, Layer 2 Security, AAA, and Wireless Security   (domain: Domain 5: Security Fundamentals (15%); 14 questions already)
- CCNA-d6s1 — 6.1 Automation, Controller-Based Networking, Software Defined Architecture, and AI   (domain: Domain 6: Automation and Programmability (10%); 16 questions already)
- CCNA-d6s2 — 6.2 REST-Based APIs, Configuration Management, and JSON   (domain: Domain 6: Automation and Programmability (10%); 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNA-d1s1: A retail chain gives every store its own IP subnet and connects the stores to the corporate campus over carrie
- CCNA-d1s1: Two departments sit in VLAN 10 and VLAN 20 on the same access switch, and the design allows only one network d
- CCNA-d1s1: A security architect compares two controls for the campus internet edge in the new design review. Which statem
- CCNA-d1s1: In the branch design, The security team wants an intrusion prevention system to stop malicious traffic rather 
- CCNA-d1s1: A small business adds Wi-Fi coverage across a retail floor and has no wireless controller on site. The custome
- CCNA-d1s1: During the change window, A campus engineer must build a WLAN, apply a security policy to it and manage the ra
- CCNA-d1s1: For the campus rollout, A hospital centralises DHCP, DNS and the medical record application, and one machine h
- CCNA-d1s1: A designer is classifying the devices on a campus and needs to place a staff laptop that consumes file and pri
- CCNA-d1s1: A new access point needs 25 W at the device, and the closet switch supports only IEEE 802.3af and IEEE 802.3at
- CCNA-d1s1: A building has a video camera and a Wi-Fi access point next to it, and the camera needs 55 W while the access 
- CCNA-d1s1: An engineer must add a VoIP phone to a desk that has no power outlet, and the switch port must carry voice tra
- CCNA-d1s1: A branch office needs policy enforcement between the user VLANs and the internet, and the design must also ins
- CCNA-d1s1: A clinic must keep its records on one VLAN and stop anything that matches a malware signature, and the team ca
- CCNA-d1s2: A university must extend its network across four buildings, the budget rules out a separate distribution layer
- CCNA-d1s2: A retail company needs the campus switches to summarise routes and apply policy before traffic reaches the cor
- CCNA-d1s2: A data centre fabric connects every leaf switch to every spine switch, and the requirement is that traffic spr
- CCNA-d1s2: A bank must connect two hundred branches over a carrier network with private routing and a predictable path fo
- CCNA-d1s2: In the customer network, A home office needs internet access, a wired switch for two devices and Wi-Fi coverag
- CCNA-d1s2: A company must serve a seasonal workforce of two thousand contractors for eight weeks a year without buying ha
- CCNA-d1s2: A campus core-to-core link must run ten kilometres between two buildings with no intermediate active equipment
- CCNA-d1s2: As part of the site refresh, A designer is comparing the two optical media types for a short link inside a bui
- CCNA-d1s2: A horizontal run and both patch leads in an office add up to 105 metres between a switch port and a workstatio
- CCNA-d1s2: A new floor must give every desk its own dedicated path with no shared medium between ports, and the design mu
- CCNA-d1s2: After a workstation network card was replaced, users report very slow throughput with late collisions and CRC 
- CCNA-d1s2: A switch port is hard-coded to 100 Mbps while the attached network card is set to 1 Gbps by hand, and the link
- CCNA-d1s3: A medical monitoring system sends a continuous stream of heart rate readings from a bedside sensor to a centra
- CCNA-d1s3: A backup service must move a 40 GB file across a WAN link with no lost bytes, and the design accepts the extra
- CCNA-d1s3: An engineer needs a subnet for a 50 host VLAN in a branch office, and the requirement is the smallest prefix t
- CCNA-d1s3: A switch must assign one host in 192.168.4.0/26 to a server interface and another to a printer, and the design
- CCNA-d1s3: A designer must pick an address block for the internal lab network that is not routable on the public internet
- CCNA-d1s3: A branch office plan lists four address ranges for internal use and the team is checking the design. Which add
- CCNA-d1s3: An engineer must plan the IPv6 addressing for a new campus, and the design calls for a subnet that gives each 
- CCNA-d1s3: A security reviewer asks which IPv6 address ranges a design may use for internal services and which must be gl
- CCNA-d1s3: A service provider wants several routers in different cities to answer with the same address so that traffic a
- CCNA-d1s3: A design needs one IPv6 address that reaches every host in a routed group, such as the IPv6 routing protocol u
- CCNA-d1s3: In the site review, A lab host has the MAC address 00:0c:29:1a:2b:3c and must build a stable IPv6 interface id
- CCNA-d1s3: A customer reports that a laptop can ping the default gateway but cannot reach the file server by name, and th
- CCNA-d1s3: A clinic runs a voice application that must start each call quickly and a file transfer that has to arrive com
- CCNA-d1s4: For the handover notes, A hospital installs three access points in a corridor, and the wireless team must pick
- CCNA-d1s4: A warehouse wants more usable capacity per access point, and the design has to avoid the crowded 2.4 GHz band 
- CCNA-d1s4: A customer asks whether hiding the SSID of the guest WLAN will stop people from connecting to it, and the secu
- CCNA-d1s4: A customer reports that wireless coverage degrades sharply in the last aisle behind metal racking, and the des
- CCNA-d1s4: In the lab build, A WLAN review must pair the right wireless security method with the right cipher for a new b
- CCNA-d1s4: A data centre team must decide how to run thirty application servers on one physical host, and the design call
- CCNA-d1s4: A development team ships a service that must start in seconds on a shared platform, and the design compares co
- CCNA-d1s4: A service provider must keep the routes of two customers separate on the same switch while both use the same p
- CCNA-d1s4: During the audit, A switch is asked how it decides where to send a frame, and the network team needs the exact
- CCNA-d1s4: A frame arrives at an access switch for a destination MAC that the switch already holds in its address table, 
- CCNA-d1s4: In the new build, A frame arrives for a destination MAC address that is not in the switch address table, and t
- CCNA-d1s4: As part of the migration, An engineer must confirm which MAC addresses a switch has learned and the port each 
- CCNA-d2s1: A hospital has clinical and administrative staff sharing one floor of switch ports, and the design must keep a
- CCNA-d2s1: A new switch has just been racked and the engineer has not configured any VLANs, yet the PCs on it are already
- CCNA-d2s1: In the network review, A designer is choosing a VLAN ID for a new department in the branch office, and the req
- CCNA-d2s1: A technician has to place a single PC on VLAN 30 and confirm the change took effect on the access switch befor
- CCNA-d2s1: In the branch design, A clinic fits each desk with an IP phone and a PC behind it, and the design keeps phone 
- CCNA-d2s1: During the change window, A PC in VLAN 10 must reach a server in VLAN 20, and the design adds no new cabling a
- CCNA-d2s1: A branch has one uplink to the router and needs to route three VLANs over that single link, and the design mus
- CCNA-d2s1: An engineer must confirm that port GigabitEthernet0/5 on an access switch is in the right VLAN and is an acces
- CCNA-d2s1: For the campus rollout, Two switches are cabled together and traffic from VLAN 10 appears on VLAN 20 on the fa
- CCNA-d2s1: An engineer must give a new data VLAN a name and then check that it exists on the switch before moving any por
- CCNA-d2s1: One department occupies VLAN 30 in two separate buildings that are linked by a switch-to-switch trunk, and the
- CCNA-d2s1: A department needs both its voice and its data traffic on the same desk, and the design keeps the voice traffi
- CCNA-d2s1: Staff sit in VLAN 10 and the servers sit in VLAN 20, and the two switches are joined by a single cable between
- CCNA-d2s2: Two access switches in a new building must carry VLANs 10, 20 and 30 between them over the single cable run th
- CCNA-d2s2: A network engineer must describe the extra header that a tagged frame carries between two switches, and the de
- CCNA-d2s2: A customer asks which VLAN carries untagged frames on a trunk that the design team has built, and the answer m
- CCNA-d2s2: In the customer network, Frames arrive on a trunk port without an 802.1Q tag, and the engineer has to say whic
- CCNA-d2s2: As part of the site refresh, A branch wants VLAN 40 to travel over a trunk while VLAN 10 must stay off it enti
- CCNA-d2s2: In the site review, An auditor asks for the current mode, native VLAN and allowed VLAN list of every trunk on 
- CCNA-d2s2: A network engineer has to change the untagged VLAN on a trunk that carries voice and data, and the change must
- CCNA-d2s2: A campus design routes a router-on-a-stick link between two buildings, so the traffic must be tagged on the sw
- CCNA-d2s2: A voice deployment sends the phone traffic in its own VLAN over a trunk, and the design must set the frame pri
- CCNA-d2s2: A new switch port was left in its default state and a PC plugged into it is now on the wrong VLAN for the desi
- CCNA-d2s2: The security team has found untagged traffic from one part of the campus appearing in a VLAN it should never r
- CCNA-d2s2: For the handover notes, An engineer must prove that a trunk between two switches really is carrying the VLANs 
- CCNA-d2s3: A new engineer has a cable between two devices and needs to identify what is on the far end, including the pla
- CCNA-d2s3: In the branch design, In the lab build, A company runs a mix of Cisco switches and a third party appliance, an
- CCNA-d2s3: During the audit, The security team has found that a customer-facing port is leaking the model and software ve
- CCNA-d2s3: In the branch design, In the branch design, During the change window, In the new build, A network reviewer wan
- CCNA-d2s3: As part of the migration, A switch has four uplinks to a partner switch, and the design wants one logical link
- CCNA-d2s3: In the network review, A campus refresh is replacing a proprietary bundle with an open standard so that the sw
- CCNA-d2s3: An engineer is pairing a new switch with an existing Cisco device that already uses a Cisco proprietary bundle
- CCNA-d2s3: In the branch design, After a change, an engineer must confirm that four ports are all members of port channel
- CCNA-d2s3: During the change window, A customer moves a large file over a four link bundle and sees that all of the traff
- CCNA-d2s3: For the campus rollout, A design calls for a Layer 3 port channel between two distribution sites, so the bundl
- CCNA-d2s3: For the campus rollout, In the customer network, A field engineer is comparing the two aggregation protocols a
- CCNA-d2s3: As part of the site refresh, A trunk between two switches carries VLANs 10 and 20, and the design team wants t
- CCNA-d2s4: A maintenance contractor plugs a second cable between two access switches that were never cabled directly to e
- CCNA-d2s4: For the handover notes, A new switch joins a spanning tree domain and the engineer must predict which device w
- CCNA-d2s4: In the lab build, An engineer must force a chosen access switch to be the primary root for VLAN 10 while keepi
- CCNA-d2s4: During the audit, A switch in the spanning tree domain has three uplinks to the rest of the network, and the e
- CCNA-d2s4: In the customer network, In the new build, An engineer is reading the spanning tree output and sees a port lis
- CCNA-d2s4: As part of the migration, A new access switch is being added to the campus and the engineer wants to know the 
- CCNA-d2s4: In the network review, An engineer must explain to a customer why the campus uses Rapid PVST+ rather than the 
- CCNA-d2s4: An access switch port connects a single PC in a new office, and the design asks for the port to start carrying
- CCNA-d2s4: The security review found a second switch plugged into an access port in a public area, and the port was carry
- CCNA-d2s4: In the branch design, A customer has a branch switch that keeps taking over as the root bridge for the campus 
- CCNA-d2s4: During the change window, A link in the campus has failed in one direction only, and when it came back the net
- CCNA-d2s4: For the campus rollout, A senior engineer is asked about a feature that stops a switch sending BPDUs on a port
- CCNA-d2s4: A user port on an access switch is where a rogue switch was plugged in and a broadcast storm followed. Which T
- CCNA-d2s5: A branch office has twenty access points spread across a slow WAN link, and the design needs client traffic to
- CCNA-d2s5: A wireless engineer needs to survey the radio environment in a new hospital before the client devices are inst
- CCNA-d2s5: A customer asks how a small remote site with four access points and no local IT staff should be run, and the d
- CCNA-d2s5: As part of the site refresh, An engineer is cabling an access point into the access switch and must keep the m
- CCNA-d2s5: A controller must survive the loss of one switch in the data centre, and the design calls for a redundant phys
- CCNA-d2s5: A security policy for the branch says that every management session must be encrypted and that the engineering
- CCNA-d2s5: An engineer must configure a network device from a remote site, and the policy requires the management session
- CCNA-d2s5: As part of the site refresh, In the site review, A company wants one set of credentials for every network devi
- CCNA-d2s5: A device is unreachable over the network because a routing problem is being investigated, and the engineer is 
- CCNA-d2s5: A wireless engineer is building a guest WLAN in the controller GUI and must set the security, the client class
- CCNA-d2s5: For the handover notes, A WLAN in the controller GUI must give voice traffic a better class than ordinary brow
- CCNA-d2s5: Two access points must be linked across a courtyard with no cable between them, and the design needs the link 
- CCNA-d3s1: In the lab build, A support engineer is reading a routing table entry that begins with the letter S and shows 
- CCNA-d3s1: During the audit, A router learns the same prefix from OSPF and from a static route in the same table, and the
- CCNA-d3s1: In the site review, In the new build, Two OSPF routes reach the same prefix, one with a cost of 20 and one wit
- CCNA-d3s1: As part of the migration, A customer has a router with 10.1.1.0/24 in three different ways, and the engineer m
- CCNA-d3s1: In the network review, An engineer on the branch site sees traffic leave the interface that points at the bran
- CCNA-d3s1: In the branch design, A branch router has no route to a partner network and the design provides one path out t
- CCNA-d3s1: For the handover notes, During the change window, A routing table entry reads 203.0.113.0/24 with a next hop o
- CCNA-d3s1: In the lab build, For the campus rollout, An engineer must write the answer for a question about which routing
- CCNA-d3s1: In the customer network, A verifier has to check that a default route and a network route are both installed o
- CCNA-d3s1: During the change window, During the audit, As part of the site refresh, A network engineer compares two proto
- CCNA-d3s1: In the new build, In the site review, A router is sent a packet for 10.20.30.40 and holds a /8, a /16 and a /2
- CCNA-d3s1: During the audit, An engineer is documenting how a Cisco router reaches a destination it has no specific route
- CCNA-d3s1: In the new build, An engineer looks at a routing table and sees a prefix 192.168.10.0/24 with a next hop of 10
- CCNA-d3s1: A branch router holds three routes to the same prefix: one static, one learned by EIGRP and one learned by OSP
- CCNA-d3s2: A branch router must send every destination it has no specific route for to the provider edge router, and the 
- CCNA-d3s2: As part of the migration, An engineer must route a whole partner network that sits behind a next hop router, a
- CCNA-d3s2: In the network review, A server must be reached through one specific path while the rest of its network uses a
- CCNA-d3s2: In the branch design, A primary route is learned by OSPF and the design needs a static backup that takes over 
- CCNA-d3s2: During the change window, A static route must point at a next hop router whose interface has no address of its
- CCNA-d3s2: For the campus rollout, A branch router must install a static route to an IPv6 default prefix so that all unkn
- CCNA-d3s2: In the customer network, An engineer has configured a static route and the traceroute to a remote site still f
- CCNA-d3s2: In the site review, An engineer wants to confirm that a default route and three static networks are all presen
- CCNA-d3s2: For the handover notes, A branch router has two uplinks to different providers, and the design wants the secon
- CCNA-d3s2: In the lab build, An engineer writes a static route to a network that sits directly on the outgoing interface 
- CCNA-d3s2: As part of the migration, In the new build, An engineer has added a static route and the traffic still leaves 
- CCNA-d3s3: In the network review, A campus has three routers on one Ethernet segment and the design must keep the number 
- CCNA-d3s3: In the branch design, A branch router has no loopback interface and the design needs a stable OSPF router ID t
- CCNA-d3s3: During the change window, An engineer must work out the OSPF cost of a 1 Gbps link in the campus design, and t
- CCNA-d3s3: For the campus rollout, A network has routers with OSPF interface priorities of 200, 100 and 1 on the same seg
- CCNA-d3s3: For the campus rollout, In the customer network, Two routers on a segment both have the OSPF priority of 1 and
- CCNA-d3s3: As part of the site refresh, A design must keep a router from taking the designated router role on a segment, 
- CCNA-d3s3: In the site review, A router must be added to an OSPF area and the design calls for the interface with the 10.
- CCNA-d3s3: For the handover notes, An engineer has to confirm that two branch routers have formed a full adjacency on a p
- CCNA-d3s3: In the customer network, In the lab build, A support engineer reads the neighbour table and finds one neighbou
- CCNA-d3s3: A campus design connects two routers over a serial link with no other device on the segment, and the design mu
- CCNA-d3s3: A service provider wants the OSPF area of a customer edge router to hold only the default route, so the design
- CCNA-d3s3: During the audit, A router in the campus has an interface on a network that only receives OSPF hellos and neve
- CCNA-d3s3: As part of the site refresh, In the new build, An engineer is comparing the hello and dead intervals that OSPF
- CCNA-d3s3: A campus design keeps the customer area small and the edge router must still reach the backbone, so the area h
- CCNA-d3s3: Two routers join a broadcast segment, one of them on a 100 Mbps link and the other on a 1 Gbps link, and both 
- CCNA-d3s4: As part of the migration, A branch has two routers and the design must give the hosts a default gateway that s
- CCNA-d3s4: A design requires the hosts to keep their ARP entry for the gateway across a router failover, and the review m
- CCNA-d3s4: In the site review, In the network review, A campus design uses HSRP on two routers and the priority of the se
- CCNA-d3s4: In the branch design, A customer runs a mixed vendor environment and the design calls for a first hop redundan
- CCNA-d3s4: During the change window, A design requires the default gateway traffic to be shared across three routers inst
- CCNA-d3s4: During the change window, For the handover notes, For the campus rollout, An engineer must document the defaul
- CCNA-d3s4: In the customer network, The active router in an HSRP group comes back after a maintenance window, and the des
- CCNA-d3s4: As part of the site refresh, A router is configured as the standby in an HSRP group and the design needs it to
- CCNA-d3s4: For the campus rollout, In the lab build, In the site review, An engineer must confirm the state of the first 
- CCNA-d3s4: In the customer network, During the audit, For the handover notes, A design review must state what the virtual
- CCNA-d3s4: A campus has two routers in a first hop redundancy group and the design must let a third router join the same 
- CCNA-d3s4: A branch must never lose its default gateway, and the customer also wants a router from another vendor to join
- CCNA-d4s1: In the network review, In the new build, A branch router connects an office LAN to the internet, and the desig
- CCNA-d4s1: A web server in the branch must keep the same public address so that a firewall rule and a partner site both w
- CCNA-d4s1: As part of the migration, An engineer is configuring NAT on a router and must decide which side of the boundar
- CCNA-d4s1: A support engineer has to confirm that the branch sessions are being translated and see which inside address b
- CCNA-d4s1: As part of the site refresh, In the branch design, In the network review, A design review must explain the NAT
- CCNA-d4s1: In the branch design, A branch router must be the time source for the switches in the building, and the design
- CCNA-d4s1: During the change window, A branch has no route to an external time source, so the devices must take the time 
- CCNA-d4s1: For the campus rollout, An engineer is checking the time state of a campus switch and needs to see the stratum
- CCNA-d4s1: A client PC joins the branch network and must receive an address, a prefix, a gateway and a DNS server automat
- CCNA-d4s1: In the customer network, A user can reach hosts by their IP address but not by their names, and the design sho
- CCNA-d4s1: As part of the site refresh, A client sends a query for a host name and the reply is larger than a single data
- CCNA-d4s1: In the site review, A new server must be reachable under two different names, and the design needs one name to
- CCNA-d4s1: For the handover notes, A branch office pool has six public addresses and thirty hosts, and the design needs e
- CCNA-d4s1: In the lab build, An engineer has configured a NAT pool and the branch still cannot reach the internet. Which 
- CCNA-d4s1: An ISP gives a branch five public addresses for a site with two hundred internal hosts, and every host there m
- CCNA-d4s2: During the change window, A security review has flagged the use of SNMP version 2c on the campus switches, and
- CCNA-d4s2: For the campus rollout, A monitoring server must collect the counters from the campus switches, and the design
- CCNA-d4s2: A branch router must send its log messages to a central syslog server, and the design needs the messages to ca
- CCNA-d4s2: In the site review, In the customer network, A log review needs to know which severity levels the router can r
- CCNA-d4s2: A branch office router has no DHCP server on the local network, and the clients must still get their configura
- CCNA-d4s2: As part of the site refresh, A branch router has to take its address from the network rather than from a stati
- CCNA-d4s2: A campus voice design must keep the voice traffic in its own class once it leaves the user edge, and the route
- CCNA-d4s2: A customer complains that voice traffic is being discarded at the edge of the campus, and the design must limi
- CCNA-d4s2: A campus design marks the voice traffic with the expedited forwarding class at the edge, and the core switches
- CCNA-d4s2: A remote engineer must reach the branch routers securely, and the policy says the management traffic must be e
- CCNA-d4s2: In the site review, A branch must copy a new image onto a router, and the file has to be transferred over the 
- CCNA-d4s2: For the handover notes, A network manager has to prove that the SNMP settings on a campus switch are what the 
- CCNA-d5s1: For the handover notes, During the audit, A consultant is writing the security assessment for a customer and m
- CCNA-d5s1: A security review of a new file server must state which of the three security goals the design protects, and t
- CCNA-d5s1: In the new build, A business case has to rank a set of weaknesses for the customer, and the design note must e
- CCNA-d5s1: In the lab build, As part of the migration, A phishing email has reached the finance team, and the security le
- CCNA-d5s1: A security programme review found that the controls are all in one place, the firewall at the edge of the camp
- CCNA-d5s1: An engineer has to grant a help desk analyst access to the branch firewalls, and the design says the analyst s
- CCNA-d5s1: A data centre audit found that the server room door was propped open during a delivery, and the design must pr
- CCNA-d5s1: During the audit, In the network review, A bank requires that no single person can both approve a payment and 
- CCNA-d5s1: In the new build, In the branch design, A customer asks what the training module for all of the staff should c
- CCNA-d5s1: The security team has to decide where a file with customer payment details sits in the storage design, and the
- CCNA-d5s1: During the change window, A ransomware attack has been contained on one server, and the programme has to set o
- CCNA-d5s1: A scanner has found a serious weakness in the internet facing firewall, and the design has to get it fixed in 
- CCNA-d5s1: A contractor must be in the building for two days and the site manager wants the access to end by itself on th
- CCNA-d5s1: A company wants the firewall rules, the switch configurations and the server settings to be found in one place
- CCNA-d5s2: As part of the migration, For the campus rollout, A device configuration shows enable password set but no enab
- CCNA-d5s2: A security policy requires that the management access to the branch routers is only available from the network
- CCNA-d5s2: In the customer network, An attacker is trying every password against the vty lines of a branch router, and th
- CCNA-d5s2: As part of the site refresh, A company policy says the accounts on the network devices must be individual, mus
- CCNA-d5s2: In the site review, A company wants staff to be caught if a device is compromised, and the design needs the no
- CCNA-d5s2: For the handover notes, A password policy for the campus has to be written, and the reviewer wants to know wha
- CCNA-d5s2: In the lab build, A customer wants a stronger control on the admin accounts than a password alone, and the des
- CCNA-d5s2: During the audit, An organisation is moving the management of a fleet of routers to certificates, and the desi
- CCNA-d5s2: A branch link must protect the traffic between the two sites, and the design has to decide how the original pa
- CCNA-d5s2: A designer is choosing between a remote access VPN and a site to site VPN for a company with two branches and 
- CCNA-d5s2: In the network review, In the new build, An engineer must describe how the two ends of an IPsec connection agr
- CCNA-d5s3: An engineer writes an access control list to keep the finance servers from being reached by the guest VLAN, an
- CCNA-d5s3: A campus design has to block a group of servers from a student network, and the list matches on the source add
- CCNA-d5s3: An engineer has to allow the staff network to reach the web servers on the server farm and nothing else, and t
- CCNA-d5s3: In the branch design, As part of the migration, An engineer is writing an access control list and has to match
- CCNA-d5s3: During the change window, In the network review, A list has been written on the branch router and the design h
- CCNA-d5s3: For the campus rollout, In the branch design, An engineer has to check whether the access control list is actu
- CCNA-d5s3: In the customer network, During the change window, A branch has a rogue DHCP server on a user port that is han
- CCNA-d5s3: For the campus rollout, An attacker on the guest VLAN is sending forged ARP replies to claim the address of th
- CCNA-d5s3: A customer wants a port in a public area to stop accepting a third device after two addresses have been learne
- CCNA-d5s3: In the branch design, As part of the site refresh, In the customer network, A design has to describe the three
- CCNA-d5s3: A campus has a mixed vendor estate and the design needs the accounting and the privilege levels of the network
- CCNA-d5s3: As part of the site refresh, A customer wants the wireless network of the new campus to be protected with the 
- CCNA-d5s3: A wireless engineer has to build a guest WLAN in the controller GUI, and the design says the clients use a sha
- CCNA-d5s3: A security team must stop the finance subnet reaching the server farm while letting every other flow through, 
- CCNA-d6s1: In the site review, For the handover notes, A network team configures two hundred identical access switches by
- CCNA-d6s1: For the handover notes, In the lab build, A design review has to explain the difference between writing the co
- CCNA-d6s1: During the audit, An organisation is comparing a device by device network with a controller based one for the 
- CCNA-d6s1: During the change window, In the lab build, In the new build, A designer has to explain the difference between
- CCNA-d6s1: As part of the migration, An application has to read the state of the network from a controller and then ask i
- CCNA-d6s1: A controller has to configure a thousand switches and gather their state, and the design has to name the inter
- CCNA-d6s1: In the network review, A service provider wants to run a customer overlay and a voice overlay over the same ph
- CCNA-d6s1: A data centre team is building a fabric so that the work is done once in the control layer and the devices jus
- CCNA-d6s1: During the audit, In the branch design, A customer asks what the new tooling will give the operations team tha
- CCNA-d6s1: In the new build, During the change window, An operations team wants to know what will happen to the link util
- CCNA-d6s1: As part of the migration, For the campus rollout, A team wants a tool that writes the configuration for a new 
- CCNA-d6s1: In the network review, In the customer network, A customer has been given a generated configuration by a new t
- CCNA-d6s1: A campus refresh is comparing the way the network is managed today with a controller based platform, and the r
- CCNA-d6s1: As part of the site refresh, A software defined campus has to let the operations team write a program that rea
- CCNA-d6s1: In the branch design, In the site review, An automation project has to be started in a branch, and the design 
- CCNA-d6s1: For the handover notes, A service provider is building a fabric in which the tenants are separated from the ph
- CCNA-d6s2: In the lab build, A program has to read a list of the devices in a campus and then create a new one, and the d
- CCNA-d6s2: During the change window, During the audit, A REST API has to be called by a script that has a client identifi
- CCNA-d6s2: A designer is describing the REST API that the campus controller offers, and the review asks which property ma
- CCNA-d6s2: A script sends a request to the controller and the response body has to be read by the program, and the design
- CCNA-d6s2: In the new build, A team has to apply the same VLAN configuration to sixty switches over SSH, and the design c
- CCNA-d6s2: An engineer has to run the same configuration playbook against a list of switches every week, and the design m
- CCNA-d6s2: For the campus rollout, For the campus rollout, As part of the migration, A design review has to explain what 
- CCNA-d6s2: In the network review, A team wants to describe the desired state of the branch network in files and to review
- CCNA-d6s2: In the branch design, An engineer is writing the Terraform configuration for a new VLAN and needs to name the 
- CCNA-d6s2: In the customer network, During the change window, A program is reading a configuration file from the API and 
- CCNA-d6s2: For the campus rollout, An engineer is writing the body of a request and has to set a flag that is either true
- CCNA-d6s2: In the customer network, A JSON document that the platform returned is rejected by the parser, and the design 
- CCNA-d6s2: As part of the site refresh, As part of the site refresh, An automation script has to send a value that is not
- CCNA-d6s2: An automation tool must read a switch's running configuration and then change it, and the platform team wants 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
