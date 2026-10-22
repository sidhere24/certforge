# CCST-NET — CCST Networking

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

- **Exam code:** CCST-NET
- **Course slug:** ccst-net
- **Examining body:** Cisco
- **The bank has 182 questions. The floor is 300, so it needs 118 more — this round should bring 40.**

## The published blueprint

Standards and Concepts
Addressing and Subnet Formats
Endpoints and Media Types
Infrastructure
Diagnosing Problems
Security

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-networking.html
- examTopics: https://learningnetwork.cisco.com/s/ccst-networking-exam-topics
- examOverview: https://learningnetwork.cisco.com/s/ccst-certifications
- deliveryPartner: https://certiport.pearsonvue.com/Certifications/Cisco/Certified-Support-Technician/Certify.aspx
- itemCount: https://certiport.pearsonvue.com/Educator-resources/Exam-details/Exam-lengths

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCST-NET-d1s1 — 1.1 Standards Bodies, the OSI Model, and the TCP/IP Suite   (domain: Domain 1: Networking Standards and Concepts; 19 questions already)
- CCST-NET-d1s2 — 1.2 Network Types, Topologies, and Traffic Patterns   (domain: Domain 1: Networking Standards and Concepts; 19 questions already)
- CCST-NET-d2s1 — 2.1 IPv4 Addressing, Subnetting, and Special Addresses   (domain: Domain 2: Addressing and Subnet Formats; 19 questions already)
- CCST-NET-d2s2 — 2.2 IPv6, DHCP, DNS, and Address Translation   (domain: Domain 2: Addressing and Subnet Formats; 13 questions already)
- CCST-NET-d3s1 — 3.1 Cabling, Connectors, and Power over Ethernet   (domain: Domain 3: Endpoints and Media Types; 15 questions already)
- CCST-NET-d3s2 — 3.2 Endpoints, Port Numbers, and Transport Protocols   (domain: Domain 3: Endpoints and Media Types; 13 questions already)
- CCST-NET-d4s1 — 4.1 Switching, VLANs, Spanning Tree, and Routing   (domain: Domain 4: Network Infrastructures; 19 questions already)
- CCST-NET-d4s2 — 4.2 Wireless and SOHO Internet Infrastructure   (domain: Domain 4: Network Infrastructures; 15 questions already)
- CCST-NET-d5s1 — 5.1 Troubleshooting Methodology and Command-Line Tools   (domain: Domain 5: Diagnosing Problems; 17 questions already)
- CCST-NET-d5s2 — 5.2 Layered Connectivity and Performance Faults   (domain: Domain 5: Diagnosing Problems; 16 questions already)
- CCST-NET-d6s1 — 6.1 Threats, Hardening, and Access Control on the Network   (domain: Domain 6: Network Security; 17 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCST-NET-d1s1: A campus network team is writing the standards annex for a new wired and wireless LAN rollout, and must record
- CCST-NET-d1s1: A support engineer is documenting the routing configuration of a branch router and notes that the device reads
- CCST-NET-d1s1: A support engineer is working an incident in which a host cannot reach a next-hop IPv4 address on its own subn
- CCST-NET-d1s1: A packet capture taken during an incident shows a TCP segment carrying an HTTP request just before the segment
- CCST-NET-d1s1: A support academy has a requirement to map the four-layer TCP/IP model onto the seven-layer OSI model for its 
- CCST-NET-d1s1: A campus firewall policy must let staff browse websites over both unencrypted and encrypted web protocols, and
- CCST-NET-d1s1: A field technician is working at a customer site where an encrypted command-line session to a device in the re
- CCST-NET-d1s1: Two workstations on a customer campus sit in different IP subnets but share the same switched LAN, and the bus
- CCST-NET-d1s1: A network designer is choosing between TCP and UDP for an application whose requirement is reliable, ordered d
- CCST-NET-d1s1: A switch on a customer campus receives an Ethernet frame whose destination MAC address is not yet in its forwa
- CCST-NET-d1s1: A technician is checking why a host sends some traffic straight out of its own interface and other traffic to 
- CCST-NET-d1s1: A customer runs servers and network devices whose clocks drift apart, so incident logs arrive out of order and
- CCST-NET-d1s1: A technician is tracing a web request across a routed LAN and needs to know why the protocol stack helps local
- CCST-NET-d1s1: A technician supports a legacy printer that speaks a vendor-proprietary protocol and must interpret its messag
- CCST-NET-d1s1: During a transport-layer review at a customer site, a trainer asks which OSI layer supplies port numbers, sequ
- CCST-NET-d1s1: You are investigating an application on a Windows or Linux workstation and need to identify the process that i
- CCST-NET-d1s1: A technician is documenting the hardware addressing used on a customer's Ethernet interface and needs the name
- CCST-NET-d1s1: A customer opens a web page whose name resolves and the text of the page appears, but several images fail to l
- CCST-NET-d1s1: A frame reaches the switch on a customer's campus and is forwarded, but the host never sees a reply addressed 
- CCST-NET-d1s2: A retail company's warehouse and its regional office sit in different cities, and the business needs the two s
- CCST-NET-d1s2: An employee connects from home through the public internet to reach internal applications at the company headq
- CCST-NET-d1s2: A company wants to use a cloud service that runs its application, operating system, and runtime while the comp
- CCST-NET-d1s2: A network architect documents the cable layout of an office and the route frames take through its switches, an
- CCST-NET-d1s2: An office network uses a central switch connected to additional access switches, with each employee computer a
- CCST-NET-d1s2: A data centre team requires a fabric with a direct physical connection from every device to every other device
- CCST-NET-d1s2: A company operates web servers in several cities and advertises a single shared address for the service. When 
- CCST-NET-d1s2: A technician at a customer site compares two devices that connect the workstations in an office. Which stateme
- CCST-NET-d1s2: During a customer's voice call, some packets arrive with noticeably different delays, which makes the speech s
- CCST-NET-d1s2: An organisation publishes a private portal for employees that is reachable only from its internal environment.
- CCST-NET-d1s2: A network team wants to centralise policy decisions while keeping the packet-forwarding devices in its branch 
- CCST-NET-d1s2: A technician works on the configuration of a link between two endpoints so that each can transmit and receive 
- CCST-NET-d1s2: A network team compares a link's rated capacity with the data rate observed at the receiving application after
- CCST-NET-d1s2: A branch office requires encrypted routed connectivity to headquarters and must keep operating if its primary 
- CCST-NET-d1s2: A branch office establishes an encrypted tunnel across the internet to connect with the edge equipment at its 
- CCST-NET-d1s2: A campus building design uses multiple interlinked switches in its core and connects each desk through a centr
- CCST-NET-d1s2: During a network audit, a technician documents both the physical switch and cable arrangement and the route th
- CCST-NET-d1s2: An organization uses a central SDN controller to manage switch behaviour across several customer sites. When a
- CCST-NET-d1s2: A company links its branch to the head office over a carrier circuit and runs a private overlay across that ci
- CCST-NET-d2s1: A technician is documenting the addressing plan for a customer's new campus and needs to record the total widt
- CCST-NET-d2s1: A technician is reviewing the addressing plan for a customer site and must confirm which of four candidate IPv
- CCST-NET-d2s1: A technician is writing a customer's routing documentation and must record the network address for the host 19
- CCST-NET-d2s1: A customer's branch is being carved into /27 subnets and the technician must state the number of usable host a
- CCST-NET-d2s1: A technician is documenting the host configuration at a customer's office and must record the address a workst
- CCST-NET-d2s1: A technician must split a customer's 192.168.10.0/24 network into four equal subnets for a new site that opens
- CCST-NET-d2s1: A customer asks why the addressing plan for its new /24 subnet offers 254 usable host addresses instead of the
- CCST-NET-d2s1: After a reboot a client at a customer site shows the address 169.254.10.20, and the technician must explain wh
- CCST-NET-d2s1: A technician is troubleshooting an application that connects to 127.0.0.1 on a customer's workstation and need
- CCST-NET-d2s1: A technician must add one route to a customer's router that summarises the four contiguous networks 192.168.8.
- CCST-NET-d2s1: A VLAN at a customer site must serve only 192.168.50.1 to 192.168.50.50 while the rest of the /24 stays availa
- CCST-NET-d2s1: A customer asks why internal hosts using 10.x.x.x addresses need NAT before they can reach public internet ser
- CCST-NET-d2s1: A client at 10.1.1.50/24 on a customer site reaches 10.1.1.20 by ping but fails to reach 8.8.8.8. Which compon
- CCST-NET-d2s1: A technician at a customer site is translating a prefix into the dotted decimal mask that will appear in a con
- CCST-NET-d2s1: A technician is completing the customer's subnet plan and must record the directed broadcast address for the s
- CCST-NET-d2s1: A subnet at a customer site must hold at least 50 hosts and has to be carved from the 10.0.0.0/16 block that t
- CCST-NET-d2s1: A customer runs VLAN 20 at 192.168.20.0/24, which must reach 192.168.30.0/24 but must not reach 192.168.40.0/2
- CCST-NET-d2s1: A technician is documenting a customer's addressing and must state which part of the address 10.20.30.40 falls
- CCST-NET-d2s1: A customer site is given 192.168.10.0/24 and must build subnets that each hold about fifty hosts, with the sma
- CCST-NET-d2s2: A network engineer is documenting the addressing requirements for a dual-stack branch office. Which bit count 
- CCST-NET-d2s2: During an IPv6 deployment, a support engineer must document the prefix used for addresses that support communi
- CCST-NET-d2s2: A network analyst is normalizing an IPv6 address before adding it to an inventory record, and the review stand
- CCST-NET-d2s2: A network architect is explaining an IPv6 migration to an operations team whose IPv4 procedures include a subn
- CCST-NET-d2s2: A systems analyst inspects a dual-stack workstation and finds the IPv6 addresses fe80::1c4:3d2b:9a8f:1 and 200
- CCST-NET-d2s2: A developer is working on the configuration of a health-check utility for a dual-stack server and needs an IPv
- CCST-NET-d2s2: A field technician is configuring a new IPv6 host on a network that has router advertisements but no DHCP serv
- CCST-NET-d2s2: During a packet capture taken for an incident, a new IPv4 client is waiting for a DHCP lease. The analyst must
- CCST-NET-d2s2: A DHCP server is configured to serve VLAN 10, but client computers in VLAN 20 need leases from it and the loca
- CCST-NET-d2s2: An office uses one public IPv4 address to provide internet access to numerous private hosts, and the security 
- CCST-NET-d2s2: A user reports in an incident report that a website opens when its IP address is typed in the browser but not 
- CCST-NET-d2s2: A network administrator reviews an address-management report and sees a client holding a lease from the compan
- CCST-NET-d2s2: A technician is reviewing the configuration of a home router that hands addresses to the laptops on the wirele
- CCST-NET-d3s1: A technician at a customer site is terminating horizontal twisted-pair Ethernet cable in a structured cabling 
- CCST-NET-d3s1: Two network switches at a customer site must be connected directly within a workroom, and the technician is se
- CCST-NET-d3s1: A campus network designer must connect buildings separated by several kilometres, and electromagnetic interfer
- CCST-NET-d3s1: A network architect has a requirement to select a PoE standard for an access point that needs more power than 
- CCST-NET-d3s1: An access point is 130 metres from its wiring closet, so a direct copper Ethernet run would exceed the standar
- CCST-NET-d3s1: A structured cabling project at a customer site requires horizontal office cables to reach network equipment t
- CCST-NET-d3s1: A technician is patching a rack-mounted switch to an optical transceiver in a customer installation and must s
- CCST-NET-d3s1: A technician connects a PC to a switch using a straight-through Ethernet lead at a customer site but is unsure
- CCST-NET-d3s1: A network engineer is selecting twisted-pair cable for a run near industrial equipment that emits electromagne
- CCST-NET-d3s1: An access point at a customer site requires both network connectivity and power through copper, but its cable 
- CCST-NET-d3s1: A technician must connect a network port to copper infrastructure at a customer site while retaining the optio
- CCST-NET-d3s1: A designer must support 10 Gigabit Ethernet across a full 100-metre copper channel in a structured cabling ins
- CCST-NET-d3s1: During a switch installation, a technician confirms with a cable tester that the permanent link is wired corre
- CCST-NET-d3s1: A facilities team must design a structured cabling channel for a new office LAN, where solid-core horizontal c
- CCST-NET-d3s1: An access point at a customer site has to be powered and connected over a single cable run that comes from the
- CCST-NET-d3s2: A user at a customer site opens a browser on a company laptop, submits a web form and starts a video call, and
- CCST-NET-d3s2: An administrator at a customer site configures a Windows file server so employees can reach shared folders and
- CCST-NET-d3s2: A network analyst reviews the transport-layer port assignments used by common services at a customer site and 
- CCST-NET-d3s2: A packet filter at a customer site permits a server's public service port while tracking the source port assig
- CCST-NET-d3s2: A network analyst explains to a customer why most DNS resolvers send ordinary queries over UDP, while some DNS
- CCST-NET-d3s2: A help-desk technician needs to give an employee at a customer site a graphical remote session on a managed Wi
- CCST-NET-d3s2: A security engineer at a customer site must let employees reach a Windows file share on one server while preve
- CCST-NET-d3s2: A network analyst at a customer site captures an IPv4 packet and needs to determine whether it carries TCP, UD
- CCST-NET-d3s2: A support team must select a transport protocol for a live voice call at a customer site in which late audio i
- CCST-NET-d3s2: File transfers over a WAN at a customer site repeatedly stall after sending large amounts of data, while small
- CCST-NET-d3s2: A user at a customer site downloads a large file across a lossy WAN connection and needs every byte reconstruc
- CCST-NET-d3s2: A small office needs clients to read shared project files stored on the company network rather than on individ
- CCST-NET-d3s2: A technician at a customer site has to tell which service is answering on a server, and the only evidence avai
- CCST-NET-d4s1: A technician at a customer site is troubleshooting a frame that a switch sent out of the wrong port and needs 
- CCST-NET-d4s1: A technician at a customer site must connect two switches so that several VLANs travel over one physical link,
- CCST-NET-d4s1: A technician at a customer site has connected two switches with a redundant cable and the frames are looping a
- CCST-NET-d4s1: A technician at a customer site is watching a switch handle a frame from a workstation it has not seen before 
- CCST-NET-d4s1: Users in VLAN 30 at a customer site must reach a server in VLAN 40, and the two VLANs are separate broadcast d
- CCST-NET-d4s1: A technician at a customer site finds two routes on a router that both match a destination and needs to know w
- CCST-NET-d4s1: A technician at a customer site must place each branch office network in its own broadcast domain and still mo
- CCST-NET-d4s1: A newly enabled access port at a customer site sits blocked for about 30 seconds before it forwards, and the u
- CCST-NET-d4s1: A technician at a customer site is documenting a trunk port on a switch and needs to record the role of the na
- CCST-NET-d4s1: A technician at a customer site is asked to list the VLANs that exist on a switch and to show which ports belo
- CCST-NET-d4s1: A router at a customer site holds a default route, a /24 for 10.1.1.0 and a /16 for 10.0.0.0, and a packet for
- CCST-NET-d4s1: An endpoint at a customer site is brought onto the network and must be given its IP address, mask, gateway and
- CCST-NET-d4s1: A technician at a customer site needs to confirm exactly which port a suspect device is connected to on a swit
- CCST-NET-d4s1: A technician at a customer site wants to know how long a switch keeps a MAC address it has learned before it c
- CCST-NET-d4s1: A technician at a customer site is comparing two switches, one of which routes between VLANs in hardware while
- CCST-NET-d4s1: An access port at a customer site has been placed in the wrong VLAN by mistake and the technician must describ
- CCST-NET-d4s1: A technician at a customer site must add bandwidth to a server connection and must keep the service working if
- CCST-NET-d4s1: A technician at a customer site needs to capture the traffic from a switch port so that it can be analysed wit
- CCST-NET-d4s1: A new switch has been added at a customer site and the network now has a loop that floods traffic across every
- CCST-NET-d4s2: A small office is completing a wireless deployment in which several laptops use Wi-Fi while the wired accounti
- CCST-NET-d4s2: During onboarding at a customer site, a technician asks a new laptop user which wireless network to select. Th
- CCST-NET-d4s2: An engineer is planning three 2.4 GHz access points for a customer office in North America. The channels must 
- CCST-NET-d4s2: After a standards review at a customer site, a network architect must identify the listed Wi-Fi protocol that 
- CCST-NET-d4s2: At the far end of a customer warehouse, one user's wireless laptop shows poor throughput while users near the 
- CCST-NET-d4s2: A small customer firm is replacing an aging wireless deployment and wants strong protection for employees and 
- CCST-NET-d4s2: A warehouse technician installs an access point inside a sealed metal equipment enclosure to provide nearby se
- CCST-NET-d4s2: A network administrator at a customer site inventories the radios in a small business WLAN. Two access points 
- CCST-NET-d4s2: A small customer office connects its internal devices to an ISP-provided line through a SOHO router. Staff can
- CCST-NET-d4s2: A security camera at a customer site must accept connections initiated from outside the company network. The c
- CCST-NET-d4s2: Two access points are installed several hundred metres apart at separate customer sites with clear line of sig
- CCST-NET-d4s2: A small customer office receives internet service over a cable or DSL connection. The ISP equipment connects t
- CCST-NET-d4s2: A network administrator at a customer site is planning a point-to-point wireless link and must document the tr
- CCST-NET-d4s2: A small customer office needs general wireless coverage around a centrally mounted access point, including cli
- CCST-NET-d4s2: A small customer office wants one box that gives the staff wireless access and the internet connection, and th
- CCST-NET-d5s1: A network engineer at a customer site is called to investigate a branch office where users report intermittent
- CCST-NET-d5s1: During an incident investigation at a customer site, a technician must confirm whether a host name in the repo
- CCST-NET-d5s1: While checking a Cisco router during a customer connectivity incident, the technician needs one compact view o
- CCST-NET-d5s1: A technician at a customer site pings a remote server by its IP address and receives successful replies with t
- CCST-NET-d5s1: A senior engineer at a customer site has approved a configuration change on a production switch, but users sti
- CCST-NET-d5s1: A network analyst at a customer site is following a packet from an internal client toward a remote service and
- CCST-NET-d5s1: A user calls the customer help desk about intermittent office connectivity and reports that several workers ar
- CCST-NET-d5s1: During an incident review at a customer site, a technician has formed a probable cause for intermittent packet
- CCST-NET-d5s1: At a customer branch office, a technician needs to verify whether a remote IPv4 prefix appears in the router's
- CCST-NET-d5s1: After a router configuration change at a customer site, users lose service, and several other changes were mad
- CCST-NET-d5s1: A support ticket at a customer site has been worked for several hours and another technician will continue the
- CCST-NET-d5s1: A technician at a customer site is checking whether the router has learned the hardware address associated wit
- CCST-NET-d5s1: During a customer WAN migration, a field engineer needs to check whether a router port is producing input erro
- CCST-NET-d5s1: An office network at a customer site intermittently loses connectivity and several users report a service is u
- CCST-NET-d5s1: While monitoring a branch router at a customer site, a technician notices that connectivity to a remote host c
- CCST-NET-d5s1: After a second switch is connected to an access switch at a customer site, users in one VLAN lose connectivity
- CCST-NET-d5s1: A user at a customer site cannot reach the file server, and the help desk has to work through the fault in a d
- CCST-NET-d5s2: A client at a customer site reaches hosts on its own subnet but nothing beyond it. Before changing any configu
- CCST-NET-d5s2: A newly connected wired client at a customer site shows the address 169.254.10.4, and the technician must find
- CCST-NET-d5s2: A technician at a customer site is reading the interface counters on a link between two devices and sees error
- CCST-NET-d5s2: A traceroute run from a customer workstation shows several hops and then asterisks all the way to the destinat
- CCST-NET-d5s2: A customer site reports that the whole office feels slow during busy hours, but nothing is actually broken and
- CCST-NET-d5s2: A technician at a customer site suspects a physical fault between a host and its switch port and must gather t
- CCST-NET-d5s2: A technician at a customer site must separate a routing problem from a client addressing problem on a workstat
- CCST-NET-d5s2: Users on one floor at a customer site lose their connection every few minutes and the switch log repeats topol
- CCST-NET-d5s2: A technician at a customer site is asked why new laptops on a network are no longer receiving their usual addr
- CCST-NET-d5s2: A user at a customer site reports that a wired connection keeps dropping and the technician must decide what t
- CCST-NET-d5s2: A technician at a customer site is asked how well the network feels during a VoIP call, and the answer must be
- CCST-NET-d5s2: A technician at a customer site must decide whether a fault comes from the cabling or from the configuration o
- CCST-NET-d5s2: Only one client at a customer site drops its wireless connection while the wired users nearby are unaffected. 
- CCST-NET-d5s2: A router WAN interface at a customer site shows input errors and the carrier reports a CRC problem, while the 
- CCST-NET-d5s2: The LAN at a customer site becomes slow only while a nightly backup job runs over the uplink, and everything r
- CCST-NET-d5s2: A technician at a customer site must confirm that a host name resolves to the IP address the customer expects 
- CCST-NET-d6s1: A network administrator at a customer site must remotely configure and troubleshoot switches while working fro
- CCST-NET-d6s1: A customer company is selecting an access-control architecture for remote employees. The system must verify ea
- CCST-NET-d6s1: A compromised workstation on one corporate floor begins scanning systems in other departments. The operations 
- CCST-NET-d6s1: A customer business is upgrading the wireless network in an office where staff handle customer records, and le
- CCST-NET-d6s1: On a managed switch at a customer site, an unauthorized server answers DHCP requests before the company server
- CCST-NET-d6s1: A technician at a customer site reaches a router's web management interface from an untrusted network segment 
- CCST-NET-d6s1: A visitor at a customer hotel sees two wireless networks with the hotel's name. One is legitimate, while the o
- CCST-NET-d6s1: After a phishing email exposes one employee's password at a customer site, the security team wants to limit th
- CCST-NET-d6s1: A technician at a customer site finds an unused switch port in a meeting room that still forwards network traf
- CCST-NET-d6s1: Users at a customer site report intermittent web failures, and a packet capture shows a laptop sending forged 
- CCST-NET-d6s1: A security analyst at a customer site monitors network traffic and needs a system to identify activity matchin
- CCST-NET-d6s1: During an incident investigation at a customer site, alerts from a firewall, switch and router show timestamps
- CCST-NET-d6s1: A network administrator at a customer site is assigning access to several technicians who manage different swi
- CCST-NET-d6s1: A router vendor at a customer site announces a firmware update that fixes a security vulnerability. After revi
- CCST-NET-d6s1: Customers report that an online service has become slow and intermittently refuses requests from legitimate us
- CCST-NET-d6s1: A customer office wants visitors to reach internet resources while employees continue using internal applicati
- CCST-NET-d6s1: A branch router at a customer site still accepts management sessions in clear text and several services that t

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
