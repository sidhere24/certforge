# MS-AI-901 — Microsoft Certified: Azure and AI Fundamentals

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

- **Exam code:** MS-AI-901
- **Course slug:** ms-azure-ai-fundamentals
- **Examining body:** Microsoft
- **The bank has 156 questions. The floor is 300, so it needs 144 more — this round should bring 40.**

## The published blueprint

Identify AI concepts and capabilities (40-45%)
Implement AI solutions by using Microsoft Foundry (55-60%)

## Where the facts come from

- the examination page: https://learn.microsoft.com/en-us/credentials/certifications/ai-901/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- MS-AI-901-d1s1 — 1.1 What artificial intelligence is, and the AI workloads you need to recognise   (domain: Domain 1: Identify AI concepts and capabilities; 11 questions already)
- MS-AI-901-d1s2 — 1.2 Responsible AI: the six principles and what each one asks of you   (domain: Domain 1: Identify AI concepts and capabilities; 11 questions already)
- MS-AI-901-d1s3 — 1.3 How generative AI models work: tokens, embeddings and context windows   (domain: Domain 1: Identify AI concepts and capabilities; 11 questions already)
- MS-AI-901-d1s4 — 1.4 Choosing a model by capability, and the deployment options   (domain: Domain 1: Identify AI concepts and capabilities; 10 questions already)
- MS-AI-901-d1s5 — 1.5 The AI workloads in detail: text, speech, vision and extraction   (domain: Domain 1: Identify AI concepts and capabilities; 11 questions already)
- MS-AI-901-d2s1 — 2.1 Writing effective system and user prompts   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 14 questions already)
- MS-AI-901-d2s2 — 2.2 Deploying a model and interacting with it in the Foundry portal   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 14 questions already)
- MS-AI-901-d2s3 — 2.3 Building a lightweight chat client with the Foundry SDK   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 14 questions already)
- MS-AI-901-d2s4 — 2.4 Creating and testing a single-agent solution in the Foundry portal   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)
- MS-AI-901-d2s5 — 2.5 Building a client application for an agent   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)
- MS-AI-901-d2s6 — 2.6 Building a lightweight application that includes text analysis   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)
- MS-AI-901-d2s7 — 2.7 Answering spoken prompts and building a speech application   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)
- MS-AI-901-d2s8 — 2.8 Computer vision and image generation in Microsoft Foundry   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)
- MS-AI-901-d2s9 — 2.9 Information extraction with Azure Content Understanding   (domain: Domain 2: Implement AI solutions by using Microsoft Foundry; 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- MS-AI-901-d1s1: Fabrikam Systems has a model that predicts a house price from the number of bedrooms and the floor area. The t
- MS-AI-901-d1s1: Contoso Health wants a tool that drafts a discharge summary from a clinician note, and the compliance lead mus
- MS-AI-901-d1s1: Northwind Traders must classify incoming customer emails as urgent or routine, and the AI lead is choosing bet
- MS-AI-901-d1s1: Fabrikam Shipping wants an assistant that can read a customer email, look up the order, and then send a replac
- MS-AI-901-d1s1: Contoso Health must identify the people, organisations and locations named in a discharge letter, and the team
- MS-AI-901-d1s1: Woodgrove Bank is training a model to predict whether a loan application will default, and the data science le
- MS-AI-901-d1s1: Litware is choosing between the speech capabilities for a hands-free note-taking tool, and the architect must 
- MS-AI-901-d1s1: Northwind Traders' support team wants a tool that reads a customer email and decides whether it is about billi
- MS-AI-901-d1s1: Contoso Health is piloting an assistant that reads a discharge letter, looks up the patient's medication and d
- MS-AI-901-d1s1: Litware's team must pick the workload for a feature that reads a photographed shelf label and returns the prod
- MS-AI-901-d1s1: Woodgrove Bank's operations team wants to turn a recorded customer call into a set of notes the team can act o
- MS-AI-901-d1s2: Contoso Health is piloting a model that routes loan applications to manual review, and the risk committee asks
- MS-AI-901-d1s2: Fabrikam Systems discovers that its loan model rejects applications from two postcodes at noticeably different
- MS-AI-901-d1s2: Northwind Traders must show that a deployed model is safe in unexpected conditions and that it still performs 
- MS-AI-901-d1s2: Litware collects customer contact details for a fraud model, and the data protection officer wants the collect
- MS-AI-901-d1s2: Woodgrove Bank has shipped an AI tool that now makes decisions some staff find hard to explain, and the compli
- MS-AI-901-d1s2: Contoso Health uses a model sold by Azure, and the compliance officer asks what happens to the prompt data tha
- MS-AI-901-d1s2: Fabrikam Shipping must explain to a non-technical board how the responsible AI principles change the work of t
- MS-AI-901-d1s2: Contoso Health's lender must explain to a rejected applicant why the decision was made, and the compliance lea
- MS-AI-901-d1s2: Northwind Traders' model is about to be released and the compliance lead wants a named owner and a route for p
- MS-AI-901-d1s2: Fabrikam Systems' recruitment model rejects most of the applications from one postcode, and the team has to wo
- MS-AI-901-d1s2: Contoso Health's team has to say what privacy and security asks of a design that collects patient details. Whi
- MS-AI-901-d1s3: Northwind Traders' finance team has been charged for 1,400 tokens on a call that contained a 900-word note and
- MS-AI-901-d1s3: Contoso Health is building a search over its clinical notes and wants to find every note about a medication ev
- MS-AI-901-d1s3: Fabrikam Shipping's engineer asks why the same prompt sent twice to the same deployed model returned two diffe
- MS-AI-901-d1s3: Litware's legal team must feed a 120-page contract and ten years of case history to a model in one request, an
- MS-AI-901-d1s3: Woodgrove Bank's data science team has a trained model that predicts loan default, and the lead engineer descr
- MS-AI-901-d1s3: Proseware's product team wants one model call that reads a photograph of a damaged component and writes the re
- MS-AI-901-d1s3: Contoso Health's engineer explains to a new joiner that a model's parameters are the fitted function, and the 
- MS-AI-901-d1s3: Fabrikam Systems' tokenisation is costing more than the budget assumed, and the analyst checks how the prompts
- MS-AI-901-d1s3: Northwind Traders' team is choosing between two models in the Foundry catalog for a short text classification 
- MS-AI-901-d1s3: Woodgrove Bank's compliance lead asks what the platform does with the data a customer sends in a prompt, and t
- MS-AI-901-d1s3: Litware's engineers argue about whether the number of parameters in a model tells them anything about how well
- MS-AI-901-d1s4: Northwind Traders' architect has picked a model and now has to make it available for inference requests, and t
- MS-AI-901-d1s4: Contoso Health has a residency rule that keeps its prompts and answers inside the European Union, and the arch
- MS-AI-901-d1s4: Woodgrove Bank's platform team has a steady, high-volume workload with a latency target, and the finance direc
- MS-AI-901-d1s4: Litware's research team wants to try an open-source model from the Hugging Face collection in the catalog, and
- MS-AI-901-d1s4: Proseware's team wants to try a model with no commitment, and the architect has read that some models can be c
- MS-AI-901-d1s4: Fabrikam Systems' security lead wants the application to call the model without a shared secret in the code, a
- MS-AI-901-d1s4: Contoso Health's compliance team asks what stops a customer from sending content the organisation does not wan
- MS-AI-901-d1s4: Woodgrove Bank's architect is comparing two models for a short customer-support classification task and the ca
- MS-AI-901-d1s4: Litware's engineer must configure a call that always returns the same short answer for the same input, because
- MS-AI-901-d1s4: Proseware's customer asks that their prompts and answers never leave the region their regulator has named, and
- MS-AI-901-d1s5: Northwind Traders must sort every inbound customer email as urgent or routine, and the team is choosing which 
- MS-AI-901-d1s5: Contoso Health must pull the patient name, the referral date and the referred service out of several thousand 
- MS-AI-901-d1s5: Litware's product team is building a hands-free note-taking tool that listens and then reads back, and the arc
- MS-AI-901-d1s5: Fabrikam Shipping wants a model that reads a photograph of a damaged parcel and writes the repair instructions
- MS-AI-901-d1s5: Woodgrove Bank's compliance team must find every mention of a customer's date of birth across a mixed pile of 
- MS-AI-901-d1s5: Proseware's warehouse team wants to read the text printed on the shelf labels in a photograph, and the archite
- MS-AI-901-d1s5: Contoso Health's engineer is choosing between building on a text analysis technique and asking a model a quest
- MS-AI-901-d1s5: Litware's team has built a workflow that routes low-confidence extracted values to a person, and the lead asks
- MS-AI-901-d1s5: Northwind Traders' architect is choosing a speech capability for a call centre that needs to record what custo
- MS-AI-901-d1s5: Fabrikam Systems' engineer must show the board what computer vision adds to a warehouse application that alrea
- MS-AI-901-d1s5: Woodgrove Bank's architect has to decide whether to build a summarisation feature on a language capability tha
- MS-AI-901-d2s1: Northwind Traders' prompt produces a free-flowing paragraph that the billing system cannot parse, and the engi
- MS-AI-901-d2s1: Contoso Health's clinical assistant must never give a diagnosis and must always answer in a fixed structure, a
- MS-AI-901-d2s1: Litware's team has written instructions asking for a short summary, and the model keeps returning a long one, 
- MS-AI-901-d2s1: Fabrikam Systems' assistant must answer only from the company's own product handbook, and the architect is dec
- MS-AI-901-d2s1: Woodgrove Bank's engineer has written a prompt for a reasoning model and noticed the answer is worse than befo
- MS-AI-901-d2s1: Proseware's team wants the answer to stop at a fixed length, because the interface has a fixed space and a cos
- MS-AI-901-d2s1: Contoso Health's team has a long patient handbook and a question about one policy in it, and the architect mus
- MS-AI-901-d2s1: Northwind Traders' support assistant must carry on a conversation across several turns without losing what was
- MS-AI-901-d2s1: Litware's engineer writes a prompt that gives the task, the content and the format, and the model still return
- MS-AI-901-d2s1: Fabrikam Systems' engineer is reviewing a prompt with the team and wants to name each part correctly for the o
- MS-AI-901-d2s1: Contoso Health's prompt has to hold a clinician's note and a fixed set of headings, and the engineer is workin
- MS-AI-901-d2s1: Woodgrove Bank's team has found that the model ignores the instruction to answer in bullet points, and the eng
- MS-AI-901-d2s1: Northwind Traders' support assistant must answer from the customer records, and the architect is deciding how 
- MS-AI-901-d2s1: Contoso Health's engineer has a prompt that works well and wants to change the model it runs on, and the archi
- MS-AI-901-d2s2: Northwind Traders' application calls a model that has been deployed several times, and the engineer needs to k
- MS-AI-901-d2s2: Contoso Health's compliance rule keeps the processing of its AI requests inside the European Union, and the ar
- MS-AI-901-d2s2: Fabrikam Systems' developer wants to find out whether a deployed model will behave well on their prompts befor
- MS-AI-901-d2s2: Woodgrove Bank's team wants one address in the configuration rather than several, and the architect is reading
- MS-AI-901-d2s2: Proseware's application must authenticate to the Foundry project endpoint, and the security lead wants no long
- MS-AI-901-d2s2: Litware's team has deployed a model to test it and now wants to change the model version without breaking the 
- MS-AI-901-d2s2: Contoso Health's developer sends a test request in the playground and finds the model wraps every answer in a 
- MS-AI-901-d2s2: Fabrikam Systems' architect has to explain the two-level structure to a new joiner, who keeps drawing the wron
- MS-AI-901-d2s2: Woodgrove Bank's team is preparing a deployment for a customer and has to record the decisions in the runbook.
- MS-AI-901-d2s2: Proseware's engineer is writing a runbook and needs the playground described accurately for a colleague who ha
- MS-AI-901-d2s2: Northwind Traders' data residency policy names the United Kingdom, and the architect has to pick the deploymen
- MS-AI-901-d2s2: Contoso Health's team has to record the difference between the two deployment options for the audit file. Whic
- MS-AI-901-d2s2: Litware's architect has deployed a model and wants the team to be able to test it without a subscription or a 
- MS-AI-901-d2s2: Woodgrove Bank's team wants the deployment to be able to take the weight of a predictable daily load. Which pu
- MS-AI-901-d2s3: Northwind Traders' team is building an application that needs an agent and a project connection, and the archi
- MS-AI-901-d2s3: Contoso Health's developer has created the project client and now needs to call a model, and the colleague ask
- MS-AI-901-d2s3: Fabrikam Systems' team has written a chat client and the security review has flagged a hard-coded API key in t
- MS-AI-901-d2s3: Woodgrove Bank's application generates embeddings as part of a similarity search, and the architect has read t
- MS-AI-901-d2s3: Proseware's developer has written a chat client and named the model from the catalog, and every call fails aga
- MS-AI-901-d2s3: Litware's team has finished the application and the runbook has to describe the four steps it takes, in the or
- MS-AI-901-d2s3: Contoso Health's engineer is choosing between the OpenAI SDK and the Foundry SDK for a new application, and th
- MS-AI-901-d2s3: Fabrikam Systems' team wants its agent to reach a tool server that follows an open standard, and the platform 
- MS-AI-901-d2s3: Woodgrove Bank's runbook has to name what the project endpoint actually exposes to the application, and the au
- MS-AI-901-d2s3: Proseware's team is using the Foundry SDK and the reviewer asks why the project endpoint differs from the Open
- MS-AI-901-d2s3: Northwind Traders' application needs to call a model and read a structured answer back, and the architect is c
- MS-AI-901-d2s3: Contoso Health's team has written the chat client and wants it to reach the platform tools as well as the mode
- MS-AI-901-d2s3: Litware's developer has written a client that returns the answer and the runbook asks what to record about the
- MS-AI-901-d2s3: Fabrikam Systems' team has deployed a model and the client cannot find it, and the developer asks what to chec
- MS-AI-901-d2s4: Fabrikam Shipping wants an assistant that reads a customer email, looks up the order and books a replacement, 
- MS-AI-901-d2s4: Northwind Traders' team has a prompt agent that works in the portal but the service desk wants to fix the word
- MS-AI-901-d2s4: Contoso Health's engineer has defined a prompt agent and needs to check it before anybody uses it in the relea
- MS-AI-901-d2s4: Woodgrove Bank's platform lead is comparing the two ways of authoring a prompt agent and has to explain the di
- MS-AI-901-d2s4: Litware's team has one set of tools that three agents all need, and the platform lead wants one place to manag
- MS-AI-901-d2s4: Proseware's team wants the agent to look up an order and book a dispatch, and the security lead asks what make
- MS-AI-901-d2s4: Contoso Health's architect is writing the runbook for a new agent and needs the list of things you define when
- MS-AI-901-d2s4: Fabrikam Systems' business analyst has found that the agent reaches a supplier system with more rights than th
- MS-AI-901-d2s4: Woodgrove Bank's team wants an agent that runs its own orchestration code and calls a legacy system that only 
- MS-AI-901-d2s4: Litware's compliance team has to record what the platform does when an agent reaches out to a tool server it d
- MS-AI-901-d2s5: Litware's order assistant has to ship with the application, and the version running in the portal is a fortnig
- MS-AI-901-d2s5: Contoso Health's agent needs to look up a patient record, and the security lead asks how the agent reaches the
- MS-AI-901-d2s5: Woodgrove Bank's engineer has an agent that books a courier, and the customer has complained that the reply qu
- MS-AI-901-d2s5: Proseware's team is adding an agent to an application and needs to know what the Responses API in the project 
- MS-AI-901-d2s5: Contoso Health's agent has to reach a supplier portal, and the security lead wants the agent to hold its own s
- MS-AI-901-d2s5: Litware's team has four agents that all need the same six tools, and the platform lead wants to change a tool 
- MS-AI-901-d2s5: Woodgrove Bank's agent books an appointment and the tool returns a confirmation number, and the developer asks
- MS-AI-901-d2s5: Proseware's engineer is choosing between authoring the agent in the portal and defining it in code, and the te
- MS-AI-901-d2s5: Contoso Health's agent needs a tool that reaches a remote service that follows an open standard, and the engin
- MS-AI-901-d2s5: Fabrikam Systems' team has three agents that share a set of tools and has been asked to keep one copy of the d
- MS-AI-901-d2s6: Contoso Health is starting a new application that analyses customer mail, and the architect must choose a capa
- MS-AI-901-d2s6: Fabrikam Systems' developer has to call the text analysis service from a small application and is checking whi
- MS-AI-901-d2s6: Woodgrove Bank's architect is documenting the retirement position for the audit and has to record the dates Mi
- MS-AI-901-d2s6: Proseware's team wants to build something new on the platform and the architect has read the migration guidanc
- MS-AI-901-d2s6: Contoso Health's application has to find the personal data in a document before it stores it, and the team is 
- MS-AI-901-d2s6: Litware's team has to record in the runbook which capabilities its new application is allowed to use. Which li
- MS-AI-901-d2s6: Fabrikam Systems' developer calls the text analysis service and gets an unexpected result shape, and the archi
- MS-AI-901-d2s6: Woodgrove Bank's compliance team needs to classify clinical notes into a set of categories the organisation de
- MS-AI-901-d2s6: Proseware's team has read the Foundry Tools endpoint and must decide how the application authenticates to it. 
- MS-AI-901-d2s6: Litware's compliance lead asks why the retirement dates matter to a team that is not touching the retiring cap
- MS-AI-901-d2s7: Contoso Health's developer is wiring up a voice feature and must pick the endpoint for the speech to text capa
- MS-AI-901-d2s7: Fabrikam Systems' clinic wants a spoken reception desk and the architect is weighing two designs. Which statem
- MS-AI-901-d2s7: Woodgrove Bank's team wants a voice agent and the platform lead is reading the documentation. What does the ag
- MS-AI-901-d2s7: Proseware's team needs a feature that reads a customer's spoken order number out of a recording. Which capabil
- MS-AI-901-d2s7: Contoso Health's engineer has a spoken prompt that must reach a deployed multimodal model, and the architect i
- MS-AI-901-d2s7: Litware's team has to choose between the two voice architectures and the compliance lead asks what each one gi
- MS-AI-901-d2s7: Fabrikam Systems' team must record in the runbook what Voice Live does for a voice agent. Which list is correc
- MS-AI-901-d2s7: Woodgrove Bank's support line needs to read a policy document aloud to a caller, and the architect is choosing
- MS-AI-901-d2s7: Proseware's product team wants the assistant to speak in the voice of the company's own narrator, and the arch
- MS-AI-901-d2s7: Contoso Health's voice agent has to answer a spoken question that is not in the instructions, and the architec
- MS-AI-901-d2s8: Northwind Traders' team photographs a damaged component and asks a model what is wrong with it, and the archit
- MS-AI-901-d2s8: Contoso Health's marketing team needs an illustration of a product that does not exist yet, and the architect 
- MS-AI-901-d2s8: Fabrikam Systems' warehouse application already reads the text on a pallet label and now needs to know where o
- MS-AI-901-d2s8: Woodgrove Bank's architect is writing the runbook and has to record the endpoint for the prebuilt vision servi
- MS-AI-901-d2s8: Proseware's team must know which of the two models to deploy before it can cost the project, and the architect
- MS-AI-901-d2s8: Litware's engineers are asked whether one multimodal model can both look at a picture and draw a new one, and 
- MS-AI-901-d2s8: Contoso Health's team wants the application to check a scanned document against a policy, and the architect is
- MS-AI-901-d2s8: Fabrikam Systems' architect is writing the runbook and has to explain what the visual capabilities are for. Wh
- MS-AI-901-d2s8: Northwind Traders' application has to read the text printed on a delivery label in a photograph, and the archi
- MS-AI-901-d2s8: Woodgrove Bank's team has built a vision feature and the reviewer asks why they deployed two models instead of
- MS-AI-901-d2s9: Contoso Health receives referrals as scanned letters, photographs, telephone recordings and short videos, and 
- MS-AI-901-d2s9: Fabrikam Systems' developer is sending invoices to the extraction service and the architect asks what the serv
- MS-AI-901-d2s9: Woodgrove Bank's workflow must route the uncertain extractions to a person, and the architect is working out h
- MS-AI-901-d2s9: Proseware's team has a contract analysis workflow and the architect is choosing between the service options. W
- MS-AI-901-d2s9: Contoso Health's engineer is choosing which API version to build the referral workflow on, and the architect w
- MS-AI-901-d2s9: Litware's team has documents of several types and the architect wants to route each one to the right analyser 
- MS-AI-901-d2s9: Fabrikam Systems' team wants to search across a library of mixed content, including the charts in its reports.
- MS-AI-901-d2s9: Northwind Traders' developer is building an agent that has to reason over a document and act on it, and the ar
- MS-AI-901-d2s9: Woodgrove Bank's architect is writing the runbook and has to record what grounding gives the team. Which state
- MS-AI-901-d2s9: Proseware's team has to extract structured fields from unstructured content and has been writing detailed inst

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
