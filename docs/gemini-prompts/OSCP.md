# OSCP — Offensive Security Certified Professional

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

- **Exam code:** OSCP
- **Course slug:** offensive-security-certified-professional
- **Examining body:** Offensive Security
- **The bank has 205 questions. The floor is 300, so it needs 95 more — this round should bring 40.**

## The published blueprint

Active Directory Attacks
Web Application Attacks
Buffer Overflow Exploitation
Privilege Escalation
Client-Side Attacks
Port Scanning
Exploit Modification and Troubleshooting
Network Attacks
Password Attacks

## Where the facts come from

- the examination page: https://www.offsec.com/courses/oscp-exam

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OSCP-d1s1 — Enumerating an Active Directory domain   (domain: Active Directory Attacks; 4 questions already)
- OSCP-d1s2 — How Active Directory authenticates: NTLM and Kerberos   (domain: Active Directory Attacks; 5 questions already)
- OSCP-d1s3 — Delegation, service accounts and ticket abuse   (domain: Active Directory Attacks; 5 questions already)
- OSCP-d1s4 — Group and ACL abuse, and relaying authentication   (domain: Active Directory Attacks; 5 questions already)
- OSCP-d1s5 — The domain controller: from a user to the domain   (domain: Active Directory Attacks; 5 questions already)
- OSCP-d2s1 — Mapping a web application and the OWASP Top Ten   (domain: Web Application Attacks; 3 questions already)
- OSCP-d2s2 — SQL injection: reading and changing the database   (domain: Web Application Attacks; 5 questions already)
- OSCP-d2s3 — Cross-site scripting: running code in another user browser   (domain: Web Application Attacks; 5 questions already)
- OSCP-d2s4 — Server-side request forgery and file inclusion   (domain: Web Application Attacks; 5 questions already)
- OSCP-d2s5 — Unsafe deserialisation and reading the application logic   (domain: Web Application Attacks; 5 questions already)
- OSCP-d3s1 — The stack, the buffer and the return address   (domain: Buffer Overflow Exploitation; 4 questions already)
- OSCP-d3s2 — Shellcode: writing it, encoding it, placing it   (domain: Buffer Overflow Exploitation; 4 questions already)
- OSCP-d3s3 — The defences: ASLR, NX and stack canaries   (domain: Buffer Overflow Exploitation; 4 questions already)
- OSCP-d3s4 — Building the exploit and reading the crash   (domain: Buffer Overflow Exploitation; 4 questions already)
- OSCP-d3s5 — What a memory corruption finding must show   (domain: Buffer Overflow Exploitation; 5 questions already)
- OSCP-d4s1 — Linux enumeration: what the account can really do   (domain: Privilege Escalation; 4 questions already)
- OSCP-d4s2 — SUID, SGID and file capabilities   (domain: Privilege Escalation; 4 questions already)
- OSCP-d4s3 — Cron, systemd and writable service files   (domain: Privilege Escalation; 4 questions already)
- OSCP-d4s4 — Windows tokens, services and unquoted paths   (domain: Privilege Escalation; 5 questions already)
- OSCP-d4s5 — AlwaysInstallElevated, library hijacking and token impersonation   (domain: Privilege Escalation; 5 questions already)
- OSCP-d5s1 — Why client-side attacks still matter   (domain: Client-Side Attacks; 4 questions already)
- OSCP-d5s2 — Office documents and macros   (domain: Client-Side Attacks; 4 questions already)
- OSCP-d5s3 — Windows library files and shortcut files   (domain: Client-Side Attacks; 4 questions already)
- OSCP-d5s4 — Delivery inside an authorised engagement   (domain: Client-Side Attacks; 4 questions already)
- OSCP-d5s5 — Reporting a client-side finding   (domain: Client-Side Attacks; 5 questions already)
- OSCP-d6s1 — Host discovery and the scan plan   (domain: Port Scanning; 4 questions already)
- OSCP-d6s2 — How the TCP and UDP scans work   (domain: Port Scanning; 5 questions already)
- OSCP-d6s3 — Nmap scan types and what the fingerprints mean   (domain: Port Scanning; 5 questions already)
- OSCP-d6s4 — Service enumeration with the scripting engine   (domain: Port Scanning; 5 questions already)
- OSCP-d6s5 — Why the scan is not the job   (domain: Port Scanning; 5 questions already)
- OSCP-d7s1 — Why a public exploit stops working on a patched target   (domain: Exploit Modification and Troubleshooting; 4 questions already)
- OSCP-d7s2 — Reading a crash: the fault address, the offsets and the core dump   (domain: Exploit Modification and Troubleshooting; 4 questions already)
- OSCP-d7s3 — Rebuilding an exploit: cross-compiling, payloads and encoders   (domain: Exploit Modification and Troubleshooting; 5 questions already)
- OSCP-d7s4 — Troubleshooting a web application exploit   (domain: Exploit Modification and Troubleshooting; 5 questions already)
- OSCP-d7s5 — The engagement: the clock, the targets and the evidence   (domain: Exploit Modification and Troubleshooting; 5 questions already)
- OSCP-d7s6 — From notes to report: the client report and the technical report   (domain: Exploit Modification and Troubleshooting; 5 questions already)
- OSCP-d8s1 — Relay: making one service authenticate to another   (domain: Network Attacks; 3 questions already)
- OSCP-d8s2 — Pivoting: reaching the next segment   (domain: Network Attacks; 3 questions already)
- OSCP-d8s3 — Tunnelling: carrying traffic through a host   (domain: Network Attacks; 3 questions already)
- OSCP-d8s4 — Pivoting inside Active Directory   (domain: Network Attacks; 3 questions already)
- OSCP-d8s5 — Reporting a network attack   (domain: Network Attacks; 3 questions already)
- OSCP-d9s1 — Password attacks against a network   (domain: Password Attacks; 13 questions already)
- OSCP-d9s2 — Password attacks in an engagement   (domain: Password Attacks; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OSCP-d1s1: A client engagement covers one workstation and the domain northwind.local, with a low-privilege account svc_he
- OSCP-d1s1: The scope for the Redfern Clinic test names one domain controller, 192.168.50.10, and one application server. 
- OSCP-d1s1: During the Halversen Group engagement you load SharpHound output into BloodHound and see a path of four hops f
- OSCP-d1s1: During the authorised Trellis Group engagement, a tester enumerates a domain and starts writing notes. Which t
- OSCP-d1s2: In the authorised Calder Marine engagement you capture an NTLM response during a session to a file server insi
- OSCP-d1s2: A tester on the authorised Trellis Foods engagement requests a service ticket for an account named svc_backup,
- OSCP-d1s2: A tester on the authorised Fenwick Foods engagement is explaining Kerberos to the client after finding a servi
- OSCP-d1s2: The Beauchamp Foods engagement has one domain account, ga_deploy, flagged so that pre-authentication is not re
- OSCP-d1s2: A tester on the authorised Calder Marine engagement finds that one account in the domain does not require pre-
- OSCP-d1s3: During the authorised Kestrel Foods engagement, enumeration shows that the account svc_backup is flagged for u
- OSCP-d1s3: A tester with a shell on the in-scope application server of the authorised Dunmore Trust engagement finds a se
- OSCP-d1s3: A tester on the authorised Wexford Retail engagement has found a delegation setting and needs to explain it to
- OSCP-d1s3: In the authorised Perch Analytics engagement you hold the password hash of a service account taken from an in-
- OSCP-d1s3: A tester on the authorised Lakeview Clinic engagement has found a service account with a long-lived password o
- OSCP-d1s4: During the authorised Severn Analytics engagement, the graph shows the group Service Operators holds GenericAl
- OSCP-d1s4: A tester on the authorised Lakeshore Foods engagement finds that an ordinary domain account holds the right to
- OSCP-d1s4: During the authorised Halcyon Group engagement the tester checks whether the in-scope web application can be u
- OSCP-d1s4: On the authorised Halcyon Group engagement, the internal web application in scope answers NTLM and the client 
- OSCP-d1s4: A tester on the authorised Halcyon Group engagement holds write access to a user object in the directory. Whic
- OSCP-d1s5: In the authorised Merribee Foods engagement your final step on the domain controller gives you the domain secu
- OSCP-d1s5: A tester on the authorised Cobalt Harbour engagement can write to the domain object itself but holds no member
- OSCP-d1s5: A tester on the authorised Cobalt Harbour engagement reaches the domain controller at the end of the chain and
- OSCP-d1s5: The Marbury Group engagement asks how they should prioritise fixing a path that goes from a normal user accoun
- OSCP-d1s5: A tester on the authorised Trellis Utilities engagement reads the domain controller at the end of the chain an
- OSCP-d2s1: The Northwind Logistics engagement allows testing of one portal and two named endpoints. The portal calls an i
- OSCP-d2s1: A tester on the authorised Calder Marine engagement maps a web application and finds a page that takes an orde
- OSCP-d2s1: A tester on the authorised Trellis Group engagement is asked to explain the OWASP Top Ten to the client securi
- OSCP-d2s2: During the authorised Northwind Logistics engagement, the portal search page returns a database error when the
- OSCP-d2s2: On the authorised Fenwick Foods engagement the tester sends a boolean condition twice, and the first response 
- OSCP-d2s2: The client of the authorised Calder Marine engagement asks the tester to prove the injection in the portal sea
- OSCP-d2s2: A tester on the authorised Lakeview Clinic engagement proves an injection in the portal search page and the cl
- OSCP-d2s2: A tester on the authorised Meridian Bank engagement cannot read the output of an injection, so the answer has 
- OSCP-d2s3: During the authorised Lakeview Clinic engagement, the tester stores a script payload in a support ticket and a
- OSCP-d2s3: A tester on the authorised Fenwick Foods engagement finds that the session cookie of the in-scope portal carri
- OSCP-d2s3: A tester on the authorised Halcyon Group engagement is asked to explain the three kinds of cross-site scriptin
- OSCP-d2s3: The client of the authorised Trellis Utilities engagement asks the tester to demonstrate a scripting weakness 
- OSCP-d2s3: A tester on the authorised Cobalt Harbour engagement reviews the session cookie of the in-scope portal and fin
- OSCP-d2s4: During the authorised Halcyon Group engagement, a profile picture feature in the in-scope portal fetches a URL
- OSCP-d2s4: A tester on the authorised Wexford Retail engagement proves a request forgery and receives the cloud instance 
- OSCP-d2s4: A tester on the authorised Merribee Foods engagement includes a file through a template parameter in the in-sc
- OSCP-d2s4: On the authorised Merribee Foods engagement the tester needs to show that a local file inclusion reaches a con
- OSCP-d2s4: A tester on the authorised Lakeview Clinic engagement reads a file through a PHP wrapper during a file inclusi
- OSCP-d2s5: During the authorised Northwind Logistics engagement the tester changes a value the portal sends back to the b
- OSCP-d2s5: A tester on the authorised Trellis Utilities engagement reads the price of a laptop into the basket request, c
- OSCP-d2s5: A tester on the authorised Cobalt Harbour engagement finds that the application rebuilds an object from a valu
- OSCP-d2s5: On the authorised Lakeview Clinic engagement the tester applies the same discount code twice to one order and 
- OSCP-d2s5: A tester on the authorised Meridian Bank engagement is asked to name the logic flaws that scanners report leas
- OSCP-d3s1: On the authorised Fenwick Foods engagement the tester runs a copy of the client program with a long input and 
- OSCP-d3s1: During the authorised Lakeview Clinic engagement the tester overwrites the return address with a value that is
- OSCP-d3s1: During the authorised Northwind Logistics engagement, the tester has to explain this behaviour to the client a
- OSCP-d3s1: A tester on the authorised Meridian Bank engagement is told that the client program runs on a machine where th
- OSCP-d3s2: During the authorised Meridian Bank engagement the tester encodes a shellcode payload and the program now cras
- OSCP-d3s2: A tester on the authorised Lakeview Clinic engagement finds that the raw shellcode holds a null byte, so the c
- OSCP-d3s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d3s2: On the authorised Cobalt Harbour engagement the tester has shellcode that works in a lab machine and fails aga
- OSCP-d3s3: On the authorised Halcyon Group engagement the tester copies the client program and finds the stack is marked 
- OSCP-d3s3: A tester on the authorised Meridian Bank engagement finds that code on the stack will not run because the stac
- OSCP-d3s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d3s3: The client of the authorised Lakeview Clinic engagement asks the tester to explain, in plain words, what a mis
- OSCP-d3s4: During the authorised Halcyon Group engagement the tester changes three parts of the payload at once and the p
- OSCP-d3s4: A tester on the authorised Lakeview Clinic engagement reads a crash report showing a faulting address that loo
- OSCP-d3s4: The client of the authorised Trellis Utilities engagement asks how the tester will show that a target was owne
- OSCP-d3s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d3s5: On the authorised Northwind Logistics engagement the tester has proven an unchecked copy into a fixed buffer o
- OSCP-d3s5: The client of the authorised Lakeview Clinic engagement asks why the finding has to include the exact bytes th
- OSCP-d3s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d3s5: During the authorised Cobalt Harbour engagement the tester owns a host and writes up the finding for the clien
- OSCP-d3s5: In the authorised Wexford Retail engagement, the tester is asked whether this behaviour is a real risk to the 
- OSCP-d4s1: During the authorised Wexford Retail engagement the tester has a low-privilege shell on an in-scope Linux host
- OSCP-d4s1: A tester on the authorised Trellis Utilities engagement finds that a directory early in the PATH of a privileg
- OSCP-d4s1: On the authorised Halcyon Group engagement the tester runs id on the in-scope host and sees the account belong
- OSCP-d4s1: During the authorised Northwind Logistics engagement, the tester has to explain this behaviour to the client a
- OSCP-d4s2: On the authorised Kestrel Foods engagement the tester finds a backup program owned by root that carries the se
- OSCP-d4s2: During the authorised Trellis Utilities engagement the tester lists the set user programs on the in-scope host
- OSCP-d4s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d4s2: A tester on the authorised Arlington Media engagement finds a directory that carries the set group bit and tha
- OSCP-d4s3: During the authorised Wexford Retail engagement the tester finds a cron entry that runs a script in a director
- OSCP-d4s3: On the authorised Halcyon Group engagement the tester can write to a directory that comes first in the PATH us
- OSCP-d4s3: A tester on the authorised Trellis Utilities engagement has edited a script that a scheduled task runs as the 
- OSCP-d4s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d4s4: During the authorised Wexford Retail engagement the tester finds a Windows service whose path is not quoted an
- OSCP-d4s4: On the authorised Halcyon Group engagement the tester finds that the binary of a Windows service sits in a dir
- OSCP-d4s4: A tester on the authorised Trellis Utilities engagement wants to prove that a writable service binary leads to
- OSCP-d4s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d4s4: The client of the authorised Lakeview Clinic engagement asks which account a service that starts before anyone
- OSCP-d4s5: During the authorised Halcyon Group engagement the tester finds the AlwaysInstallElevated settings enabled on 
- OSCP-d4s5: On the authorised Kestrel Foods engagement the tester finds a privileged program on an in-scope host that load
- OSCP-d4s5: The client of the authorised Cobalt Harbour engagement asks the tester to prove a token impersonation weakness
- OSCP-d4s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d4s5: On the authorised Trellis Utilities engagement the tester is asked what makes a library hijack worth reporting
- OSCP-d5s1: During the authorised Northwind Logistics engagement the rules of engagement name three finance users and say 
- OSCP-d5s1: On the authorised Trellis Utilities engagement the client workstation blocks the payloads the tester has prepa
- OSCP-d5s1: During the authorised Northwind Logistics engagement, the tester has to confirm this with the client engineer 
- OSCP-d5s1: The client of the authorised Lakeview Clinic engagement asks what the tester will hand over at the end of a cl
- OSCP-d5s2: During the authorised Northwind Logistics engagement the tester sends a document to a finance user and the mac
- OSCP-d5s2: On the authorised Halcyon Group engagement the client asks what a trusted location on their office installatio
- OSCP-d5s2: During the authorised Kestrel Foods engagement the tester is asked which of these two payloads is the right on
- OSCP-d5s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d5s3: During the authorised Wexford Retail engagement the tester finds a program on the in-scope workstation that lo
- OSCP-d5s3: On the authorised Lakeview Clinic engagement the tester prepares a shortcut file for a program that runs with 
- OSCP-d5s3: During the authorised Trellis Utilities engagement the client asks whether a shortcut file and a library file 
- OSCP-d5s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d5s4: During the authorised Cobalt Harbour engagement the tester has drafted a message and wants to check the wordin
- OSCP-d5s4: On the authorised Trellis Utilities engagement one of the finance users replies to the test message asking whe
- OSCP-d5s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d5s4: During the authorised Lakeview Clinic engagement a user forwards the test message to the client security team,
- OSCP-d5s5: During the authorised Northwind Logistics engagement the tester writes up a client-side finding. Which orderin
- OSCP-d5s5: On the authorised Lakeview Clinic engagement the report needs to show that a user opened the test document. Wh
- OSCP-d5s5: The client of the authorised Trellis Utilities engagement asks how the severity of a client-side finding shoul
- OSCP-d5s5: During the authorised Kestrel Foods engagement the tester has to write the client summary for a document-based
- OSCP-d5s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d6s1: The Northwind Logistics engagement names three ranges in scope and excludes the build network because the clie
- OSCP-d6s1: During the authorised Halcyon Group engagement a host in the in-scope range does not answer an ICMP echo reque
- OSCP-d6s1: On the authorised Kestrel Foods engagement the tester writes the scan plan before the first sweep begins. Whic
- OSCP-d6s1: During the authorised Northwind Logistics engagement, the tester has to confirm this with the client engineer 
- OSCP-d6s2: During the authorised Wexford Retail engagement a SYN scan against an in-scope host returns a reset for one po
- OSCP-d6s2: On the authorised Lakeview Clinic engagement the tester runs an acknowledgement scan against an in-scope host 
- OSCP-d6s2: During the authorised Trellis Utilities engagement the tester needs to cover a UDP range before the end of the
- OSCP-d6s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d6s2: The client of the authorised Meridian Bank engagement asks why the tester does not simply use the fastest scan
- OSCP-d6s3: During the authorised Northwind Logistics engagement a version scan reports a document service at version 2.4.
- OSCP-d6s3: On the authorised Halcyon Group engagement the tester runs the scan against a host that drops the SYN packets 
- OSCP-d6s3: During the authorised Lakeview Clinic engagement the scan output shows one port as filtered. What is the most 
- OSCP-d6s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d6s3: The client of the authorised Kestrel Foods engagement asks what the scan output proves on its own. Which answe
- OSCP-d6s4: During the authorised Northwind Logistics engagement the tester finds a script that tries a list of common pas
- OSCP-d6s4: On the authorised Lakeview Clinic engagement the tester is about to run an unfamiliar script against an in-sco
- OSCP-d6s4: During the authorised Halcyon Group engagement a safe enumeration script asks a file service whether anonymous
- OSCP-d6s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d6s4: The client of the authorised Trellis Utilities engagement asks what the tester will record about a script run 
- OSCP-d6s5: During the authorised Northwind Logistics engagement a scan finds a service running a version with a published
- OSCP-d6s5: On the authorised Trellis Utilities engagement the tester reaches the second client machine and finds two more
- OSCP-d6s5: The client of the authorised Lakeview Clinic engagement asks what they get from the scanning phase when the te
- OSCP-d6s5: During the authorised Halcyon Group engagement the tester is asked to justify the time spent on reading docume
- OSCP-d6s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d7s1: During the authorised Northwind Logistics engagement a public exploit does not work against the in-scope host.
- OSCP-d7s1: On the authorised Lakeview Clinic engagement the tester confirms that the host runs a release that fixed the w
- OSCP-d7s1: During the authorised Trellis Utilities engagement the service on the target is the same version as the one th
- OSCP-d7s1: During the authorised Northwind Logistics engagement, the tester has to confirm this with the client engineer 
- OSCP-d7s2: During the authorised Wexford Retail engagement the crash on the test copy shows a target address made of the 
- OSCP-d7s2: On the authorised Kestrel Foods engagement the tester has a core dump from the crash on the copy of the client
- OSCP-d7s2: During the authorised Meridian Bank engagement the program on the test copy exits with an error and produces n
- OSCP-d7s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d7s3: During the authorised Halcyon Group engagement the tester encodes the payload of an exploit and the program st
- OSCP-d7s3: On the authorised Cobalt Harbour engagement the target host moves its addresses on every run. The client is wa
- OSCP-d7s3: During the authorised Wexford Retail engagement the tester has modified a public exploit and the report has to
- OSCP-d7s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d7s3: The client of the authorised Kestrel Foods engagement asks why a staged payload needs a listener and what that
- OSCP-d7s4: During the authorised Northwind Logistics engagement a request to the in-scope portal returns an error page an
- OSCP-d7s4: On the authorised Lakeview Clinic engagement a request returns a success code and the tester assumes the explo
- OSCP-d7s4: During the authorised Trellis Utilities engagement the parameter name in the tester request is the one the exp
- OSCP-d7s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d7s4: The client of the authorised Wexford Retail engagement asks what makes a web finding reproducible for another 
- OSCP-d7s5: During a practice run of the exam engagement the tester has the stand-alone machines and the Active Directory 
- OSCP-d7s5: On the authorised Wexford Retail engagement the tester has the proof file on a target and reads it through a w
- OSCP-d7s5: During the authorised Trellis Utilities engagement the tester has adapted a public exploit and the report has 
- OSCP-d7s5: The client of the authorised Lakeview Clinic engagement asks why the tester writes the report as the work goes
- OSCP-d7s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d7s6: During the authorised Northwind Logistics engagement the client asks for one document that covers both the tec
- OSCP-d7s6: On the authorised Cobalt Harbour engagement the tester has a note that records the command that was run but no
- OSCP-d7s6: The client of the authorised Lakeview Clinic engagement asks which section of the client report tells them wha
- OSCP-d7s6: During the authorised Trellis Utilities engagement the tester is asked to explain the method section of the te
- OSCP-d7s6: During the authorised Northwind Logistics engagement, the tester has to confirm this with the client engineer 
- OSCP-d8s1: During the authorised Northwind Logistics engagement the tester finds a service on an in-scope host that answe
- OSCP-d8s1: The client of the authorised Lakeview Clinic engagement asks what the fix for a relaying finding is. The notes
- OSCP-d8s1: During the authorised Northwind Logistics engagement, the tester has to confirm this with the client engineer 
- OSCP-d8s2: During the authorised Northwind Logistics engagement the tester has a shell on a client host and the server se
- OSCP-d8s2: On the authorised Kestrel Foods engagement the tester finds that the client firewall permits one protocol betw
- OSCP-d8s2: In the authorised Calder Marine test, the client engineer wants this settled before the report is written, so 
- OSCP-d8s3: During the authorised Halcyon Group engagement the control between the tester and the inner segment permits we
- OSCP-d8s3: On the authorised Trellis Utilities engagement the tester sets up a tunnel through a client host and the repor
- OSCP-d8s3: During the authorised Fenwick Foods engagement, the tester is documenting this behaviour for the client securi
- OSCP-d8s4: During the authorised Northwind Logistics engagement the graph shows that a client machine is trusted by the d
- OSCP-d8s4: The client of the authorised Halcyon Group engagement asks which part of the domain the tester thinks should b
- OSCP-d8s4: In the authorised Lakeview Clinic engagement, the tester confirms this with the client engineer before writing
- OSCP-d8s5: During the authorised Northwind Logistics engagement the tester has to write up a domain pivot. The client is 
- OSCP-d8s5: The client of the authorised Kestrel Foods engagement asks what the tester will do about the forwards that wer
- OSCP-d8s5: During the authorised Halcyon Group assessment, the client asks the tester to confirm what this means in pract
- OSCP-d9s1: The Redfern Clinic engagement covers 120 staff accounts on one Windows domain, and the client's password polic
- OSCP-d9s1: A tester on the Redfern Clinic engagement recovers an NT hash from a backup file the client provided for revie
- OSCP-d9s1: A Redfern Clinic password audit covers three stores: an old Linux server with MD5 hashes, a modern web applica
- OSCP-d9s1: On the Redfern Clinic domain a tester captures the NT hash of a workstation administrator and has no idea what
- OSCP-d9s1: During the Redfern Clinic engagement a tester lists the service principal names and finds that svc_backup hold
- OSCP-d9s1: Two testers compare Kerberoasting and AS-REP roasting against the Redfern Clinic domain, where one service acc
- OSCP-d9s1: The Redfern Clinic client asks a tester to justify a spray they ran overnight against the staff accounts. Whic
- OSCP-d9s1: A Redfern Clinic defender notices a burst of service ticket requests in the domain controller's event log. Whi
- OSCP-d9s1: A tester holds two candidate passwords and two hashes to work with: one MD5 from an old file server and one bc
- OSCP-d9s1: A tester holds a list of email addresses and passwords taken from a breach of a different online shop, and the
- OSCP-d9s1: The Redfern Clinic detection engineer asks which two events to alert on for credential attacks against the dom
- OSCP-d9s1: A tester reads the NT hash of a domain administrator and then uses it against a file server where the same acc
- OSCP-d9s1: The Halvorsen Freight policy asks for twelve characters and one symbol, and the tester has four authorised hou
- OSCP-d9s2: Before a tester runs any credential checks against the Halvorsen Freight estate, the client asks which require
- OSCP-d9s2: A tester is writing the credential section of the report for the Halvorsen Freight engagement. Which two entri
- OSCP-d9s2: A tester is about to spray the Halvorsen Freight customer portal and the client has never said what the accoun
- OSCP-d9s2: The Halvorsen Freight policy allows twelve characters with one symbol, and the tester has an hour of authorise
- OSCP-d9s2: A tester is asked by a client contact to test a supplier's web portal that the Halvorsen Freight company does 
- OSCP-d9s2: The Halvorsen Freight security manager asks the tester to put the working service-account password into the re
- OSCP-d9s2: A tester finishes the credential work on the Halvorsen Freight estate and still holds a working service accoun
- OSCP-d9s2: The Halvorsen Freight engagement has a written scope and a written set of rules of engagement, and the client 
- OSCP-d9s2: After the Halvorsen Freight engagement the tester recommends enabling multifactor authentication and turning o
- OSCP-d9s2: During a Halvorsen Freight test the tester finds a working administrator password on a file server, and the cl
- OSCP-d9s2: A tester sprays two hundred accounts on the Halvorsen Freight estate at one attempt per second, and the client
- OSCP-d9s2: The Halvorsen Freight scope lists the corporate domain and one file server, and the tester finds that the staf
- OSCP-d9s2: A tester explains to the Halvorsen Freight team that a credential attack is not an exploit. What is the cleare
- OSCP-d9s2: The Halvorsen Freight engagement ends with a report and a set of working credentials. What does the guidance s

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
