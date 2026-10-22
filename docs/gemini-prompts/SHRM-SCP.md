# SHRM-SCP — SHRM Certified Professional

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

- **Exam code:** SHRM-SCP
- **Course slug:** shrm-certified-professional
- **Examining body:** SHRM
- **The bank has 170 questions. The floor is 300, so it needs 130 more — this round should bring 40.**

## The published blueprint

Organization (18%)
People (18%)
Leadership (17%)
Business (16.5%)
Interpersonal (16.5%)
Workplace (14%)

## Where the facts come from

- the examination page: https://www.shrm.org/certification/hrs-professional

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SHRM-SCP-d1s1 — 1.1 The HR Function and Its Technology   (domain: 1. Organization (18%): Structure of the HR Function, Organizational Effectiveness & Development, Workforce Management, Employee & Labor Relations; 8 questions already)
- SHRM-SCP-d1s2 — 1.2 Organizational Effectiveness and Development   (domain: 1. Organization (18%): Structure of the HR Function, Organizational Effectiveness & Development, Workforce Management, Employee & Labor Relations; 8 questions already)
- SHRM-SCP-d1s3 — 1.3 Workforce Management   (domain: 1. Organization (18%): Structure of the HR Function, Organizational Effectiveness & Development, Workforce Management, Employee & Labor Relations; 8 questions already)
- SHRM-SCP-d1s4 — 1.4 Employee and Labor Relations   (domain: 1. Organization (18%): Structure of the HR Function, Organizational Effectiveness & Development, Workforce Management, Employee & Labor Relations; 7 questions already)
- SHRM-SCP-d2s1 — 2.1 Talent Acquisition and Onboarding   (domain: 2. People (18%): HR Strategy, Talent Acquisition, Employee Engagement & Retention, Learning & Development, Total Rewards; 8 questions already)
- SHRM-SCP-d2s2 — 2.2 Learning and Development   (domain: 2. People (18%): HR Strategy, Talent Acquisition, Employee Engagement & Retention, Learning & Development, Total Rewards; 8 questions already)
- SHRM-SCP-d2s3 — 2.3 Employee Engagement, Retention and Performance Management   (domain: 2. People (18%): HR Strategy, Talent Acquisition, Employee Engagement & Retention, Learning & Development, Total Rewards; 7 questions already)
- SHRM-SCP-d2s4 — 2.4 Total Rewards   (domain: 2. People (18%): HR Strategy, Talent Acquisition, Employee Engagement & Retention, Learning & Development, Total Rewards; 7 questions already)
- SHRM-SCP-d3s1 — 3.1 Leadership and Navigation   (domain: 3. Leadership (17%): Leadership & Navigation, Ethical Practice, Inclusive Mindset; 10 questions already)
- SHRM-SCP-d3s2 — 3.2 Ethical Practice   (domain: 3. Leadership (17%): Leadership & Navigation, Ethical Practice, Inclusive Mindset; 10 questions already)
- SHRM-SCP-d3s3 — 3.3 Inclusive Mindset   (domain: 3. Leadership (17%): Leadership & Navigation, Ethical Practice, Inclusive Mindset; 9 questions already)
- SHRM-SCP-d4s1 — 4.1 Business Acumen and Strategic Alignment   (domain: 4. Business (16.5%): Business Acumen, Consultation, Change Management, Service Excellence, Analytical Aptitude; 9 questions already)
- SHRM-SCP-d4s2 — 4.2 Consultation and Service Excellence   (domain: 4. Business (16.5%): Business Acumen, Consultation, Change Management, Service Excellence, Analytical Aptitude; 10 questions already)
- SHRM-SCP-d4s3 — 4.3 Change Management and Analytical Aptitude   (domain: 4. Business (16.5%): Business Acumen, Consultation, Change Management, Service Excellence, Analytical Aptitude; 9 questions already)
- SHRM-SCP-d5s1 — 5.1 Networking and Relationship Building   (domain: 5. Interpersonal (16.5%): Relationship Management and Communication; 9 questions already)
- SHRM-SCP-d5s2 — 5.2 Teamwork, Negotiation and Conflict Management   (domain: 5. Interpersonal (16.5%): Relationship Management and Communication; 10 questions already)
- SHRM-SCP-d5s3 — 5.3 Communication: Delivering Messages, Exchanging Information, Listening   (domain: 5. Interpersonal (16.5%): Relationship Management and Communication; 9 questions already)
- SHRM-SCP-d6s1 — 6.1 Managing a Global Workforce   (domain: 6. Workplace (14%): Managing a Global Workforce, Risk Management, Corporate Social Responsibility, U.S. Employment Law & Regulations; 8 questions already)
- SHRM-SCP-d6s2 — 6.2 Risk Management and Business Continuity   (domain: 6. Workplace (14%): Managing a Global Workforce, Risk Management, Corporate Social Responsibility, U.S. Employment Law & Regulations; 9 questions already)
- SHRM-SCP-d6s3 — 6.3 U.S. Employment Law, Corporate Social Responsibility and Labour Relations   (domain: 6. Workplace (14%): Managing a Global Workforce, Risk Management, Corporate Social Responsibility, U.S. Employment Law & Regulations; 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SHRM-SCP-d1s1: Northwind Logistics now runs twelve sites and its six-person HR team still enters pay by hand at each one. The
- SHRM-SCP-d1s1: Vireo Health is reorganising its people support. One administrator processes invoices, enrolment and payroll i
- SHRM-SCP-d1s1: Marlowe Retail has appointed its first center of excellence for talent development, and the chief people offic
- SHRM-SCP-d1s1: Halcyon Bank reviews its HR metrics and finds that interview volume is up 30% while offer acceptance has falle
- SHRM-SCP-d1s1: Perch Software wants to cut the cost of running payroll and benefits enrolment for 1,400 staff, but its reward
- SHRM-SCP-d1s1: Orenda Foods is rolling out a new HRIS across eight sites, and a vendor is offering AI-assisted screening of a
- SHRM-SCP-d1s1: Larkspur Hotels runs 2,600 staff across eleven properties and wants one HR policy set for the whole group, whi
- SHRM-SCP-d1s1: Wexford Energy has a new HR operating model and the board asks which work the organisation should outsource, w
- SHRM-SCP-d1s2: Quillon Rail is reorganising its engineering function. Half the engineers report to a functional head and half
- SHRM-SCP-d1s2: Ashgrove Motors has missed its quality target for three quarters. The chief executive asks the people director
- SHRM-SCP-d1s2: The same complaint arrives from a different department every quarter at Fenwick Foods: nobody owns the process
- SHRM-SCP-d1s2: Bracken School merges two departments and names a leader for each. After three weeks the new team is polite in
- SHRM-SCP-d1s2: Calder Insurance wants to organise around the claims it settles rather than around its claims, underwriting an
- SHRM-SCP-d1s2: Redwing Freight announces a merger and circulates a new organisation chart on a Friday. Three months later res
- SHRM-SCP-d1s2: Windrow Clinics merged two hospitals and the integration team has produced a detailed plan for merged job fami
- SHRM-SCP-d1s2: Tidewater Transit says its depot structure is right but its punctuality is not, so it wants a new reporting mo
- SHRM-SCP-d1s3: Alder Freight needs two certified welding supervisors within six months. One internal supervisor could be rele
- SHRM-SCP-d1s3: Bracken Foods plans to open a plant in eight months and needs process engineers who do not exist in the organi
- SHRM-SCP-d1s3: Cobalt Retail is losing its experienced shop managers and blaming a lack of skill in younger hires. Exit inter
- SHRM-SCP-d1s3: Lyra Systems has a 9-box grid for its population of 400 managers and no other succession material. The board a
- SHRM-SCP-d1s3: Selwyn Chemicals wants seasonal staff for a three-month production peak each year and has used a mix of perman
- SHRM-SCP-d1s3: Pinewell Energy must cut 60 roles to fund two new offshore sites. The board wants a decision in a fortnight an
- SHRM-SCP-d1s3: Rialto Hotels wants a five-year view of its people, and the plan needs to include the people who will retire a
- SHRM-SCP-d1s3: Meridian Logistics must fill a supervisor role that nobody in the business has held before, and the head of HR
- SHRM-SCP-d1s4: Fernwood Health receives an allegation of falsified attendance records against a senior manager. Two weeks lat
- SHRM-SCP-d1s4: A complaint arrives at Sable Group and the investigator has not decided who will speak to whom. Colleagues alr
- SHRM-SCP-d1s4: Kestrel Logistics must cut travel costs in a sales team where one manager has ignored a documented warning for
- SHRM-SCP-d1s4: Meridian Retail has one handbook written in 2016 and a new policy on remote work that conflicts with it. The b
- SHRM-SCP-d1s4: Cypress Care is served with notice that a union will ballot on a strike over a new scheduling system. The boar
- SHRM-SCP-d1s4: An employee at Ashgrove Services disputes a rota change that cut her shifts. She raises a grievance, and the m
- SHRM-SCP-d1s4: Ferndale Group has a workplace investigation, a live grievance and a union negotiation running at the same pla
- SHRM-SCP-d2s1: Northwind Games needs a senior network engineer and has advertised the role twice with different requirements 
- SHRM-SCP-d2s1: Fairhaven Group must fill 30 site manager roles. Eighteen current team members meet the requirements and want 
- SHRM-SCP-d2s1: Calder Bank has two interview panels using different questions, and the panel that prefers candidates with mor
- SHRM-SCP-d2s1: Sable Logistics makes an offer conditional on a background investigation and a credit check, and the chosen ca
- SHRM-SCP-d2s1: Ashgrove Hotels offers a job to a candidate who asks for more than the band allows, and the hiring director is
- SHRM-SCP-d2s1: Ridgeway Health hires 60 people a month and the recruiter has no time for anything but advertising and schedul
- SHRM-SCP-d2s1: Larkspur Retail knows that candidates who get a clear reply and a realistic preview of the job accept more oft
- SHRM-SCP-d2s1: Bracken Energy has twenty-two vacancies and a six-week deadline, and the board wants a plan that fills them wi
- SHRM-SCP-d2s2: Westmoor Foods has run a supplier video training on a new quality standard and a year later audits still find 
- SHRM-SCP-d2s2: Carrick Steel is building a programme on incident reporting and the designer asks where to start, because the 
- SHRM-SCP-d2s2: Juniper Care wants to teach experienced ward managers a new handover procedure, and the first draft is a 90-sl
- SHRM-SCP-d2s2: Larkspur Energy wants to develop its next generation of plant leaders and has produced a nine-box grid of 120 
- SHRM-SCP-d2s2: Fairhaven Group has one expert who runs the weekly pricing process and whose knowledge is undocumented. The pe
- SHRM-SCP-d2s2: Pinewell Group has run a leadership programme for two years and the board asks for evidence that it works. The
- SHRM-SCP-d2s2: Ridgeway Health is moving its laboratory technicians into a new specialism and wants them to grow rather than 
- SHRM-SCP-d2s2: Sable Logistics wants to develop its supervisors and has asked the people director for a plan for the board. T
- SHRM-SCP-d2s3: Cobalt Foods has an engagement score of 74 out of 100, up on last year, while voluntary turnover in two distri
- SHRM-SCP-d2s3: Northwind Care has an engagement score that has not moved for two years while staff turnover in the service te
- SHRM-SCP-d2s3: Juniper Stores runs an appraisal once a year and managers write their ratings in a week. Goals are written in 
- SHRM-SCP-d2s3: Ridgeway Health wants to raise engagement and has asked whether ward staff should be allowed to move between d
- SHRM-SCP-d2s3: Pinewell Group has an engagement score of 61, and the chief executive wants a campaign. The people director se
- SHRM-SCP-d2s3: Westmoor Group wants to recognise the engineers who solved a production outage without being asked, and the re
- SHRM-SCP-d2s3: Halcyon Hotels wants to lift engagement across the estate. Two options are on the table: one adds autonomy to 
- SHRM-SCP-d2s4: Elmwood Group wants to compare its engineering pay with the market and has bought a remuneration survey. The s
- SHRM-SCP-d2s4: Calder Marine pays its engineers below market and its sales staff well above it, and the board wants one acros
- SHRM-SCP-d2s4: Westmoor Group has two employees on the same job title earning 14% apart, and neither difference is explained 
- SHRM-SCP-d2s4: Halcyon Group pays for three medical schemes and only 31% of eligible staff join any of them. The finance dire
- SHRM-SCP-d2s4: Juniper Group opens a plant abroad and must design rewards for one hundred and twenty expatriates on two-year 
- SHRM-SCP-d2s4: Sable Logistics wants to report on its reward package to the board at the end of the year, and the rewards dir
- SHRM-SCP-d2s4: Meridian Health must design rewards for shift workers, part-time staff and executives, and the board wants one
- SHRM-SCP-d3s1: Kestrel Group appoints a new head of HR who finds a reward redesign announced by the previous director and a b
- SHRM-SCP-d3s1: Northwind Care has a new head of HR who has written a vision for the HR function. The chief executive reads it
- SHRM-SCP-d3s1: Sable Logistics runs a manager development programme that has delivered 400 sessions, and the board asks wheth
- SHRM-SCP-d3s1: Ridgeway Energy must introduce a new performance process, and the finance director is openly sceptical. The he
- SHRM-SCP-d3s1: Halcyon Group has lost two plant managers this year, and the exit interviews cite micromanagement. The head of
- SHRM-SCP-d3s1: Pinewell Group has run a leadership programme for three years and the chief executive wants a case for renewin
- SHRM-SCP-d3s1: Juniper Stores has appointed a new HR director, and the previous strategy was written for a business the group
- SHRM-SCP-d3s1: Westmoor Group has asked HR to introduce a mentoring scheme, and the head of HR has never run one. Which point
- SHRM-SCP-d3s1: Calder Marine has approved a new career framework, and the head of HR must get 600 managers to use it in pract
- SHRM-SCP-d3s1: Larkspur Retail asks the head of HR to set a direction for the function while the group is losing two senior l
- SHRM-SCP-d3s2: Cobalt Group has a senior buyer whose brother-in-law owns a supplier she has just approved. The people directo
- SHRM-SCP-d3s2: Ashgrove Hotels has a flexible working policy and a manager has refused a request without recording any reason
- SHRM-SCP-d3s2: Westmoor Group publishes values that talk about fairness, and the reward process the HR team runs produces lar
- SHRM-SCP-d3s2: Juniper Care has run an annual ethics module for 400 staff, and a new auditor asks how employees find the stan
- SHRM-SCP-d3s2: Pinewell Group must decide whether to report a data privacy incident to a regulator, and the legal advice, the
- SHRM-SCP-d3s2: Larkspur Retail asks the head of HR how to raise a conflict of interest that was declared in good faith and no
- SHRM-SCP-d3s2: Calder Group trains managers on bias, and the head of HR is asked how the programme will show that it worked i
- SHRM-SCP-d3s2: Sable Logistics is reviewing its ethics reporting channel, and the people director asks what good practice loo
- SHRM-SCP-d3s2: Ridgeway Health is investigating an allegation that a senior clinician breached a patient confidentiality rule
- SHRM-SCP-d3s2: Calder Group's ethics committee has to respond to a pattern of small expenses claimed without receipts by a te
- SHRM-SCP-d3s3: Meridian Foods operates in fourteen countries and the inclusion survey shows a wide gap between headquarters a
- SHRM-SCP-d3s3: A senior sales manager at Meridian Foods has said the company is hiring the right kind of person, and colleagu
- SHRM-SCP-d3s3: Halcyon Group has fourteen countries and wants one inclusion programme, but the legal position on caregiver le
- SHRM-SCP-d3s3: Westmoor Group offers caregiver options and paid leave in some countries but not others, and the people direct
- SHRM-SCP-d3s3: Pinewell Group interviews candidates in pairs and one panel member consistently favours the candidate from the
- SHRM-SCP-d3s3: Juniper Stores has improved the diversity of its applicant pool over the past year, and the board asks whether
- SHRM-SCP-d3s3: Ridgeway Energy has one candidate assessed in a lively panel meeting and another assessed in a written exercis
- SHRM-SCP-d3s3: Sable Logistics has a caregiver in its workforce and needs to design the inclusion infrastructure that support
- SHRM-SCP-d3s3: Calder Group wants to know whether its inclusive culture is working, and the people director must report to th
- SHRM-SCP-d4s1: Halcyon Foods must fund a management development programme, and the CFO has asked the people director for a bu
- SHRM-SCP-d4s1: Northwind Textiles employs 4,000 people and a new legal requirement on working hours will change every shift p
- SHRM-SCP-d4s1: The commercial director at Fairhaven Group will not fund a leadership programme because sales turnover is high
- SHRM-SCP-d4s1: Pinewell Group wants to know whether an HR initiative is worth funding, and the people director has the cost, 
- SHRM-SCP-d4s1: Juniper Retail has to write an HR strategy, and the people director is told to express the organisation's stra
- SHRM-SCP-d4s1: Larkspur Energy wants HR to understand how it competes before any people plan is written, and the people direc
- SHRM-SCP-d4s1: Sable Logistics has two business cases for HR initiatives and the board must choose between them at its next m
- SHRM-SCP-d4s1: Halcyon Foods must show the board that a people initiative is worth funding, and the board has asked for the r
- SHRM-SCP-d4s1: Halcyon Foods must show its board that a people initiative is worth funding, and the board has asked for the r
- SHRM-SCP-d4s2: Ridgeway Hotels has three stakeholders describing one HR problem in three different ways. The people director 
- SHRM-SCP-d4s2: Calder Group is moving to a central hiring system, and the regional managers will be responsible for the final
- SHRM-SCP-d4s2: The finance director at Westmoor Retail says a shared HR service is unnecessary because managers can ask HR di
- SHRM-SCP-d4s2: Sable Logistics has launched a new performance system, and six months later the hiring managers are still usin
- SHRM-SCP-d4s2: Pinewell Group has asked HR to run a change that most of the managers think is unnecessary, and the head of HR
- SHRM-SCP-d4s2: Halcyon Foods has a shared service and requests arrive by email to six different people, with no record of wha
- SHRM-SCP-d4s2: Ridgeway Energy must advise a plant manager on a new absence procedure, and the people director has to decide 
- SHRM-SCP-d4s2: Larkspur Group is consulting on a workforce problem, and the people director is choosing how to run the engage
- SHRM-SCP-d4s2: Calder Media has a service request that nobody will own, because two teams both assume the other one handles i
- SHRM-SCP-d4s2: Ridgeway Energy's operations director has asked HR to cut the cost of the recruitment agency contract by half,
- SHRM-SCP-d4s3: Westmoor Group replaced its recruitment system, but the hiring managers quietly kept using the old process. Th
- SHRM-SCP-d4s3: Halcyon Foods has a vacancy rate it cannot explain and the data available includes payroll, engagement scores 
- SHRM-SCP-d4s3: The people director at Pinewell Group presents a bar chart of turnover by site to the board, and the vertical 
- SHRM-SCP-d4s3: Larkspur Energy wants to predict which new hires will leave within a year, and the data team offers a predicti
- SHRM-SCP-d4s3: Sable Logistics must decide where to put a scarce budget for retention work, and the head of HR has data from 
- SHRM-SCP-d4s3: Calder Group is rolling out a new absence policy, and the executives want the change to be judged against some
- SHRM-SCP-d4s3: Ridgeway Energy wants to show the board that a wellbeing programme is worth funding, and the finance director 
- SHRM-SCP-d4s3: Juniper Stores has run a change across two sites, and one has adopted the new way of working while the other h
- SHRM-SCP-d4s3: Pinewell Group must show the board that an HR change has worked, and the head of HR has the data and the board
- SHRM-SCP-d5s1: Kestrel Group is opening a plant in a country where the HR team has no relationships, and the site needs a lab
- SHRM-SCP-d5s1: The head of HR at Westmoor Energy wants the IT security lead to release access for a new payroll system by Fri
- SHRM-SCP-d5s1: Ridgeway Foods is restructuring two departments whose leaders disagree about everything. The people director h
- SHRM-SCP-d5s1: Sable Logistics is consulting on a shift pattern that will affect the plant, the distribution centre and the r
- SHRM-SCP-d5s1: Halcyon Group has hired two senior HR people who do not talk to each other, and the head of HR wants them work
- SHRM-SCP-d5s1: The head of HR at Fairhaven Group is told that the network she relies on consists of two people she joined at 
- SHRM-SCP-d5s1: A senior HR professional is asked how she maintains the relationships with the people who use the HR function 
- SHRM-SCP-d5s1: Pinewell Group is choosing a relationship approach for a new HR initiative that the board will fund, and the p
- SHRM-SCP-d5s1: Calder Media has an HR advisory board of eight people, and one of them has never spoken in the two years of th
- SHRM-SCP-d5s2: Larkspur Energy integrates a new site whose managers refuse to join the weekly regional video call, and two of
- SHRM-SCP-d5s2: Calder Group negotiates a relocation package with a key executive, and the executive is holding out for a high
- SHRM-SCP-d5s2: Two managers at Fairhaven Group disagree about the shift pattern, and each says the other is being unreasonabl
- SHRM-SCP-d5s2: Ridgeway Foods has a hybrid team of employees, contractors and remote staff who work together on one product. 
- SHRM-SCP-d5s2: Halcyon Group has a conflict between a manager and a team member that has already been to the manager's own ma
- SHRM-SCP-d5s2: Sable Logistics asks a team to change a working method, and the team argues about it for two meetings before a
- SHRM-SCP-d5s2: Pinewell Group has a hybrid team that has agreed that no decisions may be made in a meeting unless remote staf
- SHRM-SCP-d5s2: Calder Media has a negotiation with a supplier that has stalled over price for three months, and the people di
- SHRM-SCP-d5s2: Ridgeway Energy has a conflict between two teams over who owns a shared process, and both teams are correct ab
- SHRM-SCP-d5s2: Calder Media's two project teams have a long-running conflict over who owns a shared service, and the sponsor 
- SHRM-SCP-d5s3: Meridian Group announces a change to its bonus scheme, and the questions about pay in the first week after the
- SHRM-SCP-d5s3: At Westmoor Retail, the people director must announce a closure of one site to 400 people, many of whom have a
- SHRM-SCP-d5s3: Halcyon Foods has asked the people director to help non-HR managers communicate a difficult policy change to t
- SHRM-SCP-d5s3: Ridgeway Energy is preparing to present a redundancy consultation to senior leaders, and the people director w
- SHRM-SCP-d5s3: The people director at Pinewell Group receives critical feedback on a policy consultation, and a colleague adv
- SHRM-SCP-d5s3: Sable Logistics has two candidates for a plant manager, and the interview panel disagrees sharply about the fi
- SHRM-SCP-d5s3: Calder Media has to brief managers on a difficult policy, and the people director is choosing how to handle th
- SHRM-SCP-d5s3: Larkspur Group must communicate HR's strategy to senior leaders and to the HR team at once, and the people dir
- SHRM-SCP-d5s3: Westmoor Retail ran a consultation on a new policy and received 200 comments, many of them long and detailed. 
- SHRM-SCP-d6s1: Tidewater Systems has engineers working across three countries and one of them is in the United States on an H
- SHRM-SCP-d6s1: Halcyon Group wants to move a block of work from its delivery centre to a team in another country, and the boa
- SHRM-SCP-d6s1: Fairhaven Group sends engineers on two-year assignments, and both of them are returning early without completi
- SHRM-SCP-d6s1: Sable Logistics has three countries using three different definitions of the same engineering role, and work c
- SHRM-SCP-d6s1: Calder Energy is deciding whether to keep a supply chain in one country or spread it across three, and the hea
- SHRM-SCP-d6s1: Ridgeway Energy has to give a global team one set of HR rules, and the local managers object that their countr
- SHRM-SCP-d6s1: Westmoor Foods has opened a plant abroad, and the sponsor of two skilled workers' visas has asked for a paymen
- SHRM-SCP-d6s1: Halcyon Group assesses every employee in every country on the same criteria, and the local managers say the cr
- SHRM-SCP-d6s2: Northwind Foods must answer what would stop the business if the worst happened in a plant, and the people dire
- SHRM-SCP-d6s2: Pinewell Group has two workplace risks, and one can be costed while the other, an insider with access to the f
- SHRM-SCP-d6s2: Halcyon Foods has a plant emergency plan and a business recovery plan, and the board has asked which of the tw
- SHRM-SCP-d6s2: Westmoor Energy has had a serious near miss on a rig, and the board wants to know what the organisation actual
- SHRM-SCP-d6s2: Calder Media has a risk register in which every risk is rated high, and the board has asked which one to fund 
- SHRM-SCP-d6s2: Ridgeway Foods has a clear risk register, and the people director now has to write the treatment for each risk
- SHRM-SCP-d6s2: Calder Group has a chemical plant and a call centre, and the people director is writing the risk management pl
- SHRM-SCP-d6s2: Larkspur Energy has a risk register that is three years old, and the people director has been asked to review 
- SHRM-SCP-d6s2: Larkspur Energy's board has asked for the risk register to be presented, and two of the risks on it are close 
- SHRM-SCP-d6s3: A supervisor at Halcyon Foods wants to withdraw an offer after a background check returns an adverse report, a
- SHRM-SCP-d6s3: Sable Logistics has written its overtime guidance from a handbook drafted in 2019, and the federal overtime ru
- SHRM-SCP-d6s3: Calder Energy is considering a closure of one plant with 220 employees, and the people director is checking wh
- SHRM-SCP-d6s3: Westmoor Group has two acquired firms with different pay bands for the same work, and the board asks what the 
- SHRM-SCP-d6s3: Kestrel Group wants a corporate social responsibility strategy, and the people director has to take it to the 
- SHRM-SCP-d6s3: Calder Group has a question about a union campaign at one of its sites, and the head of HR must decide how to 
- SHRM-SCP-d6s3: Pinewell Group has a legal question that depends on how two statutes interact with each other, and the people 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
