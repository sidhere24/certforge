# CT-A-PLUS — CompTIA A+ (220-1201 Core 1 and 220-1202 Core 2)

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

- **Exam code:** CT-A-PLUS
- **Course slug:** comptia-a-plus
- **Examining body:** CompTIA
- **The bank has 192 questions. The floor is 300, so it needs 108 more — this round should bring 40.**

## The published blueprint

Mobile Devices (13%)
Networking (23%)
Hardware (25%)
Virtualization and Cloud Computing (11%)
Hardware and Network Troubleshooting (28%)
Operating Systems (28%)
Security (28%)
Software Troubleshooting (23%)
Operational Procedures (21%)

## Where the facts come from

- certificationPage: https://www.comptia.org/en-us/certifications/a/core-1-and-2-v15/
- core1Objectives: https://assets.ctfassets.net/82ripq7fjls2/1oSdlyujpaX3GrM0rir6Ge/91afb2be72785281e8fb4c0d9a70c6f4/CompTIA-A-220-1201-Exam-Objectives-3.0.pdf
- core2Objectives: https://assets.ctfassets.net/82ripq7fjls2/6I8WL66IBa1AUovioDGrnM/f74a7eca336fd4e4c8e723a1f893086d/CompTIA-A-220-1202-Exam-Objectives-3.0.pdf

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-A-PLUS-d1s1 — 1.1 Mobile device hardware and safe component replacement   (domain: A+ Core 1 - Domain 1.0: Mobile Devices; 6 questions already)
- CT-A-PLUS-d1s2 — 1.2 Mobile device accessories and connection methods   (domain: A+ Core 1 - Domain 1.0: Mobile Devices; 6 questions already)
- CT-A-PLUS-d1s3 — 1.3 Mobile device networks, location services and synchronization   (domain: A+ Core 1 - Domain 1.0: Mobile Devices; 6 questions already)
- CT-A-PLUS-d1s4 — 1.4 Mobile device hardening, management and policy   (domain: A+ Core 1 - Domain 1.0: Mobile Devices; 6 questions already)
- CT-A-PLUS-d2s1 — 2.1 Protocols, ports and the difference between TCP and UDP   (domain: A+ Core 1 - Domain 2.0: Networking; 9 questions already)
- CT-A-PLUS-d2s2 — 2.2 Network services, addressing and name resolution   (domain: A+ Core 1 - Domain 2.0: Networking; 8 questions already)
- CT-A-PLUS-d2s3 — 2.3 Network devices, segmentation and wireless standards   (domain: A+ Core 1 - Domain 2.0: Networking; 8 questions already)
- CT-A-PLUS-d2s4 — 2.4 Network types, connection types and the technician toolkit   (domain: A+ Core 1 - Domain 2.0: Networking; 5 questions already)
- CT-A-PLUS-d3s1 — 3.1 Motherboards, processors and memory   (domain: A+ Core 1 - Domain 3.0: Hardware; 9 questions already)
- CT-A-PLUS-d3s2 — 3.2 Storage devices and RAID   (domain: A+ Core 1 - Domain 3.0: Hardware; 5 questions already)
- CT-A-PLUS-d3s3 — 3.3 Power supplies, cooling and firmware settings   (domain: A+ Core 1 - Domain 3.0: Hardware; 6 questions already)
- CT-A-PLUS-d3s4 — 3.4 Displays, video adapters and printers   (domain: A+ Core 1 - Domain 3.0: Hardware; 5 questions already)
- CT-A-PLUS-d4s1 — 4.1 Virtual machines, hypervisors and containers   (domain: A+ Core 1 - Domain 4.0: Virtualization and Cloud Computing; 3 questions already)
- CT-A-PLUS-d4s2 — 4.2 Desktop virtualization and the requirements of virtualisation   (domain: A+ Core 1 - Domain 4.0: Virtualization and Cloud Computing; 3 questions already)
- CT-A-PLUS-d4s3 — 4.3 Cloud service models and deployment models   (domain: A+ Core 1 - Domain 4.0: Virtualization and Cloud Computing; 5 questions already)
- CT-A-PLUS-d4s4 — 4.4 Cloud characteristics and what the customer is still responsible for   (domain: A+ Core 1 - Domain 4.0: Virtualization and Cloud Computing; 2 questions already)
- CT-A-PLUS-d5s1 — 5.1 Diagnosing the hardware and the network fault   (domain: A+ Core 1 - Domain 5.0: Hardware and Network Troubleshooting; 10 questions already)
- CT-A-PLUS-d5s2 — 5.2 Storage, display and power faults   (domain: A+ Core 1 - Domain 5.0: Hardware and Network Troubleshooting; 6 questions already)
- CT-A-PLUS-d5s3 — 5.3 Network and printer faults   (domain: A+ Core 1 - Domain 5.0: Hardware and Network Troubleshooting; 6 questions already)
- CT-A-PLUS-d6s1 — 6.1 The operating systems the technician supports   (domain: A+ Core 2 - Domain 1.0: Operating Systems; 10 questions already)
- CT-A-PLUS-d6s2 — 6.2 Installing, upgrading and driving Windows from the command line   (domain: A+ Core 2 - Domain 1.0: Operating Systems; 7 questions already)
- CT-A-PLUS-d6s3 — 6.3 macOS and Linux: the tools the technician uses   (domain: A+ Core 2 - Domain 1.0: Operating Systems; 7 questions already)
- CT-A-PLUS-d7s1 — 7.1 Security controls, wireless protection and the malware that arrives by email   (domain: A+ Core 2 - Domain 2.0: Security; 8 questions already)
- CT-A-PLUS-d7s2 — 7.2 Encryption, Active Directory, permissions and hardening   (domain: A+ Core 2 - Domain 2.0: Security; 6 questions already)
- CT-A-PLUS-d7s3 — 7.3 Social engineering, threats and removing malware   (domain: A+ Core 2 - Domain 2.0: Security; 6 questions already)
- CT-A-PLUS-d8s1 — 8.1 Software faults, mobile faults and the security faults that reach the desk   (domain: A+ Core 2 - Domain 3.0: Software Troubleshooting; 8 questions already)
- CT-A-PLUS-d8s2 — 8.2 The troubleshooting process, from the ticket to the paperwork   (domain: A+ Core 2 - Domain 3.0: Software Troubleshooting; 6 questions already)
- CT-A-PLUS-d9s1 — 9.1 Documentation, change management, backups and the safety of the bench   (domain: A+ Core 2 - Domain 4.0: Operational Procedures; 8 questions already)
- CT-A-PLUS-d9s2 — 9.2 Remote access, scripting and the paperwork that licenses it   (domain: A+ Core 2 - Domain 4.0: Operational Procedures; 6 questions already)
- CT-A-PLUS-d9s3 — 9.3 Safety, the environment and the customer in front of you   (domain: A+ Core 2 - Domain 4.0: Operational Procedures; 6 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-A-PLUS-d1s1: A repair shop is opening a tablet that came from another vendor with a swollen battery. The review board wants
- CT-A-PLUS-d1s1: A clinic buys docking stations so a staff member can dock a tablet once and reach the keyboard, mouse, display
- CT-A-PLUS-d1s1: A hospital enrols its own tablets with a management service and keeps the staff data inside a managed containe
- CT-A-PLUS-d1s1: A finance team buys phones for staff and lets each person keep the device outside work hours. The audit of the
- CT-A-PLUS-d1s1: A contractor loses a company tablet that holds customer records, and the device must be made useless to anyone
- CT-A-PLUS-d1s1: A pharmacy tablet arrives with a display that no longer sits flat in the case, and the technician can see the 
- CT-A-PLUS-d1s2: A courier firm buys a USB-C lead for its depot tablets. It charges every device in the building, but the depot
- CT-A-PLUS-d1s2: A first-time tablet user is told to pair a Bluetooth headset and asks which step actually confirms the link. T
- CT-A-PLUS-d1s2: A museum visitor taps an entry pass against a reader at the gate and the turnstile opens. The visitor has neve
- CT-A-PLUS-d1s2: A finance manager wants a portable that runs two external displays, charges over the desk and reaches the offi
- CT-A-PLUS-d1s2: A field service engineer uses a tablet to write up a job while wearing gloves and needs a pen-like input metho
- CT-A-PLUS-d1s2: A delivery driver turns on the hotspot on the company phone so a tablet in the cab can reach the depot system.
- CT-A-PLUS-d1s3: A regional bank issues phones to its field staff. The change window closes on Friday and the customer has been
- CT-A-PLUS-d1s3: A nurse switches on airplane mode before boarding and her tablet drops off the hospital wireless network as we
- CT-A-PLUS-d1s3: A distribution centre runs its scanners on wireless. They work in the open aisles but fail repeatedly beside t
- CT-A-PLUS-d1s3: An engineer standing between tall metal shelves still gets an accurate position fix on a handheld. The inciden
- CT-A-PLUS-d1s3: A council hands out work phones and its policy says the office mailbox must stay available after a device is l
- CT-A-PLUS-d1s3: A user replaces the subscriber card in a work phone and the handset joins the network, but the office mail app
- CT-A-PLUS-d1s4: A hospital policy allows staff to use their own phones for the clinical system but the employer wants the work
- CT-A-PLUS-d1s4: A retailer wants the shop floor tablets to run antivirus, to filter the content the staff browser reaches, and
- CT-A-PLUS-d1s4: A new policy says a work phone must ask for a passcode after five minutes of inactivity and must refuse the el
- CT-A-PLUS-d1s4: A consultancy requires that a device can be wiped when it leaves the staff member who holds it. The requiremen
- CT-A-PLUS-d1s4: A help desk ticket says a tablet asks for a passcode after a minute even though the user says they never lock 
- CT-A-PLUS-d1s4: A training company tells staff to install their own antivirus on their work phones instead of letting the mana
- CT-A-PLUS-d2s1: A support desk is asked why a warehouse scanner cannot post readings to the server. The rule on the firewall a
- CT-A-PLUS-d2s1: A clinic wants to replace the plain web page its booking system uses with a version that protects patient deta
- CT-A-PLUS-d2s1: A customer asks the technician to open a single rule that lets the office reach the file server. The technicia
- CT-A-PLUS-d2s1: A logistics firm runs live video of its loading bay over its own network and needs the picture to stay in step
- CT-A-PLUS-d2s1: An engineer is asked which protocol a client uses to ask a server for a mail message and receive it over an en
- CT-A-PLUS-d2s1: A company replaces an old switch with a new one and the management application can no longer log in to configu
- CT-A-PLUS-d2s1: A technician is asked to explain to a customer why one web page is protected and another on the same server is
- CT-A-PLUS-d2s1: A help desk call is about a scanner that can ping the server address but cannot reach the application port. Th
- CT-A-PLUS-d2s1: A technician has to connect a workstation to the office switch and has to give it a name that the network can 
- CT-A-PLUS-d2s2: A company moves its mail to a hosted provider. The provider asks for a record that proves the company controls
- CT-A-PLUS-d2s2: A customer reports that some machines on one floor can reach the file server and others cannot. The technician
- CT-A-PLUS-d2s2: A support engineer is asked how a client finds the print server when it knows only the name. The company has d
- CT-A-PLUS-d2s2: An administrator wants two web servers to share one hostname so that a single name can go to either of them. T
- CT-A-PLUS-d2s2: A customer opens a ticket that all users can browse the internet but no user can print, and the technician fin
- CT-A-PLUS-d2s2: An administrator wants a server to keep the same address forever so that other systems can find it, and wants 
- CT-A-PLUS-d2s2: A security review finds that the certificate on an internal server is rejected by clients, and the technician 
- CT-A-PLUS-d2s2: A company replaces a single web server with four behind one name, and the technician is told the traffic must 
- CT-A-PLUS-d2s3: A clinic installs a guest wireless network in the waiting room and wants guest devices kept away from the clin
- CT-A-PLUS-d2s3: A technician needs to connect an access point in a ceiling void with no nearby power socket. The company has d
- CT-A-PLUS-d2s3: A customer reports that the wireless in the far corner of a building is unreliable, and the technician finds s
- CT-A-PLUS-d2s3: A support engineer is asked which device decides the path that traffic takes between the office network and th
- CT-A-PLUS-d2s3: A company wants two sites to see each other as if they were on one network, and the traffic between them cross
- CT-A-PLUS-d2s3: A technician is asked why the office switch cannot carry the wireless traffic that the design calls for. The t
- CT-A-PLUS-d2s3: A technician needs to terminate a run of twisted pair cable into a patch panel and wants the job to look right
- CT-A-PLUS-d2s3: A manufacturer ships a router with a small unit that converts the carrier signal into something the office net
- CT-A-PLUS-d2s4: A charity moves into a building with no telephone or television cabling and asks what internet connection is p
- CT-A-PLUS-d2s4: A technician must terminate a permanent cable run into a patch panel and then prove the result is correct. The
- CT-A-PLUS-d2s4: A customer wants to watch the traffic on a busy link for a week without taking the service offline. The custom
- CT-A-PLUS-d2s4: A support engineer is asked which network type covers two company sites in different cities, and which one cov
- CT-A-PLUS-d2s4: A technician is told that a wall box holds forty unidentified patch leads and one of them must go to a particu
- CT-A-PLUS-d3s1: A technician is building a workstation and has a processor, a board and two memory modules on the bench. The c
- CT-A-PLUS-d3s1: A customer buys two memory modules of 8 gigabytes and 16 gigabytes for a board that supports dual channel, and
- CT-A-PLUS-d3s1: A file server must keep running through a night of heavy file traffic without losing data to a memory error. T
- CT-A-PLUS-d3s1: A memory module will not seat in the slot even though the technician is sure it is the right type. The inciden
- CT-A-PLUS-d3s1: A technician is choosing a board for a new small form factor machine and the case is limited. The customer has
- CT-A-PLUS-d3s1: A workstation is assembled and the processor runs at its full speed for a minute and then slows down, with the
- CT-A-PLUS-d3s1: A technician is building a workstation and has to choose the memory and the board. The team has to write the d
- CT-A-PLUS-d3s1: A workstation is slow to start and the technician suspects the memory. The environment is a customer site and 
- CT-A-PLUS-d3s1: A processor runs hot and the clock drops under load. The audit of the estate raised this question last week. W
- CT-A-PLUS-d3s2: A clinic orders M.2 solid-state drives for a server and the drives arrive but will not show in the firmware. T
- CT-A-PLUS-d3s2: A finance team wants one volume from four drives that will keep working if a single drive dies, and they will 
- CT-A-PLUS-d3s2: A support engineer is asked why a RAID 1 array is not a backup for a small design studio. The incident review 
- CT-A-PLUS-d3s2: A technician finds a rising count of reallocated sectors on a hard disk in a file server and the drive still r
- CT-A-PLUS-d3s2: A customer wants the fastest possible array for a video editing workstation and does not care about losing a d
- CT-A-PLUS-d3s3: A technician is building a workstation with a power-hungry processor and a large video card, and the customer 
- CT-A-PLUS-d3s3: A hospital keeps its records server running through short power cuts and wants it to shut down cleanly rather 
- CT-A-PLUS-d3s3: A server has two power supplies and one of them fails during a busy trading day. The customer has asked for th
- CT-A-PLUS-d3s3: A machine has been slow under load for a week and the fan is running constantly. The policy for this estate sa
- CT-A-PLUS-d3s3: A company runs virtual machines on a new server and the hypervisor refuses to start, while the operating syste
- CT-A-PLUS-d3s3: A fleet manager wants the private keys on the laptops to be unreadable by the operating system, and the techni
- CT-A-PLUS-d3s4: A customer says the monitor shows a faint coloured patch in one corner that does not move when the picture cha
- CT-A-PLUS-d3s4: A design studio buys a machine and finds the drawing application is unusable, while the office work on the sam
- CT-A-PLUS-d3s4: A site office prints high volumes of invoices every month and complains about the cost per page. The policy fo
- CT-A-PLUS-d3s4: A laser printer produces pages that are getting fainter and show a repeating mark down the page. The team has 
- CT-A-PLUS-d3s4: A shop needs a device that prints a receipt as it is sold, and it has no intention of buying ink or toner. The
- CT-A-PLUS-d4s1: A training company wants the instructor laptops to run a supported system and a very old one at the same time,
- CT-A-PLUS-d4s1: A developer says a container is the same as a virtual machine but faster to start, and the team is planning to
- CT-A-PLUS-d4s1: A support team needs a system it can test malware on and destroy afterwards without touching the production ne
- CT-A-PLUS-d4s2: A design firm moves its workstations into a datacentre and staff keep a small box on the desk. The company has
- CT-A-PLUS-d4s2: A datacentre is full and the virtual desktops are slow. The technician finds several hundred snapshots left on
- CT-A-PLUS-d4s2: A company runs an old application that will not install on the current operating system, and the technician is
- CT-A-PLUS-d4s3: A retailer wants its own application moved to a cloud service where the provider runs the platform but it stil
- CT-A-PLUS-d4s3: A hospital keeps records that must stay under its own control, and a marketing team wants a public tool. The c
- CT-A-PLUS-d4s3: A company is moving an application into the provider datacentre and has to choose the service model. The polic
- CT-A-PLUS-d4s3: A school has to choose between running the student records on the premises and running them with a provider. T
- CT-A-PLUS-d4s3: A team has to decide how an application is packaged for the provider datacentre. The environment is a customer
- CT-A-PLUS-d4s4: A media firm finds its cloud bill doubled in the month of a big project and the customer is sure the provider 
- CT-A-PLUS-d4s4: A customer asks whether a public provider is responsible for the security of the guest operating system the cu
- CT-A-PLUS-d5s1: A desktop has power and the fans are running, but nothing appears on the monitor. The company has documented t
- CT-A-PLUS-d5s1: A technician suspects the power supply in a desktop. The incident review is due and the report has to carry th
- CT-A-PLUS-d5s1: A customer says the office printer prints blank pages and the technician has the printout in one hand. The cus
- CT-A-PLUS-d5s1: A technician has a network port that will not link, and a second port on the same switch that works. The polic
- CT-A-PLUS-d5s1: A server has three drives in a striped set and one has failed. The team has to write the deployment note befor
- CT-A-PLUS-d5s1: A phone has been left in a hot car and the screen is lifting at one corner. The environment is a customer site
- CT-A-PLUS-d5s1: A technician finishes a repair and the customer asks for a written summary. The audit of the estate raised thi
- CT-A-PLUS-d5s1: A machine used to boot and now stops at the firmware screen with no operating system found. The requirement ca
- CT-A-PLUS-d5s1: A customer reports that the wireless in one meeting room is unreliable while the rest of the building is fine.
- CT-A-PLUS-d5s1: A technician has changed a setting on a customer machine and is about to close the ticket. The design review b
- CT-A-PLUS-d5s2: Northwind Traders' file server has started clicking and the alarm panel is lit, and the technician must act. W
- CT-A-PLUS-d5s2: Contoso Health's desktop is running but the monitor says there is no signal. What does the objective point at.
- CT-A-PLUS-d5s2: Fabrikam Systems' laptop will not charge and the technician has the machine on the bench. What is the first ch
- CT-A-PLUS-d5s2: Woodgrove Bank's desktop keeps shutting itself down and there is a faint burning smell. What does the objectiv
- CT-A-PLUS-d5s2: Proseware's laptop display has a block of pixels that never light up. What does the objective call this and wh
- CT-A-PLUS-d5s2: Litware's desktop will not start and reports that it cannot find a bootable device. Which is the right first c
- CT-A-PLUS-d5s3: Northwind Traders' clinic access point keeps dropping the link and the tablets on it stutter. Where does the t
- CT-A-PLUS-d5s3: Fabrikam Systems' patch lead makes a switch port go up and down every few minutes. What does the objective cal
- CT-A-PLUS-d5s3: Contoso Health's reception printer reports a staple jam on every job with a stapler. What does the technician 
- CT-A-PLUS-d5s3: Woodgrove Bank's shared printer is used by three departments and the manager wants to know which department pr
- CT-A-PLUS-d5s3: Litware's technician is asked why a wired link feels slow and uneven rather than simply slow. What is that sym
- CT-A-PLUS-d5s3: Proseware's office network is fine but a single machine cannot join it. The technician has checked the cable a
- CT-A-PLUS-d6s1: A technician is asked to upgrade a workstation and the user is away for two days. The incident review is due a
- CT-A-PLUS-d6s1: A user wants the old Windows settings that the newer application has replaced. The customer has asked for the 
- CT-A-PLUS-d6s1: A technician has to find which of the running processes on a workstation is holding the memory. The policy for
- CT-A-PLUS-d6s1: A technician has to look at a file system on a Linux server and has to know which user owns a file. The team h
- CT-A-PLUS-d6s1: A company moves its office applications into the provider datacentre and the technician asks what has changed 
- CT-A-PLUS-d6s1: A technician is told a machine will not install the operating system and has to check the firmware first. The 
- CT-A-PLUS-d6s1: A workstation is to be rebuilt and the technician has to work out how the space is divided before the install.
- CT-A-PLUS-d6s1: A user asks why the same application behaves differently on two machines with the same version. The company wa
- CT-A-PLUS-d6s1: A technician has to show the size of the free space on a Windows volume and the partitions on the disk. The de
- CT-A-PLUS-d6s1: A company runs a training room where each machine has to be reset to a known state at the end of every day. Th
- CT-A-PLUS-d6s2: Litware's user cannot start Windows after an update and the files and applications still matter. Which install
- CT-A-PLUS-d6s2: Contoso Health's technician must install an operating system that meets a site standard of disk encryption and
- CT-A-PLUS-d6s2: Woodgrove Bank's technician must find out which name resolves to which address on a customer's server. Which c
- CT-A-PLUS-d6s2: Proseware's help desk has to route a fault through three office sites and find the hop that is dropping packet
- CT-A-PLUS-d6s2: Fabrikam Systems' technician must check a drive that reported errors and repair the file system. Which command
- CT-A-PLUS-d6s2: Contoso Health's administrator has to put the account lockout and password rules of the site in place on a wor
- CT-A-PLUS-d6s2: Litware's technician has to find out which Windows services are running and restart one that has stopped. Whic
- CT-A-PLUS-d6s3: Northwind Traders' studio Mac must stay on its own local accounts and share a drive with the three other Macs 
- CT-A-PLUS-d6s3: Contoso Health's build machine runs a Red Hat family Linux and the technician has to install a package. Which 
- CT-A-PLUS-d6s3: Fabrikam Systems' technician needs to run one command that must change a system setting, and the security poli
- CT-A-PLUS-d6s3: Proseware's technician needs to see which processes are running and which one is using the processor on a Linu
- CT-A-PLUS-d6s3: Litware's technician has to find every line in a configuration file that mentions a particular host name. Whic
- CT-A-PLUS-d6s3: Contoso Health's Mac must encrypt the contents of its disk so that a lost laptop cannot be read, and the techn
- CT-A-PLUS-d6s3: Woodgrove Bank's technician has to install a bespoke application on a Mac from a package the vendor supplied. 
- CT-A-PLUS-d7s1: A user reports that their machine is sending money to an address nobody in the business knows. The customer ha
- CT-A-PLUS-d7s1: A technician has to remove a piece of malware from a workstation and has to work in the right order. The polic
- CT-A-PLUS-d7s1: A company has to secure the wireless in a small office and the manager asks what to change. The team has to wr
- CT-A-PLUS-d7s1: A user is convinced that the message from the chief executive asking for a gift card is genuine. The environme
- CT-A-PLUS-d7s1: An office has a visitor at the desk of an employee who has gone to fetch a printout. The audit of the estate r
- CT-A-PLUS-d7s1: A user has to be given the least access that lets them do their job. The requirement came from the customer af
- CT-A-PLUS-d7s1: A technician is told the wireless access point in a branch office still has the password it shipped with. The 
- CT-A-PLUS-d7s1: A user has been warned about a website that poses as the bank. The design review board meets on Tuesday and th
- CT-A-PLUS-d7s2: Northwind Traders' technician must encrypt a USB drive that will carry client records off site and needs the d
- CT-A-PLUS-d7s2: Contoso Health's administrator shares a folder on a file server and the user complains that they can read it a
- CT-A-PLUS-d7s2: Woodgrove Bank's technician joins a new workstation to the domain and must set up the user's files so they fol
- CT-A-PLUS-d7s2: Fabrikam Systems' policy says a user must not be able to change a system setting they have no business changin
- CT-A-PLUS-d7s2: Proseware's technician is hardening a laptop before it goes back to the user and has to apply the failed log-i
- CT-A-PLUS-d7s2: Litware's manager asks what the zero trust model changes about the office network. Which statement is accurate
- CT-A-PLUS-d7s3: Northwind Traders' user clicks a link in a text message that asks for a sign-in and the credential is stolen. 
- CT-A-PLUS-d7s3: Contoso Health's technician is asked to clean a machine that antivirus has flagged, and the client wants it re
- CT-A-PLUS-d7s3: Fabrikam Systems' security lead asks the difference between endpoint detection and antivirus. Which answer is 
- CT-A-PLUS-d7s3: Woodgrove Bank's help desk is told that a member of staff is leaving and has been copying customer files to a 
- CT-A-PLUS-d7s3: Litware's office user is asked to hold the door for a person carrying a box, and the person then tries a restr
- CT-A-PLUS-d7s3: Proseware's technician has been asked to explain to a user why the last step of a malware removal is a convers
- CT-A-PLUS-d8s1: A workstation boots to a blue screen that names a driver, and the machine did this after a hardware install. T
- CT-A-PLUS-d8s1: A user says an application will not start, and it worked the day before. The team has to write the deployment 
- CT-A-PLUS-d8s1: A customer phone will not charge and the technician finds the charging port is full of lint. The environment i
- CT-A-PLUS-d8s1: A ticket says the workstation is slow. The audit of the estate raised this question last week. Which TWO check
- CT-A-PLUS-d8s1: A user reports that a file they never created has appeared in the documents folder. The requirement came from 
- CT-A-PLUS-d8s1: A technician has to find out what has already been done to a machine before touching it. The company wants the
- CT-A-PLUS-d8s1: A user says a program takes a very long time to open. The design review board meets on Tuesday and this has to
- CT-A-PLUS-d8s1: A manager has lost a company phone and wants to be sure the data on it cannot be read. The customer noticed th
- CT-A-PLUS-d8s2: Northwind Traders' technician has fixed the browser that was redirecting searches and is about to close the ti
- CT-A-PLUS-d8s2: Contoso Health's technician believes the antivirus on a machine is misconfigured, and the process says to esta
- CT-A-PLUS-d8s2: Woodgrove Bank's technician has to make a change on a production server and the change management process is c
- CT-A-PLUS-d8s2: Fabrikam Systems' support desk has to know what a machine is supposed to do and who is responsible for it. Whi
- CT-A-PLUS-d8s2: Litware's technician is asked to write up the work done on a fault, so that the next person understands it. Wh
- CT-A-PLUS-d8s2: Proseware's change to a file server has been approved and is about to be carried out. Which set of details doe
- CT-A-PLUS-d9s1: A business says it can lose four hours of data and cannot be down for more than two hours. The team has to wri
- CT-A-PLUS-d9s1: A request has been raised to install new software on the servers and the manager asks what has to happen befor
- CT-A-PLUS-d9s1: A technician has to open a desktop and is about to remove the power supply. The audit of the estate raised thi
- CT-A-PLUS-d9s1: A customer complains that the backup of their file server is taking longer every week. The requirement came fr
- CT-A-PLUS-d9s1: A machine has been brought in from a cold van and the technician is about to power it on. The company wants th
- CT-A-PLUS-d9s1: A technician is asked to install a piece of software on a work machine that is not on the approved list. The d
- CT-A-PLUS-d9s1: A support manager asks where the answer to the recurring fault should be written down. The customer noticed th
- CT-A-PLUS-d9s1: A technician has replaced a battery and the customer asks what happened to the old one. The team has a policy 
- CT-A-PLUS-d9s2: Northwind Traders' virtual machine will not start its operating system, and the technician has to reach it. Wh
- CT-A-PLUS-d9s2: Contoso Health's support team uses a tool that reaches every workstation in the estate at once, and the securi
- CT-A-PLUS-d9s2: Woodgrove Bank's technician writes a script that installs an application on a list of machines overnight. Whic
- CT-A-PLUS-d9s2: Fabrikam Systems' finance team bought the design software two years ago and the licence is still valid, while 
- CT-A-PLUS-d9s2: Litware's customer records hold the health information of named patients, and the technician is told the file 
- CT-A-PLUS-d9s2: Proseware's technician writes a script that copies every log file on a server into a backup folder and never s
- CT-A-PLUS-d9s3: Northwind Traders' technician opens a machine that has not been cleaned in two years and the dust rises as the
- CT-A-PLUS-d9s3: Contoso Health's machine has a drive that has just been removed and the technician is about to put it on the b
- CT-A-PLUS-d9s3: Woodgrove Bank's office has had two unexplained restarts, and the technician suspects the power rather than th
- CT-A-PLUS-d9s3: Litware's technician finishes a service and the spent toner cartridge is still on the bench. What does the obj
- CT-A-PLUS-d9s3: Proseware's customer is frustrated, says the fault is trivial and is talking over the technician. What does th
- CT-A-PLUS-d9s3: Fabrikam Systems' technician will be at a customer site at nine and the traffic means they will arrive at ten.

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
