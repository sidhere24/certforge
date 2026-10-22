# GCP-GENAI-LEADER — Google Cloud Generative AI Leader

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

- **Exam code:** GCP-GENAI-LEADER
- **Course slug:** gcp-generative-ai-leader
- **Examining body:** Google Cloud
- **The bank has 161 questions. The floor is 300, so it needs 139 more — this round should bring 40.**

## The published blueprint

Domain 1: Fundamentals of gen AI (~30%)
Domain 2: Google Cloud’s gen AI offerings (~35%)
Domain 3: Techniques to improve gen AI model output (~20%)
Domain 4: Business strategies for a successful gen AI solution (~15%)

## Where the facts come from

- the examination page: https://cloud.google.com/certification/generative-ai-leader

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-GENAI-LEADER-d1s1 — 1.1 What generative AI is, and what it is not   (domain: Domain 1: Fundamentals of gen AI (~30%); 12 questions already)
- GCP-GENAI-LEADER-d1s2 — 1.2 Data readiness: what a model can actually learn from   (domain: Domain 1: Fundamentals of gen AI (~30%); 12 questions already)
- GCP-GENAI-LEADER-d1s3 — 1.3 The five layers of the generative AI landscape   (domain: Domain 1: Fundamentals of gen AI (~30%); 12 questions already)
- GCP-GENAI-LEADER-d1s4 — 1.4 Google’s foundation models: Gemini, Gemma, Imagen and Veo   (domain: Domain 1: Fundamentals of gen AI (~30%); 12 questions already)
- GCP-GENAI-LEADER-d2s1 — 2.1 Why Google Cloud for generative AI   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%); 11 questions already)
- GCP-GENAI-LEADER-d2s2 — 2.2 Prebuilt generative AI for the business: the Gemini app, Gemini Enterprise and Workspace   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%); 11 questions already)
- GCP-GENAI-LEADER-d2s3 — 2.3 Search and the Customer Engagement Suite   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%); 11 questions already)
- GCP-GENAI-LEADER-d2s4 — 2.4 Building with AI: the platform, Model Garden, AutoML and RAG   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%); 11 questions already)
- GCP-GENAI-LEADER-d2s5 — 2.5 What agent tooling is for: extensions, functions, data stores and plugins   (domain: Domain 2: Google Cloud’s gen AI offerings (~35%); 11 questions already)
- GCP-GENAI-LEADER-d3s1 — 3.1 What foundation models get wrong, and how to fix it   (domain: Domain 3: Techniques to improve gen AI model output (~20%); 12 questions already)
- GCP-GENAI-LEADER-d3s2 — 3.2 Prompt engineering: the techniques and when each one pays   (domain: Domain 3: Techniques to improve gen AI model output (~20%); 11 questions already)
- GCP-GENAI-LEADER-d3s3 — 3.3 Grounding: three kinds of source, and the settings that shape the answer   (domain: Domain 3: Techniques to improve gen AI model output (~20%); 11 questions already)
- GCP-GENAI-LEADER-d4s1 — 4.1 Making the business case and adopting gen AI   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%); 8 questions already)
- GCP-GENAI-LEADER-d4s2 — 4.2 Secure AI: the framework and the controls   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%); 8 questions already)
- GCP-GENAI-LEADER-d4s3 — 4.3 Responsible AI: transparency, privacy, fairness and accountability   (domain: Domain 4: Business strategies for a successful gen AI solution (~15%); 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-GENAI-LEADER-d1s1: Northwind Insurance wants a service that reads new claim emails and writes a first-draft summary for the adjus
- GCP-GENAI-LEADER-d1s1: Alder & Frost is deciding whether to license a general foundation model or build a bespoke model for its docum
- GCP-GENAI-LEADER-d1s1: Westmere Retail has three years of purchase history and wants to group shoppers who buy similar things, but no
- GCP-GENAI-LEADER-d1s1: Harbourline Logistics is comparing two proposals for a new operations assistant, and the board wants to know w
- GCP-GENAI-LEADER-d1s1: Vellum Studio wants campaign artwork generated from typed descriptions for a seasonal launch, and the brief sa
- GCP-GENAI-LEADER-d1s1: Marchmont Legal asks whether a model can be made to answer using the firm’s own precedents on every request, w
- GCP-GENAI-LEADER-d1s1: Sunridge Media is choosing a foundation model for a service that has to read a long contract, answer a colleag
- GCP-GENAI-LEADER-d1s1: Redcliff Energy’s analyst asks a model a question about a private drilling report, and the model answers with 
- GCP-GENAI-LEADER-d1s1: Northwind Insurance wants a model that can read a scanned policy document and answer a question about it in th
- GCP-GENAI-LEADER-d1s1: Westmere Retail has three years of sales history and no labels, and the board wants to know which products sel
- GCP-GENAI-LEADER-d1s1: Alder & Frost is planning its first generative AI project and the board asks how many stages sit between the r
- GCP-GENAI-LEADER-d1s1: Calder Motors is choosing between two candidate models for a service that must answer questions about long veh
- GCP-GENAI-LEADER-d1s2: A retailer’s data team describes the order history as a table with typed columns for date, store, product and 
- GCP-GENAI-LEADER-d1s2: CivicArchive holds scanned letters, photographs of receipts and recorded voicemail, with no file naming or ind
- GCP-GENAI-LEADER-d1s2: Finchley Health is preparing a triage assistant for its contact centre, and the programme lead wants the data 
- GCP-GENAI-LEADER-d1s2: Meadowbank Retail has three years of transactions, and roughly one in nine rows has no customer identifier whi
- GCP-GENAI-LEADER-d1s2: A law firm wants a system that answers questions about its own precedents, and the assistant keeps answering a
- GCP-GENAI-LEADER-d1s2: A museum holds two collections and the archivist is preparing one of them for a retrieval system, so the two d
- GCP-GENAI-LEADER-d1s2: A data team at Ashcombe labels forty thousand support tickets as billing, technical or account, and then fine-
- GCP-GENAI-LEADER-d1s2: A programme board is about to approve a customer-facing generative AI project and wants the data readiness que
- GCP-GENAI-LEADER-d1s2: Redwood Logistics has customer records in two systems, one with clean columns and one with free-text notes fro
- GCP-GENAI-LEADER-d1s2: Fairwater Energy wants its models to draw only on data the company owns and controls, and the board is weighin
- GCP-GENAI-LEADER-d1s2: Calder Motors has six years of sensor readings from its vehicles and the team wants to use them. The data lead
- GCP-GENAI-LEADER-d1s2: Westmere Retail wants a model to recommend products to shoppers and needs to judge whether it can be trusted f
- GCP-GENAI-LEADER-d1s3: Northgate Foods wants a service that checks stock levels, decides when to reorder and places the order itself 
- GCP-GENAI-LEADER-d1s3: A technology director at Fenwick is writing the glossary for a proposal and needs the platform and application
- GCP-GENAI-LEADER-d1s3: A hospital network is choosing where to sit in the generative AI landscape and the board wants the layers desc
- GCP-GENAI-LEADER-d1s3: A finance team buys a finished forecasting product from a software vendor and cannot change how it works at al
- GCP-GENAI-LEADER-d1s3: A team is choosing where to buy generative AI and it wants a managed place to embed documents, call models and
- GCP-GENAI-LEADER-d1s3: A chief information officer is explaining to the board how responsibility changes as a business moves up the s
- GCP-GENAI-LEADER-d1s3: An architect at Larkspur is asked which components the blueprint places in the infrastructure layer, and the a
- GCP-GENAI-LEADER-d1s3: A product owner is comparing buying an application with building an agent, and the sponsor has asked for the t
- GCP-GENAI-LEADER-d1s3: Halewood Energy's board asks the technology lead to place the company in the generative AI landscape so it can
- GCP-GENAI-LEADER-d1s3: Pinecrest Travel has bought model capacity and now needs a place to build the applications that use it. The bo
- GCP-GENAI-LEADER-d1s3: Cobalt Analytics wants an assistant that can read the request, plan the steps and call the company's own syste
- GCP-GENAI-LEADER-d1s3: Arden Pharmaceuticals has chosen a foundation model and is now deciding what to build around it. The board ask
- GCP-GENAI-LEADER-d1s4: Briarwood Furniture wants to put each sofa in its catalogue photograph into a newly styled living room while t
- GCP-GENAI-LEADER-d1s4: A diagnostics company cannot send patient records to any hosted service and has to keep everything inside its 
- GCP-GENAI-LEADER-d1s4: A product manager is choosing a model family for a new service and the team has to get the names right. Which 
- GCP-GENAI-LEADER-d1s4: A marketing team at Fenmoor needs a short jingle for a video advert and has to choose the family that produces
- GCP-GENAI-LEADER-d1s4: A bank has to explain the difference in business model between two model families to its board, and the wordin
- GCP-GENAI-LEADER-d1s4: A support tool has to read a customer’s screenshot as well as their message and answer in the same natural lan
- GCP-GENAI-LEADER-d1s4: A council is choosing a model for a public information service and the team has to work from the published cri
- GCP-GENAI-LEADER-d1s4: A trainer is asked why the exam guide warns candidates not to treat four model families as one ranked list, an
- GCP-GENAI-LEADER-d1s4: Silverbrook Studios wants to generate short marketing videos for a product launch and has been told which fami
- GCP-GENAI-LEADER-d1s4: Northwind Insurance wants a model it can download, adapt to its own vocabulary and run inside its own environm
- GCP-GENAI-LEADER-d1s4: Fairwater Energy is comparing Google's model families for a proof of concept and asks the lead which family it
- GCP-GENAI-LEADER-d1s4: Halcyon Travel's board wants to know which of Google's model families to evaluate first for an assistant that 
- GCP-GENAI-LEADER-d2s1: Kestrel Publishing keeps its manuscripts inside a corporate project and will not send them to any third-party 
- GCP-GENAI-LEADER-d2s1: Fernbank Group is choosing a cloud for its generative AI programme and the infrastructure architect asks which
- GCP-GENAI-LEADER-d2s1: A chief information security officer at Cairnmoor Health is reading a vendor proposal and needs to separate th
- GCP-GENAI-LEADER-d2s1: A retail analyst at Lyddington who has never written code wants to try a prototype this week, and the business
- GCP-GENAI-LEADER-d2s1: Thornbury Analytics is reading a proposal that stresses the platform’s open approach, and the technology lead 
- GCP-GENAI-LEADER-d2s1: A chief executive at Northwind Foods asks what "enterprise-ready" actually buys the organisation, and the answ
- GCP-GENAI-LEADER-d2s1: A consultancy proposes running a customer’s generative AI workload on Google Cloud, and the client asks how th
- GCP-GENAI-LEADER-d2s1: A risk committee asks the technology lead what the AI-first approach means for the platform the organisation i
- GCP-GENAI-LEADER-d2s1: Calder Motors' board is asking why the company should run its generative AI work on Google Cloud rather than o
- GCP-GENAI-LEADER-d2s1: Arden Pharmaceuticals is writing its board paper on where the company should run generative AI workloads and t
- GCP-GENAI-LEADER-d2s1: Pinecrest Travel's marketing team wants to try generative AI this quarter without hiring a machine learning te
- GCP-GENAI-LEADER-d2s2: Marlowe Chambers wants every fee-earner to use one research assistant built on the firm’s precedent, with the 
- GCP-GENAI-LEADER-d2s2: A customer at Belmar Logistics asks what a Gem gives them that a deployed agent does not, and the answer has t
- GCP-GENAI-LEADER-d2s2: A pharmaceutical group is choosing between the prebuilt products for an internal assistant, and the committee 
- GCP-GENAI-LEADER-d2s2: A manufacturer wants an assistant that can look up a live inventory figure and then draft a purchase order for
- GCP-GENAI-LEADER-d2s2: A question goes to the procurement team at Harrowgate about where the work actually happens with Gemini for Go
- GCP-GENAI-LEADER-d2s2: A financial services firm wants an assistant that can read a contract, pull a clause from the firm’s precedent
- GCP-GENAI-LEADER-d2s2: A review panel at Waverly Group is checking which features the blueprint names inside Gemini Enterprise, and w
- GCP-GENAI-LEADER-d2s2: A business at Cobblestone Park wants a quick, low-commitment way to standardise how its people answer customer
- GCP-GENAI-LEADER-d2s2: Westmere Retail's board wants employees to use a conversational assistant with their own saved instructions fo
- GCP-GENAI-LEADER-d2s2: Cobalt Analytics has staff on Google Workspace who want drafting help inside the tools they already use. The b
- GCP-GENAI-LEADER-d2s2: Redwood Logistics wants one enterprise product that can search across company documents in text and images and
- GCP-GENAI-LEADER-d2s3: An insurance broker wants a website assistant that answers only from the firm’s own policy wording, and the co
- GCP-GENAI-LEADER-d2s3: A utility’s contact centre wants to shorten calls, and the union has insisted that the customer always speaks 
- GCP-GENAI-LEADER-d2s3: A bank is planning its contact centre build and the steering group wants the four parts of the suite and their
- GCP-GENAI-LEADER-d2s3: A hospital network asks an assistant to answer questions about the trust’s own clinical guidelines, and only s
- GCP-GENAI-LEADER-d2s3: A travel company wants its website assistant to answer questions about current world events as well as about i
- GCP-GENAI-LEADER-d2s3: The head of service at Pinewood Utilities asks how the two external search offerings differ in risk, because t
- GCP-GENAI-LEADER-d2s3: A contact centre leader at Fernhill has to choose the product set, and the two questions that should come firs
- GCP-GENAI-LEADER-d2s3: A retailer’s website assistant answers questions about delivery policy, but a customer with a damaged order is
- GCP-GENAI-LEADER-d2s3: Silverbrook Studios wants its website assistant to answer questions using what is on the open web as well as w
- GCP-GENAI-LEADER-d2s3: Fairwater Energy's call centre wants an assistant that drafts the agent's reply for the customer and brings up
- GCP-GENAI-LEADER-d2s3: Northwind Insurance wants to review what customers actually asked across a year of calls and find the themes, 
- GCP-GENAI-LEADER-d2s4: A legal team needs an assistant over its precedent corpus this quarter, and the corpus is the thing that makes
- GCP-GENAI-LEADER-d2s4: Six months on, the assistant’s answers are right but the retrieval keeps returning the wrong section of a long
- GCP-GENAI-LEADER-d2s4: A retailer wants a model it can use to classify product images into twelve categories, and it has no machine l
- GCP-GENAI-LEADER-d2s4: A team at Silverlake has a bespoke claims workflow with seven specific system calls, and the sponsor wants to 
- GCP-GENAI-LEADER-d2s4: A team at Trellick asks what the platform search service actually contributes to its enterprise agent, because
- GCP-GENAI-LEADER-d2s4: A platform team at Glenhaven is listing the developer surface it can offer business units, and needs the true 
- GCP-GENAI-LEADER-d2s4: A team at Blackthorn is told that retrieval-augmented generation will make their assistant accurate in general
- GCP-GENAI-LEADER-d2s4: A team at Cavendish is weighing the managed retrieval pipeline against the component APIs and wants the trade 
- GCP-GENAI-LEADER-d2s4: Halewood Energy's developers want to browse the catalogue of available models, check what each one can do and 
- GCP-GENAI-LEADER-d2s4: Pinecrest Travel wants its assistant to answer from the company's own documents, and the team would rather not
- GCP-GENAI-LEADER-d2s4: Arden Pharmaceuticals wants to build an agent that follows its own steps, calls its own systems and checks its
- GCP-GENAI-LEADER-d2s5: A facilities firm wants its agent to open a work order in a system that only the firm uses, with a fixed seven
- GCP-GENAI-LEADER-d2s5: A voice-based agent at Stonebridge must transcribe what the caller says and read the reply aloud afterwards, a
- GCP-GENAI-LEADER-d2s5: An agent has to read a supplier’s PDF invoice, detect the invoice number and the total, and then place a purch
- GCP-GENAI-LEADER-d2s5: A team wants the fastest route to a working agent whose workflow is four states with two transitions, and the 
- GCP-GENAI-LEADER-d2s5: A company already uses Cloud Storage for customer photographs and wants the agent to write new images back int
- GCP-GENAI-LEADER-d2s5: An architect is asked to explain the difference between the two places a team can build an agent, and the answ
- GCP-GENAI-LEADER-d2s5: The blueprint describes a data store as a separate kind of tool from a function, and a developer asks why. Whi
- GCP-GENAI-LEADER-d2s5: A team has written a small piece of business logic that the agent should call and that must run on demand with
- GCP-GENAI-LEADER-d2s5: Calder Motors wants its agent to look up a customer's contract in a company database and then email the result
- GCP-GENAI-LEADER-d2s5: Westmere Retail wants an agent that can work out the discount an order qualifies for, and the guide describes 
- GCP-GENAI-LEADER-d2s5: Redwood Logistics has developers prototyping an agent in a browser before committing anything to production, a
- GCP-GENAI-LEADER-d3s1: A legal assistant’s summaries sometimes contain a clause that is not in the source contract, and the team beli
- GCP-GENAI-LEADER-d3s1: A retailer’s assistant knows the products and prices but writes in the wrong format and never uses the brand’s
- GCP-GENAI-LEADER-d3s1: The team at Beaumont Legal asks which two limitations of a foundation model retrieval-augmented generation add
- GCP-GENAI-LEADER-d3s1: A business has a chatbot for its employee handbook, the answers are factually fine, and the model keeps ignori
- GCP-GENAI-LEADER-d3s1: An agent at Halliwell writes its own recommendations to customers, and a supervisor approves anything above a 
- GCP-GENAI-LEADER-d3s1: A team has a live assistant and wants to know whether it has quietly got worse without anyone changing it. Whi
- GCP-GENAI-LEADER-d3s1: A product team at Oakhurst asks what a key performance indicator does inside a generative AI system, because t
- GCP-GENAI-LEADER-d3s1: A retail team retrains a demand model every week and keeps getting inconsistent results between runs, and the 
- GCP-GENAI-LEADER-d3s1: Alder & Frost's assistant confidently states a regulation that was introduced after the model's training data 
- GCP-GENAI-LEADER-d3s1: Fairwater Energy is reviewing a generative AI rollout and the board wants to know how the guide says to keep a
- GCP-GENAI-LEADER-d3s1: Westmere Retail wants a generated answer to be checked by a person before it reaches a customer, and the board
- GCP-GENAI-LEADER-d3s1: Northwind Insurance's board wants to know how the guide says to address a model that invents details it does n
- GCP-GENAI-LEADER-d3s2: A support team wants every reply to a complaint to have three parts, and the model keeps returning a single fl
- GCP-GENAI-LEADER-d3s2: A tax assistant must check a set of interlocking conditions and then say whether the taxpayer qualifies, and t
- GCP-GENAI-LEADER-d3s2: A team at Kingsmead is choosing between the core prompting techniques and needs the differences stated precise
- GCP-GENAI-LEADER-d3s2: A bank wants its assistant to use only the policy wording it is given and to say so when the policy is silent,
- GCP-GENAI-LEADER-d3s2: An agent at Netherby has to look up a policy in a knowledge base, read the result and then write an answer, an
- GCP-GENAI-LEADER-d3s2: A team at Fenmarsh has a model that ignores a formatting instruction, and the architect is asked what to try b
- GCP-GENAI-LEADER-d3s2: An operations manager asks why breaking a document review into several smaller requests beats one long request
- GCP-GENAI-LEADER-d3s2: A business at Ravensworth asks when it is worth paying for chain-of-thought prompting across its whole assista
- GCP-GENAI-LEADER-d3s2: Pinecrest Travel's support team wants a model that already knows the format their replies should take, and the
- GCP-GENAI-LEADER-d3s2: Halcyon Travel's board wants to break one complex research request into a sequence of smaller steps, each usin
- GCP-GENAI-LEADER-d3s2: Arden Pharmaceuticals wants the model to think through a problem step by step and then act, and the board asks
- GCP-GENAI-LEADER-d3s3: A consumer goods company wants its assistant to answer whether a product is currently recalled in a particular
- GCP-GENAI-LEADER-d3s3: A legal assistant cites a clause that is not in the contract the user uploaded, even though the retrieval syst
- GCP-GENAI-LEADER-d3s3: A procurement team at Elmhurst is comparing the three grounding offerings and needs the differences stated pre
- GCP-GENAI-LEADER-d3s3: A draft summary at Grangeford keeps running past the point where it is useful, even though the instruction say
- GCP-GENAI-LEADER-d3s3: A team at Westport wants a chatbot for drafting marketing copy with more variety than a factual assistant woul
- GCP-GENAI-LEADER-d3s3: A project lead at Highclere has to approve a grounding approach and wants the two questions that shape it iden
- GCP-GENAI-LEADER-d3s3: An engineer asks how temperature and top-p differ, and the answer has to be right because the two settings are
- GCP-GENAI-LEADER-d3s3: A regulated insurer needs every answer about its own underwriting rules to be traceable to a policy clause, an
- GCP-GENAI-LEADER-d3s3: Cobalt Analytics wants its assistant to answer from the company's own policies, and the board asks which kind 
- GCP-GENAI-LEADER-d3s3: Halewood Energy's board asks which setting controls how creative or predictable the model's answers are, and t
- GCP-GENAI-LEADER-d3s3: Silverbrook Studios' board wants the assistant to answer with information from the open web as well as from th
- GCP-GENAI-LEADER-d4s1: A claims firm wants a model to draft the first-pass assessment on every claim, with a human adjusting it, and 
- GCP-GENAI-LEADER-d4s1: A project reports that the number of prompts sent per week has risen from four hundred to two thousand, and th
- GCP-GENAI-LEADER-d4s1: A programme board at Lindenhurst is writing the measurement rules for a generative AI rollout and wants them r
- GCP-GENAI-LEADER-d4s1: A retailer wants an experience where each customer sees a home page built around what they have bought before,
- GCP-GENAI-LEADER-d4s1: A company has a working prototype and wants to roll it out to the whole department next month, and the plan ha
- GCP-GENAI-LEADER-d4s1: A transformation office at Ashcombe is writing the integration plan for generative AI and needs the steps stat
- GCP-GENAI-LEADER-d4s1: A marketing team wants generated images for every product, with a consistent house style, produced this month.
- GCP-GENAI-LEADER-d4s1: A programme manager asks what a baseline is for in a generative AI project, and the answer has to be the one a
- GCP-GENAI-LEADER-d4s2: An agent reads claim files and drafts settlement recommendations, and it holds a service account with write ac
- GCP-GENAI-LEADER-d4s2: A hostile claim file at Vantage Point contains text designed to make the agent ignore its instructions and rev
- GCP-GENAI-LEADER-d4s2: A security architect at Cobblefield is listing the controls the blueprint names for securing an AI system on G
- GCP-GENAI-LEADER-d4s2: A project team says the agent is internal, so it can be exempted from the usual access checks, and the archite
- GCP-GENAI-LEADER-d4s2: A board member at Marchmont asks what the Secure AI Framework actually commits the organisation to, and the an
- GCP-GENAI-LEADER-d4s2: A reviewer asks what Security Command Center is described as covering in the blueprint, and the two concerns h
- GCP-GENAI-LEADER-d4s2: An agent has to call a customer database and a payment system, and the security review has to agree an arrange
- GCP-GENAI-LEADER-d4s2: A security lead at Woodmere asks why security has to run through the machine learning lifecycle rather than be
- GCP-GENAI-LEADER-d4s3: A bank replaces customer names and addresses in its training set with codes and keeps the key in a separate sy
- GCP-GENAI-LEADER-d4s3: A bank is planning how it will describe its responsible AI commitments to a regulator, and the distinctions ha
- GCP-GENAI-LEADER-d4s3: A hiring model reproduces the historic pattern in which one group of applicants was rejected far more often, a
- GCP-GENAI-LEADER-d4s3: A customer asks why their loan application was declined by an automated system, and the regulator wants the an
- GCP-GENAI-LEADER-d4s3: A shared retrieval index serves several customer-facing assistants, and one customer’s data appears in another
- GCP-GENAI-LEADER-d4s3: A university at Brackenbury is reviewing how its admissions model handles bias, and the reviewer needs the rel
- GCP-GENAI-LEADER-d4s3: A business is asked how it makes a model’s limitations clear to the people who use it, and the answer has to s
- GCP-GENAI-LEADER-d4s3: A policy lead at Stonehedge asks about the relationship between transparency and explainability, and the two a

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
