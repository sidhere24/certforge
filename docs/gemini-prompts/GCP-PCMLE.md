# GCP-PCMLE — Professional Cloud Machine Learning Engineer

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

- **Exam code:** GCP-PCMLE
- **Course slug:** gcp-pcmle
- **Examining body:** Google Cloud
- **The bank has 194 questions. The floor is 300, so it needs 106 more — this round should bring 40.**

## The published blueprint

Architecting low-code AI solutions (~13%)
Collaborating within and across teams to manage data and models (~16%)
Scaling prototypes into ML models (~21%)
Serving and scaling models (~20%)
Automating and orchestrating ML pipelines (~18%)
Monitoring AI solutions (~13%)

## Where the facts come from

- examGuide: https://services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_english_new.pdf
- sampleQuestions: https://docs.google.com/forms/d/e/1FAIpQLSeYmkCANE81qSBqLW0g2X7RoskBX9yGYQu-m1TtsjMvHabGqg/viewform
- certificationPage: https://cloud.google.com/certification/machine-learning-engineer

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- GCP-PCMLE-d1s1 — 1.1 BigQuery ML and AutoML   (domain: Domain 1: Architecting low-code AI solutions (~13%); 14 questions already)
- GCP-PCMLE-d1s2 — 1.2 AI APIs and foundational models   (domain: Domain 1: Architecting low-code AI solutions (~13%); 14 questions already)
- GCP-PCMLE-d2s1 — 2.1 Exploring and preprocessing data for ML   (domain: Domain 2: Collaborating within and across teams to manage data and models (~16%); 13 questions already)
- GCP-PCMLE-d2s2 — 2.2 Model prototyping using notebooks   (domain: Domain 2: Collaborating within and across teams to manage data and models (~16%); 14 questions already)
- GCP-PCMLE-d2s3 — 2.3 Tracking and running ML experiments   (domain: Domain 2: Collaborating within and across teams to manage data and models (~16%); 14 questions already)
- GCP-PCMLE-d3s1 — 3.1 Building models given the task   (domain: Domain 3: Scaling prototypes into ML models (~21%); 13 questions already)
- GCP-PCMLE-d3s2 — 3.2 Training models   (domain: Domain 3: Scaling prototypes into ML models (~21%); 14 questions already)
- GCP-PCMLE-d3s3 — 3.3 Choosing hardware for training   (domain: Domain 3: Scaling prototypes into ML models (~21%); 14 questions already)
- GCP-PCMLE-d4s1 — 4.1 Serving models   (domain: Domain 4: Serving and scaling models (~20%); 14 questions already)
- GCP-PCMLE-d4s2 — 4.2 Scaling online model serving   (domain: Domain 4: Serving and scaling models (~20%); 14 questions already)
- GCP-PCMLE-d5s1 — 5.1 Developing end-to-end ML pipelines   (domain: Domain 5: Automating and orchestrating ML pipelines (~18%); 14 questions already)
- GCP-PCMLE-d5s2 — 5.2 Automating model retraining   (domain: Domain 5: Automating and orchestrating ML pipelines (~18%); 14 questions already)
- GCP-PCMLE-d6s1 — 6.1 Identifying risks to AI solutions   (domain: Domain 6: Monitoring AI solutions (~13%); 14 questions already)
- GCP-PCMLE-d6s2 — 6.2 Monitoring, testing, and troubleshooting AI solutions   (domain: Domain 6: Monitoring AI solutions (~13%); 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- GCP-PCMLE-d1s1: A retail analyst must predict a continuous value for each customer, such as the weekly spend you can expect, a
- GCP-PCMLE-d1s1: After training a churn classifier in BigQuery with CREATE MODEL, a data analyst needs to score every row of a 
- GCP-PCMLE-d1s1: A supply-chain analyst has three years of dated weekly demand for 1,200 stock keeping units and must forecast 
- GCP-PCMLE-d1s1: A fintech team already stores two terabytes of labelled transaction data in BigQuery and wants to classify cha
- GCP-PCMLE-d1s1: A bank holds 400,000 labelled rows describing loan applicants and wants a classifier without hand-written feat
- GCP-PCMLE-d1s1: A retailer wants Vertex AI to prepare features, select the informative columns and search hyperparameter value
- GCP-PCMLE-d1s1: A developer working in BigQuery needs to train a logistic regression model over a table of customer churn hist
- GCP-PCMLE-d1s1: After training a BigQuery ML binary classifier to predict whether a subscription will churn, a product manager
- GCP-PCMLE-d1s1: A data scientist sees that raw purchase timestamps and city names are weak signals for a churn model, and want
- GCP-PCMLE-d1s1: A retailer has 80,000 catalogue photographs that are already tagged by product category and wants a custom vis
- GCP-PCMLE-d1s1: A legal team stores 60,000 internal case documents in BigQuery and wants a Gemini model that reflects the firm
- GCP-PCMLE-d1s1: A marketing analyst has 300,000 customer records with no labels and wants to group customers into similar segm
- GCP-PCMLE-d1s1: A photography startup wants to classify product photos into forty categories and also transcribe the text prin
- GCP-PCMLE-d1s1: An analyst must train a classification model on a table that already lives in BigQuery and then score new rows
- GCP-PCMLE-d1s2: A logistics company receives thousands of scanned supplier invoices with different layouts and needs structure
- GCP-PCMLE-d1s2: A product team must choose between three foundation models in Model Garden for a summarization feature, balanc
- GCP-PCMLE-d1s2: A creative studio needs to generate marketing artwork from text prompts for a campaign landing page. Which mod
- GCP-PCMLE-d1s2: A media company is building a campaign microsite that plays short generated video clips based on product descr
- GCP-PCMLE-d1s2: A call-centre platform must turn 4,000 recorded customer calls into searchable transcripts and then run sentim
- GCP-PCMLE-d1s2: A support team wants to understand what customers are complaining about in ticket text, including entity menti
- GCP-PCMLE-d1s2: A team is moving a Gemini-powered assistant from prototype to a customer-facing application with 50,000 daily 
- GCP-PCMLE-d1s2: A medical imaging startup wants to specialise a general-purpose foundation model on its own labelled scan data
- GCP-PCMLE-d1s2: A travel marketplace shows the same merchant descriptions to buyers in twelve languages, and the copy must be 
- GCP-PCMLE-d1s2: A document-processing team must read printed text from scanned receipts and detect standard objects in photos,
- GCP-PCMLE-d1s2: An application team wants to call a foundation model from Model Garden directly over an API without packaging 
- GCP-PCMLE-d1s2: Before committing to a foundation model for a production assistant, the team must weigh model quality against 
- GCP-PCMLE-d1s2: A clinic receives 5,000 scanned patient intake forms each day, some of them handwritten, and needs the answers
- GCP-PCMLE-d1s2: A team must add a translation capability to a customer application next week, and it must not train a model or
- GCP-PCMLE-d2s1: A data team must clean and join twelve terabytes of clickstream and billing records every night before trainin
- GCP-PCMLE-d2s1: A fraud team must reuse the same customer features during training and during live scoring, and it wants one p
- GCP-PCMLE-d2s1: A warehouse team wants to profile column distributions, spot nulls and join three large tables before any mode
- GCP-PCMLE-d2s1: A researcher has a 40 megabyte CSV of sensor readings that fits comfortably in memory and wants to impute miss
- GCP-PCMLE-d2s1: Before a model is trained on customer records that contain names, addresses and payment details, the complianc
- GCP-PCMLE-d2s1: A data scientist must explore a mixed corpus of product photographs and free-text reviews before choosing a mo
- GCP-PCMLE-d2s1: A model that scored well during training starts to underperform in production, and the team suspects the featu
- GCP-PCMLE-d2s1: A team migrating an existing Apache Spark preprocessing job to Google Cloud wants to keep the same PySpark cod
- GCP-PCMLE-d2s1: Before a model is trained, the team wants to know which columns are missing, how skewed the distributions are 
- GCP-PCMLE-d2s1: The same cleaning logic must run both for a 200 megabyte prototype dataset and for a nine terabyte production 
- GCP-PCMLE-d2s1: A data engineer is registering customer attributes in Vertex AI Feature Store and needs the construct that gro
- GCP-PCMLE-d2s1: A privacy review flags that the training table mixes protected health information with model features, and the
- GCP-PCMLE-d2s1: An analyst needs to scan a 900 gigabyte table of historical transactions to find patterns before committing to
- GCP-PCMLE-d2s2: A data scientist needs a managed Jupyter environment with the Vertex AI SDK, TensorFlow, PyTorch and scikit-le
- GCP-PCMLE-d2s2: A research engineer is prototyping a convolutional network for defect detection and wants an open-source deep 
- GCP-PCMLE-d2s2: Security requires that the prototyping notebooks used for patient data cannot reach the public internet and th
- GCP-PCMLE-d2s2: A team wants to evaluate several pre-trained foundation models against a few prompt examples before committing
- GCP-PCMLE-d2s2: A research team needs a framework built for fast numerical computation with automatic differentiation and just
- GCP-PCMLE-d2s2: Two engineers must work on the same feature-engineering notebook, review each other's changes and be able to r
- GCP-PCMLE-d2s2: A medical research group needs notebook collaboration with enterprise controls such as private connectivity, s
- GCP-PCMLE-d2s2: A team wants a well-established Python library of classical algorithms such as random forests, gradient boosti
- GCP-PCMLE-d2s2: A regulator later asks the team to prove exactly which data and code produced a submitted model, and the noteb
- GCP-PCMLE-d2s2: A notebook instance must read training data from a private bucket through an internal address and must not be 
- GCP-PCMLE-d2s2: The team has three weeks to decide whether a large language model can summarise case notes accurately, and it 
- GCP-PCMLE-d2s2: The prototyping team is being asked to justify the notebook bill each month and noticed that idle instances ke
- GCP-PCMLE-d2s2: The team wants every change to a modelling notebook reviewed by a second engineer before it is merged into the
- GCP-PCMLE-d2s2: A data scientist must explore a dataset and try ideas quickly before anything is trained for production, and t
- GCP-PCMLE-d2s3: The team runs dozens of training configurations a week and needs each run's parameters, metrics and artifacts 
- GCP-PCMLE-d2s3: Because there is no ground-truth label for the quality of a generated support reply, the team wants a language
- GCP-PCMLE-d2s3: An auditor must be able to show that the deployed model was built from a specific dataset revision and a speci
- GCP-PCMLE-d2s3: The team wants a repeatable, versioned workflow that runs each step as a managed job without maintaining any c
- GCP-PCMLE-d2s3: Three candidate models produced accuracy, precision, recall and F1 scores on the same holdout set, and the pro
- GCP-PCMLE-d2s3: A company operates across several clouds and needs its pipeline definitions to stay portable rather than locke
- GCP-PCMLE-d2s3: Six weeks after a model was released, a customer disputes one of its predictions and the team must rebuild tha
- GCP-PCMLE-d2s3: The team is deciding whether to standardise on Vertex AI Experiments or on Vertex AI Pipelines for a new initi
- GCP-PCMLE-d2s3: The model must be judged before it is released, and the team has labelled data it can set aside that the model
- GCP-PCMLE-d2s3: Three engineers work on similar models in different projects, and leadership wants a single place to compare t
- GCP-PCMLE-d2s3: A reviewer wants to know which training table produced a given model version, and the team wants that relation
- GCP-PCMLE-d2s3: After a release, the team's quality dashboard shows a steady decline over several weeks while the code and dat
- GCP-PCMLE-d2s3: The organisation already has Kubeflow pipeline definitions in its internal repository, and the team wants to r
- GCP-PCMLE-d2s3: A team must trace how a deployed model came to be, and it must keep a record of each run so that the results o
- GCP-PCMLE-d3s1: A utilities company must forecast electricity demand for each of its 400 substations from three years of hourl
- GCP-PCMLE-d3s1: A marketing analyst has forty columns of customer attributes in a table and needs a churn classifier delivered
- GCP-PCMLE-d3s1: A publisher wants one model that can draft product descriptions, answer customer questions and summarise long 
- GCP-PCMLE-d3s1: The architecture group must decide how a new recommendation model will be served, and the design changes compl
- GCP-PCMLE-d3s1: A bank's regulator requires that every rejection decision be explainable to the customer in plain language, an
- GCP-PCMLE-d3s1: A research team needs a novel loss function, a custom network architecture and a bespoke training loop that no
- GCP-PCMLE-d3s1: A vision team has 800,000 labelled photographs and found that a simple linear model underfits badly, while a d
- GCP-PCMLE-d3s1: The model review board has asked how much each input feature influenced a given prediction, so the team can an
- GCP-PCMLE-d3s1: A data science team has all of its training history in BigQuery tables and insists that model creation, evalua
- GCP-PCMLE-d3s1: An analyst has customer records with no labels and wants to find natural groups so that each group can be give
- GCP-PCMLE-d3s1: Two candidate approaches both meet the functional requirement, and the steering group wants to understand the 
- GCP-PCMLE-d3s1: A model reaches 99 percent accuracy on the training rows but only 82 percent on unseen data, which suggests it
- GCP-PCMLE-d3s1: A support agent should read a screenshot a customer sends, read the message that came with it, and answer with
- GCP-PCMLE-d3s2: A manufacturer has 2.4 million high-resolution inspection images that form the training set for a defect class
- GCP-PCMLE-d3s2: A fraud team stores 1.2 billion labelled transactions as columns and rows in a warehouse and wants to train on
- GCP-PCMLE-d3s2: A team wants to write the training loop itself, control the loss function and choose its own dependency versio
- GCP-PCMLE-d3s2: A data science team has a clean labelled table and wants a working baseline model this afternoon without writi
- GCP-PCMLE-d3s2: An existing team already maintains a Kubeflow deployment on Kubernetes and wants to run its portable pipeline 
- GCP-PCMLE-d3s2: The team's baseline model scored 0.82 F1 and they suspect the learning rate and tree depth were never explored
- GCP-PCMLE-d3s2: A legal team has 20,000 anonymised case summaries written in the firm's own style and wants a general-purpose 
- GCP-PCMLE-d3s2: A scheduled training job has failed three nights in a row, and the on-call engineer needs the most likely root
- GCP-PCMLE-d3s2: A pricing team has 1.5 million rows of historical price and demand data and wants to train a Vertex AI model t
- GCP-PCMLE-d3s2: A training job exits with a non-zero status and the team needs to know whether the container failed to start, 
- GCP-PCMLE-d3s2: The training set for a defect classifier is a folder of images in Cloud Storage, and the training job must rea
- GCP-PCMLE-d3s2: A foundation model fine-tune needs twelve accelerators that must communicate on every step, and a single machi
- GCP-PCMLE-d3s2: The team is preparing for an audit and must show which training code produced the model that is running in pro
- GCP-PCMLE-d3s2: A team must run training jobs across several different frameworks without managing the compute themselves, and
- GCP-PCMLE-d3s3: A team is fine-tuning a large transformer whose workload is dominated by dense matrix multiplications, and the
- GCP-PCMLE-d3s3: A team is training a model that fits easily on each of eight GPUs, and the simplest way to use all of them is 
- GCP-PCMLE-d3s3: A 70 billion parameter model cannot fit in the memory of a single accelerator, so the team has to split the we
- GCP-PCMLE-d3s3: The team has to run a small preprocessing job and a baseline model on shared infrastructure where no specialis
- GCP-PCMLE-d3s3: A team is training a convolutional network and needs an accelerator that is widely supported by deep learning 
- GCP-PCMLE-d3s3: The team must pick hardware for a training run with a fixed budget, a known model size and a target completion
- GCP-PCMLE-d3s3: The team has eight GPUs in one job and wants each one to process a different slice of every batch while keepin
- GCP-PCMLE-d3s3: A retailer wants to classify product images on small in-store devices that run on intermittent power and canno
- GCP-PCMLE-d3s3: Finance has flagged that the training budget was exceeded by a factor of four, and the team needs to know whic
- GCP-PCMLE-d3s3: The model weights are larger than the memory of any single accelerator the team can book, so the weights thems
- GCP-PCMLE-d3s3: The team is submitting a custom training job to Vertex AI and needs to state which machine type and which acce
- GCP-PCMLE-d3s3: A training run that took nine days on one machine is now planned across a cluster, and the team wants to know 
- GCP-PCMLE-d3s3: A team wants to train a large model at scale on Google Cloud and is looking for a managed accelerator designed
- GCP-PCMLE-d3s3: A training job must not be interrupted because the capacity it needs is not available, and the finance team wa
- GCP-PCMLE-d4s1: A mobile application needs a prediction for every user action in under 100 milliseconds, and the model was tra
- GCP-PCMLE-d4s1: The team must score 200 million historical transactions overnight to feed a marketing report, and no customer 
- GCP-PCMLE-d4s1: The team serves a scikit-learn model and a PyTorch model from the same platform and needs both prebuilt Python
- GCP-PCMLE-d4s1: The team promotes models to production every month and must be able to see every version, which one is live, a
- GCP-PCMLE-d4s1: The new model version is better offline but the team is nervous about switching every request at once, so they
- GCP-PCMLE-d4s1: Two model versions give different answers for the same request, and the business wants to know which one produ
- GCP-PCMLE-d4s1: The model expects numeric features, but the request carries free text and a timestamp, and the response must b
- GCP-PCMLE-d4s1: The team wants to serve a PyTorch model and an XGBoost model that were trained from custom scripts with their 
- GCP-PCMLE-d4s1: The team already builds container images in Cloud Build and wants to run its own prediction server under its o
- GCP-PCMLE-d4s1: The team wants to put a general-purpose model into production behind a managed endpoint without training or pa
- GCP-PCMLE-d4s1: After a bad release the team needs to restore the previous model's behaviour within the incident window, and t
- GCP-PCMLE-d4s1: The model serves internal risk scores to systems inside the corporate VPC, and the security team will not allo
- GCP-PCMLE-d4s1: The service level agreement promises 99 percent of responses within 200 milliseconds at 1,000 requests per sec
- GCP-PCMLE-d4s1: A model must answer requests from a live application within a fraction of a second, and a separate job must sc
- GCP-PCMLE-d4s2: The serving path must look up the same customer features that were used in training, in real time, for every i
- GCP-PCMLE-d4s2: The compliance team requires that the scoring service is reachable only from inside the corporate network, wit
- GCP-PCMLE-d4s2: The team is serving a large language model to 2,000 concurrent users and needs every token stream to stay resp
- GCP-PCMLE-d4s2: Traffic to the recommendation endpoint doubles every Monday morning and halves by midday, and the team does no
- GCP-PCMLE-d4s2: The team must run a single model for 50,000 requests per minute and let Google Cloud manage the underlying ins
- GCP-PCMLE-d4s2: The endpoint is meeting its throughput target but missing the latency target, and the team wants to reduce tim
- GCP-PCMLE-d4s2: The model was trained from a custom PyTorch script with pinned dependencies, and the serving tier must reprodu
- GCP-PCMLE-d4s2: A field service company deploys a damage-detection model onto handheld devices that must work with no connecti
- GCP-PCMLE-d4s2: Every request needs a customer's latest feature values, and the values must be identical to the ones used in t
- GCP-PCMLE-d4s2: The autoscaler is adding replicas too late during traffic spikes, and the team needs to understand which signa
- GCP-PCMLE-d4s2: The model is too large to fit comfortably in the memory available to each serving replica, and the team cannot
- GCP-PCMLE-d4s2: A partner needs to call the scoring API from its own systems over the internet, and the security team has appr
- GCP-PCMLE-d4s2: Before the launch review, the team must prove that the tuned model meets the latency and memory budget on the 
- GCP-PCMLE-d4s2: A team must serve a model with the same feature values it was trained on, and it must not build and run the fe
- GCP-PCMLE-d5s1: The team wants a managed workflow service on Google Cloud that runs each step of an ML pipeline as a job and k
- GCP-PCMLE-d5s1: The data team's existing orchestration is written as Apache Airflow DAGs, and they want a managed service to r
- GCP-PCMLE-d5s1: A nightly pipeline moves data from a partner's feed into the warehouse, and a schema change last month silentl
- GCP-PCMLE-d5s1: The pipeline trains a new model version every week, and the team will not deploy one unless it beats the live 
- GCP-PCMLE-d5s1: One stage of the pipeline must run a distributed Python job that fans out across many workers with Ray, and th
- GCP-PCMLE-d5s1: The deployed model is underperforming even though the offline evaluation looked good, and the team finds that 
- GCP-PCMLE-d5s1: Several teams each need the same standard workflow of extract, train, evaluate and deploy, and the platform te
- GCP-PCMLE-d5s1: The platform team needs to customise the orchestration runtime itself, including custom operators and networki
- GCP-PCMLE-d5s1: An auditor asks which version of the training data a pipeline run consumed, and the platform team wants the an
- GCP-PCMLE-d5s1: A partner added a new column and renamed an existing one without telling the data team, and the nightly job wr
- GCP-PCMLE-d5s1: Once the pipeline has produced a validated model, the artefact has to be pushed to the serving endpoint and th
- GCP-PCMLE-d5s1: The platform team has no capacity to run or patch any infrastructure for the data science group, and the engin
- GCP-PCMLE-d5s1: The workflow must trigger a BigQuery job, a Vertex AI training run and a deployment to Cloud Run, each with it
- GCP-PCMLE-d5s1: A team wants its machine learning workflow to run the same way every time and to be governed rather than start
- GCP-PCMLE-d5s2: The team cannot retrain on every signal, and the business wants a written rule for when a new model is rebuilt
- GCP-PCMLE-d5s2: The team wants code changes in the training repository to trigger a build that runs the tests, trains the mode
- GCP-PCMLE-d5s2: The pipeline checks a signal every hour and only rebuilds the model when the signal crosses a threshold, rathe
- GCP-PCMLE-d5s2: A new model version has been trained by the automated pipeline, and the team needs evidence that it is at leas
- GCP-PCMLE-d5s2: The freshly retrained model has better offline metrics, but a wrong promotion would hit every customer at once
- GCP-PCMLE-d5s2: A retrained model has to be reproducible months later so the auditors can rebuild it, and the data engineers c
- GCP-PCMLE-d5s2: The team wants the model to be rebuilt automatically when the training data changes, with the trigger, the tra
- GCP-PCMLE-d5s2: The monitoring service can raise an alert when a model's live behaviour passes a defined limit, and the team w
- GCP-PCMLE-d5s2: Every merge to the training repository should kick off a build without a human pressing anything, so that a fr
- GCP-PCMLE-d5s2: The retraining pipeline produces model artefacts and container images that must be stored, versioned and then 
- GCP-PCMLE-d5s2: The model's inputs change slowly and its predictions are stable, so a daily rebuild would be wasteful, but it 
- GCP-PCMLE-d5s2: The release policy says no model reaches production without sign-off from the model owner and the risk team, a
- GCP-PCMLE-d5s2: A product team wants to stop tracking model freshness by hand, because each quarterly report has been wrong on
- GCP-PCMLE-d5s2: A model has to be retrained on new data every week, and the team must not start the training by hand each time
- GCP-PCMLE-d6s1: An agentic assistant built on a large language model reads customer email and writes to internal systems, and 
- GCP-PCMLE-d6s1: A support assistant is fed live customer transcripts, and the review found that names and account numbers are 
- GCP-PCMLE-d6s1: The team wants to block known jailbreak phrases and any prompt that asks the model to reveal its system instru
- GCP-PCMLE-d6s1: The company is deploying a hiring-assistance model across several countries, and the review board wants eviden
- GCP-PCMLE-d6s1: A customer disputes a credit decision and the team must show which factors moved the score, and the model was 
- GCP-PCMLE-d6s1: A generative model occasionally returns lines copied verbatim from the internal documents it was trained on, a
- GCP-PCMLE-d6s1: The security team wants a named pattern that strips card numbers and account identifiers from any prompt befor
- GCP-PCMLE-d6s1: The fairness review needs the model's error rate broken down by region, age band and customer segment rather t
- GCP-PCMLE-d6s1: A public-facing assistant is being scraped by an automated client, and the abuse team wants to stop the flood 
- GCP-PCMLE-d6s1: The compliance team wants the signed contribution of each input feature to a single prediction, so the reasoni
- GCP-PCMLE-d6s1: The organisation is standardising on one tool for AI security, and it must cover prompt injection, sensitive d
- GCP-PCMLE-d6s1: The team has shipped a retrieval-augmented assistant and finds it inventing citations and answering inconsiste
- GCP-PCMLE-d6s1: The legal team has ruled that no customer record may leave the organisation unredacted, and the assistant must
- GCP-PCMLE-d6s1: An application sends customer text to a large language model, and the team must stop sensitive data reaching t
- GCP-PCMLE-d6s2: The team needs continuous monitoring of a deployed model, including skew and drift measurements against a base
- GCP-PCMLE-d6s2: The monitoring dashboard shows that the average value of an input feature has shifted steadily since the summe
- GCP-PCMLE-d6s2: The team has noticed that the model's predictions get less accurate for customers whose accounts were opened m
- GCP-PCMLE-d6s2: The feature values produced at serving time are consistently 5 percent higher than the ones used during traini
- GCP-PCMLE-d6s2: Six months after launch, the analysts report that a feature the model relied on heavily has become far less pr
- GCP-PCMLE-d6s2: The assistant's answers have no reference labels, so quality has to be judged while the system is live, with a
- GCP-PCMLE-d6s2: The monitoring configuration defines the limit that triggers a page to the on-call engineer, and the team want
- GCP-PCMLE-d6s2: The team must decide what to watch on the production model, and it wants both the accuracy of live predictions
- GCP-PCMLE-d6s2: Customers report wrong predictions for one region only, and the team must decide whether the cause is in the d
- GCP-PCMLE-d6s2: There is no ground truth for the summaries the assistant writes, and the team wants an automatic, repeatable w
- GCP-PCMLE-d6s2: Drift monitoring compares live inputs with something, and the team must decide what the comparison baseline sh
- GCP-PCMLE-d6s2: Labels arrive a week after the predictions, and once they do the team compares them with what the model said a
- GCP-PCMLE-d6s2: The organisation reports on responsible AI each year, and the evidence must show how the deployed model perfor
- GCP-PCMLE-d6s2: A model that predicted customer lifetime value was trained on last year's behaviour, and the team must know wh

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
