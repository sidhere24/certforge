# CCNA-CYBSEC — CCNA Cybersecurity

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

- **Exam code:** CCNA-CYBSEC
- **Course slug:** ccna-cybersecurity
- **Examining body:** Cisco
- **The bank has 160 questions. The floor is 300, so it needs 140 more — this round should bring 40.**

## The published blueprint

Domain 1: Security Concepts (20%)
Domain 2: Security Monitoring (25%)
Domain 3: Host-Based Analysis (20%)
Domain 4: Network Intrusion Analysis (20%)
Domain 5: Security Policies and Procedures (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccna-cybersecurity/index.html
- examTopics: https://learningnetwork.cisco.com/s/ccnacbr-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/200-201-CCNACBR-v1.2_02July2025.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNA-CYBSEC-d1s1 — 1.1 Security Concepts: CIA Triad, Defence in Depth and Zero Trust   (domain: Domain 1: Security Concepts (20%); 11 questions already)
- CCNA-CYBSEC-d1s2 — 1.2 Security Concepts: Access Control Models and CVSS   (domain: Domain 1: Security Concepts (20%); 12 questions already)
- CCNA-CYBSEC-d1s3 — 1.3 Security Concepts: Security Deployments, Platforms and Terms   (domain: Domain 1: Security Concepts (20%); 10 questions already)
- CCNA-CYBSEC-d2s1 — 2.1 Security Monitoring: Data Sources and Visibility   (domain: Domain 2: Security Monitoring (25%); 10 questions already)
- CCNA-CYBSEC-d2s2 — 2.2 Security Monitoring: Data Types, Detection Methods and the Five-Tuple   (domain: Domain 2: Security Monitoring (25%); 10 questions already)
- CCNA-CYBSEC-d2s3 — 2.3 Security Monitoring: Attacks and Evasion   (domain: Domain 2: Security Monitoring (25%); 10 questions already)
- CCNA-CYBSEC-d2s4 — 2.4 Security Monitoring: Certificates, PKI and Trust   (domain: Domain 2: Security Monitoring (25%); 10 questions already)
- CCNA-CYBSEC-d3s1 — 3.1 Host-Based Analysis: Endpoint Technologies and OS Components   (domain: Domain 3: Host-Based Analysis (20%); 16 questions already)
- CCNA-CYBSEC-d3s2 — 3.2 Host-Based Analysis: Logs, Malware Analysis and Evidence   (domain: Domain 3: Host-Based Analysis (20%); 15 questions already)
- CCNA-CYBSEC-d4s1 — 4.1 Network Intrusion Analysis: Sources, False Positives and Deep Packet Inspection   (domain: Domain 4: Network Intrusion Analysis (20%); 17 questions already)
- CCNA-CYBSEC-d4s2 — 4.2 Network Intrusion Analysis: PCAP, Protocols and Regular Expressions   (domain: Domain 4: Network Intrusion Analysis (20%); 16 questions already)
- CCNA-CYBSEC-d5s1 — 5.1 Security Policies and Procedures: Management and Incident Response   (domain: Domain 5: Security Policies and Procedures (15%); 12 questions already)
- CCNA-CYBSEC-d5s2 — 5.2 Security Policies and Procedures: Profiling and Classification   (domain: Domain 5: Security Policies and Procedures (15%); 11 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNA-CYBSEC-d1s1: A retail bank's operations centre is reviewing an alert showing a laptop sending customer records to a host ou
- CCNA-CYBSEC-d1s1: A healthcare provider wants to move its clinical workstations from perimeter security to a zero trust model. T
- CCNA-CYBSEC-d1s1: A SOC analyst has to explain the difference between a threat and a vulnerability to a new joiner during an inc
- CCNA-CYBSEC-d1s1: A council's IT team is choosing between two monitoring designs. One relies on a single strong perimeter contro
- CCNA-CYBSEC-d1s1: A hospital's board asks the security lead how to decide which of three hundred open weaknesses to fix first, g
- CCNA-CYBSEC-d1s1: A software vendor is assessing a new product before launch. The team wants a structured exercise that names wh
- CCNA-CYBSEC-d1s1: An operations team is told that an endpoint has been running a program that opens a hidden network connection 
- CCNA-CYBSEC-d1s1: A SOC manager reviews a month of alerts and notices that the same playbook is being run by hand every time a w
- CCNA-CYBSEC-d1s1: Two departments at a university each run their own monitoring stack. The central team argues for one platform 
- CCNA-CYBSEC-d1s1: A managed service provider hosts a customer's application in the cloud. The customer's SOC wants to investigat
- CCNA-CYBSEC-d1s1: A hospital's security team reviews flow records for the medical records server and finds that the usual small 
- CCNA-CYBSEC-d1s2: A government agency classifies documents with sensitivity labels that only an administrator can assign, and us
- CCNA-CYBSEC-d1s2: A security team must decide which of two vulnerabilities to patch first. Vulnerability X has a CVSS base score
- CCNA-CYBSEC-d1s2: A SOC compares two detection approaches for a new threat. Signature matching catches known malware but misses 
- CCNA-CYBSEC-d1s2: A small design studio keeps its client contracts in a shared drive. The studio owner decides which freelancer 
- CCNA-CYBSEC-d1s2: A cloud provider grants a contractor access to a storage bucket for ninety days, and only if the request comes
- CCNA-CYBSEC-d1s2: A manufacturer runs a rule that opens the loading-bay door only during two fixed shift windows, and closes it 
- CCNA-CYBSEC-d1s2: An organisation's single sign-on portal has just admitted a contractor to the expense system. The contractor's
- CCNA-CYBSEC-d1s2: A vulnerability has a CVSS base score of 9.1. The advisory says an attacker must first win a race against the 
- CCNA-CYBSEC-d1s2: A university is choosing how to describe a flaw to its staff. The base score says the flaw is serious, and the
- CCNA-CYBSEC-d1s2: A retail chain's patch policy ranks findings by the score on each system's own network. A flaw scored 8.8 on t
- CCNA-CYBSEC-d1s2: A support team has a table listing which job families may open which system. A nurse on the ward team is in th
- CCNA-CYBSEC-d1s2: A publisher's security team must rank a long list of newly disclosed flaws against a fixed patching window. On
- CCNA-CYBSEC-d1s3: A university runs a security operations centre that must protect three very different estates: the campus netw
- CCNA-CYBSEC-d1s3: A hospital's biomedical equipment cannot run a security agent because the vendor forbids it, but the equipment
- CCNA-CYBSEC-d1s3: A retailer has replaced its signature-only antivirus with a product that also judges program behaviour on the 
- CCNA-CYBSEC-d1s3: A charity runs its incident playbooks manually today, and the operations manager wants them to fire automatica
- CCNA-CYBSEC-d1s3: A software company is adding a new service to its pipeline and the team wants security built in from the start
- CCNA-CYBSEC-d1s3: An analyst is given a weekly report that lists which groups have been seen behind a new domain, the tools they
- CCNA-CYBSEC-d1s3: A security team believes an actor is inside the network but no alert has fired in a fortnight. Rather than wor
- CCNA-CYBSEC-d1s3: A retailer reports that its customer-facing servers have started sending encrypted traffic at three times the 
- CCNA-CYBSEC-d1s3: A charity's analyst is told that its file-sharing service has been visited by a contractor from a firm the cha
- CCNA-CYBSEC-d1s3: A hospital's monitoring platform holds the flow records for the medical imaging server. The records show that 
- CCNA-CYBSEC-d2s1: A SOC needs to prove which file a user downloaded from an external site, but the storage budget is tight and t
- CCNA-CYBSEC-d2s1: An analyst investigates a spike in outbound bytes from a branch office. The branch uses PAT to a single public
- CCNA-CYBSEC-d2s1: A detection engineer must choose a sensor placement for a link carrying both encrypted user traffic and unencr
- CCNA-CYBSEC-d2s1: A bank's vulnerability report lists an unused internet-facing service on the customer portal. The security lea
- CCNA-CYBSEC-d2s1: A university replaces a traditional stateful firewall with a next-generation firewall on the edge of its netwo
- CCNA-CYBSEC-d2s1: A council's staff complain that they cannot reach a legitimate supplier's website because a filter is blocking
- CCNA-CYBSEC-d2s1: A bank's security team wants to know which applications users run inside the browser, so it can apply policy t
- CCNA-CYBSEC-d2s1: A retailer applies an access control list at the edge of its network, and the SOC then finds that a flow recor
- CCNA-CYBSEC-d2s1: A university's monitoring shows a workstation talking to a hidden relay network that hides the final destinati
- CCNA-CYBSEC-d2s1: An analyst reviews a suspicious transfer and finds the data is wrapped in another protocol so sensors see only
- CCNA-CYBSEC-d2s2: An analyst needs the length of each user session on a busy link, and the volume of data each one carried. The 
- CCNA-CYBSEC-d2s2: A retailer's security team wants to know which application requests were made against the customer portal, wit
- CCNA-CYBSEC-d2s2: A security manager wants a cheap way to spot that a subnet's outbound traffic at 3am is four times its normal 
- CCNA-CYBSEC-d2s2: An analyst is told that a device was seen talking to a remote address at 02:14, but the content of that conver
- CCNA-CYBSEC-d2s2: A retailer's security operations centre reviews a list of items that sensors have already judged worth a perso
- CCNA-CYBSEC-d2s2: A university's grouped log search returns 400 flows that share one destination address. One host among them is
- CCNA-CYBSEC-d2s2: A hospital's monitoring platform raises an alert on a host whose recent behaviour differs from its own history
- CCNA-CYBSEC-d2s2: A bank's detection engineer must choose between a signature rule and a statistical method for a new malware fa
- CCNA-CYBSEC-d2s2: A hospital's monthly backup runs at 02:00 and moves far more data than any other job on the server. The baseli
- CCNA-CYBSEC-d2s2: A charity's security team reviews an alert that fired on a genuine attack, and the review finds the rule that 
- CCNA-CYBSEC-d2s3: A SOC receives an alert that a web server returned database errors after a user submitted a form containing th
- CCNA-CYBSEC-d2s3: An endpoint starts beaconing to an external host every 60 seconds with small, regular payloads, while a user c
- CCNA-CYBSEC-d2s3: A retailer's customer portal returns a page that includes a script tag carrying a session cookie. The attacker
- CCNA-CYBSEC-d2s3: A form field on a bank's site is passed straight into a system command without any checking, and the analyst f
- CCNA-CYBSEC-d2s3: A bank's staff report an email that appears to come from the treasury team and asks them to open an attached i
- CCNA-CYBSEC-d2s3: A security manager notes that the phishing emails reaching staff now contain perfect grammar, plausible contex
- CCNA-CYBSEC-d2s3: A distributed set of thousands of hosts begins sending requests to a bank's public service until legitimate us
- CCNA-CYBSEC-d2s3: An analyst sees two hosts on the same segment exchanging traffic that neither of them requested, and the conte
- CCNA-CYBSEC-d2s3: A SOC notices traffic to an external host that is wrapped inside an allowed protocol, so the sensor sees only 
- CCNA-CYBSEC-d2s3: An analyst finds a compromised host whose traffic reaches an external address through a relay the analyst does
- CCNA-CYBSEC-d2s4: A security analyst reviews a certificate presented by a suspected interception proxy. The customer is waiting 
- CCNA-CYBSEC-d2s4: A charity's analyst explains to a volunteer why the first part of a secure connection uses two different kinds
- CCNA-CYBSEC-d2s4: An analyst reading a handshake sees a named set of algorithms the two ends agreed on, covering how the key is 
- CCNA-CYBSEC-d2s4: An analyst opens a certificate presented by a web server and finds fields naming the subject, the issuer, the 
- CCNA-CYBSEC-d2s4: A university's analyst is asked what happens in the step of a handshake where the two ends work out the key th
- CCNA-CYBSEC-d2s4: An analyst reviewing a handshake finds that the exchange used a version in which the key agreement happens ins
- CCNA-CYBSEC-d2s4: An analyst sees an unusual PKCS type in a handshake that no other system in the estate uses, and must decide w
- CCNA-CYBSEC-d2s4: A bank's analyst receives a certificate from a server, then an intermediate, then a root that the device trust
- CCNA-CYBSEC-d2s4: A charity's analyst finds a validly signed certificate for a partner site, but the certificate has been withdr
- CCNA-CYBSEC-d2s4: During an investigation of a suspected interception, an analyst finds that the certificate presented names a d
- CCNA-CYBSEC-d3s1: A branch office has a mix of modern laptops and legacy industrial controllers that cannot run a security agent
- CCNA-CYBSEC-d3s1: An analyst finds a suspicious scheduled task on a Windows host and must record evidence for a later review. Th
- CCNA-CYBSEC-d3s1: A detection engineer has to explain to a new analyst why host-based IDS is still needed, even though the estat
- CCNA-CYBSEC-d3s1: A security engineer must choose between a host-based firewall and a host-based intrusion detection system for 
- CCNA-CYBSEC-d3s1: A university's endpoint product is described as using rules, signatures and predictive analysis to judge what 
- CCNA-CYBSEC-d3s1: A retailer has replaced signature-only antivirus with a product that also judges program behaviour on the endp
- CCNA-CYBSEC-d3s1: An analyst is asked which component of the Linux operating system holds the programs that are running, and the
- CCNA-CYBSEC-d3s1: A Windows workstation's registry has been altered so that a program runs at every logon. The analyst must reco
- CCNA-CYBSEC-d3s1: An investigation has to name the person or group behind a campaign before the report can be written up. The at
- CCNA-CYBSEC-d3s1: A SOC has a list of artefacts collected from a compromised host, including a file hash, an outbound address an
- CCNA-CYBSEC-d3s1: An investigation must list every asset the attacker could have reached from one compromised workstation, befor
- CCNA-CYBSEC-d3s1: An analyst reviews a case where a workstation was found to have been reached remotely, and the report must sta
- CCNA-CYBSEC-d3s1: A manufacturer's monitoring team is told that predictive analysis now contributes to the endpoint product's de
- CCNA-CYBSEC-d3s1: A bank's security team must decide where to place an endpoint agent on a fleet of laptops, and the manager ask
- CCNA-CYBSEC-d3s1: A university is comparing host-based protection with agentless protection for a mixed estate of laptops, serve
- CCNA-CYBSEC-d3s1: A retailer's investigation has to record exactly which programs were running on a workstation at the moment it
- CCNA-CYBSEC-d3s2: A SOC analyst must classify evidence collected during a host investigation. The original disk image, a screens
- CCNA-CYBSEC-d3s2: A sandbox run of a suspicious attachment reports a new file hash, an outbound URL and a registry modification,
- CCNA-CYBSEC-d3s2: A SIEM aggregates logs from firewall, endpoint and application sources, while a SOAR platform sits above it. T
- CCNA-CYBSEC-d3s2: An analyst receives a report from a detonation chamber that lists the sample's hashes, the addresses it contac
- CCNA-CYBSEC-d3s2: An investigation has three items: the original drive image, a copy made from it and a note written by the anal
- CCNA-CYBSEC-d3s2: A retailer's analyst reads an operating system log and must work out who did what, when and where. The custome
- CCNA-CYBSEC-d3s2: A hospital's analyst has a command line transcript taken from the machine that was compromised, and must work 
- CCNA-CYBSEC-d3s2: A charity's sandbox report shows the sample hashing a file, opening a socket and writing a run key, and the an
- CCNA-CYBSEC-d3s2: A bank has matched the hash of a suspicious file against a threat feed and found the same hash on nine other m
- CCNA-CYBSEC-d3s2: A university's analyst finds that a compromised host contacted a known malicious domain before any malware was
- CCNA-CYBSEC-d3s2: A charity's analyst reads a SIEM correlation that joined a firewall alert with an endpoint event and then matc
- CCNA-CYBSEC-d3s2: A retailer's response platform opened a ticket, isolated the workstation and started a restore from backup wit
- CCNA-CYBSEC-d3s2: A hospital's evidence collection is nearly finished and the analyst is about to power the compromised server d
- CCNA-CYBSEC-d3s2: A bank's analyst is asked to explain to a colleague why the original drive image is kept rather than working f
- CCNA-CYBSEC-d3s2: A charity's analyst finds a report from a sandbox in which the sample is described as having contacted a remot
- CCNA-CYBSEC-d4s1: A firewall logs a blocked connection from an internal host to an external address on port 443, while the intru
- CCNA-CYBSEC-d4s1: During an incident review, an analyst finds that a real phishing email was delivered and no alert fired. The e
- CCNA-CYBSEC-d4s1: An analyst must inspect the payload of an unencrypted HTTP session for a SQL injection attempt. The incident r
- CCNA-CYBSEC-d4s1: A charity's monitoring estate has a sensor spliced into the path of its traffic and a second copy port feeding
- CCNA-CYBSEC-d4s1: A bank is choosing between a traffic tap and flow records for its fraud review team. The team needs to know wh
- CCNA-CYBSEC-d4s1: A retailer's incident report shows a web request to a shopping site that was blocked by the web gateway, and t
- CCNA-CYBSEC-d4s1: A university's incident review needs to attribute an alert to the technology that raised it. The alert names a
- CCNA-CYBSEC-d4s1: A bank's monitoring platform has raised an alert on traffic that the review team confirms was a scheduled back
- CCNA-CYBSEC-d4s1: A retailer's incident review asks whether a suspicious connection was malicious. The analyst has the flow reco
- CCNA-CYBSEC-d4s1: A university's security team is asked what a stateful firewall adds that a plain packet filter does not. Which
- CCNA-CYBSEC-d4s1: A hospital's incident report describes traffic that was copied to a collector for analysis while the original 
- CCNA-CYBSEC-d4s1: A bank's analysts need to reconstruct a transferred file from a capture, but the capture is large and the tran
- CCNA-CYBSEC-d4s1: A charity's analyst has been given a packet capture from a suspected intrusion and must report the key element
- CCNA-CYBSEC-d4s1: A bank's incident review needs to know which of two hosts was the client in a captured session. The analyst mu
- CCNA-CYBSEC-d4s1: A retailer's analyst wants to find every request in a capture that touched a path used by a known malicious ca
- CCNA-CYBSEC-d4s1: A university's incident review needs to know whether a process on the endpoint had made a call into the operat
- CCNA-CYBSEC-d4s1: A hospital's analyst has captured traffic from a suspected intrusion and needs to read the field that tells th
- CCNA-CYBSEC-d4s2: A junior analyst is unsure which protocol header field to read first when triaging a DNS-based intrusion. The 
- CCNA-CYBSEC-d4s2: An analyst receives a capture of a suspected data exfiltration and needs to recover the file that was transfer
- CCNA-CYBSEC-d4s2: An analyst writes a pattern to find suspicious addresses in a proxy log. The review board wants an answer for 
- CCNA-CYBSEC-d4s2: A bank's analyst reads a captured IPv6 packet and needs to know which of the two addresses is the source that 
- CCNA-CYBSEC-d4s2: A charity's analyst is tracing an intrusion in a capture and must work out which end of a conversation opened 
- CCNA-CYBSEC-d4s2: A university's analyst is reading a capture of an intrusion and finds ARP traffic that maps an address on the 
- CCNA-CYBSEC-d4s2: A retailer's incident review has to establish which mail protocol carried a message from an external partner. 
- CCNA-CYBSEC-d4s2: A bank's incident review shows a capture in which a browser and a server are exchanging a request and a respon
- CCNA-CYBSEC-d4s2: A charity's analyst has to write up an incident and needs the artefact that ties a file found on one machine t
- CCNA-CYBSEC-d4s2: A bank's analyst is working through a capture in which a browser asked for a path on a server and the server a
- CCNA-CYBSEC-d4s2: A university's incident review needs the analyst to look at the payload of an unencrypted session and decide w
- CCNA-CYBSEC-d4s2: A retailer's analyst has a capture with thousands of packets and needs to find every request that carries a pa
- CCNA-CYBSEC-d4s2: A bank's analyst reads a capture and sees the payload of one message carries a long string of encoded characte
- CCNA-CYBSEC-d4s2: A hospital's incident review has to establish how much data moved in each direction during a session. The anal
- CCNA-CYBSEC-d4s2: A charity's analyst reads an incident capture and sees one machine opening many short connections to different
- CCNA-CYBSEC-d4s2: A university's analyst must report where a suspected intrusion started and where it ended. The capture shows t
- CCNA-CYBSEC-d5s1: A SOC detects ransomware on a file server and the lead analyst wants to follow the incident response process t
- CCNA-CYBSEC-d5s1: A security team must prioritise which vulnerabilities to patch this quarter. The review board wants an answer 
- CCNA-CYBSEC-d5s1: During a host investigation, an analyst must collect evidence while preserving its integrity. Which TWO statem
- CCNA-CYBSEC-d5s1: A university's inventory lists every laptop, printer and server it owns, with the owner and the location of ea
- CCNA-CYBSEC-d5s1: A retailer's policy requires every server to be built from one known-good image, and the team can show the cur
- CCNA-CYBSEC-d5s1: A bank allows staff to use personal phones for email, and the security team can remotely wipe a phone that has
- CCNA-CYBSEC-d5s1: A charity's incident has just reached the containment stage and the lead analyst must decide who needs to be i
- CCNA-CYBSEC-d5s1: A hospital's incident review asks which activity belongs in the phase the exam calls detection and analysis. T
- CCNA-CYBSEC-d5s1: A bank's security team has to rank the weaknesses it found across the estate and decide which to fix first. Th
- CCNA-CYBSEC-d5s1: A university's incident response plan is written down and tested once a year, and the exam describes the eleme
- CCNA-CYBSEC-d5s1: A charity's evidence handling is under review, and the lead asks why the order in which data is collected matt
- CCNA-CYBSEC-d5s1: A bank's analyst has collected evidence and must be able to show later that it was not altered. The change win
- CCNA-CYBSEC-d5s2: A SOC notices that a critical server now has an extra listening port and a new running process compared with i
- CCNA-CYBSEC-d5s2: A healthcare organisation must classify the data in a database containing patient names, diagnoses and billing
- CCNA-CYBSEC-d5s2: An analyst wants to understand how an attack progressed from initial access to the theft of data. The team's r
- CCNA-CYBSEC-d5s2: A charity's analyst has a set of facts about an intrusion and wants to reason about them as a set of relations
- CCNA-CYBSEC-d5s2: A bank's team is building a baseline for a critical subnet and needs to record the normal traffic shape of tha
- CCNA-CYBSEC-d5s2: A university's security team is writing down the normal state of one of its file servers so that changes can b
- CCNA-CYBSEC-d5s2: A bank's management has asked how quickly the security operations centre finds, contains and deals with an inc
- CCNA-CYBSEC-d5s2: A charity's analyst has to say which of two data sets counts as protected in the network. Which categories doe
- CCNA-CYBSEC-d5s2: A bank's network profile records that the critical servers normally sit in one address range and that nothing 
- CCNA-CYBSEC-d5s2: A university's post-incident review found that the same attack was able to run for three weeks because nothing
- CCNA-CYBSEC-d5s2: A charity's analyst has classified an intrusion and now has to decide whether the event was against the confid

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
