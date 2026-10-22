# CCNP-COL — CCNP Collaboration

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

- **Exam code:** CCNP-COL
- **Course slug:** ccnp-col
- **Examining body:** Cisco
- **The bank has 240 questions. The floor is 300, so it needs 60 more — this round should bring 40.**

## The published blueprint

Infrastructure and Design (15%)
Protocols and Endpoints (10%)
On-Premises Call Control (30%)
Voice Gateways and Session Border Controllers (10%)
Cloud and Hybrid Services (25%)
Media and QoS (10%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/clcor.html
- examTopics: https://learningnetwork.cisco.com/s/clcor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-801-CLCOR-v2.0.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-COL-d1s1 — 1.1 Collaboration Solution Design: Offerings, Sizing, Bandwidth, High Availability and Disaster Recovery   (domain: Domain 1: Infrastructure and Design (15%); 12 questions already)
- CCNP-COL-d1s2 — 1.2 Collaboration Edge: Cisco Expressway and Cisco Unified Border Element   (domain: Domain 1: Infrastructure and Design (15%); 12 questions already)
- CCNP-COL-d1s3 — 1.3 Upgrading the Cisco Unified Communications Manager Cluster   (domain: Domain 1: Infrastructure and Design (15%); 10 questions already)
- CCNP-COL-d1s4 — 1.4 Troubleshooting Collaboration Security and Network Components   (domain: Domain 1: Infrastructure and Design (15%); 11 questions already)
- CCNP-COL-d2s1 — 2.1 SIP Call Setup, SDP Media Negotiation and DTMF Signalling   (domain: Domain 2: Protocols and Endpoints (10%); 13 questions already)
- CCNP-COL-d2s2 — 2.2 Deploying and Provisioning Endpoints and Soft Clients   (domain: Domain 2: Protocols and Endpoints (10%); 11 questions already)
- CCNP-COL-d2s3 — 2.3 Troubleshooting Endpoint Registration on Unified CM and CUBE   (domain: Domain 2: Protocols and Endpoints (10%); 11 questions already)
- CCNP-COL-d3s1 — 3.1 How Cisco Unified Communications Manager Routes a Call   (domain: Domain 3: On-Premises Call Control (30%); 11 questions already)
- CCNP-COL-d3s2 — 3.2 Globalised Call Routing: Partitions, Calling Search Spaces, Translations and Transformations   (domain: Domain 3: On-Premises Call Control (30%); 13 questions already)
- CCNP-COL-d3s3 — 3.3 Toll Fraud Prevention and Dial Plan Troubleshooting   (domain: Domain 3: On-Premises Call Control (30%); 13 questions already)
- CCNP-COL-d3s4 — 3.4 Cisco Unity Connection: Mailbox, Message Waiting and Call Handlers   (domain: Domain 3: On-Premises Call Control (30%); 13 questions already)
- CCNP-COL-d3s5 — 3.5 On-Premises User Management and Collaboration APIs   (domain: Domain 3: On-Premises Call Control (30%); 12 questions already)
- CCNP-COL-d4s1 — 4.1 Configuring Voice Gateway Elements: Dial Peers, Translation Rules and Codec Preference   (domain: Domain 4: Voice Gateways and Session Border Controllers (10%); 13 questions already)
- CCNP-COL-d4s2 — 4.2 Gateway Redundancy: Server Groups, OPTIONS Keepalive and DNS SRV   (domain: Domain 4: Voice Gateways and Session Border Controllers (10%); 12 questions already)
- CCNP-COL-d4s3 — 4.3 IOS XE Media Resources: Transcoding, Transrating and DSP Capacity   (domain: Domain 4: Voice Gateways and Session Border Controllers (10%); 12 questions already)
- CCNP-COL-d5s1 — 5.1 Webex Suite and the Webex Calling Routing Model: Locations, Numbers and Operating Modes   (domain: Domain 5: Cloud and Hybrid Services (25%); 13 questions already)
- CCNP-COL-d5s2 — 5.2 Webex Calling Trunks, Route Groups, Dial Plans, Translation Patterns and Call Permissions   (domain: Domain 5: Cloud and Hybrid Services (25%); 12 questions already)
- CCNP-COL-d5s3 — 5.3 Cloud User Management, Collaboration APIs, Cloud Connected UC and Hybrid Services   (domain: Domain 5: Cloud and Hybrid Services (25%); 13 questions already)
- CCNP-COL-d6s1 — 6.1 Troubleshooting Media Quality: One-Way Audio, Choppy Audio and Video Artefacts   (domain: Domain 6: Media and QoS (10%); 10 questions already)
- CCNP-COL-d6s2 — 6.2 QoS Trust Boundaries, DiffServ Marking and Low Latency Queuing   (domain: Domain 6: Media and QoS (10%); 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-COL-d1s1: A retail group runs 40 stores and one head office, and store-to-store voice must keep working even when the in
- CCNP-COL-d1s1: A hospital runs Cisco Unity Connection on two cluster nodes and peaks at 40 simultaneous voicemail sessions. T
- CCNP-COL-d1s1: A university marks call media deep inside the core switches because that is where the links are slowest. The n
- CCNP-COL-d1s1: A company is writing its business continuity plan and has asked its collaboration engineer to describe the dif
- CCNP-COL-d1s1: A customer running a hybrid deployment asks where to place the carrier SIP trunk. Their carrier offers a SIP t
- CCNP-COL-d1s1: A designer has written the dialling plan so that every site stores its own local numbers and each site has its
- CCNP-COL-d1s1: An architect wants to give the finance team international dialling without giving it to everyone. The design u
- CCNP-COL-d1s1: A design review asks the engineer to state which Cisco collaboration products must be sized for failure rather
- CCNP-COL-d1s1: A company runs on-premises call control with 3000 registered endpoints and a carrier SIP trunk, and it is abou
- CCNP-COL-d1s1: A company wants to send its users to a cloud messaging service while keeping voice on premises, and it needs e
- CCNP-COL-d1s1: A design review is checking whether the engineer understands what the Cisco design guides mean by sizing, rath
- CCNP-COL-d1s1: A company with two sites must keep voice service running through the loss of one of them, and the platforms ar
- CCNP-COL-d1s2: A company firewall separates the corporate network from the internet, and remote staff must reach their extens
- CCNP-COL-d1s2: During a mobile and remote access call between a remote laptop and a desk phone, the network team can see the 
- CCNP-COL-d1s2: A business wants instant messaging and presence federation between two partner organisations, as well as voice
- CCNP-COL-d1s2: A carrier has offered a SIP trunk and the architect asks whether the same Expressway pair that serves remote s
- CCNP-COL-d1s2: A security review asks why the Cisco Unified Border Element pair is placed in the central site and not in the 
- CCNP-COL-d1s2: A branch office has a dozen analogue lines from a local provider and no carrier SIP trunk at that site. The ce
- CCNP-COL-d1s2: A partner organisation asks which business-to-business services Cisco documents for the Unified Border Element
- CCNP-COL-d1s2: An engineer is describing the capabilities of the Cisco Unified Border Element to a customer and lists four it
- CCNP-COL-d1s2: A company runs a carrier SIP trunk through a Cisco Unified Border Element and a customer reports that calls re
- CCNP-COL-d1s2: A company wants its remote staff to reach voicemail and their own extensions without a client that builds a tu
- CCNP-COL-d1s2: A resizer is planning an Expressway deployment for 5000 remote users and asks whether the two appliances have 
- CCNP-COL-d1s2: A company wants business-to-business calling with a partner and remote callers reaching the internal platform 
- CCNP-COL-d1s3: A company has one publisher and four subscribers and the upgrade plan starts with the four subscribers so the 
- CCNP-COL-d1s3: During an upgrade planning meeting an engineer asks what Cisco means by an inactive version and why the guide 
- CCNP-COL-d1s3: A cluster upgrade has finished switching and rebooting every subscriber node, and an administrator wants to in
- CCNP-COL-d1s3: A customer's upgrade plan says they will use the Clusterwide Upgrade option for a direct standard upgrade from
- CCNP-COL-d1s3: A company upgrades Unified Communications Manager and the IM and Presence Service in the same window. The plan
- CCNP-COL-d1s3: An administrator wants to know whether the upgrade of a three-node cluster can be declared finished. The guide
- CCNP-COL-d1s3: A customer on an older release asks the engineer which upgrade method Cisco now recommends, given that the leg
- CCNP-COL-d1s3: A university runs a publisher, two primary subscribers and two secondary subscribers, and wants to plan the ma
- CCNP-COL-d1s3: A service manager asks how she will know, without reading every release note, whether the cluster upgrade has 
- CCNP-COL-d1s3: A customer asks what happens to their configuration while a node is running the newly installed but inactive r
- CCNP-COL-d1s4: A collaboration client can resolve the call control server name to an address but will not register with it. T
- CCNP-COL-d1s4: One node rejects a certificate that every other node accepts, and the issuer is trusted everywhere else in the
- CCNP-COL-d1s4: A call between two endpoints connects normally but one participant hears no audio at all. The signalling and t
- CCNP-COL-d1s4: An engineer must protect a collaboration deployment and is choosing between the two protocols Cisco names in t
- CCNP-COL-d1s4: Users in one department cannot sign in to the collaboration platform, but their phones register and their call
- CCNP-COL-d1s4: A new endpoint gets an address but never receives its configuration file, while the other endpoints on the sam
- CCNP-COL-d1s4: An engineer has a certificate-based trust failure between two appliances and wants to know what the certificat
- CCNP-COL-d1s4: A company wants its staff to sign in to the collaboration platform once and then reach meetings, messaging and
- CCNP-COL-d1s4: An engineer is granting a Webex integration access to call data without handing over a user password. Cisco de
- CCNP-COL-d1s4: Two engineers disagree about which protocol to use to find out what device is on the far end of a cable in a c
- CCNP-COL-d1s4: A reviewer asks why the collaboration design insists on a reverse pointer record for every address that hosts 
- CCNP-COL-d2s1: A call setup trace between two endpoints shows an INVITE, a 100 Trying response, a 180 Ringing response and th
- CCNP-COL-d2s1: A network engineer reads the session description offered by a desk phone and sees one codec in the answer wher
- CCNP-COL-d2s1: A company's interactive voice response system asks the caller to press a digit, and on a congested link the di
- CCNP-COL-d2s1: A company wants its soft clients to be able to be found by address as well as by extension number. Cisco descr
- CCNP-COL-d2s1: An engineer must explain to a customer which SIP server does what. The customer assumes one server handles reg
- CCNP-COL-d2s1: A customer asks which gateway service Cisco names as the most common reason a voice gateway exists in a collab
- CCNP-COL-d2s1: An engineer traces a call that reaches an automated attendant and asks how the pressed digit is represented wh
- CCNP-COL-d2s1: A support engineer traces a call that reaches an automated attendant and asks how the pressed digit is represe
- CCNP-COL-d2s1: A user puts a call on hold and the far end hears nothing but the music on hold that the platform plays. The en
- CCNP-COL-d2s1: A security architect describes the SIP message structure to a team that has never worked with the protocol bef
- CCNP-COL-d2s1: A customer reports that keypresses are lost on a lossy link to an automated attendant, and the network enginee
- CCNP-COL-d2s1: A customer asks how the media keys are shared when a call is encrypted. The engineer wants to describe it in t
- CCNP-COL-d2s1: A call reaches an endpoint that has to pass on the digits the user dials while the call is running, and both e
- CCNP-COL-d2s2: A company is rolling out 400 new desk phones across ten sites and the administrator refuses to collect 400 har
- CCNP-COL-d2s2: A company administrator creates a Bulk Administration Tool template and runs the job, but nothing changes in t
- CCNP-COL-d2s2: A bulk import leaves the previous owner of a reused handset still attached to the device record. The administr
- CCNP-COL-d2s2: A company branch office has no reachable TFTP server and no Expressway, and the team wants to use activation c
- CCNP-COL-d2s2: A support administrator wants to re-onboard a single replacement handset that already has a platform record. W
- CCNP-COL-d2s2: A security reviewer asks what the platform actually does to validate a phone that onboards with an activation 
- CCNP-COL-d2s2: A customer asks which onboarding modes Cisco documents for activation code device onboarding, and which setup 
- CCNP-COL-d2s2: A company administrator is preparing the data for a bulk insert of new handsets and wants to know exactly what
- CCNP-COL-d2s2: A customer wants their staff to use one client for calls, meetings and messaging against the cloud service, an
- CCNP-COL-d2s2: An engineer explains the difference between the two bulk administration terms Cisco uses, and the administrato
- CCNP-COL-d2s2: A customer asks how a phone that onboards with an activation code ends up with the right record in the platfor
- CCNP-COL-d2s3: A company's new phone has a valid address, can reach the call control platform by ping, and still fails to reg
- CCNP-COL-d2s3: A customer registration trace shows the endpoint sending a REGISTER, the server answering with a 401 and a dig
- CCNP-COL-d2s3: A customer compares the registration of a soft client to the platform with the registration of a Cisco Unified
- CCNP-COL-d2s3: A phone is failing to register and the administrator has already rebuilt the device record with a new hardware
- CCNP-COL-d2s3: A customer's phone can resolve the platform host name to an address and can reach that address, but it still w
- CCNP-COL-d2s3: A customer reports that a handset registers fine and then drops its registration every couple of minutes, with
- CCNP-COL-d2s3: An engineer at a customer site wants to explain why the platform rejects a valid password on a phone that has 
- CCNP-COL-d2s3: A platform has a device record for the phone, the phone has its configuration file, and the phone sends a REGI
- CCNP-COL-d2s3: A customer moved a desk to a new branch and the phone there gets no address at all, while every other device o
- CCNP-COL-d2s3: An engineer is asked how a phone finds its configuration file on the call control platform, and explains that 
- CCNP-COL-d2s3: A customer asks what a registrar gives back when it accepts a registration from a Cisco Unified Border Element
- CCNP-COL-d3s1: A company builds a route list in the administration pages for its two branch gateways, but calls placed to the
- CCNP-COL-d3s1: A call to the outside line matches the correct route pattern and the platform locks the outbound gateway, and 
- CCNP-COL-d3s1: A customer wants users to hear a second tone once they have dialled the access digit for an outside line, and 
- CCNP-COL-d3s1: A security officer wants to stop staff dialling premium rate numbers, and the administrator proposes blocking 
- CCNP-COL-d3s1: An administrator has to let several route patterns share the same dialled digits inside one partition, and the
- CCNP-COL-d3s1: A company has a single outside line pattern for every site and wants the call to leave through the gateway bel
- CCNP-COL-d3s1: A customer asks whether a route pattern should point directly at a gateway or at a route list, and the enginee
- CCNP-COL-d3s1: A customer is designing a dial plan where a single route pattern must reach two different carriers for differe
- CCNP-COL-d3s1: An engineer reviews a design where the same outside line route pattern is attached to two different gateways a
- CCNP-COL-d3s1: A company needs the outside line to be available only during business hours and the partition holding that pat
- CCNP-COL-d3s1: A customer wants staff to reach the outside line by dialling an access digit and a full international number, 
- CCNP-COL-d3s2: A company must present a called party number to a local carrier in the format that carrier expects, without ch
- CCNP-COL-d3s2: A customer's finance team needs international dialling and the operations team must not have it, and both team
- CCNP-COL-d3s2: A customer defines a forced authorisation code with level 200 and a route pattern with level 100, and users wh
- CCNP-COL-d3s2: A company routes calls through an H.323 analogue gateway and wants the sales team to enter a forced authorisat
- CCNP-COL-d3s2: A customer asks how a call placed from a site that dials a local access digit reaches a route pattern written 
- CCNP-COL-d3s2: A customer's directory numbers are stored in +E.164 and marked urgent, and users at every site can reach them 
- CCNP-COL-d3s2: A customer wants a partition to stop accepting incoming calls in the evening while remaining in the same calli
- CCNP-COL-d3s2: A customer's voicemail system stops showing the message waiting light overnight and the administrator suspects
- CCNP-COL-d3s2: An engineer is asked to name the three things a translation pattern, a transformation pattern and a route patt
- CCNP-COL-d3s2: A customer asks how a calling party transformation is attached to a device so that the caller identity is pres
- CCNP-COL-d3s2: A customer asks for the exact limits Cisco publishes for a forced authorisation code, so that the numbering pl
- CCNP-COL-d3s2: A customer wants a calling record that ties each call to a specific client matter for billing, and the adminis
- CCNP-COL-d3s2: A company has offices in two countries and must keep the local trunk access of one country out of reach of the
- CCNP-COL-d3s3: A company's finance group needs to place international calls and nobody else may, and the platform administrat
- CCNP-COL-d3s3: An administrator forwards the desk phone of a user to a number that is reached through a route pattern with th
- CCNP-COL-d3s3: A customer's bill shows a large number of calls to a premium rate prefix, and the administrator asks which Cis
- CCNP-COL-d3s3: A customer's report shows calls being made from the platform itself when a device fails, and the administrator
- CCNP-COL-d3s3: An administrator needs the require forced authorisation code box on a route pattern and the overlap sending be
- CCNP-COL-d3s3: A customer asks which endpoints can actually prompt a user for a forced authorisation code, and the administra
- CCNP-COL-d3s3: A customer calls from a phone that is registered, and the dialled number produces an immediate reorder tone ra
- CCNP-COL-d3s3: A customer's call detail records exist, but the auditor wants to see which forced authorisation code and which
- CCNP-COL-d3s3: A customer has two controls in mind: one that stops a destination outright and one that stops a particular use
- CCNP-COL-d3s3: An administrator wants to know which endpoint type in the estate can actually play the prompt for a forced aut
- CCNP-COL-d3s3: A company's fraud pattern is a small number of users dialling a specific international prefix repeatedly. The 
- CCNP-COL-d3s3: A customer's users hear a tone asking for a code, and some of them have configured call forwarding to numbers 
- CCNP-COL-d3s3: Calls are leaving the platform on international trunks that nobody in the business dialled, and the finance te
- CCNP-COL-d3s4: A customer's voicemail system is answering calls but the message waiting light on the extensions never comes o
- CCNP-COL-d3s4: A customer runs a two-node Unity Connection cluster and the administrator has given each node half of the answ
- CCNP-COL-d3s4: An administrator has configured the trunk so that the remote party identity is unchecked and the from header i
- CCNP-COL-d3s4: A customer wants an automated attendant that answers the main number, offers a menu of four departments and ta
- CCNP-COL-d3s4: A company wants calls arriving after hours to be routed to the night manager's phone and calls in the morning 
- CCNP-COL-d3s4: An administrator programs the phone system so that the voicemail hunt group also rings the port that only send
- CCNP-COL-d3s4: A customer asks what Unity Connection does with a SIP trunk from a third-party provider, and the answer shapes
- CCNP-COL-d3s4: A customer's users want the message waiting light to appear on a second extension that they share with a colle
- CCNP-COL-d3s4: A customer wants users to reach their messages without typing an extension and their name every time. Which fu
- CCNP-COL-d3s4: An administrator wants the web applications to let a user play back and record a message over the telephone. W
- CCNP-COL-d3s4: A company wants Unity Connection to send a notification when a message arrives, and the administrator asks whi
- CCNP-COL-d3s4: A customer's administrator has written a separate routing rule for each department so that the right greeting 
- CCNP-COL-d3s4: A user cannot see that a voicemail message is waiting, and the customer wants the message waiting indicator wo
- CCNP-COL-d3s5: A company's user records are synchronised from the enterprise directory into the platform, and an administrato
- CCNP-COL-d3s5: An integration only reads call data from a collaboration service, and the architect asks how the token should 
- CCNP-COL-d3s5: A customer wants to be told when a meeting ends in the cloud service instead of asking the service every minut
- CCNP-COL-d3s5: An administrator asks which administrative actions the collaboration administration APIs are documented to per
- CCNP-COL-d3s5: A customer wants to know which names the collaboration role-based access control model uses, and the architect
- CCNP-COL-d3s5: A developer asks what kind of interface the Cisco Unity Connection Provisioning Interface is and what it retur
- CCNP-COL-d3s5: A customer asks which component authenticates the end users and supplies the user records to the collaboration
- CCNP-COL-d3s5: An administrator wants to know whether the audit events interface can answer what happened in a call yesterday
- CCNP-COL-d3s5: A company is planning how the two administration interfaces on the call control platform differ, and the archi
- CCNP-COL-d3s5: A customer's cloud service and its on-premises platform both hold user records, and the architect asks how the
- CCNP-COL-d3s5: A security review asks how an integration that only needs to read a single report is authorised, and the revie
- CCNP-COL-d3s5: A customer synchronises from Active Directory through the Directory Connector and then tries to delete a leave
- CCNP-COL-d4s1: A company wants its gateway to present a country code to its carrier while the enterprise still dials a ten di
- CCNP-COL-d4s1: A gateway administrator configures a dial peer for a carrier that still signs with H.323, and asks why no call
- CCNP-COL-d4s1: A customer reports that calls complete on the gateway but both parties hear nothing, and the session descripti
- CCNP-COL-d4s1: A gateway has to match every international number that starts with the access digit 9, and the administrator a
- CCNP-COL-d4s1: A customer's enterprise dialling habit is 9 followed by a national number, and the carrier wants the country c
- CCNP-COL-d4s1: A gateway administrator needs the digits a keypress produces to travel inside the media stream, and asks which
- CCNP-COL-d4s1: A customer's gateway connects analogue lines from a local provider and also a carrier SIP trunk, and the archi
- CCNP-COL-d4s1: A customer asks what the gateway actually provides at the boundary between the enterprise network and the carr
- CCNP-COL-d4s1: An engineer is asked why a carrier session needs a session target on the dial peer at all. Which explanation r
- CCNP-COL-d4s1: A customer needs a gateway dial peer to reach two different carriers with the same dialled digits and to fail 
- CCNP-COL-d4s1: A customer's gateway must send and receive calls with an internet telephony service provider, and the architec
- CCNP-COL-d4s1: A reviewer asks why the codec preference order matters when a call crosses two networks with different codec s
- CCNP-COL-d4s1: A gateway reaches a carrier over a SIP trunk, and the two sides use different numbering plans and different co
- CCNP-COL-d4s2: A gateway administrator wants one dial peer to reach two carrier addresses and to fail over between them. Whic
- CCNP-COL-d4s2: A server group holds three destinations and the first one stops answering the gateway keepalive. Which stateme
- CCNP-COL-d4s2: An engineer wants the gateway to spread calls across a set of carrier hosts published as DNS SRV records and t
- CCNP-COL-d4s2: A customer's carrier has three SRV hosts behind one name and one of them stops answering the OPTIONS message. 
- CCNP-COL-d4s2: An administrator attaches the keepalive profile form to a dial peer whose session target is a domain name with
- CCNP-COL-d4s2: A customer wants to know the default keepalive timing values on a Cisco gateway so that the monitoring can be 
- CCNP-COL-d4s2: A customer's gateway resolves an outbound session target that is a fully qualified domain name. Which order do
- CCNP-COL-d4s2: A gateway administrator wants to spread calls evenly across the three destinations in a server group rather th
- CCNP-COL-d4s2: A customer asks how many destinations a single server group may hold on the gateway. Which limit does Cisco pu
- CCNP-COL-d4s2: A customer's calls to a carrier stop because the gateway is still routing to an address that has died, and the
- CCNP-COL-d4s2: An administrator wants the gateway to send its keepalive messages with a specific set of SIP header modificati
- CCNP-COL-d4s2: A customer runs two gateway routers as a pair and asks how a single tenant of the platform is kept apart from 
- CCNP-COL-d4s3: A customer's gateway has to convert an Opus media stream into G.711 for the enterprise side of a call. Which r
- CCNP-COL-d4s3: An administrator asks whether the Cisco gateway can transcode video as well as voice. Which answer reflects th
- CCNP-COL-d4s3: A customer asks how a gateway pair can keep transcoded calls alive across a failover, and the architect has to
- CCNP-COL-d4s3: A customer's carrier sends 20 millisecond G.729 packets and the customer wants 30 millisecond packets to reduc
- CCNP-COL-d4s3: An administrator is planning a gateway with a DSP farm profile for the CUBE application and asks what the maxi
- CCNP-COL-d4s3: A customer's encrypted call is configured so that the media is carried straight through the gateway without be
- CCNP-COL-d4s3: A customer asks which packetization values Cisco publishes for the G.729 family of codecs on the gateway. Whic
- CCNP-COL-d4s3: An administrator checks the gateway after a period of heavy transcoding and wants to see how much of the proce
- CCNP-COL-d4s3: A customer asks what the gateway can do about a secure codec interworking standard that their government custo
- CCNP-COL-d4s3: An administrator configures a gateway profile for transcoding and the resources never come up. Which step in t
- CCNP-COL-d4s3: A customer asks why the voice payload saving from a larger packetization is smaller than the header saving. Wh
- CCNP-COL-d4s3: A customer's failover test shows that calls which need transcoding are dropped when the pair switches over. Wh
- CCNP-COL-d5s1: A company has a warehouse and an office that already both use extension 1000, and users cannot reach each othe
- CCNP-COL-d5s1: A customer's main line is answered by the reception desk in the morning, by a receptionist at lunchtime and by
- CCNP-COL-d5s1: An administrator expects the lunchtime operating mode to stop users dialling international numbers, and asks w
- CCNP-COL-d5s1: A company wants to dial an outside line, and the administrator asks what Cisco publishes as the default for th
- CCNP-COL-d5s1: A customer's two sites use the same four digit extension range, and the administrator wants the enterprise to 
- CCNP-COL-d5s1: An administrator plans a location routing prefix of 888 and wants to know how many digits of site code remain 
- CCNP-COL-d5s1: A customer's office and warehouse both have extension 1000, and the administrator disables extension dialing b
- CCNP-COL-d5s1: A company wants the numbers for a new location, and the administrator asks when the numbers can be ordered and
- CCNP-COL-d5s1: An administrator builds a scheduled operating mode and asks which schedule types Cisco publishes for it. Which
- CCNP-COL-d5s1: A customer's overnight mode is in exception because the office manager extended the business hours for the eve
- CCNP-COL-d5s1: A company runs sites in three countries and asks which time zone Cisco applies to the schedule of an operating
- CCNP-COL-d5s1: A customer's Webex tenant has users in two countries with different emergency calling requirements, and the ad
- CCNP-COL-d5s1: A customer moves some of the users to Webex Calling and keeps the rest on the on-premises platform, so both of
- CCNP-COL-d5s2: A customer has two carriers at one location and wants the second to take over when the first fails. Which Cisc
- CCNP-COL-d5s2: An administrator wants to add a second carrier at a location next year and asks how the configuration should b
- CCNP-COL-d5s2: A customer's administrator writes a numeric dial plan pattern with the letter wildcard in the middle of the nu
- CCNP-COL-d5s2: A company's administrator has written a translation pattern with both the letter wildcard and the exclamation 
- CCNP-COL-d5s2: An administrator has two translation patterns that both match a dialled number and asks which one Webex Callin
- CCNP-COL-d5s2: A customer's administrator wants the organisation level translation patterns to apply to the calls that are re
- CCNP-COL-d5s2: A customer's administrator asks how many translation patterns a location may hold and how that compares with t
- CCNP-COL-d5s2: A customer is moving from an on-premises platform to Webex Calling and asks how a dial plan differs between th
- CCNP-COL-d5s2: A customer's administrator wants to reach the on-premises platform from Webex Calling and asks what the trunk 
- CCNP-COL-d5s2: A customer's administrator asks how the two kinds of web trunk differ in the way the connection is kept alive.
- CCNP-COL-d5s2: A customer's administrator writes one dial plan holding both the enterprise significant numbers and the +E.164
- CCNP-COL-d5s2: A customer asks how the platform decides that a dialled number is a SIP URI rather than a number, and how the 
- CCNP-COL-d5s3: A customer's human resources system removes a leaver from the directory every Friday evening, and the cloud ac
- CCNP-COL-d5s3: An administrator wants a script to delete a user who is synchronised into the cloud service from the enterpris
- CCNP-COL-d5s3: A customer needs an administrator who can manage users and devices but who must not be able to assign licences
- CCNP-COL-d5s3: A customer's developer asks how a cloud integration is told that a meeting has ended, rather than asking the s
- CCNP-COL-d5s3: A customer's administrator wants the directory synchronisation to start with a small group of users and then e
- CCNP-COL-d5s3: A customer's organisation wants its calendar to stay shared between the cloud service and the on-premises exch
- CCNP-COL-d5s3: A customer asks which admin interface answers the question of which administrator changed a user's settings la
- CCNP-COL-d5s3: A customer wants to join an on-premises video endpoint to a meeting hosted in the cloud service, and the admin
- CCNP-COL-d5s3: A customer wants one calling experience for staff in the cloud service and staff still on the on-premises plat
- CCNP-COL-d5s3: An administrator wants to find out which roles an organisation has defined and how many licences are in use, a
- CCNP-COL-d5s3: A customer's compliance team must be able to search for the content of a meeting for a legal case, and the adm
- CCNP-COL-d5s3: A customer reviews its cloud administration and finds that a service account has been given the scope of a ful
- CCNP-COL-d5s3: The customer wants the users brought in from the corporate directory and the changes automated by an applicati
- CCNP-COL-d6s1: A customer reports one-way audio only on the calls that cross the branch firewall, and the gateway is using th
- CCNP-COL-d6s1: A customer's call completes but neither party hears anything, and the session description shows the two ends o
- CCNP-COL-d6s1: An administrator measures a customer's wide area link and finds that the delay is steady but the voice is unev
- CCNP-COL-d6s1: A customer adds a recording service to a deployment and then reports one-way audio to the agents, and the admi
- CCNP-COL-d6s1: A customer's engineer asks where in the network the collaboration traffic should be classified and marked, and
- CCNP-COL-d6s1: A customer wants to limit the number of simultaneous video calls to what the wide area link can carry, and ask
- CCNP-COL-d6s1: A customer's calls are fine on the local campus and bad on the wide area link, and the administrator is about 
- CCNP-COL-d6s1: A customer complains that video calls freeze while the audio stays clear, and the engineer asks why the same p
- CCNP-COL-d6s1: A customer's engineer wants to reduce the load on the gateway by sending the media straight between the two en
- CCNP-COL-d6s1: A customer's engineer measures the round trip time of a call and finds that the delay is well inside the thres
- CCNP-COL-d6s2: A customer's designer wants the network to believe the markings that the desk phones apply to their own traffi
- CCNP-COL-d6s2: An architect asks where in the network Cisco recommends enforcing the trust boundary for collaboration traffic
- CCNP-COL-d6s2: A customer's engineer asks which marking to apply to the signalling of a collaboration call and to the video f
- CCNP-COL-d6s2: An engineer wants to write down the code point numbers behind the Cisco marking names before configuring a rou
- CCNP-COL-d6s2: A customer's video link is congested and the administrator wants the room system video to survive while the so
- CCNP-COL-d6s2: An administrator has written a class map and a policy map for the collaboration traffic but the interface stil
- CCNP-COL-d6s2: A customer's designer wants to let the marked audio take as much of the link as it needs. Which statement refl
- CCNP-COL-d6s2: An architect asks why Cisco's preferred architecture does not use the conditionally trusted switch ports even 
- CCNP-COL-d6s2: A customer's team wants one access list that re-marks the collaboration traffic on every access port. Which st
- CCNP-COL-d6s2: A customer's engineer writes a policy that gives the signalling class a bandwidth of 120 and a differentiated 
- CCNP-COL-d6s2: A customer wants the soft client video and the room system video treated differently when the wide area link f
- CCNP-COL-d6s2: A customer's engineer asks which Cisco document defines the marking values the collaboration design uses, and 
- CCNP-COL-d6s2: The edge router marks the voice traffic, but the branch switches in the middle of the path do not trust those 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
