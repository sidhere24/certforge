# ISC2-CC — Certified in Cybersecurity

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

- **Exam code:** ISC2-CC
- **Course slug:** isc2-cc
- **Examining body:** ISC2
- **The bank has 175 questions. The floor is 300, so it needs 125 more — this round should bring 40.**

## The published blueprint

Security Principles (24%)
Security Governance (17.3%)
Identity And Access Management (IAM) Concepts (20%)
Networking and Cloud Security Concepts (21.3%)
Security Operations and Incident Response (17.3%)

## Where the facts come from

- the examination page: https://www.isc2.org/certifications/cc/cc-exam-outline

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- ISC2-CC-d1s1 — 1.1 The security properties and the AAA model   (domain: Domain 1: Security Principles (24%); 15 questions already)
- ISC2-CC-d1s2 — 1.2 Risk management concepts and governance   (domain: Domain 1: Security Principles (24%); 14 questions already)
- ISC2-CC-d1s3 — 1.4 Cybersecurity controls and professional conduct   (domain: Domain 1: Security Principles (24%); 14 questions already)
- ISC2-CC-d2s1 — 2.1 Planning governance, risk and compliance   (domain: Domain 2: Security Governance (17.3%); 10 questions already)
- ISC2-CC-d2s2 — 2.2 Redundancy, business continuity and disaster recovery   (domain: Domain 2: Security Governance (17.3%); 10 questions already)
- ISC2-CC-d2s3 — 2.3 Security awareness and 2.4 Measuring effectiveness   (domain: Domain 2: Security Governance (17.3%); 10 questions already)
- ISC2-CC-d3s1 — 3.1 The identity life cycle: joiner, mover, leaver   (domain: Domain 3: Identity And Access Management (IAM) Concepts (20%); 12 questions already)
- ISC2-CC-d3s2 — 3.1 Reviews, deprovisioning and the tools that support them   (domain: Domain 3: Identity And Access Management (IAM) Concepts (20%); 12 questions already)
- ISC2-CC-d3s3 — 3.2 Least privilege, separation of duties and access control models   (domain: Domain 3: Identity And Access Management (IAM) Concepts (20%); 11 questions already)
- ISC2-CC-d4s1 — 4.1 Network security fundamentals   (domain: Domain 4: Networking and Cloud Security Concepts (21.3%); 12 questions already)
- ISC2-CC-d4s2 — 4.2 Network security architecture   (domain: Domain 4: Networking and Cloud Security Concepts (21.3%); 14 questions already)
- ISC2-CC-d4s3 — 4.3 Cloud security concepts   (domain: Domain 4: Networking and Cloud Security Concepts (21.3%); 11 questions already)
- ISC2-CC-d5s1 — 5.1 Data security: classification, handling and encryption   (domain: Domain 5: Security Operations and Incident Response (17.3%); 10 questions already)
- ISC2-CC-d5s2 — 5.2 Security operations and incident response   (domain: Domain 5: Security Operations and Incident Response (17.3%); 10 questions already)
- ISC2-CC-d5s3 — 5.4 Asset protection and 5.5 Security testing   (domain: Domain 5: Security Operations and Incident Response (17.3%); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- ISC2-CC-d1s1: Harrow Lane Clinic stores patient records on a shared file server. A contractor was given the receptionist's l
- ISC2-CC-d1s1: Northgate Water runs a pumping station whose controller accepts commands over a radio link. The supplier's eng
- ISC2-CC-d1s1: Cedar Ridge Credit Union opens a new account over the phone. The agent verifies the caller, then checks which 
- ISC2-CC-d1s1: Marbury Museum's visitor system issues a badge that logs each gallery the visitor walks through. If the badge 
- ISC2-CC-d1s1: A regional health provider must decide whether a new scheduling tool needs the same protection as the clinical
- ISC2-CC-d1s1: The security team at Norbury Hospital reviews the record system and two analysts disagree about which protecti
- ISC2-CC-d1s1: Fenwick Print Works replaced a paper job sheet with a tablet application that the press operator signs on. The
- ISC2-CC-d1s1: Kelsall Foods runs its allergen labels from a central database that every kitchen tablet reads. A tablet that 
- ISC2-CC-d1s1: Ashcombe Legal requires a second factor from staff who sign a client settlement, because a stolen password has
- ISC2-CC-d1s1: Trentham Council publishes its committee agendas online, and the minutes are edited for names before publicati
- ISC2-CC-d1s1: A help desk at Solent Rail is asked to reset a password for a caller who fails verification. The desk issues a
- ISC2-CC-d1s1: Bramley Analytics keeps customer contact records for a retention period set by its customer contract, then del
- ISC2-CC-d1s1: Two colleagues at Peverell Foods argue about which property a chilled cabinet failure breaches, and the operat
- ISC2-CC-d1s1: Ashfield Council's record system refuses a request that the user's rights do not cover, and it records the req
- ISC2-CC-d1s1: A payroll provider notices that one employee's overtime record was altered after approval, and the change is v
- ISC2-CC-d1s2: Silvermoor Retail's board will accept some online fraud loss to keep the shop open, but it will not accept any
- ISC2-CC-d1s2: A courier's van was broken into over the weekend and the day's parcels were taken. The weakness was the unalar
- ISC2-CC-d1s2: Delwyn Coaches plans a new app that would let drivers message customers directly, and the risk team says drive
- ISC2-CC-d1s2: The governance group at Norbury Council reviews two documents and asks which one an auditor would treat as a f
- ISC2-CC-d1s2: Northmoor Council's risk team has finished scoring a new supplier and now needs to decide what to do about the
- ISC2-CC-d1s2: A national regulator requires financial firms to keep customer records for seven years, and it allows no flexi
- ISC2-CC-d1s2: Hesley Utilities adopted a published set of controls for configuring servers and records its use in the writte
- ISC2-CC-d1s2: Calder Insurance says the risk from its new claims system is acceptable because it has a good record of servic
- ISC2-CC-d1s2: The risk team at Winterholt Energy meets to review the register and to report the current position to the peop
- ISC2-CC-d1s2: Brookfield Care runs a fire drill at one of its care homes twice a year, and publishes the result in the board
- ISC2-CC-d1s2: Wexford Marine's written policy says access reviews happen every quarter for every system, and a document belo
- ISC2-CC-d1s2: Fennimore Water finds that a new treatment plant control was designed, funded and installed at the plant, but 
- ISC2-CC-d1s2: The governance lead at Ridgeway Group asks which documents in the library an auditor could fail the organisati
- ISC2-CC-d1s2: Lowell Freight has not lost customer data in five years and concludes that the risk of a breach is low, and th
- ISC2-CC-d1s3: Eastmoor Academy's board asks how pupil records are protected. The answer lists a lock on the server room, an 
- ISC2-CC-d1s3: Tavistock Logistics paid a supplier twice for one invoice, and a monthly report showed the duplicate only afte
- ISC2-CC-d1s3: A supplier offers Northvale Glass a contract that needs signing today to hold the price. The lead buyer has no
- ISC2-CC-d1s3: The compliance team at Harrowby Group explains the code of ethics to every new hire who joins the business eac
- ISC2-CC-d1s3: Redhill Energy's control room records every operator action and retains it for review, but a control officer w
- ISC2-CC-d1s3: Calder Bank finds that staff knew the password policy but ignored it anyway, and the training records show the
- ISC2-CC-d1s3: Merrowdale Council's rule that only two named people may hold the key to the records room is written in a proc
- ISC2-CC-d1s3: A candidate for a security post asks which parts of the professional code of conduct apply to her before she a
- ISC2-CC-d1s3: A security analyst at Havelock Rail notices a colleague reporting a weakness to the regulator before the inter
- ISC2-CC-d1s3: Pemberton Foods reviews its controls each quarter across the whole site, and the report records what the revie
- ISC2-CC-d1s3: The security manager at Alderney Foods lists the controls in her quarterly report, and two of them need naming
- ISC2-CC-d1s3: A new analyst at Winterbourne Group is qualified in general IT but has not worked with the payment system the 
- ISC2-CC-d1s3: Fenmoor Clinic keeps the device that controls the drug cupboard in a locked cabinet, and the key is held by th
- ISC2-CC-d1s3: A manager asks an officer to explain the two duties ISC2 pairs with professional conduct in its published code
- ISC2-CC-d2s1: Ravenscourt Housing has to show a regulator that its gas safety inspections are done on time and recorded. The
- ISC2-CC-d2s1: An auditor asks which control satisfies a requirement in the housing association's chosen framework, and the c
- ISC2-CC-d2s1: Marbury Estates reviews its gas safety control each quarter, and the person who performs the inspections also 
- ISC2-CC-d2s1: Northmoor Council's governance team decides to adopt a published framework and asks what that gives the counci
- ISC2-CC-d2s1: The risk committee at Halliwell Group reviews the register and finds a control that has not been tested for a 
- ISC2-CC-d2s1: The governance lead at Penholme Trust explains the three parts of GRC and what each contributes to the board, 
- ISC2-CC-d2s1: Thornbury Council's audit found that a control has no owner in the register, and nobody can say who decides wh
- ISC2-CC-d2s1: Penrose Care has its policy documents in a shared drive, its risk register in a spreadsheet and its audit evid
- ISC2-CC-d2s1: The risk team at Calverton Foods re-scores a risk after a control has been in place for six months and the sco
- ISC2-CC-d2s1: The board at Ravenscourt Housing asks how the three parts of GRC work together in practice, and the compliance
- ISC2-CC-d2s2: Woodmere Logistics keeps a second order server in the same warehouse as the first, with automatic failover bet
- ISC2-CC-d2s2: A business impact analysis at Norbury Foods finds that the delivery routing system supports every order the co
- ISC2-CC-d2s2: After a supplier failure, the business impact analysis was never run, so nobody can say how long the key proce
- ISC2-CC-d2s2: Kelston Bank decides that its payment service must be back within two hours of a disruption and that no more t
- ISC2-CC-d2s2: The board at Kelsall Utilities asks the difference between business continuity and disaster recovery after a s
- ISC2-CC-d2s2: Calverton Ports runs a discussion-based test of its disruption plan, with the operations team in a room workin
- ISC2-CC-d2s2: Ravensworth Insurance replaces its recovery point objective with a much tighter one after a near miss on the c
- ISC2-CC-d2s2: Hollowfield Water's telemetry service has no duplicate and no alternative feed at all. The service manager ask
- ISC2-CC-d2s2: The operations lead at Stonemere Depot asks why the old primary server is still kept in service after a clean 
- ISC2-CC-d2s2: The continuity plan at Woodmere Logistics has to cover both the technical design and the business side of it, 
- ISC2-CC-d2s3: Larkhill Foods shows the board three numbers each quarter: training completion, credential resets after a simu
- ISC2-CC-d2s3: A board member asks why the security team reports the number of accounts that have not been reviewed for a yea
- ISC2-CC-d2s3: Staff at Wrenfield Council are told that reporting a mistake will lead to a formal review. As a result, few mi
- ISC2-CC-d2s3: The security lead at Wrenfield Council explains to the board how the culture around reporting changes the cont
- ISC2-CC-d2s3: A message reaches the finance team at Eversleigh Motors asking for a password reset before the end of the day,
- ISC2-CC-d2s3: The board at Larkhill Foods asks which of the numbers in the security pack are worth the officers' time at eac
- ISC2-CC-d2s3: Kelsall Utilities reports the average power restoration time each month to the executive team, next to the num
- ISC2-CC-d2s3: The awareness team at Fenmoor Clinic lists what its new starter course should say about passwords and second f
- ISC2-CC-d2s3: The board at Marlow Institute asks how it should tell a dashboard from a report, because the two are being use
- ISC2-CC-d2s3: The awareness lead at Colbourne Group wants to write the social engineering section of the new staff course fo
- ISC2-CC-d3s1: Wrenfield Council hires a new planning officer and the IT team has to give the new starter access to the plann
- ISC2-CC-d3s1: The IT team at Marbury Estates discovers that a student account still has the rights of a former tutor who lef
- ISC2-CC-d3s1: Hollowfield Water gives every engineer access to the pump station control system on their first day, and takes
- ISC2-CC-d3s1: A project finishes at Colbourne Group and the account used by the reporting system is left switched on because
- ISC2-CC-d3s1: The payroll system at Ravensworth Insurance is fed by a file from the human resources system every night. Whic
- ISC2-CC-d3s1: The new identity team at Havelock Group is asked to describe the identity life cycle to the audit committee be
- ISC2-CC-d3s1: Kelsall Utilities moves a technician from the night shift to the day shift. The same person keeps the same bad
- ISC2-CC-d3s1: The identity team at Westcliff Utilities has to explain to the board why it introduced roles rather than keepi
- ISC2-CC-d3s1: The facilities team at Northgate Works issues badge access to the control room. A contractor's badge is switch
- ISC2-CC-d3s1: An auditor at Barrowford Council asks how many accounts exist that no longer match any role the council define
- ISC2-CC-d3s1: The security lead at Norbury Group asks the audit committee how machine accounts are governed, since nobody jo
- ISC2-CC-d3s1: Fenwick Print Works moves its staff directory from a spreadsheet to a central identity service that the whole 
- ISC2-CC-d3s2: Pemberton Foods runs a quarterly access review and the managers confirm every line without reading the list at
- ISC2-CC-d3s2: A leaver at Westcliff Utilities keeps access to the maintenance system for six weeks after leaving the company
- ISC2-CC-d3s2: The review team at Calverton Foods finds that a group called finance-admins still exists in the directory. Nob
- ISC2-CC-d3s2: The audit committee at Ravensea Group asks the identity lead what an access review is supposed to deliver to i
- ISC2-CC-d3s2: A new joiner at Thistledown asks which of the tools around identity management does what, and the team writes 
- ISC2-CC-d3s2: An engineer at Wrenfield Council asks for a bundle of access that was approved for a role last year by the boa
- ISC2-CC-d3s2: The leaver workflow at Woodmere Logistics closes an account in eleven of the twelve connected systems, and one
- ISC2-CC-d3s2: The leaver process at Northgate Works is being rewritten, and the manager asks what it has to cover to be cons
- ISC2-CC-d3s2: A reviewer at Ingleby Foods notices that the person who approves access for the finance team is himself in the
- ISC2-CC-d3s2: The identity programme at Ravensworth Insurance has made one change that removed most of the manual work from 
- ISC2-CC-d3s2: The service desk at Marlow Institute is asked to explain to new staff what single sign-on does for them in pra
- ISC2-CC-d3s2: The audit at Ravensworth Group finds that the review of the privileged accounts was done by the person who hol
- ISC2-CC-d3s3: Ravensworth Insurance requires in its written policy that the officer who assesses a claim cannot also release
- ISC2-CC-d3s3: The payment officer at Colbourne Group can release a payment of any value, which is more than the job requires
- ISC2-CC-d3s3: A defence supplier classifies its documents and the system compares the clearance of the requester with the cl
- ISC2-CC-d3s3: The audit manager at Fielding Group explains the two principles behind the access rules to a new line manager.
- ISC2-CC-d3s3: At Marlow Institute the rules library is read by staff in the library, and the librarian decides who else may 
- ISC2-CC-d3s3: The system at Kelsall Utilities releases a payment only when the request comes from the office network during 
- ISC2-CC-d3s3: An analyst at Westcliff Utilities can open the claims system and see every claim in it, although her job only 
- ISC2-CC-d3s3: The design review at Glenmorris asks which access control model fits each of the three systems the council now
- ISC2-CC-d3s3: Over four years, an engineer's account at Fernhill Depot has quietly accumulated the rights of every depot she
- ISC2-CC-d3s3: A consultant reviews the payment controls at Norbury Group and asks why the requester and the approver must be
- ISC2-CC-d3s3: The directory team at Holbeck Hospital explains what the access control list on each record actually controls 
- ISC2-CC-d4s1: Greymoor Logistics runs a warehouse where handheld scanners and office staff share one network, and the securi
- ISC2-CC-d4s1: A technician at Halden Works needs the console of a conveyor controller that is normally unreachable from the 
- ISC2-CC-d4s1: The network team at Norbridge Foods replaces a packet filter with a stateful firewall after an incident on the
- ISC2-CC-d4s1: The network team at Cranleigh Park explains the tunnel that carries the traffic between the two sites to the b
- ISC2-CC-d4s1: The support team at Wrenford Group can reach the plateaus of a wireless network from the car park, and a staff
- ISC2-CC-d4s1: The engineer at Marlow Institute is told that the new addressing scheme uses one hundred and twenty-eight bit 
- ISC2-CC-d4s1: An engineer at Coldbeck Quarry reports that a server is reachable but that a service on it will not answer whe
- ISC2-CC-d4s1: The network architect at Dalbeattie House is asked to explain both the address families and the layered models
- ISC2-CC-d4s1: The security officer at Keswick Retail writes a rule that permits the web traffic on its standard port and blo
- ISC2-CC-d4s1: A supplier at Colbourne Group asks for the office wireless password so that its engineers can test a printer. 
- ISC2-CC-d4s1: The engineer at Rosslare Works says the traffic between two sites is encrypted but that the users can still re
- ISC2-CC-d4s1: The security officer at Harrowden explains the controls that apply to the sensors and controllers on the plant
- ISC2-CC-d4s2: Thornbury Group's servers all sit on one flat network, so a compromised web server can reach the finance datab
- ISC2-CC-d4s2: The security architect at Colbourne Group proposes two firewalls of the same model, from the same supplier, on
- ISC2-CC-d4s2: A request from a laptop inside the Thornhill Data Centre reaches a database server without any check of the us
- ISC2-CC-d4s2: The design review at Thornhill Data Centre is deciding how the new data centre will be segmented. The review o
- ISC2-CC-d4s2: The operations team at Keswick Retail notes that most of the traffic on its data centre network is between int
- ISC2-CC-d4s2: The security lead at Westmere Park explains the zero trust model to the operations team before the redesign be
- ISC2-CC-d4s2: The architect at Ravensworth Group is asked to explain what the old perimeter model assumed about trust. Which
- ISC2-CC-d4s2: A virtual local area network at Cawthorne Industries separates two groups of devices that share the same switc
- ISC2-CC-d4s2: The security team at Woodbine Court reviews a design that places the customer database, the staff payroll syst
- ISC2-CC-d4s2: The auditor at Caerphilly Services asks the security lead to explain what defence in depth means in practice. 
- ISC2-CC-d4s2: The security lead at Marfleet Utilities asks why the design must assume an attacker is already inside the netw
- ISC2-CC-d4s2: The platform team at Oldbury Street asks why the new design isolates each workload rather than grouping them. 
- ISC2-CC-d4s2: The security officer at Oakmere Park writes a rule that the customer database may only be reached by the finan
- ISC2-CC-d4s2: The engineer at Larkfield has been told that the internal systems may talk to each other without any check, an
- ISC2-CC-d4s3: Northgate Foods finds that a cloud storage bucket it configured is readable by anyone on the internet. Which s
- ISC2-CC-d4s3: A hospital at Melbury Park uses software as a service for its patient booking and runs its own operating syste
- ISC2-CC-d4s3: The new cloud manager at Brookvale Park is asked to explain the characteristics of the service to the finance 
- ISC2-CC-d4s3: The architect at Ravensborne Group is asked why the customer has to satisfy itself about isolation between ten
- ISC2-CC-d4s3: The cloud architect at Sennick Park explains the deployment models to the customers who will share the platfor
- ISC2-CC-d4s3: The team at Coleridge Works runs a platform as a service environment and asks who has to patch the operating s
- ISC2-CC-d4s3: A charity at Yewbridge Hall runs its membership system in a public cloud and its donor database on its own ser
- ISC2-CC-d4s3: The compliance lead at Brackley Foods writes the responsibility split into the contract for a new cloud servic
- ISC2-CC-d4s3: The board at Marlingford asks why the security team has to keep checking its own cloud configuration when the 
- ISC2-CC-d4s3: A school at Windermere uses a community cloud provided by its local authority group for the pupil records. Whi
- ISC2-CC-d4s3: The procurement team at Lindholme compares three quotes, each on a different service model. The review of the 
- ISC2-CC-d5s1: Larkhill Assurance sends masked claim records to its analytics team so that the modelling can be done. What is
- ISC2-CC-d5s1: The team at Harrowgate Stores has to prove that a file of customer records has not been altered since it was w
- ISC2-CC-d5s1: Brackley Foods encrypts its sales reports with one shared key held by the finance system, and sends the key to
- ISC2-CC-d5s1: The archive at Ravensmere Library must keep its sealed donor records unreadable for thirty years, and the arch
- ISC2-CC-d5s1: The data protection officer at Warkham Hill is writing the handling standard for the new claims system, and th
- ISC2-CC-d5s1: The security officer at Orford Park writes a rule that a record cannot leave the data warehouse unless its lab
- ISC2-CC-d5s1: The records at Kelbrook Institute are classified at intake, but the labels are written in a spreadsheet on the
- ISC2-CC-d5s1: Two managers at Stonebridge Group disagree about the key for a large encrypted archive: one says use symmetric
- ISC2-CC-d5s1: The architects at Tresham Green have to choose between the four cryptographic tools for a new customer portal,
- ISC2-CC-d5s1: The data officer at Westcliff Analytics has to release a set of test data to a supplier, and the records must 
- ISC2-CC-d5s2: The analyst at Tarnbridge Energy finds that the firewall logs record which address talked to which address, bu
- ISC2-CC-d5s2: The team at Highfell Group is told that the criminals behind the campaign are after the customer database rath
- ISC2-CC-d5s2: The security manager at Pentreath asks what the tactical level of threat intelligence actually gives the team 
- ISC2-CC-d5s2: The incident response plan at Cardew Mill names the incident manager, the communications lead and the technica
- ISC2-CC-d5s2: The business continuity lead at Morvale Park is setting the exercise programme for the year, and the board wan
- ISC2-CC-d5s2: The security team at Mirehouse Park has been given a list of the techniques used in a campaign against firms i
- ISC2-CC-d5s2: The on-call analyst at Llanrhos finds a burst of failed logons for one account followed by a successful one fr
- ISC2-CC-d5s2: The board at Cranborne Mills is shown the results of an incident exercise and asks what changed as a result. W
- ISC2-CC-d5s2: The on-call team at Kestrel Reach has rewritten the way alerts are worked, and the analyst handbook has to exp
- ISC2-CC-d5s2: The security team at Bexhill Court keeps a framework that arranges the techniques an adversary uses into tacti
- ISC2-CC-d5s3: The audit at Thornleigh Works finds a controller that reached the end of its supported life two years ago and 
- ISC2-CC-d5s3: The team at Ravensworth Park runs an adversarial exercise and the findings sit in a report that nobody has act
- ISC2-CC-d5s3: The engineering group at Pellow Bight has to decide what testing each release goes through, and the release st
- ISC2-CC-d5s3: The security team at Lowgill Court runs a change to a server configuration without recording it, and later can
- ISC2-CC-d5s3: A delivery driver at Melbeck Wharf is let into a secure area by a member of staff who holds the door. Which te
- ISC2-CC-d5s3: The asset register at Warkworth Fields shows a print server that was decommissioned in March and has no owner 
- ISC2-CC-d5s3: The infrastructure team at Harrowden Vale has been asked why the last audit could not show what had changed on
- ISC2-CC-d5s3: The team at Cranmore Heath wants to find out what an attacker would do with the access the front desk has. Whi
- ISC2-CC-d5s3: The developer at Bellhaven Green asks when the security team should be involved in a new booking service. Whic
- ISC2-CC-d5s3: The security team at Marlepool House runs a phishing exercise and three members of staff hand over their detai

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
