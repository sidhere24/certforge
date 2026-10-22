# CT-CYSA-PLUS — CompTIA CySA+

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

- **Exam code:** CT-CYSA-PLUS
- **Course slug:** comptia-cybersecurity-analyst-plus
- **Examining body:** CompTIA
- **The bank has 183 questions. The floor is 300, so it needs 117 more — this round should bring 40.**

## The published blueprint

Security Operations (34%)
Vulnerability Management (26%)
Incident Response and Management (24%)
Reporting and Communication (16%)

## Where the facts come from

- the examination page: https://www.comptia.org/certifications/cybersecurity-analyst

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-CYSA-PLUS-d1s1 — 1.1 Security architecture, identity and logging in security operations   (domain: Domain 1: Security Operations; 10 questions already)
- CT-CYSA-PLUS-d1s2 — 1.2 Indicators of malicious activity across network, endpoint, application and identity   (domain: Domain 1: Security Operations; 12 questions already)
- CT-CYSA-PLUS-d1s3 — 1.3 Monitoring tools: SIEM, EDR, packet analysis and threat intelligence platforms   (domain: Domain 1: Security Operations; 10 questions already)
- CT-CYSA-PLUS-d1s4 — 1.4 Threat intelligence and threat hunting   (domain: Domain 1: Security Operations; 10 questions already)
- CT-CYSA-PLUS-d1s5 — 1.5 Efficiency and process improvement: SOAR, automation and workflows   (domain: Domain 1: Security Operations; 11 questions already)
- CT-CYSA-PLUS-d1s6 — 1.6 Artificial intelligence in security operations   (domain: Domain 1: Security Operations; 10 questions already)
- CT-CYSA-PLUS-d2s1 — 2.1 Choosing the vulnerability scanning method   (domain: Domain 2: Vulnerability Management; 12 questions already)
- CT-CYSA-PLUS-d2s2 — 2.2 Reading the output of assessment tools   (domain: Domain 2: Vulnerability Management; 10 questions already)
- CT-CYSA-PLUS-d2s3 — 2.3 Prioritising and mitigating vulnerabilities   (domain: Domain 2: Vulnerability Management; 10 questions already)
- CT-CYSA-PLUS-d2s4 — 2.4 Control types, risk and the policy that governs the programme   (domain: Domain 2: Vulnerability Management; 8 questions already)
- CT-CYSA-PLUS-d2s5 — 2.5 From finding to fix: remediation, patching and the development lifecycle   (domain: Domain 2: Vulnerability Management; 7 questions already)
- CT-CYSA-PLUS-d3s1 — 3.1 Attack methodology frameworks   (domain: Domain 3: Incident Response and Management; 9 questions already)
- CT-CYSA-PLUS-d3s2 — 3.2 The incident response process   (domain: Domain 3: Incident Response and Management; 9 questions already)
- CT-CYSA-PLUS-d3s3 — 3.3 Response techniques: triage, evidence, escalation and root cause   (domain: Domain 3: Incident Response and Management; 9 questions already)
- CT-CYSA-PLUS-d3s4 — 3.4 Analysis during an incident: building the timeline and testing hypotheses   (domain: Domain 3: Incident Response and Management; 8 questions already)
- CT-CYSA-PLUS-d3s5 — 3.5 The incident management life cycle: plans, exercises, training and recovery   (domain: Domain 3: Incident Response and Management; 9 questions already)
- CT-CYSA-PLUS-d4s1 — 4.1 Vulnerability management reporting and communication   (domain: Domain 4: Reporting and Communication; 8 questions already)
- CT-CYSA-PLUS-d4s2 — 4.2 Security operations reporting and communication   (domain: Domain 4: Reporting and Communication; 7 questions already)
- CT-CYSA-PLUS-d4s3 — 4.3 Incident reporting, escalation and notification   (domain: Domain 4: Reporting and Communication; 7 questions already)
- CT-CYSA-PLUS-d4s4 — 4.4 Metrics, key performance indicators and post-incident measurement   (domain: Domain 4: Reporting and Communication; 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-CYSA-PLUS-d1s1: Bellhaven Credit Union's analyst must establish whether an employee's account was used from outside the countr
- CT-CYSA-PLUS-d1s1: Nightwatch Logistics finds the firewall clock runs eleven minutes fast while the endpoint clock is accurate. A
- CT-CYSA-PLUS-d1s1: Cobalt Marine ran one flat network across every office and ship, so all hosts log to a single collector with n
- CT-CYSA-PLUS-d1s1: Ashfield Utilities lets help desk staff reset passwords by making their support group a member of the database
- CT-CYSA-PLUS-d1s1: Nimbus Retail encrypts all web traffic with TLS. An investigator asks how a laptop browser session reached an 
- CT-CYSA-PLUS-d1s1: The incident at Vantage Utilities involved a role change in a cloud tenant. The tenant's activity log was neve
- CT-CYSA-PLUS-d1s1: Harbourline Foods is preparing for an audit of its log estate. The auditor wants proof that records from diffe
- CT-CYSA-PLUS-d1s1: A domain in a phishing email resolved to a registrar-owned parking address registered the same morning. The an
- CT-CYSA-PLUS-d1s1: Solaris Freight's hardened endpoint baseline turns off general command-line logging. An analyst must say which
- CT-CYSA-PLUS-d1s1: Deltawing Energy takes 40,000 authentication events an hour from three regions. A script parses the incoming l
- CT-CYSA-PLUS-d1s2: Silverbrook Clinic's night shift sees a workstation on the ward network send 6 GB to a personal cloud storage 
- CT-CYSA-PLUS-d1s2: Ridgeline Analytics notices a MAC address on the finance switch that does not belong to any asset record. Traf
- CT-CYSA-PLUS-d1s2: A developer at Copperfield Games installs a browser extension that requests permission to read and modify ever
- CT-CYSA-PLUS-d1s2: Beacon Bay Health's identity logs show a push notification approved at 03:12, then four denials at 03:13, 03:1
- CT-CYSA-PLUS-d1s2: Twilite Software's analyst sees a sign-in for an account from Frankfurt at 09:00, and the same account signed 
- CT-CYSA-PLUS-d1s2: Marlowe Foods' build server, which only ever talks to the artefact repository, starts contacting an external a
- CT-CYSA-PLUS-d1s2: A week after the quarterly access review, an auditor finds a service identity in Orbis Retail's cloud tenant w
- CT-CYSA-PLUS-d1s2: Cobalt Works' detection team writes a rule that fires on any failed sign-in, and the queue now holds 4,000 ale
- CT-CYSA-PLUS-d1s2: Two alerts land together. One is an unexpected outbound connection from a marketing laptop to a hosting provid
- CT-CYSA-PLUS-d1s2: Lantern Clinic's SIEM shows a workstation that has never changed its outbound pattern before now contacting a 
- CT-CYSA-PLUS-d1s2: The Paragon Group's analyst is told that the mail gateway saw a wave of messages from a new sending domain tha
- CT-CYSA-PLUS-d1s2: In a tabletop exercise at Northwind Labs, the facilitator says the attacker got in through a contractor's lapt
- CT-CYSA-PLUS-d1s3: Halcyon Group's investigator must find which process wrote a suspicious file on a finance workstation, and whi
- CT-CYSA-PLUS-d1s3: Westmoor Analytics is reviewing an unexpected outbound connection and needs the full exchange, including the d
- CT-CYSA-PLUS-d1s3: Ridgeway Legal's SIEM produces 900 alerts a day because every rule compares an event to a fixed count. The det
- CT-CYSA-PLUS-d1s3: An endpoint tool at Stonebridge Health can isolate a laptop from the network. The analyst considers using it o
- CT-CYSA-PLUS-d1s3: A file from a sealed HR archive appears on a shared drive at Meridian Works. The analyst wants to know whether
- CT-CYSA-PLUS-d1s3: A message at Cordwain Studios claims to come from the finance director, and the analyst has to judge it. The h
- CT-CYSA-PLUS-d1s3: Peregrine Analytics keeps 200,000 authentication records a day in JSON. An analyst wants the records where one
- CT-CYSA-PLUS-d1s3: Beacon Vale's web gateway resolves a name for a host every few seconds, and each request carries a long random
- CT-CYSA-PLUS-d1s3: Marshfield Group's SIEM holds records from a firewall, a cloud provider and a database, each using its own fie
- CT-CYSA-PLUS-d1s3: A vendor support analyst at Fernhollow Logistics asks the SOC to confirm that a file on a server is not malici
- CT-CYSA-PLUS-d1s4: Ironvale Health's board asks whether the group that encrypted three regional hospitals is likely to target it.
- CT-CYSA-PLUS-d1s4: A shared intelligence feed reports that a named file on an internal server matches a campaign indicator. The r
- CT-CYSA-PLUS-d1s4: Riverstone Group's intelligence team must produce three artefacts in one month for its board, its campaign tea
- CT-CYSA-PLUS-d1s4: Halcyon Media's detection rules all reference a specific remote administration tool by name. The actor is now 
- CT-CYSA-PLUS-d1s4: An analyst at Northwind Labs wants to hunt for adversary use of remote services across the estate, and two col
- CT-CYSA-PLUS-d1s4: Wrenfield Group's incident response provider shares indicators with the sector group in a machine-readable for
- CT-CYSA-PLUS-d1s4: Two candidates for an intelligence item are assessed at Vantage Insurance. Item A comes from a reliable source
- CT-CYSA-PLUS-d1s4: A hunt at Calder Foods looked for misuse of backup software on the servers and found no evidence of the techni
- CT-CYSA-PLUS-d1s4: A new campaign uses a technique that the estate at Larkspur has never seen before, and the detection team does
- CT-CYSA-PLUS-d1s4: A staffing agency wants to run its first hunt, looking for misuse of backup software on the servers that hold 
- CT-CYSA-PLUS-d1s5: Ashcombe Retail's analysts copy the same four lookups into every ticket: asset owner, exposure, reputation and
- CT-CYSA-PLUS-d1s5: A playbook at Northpoint Software isolates a workstation when it sees ransomware behaviour, and it runs every 
- CT-CYSA-PLUS-d1s5: Two SOCs use the same detection tool, but one averages nine minutes to classify an alert and the other takes t
- CT-CYSA-PLUS-d1s5: Ridgeline Media's playbook isolates any host that touches a known malicious address. It ran overnight on four 
- CT-CYSA-PLUS-d1s5: Bellweather Trust's leadership asks whether the new automation has helped the team, and the analyst must answe
- CT-CYSA-PLUS-d1s5: Sable Ridge runs a playbook that enriches every alert and opens a ticket. After a month the queue is unchanged
- CT-CYSA-PLUS-d1s5: A rule at Larkspur Bank fires on a specific scanning tool signature from the internet, 600 times a day. The te
- CT-CYSA-PLUS-d1s5: Marlowe Systems' shift handover takes twenty minutes of retyping, and details are lost between the analyst who
- CT-CYSA-PLUS-d1s5: Cavendish Utilities' platform can run a containment action across every host that matches a condition. The own
- CT-CYSA-PLUS-d1s5: Redcliff Energy's analysts say a new alert is urgent, but the response time for that category was never define
- CT-CYSA-PLUS-d1s5: Harbourgate Group's analysts each keep their own notes in a different format, so an investigation cannot be pi
- CT-CYSA-PLUS-d1s6: Thornbury Bank's night shift wants to use a model to group two thousand overnight alerts into clusters so the 
- CT-CYSA-PLUS-d1s6: A pilot at Verrand Systems sends the last 24 hours of identity provider sign-in records to an external service
- CT-CYSA-PLUS-d1s6: An assistant at Calder Bank can turn a question into a query against the correlation platform, and it runs wit
- CT-CYSA-PLUS-d1s6: Pinehurst Telecom's phishing classifier was near perfect last year. This quarter it flags fewer campaigns and 
- CT-CYSA-PLUS-d1s6: Marshfield Group's assistant recommends isolating a workstation when it spots ransomware behaviour on a produc
- CT-CYSA-PLUS-d1s6: At Fenwick Retail a model drafts detection rules from sample traffic collected last week. The generated rule m
- CT-CYSA-PLUS-d1s6: Sablewood Clinics' assistant gives every analyst a natural-language way to query the correlation platform, and
- CT-CYSA-PLUS-d1s6: Before Harbourline Systems deploys an AI tool in its SOC, the governance review has to settle several things a
- CT-CYSA-PLUS-d1s6: The assistant at Quillon Energy drafts the summary paragraph of an incident report from the timeline. A review
- CT-CYSA-PLUS-d1s6: Rowan Utilities' alert-triage model is trained on three years of alerts from one data centre. The company open
- CT-CYSA-PLUS-d2s1: Greycourt Health wants to know the true patch position of the servers in its data centre. A non-credentialed s
- CT-CYSA-PLUS-d2s1: The estate at Pentland Foods holds workstations that are off the network for part of the day, and a network pr
- CT-CYSA-PLUS-d2s1: Vitalis Care runs an infusion pump fleet whose manufacturer will not support active testing of the devices. Th
- CT-CYSA-PLUS-d2s1: Northgate Logistics' programme runs one scan a month and the report says "no critical findings". The reader as
- CT-CYSA-PLUS-d2s1: Sandpiper Media's developers want to catch unsafe function calls before a release, and the operations team wan
- CT-CYSA-PLUS-d2s1: Harbourline Systems' scanner account was given domain administrator rights because a previous engineer ran out
- CT-CYSA-PLUS-d2s1: A new workstation at Ellery Bank was never added to the asset register, so the quarterly scan never tested it.
- CT-CYSA-PLUS-d2s1: Two engineers argue at Kestrel Energy. One says an external scan finds everything an attacker can exploit. The
- CT-CYSA-PLUS-d2s1: The passive monitoring at Corvus Motors shows one host talking to an outside address every thirty seconds, but
- CT-CYSA-PLUS-d2s1: Brookfield Analytics' programme scans quarterly, and each scan finds the same twelve findings that the owners 
- CT-CYSA-PLUS-d2s1: An auditor asks which two statements describe a scan that reaches the estate from the internet boundary and te
- CT-CYSA-PLUS-d2s1: An engineer at Fairhaven Group proposes testing the estate's new web application for injection flaws by runnin
- CT-CYSA-PLUS-d2s2: Stonebridge Bank's quarterly scan reports 612 findings from four different tools. The vulnerability lead has t
- CT-CYSA-PLUS-d2s2: A network scanner reports that the web server on a host is running version 2.4.1 of its software and is affect
- CT-CYSA-PLUS-d2s2: Calder & Co's cloud review reports a storage bucket that appears publicly readable, and the programme lead ask
- CT-CYSA-PLUS-d2s2: Brackenwood's application scanner reports an injection weakness with a score of 9.8, but the report includes n
- CT-CYSA-PLUS-d2s2: Fairhaven Utilities' network scanner and its host scanner both report the same outdated library on the same th
- CT-CYSA-PLUS-d2s2: The last three reports from Ravenswood Group all show the same application server carrying a growing list of o
- CT-CYSA-PLUS-d2s2: Greywell Media's quarterly scan reports no critical findings for the first time in two years. The programme le
- CT-CYSA-PLUS-d2s2: Wrenfield Bank's application team says the scanner's injection finding is a false positive because the paramet
- CT-CYSA-PLUS-d2s2: A tester at Northgate Financial uses an interception proxy to record every request and response of an applicat
- CT-CYSA-PLUS-d2s2: Two of the checks in Orchard Lane's standard scan set have not run for three quarters because the tooling that
- CT-CYSA-PLUS-d2s3: Thornbury Retail has a critical finding on a laboratory system with no route to the internet, and a critical f
- CT-CYSA-PLUS-d2s3: A finding at Marlowe Insurance carries the vector AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H. What does that vector t
- CT-CYSA-PLUS-d2s3: Two findings at Cavendish Bank score 8.8 and 7.5. The 8.8 one is a local privilege escalation on a managed wor
- CT-CYSA-PLUS-d2s3: Halloran Systems has a weakness in a legacy service with no supplier fix, and the service is reachable only fr
- CT-CYSA-PLUS-d2s3: Brackenwood's developer says the cross-site scripting finding in their customer application is a false positiv
- CT-CYSA-PLUS-d2s3: A memory corruption weakness is reported in a service at Rowan Group that cannot be patched for several months
- CT-CYSA-PLUS-d2s3: A supplier's update feed for the data file that drives pricing at Kestrel Energy has been replaced by an attac
- CT-CYSA-PLUS-d2s3: An interim control at Selby Motors stops an exposed service being reached while the patch is produced. The con
- CT-CYSA-PLUS-d2s3: The programme lead at Elmswood Group has two findings with identical scores and has to build a queue. Which tw
- CT-CYSA-PLUS-d2s3: The engineering lead at Waverly Point asks why a critical finding on a build agent, with no customer data and 
- CT-CYSA-PLUS-d2s4: Ashgrove Utilities has 200 open findings and no written policy, so teams fix whatever they find time for. The 
- CT-CYSA-PLUS-d2s4: A critical finding sits on an internal build server that holds no customer data and has no route to the intern
- CT-CYSA-PLUS-d2s4: The programme at Fairhaven Group must reduce the risk of an unpatched service being exploited before the suppl
- CT-CYSA-PLUS-d2s4: An auditor at Kestrel Industries asks the security team how it knows the vulnerability programme works, rather
- CT-CYSA-PLUS-d2s4: Brightwater's supplier will not support the software that processes its customer orders, and the business will
- CT-CYSA-PLUS-d2s4: The estate at Halcyon Works is covered by a sector standard that requires a specific patch interval for intern
- CT-CYSA-PLUS-d2s4: A vulnerability management policy has to define the exception process for the whole organisation, and the anal
- CT-CYSA-PLUS-d2s4: A programme review finds that the platform team missed the critical remediation target in five of the last six
- CT-CYSA-PLUS-d2s5: Larkspur Energy's advisory feed produces a ticket for a package that is installed on three of its forty applic
- CT-CYSA-PLUS-d2s5: A critical weakness on the customer-facing service at Windermere must be fixed today, and the normal change wi
- CT-CYSA-PLUS-d2s5: At Blackthorn Foods, the vulnerability team closes a finding once the change record shows the patch was applie
- CT-CYSA-PLUS-d2s5: Trellis Software inherits a critical weakness in a library through every framework upgrade, and the programme 
- CT-CYSA-PLUS-d2s5: The estate at Fairwind Ports has a hardened baseline for its web servers, and a drift report shows that eleven
- CT-CYSA-PLUS-d2s5: An engineer at Silverbrook Group proposes removing an unused service from a server, which closes a finding abo
- CT-CYSA-PLUS-d2s5: The programme at Ashgrove Foods wants fewer weaknesses reaching production at all, rather than finding them we
- CT-CYSA-PLUS-d3s1: An investigator at Cardigan Freight has confirmed that an intruder used remote services to move between server
- CT-CYSA-PLUS-d3s1: The kill chain places an intrusion in ordered phases from reconnaissance through to actions on objectives. Wha
- CT-CYSA-PLUS-d3s1: A ransomware crew hit Marlin Textiles on a Sunday night. The investigator notes a distinctive domain, a creden
- CT-CYSA-PLUS-d3s1: A report at Halcyon Group states that the adversary used credential dumping and lateral movement using remote 
- CT-CYSA-PLUS-d3s1: Cobalt Works is planning an authorised test of a customer-facing application and wants a method that measures 
- CT-CYSA-PLUS-d3s1: Two statements about MITRE ATT&CK are being checked against the catalogue's own scope. Which two describe it a
- CT-CYSA-PLUS-d3s1: An incident review at Sablewood Group asks which framework the team should use when writing detection rules fo
- CT-CYSA-PLUS-d3s1: The intrusion at Peakline Energy reached the stage where the adversary acted on their objective, encrypting th
- CT-CYSA-PLUS-d3s1: An analyst writing the incident summary for Northgate Motors wants to describe the intrusion in a way that sup
- CT-CYSA-PLUS-d3s2: A SOC analyst at Brookvale Group has confirmed unauthorised access to a production file server. Before anythin
- CT-CYSA-PLUS-d3s2: At Wrenfield Foods, the intruder has been removed from the affected servers, but the scheduled task that resto
- CT-CYSA-PLUS-d3s2: The response at Highmark Steel isolates the affected host from the network but leaves it running and powered o
- CT-CYSA-PLUS-d3s2: After the patient portal at Silverleaf Clinic is restored and answering normally, the incident manager still k
- CT-CYSA-PLUS-d3s2: Greyfield Energy's post-incident review has produced a list of observations about what went wrong and why. Wha
- CT-CYSA-PLUS-d3s2: The incident at Kestrel Utilities is declared at 02:40 on a Saturday, and the duty manager has nobody to call 
- CT-CYSA-PLUS-d3s2: The response at Halcyon Group is under way, and the team is choosing between containment and eradication for s
- CT-CYSA-PLUS-d3s2: Two estates handle the same intrusion differently. The first waits for a complete analysis before isolating an
- CT-CYSA-PLUS-d3s2: An analyst at Fairhaven Port is writing the incident record from memory three days after the incident closed. 
- CT-CYSA-PLUS-d3s3: Meridian Logistics' analyst finds a live remote administration session from a finance workstation to a server 
- CT-CYSA-PLUS-d3s3: The analyst at Calder Trust must collect evidence from a running server, and the investigation will need the m
- CT-CYSA-PLUS-d3s3: A file is taken from a server at Pentland Group as evidence and copied to an analyst's workstation for examina
- CT-CYSA-PLUS-d3s3: An incident at Brackenhill is escalated four hours after the duty analyst first saw the alert, and the inciden
- CT-CYSA-PLUS-d3s3: The review at Larkspur Energy concludes that a phishing message led to a staff account being compromised, and 
- CT-CYSA-PLUS-d3s3: The review at Stonebridge Council is deciding which findings are contributing factors and which is the root ca
- CT-CYSA-PLUS-d3s3: A preservation notice for the customer export server at Pinehurst Group has been issued, and the previous week
- CT-CYSA-PLUS-d3s3: Two statements about the relationship between a trigger and a root cause are being checked against the inciden
- CT-CYSA-PLUS-d3s3: The analyst at Harrowgate has confirmed that an account was used from an address abroad and that the account h
- CT-CYSA-PLUS-d3s4: Thornbury University's analyst is told that an account authenticated from an unfamiliar address at 23:50 on a 
- CT-CYSA-PLUS-d3s4: At Fairhaven Ports the analyst has found an account used in a session on a file server. Which pivot is most li
- CT-CYSA-PLUS-d3s4: During the incident at Carrington Motors, alerts about remote administration appear on eleven other machines. 
- CT-CYSA-PLUS-d3s4: The incident record at Halcyon Media states that the intruder arrived by a phishing message, and the only supp
- CT-CYSA-PLUS-d3s4: A cloud incident at Norhaven Logistics is explained by a change to a storage policy. Which combination of reco
- CT-CYSA-PLUS-d3s4: A published advisory describes a group that uses a particular remote tool and a particular credential techniqu
- CT-CYSA-PLUS-d3s4: Two records in the incident at Lockwood Retail disagree: the endpoint shows a process started at 02:14, and th
- CT-CYSA-PLUS-d3s4: Two statements about what makes a hypothesis about an intrusion testable rather than merely interesting are be
- CT-CYSA-PLUS-d3s5: Karrow Utilities' incident response plan was written three years ago and has never been exercised. The audit i
- CT-CYSA-PLUS-d3s5: Which statement describes the relationship between the incident response plan and the playbook in a mature pro
- CT-CYSA-PLUS-d3s5: A tabletop exercise at Sablewood Group walks through a ransomware attack on the customer billing service. Whic
- CT-CYSA-PLUS-d3s5: The business at Fernhill Energy has agreed that the customer portal may be unavailable for four hours and that
- CT-CYSA-PLUS-d3s5: At Wrenfield Group there is a possibility that an intrusion led to the theft of customer data, and the data pr
- CT-CYSA-PLUS-d3s5: The team at Draycott Group has run its first exercise and the facilitator is writing the outputs. Which two of
- CT-CYSA-PLUS-d3s5: The analyst at Highcourt Group asks whether the awareness training that tells staff to report suspicious messa
- CT-CYSA-PLUS-d3s5: An exercise at Northmoor Group reveals that nobody in the organisation knows who can authorise taking the cust
- CT-CYSA-PLUS-d3s5: The programme manager at Fenwick Park is reviewing how the incident response plan is kept current with the org
- CT-CYSA-PLUS-d4s1: Redcliff Utilities received a scan report with 640 findings in a spreadsheet from a supplier. The internal vul
- CT-CYSA-PLUS-d4s1: The report on Halcyon Media's estate has a long list of findings and the owners say they cannot tell how serio
- CT-CYSA-PLUS-d4s1: A critical finding at Pinehurst Group concerns a library on the customer-facing portal, and an identical score
- CT-CYSA-PLUS-d4s1: The finding at Marbridge Energy is an exposed management interface on an appliance, and the supplier will not 
- CT-CYSA-PLUS-d4s1: Six findings in the quarterly report at Glenrow Group will not be fixed this quarter, and the owners have agre
- CT-CYSA-PLUS-d4s1: The board at Kestrel Energy asks for the security posture and the two decisions they have to make. The estate 
- CT-CYSA-PLUS-d4s1: The vulnerability report at Fenmoor Energy has been issued and filed, and after a month only two of its forty 
- CT-CYSA-PLUS-d4s1: Two elements that make a vulnerability report actionable for the team that has to fix the finding are being ch
- CT-CYSA-PLUS-d4s2: Everly Freight's SOC report to the board shows alert volume by month, a count of closed tickets and the number
- CT-CYSA-PLUS-d4s2: The SOC at Northfield Retail now raises twice as many alerts as a year ago, and the analysts are busier. The h
- CT-CYSA-PLUS-d4s2: The engineering team at Bexley Group says the security report is not useful to them. Which change would make i
- CT-CYSA-PLUS-d4s2: The board at Tallowfield Energy asks whether the organisation is protected against the techniques used in last
- CT-CYSA-PLUS-d4s2: The quarterly security operations report for Ashcombe Group shows no serious alerts in the last three months. 
- CT-CYSA-PLUS-d4s2: Two candidates for the operational report that the engineering teams read are being checked against the purpos
- CT-CYSA-PLUS-d4s2: The security operations report at Redhill Energy has been sent, and the engineers say it does not help them. W
- CT-CYSA-PLUS-d4s3: A payroll provider at Clarendon Group confirms at 04:30 that an account was used to export the December payrol
- CT-CYSA-PLUS-d4s3: The payroll data at Clarendon Group is personal data, and the supplier's contract requires notification to the
- CT-CYSA-PLUS-d4s3: The incident at Waverley Foods is confirmed but the cause is not, and customers have noticed the service is de
- CT-CYSA-PLUS-d4s3: The incident review at Sandhurst Clinic concludes that a member of staff clicked a link in a message and enter
- CT-CYSA-PLUS-d4s3: Which two things belong in the incident report that is written for the people who will read it in a year's tim
- CT-CYSA-PLUS-d4s3: During the incident at Bracken Hill, the team needs authority to take the customer-facing service offline at t
- CT-CYSA-PLUS-d4s3: The post-incident review at Elmhurst Group produced twelve actions, and four of them are now overdue. What doe
- CT-CYSA-PLUS-d4s4: Thornfield Group's board asks how quickly the organisation finds out about an intrusion. The security lead has
- CT-CYSA-PLUS-d4s4: The mean time to detect at Harrowgate Energy is two hours, and the team reports it as an improvement on last y
- CT-CYSA-PLUS-d4s4: Which two properties make a metric worth putting in front of a management meeting that has to decide something
- CT-CYSA-PLUS-d4s4: The security programme at Castleford Retail reports 340 false positives in the quarter. The board asks whether
- CT-CYSA-PLUS-d4s4: The programme at Marlowe Insurance changed the definition of its remediation measure in the third quarter, and
- CT-CYSA-PLUS-d4s4: The board at Vantage Motors asks whether the organisation is getting better at defending itself against the at
- CT-CYSA-PLUS-d4s4: The detection coverage figure for Vantage Motors is low for the technique used in two of last year's three inc

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
