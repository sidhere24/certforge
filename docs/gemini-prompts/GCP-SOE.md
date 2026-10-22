# GCP-SOE — Professional Cloud Security Operations Engineer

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

- **Exam code:** GCP-SOE
- **Course slug:** professional-cloud-security-operations-engineer
- **Examining body:** Google Cloud
- **The bank has 170 questions. The floor is 300, so it needs 130 more — this round should bring 40.**

## The published blueprint

Platform operations (~14%)
Data management (~14%)
Threat hunting (~19%)
Detection engineering (~22%)
Incident response (~21%)
Observability (~10%)

## Where the facts come from

- the examination page: https://cloud.google.com/learn/certification/professional-cloud-security-operations-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-SOE-d1s1 — 1.1 Telemetry sources, and deciding what to prioritise   (domain: Domain 1: Platform operations (~14%); 8 questions already)
- GCP-SOE-d1s2 — 1.2 Integrating the tools, and justifying what overlaps   (domain: Domain 1: Platform operations (~14%); 8 questions already)
- GCP-SOE-d1s3 — 1.3 Access to the security tooling: identity, roles, audit and APIs   (domain: Domain 1: Platform operations (~14%); 8 questions already)
- GCP-SOE-d2s1 — 2.1 Choosing what to ingest, and how   (domain: Domain 2: Data management (~14%); 8 questions already)
- GCP-SOE-d2s2 — 2.2 Parsers, normalisation and labels   (domain: Domain 2: Data management (~14%); 8 questions already)
- GCP-SOE-d2s3 — 2.3 The baseline of user, asset and entity context   (domain: Domain 2: Data management (~14%); 8 questions already)
- GCP-SOE-d3s1 — 3.1 Writing the hunt: queries across the environment   (domain: Domain 3: Threat hunting (~19%); 8 questions already)
- GCP-SOE-d3s2 — 3.2 Hunting for behaviour: users, services and the network   (domain: Domain 3: Threat hunting (~19%); 8 questions already)
- GCP-SOE-d3s3 — 3.3 Threat intelligence in the hunt   (domain: Domain 3: Threat hunting (~19%); 8 questions already)
- GCP-SOE-d3s4 — 3.4 From a hypothesis to a finding, and working with the response team   (domain: Domain 3: Threat hunting (~19%); 8 questions already)
- GCP-SOE-d4s1 — 4.1 Writing a detection: the rule, the risk value and the list   (domain: Domain 4: Detection engineering (~22%); 9 questions already)
- GCP-SOE-d4s2 — 4.2 Risk analytics, posture and the health of the estate   (domain: Domain 4: Detection engineering (~22%); 9 questions already)
- GCP-SOE-d4s3 — 4.3 Entity context in a rule, and the custom detectors   (domain: Domain 4: Detection engineering (~22%); 9 questions already)
- GCP-SOE-d4s4 — 4.4 The artefacts nobody has seen, and the noise in the queue   (domain: Domain 4: Detection engineering (~22%); 9 questions already)
- GCP-SOE-d5s1 — 5.1 Scoping the incident and collecting the evidence   (domain: Domain 5: Incident response (~21%); 9 questions already)
- GCP-SOE-d5s2 — 5.2 Containing the incident and finding the root cause   (domain: Domain 5: Incident response (~21%); 9 questions already)
- GCP-SOE-d5s3 — 5.3 Playbooks: automating the response   (domain: Domain 5: Incident response (~21%); 9 questions already)
- GCP-SOE-d5s4 — 5.4 The case lifecycle: stages, escalation and hand-offs   (domain: Domain 5: Incident response (~21%); 9 questions already)
- GCP-SOE-d6s1 — 6.1 Security analytics: what the team should be measuring   (domain: Domain 6: Observability (~10%); 6 questions already)
- GCP-SOE-d6s2 — 6.2 Dashboards and reports in the security platform   (domain: Domain 6: Observability (~10%); 6 questions already)
- GCP-SOE-d6s3 — 6.3 Health monitoring, alerting and the silent sources   (domain: Domain 6: Observability (~10%); 6 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-SOE-d1s1: The board meets on Friday and wants a short answer. A health service has moved its patient systems into Google
- GCP-SOE-d1s1: The team cannot see the conversation in any of the platform logs. A team worries that a workload in its networ
- GCP-SOE-d1s1: The colleague is writing a design note for the platform team. A team runs both Security Command Center and a d
- GCP-SOE-d1s1: A company has a backlog of several thousand alerts and a small team, and the engineering budget for the year i
- GCP-SOE-d1s1: The analyst is preparing a note for the incident team. A team is told that a domain in a phishing message has 
- GCP-SOE-d1s1: The team has one engineer for the whole quarter and a list of sources to choose between. A team has to choose 
- GCP-SOE-d1s1: The analyst is writing the query for a colleague to run. An analyst wants to search a year of administrative a
- GCP-SOE-d1s1: The architect has to present the case to a review board that funds the next year of work. A team is asked to j
- GCP-SOE-d1s2: A review finds that the posture platform and the investigation platform both raise an alert on the same privil
- GCP-SOE-d1s2: A team has a posture platform, an investigation platform and a threat intelligence feed, and the alerts from t
- GCP-SOE-d1s2: A company writes down its security requirements and finds that detecting a malicious file on an employee lapto
- GCP-SOE-d1s2: The team has decided to automate the step that carries the most judgement. A team automates the step that deci
- GCP-SOE-d1s2: A financial services company must show a regulator that a privileged change was made by a named person, and th
- GCP-SOE-d1s2: The reviewer asks what each of the two adds that the other does not. A team says it needs both the built-in de
- GCP-SOE-d1s2: The team wants the review to look at the integration before the engineering starts. A team wants to add an int
- GCP-SOE-d1s2: The architect has to answer a question from the security review. A security architect says the platform produc
- GCP-SOE-d1s3: A bank wants its analysts to work cases in the investigation platform without being able to change the ingesti
- GCP-SOE-d1s3: A security review asks who read a sensitive customer record in the last month. The platform has Cloud Audit Lo
- GCP-SOE-d1s3: An automation that creates a ticket when a high-severity case appears is given the platform administrator role
- GCP-SOE-d1s3: The team wants the credential reviewed before the script is written. A team wants an automation to call the pl
- GCP-SOE-d1s3: A reseller supports the security platform for a customer, and none of the reseller engineers has a Google Clou
- GCP-SOE-d1s3: The analyst opened a case that the customer never agreed to be in scope for. A review finds that an analyst op
- GCP-SOE-d1s3: The team has to answer the review, and the platform holds the most sensitive logs in the organisation. A team 
- GCP-SOE-d1s3: The auditor wants to know what happens when the engagement ends. An organisation federates its contractors thr
- GCP-SOE-d2s1: The team has a fixed budget and a week to decide. A team is standing up a detection platform and has to decide
- GCP-SOE-d2s1: The security engineer is writing the note for the review. A team already exports every log to BigQuery for rep
- GCP-SOE-d2s1: The engineer has one week of engineering time to cover the estate. A team wants coverage of the platform activ
- GCP-SOE-d2s1: The engineer has to explain the cost to the finance business partner. A security team turns on a source for on
- GCP-SOE-d2s1: A team ingests everything at full fidelity because a detection might need any field, and the bill is larger th
- GCP-SOE-d2s1: The team wants the raw fields available in the records the detections query. A team is deciding between a pipe
- GCP-SOE-d2s1: The team has written its first three rules and the queue is full. A team writes its first detections and finds
- GCP-SOE-d2s1: The team has noticed the two cases in the weekly review. A team has a detection that fires on a privileged cha
- GCP-SOE-d2s2: The engineer is looking at the ingestion status page for the new source. A team ingests a log from an applicat
- GCP-SOE-d2s2: The engineer is writing the extension for the platform team to review. A team writes a parser extension for a 
- GCP-SOE-d2s2: The report goes to the board at the end of the quarter. A team normalises the field that holds the account tha
- GCP-SOE-d2s2: The team has three quarters of engineering time to spend. A team adds a label to every record it ingests, and 
- GCP-SOE-d2s2: The engineer is configuring the platform for the first time. A team writes a detection that matches on a field
- GCP-SOE-d2s2: The detection engineer has written a rule that searches on a field. A team wants to add a label that records w
- GCP-SOE-d2s2: The team wants to search on the business unit in a case. A team normalises the field that carries the action, 
- GCP-SOE-d2s2: The team has to explain the change to the detection engineers. A team has written nine detection rules against
- GCP-SOE-d2s3: The analyst has opened the case and is about to start work. A team has a detection that fires on a role grant,
- GCP-SOE-d2s3: The engineer is connecting the corporate directory to the platform. A team wants the platform to know which or
- GCP-SOE-d2s3: A team reviews a case and finds that the account in it has no person, no unit and no instances attached, altho
- GCP-SOE-d2s3: The reviewer is looking at a case from the previous week. An analyst is working a case and asks whether the ad
- GCP-SOE-d2s3: The analyst is working a case and wants the outside context. A team has built the entity baseline for the prod
- GCP-SOE-d2s3: The reviewer is preparing the findings for the weekly report. A team has configured the directory context and 
- GCP-SOE-d2s3: The team is preparing for a review of dormant accounts. A team wants to know which accounts in the estate belo
- GCP-SOE-d2s3: The analyst is writing the note for the new joiner in the team. A team asks what the entity graph adds over a 
- GCP-SOE-d3s1: The team has to cover the estate in the first quarter. A team wants to know whether a service account was used
- GCP-SOE-d3s1: The analyst is trying three variations of the same question. An analyst has a question about one project over 
- GCP-SOE-d3s1: The answer is needed about a period that has already passed, and the platform no longer holds it. A hunt over 
- GCP-SOE-d3s1: The report goes to the security manager at the end of the week. A hunt returns a thousand reads of a dataset b
- GCP-SOE-d3s1: The hunt has to run before the analysts start their shift. A team has a hunt that has to be run every morning 
- GCP-SOE-d3s1: The analyst is working a case that came in overnight. An analyst wants to know whether an address in a case is
- GCP-SOE-d3s1: This is the first hunt the team has run in the new estate. A team runs a hunt over one project and finds nothi
- GCP-SOE-d3s1: The lead has been passed to a second analyst to take further. A team has a hunt that has found a lead, and the
- GCP-SOE-d3s2: The team is looking at the account because a case it appears in is open. An analyst finds that a service accou
- GCP-SOE-d3s2: The engineer is writing the query for the new platform. A team runs a statistical search over the activity of 
- GCP-SOE-d3s2: The team has already searched the platform records and found nothing. A hunt over the platform records finds n
- GCP-SOE-d3s2: The analyst wants the small departures rather than the large ones. A team writes a hunt that flags any account
- GCP-SOE-d3s2: The team is looking for the first stage of an attack in a large estate. A team is hunting for enumeration in t
- GCP-SOE-d3s2: The instance is one of several created for a new service. An analyst is asked whether the behaviour of one ins
- GCP-SOE-d3s2: The instance was reported by the network team rather than by an alert. A team finds that a workload has been t
- GCP-SOE-d3s2: The report goes to the review board with the finding in it. A team wants to be able to say that a departure is
- GCP-SOE-d3s3: The intelligence team publishes a set of indicators on a Monday. The intelligence team publishes indicators fr
- GCP-SOE-d3s3: The team has just published a detection rule for the campaign. A team has just published a detection rule for 
- GCP-SOE-d3s3: The analyst wants to put the score in the report to the board. An entity risk score has been climbing for a mo
- GCP-SOE-d3s3: A team has two findings that are not serious on their own: a storage bucket that is readable from outside, and
- GCP-SOE-d3s3: The campaign was published a week ago and may have been here for months. A team wants to find the activity of 
- GCP-SOE-d3s3: The lead wants the hunt to run every week, before anything happens. A security lead asks the team to run a hun
- GCP-SOE-d3s3: The rule has been live for a month and has never fired. A team has a detection rule that is live and the campa
- GCP-SOE-d3s3: The team wants to know what a new pattern looks like before it has a name. A team uses the intelligence in a h
- GCP-SOE-d3s4: The three cases all had the same shape, and the team is looking for the rest. A team writes a hunt that looks 
- GCP-SOE-d3s4: The hunt has found a fourth account with the same shape of exposure. A security team hunts for service account
- GCP-SOE-d3s4: The hunt deliberately did not look at the compute instances. A hunt covered the account permissions across eve
- GCP-SOE-d3s4: A hunt is running while the incident is still open. A hunt is running while an incident is open, and the team 
- GCP-SOE-d3s4: The lead asks what goes into a hunt hypothesis, and where each part comes from. A team is asked for the four i
- GCP-SOE-d3s4: The analyst has found an anomaly in the data and cannot say whether it matters to anyone at all. A team writes
- GCP-SOE-d3s4: The handover is written at the end of the hunt, for the response team. A team has run a hunt that covered the 
- GCP-SOE-d3s4: Three cases in a month have the same shape, and the team is tired of waiting. A company has three cases in a m
- GCP-SOE-d4s1: The team has written its first rule for the estate and is about to publish it. A team writes a rule for reads 
- GCP-SOE-d4s1: The access review changes the list of entitled accounts every month. A team wants the list of accounts entitle
- GCP-SOE-d4s1: The team has been running the platform for six months and the queue is empty. A team writes its detection rule
- GCP-SOE-d4s1: The alerts have been collected over a week and the analyst is writing the assessment. An analyst is asked whet
- GCP-SOE-d4s1: Both rules fire on the same event in the same project. A team has two rules that both fire on the same event, 
- GCP-SOE-d4s1: The detection engineer is writing the first rule for a rule the team has never written before. A detection eng
- GCP-SOE-d4s1: The team wants to be told when a resource is tagged in a way the policy does not allow. A team wants a rule th
- GCP-SOE-d4s1: The owner of the rule has not looked at it since it was written a year ago. A team has a rule that has not fir
- GCP-SOE-d4s1: The platform team is planning the next two years of the detection work. A team has written a detection for the
- GCP-SOE-d4s2: The monthly access review showed the score and nobody could say what had caused it. A team notices that the ri
- GCP-SOE-d4s2: The team has a control it has to satisfy and an estate it has to watch for it. A team wants a rule that tells 
- GCP-SOE-d4s2: The rule was written last month and the queue has been full every day since. A team writes a rule that fires f
- GCP-SOE-d4s2: The team wants a rule that tells them what changed in the estate rather than what is wrong. A team wants to fi
- GCP-SOE-d4s2: The two entities have no link between them in the data the team has seen. Two entities in the entity graph are
- GCP-SOE-d4s2: The team has a rule for every finding that appears in the production estate. A team has built a rule that fire
- GCP-SOE-d4s2: The review of the estate is looking for a number that says the estate is getting better. A team measures the h
- GCP-SOE-d4s2: The detection engineer is looking for the built-in rules in the rule list. A team writes its first curated det
- GCP-SOE-d4s2: The team writes its own rules and wants their numbers to sit beside the platform ones. A team has a rule that 
- GCP-SOE-d4s3: A team wants a rule that fires when a new administrator is created, and it currently fires for the service acc
- GCP-SOE-d4s3: The team received the list of domains from the intelligence on Friday. A team holds a list of domains seen in 
- GCP-SOE-d4s3: The partner has moved its platform and the addresses are different this month. A team has a custom detector fo
- GCP-SOE-d4s3: The team is deciding how to build the rule that matters to it. A team is choosing between a custom detector an
- GCP-SOE-d4s3: The rule about unusual administrators is the noisiest one the team has written. A detection rule matches on a 
- GCP-SOE-d4s3: The team added the entity context to the alert and the analysts asked for the old version. A team writes a rul
- GCP-SOE-d4s3: The partner is still sending traffic and the detector has been quiet for months. A team has a detector that ha
- GCP-SOE-d4s3: The team wants the alerts to take less of the analyst time than they do now. A team wants the detections to be
- GCP-SOE-d4s3: The team has measured what an hour of an analyst time is worth against the alerts it receives. A team measures
- GCP-SOE-d4s4: The dashboard of the estate showed a process the team had not seen before. A team wants to find a process that
- GCP-SOE-d4s4: The rule has been firing every night since it was written last year. A rule fires every night for the same ser
- GCP-SOE-d4s4: The indicators arrived on Monday and the team has to answer a question today. A team receives a set of indicat
- GCP-SOE-d4s4: The queue is long and the analysts have started to work through it in the order it arrives. A team wants the a
- GCP-SOE-d4s4: The rule was written from a dashboard and it now fires on the build agents as well. A team has written a YARA-
- GCP-SOE-d4s4: The team is asked how it finds the things that the intelligence has never seen at all. A team is asked how it 
- GCP-SOE-d4s4: The two alerts are in the queue for the same event and the analysts work one of them. A team has an alert whos
- GCP-SOE-d4s4: The team has looked at the queue and one rule is clearly the largest part of it. A team has two alerts for the
- GCP-SOE-d4s4: The team has measured how often each of its rules fires and one rule stands out. A team measures how often eac
- GCP-SOE-d5s1: A billing service behaves oddly at three in the morning and the queue depth is rising. What is the first quest
- GCP-SOE-d5s1: The engineer has the machine in front of them and an hour to decide. An incident is in progress and the engine
- GCP-SOE-d5s1: The team is working through the artefacts of an incident on a live machine. A file was fetched onto an affecte
- GCP-SOE-d5s1: The service was degraded for forty minutes and the team has to prove when it happened. The scope says a servic
- GCP-SOE-d5s1: The analyst believes a third project is affected and the team has to act on it. The team has scoped the incide
- GCP-SOE-d5s1: The team is scoping its first incident and has to choose the tool for each question. A team is scoping an inci
- GCP-SOE-d5s1: The team is building the file for a case that a regulator will ask about later. An analyst is building the cas
- GCP-SOE-d5s1: The campaign is known and the access is not, and the case is waiting to be closed. A team has collected the ar
- GCP-SOE-d5s1: The scope is written up and the team is deciding what to do with it next. A team has finished scoping an incid
- GCP-SOE-d5s2: The site is still running and the on-call engineer is on the call with the business. A logistics company finds
- GCP-SOE-d5s2: The team has the artefacts off the machine and the intelligence to look them up in. A team has isolated the af
- GCP-SOE-d5s2: The team has the family and the campaign, and the case is waiting to be closed off. A team has identified the 
- GCP-SOE-d5s2: The role was granted during a migration and nobody has looked at it since. An incident is contained and the ro
- GCP-SOE-d5s2: The key is known to be compromised and the batch job that uses it runs every night. A team has two ways to sto
- GCP-SOE-d5s2: The file was fetched onto the workstation and the team cannot explain how. An incident is on one workstation a
- GCP-SOE-d5s2: The incident is on one workstation and the payments it carries cannot be stopped. A team has contained an inci
- GCP-SOE-d5s2: The team is looking at the workstation and the account that fetched the file. A team has identified the campai
- GCP-SOE-d5s2: The analyst has the artefacts from the machine and the team is deciding what to do next. A team has isolated t
- GCP-SOE-d5s3: The case type happens every week and the response is the same every time. A team is writing a playbook for a c
- GCP-SOE-d5s3: The team has automated one step of the response and a colleague is reviewing it. A team has automated the step
- GCP-SOE-d5s3: The playbook calls five systems and the queue is slower than it was last month. A playbook calls five systems 
- GCP-SOE-d5s3: The team wants to know what the response team does by hand every single week. A team wants to find the gaps in
- GCP-SOE-d5s3: The playbook disables a key and the analyst only finds out from the estate. A playbook disables a key and then
- GCP-SOE-d5s3: The decision about the account is the one the team does not want to automate. A team writes a playbook and lea
- GCP-SOE-d5s3: A new system was added to the playbook last month and the response got slower. A team is told that its playboo
- GCP-SOE-d5s3: The second case type has one more decision in the middle of the response. A team has a playbook that works for
- GCP-SOE-d5s3: The team is writing the playbook and the analyst has challenged one of the steps. A team is asked to justify a
- GCP-SOE-d5s4: The team is short of people and the cases are waiting to be picked up. A response team has no rule about which
- GCP-SOE-d5s4: The engineer on call is waiting for the information to make the change. A case needs a change to a production 
- GCP-SOE-d5s4: The team is reviewing the response and the numbers do not explain the delay. A team measures the number of han
- GCP-SOE-d5s4: The engineers keep sending the same cases back to the response team. A team finds that a third of the cases co
- GCP-SOE-d5s4: The team is writing the rule and it has to be applied by whoever is on shift at three in the morning. A team i
- GCP-SOE-d5s4: The queue has not moved at all since the two new analysts started work on it. A team has more cases than it ca
- GCP-SOE-d5s4: The case has just moved from containment into the next stage of the response. A team is asked what a case shou
- GCP-SOE-d5s4: The credential has been disabled and the case is moving on to the next stage. A team is at the containment sta
- GCP-SOE-d5s4: The team has reviewed the cases and the numbers show where the time is going. A team reviews the hand-offs and
- GCP-SOE-d6s1: The report goes to the board and the reader is asking a question about the estate. A team reports the number o
- GCP-SOE-d6s1: The team has built its first dashboard and a colleague is reviewing it. A team has a measure for the number of
- GCP-SOE-d6s1: The lead is preparing the pack for the quarterly board meeting. A security lead wants one number for the board
- GCP-SOE-d6s1: The numbers are in the report and the estate changed in the middle of the year. A team reports the share of th
- GCP-SOE-d6s1: The team has four numbers and a colleague says one of them is not worth the space. A team has four numbers on 
- GCP-SOE-d6s1: A team is asked for the key performance indicators of its security operation and comes back with a list of twe
- GCP-SOE-d6s2: The weekly view and the quarterly report are the same dashboard today, and the two readers are not. A team has
- GCP-SOE-d6s2: The response lead wants one view that answers a question about the playbooks. A team is deciding where to buil
- GCP-SOE-d6s2: The quarterly report is ready and the board meeting is on Friday. A team puts the number of rules, the number 
- GCP-SOE-d6s2: The report was built by taking copies of the console, and it has to be handed over. A team has built a quarter
- GCP-SOE-d6s2: The board wants the numbers and the team is arguing about the tool to build it in. A team is choosing the tool
- GCP-SOE-d6s2: The team has two views already and the response lead has asked for a third. A team has the weekly view and the
- GCP-SOE-d6s3: The platform team is looking at the numbers on the morning of the change. A platform team sees the number of a
- GCP-SOE-d6s3: The source produces thousands of records a day and the team has just set the alert. A team sets an alert on th
- GCP-SOE-d6s3: The on-call engineer receives the messages and a reviewer is looking at the configuration. A team configures a
- GCP-SOE-d6s3: The ingestion of one of the estate sources has changed and nobody has noticed. A source in the estate changes 
- GCP-SOE-d6s3: The team has configured everything it knows about and is asking what is left. A team asks what silent source d
- GCP-SOE-d6s3: The team is building the health dashboard for the platform and has to choose the measures. A team is asked whi

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
