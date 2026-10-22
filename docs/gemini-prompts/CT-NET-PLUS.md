# CT-NET-PLUS — CompTIA Network+ (Network Administrator)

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

- **Exam code:** CT-NET-PLUS
- **Course slug:** ct-net-plus
- **Examining body:** CompTIA
- **The bank has 190 questions. The floor is 300, so it needs 110 more — this round should bring 40.**

## The published blueprint

Networking concepts (23%)
Network implementation (20%)
Network operations (19%)
Network security (14%)
Network troubleshooting (24%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/network/
- objectives: null
- sampleQuestions: https://quiz.comptia.org/embed?type=popup

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-NET-PLUS-d1s1 — 1.1 The OSI reference model and how data moves   (domain: Networking concepts; 11 questions already)
- CT-NET-PLUS-d1s2 — 1.2 Network appliances, functions, topologies, media, and transceivers   (domain: Networking concepts; 16 questions already)
- CT-NET-PLUS-d1s3 — 1.3 Addressing, ports, protocols, and traffic types   (domain: Networking concepts; 11 questions already)
- CT-NET-PLUS-d1s4 — 1.4 Cloud, virtualization, and modern network environments   (domain: Networking concepts; 11 questions already)
- CT-NET-PLUS-d2s1 — 2.1 Routing technologies and address translation   (domain: Network implementation; 9 questions already)
- CT-NET-PLUS-d2s2 — 2.2 Switching technologies and VLANs   (domain: Network implementation; 9 questions already)
- CT-NET-PLUS-d2s3 — 2.3 Wireless devices and technologies   (domain: Network implementation; 9 questions already)
- CT-NET-PLUS-d2s4 — 2.4 Physical installations, cabling, power, and environment   (domain: Network implementation; 9 questions already)
- CT-NET-PLUS-d3s1 — 3.1 Documentation, asset inventory, and IP address management   (domain: Network operations; 9 questions already)
- CT-NET-PLUS-d3s2 — 3.2 Life-cycle, change, and configuration management   (domain: Network operations; 9 questions already)
- CT-NET-PLUS-d3s3 — 3.3 Network monitoring and disaster recovery   (domain: Network operations; 10 questions already)
- CT-NET-PLUS-d3s4 — 3.4 Network services, time, and access methods   (domain: Network operations; 10 questions already)
- CT-NET-PLUS-d4s1 — 4.1 Logical security, identity, and access control   (domain: Network security; 9 questions already)
- CT-NET-PLUS-d4s2 — 4.2 Security terminology, deception, compliance, and segmentation   (domain: Network security; 8 questions already)
- CT-NET-PLUS-d4s3 — 4.3 Attacks, threats, and defensive techniques   (domain: Network security; 8 questions already)
- CT-NET-PLUS-d5s1 — 5.1 The troubleshooting methodology   (domain: Network troubleshooting; 11 questions already)
- CT-NET-PLUS-d5s2 — 5.2 Cabling and physical interface issues   (domain: Network troubleshooting; 10 questions already)
- CT-NET-PLUS-d5s3 — 5.3 Network services issues   (domain: Network troubleshooting; 10 questions already)
- CT-NET-PLUS-d5s4 — 5.4 Performance issues and troubleshooting tools   (domain: Network troubleshooting; 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-NET-PLUS-d1s1: A patch lead in a comms room was found with its clip holding only one of the eight conductors. Users on that l
- CT-NET-PLUS-d1s1: A junior administrator is asked to explain which OSI layer a router uses when it chooses where a packet goes n
- CT-NET-PLUS-d1s1: A technician is tracing one HTTP request as it leaves a client and needs to describe the order in which header
- CT-NET-PLUS-d1s1: A support team must pick a transport protocol for a live voice call across a public link, where a retransmitte
- CT-NET-PLUS-d1s1: A vendor document describes a component that establishes, maintains and finally closes the conversation betwee
- CT-NET-PLUS-d1s1: A facilities team is asked which component on a network works entirely at Layer 1 of the OSI model, with no ad
- CT-NET-PLUS-d1s1: A traceroute to a remote host shows the time to live counter reaching zero at the third hop, and that router r
- CT-NET-PLUS-d1s1: A company replaces a legacy application that stored characters in one encoding with a new one that stores them
- CT-NET-PLUS-d1s1: A file must be copied reliably and in the right order from a server in one city to a server in another city ac
- CT-NET-PLUS-d1s1: A captured frame carries a destination MAC address, a source MAC address, an EtherType field and, further insi
- CT-NET-PLUS-d1s1: A technician is writing up what happens at the receiving host as a frame arrives and is passed up the stack to
- CT-NET-PLUS-d1s2: A security appliance is being chosen to sit beside the firewall at the branch. The team wants the device to st
- CT-NET-PLUS-d1s2: A hospital stores imaging studies that must appear to the servers as if they were locally attached disks, and 
- CT-NET-PLUS-d1s2: A web application is slow because every request reaches one busy server. The team wants a single address for c
- CT-NET-PLUS-d1s2: A data centre plans a switch fabric where every server sits one hop from every other server, so that adding se
- CT-NET-PLUS-d1s2: A campus network replaces a flat switched floor with a central pair of switches that route between the VLANs, 
- CT-NET-PLUS-d1s2: A designer is drawing a large campus that separates the fast core links, the aggregation of building routes an
- CT-NET-PLUS-d1s2: Customers in three countries report that a web page takes four seconds to appear, while a colleague on the sam
- CT-NET-PLUS-d1s2: A congested link starts dropping the traffic of a live video call while bulk file transfers continue. Which fu
- CT-NET-PLUS-d1s2: A pair of routers is misconfigured and sends packets back and forth to each other in a loop. Which field in th
- CT-NET-PLUS-d1s2: A build-out for a branch office needs a router, a firewall and a wireless controller, and the budget rules out
- CT-NET-PLUS-d1s2: A manager asks which two items on the CompTIA Domain 1 list are functions that run across the infrastructure r
- CT-NET-PLUS-d1s2: A branch office wants the router, the firewall and the wireless controller delivered as software rather than a
- CT-NET-PLUS-d1s2: A building has a switch room 400 metres from a new server closet, and the link must carry 10 gigabits over fib
- CT-NET-PLUS-d1s2: A new high bandwidth uplink needs a transceiver that carries four channels, and the vendor supplies it only in
- CT-NET-PLUS-d1s2: A contractor is labelling a patch cabinet and has to match four connectors to the four jobs in the room. Which
- CT-NET-PLUS-d1s2: A cabling contractor is told to run the horizontal cabling above a suspended ceiling, where the space is treat
- CT-NET-PLUS-d1s3: A designer is given one 192.168.0.0/16 block and must carve it up for a data centre, a branch office and a sma
- CT-NET-PLUS-d1s3: A user opens a network settings page and finds that the workstation has taken the address 169.254.44.19 by its
- CT-NET-PLUS-d1s3: A developer needs to confirm that the TCP/IP stack on a laptop is working before she goes on to blame the netw
- CT-NET-PLUS-d1s3: An engineer is told a subnet must be set aside for live video sent to a group of receivers that join and leave
- CT-NET-PLUS-d1s3: A site needs its public-facing services to answer from whichever of four data centres happens to be closest to
- CT-NET-PLUS-d1s3: A firewall rule must let administrators reach the switch for management. The engineers confirm the switch offe
- CT-NET-PLUS-d1s3: A new laptop on the wired network has no address, and the engineer finds that the DHCP server itself is workin
- CT-NET-PLUS-d1s3: A company with sites in four countries has been given one 10.0.0.0/8 allocation and must give the data centre 
- CT-NET-PLUS-d1s3: A lab router needs to reach a server whose address it cannot resolve to a local MAC address, and the engineer 
- CT-NET-PLUS-d1s3: A diagram must show traffic that reaches every device on the local segment, and a second diagram must show tra
- CT-NET-PLUS-d1s3: Two identical private addresses, 192.168.8.20, appear in the router tables of two different branch offices, an
- CT-NET-PLUS-d1s4: A retailer wants a web front end it can deploy without managing any servers of its own, while the point of sal
- CT-NET-PLUS-d1s4: A rules review finds that some instances in the public web subnet can reach the database subnet even though th
- CT-NET-PLUS-d1s4: Application instances in a private subnet need to download updates from the internet, but the plan states that
- CT-NET-PLUS-d1s4: A company must reach its cloud provider over a link that does not cross the public internet, because the traff
- CT-NET-PLUS-d1s4: A reviewer asks which four properties CompTIA gives for software-defined wide area networking in the published
- CT-NET-PLUS-d1s4: Two data centres must behave as one Layer 2 segment for a set of servers, but the link between them is routed 
- CT-NET-PLUS-d1s4: A security architect says that no user should be trusted simply because they are inside the office network, an
- CT-NET-PLUS-d1s4: A network team writes the configurations of every firewall and switch as files in a repository with branches a
- CT-NET-PLUS-d1s4: A branch office runs IPv4 only, but its users must reach a service that is published on IPv6 addresses only. W
- CT-NET-PLUS-d1s4: An application team wants a platform to deploy onto where the provider runs the operating system and the team 
- CT-NET-PLUS-d1s4: A platform serves several hundred separate customers from the same hardware, and each customer sees only their
- CT-NET-PLUS-d2s1: A small branch has three routers in a fixed line, and the administrator wants no protocol overhead and no chan
- CT-NET-PLUS-d2s1: A company runs its own network and must exchange routes with a carrier that operates a separate network under 
- CT-NET-PLUS-d2s1: A router knows a destination by two routes: one learned as 10.20.0.0/16 from a dynamic protocol, and one more 
- CT-NET-PLUS-d2s1: An office of fifty devices shares one public address at the branch router, and each session has to be told apa
- CT-NET-PLUS-d2s1: A supplier needs to reach one particular server inside the branch, and the branch has a single public address 
- CT-NET-PLUS-d2s1: Two routers sit side by side in a branch and the hosts are told to use one gateway address. The first router f
- CT-NET-PLUS-d2s1: One physical link between a branch router and a switch carries traffic for three separate VLANs, and the route
- CT-NET-PLUS-d2s1: A first hop redundancy protocol is being planned for a branch with two routers, and the design notes have to s
- CT-NET-PLUS-d2s1: A branch office behind a single public circuit needs its fifty internal devices to reach the internet, and the
- CT-NET-PLUS-d2s2: A printer is connected to a switch and needs its own VLAN, while a second switch carries traffic for four VLAN
- CT-NET-PLUS-d2s2: A reviewer asks why the network team changed the native VLAN on a trunk away from the user VLAN to one that ca
- CT-NET-PLUS-d2s2: Four switches are joined in a ring and a broadcast storm begins as soon as the last cable is connected. Which 
- CT-NET-PLUS-d2s2: A link fails in a campus and the network takes several minutes to settle before traffic flows again. A second 
- CT-NET-PLUS-d2s2: A storage link between two managed appliances is given a larger maximum transmission unit, but the appliance o
- CT-NET-PLUS-d2s2: A switch port is set to full duplex and the device at the other end is set to half duplex on the same link. Wh
- CT-NET-PLUS-d2s2: Four cables run between two switches that carry the same traffic, and the team wants one logical link that kee
- CT-NET-PLUS-d2s2: A desk phone and a laptop are both connected to the same switch port in an office where only one cable is avai
- CT-NET-PLUS-d2s2: A network designer is asked to confirm two properties of a VLAN on a switched network in a new office. The ans
- CT-NET-PLUS-d2s3: A site plan for a busy office needs three access points in the 2.4 GHz band, and the engineer knows the other 
- CT-NET-PLUS-d2s3: A warehouse has a steel frame, the 2.4 GHz band in the building is already busy, and the handhelds still need 
- CT-NET-PLUS-d2s3: A security review of a small office network finds that every device shares one wireless secret, and that secre
- CT-NET-PLUS-d2s3: A warehouse corridor needs coverage for thirty metres, and the client devices are all mounted along one side o
- CT-NET-PLUS-d2s3: A company has twenty access points that all need the same SSID, the same channels and the same guest policy, a
- CT-NET-PLUS-d2s3: Visitors in an office need internet access but must not reach the internal file servers, and a sign-in page sh
- CT-NET-PLUS-d2s3: A band steering policy is being written for a busy office, and the objective also names the 802.11h amendment.
- CT-NET-PLUS-d2s3: A designer has to name two of the wireless network types that appear in the objective, and the answer has to b
- CT-NET-PLUS-d2s3: A user asks why the name of a wireless network is not the same as the identifier attached to a single access p
- CT-NET-PLUS-d2s4: A building has one main room for the network and a small room on each floor for the local switches. What are t
- CT-NET-PLUS-d2s4: A technician has to choose the panel where the fibre run from the floor to the basement will terminate, and th
- CT-NET-PLUS-d2s4: A comms room has a mains failure and the switches drop within a second. The racks have plenty of sockets, so w
- CT-NET-PLUS-d2s4: A comms room is in a hot climate, and the equipment is failing intermittently in the afternoon. Which TWO envi
- CT-NET-PLUS-d2s4: A new rack is being installed and the switches are mounted with their port side facing the cold aisle. Which a
- CT-NET-PLUS-d2s4: A comms room in a building with a public corridor outside it holds the switches and the patch panels for the f
- CT-NET-PLUS-d2s4: A designer is writing the power section of a comms room handover and has to name two things that belong in it 
- CT-NET-PLUS-d2s4: A company has installed a new floor and wants every desk outlet to reach the switches on that floor without ru
- CT-NET-PLUS-d2s4: A reviewer is checking a comms room design and finds that the rack size was chosen after the equipment was ord
- CT-NET-PLUS-d3s1: A new engineer arrives on their first day and needs to know which cable runs to which patch panel port in the 
- CT-NET-PLUS-d3s1: A network diagram has to be drawn for a new site, and the reader needs to see which addresses are in which seg
- CT-NET-PLUS-d3s1: A manager asks what the organisation owns on the network, what the licences cost each year, and which items ar
- CT-NET-PLUS-d3s1: Two engineers in different offices each allocate 10.20.30.50 to a server, and the result is an address conflic
- CT-NET-PLUS-d3s1: A new wireless access point is planned for a corner of a warehouse, and the team has no idea how many access p
- CT-NET-PLUS-d3s1: A customer asks what the provider has committed to for a leased circuit, including the hours it is supported a
- CT-NET-PLUS-d3s1: An auditor asks what the organisation owns on the network and what it has been promised for the services it bu
- CT-NET-PLUS-d3s1: A network diagram has to be produced for a site where the switches are in two racks and the routing is between
- CT-NET-PLUS-d3s1: A support contract is being written for a managed circuit, and the writer needs to state what the customer may
- CT-NET-PLUS-d3s2: A switch in the estate is still on sale by its vendor, but the vendor stopped providing firmware for it two ye
- CT-NET-PLUS-d3s2: A vendor releases a fix for a hole that lets a remote attacker into a switch, and separately fixes a defect th
- CT-NET-PLUS-d3s2: A switch is taken out of service and its address is later given to a new server, which then fails intermittent
- CT-NET-PLUS-d3s2: A firewall rule is needed for a new application, and the engineer is asked to add it directly because the chan
- CT-NET-PLUS-d3s2: A junior engineer notices that a switch is running a configuration that nobody can account for, and that it st
- CT-NET-PLUS-d3s2: A replacement switch arrives for a failed device, and the engineer wants it working exactly as the old one did
- CT-NET-PLUS-d3s2: A router is rebuilt after a hardware failure, and the engineer must put the same settings back on it exactly a
- CT-NET-PLUS-d3s2: A customer asks what the difference is between the point at which a vendor stops selling a product and the poi
- CT-NET-PLUS-d3s2: An organisation is deciding which of its network devices to replace first, and the deciding factor is the risk
- CT-NET-PLUS-d3s3: A branch router raises a trap the moment a link goes down, and the central console shows it within seconds. Ho
- CT-NET-PLUS-d3s3: A security officer is worried that the management traffic between the console and the switches can be read on 
- CT-NET-PLUS-d3s3: An engineer suspects a fault on one direction of a WAN link and needs to see exactly what is on the wire at th
- CT-NET-PLUS-d3s3: A team has the normal interface counters for a link and now wants to be told when a reading departs from them.
- CT-NET-PLUS-d3s3: A security team is buried in authentication failures from one address across many devices and cannot see the p
- CT-NET-PLUS-d3s3: An online ordering service may lose up to fifteen minutes of orders in a failure, and the business wants it ba
- CT-NET-PLUS-d3s3: A company wants a second site that can take over within a couple of hours, and the budget does not stretch to 
- CT-NET-PLUS-d3s3: A disaster recovery plan is reviewed in a meeting, with the team walking through the steps and their roles on 
- CT-NET-PLUS-d3s3: A reviewer checks a recovery plan and finds that the team has never restored the service from a backup. Which 
- CT-NET-PLUS-d3s3: A company runs two data centres and has decided that both should carry live traffic so neither is left idle. W
- CT-NET-PLUS-d3s4: A user opens the network settings on a new laptop and the address, the gateway and the name servers have all a
- CT-NET-PLUS-d3s4: A printer must keep the same address on every network it is attached to, and a second device must never be giv
- CT-NET-PLUS-d3s4: A client on a user subnet cannot be given an address, and the DHCP server on the server subnet is working corr
- CT-NET-PLUS-d3s4: A security reviewer asks which record type says where mail for a domain should be delivered, and which one is 
- CT-NET-PLUS-d3s4: A reverse lookup on a mail server turns an address into a hostname, and a forward lookup turns a hostname into
- CT-NET-PLUS-d3s4: A laboratory needs its measurements to agree with each other to within a fraction of a millisecond, while the 
- CT-NET-PLUS-d3s4: Remote staff complain that traffic to the corporate network is slow over their home connections. Which change 
- CT-NET-PLUS-d3s4: A switch in a remote branch has lost its configuration and its management address, so the network team cannot 
- CT-NET-PLUS-d3s4: A security policy says administrators must not connect straight to the network devices from outside the office
- CT-NET-PLUS-d3s4: A developer adds an entry to a hosts file so that a test name resolves to a lab address, and one client on the
- CT-NET-PLUS-d4s1: A user signs in to the accounting system with a password and a code from a phone, and the session is then prot
- CT-NET-PLUS-d4s1: A security officer explains that a user has proved who they are and is now being refused access to a folder th
- CT-NET-PLUS-d4s1: A wireless access point has to check the credentials of every joining client, and the credentials have to be c
- CT-NET-PLUS-d4s1: An administrator needs a protocol that will let a user sign in to several separate web applications with one a
- CT-NET-PLUS-d4s1: A company issues its own certificate to an internal service and configures the clients to trust that certifica
- CT-NET-PLUS-d4s1: A junior administrator is given rights to read the monitoring dashboards and nothing else, and the manager exp
- CT-NET-PLUS-d4s1: A laptop is stolen from a car, and the hard disk on it turns out to hold the customer database. Which protecti
- CT-NET-PLUS-d4s1: A one-time code is sent to a phone and the user has thirty seconds to type it in before it expires. Why does t
- CT-NET-PLUS-d4s1: A physical security review walks the comms room and notes that the door has no lock and that nobody would know
- CT-NET-PLUS-d4s2: A firewall is running a service with a known weakness, an attacker on the internet is looking for exactly that
- CT-NET-PLUS-d4s2: A ransomware attack encrypts every file on a file server and then demands payment for the key to unlock them. 
- CT-NET-PLUS-d4s2: A security team publishes a file server on the internal network whose name suggests it holds the design drawin
- CT-NET-PLUS-d4s2: A retailer copies its customer database to a cheaper region abroad to save money, and a regulator later asks a
- CT-NET-PLUS-d4s2: A company takes card payments and stores the numbers in a database that a support contractor can query. Which 
- CT-NET-PLUS-d4s2: A factory runs a control system that schedules the robotic arms, and the operating system on it was written in
- CT-NET-PLUS-d4s2: A security briefing asks what a honeypot is for and what a honeynet adds to it, and the team has to write the 
- CT-NET-PLUS-d4s2: A company has a design office with laptops, a warehouse with sensors, a visitor area and a plant that runs the
- CT-NET-PLUS-d4s3: An attacker answers the address resolution request from a host with its own hardware address, so the host now 
- CT-NET-PLUS-d4s3: A second access point is installed in a car park with the same network name as the one in the building, and th
- CT-NET-PLUS-d4s3: A company wants the devices in the clinical area of a hospital to be checked before they are allowed to carry 
- CT-NET-PLUS-d4s3: Public web servers have to be reachable from the internet, but the internal file servers must not be reachable
- CT-NET-PLUS-d4s3: An attacker gets a device onto a trunk and sends frames tagged with the native VLAN, which is the one that car
- CT-NET-PLUS-d4s3: Someone is going through the office rubbish looking for a password that an employee wrote on a slip of paper, 
- CT-NET-PLUS-d4s3: An attacker places a router between a client and the server it believes it is talking to, and relays the traff
- CT-NET-PLUS-d4s3: A switch is given so many unknown source addresses that it can no longer learn where the devices are, and it s
- CT-NET-PLUS-d5s1: A user reports that a workstation cannot reach the file server, and the technician immediately replaces a netw
- CT-NET-PLUS-d5s1: The symptom does not say which layer the fault is on, and the technician wants the shortest path to finding it
- CT-NET-PLUS-d5s1: A technician has a theory about why a printer will not respond, and the test of that theory shows the printer 
- CT-NET-PLUS-d5s1: A firewall rule has to be changed on a live network, and the change might affect the other two firewalls in th
- CT-NET-PLUS-d5s1: A technician has replaced a faulty cable and the one device now works, and the objective says that the system 
- CT-NET-PLUS-d5s1: A user says the network is slow and the technician learns that a second fault appeared while the first one was
- CT-NET-PLUS-d5s1: A job is being written up at the end of a fault, and the manager wants the record to be useful to the next per
- CT-NET-PLUS-d5s1: A technician has the permissions, the tools and the authority to fix a fault, and the cause is not yet known. 
- CT-NET-PLUS-d5s1: A user reports that the internet is slow at one desk and fine everywhere else, and the technician asks the use
- CT-NET-PLUS-d5s1: A junior technician believes the fault is in the switch and is about to replace it, and the manager asks which
- CT-NET-PLUS-d5s1: A technician has the fix, the access and the approval, and applies the change on a live network. Which TWO thi
- CT-NET-PLUS-d5s2: A link is up and the users on it report that large file transfers fail part of the way through, and the interf
- CT-NET-PLUS-d5s2: A technician is told the link is intermittent rather than completely down, and that it fails when a particular
- CT-NET-PLUS-d5s2: An interface shows a rising count of frames that arrived shorter than the minimum allowed, and a separate coun
- CT-NET-PLUS-d5s2: A switch port is not carrying traffic, and the status shows that the switch shut it itself off after repeated 
- CT-NET-PLUS-d5s2: A new camera is powered from a switch port, and the port reports an error and the link stays down. The camera 
- CT-NET-PLUS-d5s2: A fibre uplink between two sites will not come up, and the technician finds that a single-mode patch lead has 
- CT-NET-PLUS-d5s2: A technician finds that a run has been replaced with a longer lead of a lower category and the link now report
- CT-NET-PLUS-d5s2: An engineer is choosing a cable for a run through a machine shop where a large motor sits next to the tray, an
- CT-NET-PLUS-d5s2: A link carries data and power on the same cable, and the port has just been asked to power more devices than t
- CT-NET-PLUS-d5s2: A technician replaces a faulty lead and the link works, but the switch still shows a rising count of dropped f
- CT-NET-PLUS-d5s3: After a new cable was added between two switches, the whole segment became unusable and the broadcast traffic 
- CT-NET-PLUS-d5s3: A technician wants to make a particular switch the root of the spanning tree rather than the one that holds it
- CT-NET-PLUS-d5s3: A host on a switch port can reach the other machines in its own virtual LAN but not the file server, and the p
- CT-NET-PLUS-d5s3: A branch router has the connected route for its own segment and nothing else in the routing table, so the host
- CT-NET-PLUS-d5s3: A newly installed host cannot be configured, and the address server reports that it has no addresses left to g
- CT-NET-PLUS-d5s3: A workstation can reach the machines on its own segment but not the server on the next one, and the address, t
- CT-NET-PLUS-d5s3: A printer on a switch segment is intermittent, and the address table on the switch shows its address moving be
- CT-NET-PLUS-d5s3: A rule was added to the access control list on an interface, and now a specific flow is refused while every ot
- CT-NET-PLUS-d5s3: A client on a branch subnet can reach its own gateway but no further, and the mask on the client is 255.255.25
- CT-NET-PLUS-d5s3: A traceroute from a branch stops at the first hop every time, and the local hosts on the branch can all reach 
- CT-NET-PLUS-d5s4: A file server is fast in the morning and slow in the afternoon, and the switch port shows a rising count of dr
- CT-NET-PLUS-d5s4: A voice call on a leased circuit is clear for most of the day and then breaks up for a few minutes each hour. 
- CT-NET-PLUS-d5s4: A wireless client reports that the connection is fine in the morning and unusable in the afternoon, and the an
- CT-NET-PLUS-d5s4: A technician needs the frames on a link so that they can be read in a protocol analyzer, without putting the a
- CT-NET-PLUS-d5s4: A user reports that a web page will not load, and the technician needs to find out whether the name resolves t
- CT-NET-PLUS-d5s4: A technician has to find which of forty cables in a bundle goes to a particular desk, and nobody knows the cab
- CT-NET-PLUS-d5s4: A technician has to confirm that a run is wired to the standard, and that the transmit and receive pairs are i
- CT-NET-PLUS-d5s4: A support engineer needs to see which hardware addresses a switch has learned and which port each one is on, t
- CT-NET-PLUS-d5s4: A technician has to see what the device is actually running rather than what was saved to the startup configur
- CT-NET-PLUS-d5s4: A manager asks what the difference is between the bandwidth of a link and the throughput it actually delivers 
- CT-NET-PLUS-d5s4: A site has a wireless client that keeps dropping off, and the client works when it is moved next to an access 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
