# CCST-CYB — CCST Cybersecurity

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

- **Exam code:** CCST-CYB
- **Course slug:** ccst-cyb-cisco-certified-support-technician-cybersecurity
- **Examining body:** Cisco
- **The bank has 195 questions. The floor is 300, so it needs 105 more — this round should bring 40.**

## The published blueprint

Essential Security Principles
Basic Network Security Concepts
Endpoint Security Concepts
Vulnerability Assessment and Risk Management
Incident Handling

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccst-cybersecurity.html
- examTopics: https://learningnetwork.cisco.com/s/ccst-cybersecurity-exam-topics
- examOverview: https://learningnetwork.cisco.com/s/ccst-certifications
- deliveryPartner: https://certiport.pearsonvue.com/Certifications/Cisco/Certified-Support-Technician/Certify.aspx
- itemCount: https://certiport.pearsonvue.com/Educator-resources/Exam-details/Exam-lengths

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCST-CYB-d1s1 — 1.1 Security Principles: Threats, Vulnerabilities, Exploits, and Risk   (domain: Domain 1: Essential Security Principles; 13 questions already)
- CCST-CYB-d1s2 — 1.2 Common Threats, Attackers, and Social Engineering   (domain: Domain 1: Essential Security Principles; 14 questions already)
- CCST-CYB-d1s3 — 1.3 Access Management, Encryption, and Public Key Infrastructure   (domain: Domain 1: Essential Security Principles; 13 questions already)
- CCST-CYB-d2s1 — 2.1 TCP/IP Protocol Vulnerabilities   (domain: Domain 2: Basic Network Security Concepts; 14 questions already)
- CCST-CYB-d2s2 — 2.2 Addressing, Segmentation, and Network Security Architecture   (domain: Domain 2: Basic Network Security Concepts; 12 questions already)
- CCST-CYB-d2s3 — 2.3 Secure Wireless SoHo Networks and Secure Access Technologies   (domain: Domain 2: Basic Network Security Concepts; 13 questions already)
- CCST-CYB-d3s1 — 3.1 Operating System Security Concepts   (domain: Domain 3: Endpoint Security Concepts; 13 questions already)
- CCST-CYB-d3s2 — 3.2 Endpoint Assessment Tools and Policy Compliance   (domain: Domain 3: Endpoint Security Concepts; 13 questions already)
- CCST-CYB-d3s3 — 3.3 Updates, System Logs, and Malware Removal   (domain: Domain 3: Endpoint Security Concepts; 12 questions already)
- CCST-CYB-d4s1 — 4.1 Vulnerability Management and Reconnaissance   (domain: Domain 4: Vulnerability Assessment and Risk Management; 13 questions already)
- CCST-CYB-d4s2 — 4.2 Threat Intelligence Sources and Reporting   (domain: Domain 4: Vulnerability Assessment and Risk Management; 12 questions already)
- CCST-CYB-d4s3 — 4.3 Risk Management, Data Classification, and Disaster Recovery   (domain: Domain 4: Vulnerability Assessment and Risk Management; 13 questions already)
- CCST-CYB-d5s1 — 5.1 Security Monitoring, SIEM/SOAR, and Escalation   (domain: Domain 5: Incident Handling; 13 questions already)
- CCST-CYB-d5s2 — 5.2 Digital Forensics and Attack Attribution   (domain: Domain 5: Incident Handling; 12 questions already)
- CCST-CYB-d5s3 — 5.3 Compliance Frameworks and the Incident Response Lifecycle   (domain: Domain 5: Incident Handling; 15 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCST-CYB-d1s1: You are asked to write the risk section of a security assessment for a clinic that keeps patient records on a 
- CCST-CYB-d1s1: A payroll clerk opens the encrypted staff database without authorisation, changes a salary record and restores
- CCST-CYB-d1s1: Your organisation protects its customer database with a firewall and nothing else. The firewall is misconfigur
- CCST-CYB-d1s1: You are reviewing alerts for a company that runs an online banking site. One alert shows a login from an unusu
- CCST-CYB-d1s1: A support technician inherits a Windows server on which the vendor's default account still has its published p
- CCST-CYB-d1s1: During a maintenance window the order system is taken offline while a database index is rebuilt. Users report 
- CCST-CYB-d1s1: A departing employee copies the customer database to a personal drive before leaving, having been granted read
- CCST-CYB-d1s1: You find that a device configuration is exposed in a public repository and that the device still uses the vend
- CCST-CYB-d1s1: During an incident review you must explain to a non-technical manager why a worm spreading across the estate i
- CCST-CYB-d1s1: A colleague suggests removing the second factor requirement from a remote access portal because users complain
- CCST-CYB-d1s1: Your company sells a hardware appliance that runs a web interface. The vendor's security team argues that addi
- CCST-CYB-d1s1: A security awareness session asks staff to report suspicious emails, but a survey shows most people report not
- CCST-CYB-d1s1: A patch is available for the weakness an attacker used, and the team must decide how quickly to deploy it on a
- CCST-CYB-d1s2: A finance user opens an attachment named invoice_q3.zip from a supplier and the next morning finds every file 
- CCST-CYB-d1s2: You receive two suspicious emails. One is a mass mailing promising a tax refund to anyone who clicks, and the 
- CCST-CYB-d1s2: A user reports a call from someone claiming to be the IT help desk who asked for their password to clear a tic
- CCST-CYB-d1s2: Staff receive a text message that appears to come from the company parcel service and contains a link to a tra
- CCST-CYB-d1s2: A new employee with no badge follows a colleague through a secure door to save time finding the badge reader, 
- CCST-CYB-d1s2: Customers report that the company website becomes unavailable every afternoon for twenty minutes, and monitori
- CCST-CYB-d1s2: A security analyst discovers several thousand consumer cameras and routers sending traffic to one unfamiliar d
- CCST-CYB-d1s2: Two laptops on the same wireless network are both configured for the open guest SSID, and the technician sees 
- CCST-CYB-d1s2: Over eighteen months an unfamiliar group has maintained access to a manufacturer's design network, stealing no
- CCST-CYB-d1s2: A member of the finance team exports a full customer list to a personal cloud drive on their last working day,
- CCST-CYB-d1s2: During a site visit you find a laptop left in a taxi, a door propped open with a fire extinguisher, and a netw
- CCST-CYB-d1s2: A partner organisation connects a new sensor platform to the plant network. The device ships with the vendor's
- CCST-CYB-d1s2: Your organisation has been hit by ransomware twice because the same administrator credential was reused on fil
- CCST-CYB-d1s2: An email that looks like an invoice from a known supplier asks the finance team to open an attachment and ente
- CCST-CYB-d1s3: You are writing the onboarding notes that explain what happens when a user connects to the corporate VPN. Whic
- CCST-CYB-d1s3: A branch office router holds no local user database. When a user connects, the router sends the credentials to
- CCST-CYB-d1s3: Your organisation wants a remote access portal where a stolen password alone cannot reach the corporate networ
- CCST-CYB-d1s3: An auditor reviews the password policy and finds that users may reuse their last five passwords and are never 
- CCST-CYB-d1s3: A developer stores a user's password as a 32-character digest in the account database and compares submitted v
- CCST-CYB-d1s3: Two managers argue about how a large file will be encrypted before it is emailed to a supplier. One wants one 
- CCST-CYB-d1s3: A certificate authority issues a certificate for a supplier's web server, and the supplier's own administrator
- CCST-CYB-d1s3: A security review covers three states of data at a hospital: data copied to a clinic's local drive, data trave
- CCST-CYB-d1s3: A customer receives an email signed with a certificate from an unknown sender, and the mail client warns that 
- CCST-CYB-d1s3: A team must protect a database that stores scanned identity documents. The stored files must be unreadable on 
- CCST-CYB-d1s3: A colleague proposes replacing the current hashing algorithm for stored passwords with the older MD5 algorithm
- CCST-CYB-d1s3: A network administrator is asked which of the listed protocols carry encryption for their traffic, and must pr
- CCST-CYB-d1s3: An application stores passwords as salted SHA-256 hashes, and a reviewer asks why a salt is used at all rather
- CCST-CYB-d2s1: On a shared office segment a printer begins receiving print jobs that were sent to another device, and the MAC
- CCST-CYB-d2s1: Users report that a well-known shopping site resolves to an unfamiliar address for them only, while the same s
- CCST-CYB-d2s1: A new network has no DHCP snooping configured and a user connects a home router to a free port in an office. T
- CCST-CYB-d2s1: A web application still uses an HTTP login form on a site whose users are on public wifi, and you are asked wh
- CCST-CYB-d2s1: A public web server stops responding to legitimate requests while monitoring shows a flood of connection reque
- CCST-CYB-d2s1: An attacker sends small requests to open resolvers that return far larger replies, with the address of the vic
- CCST-CYB-d2s1: You are authorised to map a client's network for a hardening project and you sweep each subnet for live hosts 
- CCST-CYB-d2s1: Two staff laptops on the same wireless network both use the office guest SSID with no password, and both have 
- CCST-CYB-d2s1: After a clean client is connected to a branch network, its gateway address changes without the user doing anyt
- CCST-CYB-d2s1: You are preparing a firewall review of the branch site and need to know which port numbers belong to the proto
- CCST-CYB-d2s1: An engineer proposes replacing TCP with UDP for the reporting stream between two appliances, reasoning that a 
- CCST-CYB-d2s1: A manufacturer reports that a batch of exported devices shipped with an outdated DNS resolver build that accep
- CCST-CYB-d2s1: Your branch office reports intermittent failures to reach a partner's web service, and a capture shows the TCP
- CCST-CYB-d2s1: A branch still manages its devices with Telnet and a web interface over plain HTTP, and the security team has 
- CCST-CYB-d2s2: A network plan lists a customer network as 203.0.113.0/28, and the address plan must record the size of the bl
- CCST-CYB-d2s2: A junior engineer needs to pick an address for a host that must reach internal services but must never be rout
- CCST-CYB-d2s2: Your office has 400 devices behind one internet connection, and the provider has given you a single public add
- CCST-CYB-d2s2: A switch table shows one entry mapping a MAC address to a port that does not match the device the team expects
- CCST-CYB-d2s2: An attacker who reaches one workstation in the finance department should not be able to reach the payroll serv
- CCST-CYB-d2s2: A company publishes its website from a room that also holds the finance workstations, and after a web server c
- CCST-CYB-d2s2: Two products are compared for detecting scanning and malware traffic. One sends alerts to a console for a huma
- CCST-CYB-d2s2: A team wants to learn what an attacker does after getting in, without risking the production estate. They prop
- CCST-CYB-d2s2: Staff on a corporate network browse the internet through a server that accepts their requests and returns the 
- CCST-CYB-d2s2: Your organisation has moved most applications into a cloud provider that a small internal team now runs. Which
- CCST-CYB-d2s2: After a workstation in the accounting department is infected, the attacker moves to the file server that holds
- CCST-CYB-d2s2: A network sketch shows the internet, a perimeter router, a segment holding the public web server and a separat
- CCST-CYB-d2s3: A small office wireless router still offers WEP as a security option, and the owner wants to keep the existing
- CCST-CYB-d2s3: A client asks whether hiding the network name and filtering hardware addresses is enough to secure their offic
- CCST-CYB-d2s3: You are writing the guest access policy for a small office. Guests need internet access for a meeting room and
- CCST-CYB-d2s3: A rule on the branch router is written to allow only web traffic from the DMZ server subnet to the outside and
- CCST-CYB-d2s3: A remote worker on hotel wifi needs to reach the finance application that has no public route. The guidance is
- CCST-CYB-d2s3: A contractor connects a laptop to the office network and a decision is made automatically based on the device'
- CCST-CYB-d2s3: A small business wireless network lets staff and guests onto the same radio, and guests can see the internal f
- CCST-CYB-d2s3: You must let the finance team reach one host in the operations subnet and block everything else between the tw
- CCST-CYB-d2s3: Two candidate designs are compared for a branch office. One places the servers that must be internet-facing in
- CCST-CYB-d2s3: A support technician must explain to a customer what a firewall actually protects and what it leaves to other 
- CCST-CYB-d2s3: An administrator wants one rule set that covers both the filter at the internet edge and the filtering between
- CCST-CYB-d2s3: A branch office router must block only the specific traffic that a known application generates while leaving g
- CCST-CYB-d2s3: A small office wants the guest devices separated from the office devices on one access point, and remote staff
- CCST-CYB-d3s1: A support engineer is reviewing a new Windows 11 laptop and finds that the built-in antimalware product is swi
- CCST-CYB-d3s1: Your organisation wants laptops to be protected when staff work from hotel rooms on untrusted wifi. Which cont
- CCST-CYB-d3s1: A team wants to collect the same security check from two hundred Windows laptops every night and store the res
- CCST-CYB-d3s1: A shared project folder on a Linux file server grants read, write and execute to the owner, read to the group 
- CCST-CYB-d3s1: A stock reporting application is installed under a folder that ordinary users can write to, and it runs under 
- CCST-CYB-d3s1: You are asked to check who may run a program on a Linux server, and the permissions are given as a three-lette
- CCST-CYB-d3s1: A company runs a mixed estate of Apple and Windows laptops and wants a single control that stops unapproved ap
- CCST-CYB-d3s1: A service account on a Windows server is used by a scheduling agent, and the audit shows it holds rights to mo
- CCST-CYB-d3s1: On a Windows workstation every user account has been given administrator rights so that software can be instal
- CCST-CYB-d3s1: You need to confirm that a Linux service account is able to start the service but is not able to modify the se
- CCST-CYB-d3s1: A Linux server keeps contract drafts in a directory whose permissions leave them readable and writable by ever
- CCST-CYB-d3s1: A shared kiosk computer in a public area is used by many staff in turn, and the local accounts all hold full r
- CCST-CYB-d3s1: A Windows workstation account has been used to install software that an ordinary user should never install on 
- CCST-CYB-d3s2: You are told that a workstation is sending data to an unfamiliar address every few minutes, and you need to id
- CCST-CYB-d3s2: A technician is asked to confirm that an application is listening on port 443 and to see which remote hosts ha
- CCST-CYB-d3s2: After a suspicious email is reported, you need to confirm what the domain in the sender address resolves to on
- CCST-CYB-d3s2: An investigator needs to preserve the exact bytes that travelled between a suspect laptop and a remote server 
- CCST-CYB-d3s2: A machine is behaving oddly, and you need to find out whether a browser or a backup agent is the one opening a
- CCST-CYB-d3s2: Customers report that the company portal loads slowly and then resolves to the wrong host, and you suspect a n
- CCST-CYB-d3s2: During an investigation you must show what a laptop sent to a remote server during a specific ten minute windo
- CCST-CYB-d3s2: A company must retire laptops that are past warranty, and the asset record is missing serial numbers for half 
- CCST-CYB-d3s2: A retailer processes card payments on point of sale terminals and also keeps customer contact details in a sep
- CCST-CYB-d3s2: Staff use their own phones and tablets for work email, and the organisation wants a way to wipe a lost device 
- CCST-CYB-d3s2: A clinic must demonstrate to its regulator that patient records can be returned to service after a total loss 
- CCST-CYB-d3s2: Your organisation is rolling out a new accounting package to four hundred users, and the previous rollout left
- CCST-CYB-d3s2: A user reports that the machine is talking to somewhere it should not, and the technician must show what it is
- CCST-CYB-d3s3: A support engineer is asked to install the latest fixes for the Windows operating system across a fleet of off
- CCST-CYB-d3s3: A field engineer is told to update the storage controller in a server appliance and to update the operating sy
- CCST-CYB-d3s3: A company patches monthly, and the last round of updates took several services offline for hours. Which change
- CCST-CYB-d3s3: A patch management policy needs to rank updates across four hundred devices. Which basis for prioritisation is
- CCST-CYB-d3s3: A technician needs to read the security records held on a Windows machine, including sign-in events and change
- CCST-CYB-d3s3: A Linux server writes its events to a central collector, and the administrator wants to search those records f
- CCST-CYB-d3s3: A reviewer needs to establish exactly who accessed a sensitive shared folder and what they changed while they 
- CCST-CYB-d3s3: A monitoring rule flags an account that normally works only at daytime but has authenticated three times overn
- CCST-CYB-d3s3: Two logs on a workstation cover different things, and one shows a print service failing to start while the oth
- CCST-CYB-d3s3: A laptop is suspected of carrying malware, and the technician needs to keep a durable record of what was found
- CCST-CYB-d3s3: A workstation has been running with administrative rights under an attacker's control for several days. Which 
- CCST-CYB-d3s3: A malware removal has finished on one workstation, and the team wants to confirm that the organisation's other
- CCST-CYB-d4s1: An assessment must establish what is currently running across the estate before any finding can be prioritised
- CCST-CYB-d4s1: The team must find which services are exposed on the servers of a client network before the assessment can beg
- CCST-CYB-d4s1: The estate has three hundred hosts and a monthly assessment window, and the previous manual exercise found onl
- CCST-CYB-d4s1: A scan reports a high severity weakness on a server, and the team must decide what to do with the finding befo
- CCST-CYB-d4s1: A scan of a production server has been scheduled for the busiest trading hour of the day, and the service owne
- CCST-CYB-d4s1: A weekly scan keeps flagging the same finding on a hardened server that the team has already accepted, while a
- CCST-CYB-d4s1: A patch for a widely exploited weakness will take the customer portal offline for two hours and the business c
- CCST-CYB-d4s1: An assessment is being written up for a client and must explain what was tested, what was found, how serious e
- CCST-CYB-d4s1: Your report states that an authenticated scan was used rather than an unauthenticated one. Which difference do
- CCST-CYB-d4s1: Before any active testing is agreed with a client, the technician needs to gather what the target organisation
- CCST-CYB-d4s1: Your manager asks why a critical weakness on an internet-facing payment server was treated more urgently than 
- CCST-CYB-d4s1: A senior engineer proposes a quarterly patch cycle, a monthly scan and an annual risk review, and asks what el
- CCST-CYB-d4s1: Before a change window, the team must find which of its own servers still exposes a service it no longer needs
- CCST-CYB-d4s2: A technician needs to confirm whether the web server version running on a customer host is affected by a weakn
- CCST-CYB-d4s2: A colleague claims that the organisation vulnerability database is sufficient on its own to support an assessm
- CCST-CYB-d4s2: Your assessment needs to know whether a weakness published earlier this week is already being exploited in the
- CCST-CYB-d4s2: A small retailer cannot afford a commercial threat feed and asks what it should use instead to learn about att
- CCST-CYB-d4s2: A new advisory about an actively exploited weakness appears over the weekend, and the team needs the technical
- CCST-CYB-d4s2: The team must decide which of the organisation systems hold sensitive data, so that the right controls are app
- CCST-CYB-d4s2: A consultant needs to establish which of the organisation's systems hold sensitive data so that access to them
- CCST-CYB-d4s2: An assessment finds the same weakness on nine servers, and the report must be useful both to the operations te
- CCST-CYB-d4s2: The organisation has no formal intelligence process, and a colleague suggests waiting for the weekly meeting t
- CCST-CYB-d4s2: The security team keeps the incident playbook, the system inventory and the network diagrams in one shared fol
- CCST-CYB-d4s2: After an incident the team updates the incident playbook, the configuration baseline and the asset register th
- CCST-CYB-d4s2: Two organisations in the same sector agree to share attack indicators after a campaign hits one of them. What 
- CCST-CYB-d4s3: An assessment lists a missing patch as a vulnerability on the payment server, and the risk owner asks what tha
- CCST-CYB-d4s3: The risk register must place four separate findings in order, so that the team knows where to start the remedi
- CCST-CYB-d4s3: A team cannot patch a legacy controller for eighteen months, and the business has accepted the exposure in wri
- CCST-CYB-d4s3: The same missing security control exists on two servers, one holding marketing data and one holding patient re
- CCST-CYB-d4s3: A reviewer is assessing the controls around computer operations and needs to confirm that changes to productio
- CCST-CYB-d4s3: A business process must keep running while the data centre is being rebuilt after a fire. Which of the two pla
- CCST-CYB-d4s3: The risk register for a data centre lists a flood, a ransomware outbreak and an accidental power cut, and the 
- CCST-CYB-d4s3: A manager asks how the three types of disaster recovery control differ from one another, and asks for a practi
- CCST-CYB-d4s3: A business says it can tolerate six hours of downtime for its order service, and the technology team must buil
- CCST-CYB-d4s3: A backup schedule is being chosen for a finance system, and the team is deciding between full, incremental and
- CCST-CYB-d4s3: The risk register separates its findings into low, medium, high and extremely high levels, and a reviewer asks
- CCST-CYB-d4s3: A company decides it will not take an insurance policy for the ransomware exposure and will instead invest in 
- CCST-CYB-d4s3: The organisation must decide which records may be copied to a backup that is held in another country and which
- CCST-CYB-d5s1: A technician notices that a workstation is sending a large encrypted transfer to an address outside the countr
- CCST-CYB-d5s1: An alert fires every night from the same rule on the print server, and the responders have now started ignorin
- CCST-CYB-d5s1: The monitoring team wants the routine steps of a response carried out automatically once an alert is confirmed
- CCST-CYB-d5s1: Which source of evidence would tell a responder that a server transferred a large file to an external address,
- CCST-CYB-d5s1: A technician finds a new service running on a finance server, started two hours ago by an account that has nev
- CCST-CYB-d5s1: A junior technician has found a compromised workstation and wants to contain it, but isolating the machine wou
- CCST-CYB-d5s1: Monitoring a wide area network means watching the traffic rather than only reading the host logs. Which two it
- CCST-CYB-d5s1: Your team has one monitoring analyst covering four sites, and the alert queue is growing during the night shif
- CCST-CYB-d5s1: Two events arrive at the same time. One is a single failed logon on a kiosk in the lobby, and the other is a s
- CCST-CYB-d5s1: A monitoring shift ends and the incoming analyst asks what was seen during the night. Which record is the most
- CCST-CYB-d5s1: A newly connected device appears on the estate and immediately reaches out to an address that appears on a sha
- CCST-CYB-d5s1: Your team debates whether to alert on every outbound connection to a new foreign address, and you are asked fo
- CCST-CYB-d5s1: A SIEM has flagged a new administrative login on a server at an unusual hour, and the team must decide what ha
- CCST-CYB-d5s2: An incident report describes an intrusion that began with research on a supplier's website and ended with data
- CCST-CYB-d5s2: An analyst wants to describe an intrusion in terms of who carried it out, what they used, where they operated 
- CCST-CYB-d5s2: A report states that the intruder moved laterally using a valid administrator account rather than exploiting a
- CCST-CYB-d5s2: A responder arrives at a laptop that is still running and is suspected of holding stolen records in memory. Wh
- CCST-CYB-d5s2: Evidence has been collected from a suspect server and it must be handled properly before it is examined. Which
- CCST-CYB-d5s2: An investigator writes down that a laptop was seized at 09:40, handed to a second officer at 10:15 and then po
- CCST-CYB-d5s2: An investigation has reached the stage where the intruder used a valid account to move across the estate rathe
- CCST-CYB-d5s2: A company wants to attribute an intrusion and has found a rare tool, an unusual set of servers and a distincti
- CCST-CYB-d5s2: The examiner asks an analyst what the MITRE ATT&CK matrix provides that a simple list of published weaknesses 
- CCST-CYB-d5s2: A responder has a suspect laptop that must be preserved for a disciplinary case that may end up in court. Whic
- CCST-CYB-d5s2: The notes for an incident say that the intruder used a supplier invoice to deliver a malicious attachment, whi
- CCST-CYB-d5s2: Your team wants to know whether the artefacts from two unrelated cases were produced by the same tool. Which e
- CCST-CYB-d5s3: A clinic holds patient records on a server, and a laptop is stolen from the building during the night. Which f
- CCST-CYB-d5s3: A school is told that a student record system has been accessed by someone who should not have seen it. Which 
- CCST-CYB-d5s3: A supplier of software to the United States federal government must show how its systems protect the informati
- CCST-CYB-d5s3: The security team must describe how the organisation intends to respond to incidents, who will do what and in 
- CCST-CYB-d5s3: An incident is in progress and the team must stop it spreading while the full picture is still being establish
- CCST-CYB-d5s3: The intruder has been removed and the foothold is gone, and the team is now restoring the affected service in 
- CCST-CYB-d5s3: A regulator asks the organisation to explain what it actually changed after an incident. Which stage of the li
- CCST-CYB-d5s3: Personal data of customers in the European Union has been exposed, and the organisation must notify the superv
- CCST-CYB-d5s3: The organisation has never written its incident procedures, and the first live incident is already under way. 
- CCST-CYB-d5s3: A team's notification decision depends on how sensitive the exposed records are and how many people they affec
- CCST-CYB-d5s3: The organisation wants the first hour of an incident to run the same way every time, whoever happens to be on 
- CCST-CYB-d5s3: During an investigation the responders establish that personal data was exposed, but the affected people have 
- CCST-CYB-d5s3: The board asks how the organisation would know that its incident response arrangements actually work in practi
- CCST-CYB-d5s3: Your organisation contractual obligations may require notification of a customer whose data was exposed, even 
- CCST-CYB-d5s3: A legal hold arrives while an incident is still being investigated, and the notification duty carries a deadli

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
