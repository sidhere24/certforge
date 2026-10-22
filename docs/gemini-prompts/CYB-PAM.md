# CYB-PAM — CyberArk Defender - Privileged Access Manager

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

- **Exam code:** CYB-PAM
- **Course slug:** cyberark-defender-privileged-access-manager
- **Examining body:** CyberArk
- **The bank has 166 questions. The floor is 300, so it needs 134 more — this round should bring 40.**

## The published blueprint

Introduction to privileged access management and defense in depth
CyberArk PAM architecture
PAM components: authentication, authorization and auditing
PAM deployment strategies and best practices
Safe management
Account management
Password management
Session management

## Where the facts come from

- the examination page: https://training.cyberark.com/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CYB-PAM-d1s1 — 1.1 What privileged access is and what PAM changes   (domain: Introduction to privileged access management and defense in depth; 11 questions already)
- CYB-PAM-d1s2 — 1.2 Defense in depth: securing the PAM platform itself   (domain: Introduction to privileged access management and defense in depth; 10 questions already)
- CYB-PAM-d2s1 — 2.1 The storage engine, the interfaces and the security layers   (domain: CyberArk PAM architecture; 10 questions already)
- CYB-PAM-d2s2 — 2.2 Connectors, the session path and deployment topologies   (domain: CyberArk PAM architecture; 10 questions already)
- CYB-PAM-d3s1 — 3.1 Authentication: proving identity to the platform   (domain: PAM components: authentication, authorization and auditing; 9 questions already)
- CYB-PAM-d3s2 — 3.2 Authorization: Safe membership and the Master Policy   (domain: PAM components: authentication, authorization and auditing; 8 questions already)
- CYB-PAM-d3s3 — 3.3 The audit trail: what is recorded and where to find it   (domain: PAM components: authentication, authorization and auditing; 6 questions already)
- CYB-PAM-d4s1 — 4.1 Choosing a deployment strategy   (domain: PAM deployment strategies and best practices; 10 questions already)
- CYB-PAM-d4s2 — 4.2 Hardening the deployment and running it safely   (domain: PAM deployment strategies and best practices; 9 questions already)
- CYB-PAM-d5s1 — 5.1 Safes and Safe members   (domain: Safe management; 10 questions already)
- CYB-PAM-d5s2 — 5.2 Narrowing access: object level access control and recording Safes   (domain: Safe management; 9 questions already)
- CYB-PAM-d6s1 — 6.1 Accounts, platforms and the ways they are added   (domain: Account management; 11 questions already)
- CYB-PAM-d6s2 — 6.2 Onboarding: discovery, rules and the account life cycle   (domain: Account management; 10 questions already)
- CYB-PAM-d7s1 — 7.1 Automatic password management with the Central Policy Manager   (domain: Password management; 7 questions already)
- CYB-PAM-d7s2 — 7.2 Reconciliation and verification   (domain: Password management; 7 questions already)
- CYB-PAM-d7s3 — 7.3 Manual password operations: check-out, check-in and one-time passwords   (domain: Password management; 7 questions already)
- CYB-PAM-d8s1 — 8.1 Connecting through the Privileged Session Manager   (domain: Session management; 12 questions already)
- CYB-PAM-d8s2 — 8.2 Recording, monitoring and auditing sessions   (domain: Session management; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CYB-PAM-d1s1: Northwind Logistics keeps its domain administrator passwords in a shared spreadsheet that three on-call engine
- CYB-PAM-d1s1: A bank's PAM inventory must list the privileged identities that its new deployment will manage. The platform h
- CYB-PAM-d1s1: Contoso is replacing a home-grown password vault and the architect is describing the products to the board. Th
- CYB-PAM-d1s1: Lakeside Utilities wants to understand what Vaulting Technology actually changes in the design of a PAM platfo
- CYB-PAM-d1s1: A regional hospital must let an outside radiology vendor reach its PACS server for maintenance, but the vendor
- CYB-PAM-d1s1: Fabrikam University gives students access to the laboratory booking system but not to the backup server that h
- CYB-PAM-d1s1: Arecadia Group is building its first CyberArk PAM deployment and the exam sponsor asks about the certification
- CYB-PAM-d1s1: CyberArk's catalogue says the Defender-PAM exam has recently changed shape. The study plan has to fit into the
- CYB-PAM-d1s1: Northwind Logistics is mapping its PAM products and the architect asks which pairing matches CyberArk's own ar
- CYB-PAM-d1s1: An auditor asks a CyberArk administrator to confirm the responsibilities of the Vault in a self-hosted deploym
- CYB-PAM-d1s1: A manufacturer's security lead is building a study plan for the team and wants to know how the Sentry material
- CYB-PAM-d1s2: A bank's Digital Vault server was joined to the corporate domain by a well-meaning engineer. The board wants t
- CYB-PAM-d1s2: Contoso is building its hardening checklist for the Digital Vault server. The estate spans four data centres a
- CYB-PAM-d1s2: A retail group's security team has to justify multifactor authentication for every PAM user and administrator.
- CYB-PAM-d1s2: A consultancy must decide how it will protect the PVWA, CPM and PSM hosts that run a customer's PAM platform. 
- CYB-PAM-d1s2: Aurora Freight holds the two encryption keys that protect its Vault data and has asked which key does what. Th
- CYB-PAM-d1s2: A regulated insurer reviews the protocols in use between its PAM components and its directory. The security te
- CYB-PAM-d1s2: An on-premises customer asks whether the Digital Vault can run as a virtual machine on the hypervisor the rest
- CYB-PAM-d1s2: A utility wants its PAM administrators isolated and monitored in the same way as its production engineers. The
- CYB-PAM-d1s2: A hospital's security operations team wants to spot a password-spraying attempt against the PAM platform early
- CYB-PAM-d1s2: Lakeside Utilities is writing its recovery plan for the PAM platform and asks where the out-of-band credential
- CYB-PAM-d2s1: A regional bank's architect is drawing the CyberArk PAM architecture and asks a junior engineer which half of 
- CYB-PAM-d2s1: A security auditor at Globex asks how many routes exist into the privileged credential store. The estate mixes
- CYB-PAM-d2s1: Contoso's service desk team wants a single place to request and use privileged passwords, with a dashboard sho
- CYB-PAM-d2s1: A new administrator at Northwind Logistics installs the PrivateArk client on a laptop and it will not reach th
- CYB-PAM-d2s1: An administrator at Fabrikam wants to script a routine change across many Safes and asks whether the command l
- CYB-PAM-d2s1: An insurer is reviewing the security layers CyberArk stacks around the privileged data it stores. A failover t
- CYB-PAM-d2s1: A manufacturer wants the Vault to survive a server failure and asks what CyberArk offers beyond a single insta
- CYB-PAM-d2s1: A reviewer asks why CyberArk insists that the Vault runs on a dedicated computer rather than sharing one with 
- CYB-PAM-d2s1: A university lets students run a package install as an administrator without handing them the administrator cr
- CYB-PAM-d2s1: An energy company wants its privileged sessions to be recorded and stored so that auditors can replay them lat
- CYB-PAM-d2s2: A university traces what happens after a user clicks connect in the portal. An integration with the ticketing 
- CYB-PAM-d2s2: A bank's firewalls do not carry port 3389, and remote contractors must still reach a target through PSM. The t
- CYB-PAM-d2s2: A retail group wants to add a connector for a target platform that CyberArk does not ship out of the box. The 
- CYB-PAM-d2s2: An insurance group runs CPMs in two data centres but keeps a single Vault for both. The platform is being rebu
- CYB-PAM-d2s2: A university lets staff connect to UNIX servers without ever seeing the SSH key, and wants the session evidenc
- CYB-PAM-d2s2: A hospital is planning its first Privilege Cloud deployment and asks which components run inside the customer'
- CYB-PAM-d2s2: A retailer's primary Vault has failed and the business needs the privileged accounts back within the hour. The
- CYB-PAM-d2s2: An oil company wants to detect an unusual privileged session and have the platform react while it is still run
- CYB-PAM-d2s2: A university is planning capacity for its PAM estate and asks how CyberArk supports more than one instance of 
- CYB-PAM-d2s2: A government agency's auditors ask where the record of every privileged session ends up so that they can repla
- CYB-PAM-d3s1: A hospital is choosing how staff will prove their identity to the CyberArk platform. The portal is used by twe
- CYB-PAM-d3s1: Contoso's users reach the platform through a corporate single sign-on, and the auditor wants a second proof of
- CYB-PAM-d3s1: An administrator has enabled LDAP on the corporate directory and expects it to appear as a sign-in option in t
- CYB-PAM-d3s1: A finance group is documenting which authentication methods each CyberArk component offers. The portal is used
- CYB-PAM-d3s1: Northwind Logistics wants its engineers to sign in to the portal with their Windows identity and has deployed 
- CYB-PAM-d3s1: A university's security lead asks what actually happens when a second authentication layer is switched on for 
- CYB-PAM-d3s1: An administrator is choosing which methods can act as the primary layer when a second authentication layer is 
- CYB-PAM-d3s1: A university's staff sign in to CyberArk Identity successfully, but one of them still cannot open the Privileg
- CYB-PAM-d3s1: A bank's architect is documenting CyberArk Identity and wants to record the access control mechanisms it uses.
- CYB-PAM-d3s2: A university has just installed CyberArk PAM and wants to know which Master Policy rules are working before an
- CYB-PAM-d3s2: Aurora Freight wants to know which Master Policy rules need turning on before they go live. The service desk n
- CYB-PAM-d3s2: A bank's auditors object to dual control being off across the estate, but the helpdesk team needs it to stay o
- CYB-PAM-d3s2: A site administrator owns two Safes and asks to edit the Master Policy for the whole organisation. The portal 
- CYB-PAM-d3s2: Lakeside Utilities runs a Master Policy that has never been edited and asks how often passwords are changed by
- CYB-PAM-d3s2: A helpdesk analyst at Initech needs access to twelve server accounts at once and the approver can only confirm
- CYB-PAM-d3s2: Contoso's compliance team wants to tighten approvals on the most sensitive platform without changing the estat
- CYB-PAM-d3s2: An operations team wants to script a change to a Master Policy exception across forty platforms. The portal is
- CYB-PAM-d3s3: An auditor asks exactly what CyberArk records for a privileged session so that they can prove who went where. 
- CYB-PAM-d3s3: A university's compliance officer is asked which two pieces of information the platform records for every priv
- CYB-PAM-d3s3: A retailer wants to show, for one named contractor, every privileged account the contractor can actually reach
- CYB-PAM-d3s3: A bank's SIEM raises an alert about a privileged session and the analyst has only a session identifier. The es
- CYB-PAM-d3s3: A hospital runs the SaaS service and needs a ninety-day retention for its finance platform and seven days for 
- CYB-PAM-d3s3: An auditor asks which family of report to use to track password use across the estate for a regulatory review.
- CYB-PAM-d4s1: Aurora Freight is documenting the baseline topology for its self-hosted PAM platform and wants the exact set o
- CYB-PAM-d4s1: A retail group wants to automate its PAM deployment into Amazon Web Services rather than build servers by hand
- CYB-PAM-d4s1: Contoso's cloud team wants to automate the PAM deployment on both Amazon Web Services and Microsoft Azure. A t
- CYB-PAM-d4s1: A bank's engineers ask which half of the SaaS Privilege Cloud service they will actually be responsible for in
- CYB-PAM-d4s1: Lakeside Utilities runs three data centres that must all use the same set of privileged credentials. The upgra
- CYB-PAM-d4s1: A university is reviewing the failover design of its self-hosted platform and wants to be sure of what the sta
- CYB-PAM-d4s1: Fabrikam has deployed the SaaS service and wants session recording from day one, but automated password rotati
- CYB-PAM-d4s1: A growing insurer wants its staff to keep using one address for the portal and for privileged sessions while t
- CYB-PAM-d4s1: Northwind Logistics wants the SaaS service to reach its directory, its security log server and its remote acce
- CYB-PAM-d4s1: A hospital group has no on-premise data centre and a two-person IT team. The rollout has to fit inside a singl
- CYB-PAM-d4s2: A bank's PSM servers are all standalone workgroup machines with no group policy available. A third party will 
- CYB-PAM-d4s2: Aurora Freight upgrades its PAM platform and the security team notices the PSM servers have picked up default 
- CYB-PAM-d4s2: A retail group is hardening a PSM server and asks what the process is meant to achieve. The rollout has to fit
- CYB-PAM-d4s2: A hospital's PSM host still runs the print spooler, the diagnostic tracking service and the Maps Broker. The u
- CYB-PAM-d4s2: Contoso's architects are writing the protocol list for a new PAM estate and need the rule for each integration
- CYB-PAM-d4s2: A university's administrators need to reach the PVWA and CPM servers. The business case has to be justified to
- CYB-PAM-d4s2: Fabrikam's SIEM team wants to spot an attempt to guess a PAM password across many accounts. The rollout has to
- CYB-PAM-d4s2: A clinic has one Vault and one set of privileged credentials, and the auditors ask how the business would keep
- CYB-PAM-d4s2: Lakeside Utilities wants to know what the group policy hardening for the PVWA and CPM gives it that a one-off 
- CYB-PAM-d5s1: A charity's administrator wants to separate the Windows server accounts from the UNIX server accounts. The est
- CYB-PAM-d5s1: An administrator at Fabrikam needs to create a Safe and rename another one. The estate already holds two hundr
- CYB-PAM-d5s1: A university administrator opens the portal and finds the Safes page empty even though the estate has many Saf
- CYB-PAM-d5s1: Northwind Logistics is adding the estate's Unix administrators to a new Safe and needs to know the platform's 
- CYB-PAM-d5s1: A new Safe has been created for a set of switches and the administrator wants the Central Policy Manager to ow
- CYB-PAM-d5s1: An auditor at Lakeside Utilities asks about the Safes that CyberArk's platform creates by itself rather than a
- CYB-PAM-d5s1: A bank administrator wants to give one Safe member the right to view passwords in a Safe, and the member alrea
- CYB-PAM-d5s1: Fabrikam's administrator is checking which permissions count as the access permissions that let a member reach
- CYB-PAM-d5s1: A university's administrator wants to cap how much data the new Archive Safe may hold and asks what the platfo
- CYB-PAM-d5s1: Contoso's administrator wants to keep the history of password changes for the accounts in a Safe. The auditors
- CYB-PAM-d5s2: A hospital administrator is weighing whether to enable Object Level Access Control on a new production Safe an
- CYB-PAM-d5s2: A supplier's engineer needs one account from a Safe that holds forty production credentials. The platform has 
- CYB-PAM-d5s2: Aurora Freight's administrator has enabled Object Level Access Control and now wants to grant one engineer ret
- CYB-PAM-d5s2: An administrator wants to see, for every Safe member, the access control and permissions that apply across the
- CYB-PAM-d5s2: A university runs the SaaS service and wants recorded sessions to be kept for ninety days on one platform and 
- CYB-PAM-d5s2: Contoso has just created a dedicated retention Safe for its finance platform. A new department joins the estat
- CYB-PAM-d5s2: A charity's administrator needs to bring in engineers from an external directory as Safe members. The estate a
- CYB-PAM-d5s2: Fabrikam's auditors ask which Safes in the estate have been active, and the administrator pulls the Active and
- CYB-PAM-d5s2: Northwind Logistics' administrator wants to grant an engineer use and retrieve on one password and needs to se
- CYB-PAM-d6s1: A university's administrators are creating a Windows domain account object and need to know which properties a
- CYB-PAM-d6s1: Aurora Freight is building an inventory of account properties and wants to know which two of these are require
- CYB-PAM-d6s1: Contoso's administrator wants an account to be rotated automatically by the Central Policy Manager and needs t
- CYB-PAM-d6s1: A retail group's engineers use a shared password on a set of appliances and want the platform to manage them t
- CYB-PAM-d6s1: Lakeside Utilities' estate has a domain credential that is also used by a Windows service and an application p
- CYB-PAM-d6s1: A bank's administrator is bringing three hundred known accounts into the SaaS service during a migration from 
- CYB-PAM-d6s1: Fabrikam wants to scan its distributed network for privileged accounts and has asked where the scanning compon
- CYB-PAM-d6s1: A university's support desk is asking why a technician cannot retrieve a password without first giving a reaso
- CYB-PAM-d6s1: Northwind Logistics needs a Windows domain account to be usable only against a named list of servers. Two of t
- CYB-PAM-d6s1: A university's engineers want several appliances that share one secret to be rotated as a single unit. The mig
- CYB-PAM-d6s1: Aurora Freight's engineers rotate a shared appliance password and the group is far slower than expected. Two o
- CYB-PAM-d6s2: A university has discovered several hundred accounts and wants to work through them efficiently. Two of the pl
- CYB-PAM-d6s2: Contoso's administrator is asked to onboard accounts discovered on the estate. The estate already holds severa
- CYB-PAM-d6s2: A bank's onboarding rules were written by three different administrators over a year. The accounts are used by
- CYB-PAM-d6s2: Lakeside Utilities is creating an onboarding rule and the wizard stops at the scope step. The estate already h
- CYB-PAM-d6s2: Fabrikam's new onboarding rule covers the payment platform, and a week later the accounts are in the Vault but
- CYB-PAM-d6s2: A retail group's overnight scan found twelve accounts that no onboarding rule covers. The estate already holds
- CYB-PAM-d6s2: Contoso's administrator is building an onboarding rule and wants to know which filters can narrow it. Two of t
- CYB-PAM-d6s2: Aurora Freight's administrator selects twenty discovered accounts and clicks Onboard, but the action is reject
- CYB-PAM-d6s2: Northwind Logistics' scan finds a new dependency on an account that is already managed in the Vault. Two of th
- CYB-PAM-d6s2: A university onboards several UNIX accounts that share one SSH key. The estate already holds several hundred p
- CYB-PAM-d7s1: Aurora Freight wants the platform to rotate the administrator password on each of its network appliances and t
- CYB-PAM-d7s1: A bank's platform team is setting up a nightly rotation and needs to know which password change parameters app
- CYB-PAM-d7s1: Northwind Logistics' administrators want users to be stopped from setting a password that breaks the corporate
- CYB-PAM-d7s1: A hospital wants the CPM to change passwords only on working days, at two in the morning. The estate already h
- CYB-PAM-d7s1: Contoso's administrator is explaining to a new engineer how a managed password actually changes on a target ma
- CYB-PAM-d7s1: Fabrikam's estate uses the default Master Policy and the administrator wants the CPM to start changing passwor
- CYB-PAM-d7s1: A university's administrator asks what the platform can manage across the life of an account, and which source
- CYB-PAM-d7s2: A university's Unix root password was reset on a server by a restore, and the copy in the Vault no longer matc
- CYB-PAM-d7s2: Contoso's administrators need to know where a reconcile account may be defined. The estate already holds sever
- CYB-PAM-d7s2: Lakeside Utilities has two Unix environments and wants the reconcile account chosen by a rule rather than by n
- CYB-PAM-d7s2: Fabrikam wants weekly automatic verification of every stored credential. The estate already holds several hund
- CYB-PAM-d7s2: Aurora Freight's platform detects a password on a server that no longer matches the Vault, and the account has
- CYB-PAM-d7s2: A support engineer at Northwind clicks Verify on a drifted account and expects the check to run immediately. T
- CYB-PAM-d7s2: Contoso's administrator wants to configure the automatic verification and reconciliation behaviour on a platfo
- CYB-PAM-d7s3: A power company keeps a break-glass credential per substation and wants one engineer to hold it at a time. The
- CYB-PAM-d7s3: Contoso's policy says a particular credential may be used only once. The estate already holds several hundred 
- CYB-PAM-d7s3: Fabrikam has an exclusive account checked out and the holder has gone home. The estate already holds several h
- CYB-PAM-d7s3: A hospital administrator uses the Unlock accounts authorization to release a credential that a colleague still
- CYB-PAM-d7s3: Aurora Freight's engineers work through PSM using an exclusive account and always forget to check it back in. 
- CYB-PAM-d7s3: Northwind Logistics runs an account group whose members hold one-time passwords. The estate already holds seve
- CYB-PAM-d7s3: A bank's administrator opens the account list and sees one account with a lock icon on its line. The auditors 
- CYB-PAM-d8s1: A university's PSM estate uses a connector for a target platform and the administrator asks how widely it appl
- CYB-PAM-d8s1: Contoso's support engineer opens the portal, picks a server and asks to connect. The contracts require session
- CYB-PAM-d8s1: Northwind Logistics' firewall does not carry port 3389 and the team wants staff to reach privileged targets fr
- CYB-PAM-d8s1: Aurora Freight's engineers need to reach UNIX servers without ever being shown the connection key, and the ses
- CYB-PAM-d8s1: Fabrikam's security team wants to know exactly what PSM can capture during a privileged session. The contracts
- CYB-PAM-d8s1: Lakeside Utilities runs UNIX sessions with graphical forwarding enabled and the security team expects to see e
- CYB-PAM-d8s1: Contoso's administrator configures recording on a PSM-RDP connection and wants to know the default. The firewa
- CYB-PAM-d8s1: A bank's engineers ask what PSM adds beyond simply letting them reach the server. The upgrade window is alread
- CYB-PAM-d8s1: Aurora Freight needs a connector for a target platform that CyberArk no longer supports because the vendor has
- CYB-PAM-d8s1: Northwind Logistics wants a connector for a platform that is not shipped out of the box and cannot be found in
- CYB-PAM-d8s1: Fabrikam's administrators want staff to connect to sensitive targets without opening an RDP port from their ow
- CYB-PAM-d8s1: Contoso's auditor wants to prove that a privileged session was recorded rather than asserted by the operator. 
- CYB-PAM-d8s2: Lakeside Utilities' compliance team wants to know exactly what CyberArk captures while a privileged session ru
- CYB-PAM-d8s2: A hospital's four-hour privileged session will not play back from the portal as a single file. The estate span
- CYB-PAM-d8s2: Northwind Logistics' auditors want the exact contents of a session audit record. The estate spans four datacen
- CYB-PAM-d8s2: Contoso's security operations centre gets an alert naming a privileged session and needs the recording. The up
- CYB-PAM-d8s2: Aurora Freight's administrator is looking for a recording from six weeks ago and does not remember the user. T
- CYB-PAM-d8s2: Fabrikam's privileged session shows behaviour that the platform judges risky while it is still running. The es
- CYB-PAM-d8s2: Northwind Logistics runs the SaaS service and needs different retention periods for two platforms. The contrac
- CYB-PAM-d8s2: Contoso's PSM servers are running out of disk space during long sessions. The contracts require session eviden
- CYB-PAM-d8s2: Aurora Freight's operations team wants to watch what is happening in privileged sessions right now, alongside 
- CYB-PAM-d8s2: Lakeside Utilities wants a plain summary of the fields an auditor sees for a privileged session. The contracts

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
