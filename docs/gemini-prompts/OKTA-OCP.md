# OKTA-OCP — Okta Certified Professional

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

- **Exam code:** OKTA-OCP
- **Course slug:** okta-certified-professional
- **Examining body:** Okta
- **The bank has 73 questions. The floor is 300, so it needs 227 more — this round should bring 40.**

## The published blueprint

Account creation and user management (26%)
Application setup with the Okta Integration Network (10%)
Attribute mapping and offboarding (8%)
Security enforcement (38%)
Troubleshooting (12%)
Syslog and Okta support (6%)

## Where the facts come from

- the examination page: https://certification.okta.com/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OKTA-OCP-d1s1 — Creating users, custom attributes and user types   (domain: Account creation and user management; 4 questions already)
- OKTA-OCP-d1s2 — Groups and group rules   (domain: Account creation and user management; 4 questions already)
- OKTA-OCP-d1s3 — Administrator roles, custom roles and resource sets   (domain: Account creation and user management; 6 questions already)
- OKTA-OCP-d1s4 — Assigning people to groups and reading account states   (domain: Account creation and user management; 5 questions already)
- OKTA-OCP-d2s1 — Adding an application from the Okta Integration Network   (domain: Application setup with the Okta Integration Network; 2 questions already)
- OKTA-OCP-d2s2 — Provisioning users into an application   (domain: Application setup with the Okta Integration Network; 2 questions already)
- OKTA-OCP-d2s3 — Assigning groups to applications and verifying the result   (domain: Application setup with the Okta Integration Network; 3 questions already)
- OKTA-OCP-d3s1 — Mapping Okta attributes to application attributes   (domain: Attribute mapping and offboarding; 2 questions already)
- OKTA-OCP-d3s2 — Expressions and custom attributes in mappings   (domain: Attribute mapping and offboarding; 3 questions already)
- OKTA-OCP-d3s3 — Deactivating a user and checking the access has gone   (domain: Attribute mapping and offboarding; 1 questions already)
- OKTA-OCP-d4s1 — Authenticators and Okta Verify   (domain: Security enforcement; 7 questions already)
- OKTA-OCP-d4s2 — Authenticator enrollment policies and rules   (domain: Security enforcement; 6 questions already)
- OKTA-OCP-d4s3 — Authentication policies and the global session policy   (domain: Security enforcement; 8 questions already)
- OKTA-OCP-d4s4 — Password policies, self-service recovery and network zones   (domain: Security enforcement; 8 questions already)
- OKTA-OCP-d5s1 — Why a user cannot sign in to the organisation   (domain: Troubleshooting; 3 questions already)
- OKTA-OCP-d5s2 — Expiring a password and clearing a user's sessions   (domain: Troubleshooting; 3 questions already)
- OKTA-OCP-d5s3 — Application access from the dashboard and group assignment   (domain: Troubleshooting; 2 questions already)
- OKTA-OCP-d6s1 — Finding an event in the System Log   (domain: Syslog and Okta support; 2 questions already)
- OKTA-OCP-d6s2 — The reports that answer a question   (domain: Syslog and Okta support; 1 questions already)
- OKTA-OCP-d6s3 — Getting help, status and community answers   (domain: Syslog and Okta support; 1 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OKTA-OCP-d1s1: A trust needs every member of staff to carry a cost centre code on their Okta profile, because a policy will l
- OKTA-OCP-d1s1: Two statements about Okta custom attributes are correct, and a new administrator is writing them down for the 
- OKTA-OCP-d1s1: A university distinguishes staff, students and external examiners with different profile fields for each popul
- OKTA-OCP-d1s1: A trust wants a payroll number held on the profile, and wants no two people in the organisation to share the s
- OKTA-OCP-d1s2: A manufacturer wants everyone in the engineering department to reach the engineering workspace, and does not w
- OKTA-OCP-d1s2: Two facts about Okta group rules are correct. First, what is the maximum number of rules one organisation may 
- OKTA-OCP-d1s2: An administrator wants one sign-on rule to apply to every administrator in the org without listing them one by
- OKTA-OCP-d1s2: A service desk officer who manages one group's members asks a colleague to find the rule that populates it, an
- OKTA-OCP-d1s3: A retailer wants its service desk to be able to unlock accounts and reset passwords, and to do nothing else at
- OKTA-OCP-d1s3: Two facts about Okta custom admin roles are correct. First, what does an administrator role assignment consist
- OKTA-OCP-d1s3: A council wants every member of its 1,400-person department to hold the same delegated role on the same set of
- OKTA-OCP-d1s3: A delegated administrator complains that they can open a user's profile and edit it, but the credential value 
- OKTA-OCP-d1s3: An administrator is documenting the standard roles Okta ships to a new member of the team. Which one is limite
- OKTA-OCP-d1s3: An IT director wants helpdesk staff to manage group assignments only for groups associated with contractor acc
- OKTA-OCP-d1s4: A service desk officer needs to give one new contractor access to the expenses application today, and the rest
- OKTA-OCP-d1s4: Two statements about Okta's account states are correct, and the service desk is writing them into a note. Firs
- OKTA-OCP-d1s4: A contractor calls the service desk because they cannot sign in after typing their password wrongly several ti
- OKTA-OCP-d1s4: Two statements about the account statuses shown in the Admin Console are correct, and the help desk is writing
- OKTA-OCP-d1s4: An administrator must temporarily prevent a contractor from logging into Okta and all downstream SSO applicati
- OKTA-OCP-d2s1: A charity needs a budgeting tool that is not in the Okta Integration Network, and the supplier will only speak
- OKTA-OCP-d2s1: Two statements about the App Integration Wizard are correct, and the team is writing them down for the record.
- OKTA-OCP-d2s2: A user is a member of a group that has been assigned a budgeting application, but there is no account for them
- OKTA-OCP-d2s2: Two statements about provisioning into an application are correct. First, which mechanism is the REST-based st
- OKTA-OCP-d2s3: A university grants a research tool to its PhD Researchers group and wants to be sure the grant has actually t
- OKTA-OCP-d2s3: Two statements about granting an application to a group are correct, and the team is writing them into a note.
- OKTA-OCP-d2s3: What is the technical difference between assigning a group to a SCIM application in Okta and using Okta Group 
- OKTA-OCP-d3s1: Two statements about attribute mapping in Okta are correct, and the team wants them written down. First, where
- OKTA-OCP-d3s1: A supplier's application wants the display name to arrive as last, first, while Okta holds the first name and 
- OKTA-OCP-d3s2: Two statements about the Okta Expression Language are correct, and a candidate is preparing for the exam. Firs
- OKTA-OCP-d3s2: Two statements about custom attributes in Okta are correct, and the administrator is writing them into a note.
- OKTA-OCP-d3s2: An administrator needs to write an Okta Expression Language (EL) rule for downstream email formatting. If a us
- OKTA-OCP-d3s3: Two statements about deactivating a user in Okta are correct, and the team is writing them into a note. First,
- OKTA-OCP-d4s1: A hospital has added Okta Verify to its organisation and the clinicians can enrol it, but nobody is being made
- OKTA-OCP-d4s1: Two statements about Okta's method characteristics are correct. First, which characteristic means an authentic
- OKTA-OCP-d4s1: A university wants to stop a sign-in being relayed through an attacker who has copied a push notification onto
- OKTA-OCP-d4s1: A support engineer asks whether Okta Verify can be used on sites that are not protected by the organisation's 
- OKTA-OCP-d4s1: Two statements about Okta's authenticator list are correct. First, what does Okta FastPass use to confirm the 
- OKTA-OCP-d4s1: An organisation's estate includes devices with no biometric hardware at all, and the security team wants biome
- OKTA-OCP-d4s1: To defend against MFA prompt bombing (MFA fatigue attacks), what configuration should an administrator enforce
- OKTA-OCP-d4s2: A retail chain switches on required Okta Verify for all staff on Monday morning and immediately receives a que
- OKTA-OCP-d4s2: Two statements about authenticator enrollment policies are correct. First, what does the policy decide about e
- OKTA-OCP-d4s2: Two statements about the grace period on an enrollment policy are correct. First, when does the option to cont
- OKTA-OCP-d4s2: An administrator wants to nudge users towards enrolling a passkey without ever making it compulsory for them. 
- OKTA-OCP-d4s2: A university wants staff to enrol in any two of Email, Okta Verify and Password, in whatever combination suits
- OKTA-OCP-d4s2: A service desk officer wants to confirm which users have actually enrolled a second factor in the organisation
- OKTA-OCP-d4s3: Two statements about Okta's four policies are correct. First, which policy governs the actions around the acco
- OKTA-OCP-d4s3: A hospital creates a permissive global session policy for its staff, but the restrictive challenge for clinici
- OKTA-OCP-d4s3: An administrator writes a global session policy for the Finance group and assigns it to that group, but nothin
- OKTA-OCP-d4s3: Two statements about assurance in Okta's policy model are correct. First, what does assurance measure? Second,
- OKTA-OCP-d4s3: A council has one app sign-on policy for everybody and a second one for the clinicians group. Where should the
- OKTA-OCP-d4s3: A school wants to require multifactor authentication only when somebody opens the student records system from 
- OKTA-OCP-d4s3: Two statements about the rules inside an Okta policy are correct. First, what must a policy have before it is 
- OKTA-OCP-d4s3: In an Okta Global Session Policy rule, what is the default behavior if 'Session expires after' is set to 2 hou
- OKTA-OCP-d4s4: Two facts about Okta's password policies are correct. First, what happens to the default password policy? Seco
- OKTA-OCP-d4s4: Two statements about self-service password reset are correct. First, where is it switched on? Second, who uses
- OKTA-OCP-d4s4: An administrator wants a sign-on rule that only allows a single factor when the request comes from the company
- OKTA-OCP-d4s4: An organisation sources most of its users from Active Directory, and the Okta password policy now demands more
- OKTA-OCP-d4s4: A council's list of password policies has a strict rule for the finance group above a general one for everybod
- OKTA-OCP-d4s4: Two facts about Okta network zones are correct. First, what can a zone be built from? Second, where can zones 
- OKTA-OCP-d4s4: An administrator is configuring self-service password recovery in the Password Authenticator policy. Which of 
- OKTA-OCP-d4s4: An administrator needs to define a Network Zone in Okta that challenges users for MFA whenever their connectio
- OKTA-OCP-d5s1: A nurse cannot sign in to the hospital portal and the profile shows Locked out. Which action restores access w
- OKTA-OCP-d5s1: Two statements about the account statuses are correct. First, which status means the account is waiting for th
- OKTA-OCP-d5s1: A contractor's account shows Password Expired and they cannot reach the application they need. Two statements 
- OKTA-OCP-d5s2: A finance manager's laptop is stolen and the administrator resets their password, but the stolen device still 
- OKTA-OCP-d5s2: Two statements about administrative password actions are correct. First, what does the set users' temporary pa
- OKTA-OCP-d5s2: An administrator has expired a user's password and the user still has an active session on a shared terminal. 
- OKTA-OCP-d5s3: Two statements about how a user ends up in an Okta group are correct. First, how does a group rule treat its m
- OKTA-OCP-d5s3: A contractor can sign in to a supplier's portal but cannot reach the shared folder they were given access to l
- OKTA-OCP-d6s1: Two statements about the System Log are correct, and the analyst wants them written down. First, what does the
- OKTA-OCP-d6s1: Two statements about getting evidence out of the System Log are correct, and the analyst wants both of them wr
- OKTA-OCP-d6s2: Two statements about Okta's standard reports are correct, and the reviewer is writing them into a note. First,
- OKTA-OCP-d6s3: Two statements about getting help from Okta are correct, and the team is writing them into a note. First, wher

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
