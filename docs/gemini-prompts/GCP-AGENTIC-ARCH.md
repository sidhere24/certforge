# GCP-AGENTIC-ARCH — Professional Certificate in Agentic Architect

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

- **Exam code:** GCP-AGENTIC-ARCH
- **Course slug:** gcp-agentic-architect
- **Examining body:** Google Cloud
- **The bank has 164 questions. The floor is 300, so it needs 136 more — this round should bring 40.**

## The published blueprint

Domain 1: Building agents using low-code tools (~13%)
Domain 2: Using coding agents for application development (~17%)
Domain 3: Developing custom agents (~33%)
Domain 4: Evaluating and deploying agentic workflows (~22%)
Domain 5: Securing and governing agentic workflows (~15%)

## Where the facts come from

- the examination page: https://cloud.google.com/certification/agentic-architect

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-AGENTIC-ARCH-d1s1 — 1.1 Configuring agentic workflows and behaviour with low-code tools   (domain: Domain 1: Building agents using low-code tools (~13%); 8 questions already)
- GCP-AGENTIC-ARCH-d1s2 — 1.2 Connecting enterprise and multimodal data to Gemini Enterprise   (domain: Domain 1: Building agents using low-code tools (~13%); 8 questions already)
- GCP-AGENTIC-ARCH-d1s3 — 1.3 Designing the conversation, the hand-over and the standing instruction   (domain: Domain 1: Building agents using low-code tools (~13%); 5 questions already)
- GCP-AGENTIC-ARCH-d2s1 — 2.1 Giving a coding agent its tools, its skills and a sandbox   (domain: Domain 2: Using coding agents for application development (~17%); 8 questions already)
- GCP-AGENTIC-ARCH-d2s2 — 2.2 Customising coding agents for enterprise workflows   (domain: Domain 2: Using coding agents for application development (~17%); 8 questions already)
- GCP-AGENTIC-ARCH-d2s3 — 2.3 Connecting a coding agent to its tools, and keeping the blast radius small   (domain: Domain 2: Using coding agents for application development (~17%); 6 questions already)
- GCP-AGENTIC-ARCH-d2s4 — 2.4 Running the coding agent in a sandbox, and controlling what it may change   (domain: Domain 2: Using coding agents for application development (~17%); 6 questions already)
- GCP-AGENTIC-ARCH-d3s1 — 3.1 Designing and building agentic workflows in code   (domain: Domain 3: Developing custom agents (~33%); 8 questions already)
- GCP-AGENTIC-ARCH-d3s2 — 3.2 Sessions, memory and the skills an agent is given   (domain: Domain 3: Developing custom agents (~33%); 8 questions already)
- GCP-AGENTIC-ARCH-d3s3 — 3.3 Integrating enterprise domain knowledge and agent permissions   (domain: Domain 3: Developing custom agents (~33%); 8 questions already)
- GCP-AGENTIC-ARCH-d3s4 — 3.4 Orchestrating and coordinating agentic workflows   (domain: Domain 3: Developing custom agents (~33%); 8 questions already)
- GCP-AGENTIC-ARCH-d3s5 — 3.5 Choosing the model, and shaping the agent around it   (domain: Domain 3: Developing custom agents (~33%); 7 questions already)
- GCP-AGENTIC-ARCH-d3s6 — 3.6 Grounding the agent: retrieval, embeddings and reranking   (domain: Domain 3: Developing custom agents (~33%); 7 questions already)
- GCP-AGENTIC-ARCH-d3s7 — 3.7 Designing the hand-offs: sequential, parallel and graph workflows   (domain: Domain 3: Developing custom agents (~33%); 8 questions already)
- GCP-AGENTIC-ARCH-d4s1 — 4.1 Evaluating agents in development and in production   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%); 8 questions already)
- GCP-AGENTIC-ARCH-d4s2 — 4.2 Deploying and scaling production workloads   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%); 8 questions already)
- GCP-AGENTIC-ARCH-d4s3 — 4.3 Building the test set, and the pipeline that keeps testing it   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%); 11 questions already)
- GCP-AGENTIC-ARCH-d4s4 — 4.4 Choosing the runtime, and finding the fault in a live agent   (domain: Domain 4: Evaluating and deploying agentic workflows (~22%); 9 questions already)
- GCP-AGENTIC-ARCH-d5s1 — 5.1 Configuring agent security and governance   (domain: Domain 5: Securing and governing agentic workflows (~15%); 8 questions already)
- GCP-AGENTIC-ARCH-d5s2 — 5.2 Implementing secure agent behaviour and execution   (domain: Domain 5: Securing and governing agentic workflows (~15%); 8 questions already)
- GCP-AGENTIC-ARCH-d5s3 — 5.3 Following one request through the secure path   (domain: Domain 5: Securing and governing agentic workflows (~15%); 9 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-AGENTIC-ARCH-d1s1: A bank wants a contact agent that identifies the caller, answers a balance question and hands over anything di
- GCP-AGENTIC-ARCH-d1s1: A compliance officer asks where a rule that must apply on every turn of a contact agent should live, because i
- GCP-AGENTIC-ARCH-d1s1: A designer at Falkenmoor is choosing between the two low-code tools the blueprint names, and the choice has to
- GCP-AGENTIC-ARCH-d1s1: A contact agent at Brightwater keeps trying to handle a case it was never designed for, and the designer wants
- GCP-AGENTIC-ARCH-d1s1: A travel company’s agent has to compare three options and explain the trade-off, and the designer is choosing 
- GCP-AGENTIC-ARCH-d1s1: A team at Kestrel Court is deciding whether a low-code workflow is the right model for their agent, and the ar
- GCP-AGENTIC-ARCH-d1s1: A support agent at Rivenhall keeps restating the same greeting in slightly different words, and the designer i
- GCP-AGENTIC-ARCH-d1s1: A low-code agent is built and behaves correctly, and the business now wants a second market with different rul
- GCP-AGENTIC-ARCH-d1s2: A hospital network wants its agent to answer questions from its own clinical guidelines, and only staff with t
- GCP-AGENTIC-ARCH-d1s2: A claims archive holds scanned forms, photographs of damage and recorded claimant statements, and the team wan
- GCP-AGENTIC-ARCH-d1s2: A retailer at Selby Point is planning how a shared retrieval index will be governed, and the compliance office
- GCP-AGENTIC-ARCH-d1s2: A law firm’s document store holds client files and published precedents, and the agent has one index over both
- GCP-AGENTIC-ARCH-d1s2: An agent at Sablewood answers questions about a policy document and cites the paragraph it used. A colleague a
- GCP-AGENTIC-ARCH-d1s2: A hospital’s imaging archive feeds an agent that reports on scans. Which two things does the blueprint ask you
- GCP-AGENTIC-ARCH-d1s2: A retailer wants its agent to work across the product catalogue, the customer records and a partner system, an
- GCP-AGENTIC-ARCH-d1s2: A security reviewer at Norhaven asks how the agent will avoid being given a document that was never meant for 
- GCP-AGENTIC-ARCH-d1s3: A bank builds a card-dispute agent in the console. The limit on what the agent may settle must hold on every d
- GCP-AGENTIC-ARCH-d1s3: A customer is passed from a dispute agent to a person in a queue, and the reviewer says the hand-over told the
- GCP-AGENTIC-ARCH-d1s3: A contact centre wants its agent to compare three policy conditions against a case and explain the outcome. Th
- GCP-AGENTIC-ARCH-d1s3: A contact agent must never confirm a disputed transaction, and the designer is deciding how the company policy
- GCP-AGENTIC-ARCH-d1s3: A bank wants a low-code agent for the customer journey of a card dispute, and a designer asks which of the two
- GCP-AGENTIC-ARCH-d2s1: A payments team gives a coding agent the ability to read a repository, run the unit tests and open a draft pul
- GCP-AGENTIC-ARCH-d2s1: A platform team publishes a service that exposes the company’s ticket system to agents, and it wants to avoid 
- GCP-AGENTIC-ARCH-d2s1: A team at Oakhurst is setting up a coding agent for its repository and wants the difference between the three 
- GCP-AGENTIC-ARCH-d2s1: A developer wants the agent’s working environment to match their own, with the same compiler versions and the 
- GCP-AGENTIC-ARCH-d2s1: A team’s coding agent is good at renaming symbols but occasionally rewrites a function so that it no longer do
- GCP-AGENTIC-ARCH-d2s1: A security reviewer at Thornleigh is asking which controls limit what a coding agent can do. Which two stateme
- GCP-AGENTIC-ARCH-d2s1: A team is choosing where a coding agent should run, and one of its agents needs a specific base image, a sidec
- GCP-AGENTIC-ARCH-d2s1: An agent at Windermere applies a security fix to a function and the fix is correct, but a customer reports the
- GCP-AGENTIC-ARCH-d2s2: A platform team publishes a skill that says the tests are run with one command and that a pull request must ca
- GCP-AGENTIC-ARCH-d2s2: A rule says that no file under the migrations directory may ever be edited by the agent, and the team wants th
- GCP-AGENTIC-ARCH-d2s2: A platform team at Bracknell is rolling coding agents out to twelve teams and wants to build each extension po
- GCP-AGENTIC-ARCH-d2s2: A migration touches four hundred files, and the main agent’s context is filling up with the diffs. Which chang
- GCP-AGENTIC-ARCH-d2s2: A team leader asks what the four things the blueprint says Agents CLI does for deployed agents are, and the an
- GCP-AGENTIC-ARCH-d2s2: A team wants a check that runs after every file the agent writes, and that blocks the run if a forbidden path 
- GCP-AGENTIC-ARCH-d2s2: A team is deciding where a piece of shared knowledge should live so that twelve teams get it. Which two statem
- GCP-AGENTIC-ARCH-d2s2: A bank’s platform team has written a skill that tells the agent how to run the reconciliation, and it wants th
- GCP-AGENTIC-ARCH-d2s3: Your team wants its coding agent to fix a failing test and open a pull request with the change. The agent keep
- GCP-AGENTIC-ARCH-d2s3: A coding agent is given a tool described as "work with the repository". Your team says the description is too 
- GCP-AGENTIC-ARCH-d2s3: Your team measures the blast radius of an agent tool by asking what the tool touches when it goes wrong. A too
- GCP-AGENTIC-ARCH-d2s3: A company policy says an agent may not change a deployment pipeline. The agent needs to read the pipeline file
- GCP-AGENTIC-ARCH-d2s3: Your team works across twelve repositories and has to choose the shape of the tool catalogue for the coding ag
- GCP-AGENTIC-ARCH-d2s3: A security reviewer asks what happens if your team gives a coding agent a credential that can read and write a
- GCP-AGENTIC-ARCH-d2s4: A team runs a coding agent in a Cloud Workstation built from its own development image, and puts a long-lived 
- GCP-AGENTIC-ARCH-d2s4: A team wants a coding agent to install dependencies from an internal package mirror but not to reach the produ
- GCP-AGENTIC-ARCH-d2s4: A team wants its coding agent to work in an environment that already holds the exact node version, the interna
- GCP-AGENTIC-ARCH-d2s4: A company runs a coding agent on a cluster it owns, with a node image, a network policy and a sidecar of its o
- GCP-AGENTIC-ARCH-d2s4: Your team's coding agent opens pull requests that sometimes fail the test suite, and the reviewers are spendin
- GCP-AGENTIC-ARCH-d2s4: Your team wants the change set a coding agent opens to stand on its own for whoever reviews it. Which statemen
- GCP-AGENTIC-ARCH-d3s1: A support agent answers eight hundred thousand times a month and makes three model calls per answer, and the a
- GCP-AGENTIC-ARCH-d3s1: A team wants one agent to answer simple billing questions quickly and a second to prepare complex case files, 
- GCP-AGENTIC-ARCH-d3s1: An architect is writing the model decision for an agent and has to keep the three axes the blueprint names apa
- GCP-AGENTIC-ARCH-d3s1: A team writes an agent against the Agent Development Kit and then wants to point it at a different model, beca
- GCP-AGENTIC-ARCH-d3s1: An agent in a proof of concept is being written before the team has decided where it will run in production, a
- GCP-AGENTIC-ARCH-d3s1: A manufacturer runs one agent that reads a machine’s telemetry and writes a maintenance note. Which model deci
- GCP-AGENTIC-ARCH-d3s1: A team at Calder Vale is comparing the two open-source options the blueprint names for building a custom agent
- GCP-AGENTIC-ARCH-d3s1: An architect has to write the model decision for an agent and wants the reasoning to be defensible to a securi
- GCP-AGENTIC-ARCH-d3s2: A customer phones twice about the same case, and the agent is asked about the first call. Which store should t
- GCP-AGENTIC-ARCH-d3s2: A team wants the agent to be able to run across several instances and still know which conversation it is in. 
- GCP-AGENTIC-ARCH-d3s2: A bank’s support agent runs a refund skill, and the architect has to decide the mode. Which two statements are
- GCP-AGENTIC-ARCH-d3s2: A retail agent is given a customer’s date of birth in the conversation and their preference for email contact,
- GCP-AGENTIC-ARCH-d3s2: A team has written a skill for issuing refunds and a rule that refunds over two thousand pounds need a second 
- GCP-AGENTIC-ARCH-d3s2: A platform team at Draycott is deciding what to put in the memory bank for a returning customer, and it wants 
- GCP-AGENTIC-ARCH-d3s2: A reviewer at Ashcombe asks why a team should not simply write the conversation history into the memory bank f
- GCP-AGENTIC-ARCH-d3s2: An agent at Fernlea needs to know the customer’s account type on a call that starts six weeks after the last o
- GCP-AGENTIC-ARCH-d3s3: A legal research agent retrieves sections from a precedent library, and the team finds that the right passage 
- GCP-AGENTIC-ARCH-d3s3: A claims agent retrieves from an index that holds both client files and published precedents, and it has retur
- GCP-AGENTIC-ARCH-d3s3: A team at Wrenford is building a retrieval pipeline and has to choose the services the blueprint names. Which 
- GCP-AGENTIC-ARCH-d3s3: An architect is choosing between Vector Search and Agent Retrieval for a new agent and has to explain the diff
- GCP-AGENTIC-ARCH-d3s3: An agent has its own identity with a general read role, and the security review asks how to stop it reading a 
- GCP-AGENTIC-ARCH-d3s3: A team is wiring an agent to a partner system over MCP and has to make sure the integration is done once. Whic
- GCP-AGENTIC-ARCH-d3s3: A data team has a corpus of ten thousand pages and embeds each whole page rather than each section. The retrie
- GCP-AGENTIC-ARCH-d3s3: A reviewer asks why the blueprint separates Agent Identity and Agent Registry when both concern agents. Which 
- GCP-AGENTIC-ARCH-d3s4: A claims agent must determine coverage, pull the supporting documents and score the risk, and the architect is
- GCP-AGENTIC-ARCH-d3s4: A platform team is choosing between the two protocols the blueprint names, and they have to explain the differ
- GCP-AGENTIC-ARCH-d3s4: An architect is describing the multi-agent patterns the blueprint names. Which two statements are correct, and
- GCP-AGENTIC-ARCH-d3s4: A team gives the supervisor agent a broad identity so that it can call every specialist, and the security revi
- GCP-AGENTIC-ARCH-d3s4: An agent needs to find a risk-scoring specialist it does not know, and the architect is designing the discover
- GCP-AGENTIC-ARCH-d3s4: A team has eight agents that call each other freely, and a reviewer asks what the architecture looks like. Whi
- GCP-AGENTIC-ARCH-d3s4: A team at Coleraine is choosing between a supervisor and a fixed chain for a workflow with five steps whose or
- GCP-AGENTIC-ARCH-d3s4: A runtime engineer is asked which platform piece holds the state of a multi-step agent run while the steps exe
- GCP-AGENTIC-ARCH-d3s5: A utility runs an agent that answers billing questions eight hundred times a day from a knowledge base, and a 
- GCP-AGENTIC-ARCH-d3s5: A model is held on hardware inside the utility's own estate, and the data it sees cannot leave the company und
- GCP-AGENTIC-ARCH-d3s5: Your team writes an agent against the Agent Development Kit, and an evaluation later prefers a different model
- GCP-AGENTIC-ARCH-d3s5: Your team picks a model first and then discovers that it cannot hold a plan across a long context. Which two s
- GCP-AGENTIC-ARCH-d3s5: Your team runs a workload that is idle for most of the day and heavy for two hours in the morning, and it is w
- GCP-AGENTIC-ARCH-d3s5: An architect says that cost, security and the agent architecture are weighed together for every agent your tea
- GCP-AGENTIC-ARCH-d3s5: A team measures an agent on a benchmark and then finds that the agent makes the wrong tool call in production,
- GCP-AGENTIC-ARCH-d3s6: A legal agent cites a section that mentions the right statute but not the point the question was about, and th
- GCP-AGENTIC-ARCH-d3s6: Your team splits its document corpus into fixed blocks of fifty words before embedding, and the retrieved pass
- GCP-AGENTIC-ARCH-d3s6: Your team configures a pipeline that retrieves the top hundred passages and then removes the ones the user is 
- GCP-AGENTIC-ARCH-d3s6: Your team wants to know which part of its pipeline to fix first, because the answers are poor in production. T
- GCP-AGENTIC-ARCH-d3s6: Your team names three Google components in a design review, and the reviewer asks which is which. Which descri
- GCP-AGENTIC-ARCH-d3s6: An agent asks a customer a question about cancelling a subscription, and the passage that answers it says "ter
- GCP-AGENTIC-ARCH-d3s6: Your team wants the agent to answer only from the precedent library and the citation service, and the customer
- GCP-AGENTIC-ARCH-d3s7: A claims supervisor must check the policy before it scores a claim, but the document retrieval and the risk sc
- GCP-AGENTIC-ARCH-d3s7: A team splits one agent into four agents that all need the same customer record and the same policy documents,
- GCP-AGENTIC-ARCH-d3s7: A supervisor agent can send work to any agent in the registry, and a security review asks what happens if the 
- GCP-AGENTIC-ARCH-d3s7: An agent returns "not enough information" to a supervisor in the middle of a claims run, and the supervisor ac
- GCP-AGENTIC-ARCH-d3s7: A team is choosing between a fixed sequence of agents and a topology that is worked out while the run is happe
- GCP-AGENTIC-ARCH-d3s7: An agent needs to find a colleague agent that can extract structured fields from a contract, and the blueprint
- GCP-AGENTIC-ARCH-d3s7: A team uses the Model Context Protocol for a data source and the Agent2Agent protocol for a colleague agent, a
- GCP-AGENTIC-ARCH-d3s7: A team claims that its supervisor pattern is safe because the workers do not talk to each other, and a reviewe
- GCP-AGENTIC-ARCH-d4s1: A team tunes an agent until it scores ninety per cent on its reference set, and the score stops improving. Wha
- GCP-AGENTIC-ARCH-d4s1: A team asks an autorater to judge whether a support reply is good, and the score moves for reasons nobody can 
- GCP-AGENTIC-ARCH-d4s1: A team at Ravenhill is building an evaluation for an agent and has to decide what goes into it. Which two stat
- GCP-AGENTIC-ARCH-d4s1: An agent’s latency doubles a month after it goes live, and the team cannot say why. Which artefact answers the
- GCP-AGENTIC-ARCH-d4s1: A team changes one line of the agent’s instructions and wants to know whether the change helped. Which practic
- GCP-AGENTIC-ARCH-d4s1: A team measures a support agent and finds that the tool calls it makes are correct but the final answer is oft
- GCP-AGENTIC-ARCH-d4s1: A platform team at Trellick wants to evaluate an agent in a way that will still mean something next quarter. W
- GCP-AGENTIC-ARCH-d4s1: A team asks whether a customer’s complaint has been handled correctly, and the judgement is about tone and fai
- GCP-AGENTIC-ARCH-d4s2: An agent at Woodvale has become slow, and adding replicas of it has not helped. What should the team look at f
- GCP-AGENTIC-ARCH-d4s2: A few agent runs take minutes rather than seconds, and each one bills far more than the others. What is the li
- GCP-AGENTIC-ARCH-d4s2: An operations team is choosing a runtime for three different agents, and the architect has to explain each cho
- GCP-AGENTIC-ARCH-d4s2: A team wants the agent to run in an environment with a specific base image, a sidecar proxy and a network poli
- GCP-AGENTIC-ARCH-d4s2: An agent’s behaviour changes after the service behind one of its tools is migrated, and the model has not chan
- GCP-AGENTIC-ARCH-d4s2: A team at Fernhurst is putting an agent into production and wants the monitoring to be right. Which two statem
- GCP-AGENTIC-ARCH-d4s2: A team asks whether an agent should run on the platform runtime or on containers, and the deciding factor turn
- GCP-AGENTIC-ARCH-d4s2: A team finds that a small number of agent runs take minutes while the rest are fast, and the cost per run foll
- GCP-AGENTIC-ARCH-d4s3: Your team builds an evaluation set from six months of live tickets without anyone reviewing the answers, and t
- GCP-AGENTIC-ARCH-d4s3: An evaluation is set up and run once before a release. Six weeks later the team finds an agent regression nobo
- GCP-AGENTIC-ARCH-d4s3: Your team asks an autorater whether the reply is good, and the score moves by ten points for changes nobody ca
- GCP-AGENTIC-ARCH-d4s3: Your team evaluates an agent that gives a wrong answer, and the cause is that the right passage was never retr
- GCP-AGENTIC-ARCH-d4s3: Your team wants the evaluation set defined in the same place as the agent, and the agent is built with the Age
- GCP-AGENTIC-ARCH-d4s3: Your team holds back forty cases from its two hundred and scores the agent on the hundred and sixty it kept. W
- GCP-AGENTIC-ARCH-d4s3: An agent reads a support ticket that contains a sentence addressed to it, buried in the middle of a long quota
- GCP-AGENTIC-ARCH-d4s3: Your team measures the agent, the retrieval and the model separately, and finds that the model is producing we
- GCP-AGENTIC-ARCH-d4s3: Your team wants to score thousands of runs every night across a dozen agents, and it owns the scoring model be
- GCP-AGENTIC-ARCH-d4s3: An engineer changes one line of the agent prompt and the evaluation score falls. Your team wants to know wheth
- GCP-AGENTIC-ARCH-d4s3: Your team has an autorater that scores short replies well and long ones badly, and it wants the scores to be u
- GCP-AGENTIC-ARCH-d4s4: An agent keeps a conversation across a week, remembers a customer between sessions, and is registered in the A
- GCP-AGENTIC-ARCH-d4s4: An agent in production has become twice as slow, and your team suspects the model. The traces show the model s
- GCP-AGENTIC-ARCH-d4s4: A small number of runs cost forty times the median, and the traces show the same search called six times with 
- GCP-AGENTIC-ARCH-d4s4: An agent answers differently after a data source is rewritten, although the prompt, the model and the tools ar
- GCP-AGENTIC-ARCH-d4s4: A team wants one agent deployed with a particular base image, a sidecar for a partner integration, and a netwo
- GCP-AGENTIC-ARCH-d4s4: Your team watches one dashboard for its agents, and it is the only view your operations team looks at each mor
- GCP-AGENTIC-ARCH-d4s4: Your team sees that an agent run costs forty times the median on a small number of runs, and the total bill ha
- GCP-AGENTIC-ARCH-d4s4: An agent is deployed to Cloud Run, and your team notices that it scales to zero between bursts of traffic. Why
- GCP-AGENTIC-ARCH-d4s4: An engineer opens the trace of a failing run and does not know where to begin the investigation. Which order d
- GCP-AGENTIC-ARCH-d5s1: A claims agent needs to call three business systems, and the security review asks how the agent authenticates.
- GCP-AGENTIC-ARCH-d5s1: An agent has a general read role, and the security review wants to stop it reading one particular archive insi
- GCP-AGENTIC-ARCH-d5s1: A platform team at Cormorant is placing the controls that govern an agent estate, and the four pieces have to 
- GCP-AGENTIC-ARCH-d5s1: A team wants a single place where the answer to "what did the agents do last Tuesday" can be found, and it has
- GCP-AGENTIC-ARCH-d5s1: A team is hardening an agent against a document that contains text addressed to the assistant. Which control i
- GCP-AGENTIC-ARCH-d5s1: A security reviewer asks what a governance model for an agent estate needs. Which two statements are correct, 
- GCP-AGENTIC-ARCH-d5s1: A developer asks how the agent’s own identity is kept separate from the end user’s, and the answer has to be p
- GCP-AGENTIC-ARCH-d5s1: A team has an agent that reads a document store, and a colleague proposes a shared API key for the estate. Wha
- GCP-AGENTIC-ARCH-d5s2: A bank’s account-opening agent decides when a person must approve, and a reviewer asks where that decision bel
- GCP-AGENTIC-ARCH-d5s2: A contact centre reviews a hundred account-opening applications a day, and the reviewer is shown only "ACCEPTE
- GCP-AGENTIC-ARCH-d5s2: A team at Westmere is deciding which control stops which risk, and the security review has to sign the mapping
- GCP-AGENTIC-ARCH-d5s2: An agent acts on behalf of a customer, and the security review asks whose authority it uses. Which arrangement
- GCP-AGENTIC-ARCH-d5s2: An agent is about to be given a customer’s medical record, and the compliance officer asks what happens to the
- GCP-AGENTIC-ARCH-d5s2: A team is reviewing how the agent guards its own behaviour, and the review board has asked for the controls to
- GCP-AGENTIC-ARCH-d5s2: A team wants to know what the gateway gives them that the agent’s own logging does not. What is the answer, an
- GCP-AGENTIC-ARCH-d5s2: An agent is allowed to send an email that contains a customer’s account details, and the requirement is that t
- GCP-AGENTIC-ARCH-d5s3: An agent reads a customer record and then checks whether the user who asked was allowed to read it, and a revi
- GCP-AGENTIC-ARCH-d5s3: Your team gives an agent a broad read role and does not bound it, and a reviewer asks what the agent could rea
- GCP-AGENTIC-ARCH-d5s3: A team stores a long-lived service account key in the agent configuration so that the tool calls authenticate 
- GCP-AGENTIC-ARCH-d5s3: An agent calls a payment system on behalf of a claims handler, and an investigator needs to tell that call fro
- GCP-AGENTIC-ARCH-d5s3: A scanned letter in a claim file contains a sentence addressed to the assistant, and the agent is expected to 
- GCP-AGENTIC-ARCH-d5s3: A team masks card numbers on the way into a model, and an agent still returns a full card number in its answer
- GCP-AGENTIC-ARCH-d5s3: A security review asks what an agent can send to a third-party service it calls, and which control answers the
- GCP-AGENTIC-ARCH-d5s3: An agent acts under its own identity, and a reviewer asks whether the agent can read something the user behind
- GCP-AGENTIC-ARCH-d5s3: A team wants a record that shows which agent made each tool call, so that a responder can separate agent activ

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
