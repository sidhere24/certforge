# GCP-WSA — Associate Google Workspace Administrator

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

- **Exam code:** GCP-WSA
- **Course slug:** gcp-wsa
- **Examining body:** Google Cloud
- **The bank has 162 questions. The floor is 300, so it needs 138 more — this round should bring 40.**

## The published blueprint

Managing user accounts, domains, and Directory (~20%)
Managing core Workspace services (~23%)
Managing data governance and compliance (~15%)
Managing security policies and access controls (~20%)
Managing browsers and endpoints (~10%)
Monitoring and troubleshooting common issues (~13%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/associate_google_workspace_administrator_exam_guide_english.pdf
- sampleQuestions: https://forms.gle/neC5XLotJGvRBgEz9
- certificationPage: https://cloud.google.com/certification/associate-google-workspace-administrator

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-WSA-d1s1 — 1.1 User lifecycle   (domain: Domain 1: Managing user accounts, domains, and Directory (~20%); 10 questions already)
- GCP-WSA-d1s2 — 1.2-1.3 Organizational units and groups   (domain: Domain 1: Managing user accounts, domains, and Directory (~20%); 10 questions already)
- GCP-WSA-d1s3 — 1.4-1.5 Domains, buildings, and resources   (domain: Domain 1: Managing user accounts, domains, and Directory (~20%); 8 questions already)
- GCP-WSA-d2s1 — 2.1 Configuring Gmail   (domain: Domain 2: Managing core Workspace services (~23%); 10 questions already)
- GCP-WSA-d2s2 — 2.2 Drive and Docs   (domain: Domain 2: Managing core Workspace services (~23%); 9 questions already)
- GCP-WSA-d2s3 — 2.3 Google Calendar   (domain: Domain 2: Managing core Workspace services (~23%); 9 questions already)
- GCP-WSA-d2s4 — 2.4-2.5 Meet and Chat   (domain: Domain 2: Managing core Workspace services (~23%); 8 questions already)
- GCP-WSA-d2s5 — 2.6-2.7 Gemini and Workspace development   (domain: Domain 2: Managing core Workspace services (~23%); 8 questions already)
- GCP-WSA-d3s1 — 3.1 Google Vault   (domain: Domain 3: Managing data governance and compliance (~15%); 9 questions already)
- GCP-WSA-d3s2 — 3.2 Data loss prevention   (domain: Domain 3: Managing data governance and compliance (~15%); 9 questions already)
- GCP-WSA-d3s3 — 3.3-3.5 Drive trust rules, data export, and classification   (domain: Domain 3: Managing data governance and compliance (~15%); 8 questions already)
- GCP-WSA-d4s1 — 4.1 Securing user access   (domain: Domain 4: Managing security policies and access controls (~20%); 9 questions already)
- GCP-WSA-d4s2 — 4.2 Security reporting, auditing, and investigation   (domain: Domain 4: Managing security policies and access controls (~20%); 9 questions already)
- GCP-WSA-d4s3 — 4.3 Applications and Marketplace   (domain: Domain 4: Managing security policies and access controls (~20%); 8 questions already)
- GCP-WSA-d5s1 — 5.1 Managing mobile devices   (domain: Domain 5: Managing browsers and endpoints (~10%); 9 questions already)
- GCP-WSA-d5s2 — 5.2 Managing Chrome browsers   (domain: Domain 5: Managing browsers and endpoints (~10%); 8 questions already)
- GCP-WSA-d6s1 — 6.1-6.2 Identifying, diagnosing, and troubleshooting   (domain: Domain 6: Monitoring and troubleshooting common issues (~13%); 8 questions already)
- GCP-WSA-d6s2 — 6.3-6.4 Reports, audit logs, and support resources   (domain: Domain 6: Monitoring and troubleshooting common issues (~13%); 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-WSA-d1s1: An administrator at a university must synchronize users, groups, and organizational units from its on-premises
- GCP-WSA-d1s1: An organization uses an external identity provider and wants newly hired employees to appear automatically in 
- GCP-WSA-d1s1: An administrator is configuring basic SAML single sign-on between Google Workspace and an external identity pr
- GCP-WSA-d1s1: What is the effect of suspending a user account in Google Workspace?
- GCP-WSA-d1s1: An administrator accidentally deleted a Google Workspace user account and needs to restore it before the recov
- GCP-WSA-d1s1: During offboarding, an administrator must remove a departing employee from active services but preserve the em
- GCP-WSA-d1s1: Before deleting a user who owns shared Drive files, what should an administrator do to preserve team access?
- GCP-WSA-d1s1: After a suspected credential compromise, an administrator resets a user's Google Workspace password. The secur
- GCP-WSA-d1s1: An employee's company email address is being updated. The administrator wants the new address to become the us
- GCP-WSA-d1s1: An employee has left, and the company must stop the person signing in to the account while keeping the mailbox
- GCP-WSA-d1s2: You are designing the Google Workspace organizational unit structure for a company with several departments an
- GCP-WSA-d1s2: Your company wants a Google Group whose membership changes when an employee’s department or other directory at
- GCP-WSA-d1s2: A customer service team wants incoming messages to one team address to be viewed, assigned, and answered by se
- GCP-WSA-d1s2: An administrator must grant selected staff access to a protected Google Workspace resource and limit access fo
- GCP-WSA-d1s2: A support team needs one shared address that several employees can monitor, assign, and reply to. Which Google
- GCP-WSA-d1s2: When designing a groups structure, which consideration helps prevent permission sprawl?
- GCP-WSA-d1s2: Before an administrator deletes an organizational unit in Google Workspace, the unit still contains active use
- GCP-WSA-d1s2: A Google Workspace dynamic group includes users whose department attribute equals Sales. After an employee's d
- GCP-WSA-d1s2: Which setting can be applied to a security group to restrict who may join or view it?
- GCP-WSA-d1s2: The company wants one set of service settings applied to the sales department, and it also wants a way to mail
- GCP-WSA-d1s3: A Google Workspace administrator is supporting employees across a primary company domain and a regional alias.
- GCP-WSA-d1s3: A Google Workspace administrator plans to add a regional domain for a new office. The domain has been register
- GCP-WSA-d1s3: A facilities manager must add 300 office buildings and thousands of meeting rooms to the organization’s Google
- GCP-WSA-d1s3: A hospital administrator wants employees to find suitable conference rooms based on attributes such as capacit
- GCP-WSA-d1s3: A workspace administrator manages a shared conference room that only members of the Operations group may reser
- GCP-WSA-d1s3: A regional subsidiary must issue its own user accounts in the company’s existing Google Workspace tenant, whil
- GCP-WSA-d1s3: An office manager is responsible for helping employees locate a wheelchair-accessible meeting room in Google C
- GCP-WSA-d1s3: A company wants employees to receive messages at an alternate domain address while continuing to use their exi
- GCP-WSA-d2s1: You are configuring DNS for a newly registered company domain that will use Google Workspace for its users. Ex
- GCP-WSA-d2s1: A company has discovered that employees are accidentally sending Social Security numbers in Gmail. Administrat
- GCP-WSA-d2s1: An administrator is hardening a Google Workspace organization against malicious email attachments. Executable 
- GCP-WSA-d2s1: A company is reviewing how receiving systems verify that an email sender is authorized for its domain. The adm
- GCP-WSA-d2s1: A company wants recipients to verify that an outbound email was signed by an authorized sender and that its co
- GCP-WSA-d2s1: A Workspace administrator is reviewing authentication results for messages received from external partners. So
- GCP-WSA-d2s1: An organization is moving from another email provider to Google Workspace and must transfer existing messages 
- GCP-WSA-d2s1: An executive asks an assistant to read, send, and delete messages from the executive's mailbox without exposin
- GCP-WSA-d2s1: What is the purpose of an email quarantine in Google Workspace?
- GCP-WSA-d2s1: An administrator must roll out a new Gmail setting for everyone in the company, and the help says that changes
- GCP-WSA-d2s2: An administrator is reviewing a team workspace after a project lead leaves. The organization wants shared mate
- GCP-WSA-d2s2: A Workspace administrator must determine which administrative control establishes whether employees may share 
- GCP-WSA-d2s2: A company wants employees to share sensitive proposals with selected internal stakeholders. Managers should no
- GCP-WSA-d2s2: During offboarding, a Workspace administrator must relocate the Drive files owned by an employee who is leavin
- GCP-WSA-d2s2: An employee needs to work with approved Google Drive documents while traveling and temporarily without a netwo
- GCP-WSA-d2s2: A company uses organizational units to separate its Sales and Operations teams. The administrator wants only t
- GCP-WSA-d2s2: A records manager needs to organize sensitive documents so teams can find and govern them consistently across 
- GCP-WSA-d2s2: Administrators at a law firm are reviewing Google Drive access for attorneys who frequently work without inter
- GCP-WSA-d2s2: A university wants to allocate different amounts of Google Drive storage to its Academic and Administrative or
- GCP-WSA-d2s3: As a Google Workspace administrator, you manage a bookable conference room used by several departments. You ne
- GCP-WSA-d2s3: An executive asks an assistant to manage calendar events, responses, and scheduling decisions without sharing 
- GCP-WSA-d2s3: Your organization wants internal colleagues to check colleagues’ availability without seeing meeting titles, a
- GCP-WSA-d2s3: An employee who organizes recurring strategy meetings is leaving the company. The administrator must preserve 
- GCP-WSA-d2s3: Users report unwanted meeting invitations from senders outside the organization. The administrator wants a Goo
- GCP-WSA-d2s3: A department needs one calendar that every member can view and edit for common events and schedules. As the Go
- GCP-WSA-d2s3: During a privacy review, a calendar must be visible to an external organization, but outside viewers should se
- GCP-WSA-d2s3: A facilities administrator needs to represent a bookable meeting room in Google Workspace Calendar so employee
- GCP-WSA-d2s3: The company wants to stop outsiders seeing event titles on shared calendars, and the administrator must set th
- GCP-WSA-d2s4: A university administrator is rolling out Google Meet only for the Engineering department while other departme
- GCP-WSA-d2s4: After a security review, a hospital administrator wants to permit meeting recordings and transcripts for appro
- GCP-WSA-d2s4: Your organization is reviewing how it can reduce disruptive behavior during Google Meet sessions. As the Works
- GCP-WSA-d2s4: A project team uses Google Chat spaces for long-running discussions and asks whether messages should remain av
- GCP-WSA-d2s4: A professional services company allows staff to collaborate with a client organization in Google Chat. The adm
- GCP-WSA-d2s4: As a Google Workspace administrator, a team lead asks you to help moderate a busy Chat space. The space includ
- GCP-WSA-d2s4: As a Google Workspace administrator launching a productivity app for employees, you need to make the app avail
- GCP-WSA-d2s4: A Google Workspace administrator is reviewing collaboration policies after users report that external people c
- GCP-WSA-d2s5: You are the Google Workspace administrator preparing a privacy briefing for employees who will use Gemini with
- GCP-WSA-d2s5: An administrator is leading a phased Gemini rollout and needs to limit initial access to employees in one orga
- GCP-WSA-d2s5: A support team wants Gemini to help employees use organizational information from Gmail, Drive, and Docs. Whic
- GCP-WSA-d2s5: Gemini is available to several departments, and an administrator wants adoption trends to guide rollout. Which
- GCP-WSA-d2s5: An operations lead wants a no-code application that uses Google Sheets data to coordinate a team approval proc
- GCP-WSA-d2s5: A Workspace administrator needs to automate a multi-step approval process that creates a Drive file, updates a
- GCP-WSA-d2s5: A Workspace administrator must make AppSheet available to employees in the operations department while prevent
- GCP-WSA-d2s5: A solutions architect is comparing two Google Workspace development tools for a client. The project requires c
- GCP-WSA-d3s1: During a regulatory investigation, an administrator must preserve a former employee's Gmail messages and Drive
- GCP-WSA-d3s1: A company needs a Google Vault policy that manages Gmail and Drive data automatically according to defined con
- GCP-WSA-d3s1: After an employee leaves, the administrator must keep the user's Gmail and Drive data available for business r
- GCP-WSA-d3s1: A compliance investigator has been asked to locate relevant Gmail messages, Drive files, and other supported d
- GCP-WSA-d3s1: A security analyst is reviewing a Google Workspace organization to understand which Vault activities occurred,
- GCP-WSA-d3s1: As a Google Workspace administrator, you need to configure Google Vault so exported search results are stored 
- GCP-WSA-d3s1: During a regulatory investigation, a legal team asks whether evidence could be deleted when a Google Vault ret
- GCP-WSA-d3s1: A Google Workspace administrator is designing a company-wide Google Vault retention policy for several approve
- GCP-WSA-d3s1: The legal team must be able to keep hold of a departing employee mail and search it later, and the administrat
- GCP-WSA-d3s2: A Google Workspace administrator is building a data loss prevention policy for a company that uses multiple co
- GCP-WSA-d3s2: A security administrator needs a Gmail DLP rule to recognize both standard identifiers, such as credit card nu
- GCP-WSA-d3s2: An administrator creates a Gmail DLP rule for a sensitive payment-data pattern. The rule detects a matching me
- GCP-WSA-d3s2: A company wants users to understand why a Gmail DLP rule blocked a message and what steps they should take nex
- GCP-WSA-d3s2: An administrator configures Google Drive DLP for files containing confidential customer information. The compa
- GCP-WSA-d3s2: An administrator needs to limit a data loss prevention rule to Gmail without affecting other Workspace service
- GCP-WSA-d3s2: A security analyst is reviewing automated DLP alerts and wants to detect messages that contain payment card nu
- GCP-WSA-d3s2: An administrator compares data loss prevention policies across Gmail and Drive after a user uploads a file and
- GCP-WSA-d3s2: The company must stop staff emailing a customer list outside the organization, and it must be able to warn the
- GCP-WSA-d3s3: A support lead needs to restrict Drive sharing for one client OU while preserving normal sharing for another O
- GCP-WSA-d3s3: An administrator is reviewing a Drive trust rule that names two outside organizations. The goal is to prevent 
- GCP-WSA-d3s3: During a data-governance review, an administrator must decide which categories of user data may leave the orga
- GCP-WSA-d3s3: An organization needs a centralized copy of selected Workspace data for its compliance records and backup proc
- GCP-WSA-d3s3: A regulated company must store its Google Workspace data in an approved jurisdiction to satisfy local data-res
- GCP-WSA-d3s3: As a Google Workspace administrator, you need a consistent way to organize company files and messages by sensi
- GCP-WSA-d3s3: As an administrator, you are building a content-governance program for a company using Google Workspace. You w
- GCP-WSA-d3s3: A company needs to share a project document with a contractor who does not have a Google account. As the Googl
- GCP-WSA-d4s1: Which authentication method can be configured as a 2-Step Verification option in Google Workspace?
- GCP-WSA-d4s1: Which policy feature allows access decisions based on device security state and IP address?
- GCP-WSA-d4s1: What is the purpose of Google Session Control?
- GCP-WSA-d4s1: Which built-in admin role has the broadest privileges in Google Workspace?
- GCP-WSA-d4s1: Why would an organization create a custom admin role instead of using a built-in role?
- GCP-WSA-d4s1: Which recovery option can be configured as part of password policies?
- GCP-WSA-d4s1: How can security policies be applied to a specific group of users?
- GCP-WSA-d4s1: Which 2SV method uses a cryptographic key stored on a device or security key?
- GCP-WSA-d4s1: The company wants to stop a stolen password from being enough to reach business data, and the administrator mu
- GCP-WSA-d4s2: As a Google Workspace administrator reviewing the organization’s security posture, you need to identify config
- GCP-WSA-d4s2: You are reviewing suspicious activity in a Workspace tenant and need a feature that uses organizational activi
- GCP-WSA-d4s2: During a security review, you want to notify administrators when specified activities occur in the Workspace t
- GCP-WSA-d4s2: An administrator is investigating a suspected account compromise and must examine available logs and security 
- GCP-WSA-d4s2: While reviewing recent authentication activity in your Workspace tenant, you identify a pattern that may indic
- GCP-WSA-d4s2: During a Workspace investigation of an administrator account, an analyst needs to determine which users change
- GCP-WSA-d4s2: An administrator is assigned to assess whether a Google Workspace tenant has security configuration weaknesses
- GCP-WSA-d4s2: An administrator reviews a finding on the Google Workspace Security health page and confirms that a security c
- GCP-WSA-d4s2: A security team must find out who sent a suspicious message, take it out of the inboxes it reached, and record
- GCP-WSA-d4s3: A Google Workspace administrator is reviewing Marketplace access for a school district. The team wants to perm
- GCP-WSA-d4s3: After an internal review, a company wants users to add only Marketplace applications that IT has evaluated and
- GCP-WSA-d4s3: A nonprofit uses a customer relationship application that supports SAML single sign-on. The IT lead wants empl
- GCP-WSA-d4s3: A school plans to give teachers access to YouTube while preventing students from using selected additional Goo
- GCP-WSA-d4s3: During a quarterly access review, an administrator finds several connected applications that employees no long
- GCP-WSA-d4s3: During a Google Workspace rollout, the administrator must deploy and restrict approved mobile apps in addition
- GCP-WSA-d4s3: A Google Workspace administrator supports two organizational units. The administrator wants a Marketplace app 
- GCP-WSA-d4s3: An organization permits users to install Marketplace apps without administrator approval. A security lead is a
- GCP-WSA-d5s1: An organization wants administrators to enforce selected mobile-device policies and remotely wipe devices cont
- GCP-WSA-d5s1: A company is assessing how to manage employees who access sensitive business systems from mobile devices. The 
- GCP-WSA-d5s1: During a security review, an administrator must confirm which mobile-device policy is available through basic 
- GCP-WSA-d5s1: A company permits staff to use personally owned mobile devices for work while requiring administrators to appl
- GCP-WSA-d5s1: An employee is leaving the organization, and a mobile device used for work still contains company data. The ad
- GCP-WSA-d5s1: As a Google Workspace Administrator, you are reviewing the organization’s mobile device program. The company h
- GCP-WSA-d5s1: As a Google Workspace Administrator, you are reviewing device records in the admin console. The leadership tea
- GCP-WSA-d5s1: As a Google Workspace Administrator, an employee reports that a company-issued mobile device has been lost. Th
- GCP-WSA-d5s1: A new phone appears in the device list and the administrator is not sure whether it should be allowed to reach
- GCP-WSA-d5s2: You are preparing a managed Chrome rollout for a Google Workspace organization, but centrally defined browser 
- GCP-WSA-d5s2: Your organization is standardizing Chrome across managed devices, and administrators need to control how brows
- GCP-WSA-d5s2: As a Google Workspace administrator, you must deploy an approved Chrome extension to every user in a selected 
- GCP-WSA-d5s2: Users in your organization need approved Drive documents to remain available in Chrome for offline work, and y
- GCP-WSA-d5s2: During a browser security review, you identify a Chrome extension that your organization has not approved. You
- GCP-WSA-d5s2: A Workspace administrator manages Chrome for several departments that have different extension requirements. W
- GCP-WSA-d5s2: An administrator is responsible for standardizing approved Chrome extensions across a large organization. Whic
- GCP-WSA-d5s2: An administrator has prepared Chrome settings for managed users but has not yet connected their browsers to th
- GCP-WSA-d6s1: A company’s users report that several Google Workspace services are unavailable. Before investigating individu
- GCP-WSA-d6s1: A user asks whether a business message reached a recipient, was rejected by the recipient’s server, or was pla
- GCP-WSA-d6s1: During an investigation of spoofed mail, an administrator needs to identify why a message failed its authentic
- GCP-WSA-d6s1: An administrator is reviewing a suspicious email and needs to verify its SPF, DKIM, and DMARC compliance from 
- GCP-WSA-d6s1: A user cannot complete sign-in because 2-Step Verification is not working on the account. Before changing broa
- GCP-WSA-d6s1: During a support case, employees report that a shared team calendar is missing from their Google Calendar and 
- GCP-WSA-d6s1: While a user prepares for a client meeting, their colleagues report frozen video, garbled audio, and poor call
- GCP-WSA-d6s1: During a support case, employees report that shared files created on their desktops are not appearing in Googl
- GCP-WSA-d6s2: A Workspace administrator needs a regular view of application adoption across the organization. Which report s
- GCP-WSA-d6s2: While reviewing account health for a school district, an administrator notices some users may approach their s
- GCP-WSA-d6s2: An administrator is reviewing which managed devices are registered, active, and recently used in the company. 
- GCP-WSA-d6s2: A user reports that a browser-based Workspace feature behaves incorrectly, and the administrator needs technic
- GCP-WSA-d6s2: After troubleshooting fails, an administrator prepares to contact Google Workspace support. What information s
- GCP-WSA-d6s2: You are an administrator preparing for a planned company rollout. A stakeholder asks where to monitor upcoming
- GCP-WSA-d6s2: A user reports an intermittent Workspace problem, and you are preparing a Google Support case. Before submitti
- GCP-WSA-d6s2: Several users report that a Workspace application will not load. Before changing your configuration, you want 
- GCP-WSA-d6s2: Your organization needs evidence that registered mobile devices meet its security requirements. An administrat
- GCP-WSA-d6s2: You have reproduced a recurring Workspace issue affecting a production team, but the cause remains unclear. Be
- GCP-WSA-d6s2: A Workspace administrator is investigating reports that several users cannot access Gmail. Before changing any
- GCP-WSA-d6s2: A support engineer needs to troubleshoot a browser-based sign-in issue for a Workspace user. The engineer must
- GCP-WSA-d6s2: An auditor asks for a log event from six months ago, and the administrator finds that the data is gone. Which 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
