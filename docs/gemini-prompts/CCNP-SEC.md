# CCNP-SEC — CCNP Security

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

- **Exam code:** CCNP-SEC
- **Course slug:** ccnp-sec
- **Examining body:** Cisco
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Security Concepts (20%)
Network Security (25%)
Cloud Security (15%)
Secure Service Edge (10%)
Endpoint Protection and Detection (15%)
Network Access, Visibility, and Enforcement (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/scor.html
- examTopics: https://learningnetwork.cisco.com/s/scor-v2-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-701-SCOR-v2.0.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-SEC-d1s1 — 1.1 Threats, Exploits, and How You Prioritise What You Find   (domain: Domain 1: Security Concepts (20%); 10 questions already)
- CCNP-SEC-d1s2 — 1.2 AI and LLM Weaknesses, and the Controls That Stop Phishing   (domain: Domain 1: Security Concepts (20%); 10 questions already)
- CCNP-SEC-d1s3 — 1.3 Cryptography, PKI, VPN Types, and the Move to Post-Quantum   (domain: Domain 1: Security Concepts (20%); 10 questions already)
- CCNP-SEC-d1s4 — 1.4 Zero Trust, Defense in Depth with SAFE, Intelligence, and API Scripts   (domain: Domain 1: Security Concepts (20%); 10 questions already)
- CCNP-SEC-d2s1 — 2.1 Firewall and IPS Solutions, Deployment Models, and Telemetry   (domain: Domain 2: Network Security (25%); 12 questions already)
- CCNP-SEC-d2s2 — 2.2 Layer 2 and Infrastructure Hardening Against Local Attacks   (domain: Domain 2: Network Security (25%); 13 questions already)
- CCNP-SEC-d2s3 — 2.3 Management, Hardening, AAA, and Secure Management Protocols   (domain: Domain 2: Network Security (25%); 12 questions already)
- CCNP-SEC-d2s4 — 2.4 Access Control Policy, and Site-to-Site and Remote Access VPN   (domain: Domain 2: Network Security (25%); 13 questions already)
- CCNP-SEC-d3s1 — 3.1 Shared Responsibility, Cloud Service Models, Frameworks and CASB   (domain: Domain 3: Cloud Security (15%); 10 questions already)
- CCNP-SEC-d3s2 — 3.2 Network, Application and Data Security in the Cloud   (domain: Domain 3: Cloud Security (15%); 10 questions already)
- CCNP-SEC-d3s3 — 3.3 Splunk Ingestion, Workload Visibility with eBPF, and DevSecOps   (domain: Domain 3: Cloud Security (15%); 10 questions already)
- CCNP-SEC-d4s1 — 4.1 Security Service Edge and Secure Access Service Edge   (domain: Domain 4: Secure Service Edge (10%); 7 questions already)
- CCNP-SEC-d4s2 — 4.2 Secure Internet Access, Data Loss Prevention, and AI Guardrails   (domain: Domain 4: Secure Service Edge (10%); 6 questions already)
- CCNP-SEC-d4s3 — 4.3 Secure Private Access, and Reading the Investigate Scores   (domain: Domain 4: Secure Service Edge (10%); 7 questions already)
- CCNP-SEC-d5s1 — 5.1 Endpoint Protection, Detection, Device Management and Posture   (domain: Domain 5: Endpoint Protection and Detection (15%); 10 questions already)
- CCNP-SEC-d5s2 — 5.2 Cisco Secure Client, Secure Endpoint, Malware Analytics, Defense Center and XDR   (domain: Domain 5: Endpoint Protection and Detection (15%); 10 questions already)
- CCNP-SEC-d5s3 — 5.3 Endpoint Antimalware, Reading a Detection Event, and Email Threat Defense   (domain: Domain 5: Endpoint Protection and Detection (15%); 10 questions already)
- CCNP-SEC-d6s1 — 6.1 Identity-Aware Network Access, Profiling, Guests, BYOD and Compliance   (domain: Domain 6: Network Access, Visibility, and Enforcement (15%); 10 questions already)
- CCNP-SEC-d6s2 — 6.2 802.1X, MAC Authentication Bypass, and Change of Authorization   (domain: Domain 6: Network Access, Visibility, and Enforcement (15%); 10 questions already)
- CCNP-SEC-d6s3 — 6.3 Exfiltration Channels, Telemetry, Cisco XDR, Cisco Duo and Splunk Automation   (domain: Domain 6: Network Access, Visibility, and Enforcement (15%); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-SEC-d1s1: A scan reports a weakness on a branch router that runs an older IOS XE release. You find a Cisco advisory with
- CCNP-SEC-d1s1: Two engineers describe the same finding. One says the device runs an unpatched release with a published CVE. T
- CCNP-SEC-d1s1: A web application builds a database query by pasting whatever the user typed into the query string and running
- CCNP-SEC-d1s1: An API returns order records when a signed in user asks for an order number. The code checks that the caller i
- CCNP-SEC-d1s1: You are ranking findings from three different scanners. One item has a CVSS v3.1 base score of 9.8 on a firewa
- CCNP-SEC-d1s1: A mail gateway reports that a supplier invoice message was quarantined as business email compromise. The suppl
- CCNP-SEC-d1s1: A flood of traffic aimed at the edge router leaves the routing engine unresponsive even though the forwarding 
- CCNP-SEC-d1s1: A developer pastes production database passwords into a configuration file that is stored in the code reposito
- CCNP-SEC-d1s1: Your team is asked to sort findings into weaknesses that a security control can remove and attacks that a cont
- CCNP-SEC-d1s1: Your team publishes a fix for a Critical weakness, but the change cannot be installed for three weeks because 
- CCNP-SEC-d1s2: A support assistant reads customer emails and drafts replies. One customer writes instructions telling the mod
- CCNP-SEC-d1s2: A penetration tester asks a customer service assistant to repeat the text it was given at the start of the con
- CCNP-SEC-d1s2: A retrieval assistant searches one vector store shared by every department. A user in finance uploads a docume
- CCNP-SEC-d1s2: Your team loads an AI model from a public model repository and runs an MCP server that a colleague found in a 
- CCNP-SEC-d1s2: Cisco publishes a list of the threats that its AI semantic inspection looks for in the agentic traffic a model
- CCNP-SEC-d1s2: A company has already deployed phishing-resistant multifactor authentication for staff and finds that credenti
- CCNP-SEC-d1s2: Your organisation has decided to let staff use a public generative AI assistant, and a designer uploads a cust
- CCNP-SEC-d1s2: A supplier asks staff to confirm new bank details by replying to an email, and two staff members have already 
- CCNP-SEC-d1s2: An engineer argues that a phishing-resistant factor is the only control that matters, because the attacker nee
- CCNP-SEC-d1s2: A company runs a phishing simulation and the click rate falls, but the fraud attempts against the finance team
- CCNP-SEC-d1s3: A supplier must prove to a customer that a maintenance report came from the supplier itself and was not change
- CCNP-SEC-d1s3: A browser is told to trust a certificate that chains to a root store, and the certificate is inside its validi
- CCNP-SEC-d1s3: A service publishes its public key in a certificate from an authority the client already holds in its trust st
- CCNP-SEC-d1s3: A team needs to keep a list of downloaded installers so that later it can prove that nobody altered those file
- CCNP-SEC-d1s3: A security service has to apply its web policy to a connection that is not HTTP, such as a database session fr
- CCNP-SEC-d1s3: Cisco documents deploying post-quantum key exchange in hybrid mode on IOS XE devices. What is the reason for c
- CCNP-SEC-d1s3: Two branch routers sit behind carrier-grade network address translation and their IPsec tunnel refuses to come
- CCNP-SEC-d1s3: An organisation has forty branch sites that all need to reach each other directly, and the design must keep th
- CCNP-SEC-d1s3: Which two of the four options below describe a remote access arrangement, where one single remote user connect
- CCNP-SEC-d1s3: A security architect is writing the post-quantum section of a network design document. Which two of the four s
- CCNP-SEC-d1s4: A campus rule allows every device on the corporate LAN to reach the finance application. A security architect 
- CCNP-SEC-d1s4: A team is planning the security design for two hundred branches and wants to use the Cisco reference method ra
- CCNP-SEC-d1s4: A security engineer argues that one well configured firewall at the edge is enough protection for the whole es
- CCNP-SEC-d1s4: A partner shares a feed of indicators with your organisation and asks for it to be picked up automatically by 
- CCNP-SEC-d1s4: A Cisco Secure Firewall policy retrieves a TAXII feed that lists an address used in a command and control camp
- CCNP-SEC-d1s4: A finance service account needs to read one folder of invoices and nothing else in the system. Which arrangeme
- CCNP-SEC-d1s4: A Python script talks to a firewall management API. It posts a login to a token endpoint and then sends the re
- CCNP-SEC-d1s4: A scheduled script creates a new access control rule each time it runs, and the appliance now shows a long lis
- CCNP-SEC-d1s4: Which two statements about moving security intelligence between systems match what Cisco publishes today, for 
- CCNP-SEC-d1s4: A script reads a list endpoint, loops over the items in the response and then reports the count it found. The 
- CCNP-SEC-d2s1: A company wants a firewall at every branch, but most branches have a single uplink and about twenty users. Whi
- CCNP-SEC-d2s1: An access control policy on a Cisco Secure Firewall has a rule that allows all traffic from the guest VLAN, an
- CCNP-SEC-d2s1: A security engineer wants to know which applications a group of users is actually using, and to block one appl
- CCNP-SEC-d2s1: An incident responder needs to know which internal hosts talked to a suspicious external address, and at what 
- CCNP-SEC-d2s1: A company wants the state of its access switches every few seconds, and it wants the data to be structured so 
- CCNP-SEC-d2s1: Traffic between two internal hosts is inside TLS, and a sensor on the wire sees only the addresses and the por
- CCNP-SEC-d2s1: A rule on a Cisco Secure Firewall is configured to allow traffic and to run intrusion prevention with the defa
- CCNP-SEC-d2s1: A security team wants to control which software as a service applications a group of staff may use, including 
- CCNP-SEC-d2s1: A company is choosing where to run its Cisco Secure Firewall deployments across branches and data centers. Whi
- CCNP-SEC-d2s1: A responder has flow records from the edge router and a packet capture from the span port, and the capture sho
- CCNP-SEC-d2s1: A branch office has a Meraki MX appliance and a policy written in the cloud. The branch loses its management l
- CCNP-SEC-d2s1: An engineer expects the intrusion prevention inspection on one rule to fire, but the traffic matches a rule hi
- CCNP-SEC-d2s2: A host on an access port sends an ARP answer claiming to be the gateway, and the traffic of the other hosts on
- CCNP-SEC-d2s2: A DHCP server is connected to a user port in a corridor and hands out addresses to the machines near it. Which
- CCNP-SEC-d2s2: A switch port faces a conference table where staff dock laptops and connect phones, and the security policy al
- CCNP-SEC-d2s2: A switch in a branch has begun to send broadcast frames at a rate that saturates the uplink, and the users see
- CCNP-SEC-d2s2: An attacker on a trunk port sends frames with two VLAN tags to reach a VLAN that the trunk was not meant to ca
- CCNP-SEC-d2s2: A switch in a branch is repeatedly chosen as the root of the spanning tree for a VLAN, which changes the path 
- CCNP-SEC-d2s2: A security architect wants one policy to follow contractors across a campus, a data center and a branch, witho
- CCNP-SEC-d2s2: A switch is connected to two distribution switches over a trunk, and the engineering team wants protection aga
- CCNP-SEC-d2s2: Which two of the four attacks listed below are stopped by the DHCP snooping binding database itself, rather th
- CCNP-SEC-d2s2: A switch port is configured with a port security maximum of three and the protect violation mode. A fourth dev
- CCNP-SEC-d2s2: A company has moved from a flat network to a design with a VLAN per department. A user complains that a printe
- CCNP-SEC-d2s2: A security review asks why the design uses Security Group Tags for the contractor traffic and VLANs for the vo
- CCNP-SEC-d2s2: A new floor is being added to an office and the switch for that floor is being configured from scratch. Which 
- CCNP-SEC-d2s3: A firewall policy is being written to block a flood of traffic that is aimed at the router control plane, and 
- CCNP-SEC-d2s3: An engineer wants to give a branch router a hardened configuration that matches what the auditors will test ag
- CCNP-SEC-d2s3: A device authenticates a user successfully against the AAA server, and then the login is refused with an autho
- CCNP-SEC-d2s3: A monitoring platform polls the network devices and the security team wants to stop the community strings cros
- CCNP-SEC-d2s3: A branch sends its logs to a collector over UDP in plaintext, and the branch is also the one place where the s
- CCNP-SEC-d2s3: Two devices in the branch report events that cannot be put in order, and a certificate based login is failing 
- CCNP-SEC-d2s3: A small branch has one firewall and a policy of a dozen rules. A company with forty data centers runs the same
- CCNP-SEC-d2s3: A firewall policy mistake blocks the management session of the administrator who is fixing it, and the device 
- CCNP-SEC-d2s3: An estate runs TACACS+ on some of its devices and RADIUS on others, and the team wants to know what the two pr
- CCNP-SEC-d2s3: A device uses a certificate to authenticate a management session, and the connection fails with a message abou
- CCNP-SEC-d2s3: A team wants to configure a device from a script rather than a console, using models that the device can valid
- CCNP-SEC-d2s3: Which two of the four changes below belong in a hardening change for a Cisco router, on the basis of the secur
- CCNP-SEC-d2s4: A customer reports that the intrusion prevention inspection on their Cisco Secure Firewall is not firing on th
- CCNP-SEC-d2s4: A company protects a branch link with a VPN and wants dynamic routing to work over it as the branch prefixes c
- CCNP-SEC-d2s4: A branch and a data center sit behind the same public address space, and the site-to-site tunnel does not carr
- CCNP-SEC-d2s4: A remote access user on Cisco Secure Client authenticates successfully and a session appears in the session da
- CCNP-SEC-d2s4: The IKE log on a branch firewall shows that the first phase of the negotiation fails every time it is attempte
- CCNP-SEC-d2s4: A company wants the remote access client to report the state of the device so that a managed device and an unm
- CCNP-SEC-d2s4: A rule on a Cisco Secure Firewall allows the traffic of one application, and the same application is reached o
- CCNP-SEC-d2s4: A security team wants the firewall to hold the estate to a written hardening baseline and to be able to prove 
- CCNP-SEC-d2s4: Which two of the four statements below are true of a site-to-site VPN on Cisco Secure Firewall as Cisco docume
- CCNP-SEC-d2s4: A tunnel negotiates successfully and the status shows it is up, but the traffic between the two sites is still
- CCNP-SEC-d2s4: A site-to-site tunnel between two sites fails only after a weekend, and both devices show a successful negotia
- CCNP-SEC-d2s4: A security reviewer wants to know why the policy set on a Cisco Secure Firewall has a rule that allows the tra
- CCNP-SEC-d2s4: A company runs Cisco Secure Client for remote access and wants the traffic for the corporate network to go thr
- CCNP-SEC-d3s1: A team has moved a workload to a public cloud and asks which security work is now the provider responsibility 
- CCNP-SEC-d3s1: A security architect has to describe where an organisation's workloads run and who shares the platform. Which 
- CCNP-SEC-d3s1: An organisation wants to know whether its cloud configuration matches a published baseline, and it wants evide
- CCNP-SEC-d3s1: A company has a cloud access security broker in place and discovers that staff are using an unapproved generat
- CCNP-SEC-d3s1: Which two of the following are part of the control set that Cisco publishes for cloud applications in Cisco Se
- CCNP-SEC-d3s1: An organisation runs a mixture of public cloud, private cloud and on-premises applications, and staff reach cl
- CCNP-SEC-d3s1: A developer uploads a customer list into a public generative AI application from a managed laptop. Which contr
- CCNP-SEC-d3s1: Which two statements about the shared responsibility model match what Cisco and NIST publish about cloud compu
- CCNP-SEC-d3s1: A security team wants to find the cloud resources whose configuration does not match the published baseline. W
- CCNP-SEC-d3s1: Which two of the following are decisions a cloud security architect makes with the frameworks and policy manag
- CCNP-SEC-d3s2: A workload in a public cloud region talks to a database over the east-west path, and the security team has no 
- CCNP-SEC-d3s2: A company wants to protect the traffic between the workloads in a cloud region and the private applications in
- CCNP-SEC-d3s2: A team is choosing where the enforcement happens for traffic from a branch to an internal cloud application. W
- CCNP-SEC-d3s2: Which two statements about Cisco Secure Workload and microsegmentation match what Cisco publishes about the pr
- CCNP-SEC-d3s2: A customer data file is copied out of a cloud region by a developer to a personal drive. Which control in the 
- CCNP-SEC-d3s2: A platform team has moved a three tier application into a public cloud region and now believes the provider lo
- CCNP-SEC-d3s2: A security architect is asked whether a firewall rule or a microsegmentation policy is the better tool for a c
- CCNP-SEC-d3s2: A company's cloud region has a security group that allows the database port from any address in the region. Wh
- CCNP-SEC-d3s2: A company has a workload in the cloud and a copy of its data on a storage service. Which statement describes w
- CCNP-SEC-d3s2: Which two of the following are the kind of control that belongs in the application and release process rather 
- CCNP-SEC-d3s3: A cloud service writes its audit log to a storage bucket and offers no streaming endpoint. Which path brings t
- CCNP-SEC-d3s3: A security team sees thousands of low value events every hour and only a handful of real findings. Which appro
- CCNP-SEC-d3s3: An engineer wants to know what an application is really doing on the network, including the connections to ser
- CCNP-SEC-d3s3: A developer commits an API key to a repository, and the key is removed in the next commit. Which control would
- CCNP-SEC-d3s3: A scan reports a library with a published weakness inside a container image that the pipeline built yesterday.
- CCNP-SEC-d3s3: Which two of the following are pipeline controls that act on the software before it is built and published in 
- CCNP-SEC-d3s3: A team signs every image that the pipeline builds, and an attacker pushes a vulnerable image straight to the c
- CCNP-SEC-d3s3: An organisation runs Splunk in a tenant that holds the events from three different clouds and the estate firew
- CCNP-SEC-d3s3: A workload in a cloud region is making an outbound connection to an address that is on the list of infrastruct
- CCNP-SEC-d3s3: A customer asks why the organisation runs a container orchestrator at all, given that the cloud provider offer
- CCNP-SEC-d4s1: A company runs 300 branches with a software defined wide area network and a retail application in its data cen
- CCNP-SEC-d4s1: A candidate is asked which set of capabilities Cisco publishes as the core components of the Security Service 
- CCNP-SEC-d4s1: A company wants staff to reach a legacy application in its data centre that the zero trust access in the servi
- CCNP-SEC-d4s1: A security architect asks where the traffic to a private application in the data centre is inspected, and why 
- CCNP-SEC-d4s1: A company wants an agent that is connected to an external service to be inspected for the attacks that target 
- CCNP-SEC-d4s1: A customer asks how the service decides that a user should be challenged again during a session. Which answer 
- CCNP-SEC-d4s1: Which two of the following statements about the Cisco converged service match what Cisco publishes in the data
- CCNP-SEC-d4s2: A company wants to block one category of web destination for everybody in the finance group, wherever they are
- CCNP-SEC-d4s2: A company has been blocking a category of site for a month and users are still getting a malicious file from a
- CCNP-SEC-d4s2: A designer uploads a client contract to a public generative AI assistant, and the contract is not personal dat
- CCNP-SEC-d4s2: A company wants to control the AI applications its staff can reach, including the ones that were adopted witho
- CCNP-SEC-d4s2: An organisation wants its staff to be able to use a public AI assistant, and it needs the email channel of its
- CCNP-SEC-d4s2: Which two of the following are the kind of control that the Cisco service applies to protect the data and the 
- CCNP-SEC-d4s3: A user with no managed client needs a web application in the data centre, and the organisation will not publis
- CCNP-SEC-d4s3: A user is working in a private application, and the posture of the device stops meeting the policy while the s
- CCNP-SEC-d4s3: An analyst runs a smart search for a domain in a phishing message and gets a summary, a risk score, the securi
- CCNP-SEC-d4s3: A security team wants to find the typosquatting sites of its own brand, and the first search returns far more 
- CCNP-SEC-d4s3: An investigator finds that a domain resolved to a different address last week than it does today. Which capabi
- CCNP-SEC-d4s3: A company wants the traffic of the people in its own building to reach the data centre application directly, w
- CCNP-SEC-d4s3: Which two of the following are true of the Cisco service as Cisco publishes it for the private applications in
- CCNP-SEC-d5s1: A company runs endpoint protection on its laptops and has no detection product. A file that no signature catch
- CCNP-SEC-d5s1: An analyst has a file that the antivirus engine passes as clean, and the console offers a sandbox service. Wha
- CCNP-SEC-d5s1: A contractor laptop fails the posture check because the disk is not encrypted. Which response is the one a pos
- CCNP-SEC-d5s1: An organisation wants to know which laptops are on the estate, which operating system they run, and which of t
- CCNP-SEC-d5s1: Which two of the following are the parts of the Cisco endpoint story that a candidate is expected to name in t
- CCNP-SEC-d5s1: A company wants to make sure that a device which stops being compliant loses the access it holds. Which capabi
- CCNP-SEC-d5s1: An analyst is told that a file that the endpoint already saw has now been judged malicious. Which mechanism te
- CCNP-SEC-d5s1: A data protection officer asks why the endpoint needs its own data loss prevention when the network already ha
- CCNP-SEC-d5s1: Which two of the following describe what Cisco publishes about the difference between the endpoint agent and t
- CCNP-SEC-d5s1: An organisation has bought endpoint protection and a device management system, and it still cannot answer a si
- CCNP-SEC-d5s2: A team wants one place where an alert on a laptop can be read together with the sign-in that preceded it. Whic
- CCNP-SEC-d5s2: An analyst is about to isolate a laptop that has raised a high severity detection. Which point in the response
- CCNP-SEC-d5s2: Which two of the following describe the split of work between Cisco Secure Client and Cisco Secure Endpoint in
- CCNP-SEC-d5s2: A file was found on one laptop and the analyst wants to know which other machines saw it. Which capability ans
- CCNP-SEC-d5s2: An organisation wants the same client on the laptop to carry the remote access VPN, the posture reporting and 
- CCNP-SEC-d5s2: A company has the endpoint product in place and now wants the data that leaves on removable media and in print
- CCNP-SEC-d5s2: In the Cisco model, what is the difference between an incident and a case in the situation described in the qu
- CCNP-SEC-d5s2: An analyst has a laptop with a high severity detection and has not yet decided whether to isolate it. Which co
- CCNP-SEC-d5s2: Which two of the following are the roles of the Cisco products in an endpoint investigation in the estate that
- CCNP-SEC-d5s2: The analyst sees the detections from the laptops in the endpoint console, but the story of the incident is mis
- CCNP-SEC-d5s3: A detection fires on a finance workstation and the analyst starts with the process tree. What is the analyst t
- CCNP-SEC-d5s3: An analyst has confirmed that a file on one host is malicious and wants to act. Which sequence does the respon
- CCNP-SEC-d5s3: A company receives a supplier invoice by email that asks for the bank details to be changed, and the sending d
- CCNP-SEC-d5s3: A mail administrator wants to write one rule that catches the business email compromise attempts, and wants it
- CCNP-SEC-d5s3: A confirmed malicious message has already reached several mailboxes. Which capability in the Cisco email servi
- CCNP-SEC-d5s3: Which two of the following are the ways the Cisco endpoint protection can catch a file that no signature has b
- CCNP-SEC-d5s3: A company wants the message and the file to be covered by the same policy language, so that a verdict and a de
- CCNP-SEC-d5s3: A company has a policy that says a message whose sending domain fails its checks is refused. Which three recor
- CCNP-SEC-d5s3: An analyst has a detection on a host and the file has already been quarantined by the console. What does that 
- CCNP-SEC-d5s3: A company has to decide whether a file that the endpoint agent passed is safe enough to allow, and the decisio
- CCNP-SEC-d6s1: A printer in a warehouse cannot be given credentials, and the security team wants it to receive a narrow path.
- CCNP-SEC-d6s1: A guest in a visitor centre needs the internet for a day, and the security policy says a guest reaches the int
- CCNP-SEC-d6s1: A contractor laptop fails the posture check because the disk is not encrypted. Which outcome does a policy set
- CCNP-SEC-d6s1: A policy wants a group of staff to be able to use one application and not another, and the two applications us
- CCNP-SEC-d6s1: A company wants the access decision to follow a user to another site, and the traffic is routed rather than sw
- CCNP-SEC-d6s1: A personal laptop is registered for access, and the policy separates it from the corporate laptop. What does t
- CCNP-SEC-d6s1: Which two of the following are the parts of the decision that Cisco Identity Services Engine sends back to the
- CCNP-SEC-d6s1: A device that has authenticated successfully is also profiled, and the profile is different from the one the p
- CCNP-SEC-d6s1: A university wants a student to reach the library catalogue and the internet from a lab port, and nothing else
- CCNP-SEC-d6s1: A company has staff in three parts of the business, and the access policy has to follow the person rather than
- CCNP-SEC-d6s2: A user plugs a laptop into an office port and the switch drops the traffic until the policy engine has answere
- CCNP-SEC-d6s2: A switch port still accepts the legacy Microsoft authentication method so that an old device can connect. What
- CCNP-SEC-d6s2: A building system cannot run a supplicant and has to be given a path on the network. Which mechanism provides 
- CCNP-SEC-d6s2: A guest has completed the registration on the portal and needs the session to change without the visitor recon
- CCNP-SEC-d6s2: A switch receives a Change of Authorization request and applies it. Which statement describes what has to be t
- CCNP-SEC-d6s2: A policy set grants a session a named access control list and a VLAN assignment, and the switch receives both.
- CCNP-SEC-d6s2: A company has devices that cannot run a supplicant, and the security team wants the access decision to be abou
- CCNP-SEC-d6s2: Which two of the following describe what Cisco documents about Change of Authorization in the situation the en
- CCNP-SEC-d6s2: A security engineer compares a reauthentication with a Change of Authorization. Which statement describes the 
- CCNP-SEC-d6s2: A company wants the port on a shared desk to close itself after a period with no traffic, so that the device i
- CCNP-SEC-d6s3: A designer has moved a file out of the estate by encoding it in the names that the host looks up. Which capabi
- CCNP-SEC-d6s3: A company runs a security operations centre with more events than it can work. Which approach does Splunk docu
- CCNP-SEC-d6s3: A security engineer is asked what has changed in the Duo threat detection capability, and what the blueprint s
- CCNP-SEC-d6s3: A company wants the second factor to resist a phishing page that relays the answer to the real service. Which 
- CCNP-SEC-d6s3: Which two of the following are the parts of the Cisco Duo service that a zero trust design depends on in the s
- CCNP-SEC-d6s3: An analyst has a detection on a laptop and a sign-in on the same user from an unusual place. Which platform an
- CCNP-SEC-d6s3: An organisation is under a rule that data may not leave over a channel that carries no payload of its own. Whi
- CCNP-SEC-d6s3: A detection, a sign-in and a mail message are all part of one incident, and the analyst has to work it. Which 
- CCNP-SEC-d6s3: A security team wants the common findings handled the same way every time, without an analyst at three in the 
- CCNP-SEC-d6s3: A company wants to remove the password that a phishing message is trying to collect from its staff, without re

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
