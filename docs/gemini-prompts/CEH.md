# CEH — Certified Ethical Hacker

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

- **Exam code:** CEH
- **Course slug:** ec-council-certified-ethical-hacker
- **Examining body:** EC-Council
- **The bank has 152 questions. The floor is 300, so it needs 148 more — this round should bring 40.**

## The published blueprint

Information Security and Ethical Hacking Overview (6%)
Reconnaissance techniques (17%)
System hacking phases and attack techniques (15%)
Network and perimeter hacking (24%)
Web application hacking (14%)
Wireless network hacking (5%)
Mobile platform, IoT, and OT hacking (10%)
Cloud computing (5%)
Cryptography (5%)

## Where the facts come from

- the examination page: https://www.eccouncil.org/certifications/ethical-hacker/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CEH-d1s1 — 1.1 Ethical hacking, the hacking process and the frameworks   (domain: Domain 1: Information Security and Ethical Hacking Overview (6%); 9 questions already)
- CEH-d2s1 — 2.1 Footprinting and passive reconnaissance   (domain: Domain 2: Reconnaissance techniques (17%); 8 questions already)
- CEH-d2s2 — 2.2 Scanning networks and identifying services   (domain: Domain 2: Reconnaissance techniques (17%); 9 questions already)
- CEH-d2s3 — 2.3 Enumeration: services, directories and accounts   (domain: Domain 2: Reconnaissance techniques (17%); 8 questions already)
- CEH-d3s1 — 3.1 System hacking: gaining access, escalation and malware   (domain: Domain 3: System hacking phases and attack techniques (15%); 11 questions already)
- CEH-d3s2 — 3.2 Gaining access, escalation and hiding in practice   (domain: Domain 3: System hacking phases and attack techniques (15%); 12 questions already)
- CEH-d4s1 — 4.3 Evading the perimeter controls, in practice   (domain: Domain 4: Network and perimeter hacking (24%); 14 questions already)
- CEH-d4s2 — 4.1 Sniffing, social engineering and denial of service   (domain: Domain 4: Network and perimeter hacking (24%); 11 questions already)
- CEH-d4s3 — 4.2 Session hijacking and evading the perimeter controls   (domain: Domain 4: Network and perimeter hacking (24%); 13 questions already)
- CEH-d5s1 — 5.1 Hacking web servers and web applications   (domain: Domain 5: Web application hacking (14%); 9 questions already)
- CEH-d5s2 — 5.2 SQL injection, session attacks and the API surface   (domain: Domain 5: Web application hacking (14%); 8 questions already)
- CEH-d6s1 — 6.1 Wireless concepts, encryption and the radio attacks   (domain: Domain 6: Wireless network hacking (5%); 8 questions already)
- CEH-d7s1 — 7.1 Mobile platforms and the internet of things   (domain: Domain 7: Mobile platform, IoT, and OT hacking (10%); 7 questions already)
- CEH-d7s2 — 7.2 Operational technology and the industrial estate   (domain: Domain 7: Mobile platform, IoT, and OT hacking (10%); 7 questions already)
- CEH-d8s1 — 8.1 Cloud models, threats and cloud security   (domain: Domain 8: Cloud computing (5%); 9 questions already)
- CEH-d9s1 — 9.1 Cryptography concepts, algorithms, PKI and cryptanalysis   (domain: Domain 9: Cryptography (5%); 9 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CEH-d1s1: A client's rules of engagement authorise testing of one web application. The tester finds that the application
- CEH-d1s1: During an authorised assessment of a university, the tester finds a legacy print server with a default credent
- CEH-d1s1: A certified tester is asked which model an organisation should use to describe the stages of an intrusion from
- CEH-d1s1: Which two statements correctly distinguish the phases of the hacking process as the CEH blueprint presents the
- CEH-d1s1: A client asks the tester to explain, in the report, why the OSSTMM is described as a measurable methodology wh
- CEH-d1s1: A tester is asked which framework an organisation's board would use to see whether its security practice cover
- CEH-d1s1: A client asks what the difference is between the Cyber Kill Chain and MITRE ATT&CK, and why an assessment shou
- CEH-d1s1: Which two statements correctly describe what the rules of engagement are for in an authorised engagement. The 
- CEH-d1s1: A certified tester is asked by a friend to test a system the friend owns without writing anything down. The te
- CEH-d2s1: An authorised tester's rules of engagement say nothing about passive collection, and a search engine returns a
- CEH-d2s1: Which two tools in the blueprint produce a graph of the relationships between entities rather than a list of r
- CEH-d2s1: A tester in an authorised engagement reads a web server's banner and the product version it reports does not m
- CEH-d2s1: An engagement covers a client's web application only. The engagement is running inside the agreed window, and 
- CEH-d2s1: Which two statements correctly describe what certificate transparency logs contribute to reconnaissance. The e
- CEH-d2s1: A tester needs to find subdomains for a domain that is in scope, without generating traffic to it. The client'
- CEH-d2s1: An engagement's tester finds that a client's public web pages contain a commented-out internal host name and a
- CEH-d2s1: A tester is asked why the reconnaissance phase of an engagement begins with passive collection rather than wit
- CEH-d2s2: Two hosts in an authorised client's range do not answer a ping sweep. The client's own documentation describes
- CEH-d2s2: Which two statements correctly describe how a SYN scan differs from a TCP connect scan in an authorised engage
- CEH-d2s2: A client's intrusion detection system alerts on the tester's host discovery sweep during an authorised engagem
- CEH-d2s2: Which two techniques does the blueprint name as ways for a scanner to get past a firewall or an intrusion dete
- CEH-d2s2: During an authorised engagement the tester wants to know what product and version are behind an open port. The
- CEH-d2s2: An operating system fingerprint in an authorised assessment matches two different stacks equally well. The cli
- CEH-d2s2: A client asks the tester to explain why a scan finds a host that the client's own inventory says was decommiss
- CEH-d2s2: Which two statements correctly describe what the ARP scan does, and why its use is limited to a local segment.
- CEH-d2s2: A tester in an authorised engagement needs to identify what is listening on a specific port without altering t
- CEH-d2s3: During an authorised enumeration the tester queries a directory with no credentials and receives a full list o
- CEH-d2s3: An engagement's enumeration reveals that a help-desk account belongs to a group delegated to administer the do
- CEH-d2s3: Why does the blueprint include NTP among the services a tester enumerates during an authorised engagement. The
- CEH-d2s3: Which two statements correctly describe what SMB and NetBIOS enumeration typically reveals on an authorised Wi
- CEH-d2s3: A tester in an authorised engagement enumerates a mail server and finds that it accepts mail for accounts that
- CEH-d2s3: An engagement's rules of engagement permit scanning the named hosts but say nothing about authenticating to an
- CEH-d2s3: Which two statements correctly describe what a DNS zone transfer reveals, and what it tells the tester. The en
- CEH-d2s3: During an authorised enumeration the tester finds a service account credential in a readable configuration fil
- CEH-d3s1: A tester runs an authenticated vulnerability scan against an authorised client's estate and produces the tool'
- CEH-d3s1: Which two statements correctly distinguish a worm from a virus in an authorised engagement. The engagement let
- CEH-d3s1: Why is a rainbow table attack defeated by salting a password hash, in an authorised credential audit. The clie
- CEH-d3s1: During an authorised assessment the tester is asked to demonstrate that a client workstation can be made persi
- CEH-d3s1: Which two statements correctly describe what makes an advanced persistent threat different from ordinary malwa
- CEH-d3s1: A client has anti-malware deployed on every workstation and asks whether the estate is protected against filel
- CEH-d3s1: Which two techniques does the blueprint name for raising privilege on a host after the tester has obtained an 
- CEH-d3s1: An authorised engagement's tester finds a published weakness with a base score of 9.8 and no working exploit. 
- CEH-d3s1: A tester is asked what sandbox analysis is for in an authorised engagement. The client's security policy requi
- CEH-d3s1: Which two statements correctly describe what the Metasploit framework contributes inside an authorised engagem
- CEH-d3s1: A tester in an authorised engagement finds that a service on the target runs with administrative rights and ac
- CEH-d3s2: In an authorised engagement the tester finds a public exploit for a weakness on a named appliance. The engagem
- CEH-d3s2: Which two statements correctly distinguish what Seatbelt and Mimikatz are used for during an authorised host a
- CEH-d3s2: A tester has recovered a domain administrator credential from a workstation's memory in an authorised engageme
- CEH-d3s2: Which two statements correctly describe what the blueprint means by the Certify tool in an authorised engageme
- CEH-d3s2: Why do the blueprint's host-level techniques so often use the legitimate tools that ship with the operating sy
- CEH-d3s2: Which two statements correctly describe what a sandbox analysis contributes to an authorised engagement. The e
- CEH-d3s2: An authorised tester finds a misconfigured service that runs with administrative rights and loads a program fr
- CEH-d3s2: Why does an engagement's rules of engagement usually list the artifacts the tester must remove. The engagement
- CEH-d3s2: Which two statements correctly describe what a vulnerability assessment report should contain for the client i
- CEH-d3s2: A tester needs to collect a picture of a host's configuration and security state during an authorised engageme
- CEH-d3s2: Which two statements correctly describe the difference between the exploit frameworks and the manual technique
- CEH-d3s2: A tester in an authorised engagement needs to run a command on a remote Windows host as the system account. Th
- CEH-d4s1: Why is fragmentation a technique against an intrusion detection sensor rather than against a firewall. The cli
- CEH-d4s1: A tester wants to get past a firewall that permits a single protocol for the application's traffic. The engage
- CEH-d4s1: A tester in an authorised engagement sends the permitted tunnelling traffic and the client's prevention system
- CEH-d4s1: Why does an intrusion prevention system failure matter more than an intrusion detection system failure in a cl
- CEH-d4s1: A tester finds a host on the client's estate that answers promptly and serves a realistic banner but appears i
- CEH-d4s1: Which two statements correctly describe what a timing-based evasion technique exploits. The client's security 
- CEH-d4s1: An authorised tester wants to check whether the client's network access control client really refuses a device
- CEH-d4s1: Why does the blueprint pair every evasion technique with a detection, and why does the report have to carry bo
- CEH-d4s1: A client asks which of its controls an evasion test is most likely to disturb, and why. The engagement letter 
- CEH-d4s1: Which two statements correctly describe what a client needs in its rules of engagement for the perimeter domai
- CEH-d4s1: Why does the blueprint describe a honeypot as something the tester has to detect, rather than as a control on 
- CEH-d4s1: A tester in an authorised engagement finds that the client's firewall permits a protocol that another protocol
- CEH-d4s1: A tester has proved that the client's intrusion detection system does not reassemble fragmented traffic before
- CEH-d4s1: Which two statements correctly describe what happens to an evasion test when the client's control blocks it. T
- CEH-d4s2: An engagement's rules of engagement exclude denial of service, but the tester finds an internet-facing service
- CEH-d4s2: Which two statements correctly distinguish ARP poisoning from DNS poisoning in an authorised network assessmen
- CEH-d4s2: Which two social engineering channels does the CEH blueprint name, and how do they differ. The client's own wr
- CEH-d4s2: An authorised tester wants to flood a switch's address table so that all traffic is forwarded to one port, in 
- CEH-d4s2: Which two statements correctly describe what a botnet is and why the blueprint treats a distributed denial of 
- CEH-d4s2: During an authorised engagement a tester captures traffic on a client segment and sees a management interface 
- CEH-d4s2: A tester in an authorised engagement wants to see whether a client's staff will trust an email that appears to
- CEH-d4s2: Which two statements correctly describe what a honeypot is and what it does to an attacker inside an authorise
- CEH-d4s2: An authorised tester captures traffic and sees that one workstation's session cookie is visible to everything 
- CEH-d4s2: Which two statements correctly describe the difference between sniffing and a protocol capture as evidence in 
- CEH-d4s2: A client asks why their staff fell for a whaling attempt that used a real internal signature. The client's sec
- CEH-d4s3: During an authorised web application assessment the tester presents a session cookie captured from another ses
- CEH-d4s3: A tester in an authorised engagement wants to demonstrate that a client's firewall can be evaded by tunnelling
- CEH-d4s3: Which two statements correctly describe how an intrusion prevention system differs from an intrusion detection
- CEH-d4s3: A tester reports that the client's intrusion detection system was evaded because no alert was raised during th
- CEH-d4s3: A tester is assessing a client's ability to detect a tunnelled channel that carries traffic inside an permitte
- CEH-d4s3: During an authorised assessment the tester finds a system on the client's network that is unexpectedly easy to
- CEH-d4s3: Which two statements correctly describe how network-level session hijacking differs from application-level hij
- CEH-d4s3: A client's network access control admits devices that should not be on the internal segment, and the engagemen
- CEH-d4s3: A tester pads the payload of an exploit with null bytes so that the signature in the client's intrusion detect
- CEH-d4s3: A client asks why the tester wants to tunnel traffic inside a permitted protocol during the engagement. The cl
- CEH-d4s3: Which two statements correctly describe why a session token should be treated as a credential in its own right
- CEH-d4s3: A tester's attempt to evade the client's intrusion prevention system is blocked immediately and raises an aler
- CEH-d4s3: Which two statements correctly describe what the blueprint means by the term 'evasion' in the context of perim
- CEH-d5s1: During an authorised application assessment the tester finds that the administrative interface of a client's a
- CEH-d5s1: A client runs a WordPress site and the tester identifies a plugin and its installed version during an authoris
- CEH-d5s1: An application validates the format of a price in the browser before sending it to the server, and the server 
- CEH-d5s1: Which two tools in the blueprint does the tester use to record and rewrite the requests an application receive
- CEH-d5s1: An authorised tester wants to confirm a parameter is injectable without altering any of the client's data. The
- CEH-d5s1: Why does the blueprint's web application methodology begin with footprinting the web infrastructure before ana
- CEH-d5s1: Which two statements correctly describe what the blueprint means by broken access control in a web application
- CEH-d5s1: A client's web server exposes a directory listing that reveals backup files. The client's own audit is the ben
- CEH-d5s1: Which two statements correctly describe what the blueprint means by the security misconfiguration weakness cla
- CEH-d5s2: An authorised tester finds a parameter whose injection can only be inferred from the application's behaviour. 
- CEH-d5s2: During an authorised assessment of a client's mobile application, the tester finds that the API checks the cal
- CEH-d5s2: An application registers a callback URL with a payment provider, so that the provider can tell the application
- CEH-d5s2: Which two statements correctly describe how the blueprint says a session should be protected. The engagement l
- CEH-d5s2: An authorised tester finds that a web application will execute a script placed in a file it accepts from an up
- CEH-d5s2: A client asks why the tester wants to prove an injection using a payload that returns a constant rather than o
- CEH-d5s2: Which two statements correctly describe what the blueprint means by web application logic attacks. The client'
- CEH-d5s2: A client asks what the blueprint means by attacking the shared environment in a web application test. The clie
- CEH-d6s1: During an authorised wireless assessment the tester finds an access point on the client's floor that is not in
- CEH-d6s1: An authorised tester sends a deauthentication frame to a client on the client's wireless network, and the clie
- CEH-d6s1: Which two statements correctly describe the WPS pin attack and the weakness it exploits. The assessment report
- CEH-d6s1: Which two statements correctly distinguish bluejacking from bluesnarfing, as the blueprint describes them. The
- CEH-d6s1: A client uses WPA2 with a long passphrase and asks whether its wireless network is secure. The assessment repo
- CEH-d6s1: Which two statements correctly describe wardriving, as the blueprint uses the term. The scope of the engagemen
- CEH-d6s1: A client's assessment finds that an older access point still accepts WEP on one SSID, while the rest of the es
- CEH-d6s1: A client says its wireless network is inside the building and therefore secure. The tester has to record the e
- CEH-d7s1: During an authorised mobile assessment the tester finds that an application requests access to the device's co
- CEH-d7s1: An authorised assessment of a client's connected devices finds that the fleet still uses the credentials the d
- CEH-d7s1: Which two tools in the blueprint does the tester use to analyse a mobile application. The engagement plan name
- CEH-d7s1: A client has thousands of connected devices and an asset register that is two years out of date. The assessmen
- CEH-d7s1: Why does the blueprint say an IoT device that cannot be patched is a different problem from a server that cann
- CEH-d7s1: An authorised tester finds that a connected device collects precise location data and sends it to a third part
- CEH-d7s1: Which two statements correctly describe the mobile device management control the blueprint names for this doma
- CEH-d7s2: During an authorised assessment of a client's plant the tester finds that the engineering workstation can reac
- CEH-d7s2: Why does the blueprint place availability and safety ahead of confidentiality in an industrial context. The as
- CEH-d7s2: Which two statements correctly describe what the blueprint calls the components of an industrial control syste
- CEH-d7s2: An authorised tester is told that the client has an air gap between the plant network and the business network
- CEH-d7s2: Which two statements correctly describe the blueprint's OT attack techniques. The scope of the engagement and 
- CEH-d7s2: A client asks why an industrial control system assessment cannot be scoped and run in the same way as a server
- CEH-d7s2: Why does a safety instrumented system that shares a network with the process it protects matter in an authoris
- CEH-d8s1: A client says its cloud provider holds an audited certification, so the client's cloud configuration is secure
- CEH-d8s1: During an authorised cloud assessment the tester finds an identity that can read every storage bucket, create 
- CEH-d8s1: Which two statements correctly describe what containers change about a cloud workload's attack surface. The en
- CEH-d8s1: A client says it cannot log what happens in its cloud account because the infrastructure is not physically pre
- CEH-d8s1: Which two cloud threats does the blueprint name that a client does not have in a data centre it controls itsel
- CEH-d8s1: An authorised tester is asked how serverless computing changes what a client has to secure. The engagement's r
- CEH-d8s1: An authorised assessment finds a container running with the host's filesystem mounted inside it and with eleva
- CEH-d8s1: Which two statements correctly describe the shared responsibility model's effect on who secures the cloud plat
- CEH-d8s1: Why does the blueprint treat cloud attacks as configuration and credential problems rather than as exploits ag
- CEH-d9s1: A client says its customer records are protected at rest because every field is hashed before it is stored. Th
- CEH-d9s1: A client protects a file store with a key that has not changed in four years and is shared with a second syste
- CEH-d9s1: Which two statements correctly describe the role of the certificate authority in a public key infrastructure. 
- CEH-d9s1: Why does a real protocol use an asymmetric algorithm to agree a session key and then use a symmetric cipher fo
- CEH-d9s1: Which two statements correctly describe what a digital signature proves. The engagement plan names this as one
- CEH-d9s1: Which two statements correctly distinguish a rainbow table attack from a dictionary attack. The engagement let
- CEH-d9s1: Which two algorithms does the blueprint name that an assessor should treat as too weak for new designs. The cl
- CEH-d9s1: An authorised assessment finds that a client stores its password hashes without a salt. The client's security 
- CEH-d9s1: Which two statements correctly describe what the Diffie-Hellman algorithm does in a protocol. The assessment r

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
