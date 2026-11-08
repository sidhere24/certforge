// Original scenario items for five CCNP Enterprise lessons, written from the
// published lesson content in seed/courses/ccnp-ent.json. No item reproduces a
// live exam question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "CCNP-ENT-d6s3": [
    {
      "prompt": "An agent recommends replacing a distribution switch during the production day. The change would take a site offline and cannot be rolled back inside the maintenance window. Where should the decision sit under the lesson's split between model, workflow and person?",
      "options": [
        "With the agent, because the diagnosis is backed by telemetry.",
        "With a person through the approvals queue, because the change is irreversible and service-affecting.",
        "With the deterministic workflow, because the change window is open.",
        "With the model, by re-running the diagnosis until confidence is high enough to proceed."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The lesson places irreversible, political or no-tolerance-for-error changes in a person's hands. Regardless of what an autonomy policy allows elsewhere, irreversible changes stay in the approval path.",
      "optionReasons": [
        "Wrong: telemetry support for a diagnosis does not make an irreversible change safe to automate.",
        "Correct: an irreversible, service-affecting change belongs in the approval path with a person deciding.",
        "Wrong: an open change window sets when a change may run, not whether this class of change may run unattended.",
        "Wrong: repeating the diagnosis addresses confidence, not the irreversibility that requires human sign-off."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "An agent runs with an organisation administrator account across the whole estate so that any recommended fix can execute. A design review asks for the control that matches the lesson. What should change?",
      "options": [
        "Keep the rights but rotate the password more often.",
        "Make the account read-only and require the operator to type every command.",
        "Scope the account to the action, the network domain and the change window rather than the platform.",
        "Log every command the account runs and review the log weekly."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Least privilege means granting only the permissions the task needs. The lesson scopes credentials to the action and the domain so an agent can do its job and no more.",
      "optionReasons": [
        "Wrong: password rotation does not reduce the blast radius of platform-wide permissions.",
        "Wrong: read-only removes the ability to remediate at all; the goal is a scoped write permission.",
        "Correct: least privilege scopes the account to the action and domain instead of the whole platform.",
        "Wrong: logging detects misuse after the fact; it does not limit what the account can change."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "An assistant is asked to fix a recurring wireless fault. In design A it writes a new script for each occurrence. In design B it selects one of several reviewed workflows and supplies parameters. Why is design B the deterministic option?",
      "options": [
        "Because the assistant is removed from the decision entirely.",
        "Because design A would run faster but less safely.",
        "Because reviewed workflows are stored inside the assistant's model.",
        "Because its steps and outcome are fixed and repeatable, while a generated script is untested and unversioned."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Determinism survives when the assistant chooses among reviewed workflows. A freshly generated script is unreviewed, untested and unversioned, so its outcome is not predictable.",
      "optionReasons": [
        "Wrong: the assistant still reasons and chooses; it is not removed from the decision.",
        "Wrong: speed is not the property that makes a workflow deterministic.",
        "Wrong: reviewed workflows live in a repository and pipeline, not in the model itself.",
        "Correct: fixed reviewed steps give the same outcome every run; generated scripts do not."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "A team has built a new workflow that will shut an interface on a core switch, and it has never run in production. What does the lesson recommend before the first production run?",
      "options": [
        "Run it through the pipeline and then in check mode, reviewing the workflow diff.",
        "Run it directly during the change window, because the workflow is version-controlled.",
        "Approve it on the strength of the assistant's explanation of the steps.",
        "Give the workflow administrator rights so errors can be corrected mid-run."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "An untested workflow goes through the pipeline first, and its first run happens in check mode. The operator reviews the workflow diff, not a paragraph of prose.",
      "optionReasons": [
        "Correct: pipeline testing plus a check-mode first run makes the change reviewable before it is real.",
        "Wrong: version control stores the workflow; it does not prove this change behaves correctly.",
        "Wrong: a fluent explanation is exactly what a wrong recommendation can look like.",
        "Wrong: broader rights increase the damage an error can cause rather than testing the workflow."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "After an agent reroutes traffic on its own, an auditor asks how the decision can be reconstructed. Which record satisfies the lesson's audit expectation?",
      "options": [
        "The final device configuration only.",
        "The name of the operator who was on shift.",
        "The model version and the time of the change only.",
        "What the agent observed, inferred, proposed and did, including the evidence behind the recommendation."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The audit trail records the agent's observation, inference, proposal and action, so the decision can be reviewed later. A final configuration alone cannot explain why it changed.",
      "optionReasons": [
        "Wrong: the final configuration shows the result, not the reasoning or evidence.",
        "Wrong: the on-shift operator is not a record of what the agent decided or why.",
        "Wrong: model version and timestamp identify the run but not the evidence or inference.",
        "Correct: observation, inference, proposal, action and supporting evidence make the decision reviewable."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "An agent recommends a reroute based on interface counters that are 40 minutes old. A dashboard shows newer data that contradicts those counters. Which control does the lesson apply before trusting the inference?",
      "options": [
        "Check the telemetry's completeness, freshness and attribution against the device.",
        "Ask the agent for a confidence score and proceed if it is high.",
        "Widen the agent's autonomy so it can gather more data next time.",
        "Approve the change, because the recommendation is already in the queue."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A recommendation is only as good as the telemetry behind it. The lesson's control for bad data is to check completeness, freshness and attribution before trusting an inference.",
      "optionReasons": [
        "Correct: verifying completeness, freshness and attribution tests whether the evidence can support the inference.",
        "Wrong: confidence is the model's self-assessment, not evidence that its input was current.",
        "Wrong: broader autonomy does not fix stale data for the decision already being made.",
        "Wrong: being in the queue means it needs a decision, not that it has passed review."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "An engineer wants to test a proposed OSPF change against a representation of the network before any device receives it. Which element of Cisco's model is this?",
      "options": [
        "The validation stage of the Agentic Loop.",
        "The Digital Twin.",
        "Experience Metrics.",
        "The approvals queue."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "A Digital Twin tests a proposed change before it is applied. The validation stage is different: it checks the outcome after remediation.",
      "optionReasons": [
        "Wrong: validation checks the result after a change has run, not before it is applied.",
        "Correct: the Digital Twin is the representation used to test a proposed change before deployment.",
        "Wrong: Experience Metrics measure what users experience, not a pre-change simulation.",
        "Wrong: the approvals queue is where a human decision is recorded, not a test environment."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    },
    {
      "prompt": "A network is largely self-healing and the agent executes most routine remediations. Which set of items still belongs to the operator under the lesson's model?",
      "options": [
        "The model's inference and the diagnosis it produces.",
        "The choice of telemetry the vendor supplies.",
        "The scope of the automation, its credentials, the change window, validation evidence and rollback.",
        "The agent's reasoning and the audit trail it generates."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The operator still owns the scope of automation, the credentials it uses, the change window, the validation evidence, the rollback and the escalation when the answer is wrong.",
      "optionReasons": [
        "Wrong: forming the inference and diagnosis is the agent's part of the loop.",
        "Wrong: vendor-supplied telemetry is an input to the system, not an operator responsibility.",
        "Correct: these are the controls and decisions the operator retains even when remediation is agent-driven.",
        "Wrong: the agent produces its reasoning and the audit trail is the record kept of it."
      ],
      "source": "https://blogs.cisco.com/networking/why-automation-will-unlock-the-power-of-ai-in-networking-part-2"
    }
  ],
  "CCNP-ENT-d7s1": [
    {
      "prompt": "A candidate scores 82 percent overall on a practice exam but has never studied the automation domain. The candidate plans to book the exam and spend the rest of the time on routing labs. What does the review lesson recommend instead?",
      "options": [
        "Book the exam, because an overall pass is the best readiness signal.",
        "Mark every blueprint domain secure, developing or weak, then study the weak domain.",
        "Replace labs with more practice questions on the strong domains.",
        "Memorise answer patterns for the automation questions."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The blueprint is the syllabus. Familiar topics cannot compensate for an ignored section, so each domain is marked and weak areas are scheduled.",
      "optionReasons": [
        "Wrong: an overall score hides the unstudied domain and is not the recommended readiness signal.",
        "Correct: domain-level marking exposes the gap so study time goes to the weak section.",
        "Wrong: more practice on strong domains reinforces strengths and leaves the gap hidden.",
        "Wrong: memorising patterns does not build the missing domain knowledge."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A candidate builds a small lab with a router, switch, firewall, DNS records and a site-to-site tunnel, and wants to understand why failover behaves as it does. Which lab method matches the lesson?",
      "options": [
        "Change several variables at once to cover more ground in one session.",
        "Read the configuration without changing anything.",
        "Change one condition, observe the result, then change the next.",
        "Copy a production configuration and avoid altering it."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Labs make relationships visible when one condition changes and the result is observed. Changing several at once makes it impossible to attribute the effect.",
      "optionReasons": [
        "Wrong: multiple simultaneous changes hide which one caused the observed behavior.",
        "Wrong: reading a configuration does not show how the system reacts to a change.",
        "Correct: one variable at a time makes the relationship between cause and effect visible.",
        "Wrong: an untouched production copy cannot be used to test a what-if condition."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A candidate missed a question because the chosen design used a /24 even though the requirement stated the site must fit inside a /28 allocation. Which error-log cause is the most useful label?",
      "options": [
        "Protocol confusion, because subnetting is a protocol topic.",
        "Command gap, because the candidate did not know the configuration command.",
        "Faulty elimination, because every wrong option was rejected.",
        "A missed constraint, because the option violated a stated limit."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Reviewing by cause names the actual mistake. The design failed a stated boundary, so the cause is a missed constraint, not a knowledge gap about a command or protocol.",
      "optionReasons": [
        "Wrong: the candidate understood the technology but overlooked the size limit.",
        "Wrong: no command knowledge was involved in the wrong design choice.",
        "Wrong: elimination was not the failure; the chosen option violated a requirement.",
        "Correct: the option conflicted with an explicit limit, which is the definition of a missed constraint."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A candidate has logged a missed question with the correct answer and a one-sentence cause. What should the candidate do next to test durable recall?",
      "options": [
        "Re-answer the question later without reading the explanation.",
        "Read the explanation three more times immediately.",
        "Review only the questions answered correctly.",
        "Move on, because the cause has already been recorded."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Delayed re-practice without the explanation tests whether recognition has become durable recall rather than short-term familiarity.",
      "optionReasons": [
        "Correct: answering again later without the explanation tests durable recall.",
        "Wrong: immediate rereading tests recognition while the answer is still fresh.",
        "Wrong: reviewing only correct answers leaves the missed concept unpractised.",
        "Wrong: recording the cause does not prove the candidate can now answer the item."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A candidate scored 90 percent once, but domain results across three timed sessions show the same two weak areas. Which readiness judgement follows the lesson?",
      "options": [
        "The single high score is enough evidence of readiness.",
        "Total study hours are the best predictor of readiness.",
        "Repeated domain-level results are stronger evidence than one unusually high score.",
        "Readiness cannot be judged until every domain scores 100 percent."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Readiness comes from consistency. A steadily improving set of domain results is stronger evidence than one unusually high result.",
      "optionReasons": [
        "Wrong: one high score may be an outlier and says nothing about the weak domains.",
        "Wrong: hours studied measure effort, not demonstrated performance.",
        "Correct: consistent domain-level performance is the evidence the lesson trusts.",
        "Wrong: 100 percent in every domain is not the stated readiness test."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "In a timed session a candidate sees an option that uses an unfamiliar feature but satisfies every stated requirement. Another option is familiar but exceeds the stated address scope. How should the candidate eliminate?",
      "options": [
        "Reject the unfamiliar option first, because unfamiliar features are usually distractors.",
        "Reject the option that violates the stated limit, and keep the unfamiliar one under consideration.",
        "Choose the familiar option, because recognition is more reliable under time pressure.",
        "Choose neither and mark the question for a guess."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Elimination must be evidence-based. An option is rejected for violating a limit, protocol, deployment model or management boundary, not for being unfamiliar.",
      "optionReasons": [
        "Wrong: unfamiliarity is not evidence that an option is wrong.",
        "Correct: the stated-limit violation is the evidence that disqualifies the familiar option.",
        "Wrong: familiarity is not a requirement, and this option fails a stated constraint.",
        "Wrong: a defensible choice can be made by applying the constraint to the options."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A review drill asks which DNS record is used to publish a verification token so a service can confirm that a team owns a domain. Which record type fits?",
      "options": [
        "An A record, because it maps the domain to an address.",
        "A CNAME record, because it aliases one hostname to another.",
        "A TXT record, because it stores text used for ownership verification.",
        "An MX record, because it identifies the mail exchanger."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A TXT record stores text information such as a verification token. A and CNAME records direct traffic; MX records route mail.",
      "optionReasons": [
        "Wrong: an A record resolves a hostname to an IPv4 address, not a verification string.",
        "Wrong: a CNAME points one hostname at another rather than holding text.",
        "Correct: TXT stores text and is the record used to publish an ownership token.",
        "Wrong: MX identifies a mail server and has no role in domain verification."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "An organisation wants sign-in decisions to depend on user identity, device health, location and risk rather than applying one requirement to everyone. Which control matches that description?",
      "options": [
        "Single sign-on, because it reduces repeated prompts.",
        "Role-based access control, because permissions follow a role.",
        "Least privilege, because each user gets only the access needed.",
        "Conditional access, because the policy evaluates factors around each sign-in."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Conditional access permits or denies a sign-in based on factors such as identity, device health, location and risk, unlike a blanket rule applied to every user.",
      "optionReasons": [
        "Wrong: single sign-on reduces authentication prompts; it does not evaluate sign-in risk factors.",
        "Wrong: RBAC governs permissions after identity is established, not the sign-in decision itself.",
        "Wrong: least privilege limits permissions and does not assess device health or location.",
        "Correct: conditional access evaluates identity, device, location and risk per sign-in."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    }
  ],
  "CCNP-ENT-d6s2": [
    {
      "prompt": "A design team is planning a fabric of GPU servers used for model training and inference. Which of the three meanings of AI in the network does this subject belong to?",
      "options": [
        "AI used to operate the network, such as Cisco AI Assistant.",
        "Machine learning built into a platform to tune a radio.",
        "The network carrying AI traffic, which is an architecture subject.",
        "The Agentic Loop that governs remediation."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cisco separates AI operating the network, AI built into the platform, and the network carrying AI traffic. A GPU training fabric is the third meaning and belongs with architecture.",
      "optionReasons": [
        "Wrong: AI Assistant operates the enterprise network; it is not the compute fabric itself.",
        "Wrong: radio tuning is platform-embedded ML, not a training and inference cluster.",
        "Correct: the AI data centre fabric is the network carrying AI traffic.",
        "Wrong: the Agentic Loop is an operating model for agent-driven action."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "An access point automatically adjusts its channel and transmit power using models running in the controller. How should this be classified?",
      "options": [
        "As machine learning built into the platform.",
        "As generative AI operating the network through an assistant.",
        "As the network carrying AI traffic.",
        "As an agentic workflow triggered by the assistant."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A model that tunes a radio or scores a change runs inside the device or controller. That is the platform-embedded ML meaning, not the generative assistant or AI traffic.",
      "optionReasons": [
        "Correct: platform ML tunes a radio inside the device or controller.",
        "Wrong: no generative assistant or conversational interface is involved.",
        "Wrong: the traffic here is ordinary wireless traffic, not AI training or inference flows.",
        "Wrong: an Agentic Workflow is a low-code automation sequence, not radio tuning."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "Twenty access points at one site reboot within a minute. The agent groups them with an upstream switch reboot and raises a single incident instead of twenty. Which stage of the Agentic Loop is this?",
      "options": [
        "Diagnose, because the agent has found the root cause.",
        "Sense, because related events are being clustered into one fault.",
        "Remediate, because the agent has proposed a fix.",
        "Deploy, because a change has been applied."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Sensing watches alerts and events and clusters related ones rather than treating each as a separate incident. Cisco's twenty-AP example is the sensing stage.",
      "optionReasons": [
        "Wrong: diagnosis reasons about the cause; the clustering of events happens first.",
        "Correct: sensing clusters related events into one fault before diagnosis.",
        "Wrong: no remediation has been proposed or executed in the example.",
        "Wrong: deployment is the last stage and follows validation."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "A recommendation sits in the approvals queue with a fluent explanation. The topology and port state the agent cites do not match what the operator sees on the device. What should the operator do?",
      "options": [
        "Approve, because the explanation is detailed and internally consistent.",
        "Approve and validate afterwards, because validation is the safety net.",
        "Ask the agent to rewrite the explanation before deciding.",
        "Withhold approval, because the evidence behind the inference does not match the network."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The evidence column is the foundation of the recommendation. If the cited topology, port state or counters do not match the device, the inference has no basis and the action should not be approved.",
      "optionReasons": [
        "Wrong: a fluent explanation is not evidence, and a confident wrong answer looks exactly like this.",
        "Wrong: validation after the change cannot justify approving an inference with no evidence.",
        "Wrong: rewriting the explanation does not make the underlying observations true.",
        "Correct: mismatched evidence removes the foundation for the inference and the action."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "A team wants an Agentic Workflow to start when a third-party ticketing system creates a high-severity ticket. Which trigger type fits?",
      "options": [
        "A schedule that runs the workflow every five minutes.",
        "A manual run by an operator.",
        "A webhook sent by the ticketing system.",
        "A request typed into Cisco AI Assistant."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cisco lists manual runs, webhooks, schedules and the AI Assistant as triggers. An external system creating a ticket is an event that can call the workflow through a webhook.",
      "optionReasons": [
        "Wrong: a schedule polls on a timer and is not driven by the ticket event.",
        "Wrong: a manual run requires a person to start it, which is not the requirement.",
        "Correct: a webhook lets the external ticketing system start the workflow when the event occurs.",
        "Wrong: the assistant is a conversational trigger, not an integration from the ticketing system."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "Cisco's published example of a hallucination is an agent that diagnoses a Layer 2 loop and recommends shutting a port in a linear topology with no loop. What should the operator take from it?",
      "options": [
        "A confident, fluent diagnosis can still be wrong, so evidence and approval must decide.",
        "The model needs a larger training corpus before any recommendation is useful.",
        "Layer 2 loops cannot be diagnosed by an automated system.",
        "Shutting the port is safe because the topology has no loop."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cisco calls the confident wrong answer the thing that erodes trust. The assistant proposes; the operator or approvals queue disposes after checking the evidence.",
      "optionReasons": [
        "Correct: fluency does not establish correctness, so the evidence and the approval step decide.",
        "Wrong: the lesson is about verification of output, not corpus size.",
        "Wrong: automated diagnosis can be useful; the example shows it can also be wrong.",
        "Wrong: shutting a port on a linear path can cause an outage even though no loop exists."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "A team asks what data Cisco AI Assistant works from. Which description matches the lesson?",
      "options": [
        "Only public internet content about Cisco products.",
        "Only configuration files uploaded by the customer.",
        "A shared pool of other customers' telemetry used to train responses.",
        "Models tuned for networking plus live operational data, including service-level context from ThousandEyes and Meraki."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The assistant uses pretrained models tuned for domain-specific networking tasks, integrated with real-time data, and reaches service-level context through ThousandEyes and the Meraki dashboard.",
      "optionReasons": [
        "Wrong: public content is not the operational data the assistant works from.",
        "Wrong: uploaded configurations alone would not provide live network state.",
        "Wrong: the lesson describes the customer's own network data, not a cross-customer pool.",
        "Correct: tuned networking models plus live operational and service-level context."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    },
    {
      "prompt": "An agent applies a remediation, but no reasoning, evidence or record of the action is retained. Which part of Cisco's governance model has been omitted?",
      "options": [
        "The Workflows Exchange, because workflows must be premade.",
        "The audit trail and reasoning record that make the decision reviewable.",
        "The Digital Twin, because every change must be simulated first.",
        "Experience Metrics, because user experience must be measured."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Governance is part of the AI feature: every decision includes reasoning and every action is captured in an audit trail, so what was observed, inferred and done can be reviewed.",
      "optionReasons": [
        "Wrong: the Exchange is a catalogue of workflows, not the record of a decision.",
        "Correct: reasoning plus an audit trail are the governance records the design requires.",
        "Wrong: Digital Twin validation is valuable but is not what records an executed action.",
        "Wrong: Experience Metrics check the outcome for users; they do not record the reasoning."
      ],
      "source": "https://blogs.cisco.com/networking/cisco-ai-assistant-your-shortcut-to-smarter-more-productive-it"
    }
  ],
  "CCNP-ENT-d5s2": [
    {
      "prompt": "Two campus switches are connected by a metro Ethernet link. The requirement is wire-speed encryption on that Layer 2 link without routing traffic through a VPN gateway. Which protocol fits?",
      "options": [
        "An IPsec site-to-site tunnel between the switches.",
        "MACsec.",
        "TLS on the management plane.",
        "GETVPN with a group key server."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "MACsec secures a Layer 2 link directly between adjacent devices. IPsec and GETVPN are IP-layer VPN technologies, and TLS protects application-layer sessions.",
      "optionReasons": [
        "Wrong: IPsec is an IP-layer tunnel, which is more than a direct Layer 2 link needs.",
        "Correct: MACsec provides hop-by-hop encryption on the Ethernet link itself.",
        "Wrong: TLS protects application sessions, not the Ethernet link.",
        "Wrong: GETVPN is group encryption for an MPLS VPN, not a point-to-point Layer 2 link."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A client floods an API with requests and exceeds its allowed rate. The service must reject the excess requests and tell the client when it may retry. Which response fits?",
      "options": [
        "400 Bad Request.",
        "401 Unauthorized.",
        "404 Not Found.",
        "429 Too Many Requests, with a Retry-After hint."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Rate limiting protects an API from abuse. HTTP 429 Too Many Requests is the status for a client that has exceeded its limit, and Retry-After indicates when to try again.",
      "optionReasons": [
        "Wrong: 400 means the request syntax or content was invalid, not that the rate was exceeded.",
        "Wrong: 401 means credentials are missing or invalid.",
        "Wrong: 404 means the resource was not found.",
        "Correct: 429 signals rate-limit exhaustion and Retry-After tells the client when to retry."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A request carries a valid, unexpired access token, but the token lacks the role required for the operation. Which status code should the API return?",
      "options": [
        "403 Forbidden.",
        "401 Unauthorized.",
        "404 Not Found.",
        "429 Too Many Requests."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "401 means authentication failed or is missing. When the caller is authenticated but not permitted to perform the action, the correct response is 403 Forbidden.",
      "optionReasons": [
        "Correct: the identity is known, but the authorization check fails, which is 403.",
        "Wrong: 401 is for missing or invalid credentials, not insufficient permissions.",
        "Wrong: 404 would hide a resource that exists and is merely forbidden to this caller.",
        "Wrong: 429 is about request rate, not role permissions."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A client application needs to read a user's calendar through OAuth 2.0. The security review asks for the least-privilege token request. What should the client ask for?",
      "options": [
        "The broadest available scope, so future features do not need a new consent.",
        "The user's password embedded in the request, so the token can be refreshed.",
        "Only the calendar-read scope the feature actually needs.",
        "A token with an unlimited lifetime to avoid repeated authorization."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "OAuth 2.0 grants scoped authorization without exposing user credentials. Requesting only the scope the feature needs keeps the token least-privileged.",
      "optionReasons": [
        "Wrong: broad scopes grant access beyond the feature and increase the blast radius.",
        "Wrong: OAuth exists so applications do not handle the user's password.",
        "Correct: the narrow scope matches the operation and limits what the token can do.",
        "Wrong: long-lived tokens extend exposure if the token is stolen."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A resource server receives a JWT access token. Before trusting its claims, what must the server verify?",
      "options": [
        "Decode the payload and trust the claims because the token is base64 encoded.",
        "The signature with the issuer's keys, plus expiry, issuer and audience, and reject unsigned algorithms.",
        "The algorithm named in the token header, accepting none when the client requests it.",
        "Only the username claim, because authorization is handled elsewhere."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A JWT is only trustworthy after its signature is validated against the issuer's keys and its exp, iss and aud claims are checked. Trusting the header or decoding without verification allows forgery.",
      "optionReasons": [
        "Wrong: base64 encoding is not a security control; an unverified payload can be forged.",
        "Correct: signature, expiry, issuer, audience and a safe algorithm check are all required.",
        "Wrong: accepting the header algorithm or none is the classic JWT bypass.",
        "Wrong: a username alone says nothing about integrity, expiry or intended audience."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "API clients begin failing after a certificate change, and the team finds the old certificate expired over a weekend. Which operational control addresses the root cause?",
      "options": [
        "Disable TLS verification on the clients to keep them working.",
        "Replace the certificate with a self-signed one that never expires.",
        "Extend the OAuth token lifetime so clients reconnect less often.",
        "Track certificate expiry through PKI management and renew and distribute trust before expiry."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "TLS certificates require PKI management. Expiry is an operational event that should be tracked and renewed, with the new trust distributed before the old certificate lapses.",
      "optionReasons": [
        "Wrong: disabling verification removes the protection the certificate provides.",
        "Wrong: a non-expiring self-signed certificate breaks trust and is not a managed PKI practice.",
        "Wrong: token lifetime has nothing to do with certificate expiry.",
        "Correct: lifecycle tracking and planned renewal prevent an expiry outage."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "Two internal services must authenticate each other before exchanging sensitive API calls, and the design wants certificate-based proof from both sides. Which approach fits?",
      "options": [
        "Mutual TLS, with each service presenting a certificate the other validates.",
        "An API key placed in the query string.",
        "HTTP Basic authentication with a shared password.",
        "A JWT passed in the URL path."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Mutual TLS has both client and server present certificates, so each side proves its identity and the connection is encrypted and integrity-protected.",
      "optionReasons": [
        "Correct: mTLS authenticates both parties with certificates and protects the channel.",
        "Wrong: a query-string key proves only one side and leaks easily through logs.",
        "Wrong: a shared password is a single secret and does not give certificate-based mutual proof.",
        "Wrong: a token in the path is exposed in logs and proves only the token holder."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "An API call crosses a private WAN between two data centres. The team proposes plain HTTP because the path is not on the internet. How should the security review respond?",
      "options": [
        "Plain HTTP is acceptable if the traffic stays in one VLAN.",
        "MACsec on every link removes any need for TLS at the application layer.",
        "TLS should still protect the API payload end to end, because privacy of the path does not provide confidentiality or integrity.",
        "IPsec is only for internet links, so no encryption is available here."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "TLS secures application-layer communications regardless of the underlying path. A private WAN does not make plaintext safe from interception or tampering inside the estate.",
      "optionReasons": [
        "Wrong: VLAN separation does not encrypt the API payload or protect it from tampering.",
        "Wrong: link encryption protects each hop, not the application data end to end.",
        "Correct: TLS provides application-layer confidentiality and integrity even on a private path.",
        "Wrong: IPsec is not limited to internet links and can protect private WAN traffic too."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    }
  ],
  "CCNP-ENT-d4s1": [
    {
      "prompt": "An engineer must mirror traffic from a VLAN on an access switch to an analyzer plugged into a different switch in the same Layer 2 domain. There is no routed path between the switches. Which feature fits?",
      "options": [
        "Local SPAN, because the analyzer can be on any port.",
        "ERSPAN, because it tunnels mirrored traffic over IP.",
        "RSPAN, because it carries mirrored traffic across the Layer 2 domain to a remote destination.",
        "Embedded Packet Capture, because it stores packets on the source switch."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "RSPAN extends mirroring across switches in the same Layer 2 domain using a dedicated VLAN. Local SPAN stays on one switch, ERSPAN needs IP transport, and EPC captures on the device itself.",
      "optionReasons": [
        "Wrong: local SPAN cannot send the copy to a port on another switch.",
        "Wrong: ERSPAN requires an IP path, which this design does not have.",
        "Correct: RSPAN carries the mirrored stream over a VLAN to the remote analyzer.",
        "Wrong: EPC stores the capture locally rather than delivering it to an analyzer."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A tooling team wants to read and write YANG-modelled device data over HTTPS using JSON. Which management interface matches that requirement?",
      "options": [
        "NETCONF over SSH with XML encoding.",
        "RESTCONF over HTTPS with JSON encoding.",
        "SNMP polling of MIB objects.",
        "IPFIX export of flow records."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "NETCONF and RESTCONF both provide programmatic access, but RESTCONF uses HTTP methods with HTTPS and typically JSON, while NETCONF uses SSH and XML.",
      "optionReasons": [
        "Wrong: NETCONF is programmatic but uses SSH and XML rather than HTTPS and JSON.",
        "Correct: RESTCONF exposes YANG data over HTTPS with JSON.",
        "Wrong: SNMP reads MIB objects and is not a YANG-model-driven REST interface.",
        "Wrong: IPFIX exports flow telemetry and does not configure device state."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "An automation script must prepare a configuration change, verify it, and apply it atomically so a failed validation leaves the running configuration untouched. Which NETCONF capability supports this?",
      "options": [
        "An SNMP SET against the running MIB.",
        "Writing directly into the running datastore and hoping validation passes.",
        "A Telnet session that pastes the full configuration.",
        "The candidate datastore, validated and then committed to running."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "NETCONF separates configuration from activation. A candidate datastore can be loaded and validated, then committed atomically, so a failed validation does not alter the running state.",
      "optionReasons": [
        "Wrong: SNMP SET is not a transactional configuration model with validation.",
        "Wrong: writing straight to running applies changes before validation completes.",
        "Wrong: pasting over Telnet is neither atomic nor validated.",
        "Correct: candidate plus validate plus commit gives an atomic, reviewable change."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A monitoring platform must receive high-frequency structured interface statistics without polling each device. Which approach fits the requirement?",
      "options": [
        "Model-driven telemetry that pushes structured data from the device.",
        "SNMP polling of every interface every five minutes.",
        "Syslog messages generated when an interface changes.",
        "IP SLA probes that measure path latency."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Model-driven telemetry pushes structured data in real time, which suits high-frequency collection. Polling scales poorly at that rate, and syslog and IP SLA answer different questions.",
      "optionReasons": [
        "Correct: telemetry pushes structured state at the cadence the collector subscribes to.",
        "Wrong: polling adds device load and cannot sustain high-frequency data collection.",
        "Wrong: syslog reports events, not continuous structured statistics.",
        "Wrong: IP SLA measures synthetic path performance, not interface statistics."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "An engineer suspects a router is receiving malformed packets on one interface, but no external capture tool is available at that site. The capture must stay on the device and be limited to the suspect host. Which approach fits?",
      "options": [
        "Configure local SPAN and connect a laptop to the destination port.",
        "Configure RSPAN to send the traffic to another switch.",
        "Use Embedded Packet Capture with an ACL that selects only the suspect host.",
        "Enable debug all and read the protocol traces."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Embedded Packet Capture captures traffic on the device itself. A filter limits the capture to the host of interest, which keeps the buffer manageable when no external analyzer is present.",
      "optionReasons": [
        "Wrong: local SPAN needs a destination port and an attached capture device.",
        "Wrong: RSPAN needs another switch and a Layer 2 path for the mirrored stream.",
        "Correct: EPC captures on the router and the ACL narrows it to the suspect host.",
        "Wrong: debug output is protocol tracing, not a packet capture with headers and payloads."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A protocol issue appears only for one neighbour, but an engineer is told not to run unconditional debug on a busy production router. What is the appropriate approach?",
      "options": [
        "Enable debug all for the whole maintenance window.",
        "Use a conditional debug scoped to the neighbour and remove it when finished.",
        "Leave debug enabled permanently so the next occurrence is recorded.",
        "Run the debug during the busiest hour to reproduce the issue sooner."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Debug gives detailed protocol traces but is CPU-intensive. Conditional debug narrows output to the relevant peer, and it should be removed after collection rather than left running.",
      "optionReasons": [
        "Wrong: debug all is the highest-load option and produces unmanageable output.",
        "Correct: conditional debug limits the trace to the neighbour and is removed after use.",
        "Wrong: permanent debug on a production device risks CPU exhaustion.",
        "Wrong: peak-hour debugging adds load exactly when the router can least afford it."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A switch uplink shows intermittent drops, and the engineer suspects a physical-layer problem. Which command output is most relevant?",
      "options": [
        "The routing table, to confirm the next hop.",
        "The software version, to confirm the release.",
        "The running configuration, to confirm the interface description.",
        "Interface error counters, to check CRC and input errors."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Show commands inspect state and statistics. Rising CRC and input errors point to cabling, optics or duplex issues at the physical layer rather than to routing or software.",
      "optionReasons": [
        "Wrong: the routing table shows path selection, not link integrity.",
        "Wrong: the software version does not explain intermittent physical errors.",
        "Wrong: an interface description is documentation, not an error indication.",
        "Correct: CRC and input error counters localise the fault to the physical link."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    },
    {
      "prompt": "A traceroute shows responding hops for the first three routers, three asterisks at hop four, and a responding hop five. What is the most defensible interpretation?",
      "options": [
        "Hop four may be filtering TTL-expired probes while still forwarding the traffic.",
        "The path is broken at hop four, because no reply was received.",
        "A routing loop exists between hop four and hop five.",
        "DNS resolution has failed for hop four only."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Traceroute tests the path hop by hop, but a missing reply is not proof of a broken path. A device that does not answer probes can still forward traffic, which the responding hop five demonstrates.",
      "optionReasons": [
        "Correct: filtering of probe replies explains the asterisks while forwarding continues.",
        "Wrong: a later hop responding shows traffic is traversing hop four.",
        "Wrong: a loop would normally repeat addresses rather than advance to hop five.",
        "Wrong: traceroute displays addresses; a naming failure would not remove the hop itself."
      ],
      "source": "https://learningnetwork.cisco.com/s/encor-exam-topics"
    }
  ]
};
