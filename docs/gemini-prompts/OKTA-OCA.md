# OKTA-OCA — Okta Certified Administrator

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

- **Exam code:** OKTA-OCA
- **Course slug:** okta-certified-administrator
- **Examining body:** Okta
- **The bank has 99 questions. The floor is 300, so it needs 201 more — this round should bring 40.**

## The published blueprint

Identity and Access Management (36%)
User Lifecycle Management (29%)
Security (20%)
Administration and Troubleshooting (15%)

## Where the facts come from

- the examination page: https://certification.okta.com/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OKTA-OCA-d1s1 — Active Directory integration: agents, delegated authentication and import settings   (domain: Domain 1: Identity and Access Management; 10 questions already)
- OKTA-OCA-d1s2 — Federation: Okta as identity provider and as service provider   (domain: Domain 1: Identity and Access Management; 9 questions already)
- OKTA-OCA-d1s3 — The Okta Integration Network, SAML app integrations and Org2Org   (domain: Domain 1: Identity and Access Management; 9 questions already)
- OKTA-OCA-d1s4 — Desktop single sign-on, RADIUS and advanced agent high availability   (domain: Domain 1: Identity and Access Management; 9 questions already)
- OKTA-OCA-d2s1 — The Universal Directory, profiles and profile sourcing   (domain: Domain 2: User Lifecycle Management; 8 questions already)
- OKTA-OCA-d2s2 — Attribute-level sourcing, write-back and Group Push   (domain: Domain 2: User Lifecycle Management; 5 questions already)
- OKTA-OCA-d2s3 — Provisioning mechanisms and the user lifecycle   (domain: Domain 2: User Lifecycle Management; 7 questions already)
- OKTA-OCA-d2s4 — Imports, user states and deprovisioning   (domain: Domain 2: User Lifecycle Management; 6 questions already)
- OKTA-OCA-d3s1 — The Okta policy framework: global session, app sign-on and account management   (domain: Domain 3: Security; 4 questions already)
- OKTA-OCA-d3s2 — Authenticators, multifactor authentication and enrollment policies   (domain: Domain 3: Security; 5 questions already)
- OKTA-OCA-d3s3 — Device assurance, device context and behaviour detection   (domain: Domain 3: Security; 8 questions already)
- OKTA-OCA-d3s4 — Network zones and API access management   (domain: Domain 3: Security; 4 questions already)
- OKTA-OCA-d4s1 — Administrator roles, custom admin roles and resource sets   (domain: Domain 4: Administration and Troubleshooting; 4 questions already)
- OKTA-OCA-d4s2 — The System Log and the reporting suite   (domain: Domain 4: Administration and Troubleshooting; 5 questions already)
- OKTA-OCA-d4s3 — API tokens, rate limits and a troubleshooting workflow   (domain: Domain 4: Administration and Troubleshooting; 6 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OKTA-OCA-d1s1: Northwind Logistics runs one Active Directory forest with 4,000 employees. After a routine agent upgrade, 20 n
- OKTA-OCA-d1s1: A finance team at Meridian Health must prove which system validated a sign-in password after a shared account 
- OKTA-OCA-d1s1: An agent for Cedar Retail is failing to pick up salary changes made in Active Directory, and Okta's documentat
- OKTA-OCA-d1s1: BrightPath Consulting moved its help-desk team into Okta and wants a rule that adds users to a group when thei
- OKTA-OCA-d1s1: Two statements are correct about importing Active Directory groups into Okta. First, what happens to a group t
- OKTA-OCA-d1s1: Two facts are correct about how Okta signs in Active Directory users when the domain functional level is old. 
- OKTA-OCA-d1s1: An organization synchronizes users from on-premises Active Directory to Okta using the Okta AD Agent and enabl
- OKTA-OCA-d1s1: During an Active Directory user import, an Okta administrator observes that several imported users have their 
- OKTA-OCA-d1s1: An Okta tenant imports thousands of employees from Active Directory. The administrator wants users whose email
- OKTA-OCA-d1s1: An organization uses Active Directory Delegated Authentication. Two Okta AD Agents are deployed on domain memb
- OKTA-OCA-d1s2: A retailer runs two identity providers for staff: its own Okta database and a corporate provider it federates 
- OKTA-OCA-d1s2: An auditor at Halcyon Group asks what a SAML assertion carries, so a colleague can explain it without reading 
- OKTA-OCA-d1s2: Two changes are correct when a company adds a corporate SAML identity provider to Okta. First, what makes the 
- OKTA-OCA-d1s2: An administrator at Vantage Rail added a corporate identity provider and configured it properly, yet every sig
- OKTA-OCA-d1s2: Two statements about the travel of a SAML assertion are correct. First, how does the assertion normally reach 
- OKTA-OCA-d1s2: Silverline Media keeps its corporate identity provider and wants Okta to consume its assertions so that app ac
- OKTA-OCA-d1s2: An Okta administrator is setting up an Identity Provider (IdP) Discovery Routing Rule to direct employees from
- OKTA-OCA-d1s2: An organization is designing an application access model where contractors must re-authenticate with MFA every
- OKTA-OCA-d1s2: A developer integrates a custom React single-page application with Okta using OAuth 2.0. The developer impleme
- OKTA-OCA-d1s3: Beacon Insurance needs a claims system that is not in the Okta Integration Network. The vendor supports SAML 2
- OKTA-OCA-d1s3: Two statements about signing certificates and metadata in a SAML app integration are correct. First, which sid
- OKTA-OCA-d1s3: Two statements about what single sign-on does and does not do for an application are correct. First, what does
- OKTA-OCA-d1s3: Larkfield Group runs an application called FleetDesk from the Okta Integration Network, with SAML sign-on and 
- OKTA-OCA-d1s3: At Veridian Foods, catering staff sign in to the supplier's portal through Okta and land on a page saying no a
- OKTA-OCA-d1s3: A group company, Bellhaven, wants staff in its operating Okta organisation to reach a shared service run from 
- OKTA-OCA-d1s3: A developer is building a single-page application (SPA) that communicates with a custom backend REST API. Whic
- OKTA-OCA-d1s3: An enterprise uses a SAML 2.0 integration for Workday. Security requirements mandate that the SAML assertion s
- OKTA-OCA-d1s3: A cloud service provider requires that groups assigned to a user in Okta be passed inside the SAML assertion a
- OKTA-OCA-d1s4: Two statements are correct about how Okta extends authentication to a remote access product. First, where must
- OKTA-OCA-d1s4: Two facts are correct about desktop single sign-on for Windows. First, what does the agentless variant require
- OKTA-OCA-d1s4: A hospital's Okta RADIUS agent server has been out of service since a hardware fault. Remote access sign-ins f
- OKTA-OCA-d1s4: An operations team at Vantage Rail wants to speed up a large Active Directory import after moving thousands of
- OKTA-OCA-d1s4: Two facts are correct about an Okta RADIUS application used by a university's remote access product. First, wh
- OKTA-OCA-d1s4: An organization needs to implement single sign-on for an internal on-premises web application that only suppor
- OKTA-OCA-d1s4: An administrator integrates a legacy internal portal using Secure Web Authentication (SWA). Company policy dic
- OKTA-OCA-d1s4: An organization deploys the Okta Windows Credential Provider (Desktop MFA) for workstation sign-ins. An employ
- OKTA-OCA-d1s4: An enterprise deploys Okta Access Gateway (OAG) to provide SSO to an internal web application that consumes us
- OKTA-OCA-d2s1: Fernwood Clinic imports its staff from two systems: Workday holds job details and Active Directory holds the W
- OKTA-OCA-d2s1: Asteron Group has both Workday and Active Directory connected, and a user matches records in both on import. T
- OKTA-OCA-d2s1: At Ridgeline Energy the team records a promotion in Okta first and needs it to appear in Active Directory. Whi
- OKTA-OCA-d2s1: A global consultancy has three connected apps and an administrator is mapping out how they will feed Okta. Two
- OKTA-OCA-d2s1: A payroll team at Kestrel Bank wants Workday to be the authority for joiners, movers and leavers so that Okta 
- OKTA-OCA-d2s1: A company uses Okta Universal Directory and integrates a downstream SaaS HR application. The target applicatio
- OKTA-OCA-d2s1: An Okta administrator is configuring an Okta Group Rule to dynamically assign users to an engineering access g
- OKTA-OCA-d2s1: In an Okta Universal Directory profile schema, an attribute named 'costCenter' is created as a Custom Attribut
- OKTA-OCA-d2s2: Northsea Group pushes Okta groups into a Google Workspace tenant and the service desk keeps reporting the wron
- OKTA-OCA-d2s2: An administrator at Verity Foods must push groups into Active Directory organizational units, and Okta's docum
- OKTA-OCA-d2s2: A facilities company has run an Active Directory import overnight and the report says several groups were dele
- OKTA-OCA-d2s2: At Cobalt Analytics a new group is created in Okta and has to be pushed into a Box tenant so that engineers in
- OKTA-OCA-d2s2: An administrator is redesigning how Okta sources each profile attribute for new joiners. Two statements about 
- OKTA-OCA-d2s3: A hospital wants contractors who sign in once to have an account in the electronic records system created auto
- OKTA-OCA-d2s3: An administrator at Halcyon Media must offboard an employee who has left today and needs the access gone by lu
- OKTA-OCA-d2s3: A group rule at Overton Foods must add anyone whose cost centre attribute equals a fixed string, and the admin
- OKTA-OCA-d2s3: A retailer's supplier portal supports SAML only, and the vendor will not implement SCIM or publish a user inte
- OKTA-OCA-d2s3: Two statements about how Okta provisions and deprovisions are correct. First, which of these is one of the mec
- OKTA-OCA-d2s3: An organization needs to automate complex onboarding logic: when a new employee is created in Okta via Workday
- OKTA-OCA-d2s3: An administrator is building an Okta Workflow to automate user deprovisioning. The workflow must look up a use
- OKTA-OCA-d2s4: An administrator at Quillon Freight imports 500 users from a CSV file and the People page shows every one of t
- OKTA-OCA-d2s4: At Marlowe Insurance an administrator needs to check which accounts are deactivated and why, and has to point 
- OKTA-OCA-d2s4: When a new user is created by an import but has not yet activated the account, the People page shows a particu
- OKTA-OCA-d2s4: An administrator is comparing three of Okta's account states and needs to describe them accurately to the serv
- OKTA-OCA-d2s4: A customer integrates Salesforce with Okta using SCIM 2.0 provisioning. An employee is unassigned from the Sal
- OKTA-OCA-d2s4: An Okta administrator creates a new user account through the Admin Console but does not yet assign an activati
- OKTA-OCA-d3s1: A university wants staff signing in from outside the campus network to be challenged twice, while staff on the
- OKTA-OCA-d3s1: Two statements about Okta policies and the rules inside them are correct. First, what must a policy contain be
- OKTA-OCA-d3s1: An administrator is documenting how the two main sign-on policies divide the work during a single sign-in, and
- OKTA-OCA-d3s1: In Okta Identity Engine, what is the primary role of the Global Session Policy?
- OKTA-OCA-d3s2: Two statements about Okta authenticators are correct. First, which three factor types does Okta classify authe
- OKTA-OCA-d3s2: A support team must let new joiners enrol Okta Verify on their first day, while still allowing a short delay b
- OKTA-OCA-d3s2: A bank's security team wants to choose an authenticator that resists a credential being handed to somebody els
- OKTA-OCA-d3s2: In Okta Identity Engine (OIE), an enterprise administrator wants to require phishing-resistant authentication 
- OKTA-OCA-d3s2: An administrator configures Self-Service Password Reset (SSPR) for end users. To minimize the risk of SIM-swap
- OKTA-OCA-d3s3: A bank policy must allow Okta Verify on a phone only if the operating system is a supported version and the sc
- OKTA-OCA-d3s3: Two statements about Okta's behaviour detection are correct, and the security team wants to be sure of both. F
- OKTA-OCA-d3s3: Support staff at a partner firm have Okta Verify on their phones and can open a device health screen inside th
- OKTA-OCA-d3s3: A retailer wants users who have never used the device before to be challenged for an extra factor when they si
- OKTA-OCA-d3s3: An Okta administrator configures Behavior Detection for account security. Which behavioral attribute tracks lo
- OKTA-OCA-d3s3: An enterprise implements Okta Identity Engine (OIE) with Okta FastPass on corporate Windows and macOS laptops.
- OKTA-OCA-d3s3: An administrator configures Self-Service Registration (SSR) for an external customer-facing portal. The admini
- OKTA-OCA-d3s3: In Okta Identity Engine (OIE), an administrator wants to enforce passwordless authentication for corporate use
- OKTA-OCA-d3s4: Two facts about an Okta network zone are correct, and the network engineer wants to write them down accurately
- OKTA-OCA-d3s4: An API integration at Vantage Rail must call Okta only from the corporate network, and the security team wants
- OKTA-OCA-d3s4: An administrator needs to expose an internal API to a partner application without giving the partner any Okta 
- OKTA-OCA-d3s4: An Okta customer requires that network traffic between end-user devices and Okta be inspected to ensure client
- OKTA-OCA-d4s1: A university wants its library service desk to be able to reset a colleague's password and unlock an account, 
- OKTA-OCA-d4s1: Two facts about Okta custom admin roles are correct, and the team is documenting them before a delegation proj
- OKTA-OCA-d4s1: An administrator wants a delegated admin to manage one set of objects in the organisation and nothing beyond t
- OKTA-OCA-d4s1: A company needs to delegate administrative permissions so that local IT technicians in the Tokyo branch office
- OKTA-OCA-d4s2: An administrator has to prove to an auditor that a named user signed in at a particular time from a particular
- OKTA-OCA-d4s2: An administrator wants a file containing every event from the last week, with the filters they have already ap
- OKTA-OCA-d4s2: Two statements about the System Log are correct, and a new administrator is writing them into the runbook. Fir
- OKTA-OCA-d4s2: A security analyst has to review which administrators hold privileged roles across the whole organisation, as 
- OKTA-OCA-d4s2: An administrator suspects an unauthorized credential stuffing attack is underway. Which query in the Okta Syst
- OKTA-OCA-d4s3: Two statements about Okta API tokens are correct, and the integration team is documenting them for a new engin
- OKTA-OCA-d4s3: Two statements about Okta's API rate limits are correct, and the platform team wants both of them written down
- OKTA-OCA-d4s3: An integration at a retailer starts failing with HTTP 429 responses after its nightly volume grows past a thre
- OKTA-OCA-d4s3: An administrator needs to revoke all active web and mobile refresh tokens for a compromised user immediately. 
- OKTA-OCA-d4s3: An administrator configures an Okta API token to run an automation script. Which security characteristic appli
- OKTA-OCA-d4s3: An administrator configures an Okta Event Hook to notify an external incident management system when a user's 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
