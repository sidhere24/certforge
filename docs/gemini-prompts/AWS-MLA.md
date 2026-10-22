# AWS-MLA — AWS Certified Machine Learning Engineer – Associate (MLA-C02)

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

- **Exam code:** AWS-MLA
- **Course slug:** aws-ml-engineer-associate
- **Examining body:** AWS
- **The bank has 224 questions. The floor is 300, so it needs 76 more — this round should bring 40.**

## The published blueprint

Data Preparation for ML and AI (28%)
ML Model and Foundation Model (FM) Development (24%)
Deployment and Orchestration of ML and AI Workflows (24%)
Operating, Monitoring, and Securing ML and AI Solutions (24%)

## Where the facts come from

- examGuide: https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html
- certificationPage: https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/
- announcement: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- MLA-C02-d1s1 — Collect and store data   (domain: Data Preparation for ML and AI (28%); 16 questions already)
- MLA-C02-d1s2 — Ingest and store data for AI applications   (domain: Data Preparation for ML and AI (28%); 16 questions already)
- MLA-C02-d1s3 — Transform data and engineer features   (domain: Data Preparation for ML and AI (28%); 16 questions already)
- MLA-C02-d1s4 — Validate data quality and manage bias   (domain: Data Preparation for ML and AI (28%); 16 questions already)
- MLA-C02-d2s1 — Choose modeling approaches for ML and AI   (domain: ML Model and Foundation Model (FM) Development (24%); 19 questions already)
- MLA-C02-d2s2 — Train, fine-tune, and customize models   (domain: ML Model and Foundation Model (FM) Development (24%); 19 questions already)
- MLA-C02-d2s3 — Analyze and evaluate model performance   (domain: ML Model and Foundation Model (FM) Development (24%); 19 questions already)
- MLA-C02-d3s1 — Select deployment infrastructure and inference strategies   (domain: Deployment and Orchestration of ML and AI Workflows (24%); 18 questions already)
- MLA-C02-d3s2 — Provision and configure resources for ML and AI workloads   (domain: Deployment and Orchestration of ML and AI Workflows (24%); 17 questions already)
- MLA-C02-d3s3 — Build CI/CD pipelines for MLOps and AI workloads   (domain: Deployment and Orchestration of ML and AI Workflows (24%); 17 questions already)
- MLA-C02-d4s1 — Monitor inference and model performance   (domain: Operating, Monitoring, and Securing ML and AI Solutions (24%); 18 questions already)
- MLA-C02-d4s2 — Optimize infrastructure cost and performance   (domain: Operating, Monitoring, and Securing ML and AI Solutions (24%); 16 questions already)
- MLA-C02-d4s3 — Secure ML and AI workloads and endpoints   (domain: Operating, Monitoring, and Securing ML and AI Solutions (24%); 17 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- MLA-C02-d1s1: A retail analytics team keeps five years of historical order extracts in Amazon S3 for audit and occasional mo
- MLA-C02-d1s1: A data engineer uploads a training extract to Amazon S3 without setting any storage class on the request. The 
- MLA-C02-d1s1: A machine learning engineer points an AWS Glue DataBrew dataset at an Amazon S3 prefix that holds training ext
- MLA-C02-d1s1: An IoT platform team must absorb a sustained twenty-fold rise in device telemetry without rebuilding its consu
- MLA-C02-d1s1: A media company routes application events through Amazon Data Firehose into an Amazon S3 bucket partitioned by
- MLA-C02-d1s1: A fraud detection team needs training rows that combine clickstream events in Amazon S3, customer profiles in 
- MLA-C02-d1s1: A finance team exposes a table of Amazon Redshift columns to its machine learning pipeline through the AWS Glu
- MLA-C02-d1s1: A clinical team trains an image classification model over a 900 column record set and reports that each epoch 
- MLA-C02-d1s1: A bank stores historical transaction features in Amazon SageMaker Feature Store and needs to rebuild a trainin
- MLA-C02-d1s1: A recommendation service needs the freshest feature values with millisecond reads at prediction time, and the 
- MLA-C02-d1s1: A legal documents team wants semantic search over 400 million vectors without managing a search cluster, and i
- MLA-C02-d1s1: A search team indexes 2,048 dimensional product embeddings in Amazon OpenSearch Service and needs to answer ne
- MLA-C02-d1s1: A subscription service must publish a user's session score to its online feature store the moment the event ar
- MLA-C02-d1s1: A streaming analytics team sees consumer lag growing during a traffic spike. The service runs in on-demand cap
- MLA-C02-d1s1: A data platform team stores training extract in Amazon S3 and wants the cheapest class for objects whose acces
- MLA-C02-d1s1: A team must keep a curated set of features both for training a model and for low-latency serving, and it must 
- MLA-C02-d1s2: A legal tech company wants a RAG assistant over its case documents and asks its architects to choose between a
- MLA-C02-d1s2: A support team indexes product manuals and needs to retrieve the passage that best matches a customer question
- MLA-C02-d1s2: A retailer's recommendation service reads feature values during checkout and occasionally updates a single val
- MLA-C02-d1s2: A knowledge base team must store compact binary embeddings rather than float32 vectors to reduce index size. T
- MLA-C02-d1s2: A data platform team is planning a retrieval pipeline and wants the Bedrock knowledge base to run the ingestio
- MLA-C02-d1s2: A healthcare team stores clinical notes, radiology images, and consultation audio for a clinical assistant, an
- MLA-C02-d1s2: A streaming payments service must publish the newest device risk score to its online feature store the instant
- MLA-C02-d1s2: An ML platform team runs one feature group for both the nightly training job and the real-time scoring service
- MLA-C02-d1s2: A recommendation team wants to store product embeddings produced by an Amazon Bedrock embeddings model and the
- MLA-C02-d1s2: A document assistant must cite the exact page of a policy PDF it used to answer a question, and the compliance
- MLA-C02-d1s2: A platform team needs a feature group that several teams can extend after it has been created, and it needs a 
- MLA-C02-d1s2: A recommendation platform wants extremely low-latency feature reads for a checkout path that runs thousands of
- MLA-C02-d1s2: A data team is migrating an Amazon S3 corpus of customer PDFs into a retrieval pipeline and has to decide whet
- MLA-C02-d1s2: A support platform team must answer questions over a large archive of product manuals and needs to see which c
- MLA-C02-d1s2: A bank wants its retrieval pipeline to store embeddings in a database the team already operates, and it needs 
- MLA-C02-d1s2: A team must import customer data held in several warehouses and object stores, then clean it before it ever re
- MLA-C02-d1s3: A lender's training data has a household income column with a long right tail, and a linear model performs poo
- MLA-C02-d1s3: A retail team wants an interactive way to profile a new customer extract, spot column problems, and apply repe
- MLA-C02-d1s3: A RAG team has an Amazon Bedrock knowledge base and wants each retrieved chunk to carry the source file, the s
- MLA-C02-d1s3: A media company fine-tunes a foundation model on Amazon Bedrock and prepares the training set as a CSV file. T
- MLA-C02-d1s3: A bank's fraud model needs the same engineered features at training time and at scoring time, and the team is 
- MLA-C02-d1s3: A search team indexes product descriptions with one embeddings model and then serves queries with a different 
- MLA-C02-d1s3: A call centre wants a support assistant to handle phrasings that never appeared in its training logs. The team
- MLA-C02-d1s3: A hospital must train a model on discharge summaries that contain patient names and dates of birth, and the co
- MLA-C02-d1s3: An analytics team must combine a 2 TB clickstream extract with a customer dimension table and produce one trai
- MLA-C02-d1s3: A model team's features use values from two systems with different scales, and a gradient-based model trains p
- MLA-C02-d1s3: A streaming platform must enrich each event with a derived value before it reaches the online feature store, a
- MLA-C02-d1s3: A retail team needs the date column in its training set split into separate year, month, and weekday fields so
- MLA-C02-d1s3: A product team builds a retrieval pipeline and finds that answers skip the sentence that links two facts, beca
- MLA-C02-d1s3: A support team wants a repeatable way to turn raw ticket exports into the exact feature set its model expects,
- MLA-C02-d1s3: A model team prepares data for a foundation model customization job and wants to know which datasets it must s
- MLA-C02-d1s3: A team must build features from a large batch of records and from a live stream, and it must have them availab
- MLA-C02-d1s4: A data engineer needs to assert that a customer column never contains a null value and that the table holds at
- MLA-C02-d1s4: A fraud dataset contains 4 percent positives and 96 percent negatives. A classifier scores 96 percent accuracy
- MLA-C02-d1s4: A retail company builds a hiring model and discovers the model under-selects applicants from one region. The t
- MLA-C02-d1s4: A hospital has 400 chest radiographs with no clinician labels and needs a supervised classifier. The team need
- MLA-C02-d1s4: A marketing team wants to add more variety to a small set of customer testimonials so that a classifier traine
- MLA-C02-d1s4: A retail dataset contains 30,000 duplicate customer rows because a nightly export was retried. The team remove
- MLA-C02-d1s4: A team fine-tunes a chat model on customer questions and answers and finds that one quarter of the pairs conta
- MLA-C02-d1s4: A payments team profiles a dataset and finds that 8 percent of the amount column is empty while the rest of th
- MLA-C02-d1s4: An analytics team wants to know how many rows a Glue Data Catalog table holds before it publishes a training e
- MLA-C02-d1s4: A research team prepares a dataset for a computer vision model where 60 percent of the images show daylight sc
- MLA-C02-d1s4: A team must catch unexpected values in a city column, such as a three letter code that should be five characte
- MLA-C02-d1s4: A media company discovers that its training extract contains impossible sensor readings, such as negative temp
- MLA-C02-d1s4: A data platform team writes a Glue Data Quality rule set and wants to combine a nullness check with a row coun
- MLA-C02-d1s4: A quality engineer profiles a dataset in AWS Glue DataBrew and sees a summary of column statistics, a list of 
- MLA-C02-d1s4: An image dataset contains 12,000 cat images and 300 dog images, and a classifier trained on it never predicts 
- MLA-C02-d1s4: A team must check a lending model for a different outcome across two groups of customers, and it must be able 
- MLA-C02-d2s1: You are the ML engineer on a bank document platform team, and the requirement is the cheapest accurate way to 
- MLA-C02-d2s1: You are a developer on a team that calls two different Amazon Bedrock foundation models from one application, 
- MLA-C02-d2s1: You are the architect for a retail customer assistant that must answer questions using internal stock and poli
- MLA-C02-d2s1: You are the ML engineer on a mobile team with a 400 millisecond end-to-end latency budget for summarising a me
- MLA-C02-d2s1: You are the lead engineer at a start-up that must ship a document summariser in six weeks with no ML team, and
- MLA-C02-d2s1: You are the model risk engineer for an insurance company, and the requirement is to explain to underwriters wh
- MLA-C02-d2s1: You are the platform engineer for an operations team that runs the same prompt against two foundation models e
- MLA-C02-d2s1: You are the compliance engineer on a model team, and the requirement is to show where a model was trained and 
- MLA-C02-d2s1: You are the ML platform engineer on a marketing team, and you find that a customised foundation model cannot b
- MLA-C02-d2s1: You are the research lead for a company that must shrink a large general model into a smaller one that keeps i
- MLA-C02-d2s1: You are an ML engineer for a telemetry company that must forecast equipment failure thirty days ahead, and the
- MLA-C02-d2s1: You are the data scientist on a bank fraud team, and the requirement is a first model for a binary fraud flag 
- MLA-C02-d2s1: You are the ML engineer for a contact centre team that wants to change the phrasing the assistant uses and the
- MLA-C02-d2s1: You are the platform engineer for an enterprise that trained a Llama derivative in its own environment, and th
- MLA-C02-d2s1: You are the SRE for a gaming studio that serves a small chat model to players worldwide, and the requirement i
- MLA-C02-d2s1: You are the finance partner for a pharma team, and the requirement is flat serving latency during a trial enro
- MLA-C02-d2s1: You are the ML engineer for a speech analytics team that must turn customer voice recordings into searchable t
- MLA-C02-d2s1: You are the modelling lead for an insurer that must classify claim narratives into eleven fixed categories wit
- MLA-C02-d2s1: A team must choose a foundation model and must be able to justify the choice on more than the published qualit
- MLA-C02-d2s2: You are the data scientist on a team that must classify customer tickets into nine labels, and the requirement
- MLA-C02-d2s2: You are the data scientist on a team that wants to search eleven hyperparameters, two categorical with twenty 
- MLA-C02-d2s2: You are the ML engineer on a team whose tuning job must finish inside a week because a downstream pipeline wai
- MLA-C02-d2s2: You are the platform engineer for a team running training on Amazon EC2 Spot capacity, and the requirement is 
- MLA-C02-d2s2: You are the ML engineer on a vision team training a segmentation model that fits comfortably on one GPU, with 
- MLA-C02-d2s2: You are the research engineer on a team that fine-tunes a large language model, and the requirement is that ge
- MLA-C02-d2s2: You are the ML engineer for a team fine-tuning on 400 support transcripts where the evaluation score fell agai
- MLA-C02-d2s2: You are the platform engineer maintaining training code written against the SageMaker Python SDK v2 Estimator 
- MLA-C02-d2s2: You are the ML engineer on a team whose training job must make exactly 3,000 optimiser updates over 600,000 ro
- MLA-C02-d2s2: You are the modelling lead for a company running three similar models that are each right about 70 percent of 
- MLA-C02-d2s2: You are the AI lead for a legal team with 8,000 question and answer pairs reviewed and approved by a lawyer, a
- MLA-C02-d2s2: You are the research engineer on a team with a large corpus of unlabelled scientific papers, and the requireme
- MLA-C02-d2s2: You are the FinOps analyst for a finance team running a Bedrock customisation job over 200,000 training record
- MLA-C02-d2s2: You are the ML engineer for an operations team choosing a search strategy for a large hyperparameter search, a
- MLA-C02-d2s2: You are the data scientist on a search team that measures two candidate models, and the requirement is that th
- MLA-C02-d2s2: You are the ML engineer for a team that wants many training jobs to run in parallel during a hyperparameter se
- MLA-C02-d2s2: You are the RAG engineer for a team whose retrieval quality is poor and whose embedding model produces weak ve
- MLA-C02-d2s2: You are the ML engineer applying a small domain fine-tune in a team whose requirement is that general question
- MLA-C02-d2s2: A team wants its generative application to answer from its own material and to refuse anything that falls outs
- MLA-C02-d2s3: You are the MLOps engineer on a team that needs an objective, repeatable score for two candidate models before
- MLA-C02-d2s3: You are the evaluation engineer for a content team that wants to judge whether generated answers are genuinely
- MLA-C02-d2s3: You are the data engineer on a team whose Bedrock RAG evaluation fails because it cannot tell whether retrieva
- MLA-C02-d2s3: You are the product lead for a summarisation product reviewed by a panel that must judge helpfulness, tone, an
- MLA-C02-d2s3: You are the NLP engineer for a team that summarises support tickets, and the requirement is an NLP metric scor
- MLA-C02-d2s3: You are the reviewer in a deployment team, and the requirement is that promoting a model version should trigge
- MLA-C02-d2s3: You are the model risk engineer at an insurer who must show why a claims model rejected a specific case and wh
- MLA-C02-d2s3: You are the data engineer on a team that must measure how much of its training corpus is missing values, and t
- MLA-C02-d2s3: You are the data science lead on a team that must reproduce a training run from nine months ago and show which
- MLA-C02-d2s3: You are the MLOps engineer on a team that must compare a candidate model with the production model before swit
- MLA-C02-d2s3: You are the monitoring engineer for a production model whose accuracy fell from 91 percent to 78 percent over 
- MLA-C02-d2s3: You are the ML engineer on a team whose fraud model accuracy dropped after a data pipeline change and whose tr
- MLA-C02-d2s3: You are the platform engineer on a team that keeps three prompt templates for one assistant task, and the requ
- MLA-C02-d2s3: You are the AI engineer for a RAG assistant whose fluent answers frequently contradict the source documents. W
- MLA-C02-d2s3: You are the MLOps engineer for a team that must detect a shift between live model behaviour and the behaviour 
- MLA-C02-d2s3: You are the evaluation engineer for a team that must measure whether a candidate classifier and the incumbent 
- MLA-C02-d2s3: You are the responsible AI lead for a hiring team that must quantify how far model outcomes differ between dem
- MLA-C02-d2s3: A team must keep every trained model with its version and the metrics it reached, and it must approve a model 
- MLA-C02-d2s3: A team is about to put a foundation model into production and must compare the shortlisted models on its own d
- MLA-C02-d3s1: You are the ML engineer for a document classification service whose traffic spikes twice a day and then stops 
- MLA-C02-d3s1: You are the platform engineer for a team that must serve a GPU model and keep the endpoint inside a private VP
- MLA-C02-d3s1: You are the SRE for an API platform whose endpoint receives bursts that must never be throttled by a per-endpo
- MLA-C02-d3s1: You are the on-call engineer for an endpoint whose first request after an idle period takes six seconds while 
- MLA-C02-d3s1: You are the ML engineer for a service that submits 900 MB video files for scoring and waits up to forty minute
- MLA-C02-d3s1: You are the developer wiring an asynchronous endpoint into a job runner, and the requirement is that the runne
- MLA-C02-d3s1: You are the ML engineer on a team that must score a 900 GB historical extract every night with no interactive 
- MLA-C02-d3s1: You are the platform engineer for a catalogue of 6,000 models that are each queried a handful of times a day, 
- MLA-C02-d3s1: You are the ML engineer for a marketplace team hosting models with different frameworks on one endpoint, and t
- MLA-C02-d3s1: You are the ML engineer for a team that serves a preprocessing container followed by a model container, and th
- MLA-C02-d3s1: You are the MLOps engineer evaluating a new model version against the one in production, and the requirement i
- MLA-C02-d3s1: You are the architect choosing between a real-time endpoint and a serverless endpoint for an internal tool wit
- MLA-C02-d3s1: You are the ML engineer for a team that fine-tuned a foundation model on its own documents and now hosts it on
- MLA-C02-d3s1: You are the platform engineer for a startup that trained a Mistral model on its own infrastructure and wants t
- MLA-C02-d3s1: You are the AI engineer building a customer service agent that must both look up order history and answer from
- MLA-C02-d3s1: You are the AI platform engineer deploying an agent that must run untrusted code, call tools, and keep per-use
- MLA-C02-d3s1: You are the search engineer deploying a RAG assistant and the requirement is that the best matching passages r
- MLA-C02-d3s1: A model serves an application that is busy in the morning and idle for the rest of the day, and the team does 
- MLA-C02-d3s2: You are the SRE for a real-time endpoint whose p95 latency climbs during the trading day, and the requirement 
- MLA-C02-d3s2: You are the platform engineer for a team whose endpoint scales out and then immediately scales back in, and th
- MLA-C02-d3s2: You are the SRE for a rarely used internal endpoint that must cost almost nothing overnight, and the requireme
- MLA-C02-d3s2: You are the network engineer placing a SageMaker AI workload inside a private VPC, and the requirement is that
- MLA-C02-d3s2: You are the developer replacing a console-based model deployment with a repeatable script, and the requirement
- MLA-C02-d3s2: You are the platform engineer rebuilding the serving environment after a Region migration, and the requirement
- MLA-C02-d3s2: You are the ML engineer packaging custom inference code, and the requirement is that the model container image
- MLA-C02-d3s2: You are the search engineer with a Bedrock knowledge base whose source documents changed this morning, and the
- MLA-C02-d3s2: You are the AI engineer configuring a Bedrock knowledge base for a document corpus and the requirement is that
- MLA-C02-d3s2: You are the ML engineer for a service whose model needs a GPU and whose traffic is steady all day, and the req
- MLA-C02-d3s2: You are the AI engineer for a support assistant that must remember each customer's conversation history betwee
- MLA-C02-d3s2: You are the ML engineer for a team that wants the serving tier to use capacity it has already paid for, and th
- MLA-C02-d3s2: You are the search engineer for a RAG assistant and the requirement is that the context passed to the generato
- MLA-C02-d3s2: You are the platform engineer for a team whose endpoints must warm up quickly and predictably for a morning tr
- MLA-C02-d3s2: You are the platform engineer packaging a custom inference image for a SageMaker AI endpoint and the requireme
- MLA-C02-d3s2: A team serves a model from Lambda and needs to keep one function from taking the whole concurrency allowance t
- MLA-C02-d3s2: A team wants one place where engineers explore the data, write the training script, and launch the job, with t
- MLA-C02-d3s3: You are the ML engineer designing a delivery pipeline where source changes must trigger a build and then a dep
- MLA-C02-d3s3: You are the release engineer for a container service where a new task set must be rolled out to a small share 
- MLA-C02-d3s3: You are the MLOps engineer on a team that wants the orchestration to autoscale its own compute and to keep a h
- MLA-C02-d3s3: You are the MLOps engineer whose pipeline promotes a new model to production, and the requirement is that a hu
- MLA-C02-d3s3: You are the MLOps engineer whose pipeline should stop before deployment when the evaluation score is below a t
- MLA-C02-d3s3: You are the release engineer for a model endpoint that must return to the previous production artefact automat
- MLA-C02-d3s3: You are the MLOps engineer for a fraud model whose accuracy has drifted for six weeks, and the requirement is 
- MLA-C02-d3s3: You are the ML platform engineer whose auditors must be able to prove which model version is in production and
- MLA-C02-d3s3: You are the AI engineer whose pipeline promotes a prompt template to production alongside the model, and the r
- MLA-C02-d3s3: You are the AI engineer whose team changed a prompt and the assistant's answers regressed, and the requirement
- MLA-C02-d3s3: You are the MLOps engineer whose agent release process must keep track of which agent version is live and roll
- MLA-C02-d3s3: You are the ML platform engineer whose company policy requires that every production foundation model deployme
- MLA-C02-d3s3: You are the search engineer whose Bedrock knowledge base still answers from the previous version of the policy
- MLA-C02-d3s3: You are the ML engineer whose pipeline must create an endpoint only after a training job has finished and regi
- MLA-C02-d3s3: You are the platform engineer whose team uses a third-party source repository and the requirement is a managed
- MLA-C02-d3s3: You are the MLOps engineer whose pipeline must carry data lineage from the source tables through training and 
- MLA-C02-d3s3: A team must retrain and redeploy a model automatically whenever the training data changes, and it must not man
- MLA-C02-d4s1: You are the AI platform engineer for a team that has just adopted foundation models, and the requirement is a 
- MLA-C02-d4s1: You are the FinOps analyst whose foundation model bill tripled, and the requirement is a view of how many toke
- MLA-C02-d4s1: You are the observability engineer whose team runs one model on Amazon Bedrock and another on a third-party pr
- MLA-C02-d4s1: You are the SRE for a real-time endpoint and the requirement is to alert when clients start seeing errors and 
- MLA-C02-d4s1: You are the monitoring engineer whose team must analyse what customers actually sent to a live endpoint, and t
- MLA-C02-d4s1: You are the MLOps engineer comparing two candidate models on live traffic before a cutover, and the requiremen
- MLA-C02-d4s1: You are the evaluation engineer for a team that ships foundation model releases every week, and the requiremen
- MLA-C02-d4s1: You are the data scientist whose fraud model has quietly degraded as the customer mix changed, and the require
- MLA-C02-d4s1: You are the AI engineer whose multi-step assistant sometimes returns nothing useful, and the requirement is th
- MLA-C02-d4s1: You are the lead analyst whose leadership wants one dashboard showing drift and model performance trends acros
- MLA-C02-d4s1: You are the monitoring engineer who publishes a business level metric each hour and needs an alarm when it beh
- MLA-C02-d4s1: You are the ML platform engineer joining a project and the requirement is that you know which monitoring servi
- MLA-C02-d4s1: You are the ML engineer whose team must explain a tabular model's individual predictions, and the requirement 
- MLA-C02-d4s1: You are the training engineer who needs gradient and activation distributions from a training run to understan
- MLA-C02-d4s1: You are the platform engineer whose application calls several AWS services in sequence and the requirement is 
- MLA-C02-d4s1: You are the compliance engineer whose organisation must prove which model invocation was made under which acco
- MLA-C02-d4s1: You are the platform engineer whose foundation model calls need an audit trail that records the prompts and re
- MLA-C02-d4s1: A team must watch the latency and the error rate of a live model endpoint and must be paged when either of the
- MLA-C02-d4s2: You are the FinOps analyst whose training bill is dominated by a job that runs for six hours a day and can be 
- MLA-C02-d4s2: You are the platform engineer for an internal scoring service that receives traffic for ten minutes each morni
- MLA-C02-d4s2: You are the FinOps analyst whose foundation model bill grew sharply, and the requirement is to see the spend b
- MLA-C02-d4s2: You are the ML platform engineer whose team must be told when the monthly machine learning spend is heading ab
- MLA-C02-d4s2: You are the platform engineer whose endpoint runs a small model on instances far larger than it needs, and the
- MLA-C02-d4s2: You are the ML engineer choosing a serving instance family for a model that needs GPU memory but only modest t
- MLA-C02-d4s2: You are the platform engineer whose foundation model traffic is spiky and whose latency target must hold durin
- MLA-C02-d4s2: You are the AI engineer whose assistant sends a long system prompt on every single request, and the requiremen
- MLA-C02-d4s2: You are the search engineer whose knowledge base ingestion cost more than expected, and the requirement is tha
- MLA-C02-d4s2: You are the search engineer whose vector index holds many millions of small embeddings and the requirement is 
- MLA-C02-d4s2: You are the platform engineer whose agent re-plans its steps several times for a single customer request, and 
- MLA-C02-d4s2: You are the FinOps lead whose three teams share one AWS account, and the requirement is that the machine learn
- MLA-C02-d4s2: You are the ML platform engineer whose training data has been written once and read a handful of times a year,
- MLA-C02-d4s2: You are the platform engineer whose streaming ingestion cost grew with the number of producer calls rather tha
- MLA-C02-d4s2: You are the SRE whose serving tier must stay reliable when the underlying capacity is reclaimed, and the requi
- MLA-C02-d4s2: A team must cut the cost of the compute that serves a model, and it must keep the same code and the same work 
- MLA-C02-d4s3: You are the security engineer whose inference images live in a private Amazon ECR registry, and the requiremen
- MLA-C02-d4s3: You are the platform engineer configuring ECR scanning and the requirement is that the operating system packag
- MLA-C02-d4s3: You are the ML platform engineer whose training job can read every bucket in the account, and the requirement 
- MLA-C02-d4s3: You are the security engineer configuring a safeguard for a banking assistant, and the requirement is that a p
- MLA-C02-d4s3: You are the compliance engineer whose chatbot must not echo a customer's date of birth back into a response, a
- MLA-C02-d4s3: You are the AI engineer whose RAG assistant invents facts that are not in the retrieved documents, and the req
- MLA-C02-d4s3: You are the security engineer who must prove that a stored prompt would have been blocked by a policy before t
- MLA-C02-d4s3: You are the ML platform engineer whose team must give a junior data scientist access to one feature group with
- MLA-C02-d4s3: You are the network engineer placing a SageMaker AI workload in a private VPC, and the requirement is that the
- MLA-C02-d4s3: You are the compliance engineer whose organisation must show which foundation model calls were made, by which 
- MLA-C02-d4s3: You are the data engineer whose Amazon S3 corpus contains personal data that was never labelled as sensitive, 
- MLA-C02-d4s3: You are the security engineer whose guardrail blocks the word competitors in a chat application, and the requi
- MLA-C02-d4s3: You are the platform engineer who must encrypt model artefacts and training data at rest with keys the team ma
- MLA-C02-d4s3: You are the ML engineer debugging why a training job cannot read the training data, and the requirement is tha
- MLA-C02-d4s3: You are the AI engineer whose team must stop a specialist model from being reached by an unexpected caller. Wh
- MLA-C02-d4s3: You are the AI engineer whose assistant must not be tricked into revealing its system prompt by a crafted inst
- MLA-C02-d4s3: A team is building a generative AI application on Amazon Bedrock and must be clear about which side of the sha

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
