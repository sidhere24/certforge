// Original scenario items for eight MB-230 lessons, written from the published
// lesson content in seed/courses/mb-230.json. No item reproduces a live exam
// question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "MB-230-d1s1": [
    {
      "prompt": "A service desk administrator wants to build an automatic record creation rule that turns incoming customer emails into cases and also lets custom activities from a chat integration create cases. Which activity types should the administrator monitor?",
      "options": [
        "Email only, because custom activities require a separate rule.",
        "Email and Custom Activities, because social activities are not supported.",
        "Email, Social Activities, and Custom Activities, because the rule accepts all three incoming activity types.",
        "Social Activities only, because the desk handles chat first."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The automatic record creation and update rule converts incoming activities such as Email, Social Activities, and Custom Activities into cases, so the administrator selects the activity types to monitor.",
      "optionReasons": [
        "Wrong: Monitoring only Email would skip the social and custom intake the desk wants to capture.",
        "Wrong: Social Activities are supported incoming activities, so excluding them would drop chat-driven case creation.",
        "Correct: The rule monitors Email, Social Activities, and Custom Activities as supported incoming activity types.",
        "Wrong: Social Activities only would ignore the primary email intake path."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "A support manager is reviewing how duplicate cases are handled and confirms the default limit for merging cases in the classic grid before any configuration change. How many cases can be merged by default?",
      "options": [
        "10 cases can be merged by default in the classic grid.",
        "20 cases can be merged by default in the classic grid.",
        "5 cases can be merged by default.",
        "No cases can be merged without a custom configuration."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "By default, up to 10 cases can be merged in the classic grid, and the limit can be raised to 20 through Customer Service admin center configuration.",
      "optionReasons": [
        "Correct: The documented default for merging in the classic grid is 10 cases.",
        "Wrong: Twenty cases is the configurable maximum, not the default.",
        "Wrong: Five is not a documented merge limit.",
        "Wrong: Merging is supported by default, so no custom configuration is required for the base limit."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "An agent cancels a case that the customer reported but did not answer, so no further work is needed. Which state and status reason values apply to a cancelled case?",
      "options": [
        "statecode 1 with status reason Problem Solved.",
        "statecode 2 with status reason Canceled.",
        "statecode 0 with status reason In Progress.",
        "statecode 2 with status reason On Hold."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "A cancelled case uses statecode 2, and the default status reason is Canceled; Merged is used when a subordinate case is merged into a master.",
      "optionReasons": [
        "Wrong: Statecode 1 with Problem Solved is the resolved state, not the cancelled state.",
        "Correct: Statecode 2 with the Canceled status reason identifies a cancelled case.",
        "Wrong: Statecode 0 with In Progress is the default active state.",
        "Wrong: On Hold is an active status reason and does not cancel the case."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "A support team sets up parent and child cases for a major incident and leaves the closure preference at its default. What happens when the parent case is resolved?",
      "options": [
        "All child cases are resolved automatically.",
        "The parent cannot be resolved until all children are closed.",
        "Parent and child cases close independently by default.",
        "Children cannot be created until the parent is resolved first."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The default parent-child closure mode is no constraint, so parent and child cases close independently.",
      "optionReasons": [
        "Wrong: Closing all children automatically is a configured cascade mode, not the default.",
        "Wrong: Blocking parent closure until children close is an optional cascade mode.",
        "Correct: The default is no constraint, so the parent and children close independently.",
        "Wrong: Child cases are created from the parent, not created after resolution."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "When duplicate cases are merged, the subordinate case is cancelled and its activities reparented to the surviving master case. What happens to an SLA KPI that was running against the subordinate case?",
      "options": [
        "The SLA KPI transfers to the master case and keeps its elapsed time.",
        "The SLA KPI is deleted together with the subordinate case record.",
        "The SLA KPI restarts from the master's applicable-from date.",
        "The SLA KPI no longer applies because the subordinate is cancelled."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Because the merged subordinate is cancelled, its SLA KPI no longer applies; the master case keeps its own SLA evaluation.",
      "optionReasons": [
        "Wrong: Transferring the KPI to the master is not part of the merge behaviour.",
        "Wrong: Cancelling the subordinate does not delete the KPI history in the way described.",
        "Wrong: Restarting the KPI from the master date is not a merge behaviour.",
        "Correct: The cancelled subordinate's SLA KPI no longer applies after the merge."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "A support organization classifies cases through a hierarchical subject tree. What must an administrator configure before subject values can drive case routing?",
      "options": [
        "A routing rule that references the subject tree node.",
        "A business process flow that uses the subject field.",
        "An SLA item keyed on the subject table.",
        "A knowledge article template for the subject category."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The subject tree is a classification hierarchy, and routing requires a routing rule that references the subject node.",
      "optionReasons": [
        "Correct: A routing rule referencing the subject node is what connects classification to routing.",
        "Wrong: A business process flow does not itself create routing from subject values.",
        "Wrong: An SLA item is not a routing mechanism.",
        "Wrong: A knowledge article template is not a routing mechanism."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "A company records cases where the customer is a contact that belongs to an account the agents have not verified. The implementation team wants to allow the case without enforcing parent-account validation. Which setting should be adjusted?",
      "options": [
        "Enable parent-account validation so the contact must belong to the selected account.",
        "Disable parent-account validation on the case.",
        "Replace the contact with a child case on the account.",
        "Add an automatic record creation rule for custom activities."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Parent-account validation can be disabled so that a contact recorded against a case does not have to belong to the selected parent account.",
      "optionReasons": [
        "Wrong: Enabling validation would enforce the parent relationship rather than relax it.",
        "Correct: Disabling parent-account validation is the documented way to remove that requirement.",
        "Wrong: Child cases are a different relationship with their own rules.",
        "Wrong: An automatic record creation rule is unrelated to contact validation."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    },
    {
      "prompt": "When a case merge cancels a subordinate case, what happens to open activities that were still uncompleted on that subordinate?",
      "options": [
        "The open tasks are deleted with the subordinate case.",
        "The open tasks stay on the cancelled subordinate for later review.",
        "The open activities are converted into notes on the master case.",
        "The open activities are reparented to the surviving master case."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "All open activities from subordinate cases are reparented to the surviving master case during a merge, so uncompleted tasks continue on the master.",
      "optionReasons": [
        "Wrong: Merge cancels the subordinate rather than deleting task records outright.",
        "Wrong: Tasks do not remain parked on a cancelled record.",
        "Wrong: Reparenting moves activities to the master; conversion into notes is not the behaviour.",
        "Correct: Open activities from the subordinate are reparented to the master case."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-parent-child-case-settings"
    }
  ],
  "MB-230-d1s2": [
    {
      "prompt": "Which signals does knowledge analytics track across the knowledge base?",
      "options": [
        "Views, links to cases, feedback and rating scores, and search hit-or-miss telemetry.",
        "Only article expiration dates and author login times.",
        "Only translation counts per language.",
        "Only the number of drafts created per author."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Knowledge analytics track article views, links to cases, feedback and rating scores from 0.0 to 1.0, and search term hit-or-miss telemetry.",
      "optionReasons": [
        "Correct: Views, case links, ratings, and hit-or-miss telemetry are the tracked signals.",
        "Wrong: Expiration dates and author login times are not the tracked analytics signals.",
        "Wrong: Translation counts are not part of the documented analytics set.",
        "Wrong: Draft counts per author are not a tracked analytics metric."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "An administrator wants to prevent knowledge base rot before stale content accumulates. Which combination of controls does the lesson describe as the prevention strategy?",
      "options": [
        "Mandatory review stages only.",
        "Mandatory expiration dates only.",
        "Mandatory review stages, mandatory expiration dates, feedback and rating thresholds that trigger review workflows, and knowledge search analytics for zero-result terms.",
        "Personal search filters only."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Preventing knowledge base rot combines mandatory review stages, mandatory expiration dates, feedback and rating thresholds that trigger review workflows, and knowledge search analytics that spot zero-result search terms.",
      "optionReasons": [
        "Wrong: Review stages alone do not cover expiration or rating-driven decay.",
        "Wrong: Expiration dates alone do not cover review or feedback decay.",
        "Correct: The full combination of review, expiration, rating, and analytics controls prevents rot.",
        "Wrong: Personal search filters improve discovery, not content freshness."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "A support organization wants its agents to also surface knowledge articles that were published in a separate Dynamics 365 customer service organization. How should this be enabled?",
      "options": [
        "Through a SharePoint site integrated with the knowledge base.",
        "Through cross-organization Dynamics 365 search.",
        "Through full-text search only.",
        "Through a custom web crawler."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "External search providers include SharePoint and Microsoft Search, and cross-organization Dynamics 365 search surfaces articles from another Dynamics 365 organization.",
      "optionReasons": [
        "Wrong: SharePoint ingestion covers files stored in SharePoint, not another Dynamics 365 org.",
        "Correct: Cross-organization Dynamics 365 search is the supported path for searching another organization's knowledge base.",
        "Wrong: Full-text search is a search mode, not a cross-organization source.",
        "Wrong: A custom web crawler is not the documented cross-org approach."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "An administrator turns off Dataverse Search for the environment and must keep knowledge article search functional in the meantime. Which search mechanism supports this configuration?",
      "options": [
        "Smart Assist recommendations in the workspace.",
        "A SharePoint site that holds the article files.",
        "A custom Azure Cognitive Search index.",
        "Full-Text Search, which uses SQL-based index queries when Dataverse Search is off."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "When Dataverse Search is turned off, knowledge search falls back to Full-Text Search, which runs SQL-based index queries.",
      "optionReasons": [
        "Wrong: Smart Assist provides recommendations, not general article search.",
        "Wrong: SharePoint ingestion is for files stored in SharePoint.",
        "Wrong: A custom Azure Cognitive Search index replaces the platform index rather than acting as the fallback.",
        "Correct: Full-Text Search via SQL-based index queries is the documented fallback when Dataverse Search is off."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "A technical writer publishes a knowledge article through the knowledge management process. After the review stage, what must the author set so that the article can move to publish?",
      "options": [
        "During the Review stage, set the Approved field to Yes, then move the article to Publish.",
        "During Publish, set the article status to Draft.",
        "During Review, set the status reason to Scheduled.",
        "During Draft, set the Publish On date."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The knowledge business process flow runs Author, Review, and Publish stages; the Review stage sets Approved to Yes before publishing.",
      "optionReasons": [
        "Correct: The Review stage sets Approved to Yes, which releases the article for the Publish stage.",
        "Wrong: The Publish stage cannot set the status back to Draft.",
        "Wrong: Scheduled is selected when content is planned for a future publish date.",
        "Wrong: The Publish On date is used after approval, not during the draft stage."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "An administrator reviews knowledge feedback and ratings. What score range do the rating values use?",
      "options": [
        "1 to 5.",
        "0 to 100.",
        "0.0 to 1.0.",
        "1 to 10."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Feedback and rating scores use a range of 0.0 to 1.0, where higher values indicate better feedback.",
      "optionReasons": [
        "Wrong: A 1 to 5 scale is not the documented rating range.",
        "Wrong: A 0 to 100 percent scale is not used for knowledge ratings.",
        "Correct: Knowledge ratings use a 0.0 to 1.0 score range.",
        "Wrong: A 1 to 10 scale is not the documented rating range."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "A support organization wants to know whether published articles are actually resolving cases or are only being viewed. What does knowledge analytics support measuring?",
      "options": [
        "Analytics track author workload only.",
        "Analytics track how often articles are linked to resolved cases versus merely viewed.",
        "Analytics track video embed status inside articles.",
        "Analytics track translation quality between languages."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Knowledge analytics include the links to cases, so usage can be measured by how often articles are linked to resolved cases.",
      "optionReasons": [
        "Wrong: Author workload is not part of the documented knowledge analytics set.",
        "Correct: Case-link analytics show whether articles are used to resolve cases or only viewed.",
        "Wrong: Video embed status is not a tracked analytics signal.",
        "Wrong: Translation quality is not part of the documented analytics."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    },
    {
      "prompt": "An administrator wants low-rated knowledge articles to be routed back into the review workflow automatically. How should feedback thresholds be handled?",
      "options": [
        "Disable feedback entirely to avoid low scores.",
        "Set the rating threshold in the agent's personal search filters.",
        "Manually review articles on a fixed quarterly schedule.",
        "Create a review workflow triggered when feedback or a rating falls below a threshold."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Feedback and rating thresholds can trigger review workflows when an article's feedback or rating drops below the configured threshold.",
      "optionReasons": [
        "Wrong: Disabling feedback prevents collection rather than enabling review.",
        "Wrong: Personal search filters do not control content review.",
        "Wrong: A fixed manual schedule does not use feedback thresholds.",
        "Correct: A review workflow triggered by feedback or rating thresholds automates the review cycle."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/create-manage-knowledge-articles"
    }
  ],
  "MB-230-d1s3": [
    {
      "prompt": "A customer service representative uses a multisession experience and starts a chat with the customer through the embedded Teams chat. The chat does not start. What should the administrator verify first?",
      "options": [
        "That the multisession user has the Productivity tools user role, which grants the same chat rights as other representatives.",
        "That the customer has a Dynamics 365 license.",
        "That the Teams channel uses a private chat policy.",
        "That the knowledge article origin allowlist is configured."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Multisession users need the same rights as the Productivity tools user role to use the embedded Teams chat, so that role is the first thing to verify.",
      "optionReasons": [
        "Correct: Multisession users need the same rights as the Productivity tools user role for the chat.",
        "Wrong: The customer's license does not govern the representative's chat rights.",
        "Wrong: A private chat policy is not the chat enablement prerequisite described.",
        "Wrong: The origin allowlist covers rich media embeds, not chat rights."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An administrator reviews who is granted the privilege to disconnect a Teams chat from a Dynamics 365 record. Which security roles receive it by default?",
      "options": [
        "System administrator and customer service manager only.",
        "Customer service representative and omnichannel agent.",
        "System admin, CSR manager, customer service representative, OC admin, OC supervisor, and OC agent.",
        "Only the record owner can ever disconnect a chat."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "By default the disconnect privilege is granted to System admin, CSR manager, Customer Service Representative, OC admin, OC supervisor, and OC agent.",
      "optionReasons": [
        "Wrong: Customer service managers alone would not cover the agent-level case transfers.",
        "Wrong: Representatives and agents are not the default grantees for the disconnect privilege.",
        "Correct: The disconnect privilege is granted to the system admin, CSR manager, CSR, and OC roles by default.",
        "Wrong: The record owner is one grantee, but not the only one."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An administrator wants to show a connected Teams chat as an activity on the case timeline. Where must this preview feature be enabled?",
      "options": [
        "Support experience > Collaboration > Teams chat settings > Manage.",
        "Only a global administrator can enable the Sync Teams chats with records preview toggle.",
        "Customer Service Hub > Service terms > Collaboration settings.",
        "Copilot Service admin center > Productivity tools > Chat settings."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The Sync Teams chats with records preview feature is enabled by a global administrator through the Collaboration settings.",
      "optionReasons": [
        "Wrong: The Collaboration area under Support experience manages chat settings, not the sync preview toggle.",
        "Correct: Only a global administrator can enable the Sync Teams chats with records preview.",
        "Wrong: Service terms collaboration settings are not the sync preview surface.",
        "Wrong: The Copilot Service admin center chat settings are not the sync preview surface."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An administrator enables field-update notifications for cases and may select up to five attributes. Which attributes are preconfigured for the case entity?",
      "options": [
        "Priority, Status, Status Reason, Case Title, and Customer.",
        "Subject, Queue, Owner, SLA, and Resolution.",
        "Created On, Closed On, Owner, SLA, and Resolution.",
        "Priority, Status, and Status Reason, the attributes Microsoft preconfigures for case notifications."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "For the case entity, Priority, Status, and Status Reason are preconfigured attributes for the field-update notifications.",
      "optionReasons": [
        "Wrong: Case Title and Customer are not among the preconfigured notification attributes.",
        "Wrong: Subject, Queue, Owner, SLA, and Resolution are not the preconfigured set.",
        "Wrong: Created On and Closed On are not the preconfigured notification attributes.",
        "Correct: Priority, Status, and Status Reason are the preconfigured attributes for case notifications."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "A customer service representative wants to disconnect a Teams chat from a case because the conversation moved to another team. Which user-level right allows this?",
      "options": [
        "The record owner can disconnect chats, per the disconnect privilege.",
        "Any customer service representative can disconnect any chat from the productivity pane.",
        "The customer can disconnect using the survey link.",
        "The AI suggested contacts feature disconnects chats automatically."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The disconnect privilege lets the record owner disconnect chats, and it is granted to specific security roles by default.",
      "optionReasons": [
        "Correct: The record owner can disconnect chats through the disconnect privilege.",
        "Wrong: Representatives cannot disconnect chats they do not own through this privilege.",
        "Wrong: Customers use surveys, not the disconnect privilege.",
        "Wrong: AI suggested contacts rank participants; they do not disconnect chats."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An administrator wants to turn on Microsoft Teams chats for all current and future Dynamics 365 customer engagement apps. Which scope should be selected?",
      "options": [
        "Turn on for all current Dynamics 365 apps.",
        "Turn on for selected Dynamics 365 apps.",
        "Turn on for all Dynamics 365 apps, including apps added later.",
        "Turn on for Copilot Service workspace only."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The all-apps scope turns on Teams chats for all Dynamics 365 apps, including apps added later.",
      "optionReasons": [
        "Wrong: The current-apps scope does not cover apps added later.",
        "Wrong: The selected-apps scope requires manual selection for each app.",
        "Correct: The all-apps scope covers current and future Dynamics 365 apps.",
        "Wrong: The Copilot Service workspace scope is only one of the apps covered by all-apps."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An embedded Teams chat suggests colleagues who can help resolve the active case. Which permission does the chat integration use to read team and channel names?",
      "options": [
        "Presence.Read.All.",
        "Directory.Read.All, for team and channel names.",
        "User.ReadBasic.All for the suggested contacts themselves.",
        "Chat.ReadWrite.All for chat history."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The embedded chat uses Directory.Read.All to read team and channel names for suggested participants.",
      "optionReasons": [
        "Wrong: Presence.Read.All covers user presence, not directory data.",
        "Correct: Directory.Read.All is the permission used to read team and channel names.",
        "Wrong: User.ReadBasic.All covers user photos and basic properties, not directory searches.",
        "Wrong: Chat.ReadWrite.All covers chat content, not directory lookups."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    },
    {
      "prompt": "An administrator enables AI-based suggested contacts for cases. How does the model rank the suggested colleagues?",
      "options": [
        "By tenure in the organisation.",
        "By average resolution time alone.",
        "By the number of similar cases resolved and recency of those resolutions.",
        "By a blend of similar-case volume, similarity, recency, and average resolution time."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The AI model ranks contacts by similar-case volume, similarity, recency, and average resolution time.",
      "optionReasons": [
        "Wrong: Tenure is not a ranking input.",
        "Wrong: Average resolution time alone is not the full ranking blend.",
        "Wrong: Similar-case volume alone is not the full ranking blend.",
        "Correct: The ranking uses the blend of similar-case volume, similarity, recency, and average resolution time."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-teams-chat"
    }
  ],
  "MB-230-d1s5": [
    {
      "prompt": "An administrator tries to save an SLA item that repeats the same applicable-when conditions and KPI already used by another item in the same SLA. What should the administrator expect?",
      "options": [
        "The save is blocked because an SLA cannot contain two items with the same applicable-when conditions and the same KPI.",
        "The second item overwrites the first item.",
        "The duplicate item is saved and runs in parallel with the first.",
        "The duplicate item inherits the first item's actions only."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "An SLA cannot define multiple items with the same applicable-when criteria and the same KPI; the duplicate configuration is rejected.",
      "optionReasons": [
        "Correct: Duplicate applicable-when and KPI combinations are not allowed within one SLA.",
        "Wrong: The platform does not silently overwrite an existing item.",
        "Wrong: Duplicate items are not permitted to run in parallel.",
        "Wrong: Duplicate items are rejected rather than merged."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "A consultant customises an SLA's warning and failure durations. Which inputs drive the custom calculation, and how does a paused interval affect the final failure time?",
      "options": [
        "Warning and failure durations are entered as plain clock hours with no calendar involvement.",
        "Custom calculation runs via a workflow using the SLA owner's local time.",
        "Custom calculation uses the calendar and duration values, and paused elapsed time is added to the final failure time.",
        "Custom calculation ignores applicable-from and applies the failure duration from case creation only."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Custom time calculation uses the applicable-from, calendar, and duration values, and paused elapsed time is added to the final failure time.",
      "optionReasons": [
        "Wrong: Calendars are involved in SLA timing calculations.",
        "Wrong: Custom SLA time calculation is not performed through a workflow.",
        "Correct: Custom calculation uses the calendar and duration values, with paused time added to the final failure time.",
        "Wrong: Applicable-from is a required input to the calculation."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "An administrator defines success criteria for an SLA KPI that measures case resolution time. When the resolution target is met, what should the success criteria drive?",
      "options": [
        "The KPI status becomes Noncompliant.",
        "The KPI status becomes Succeeded and the SLA item is marked as successful.",
        "The KPI status becomes Nearing NonCompliance.",
        "The KPI status becomes In Progress until the case closes."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Meeting the SLA KPI success criteria sets the KPI status to Succeeded.",
      "optionReasons": [
        "Wrong: Meeting the target does not produce a Noncompliant status.",
        "Correct: The success criteria set the KPI status to Succeeded when the target is met.",
        "Wrong: Nearing NonCompliance applies before the failure threshold, not on success.",
        "Wrong: The KPI stays In Progress until closure regardless of success criteria."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "An administrator needs to define success criteria for an SLA KPI on a case. Where should the success criteria be configured?",
      "options": [
        "On the SLA item alongside the applicable-when conditions and the KPI.",
        "As a business rule on the Case table.",
        "Only through the SLA timer control on the form.",
        "On the case record through a custom field updated by the agent."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Success criteria for an SLA KPI are configured on the case record through a custom field that the agent updates.",
      "optionReasons": [
        "Wrong: Success criteria are not configured on the SLA item itself.",
        "Wrong: Business rules are not the mechanism for SLA success criteria.",
        "Wrong: The SLA timer control displays status; it does not define success criteria.",
        "Correct: Success criteria are handled through a custom field on the case record."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "An agent has consumed the SLA warning duration for a case but the failure duration has not yet elapsed. What KPI status is displayed?",
      "options": [
        "Noncompliant, because the warning issued already indicates failure.",
        "Succeeded, because meeting the warning duration shows progress.",
        "Nearing NonCompliance, because the warning threshold was reached before the failure threshold.",
        "In Progress, because the SLA has not failed yet."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "When the warning duration is reached but the failure duration is not, the KPI status is Nearing NonCompliance.",
      "optionReasons": [
        "Wrong: Noncompliant applies when the failure threshold is exceeded, not on warning alone.",
        "Wrong: The warning duration does not constitute success.",
        "Correct: Reaching the warning threshold without yet exceeding the failure threshold yields Nearing NonCompliance.",
        "Wrong: The SLA has not failed, but the status at warning level is Nearing NonCompliance."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "When an SLA item is first applied to a case and its timer starts, what is the initial status of the SLA KPI instance?",
      "options": [
        "In Progress.",
        "Nearing NonCompliance.",
        "Noncompliant.",
        "Succeeded."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A newly applied SLA KPI starts in the In Progress status.",
      "optionReasons": [
        "Correct: The SLA KPI instance starts in the In Progress status.",
        "Wrong: Nearing NonCompliance applies when the warning threshold is approached.",
        "Wrong: The KPI is not yet Noncompliant at creation.",
        "Wrong: Success means the resolution target was met, which has not happened yet."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "An administrator adds the SLA timer control to a case form after the SLA is configured and applicable. What does the SLA timer display?",
      "options": [
        "The SLA name and the warning duration as plain text.",
        "The remaining elapsed time only, without status.",
        "The number of open activities on the case.",
        "The remaining SLA time and KPI status, or the message \"No Applicable SLA\" when the record has none."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The SLA timer control displays the remaining SLA time and KPI status, and shows \"No Applicable SLA\" when the record has no applicable SLA.",
      "optionReasons": [
        "Wrong: The timer shows status and time, not just name and duration as static text.",
        "Wrong: The timer includes status, not elapsed time alone.",
        "Wrong: Open activities are not what the timer displays.",
        "Correct: The timer shows remaining SLA time and KPI status, or \"No Applicable SLA\" when none apply."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    },
    {
      "prompt": "An SLA failure duration elapses on a case before the issue is resolved. What KPI status does the SLA record assign?",
      "options": [
        "Nearing NonCompliance, because the warning threshold is advisory.",
        "Noncompliant, because the failure duration was exceeded.",
        "Succeeded, because the warning duration was met first.",
        "In Progress, because the SLA remains active until closure."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "When the failure duration is exceeded, the KPI status is Noncompliant.",
      "optionReasons": [
        "Wrong: Nearing NonCompliance applies before the failure threshold.",
        "Correct: Exceeding the failure duration sets the KPI status to Noncompliant.",
        "Wrong: Meeting the warning duration does not produce success.",
        "Wrong: The SLA remains active, but the status becomes Noncompliant once the failure threshold is exceeded."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-enhanced-sla"
    }
  ],
  "MB-230-d2s2": [
    {
      "prompt": "A script author renames a step's visible text and wants existing branching conditions to keep working. How should the conditions reference the step?",
      "options": [
        "By the step's visible wording, because it is human-readable.",
        "By the author who created the step.",
        "By the step's unique slug.",
        "By the step's position in the script."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Conditions and macro steps reference a script step by its stable slug, so renaming visible wording does not break references.",
      "optionReasons": [
        "Wrong: Wording-based references break when the visible text changes.",
        "Wrong: Author names are not stable step identifiers.",
        "Correct: The slug is the stable identifier that conditions and macro steps reference.",
        "Wrong: Position in the script is not a stable reference."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "An administrator wants to author a new agent script while a representative runs existing scripts. Which role is required to author the script?",
      "options": [
        "The Productivity tools administrator or System Administrator designs scripts and macros.",
        "The representative who will run the script designs it.",
        "The customer who will answer script questions designs it.",
        "The AI model designs it."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The Productivity tools administrator or System Administrator is the design prerequisite for scripts and macros; representatives only need the role and permissions to run them.",
      "optionReasons": [
        "Correct: Design of scripts and macros requires the Productivity tools administrator or System Administrator.",
        "Wrong: Representatives run scripts; they do not design them.",
        "Wrong: Customers do not author support scripts.",
        "Wrong: Scripts are authored by administrators, not by the AI model."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "A maker wants a macro to publish a routing ruleset when a case is resolved. What should the maker do?",
      "options": [
        "Add the \"Publish routing ruleset\" action from the documented macro action set.",
        "Add the \"Publish knowledge article\" action from the action set.",
        "Add the \"Translate conversation\" action to the macro.",
        "Keep the macro within the documented action set and handle the extra step in a separate process such as a Power Automate flow."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Publishing routing rulesets is not part of the documented macro automation action set, so it should be handled through a separate process.",
      "optionReasons": [
        "Wrong: Publishing routing rulesets is not a documented macro action.",
        "Wrong: Publishing knowledge articles is not the requested action.",
        "Wrong: Translating conversations is not the requested action.",
        "Correct: The macro should stay within the documented action set, and the publishing step belongs elsewhere."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "A macro already opens a new case form through an automation action. Can another macro reuse that same action?",
      "options": [
        "No, each macro must re-specify every action it uses.",
        "Yes, automation actions can be used any number of times across different macros.",
        "Yes, but only once per session per macro.",
        "No, reuse requires a custom macro."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Productivity automation actions can be used any number of times across different macros; there is no per-macro or per-session reuse cap.",
      "optionReasons": [
        "Wrong: Reuse across macros is supported.",
        "Correct: Automation actions can be reused across different macros.",
        "Wrong: Reuse is not limited to once per session.",
        "Wrong: Reuse does not require a custom macro."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "A macro creates a record through the \"Open a new form to create a record\" action. What do the Entity logical name and Entity form ID parameters control?",
      "options": [
        "The Entity logical name is the form ID and the Entity form ID is the table logical name.",
        "The Entity logical name is the table's logical name and the Entity form ID is the form to use, so mixing the two causes errors.",
        "The Entity logical name is the table logical name and the Entity form ID is the identifier of the form to open; mixing the two is a classic error.",
        "The Entity logical name selects the view and the Entity form ID selects the record type."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The Entity logical name is the table logical name and the Entity form ID identifies the form to use; mixing the two is a classic error.",
      "optionReasons": [
        "Wrong: The logical name is a table logical name, not a form ID.",
        "Wrong: The logical name and form ID are not swapped in normal use.",
        "Correct: The logical name is the table and the form ID identifies the form; swapping them is the error.",
        "Wrong: A view name and record type are not what these parameters mean."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "A support macro performs case actions and must only apply when the session context matches the intended queue. How is that context supplied?",
      "options": [
        "Through context parameters specific to the session.",
        "Through the representative's display name.",
        "Through the case's priority field.",
        "Through the AI suggested contacts toggle."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Macros run on context parameters that are specific to the session, which lets them be scoped to the intended queue or scenario.",
      "optionReasons": [
        "Correct: Context parameters specific to the session supply the macro context.",
        "Wrong: Display names are not session context.",
        "Wrong: Priority is not the macro context mechanism.",
        "Wrong: The AI suggested contacts toggle is unrelated to macro context."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "Where are agent scripts and macros configured for Dynamics 365 Contact Center when it runs as a standalone deployment?",
      "options": [
        "Copilot Service admin center under Productivity tools.",
        "Dynamics 365 Contact Center admin center under the Productivity tools area for standalone deployments.",
        "Customer Service Hub under Knowledge.",
        "Power Platform admin center under Environments."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Scripts and macros are configured in the Copilot Service admin center under Productivity tools, which applies to Customer Service and to Contact Center as a standalone deployment.",
      "optionReasons": [
        "Wrong: The Copilot Service admin center is the configuration surface, not only for Customer Service.",
        "Correct: The standalone Contact Center deployment uses the same Productivity tools configuration area.",
        "Wrong: The Customer Service Hub knowledge area is not the script configuration surface.",
        "Wrong: Environment settings do not hold script or macro configuration."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    },
    {
      "prompt": "A macro includes the automation action to set focus to another script. What does this action do when it runs?",
      "options": [
        "Pauses the current script until the representative manually resumes it.",
        "Ends the current script session and closes the agent workspace.",
        "Sends a notification to the supervisor about the current script.",
        "Sets the session focus to another script so the next step runs from that script."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The set-focus action moves the session focus to another script so the next step runs from that script.",
      "optionReasons": [
        "Wrong: The action does not pause the current script.",
        "Wrong: Ending the session is not the behaviour of the set-focus action.",
        "Wrong: Notifications to a supervisor are not the behaviour.",
        "Correct: The set-focus action directs the session to another script for the next step."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/agent-scripts"
    }
  ],
  "MB-230-d2s3": [
    {
      "prompt": "An admin wants the representative's inbox to show only the high-priority cases for their team. How should the admin configure this?",
      "options": [
        "Create a custom view for the inbox.",
        "Create a custom experience profile.",
        "Create a custom session template.",
        "Create a custom routing rule."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Custom views can be created so the inbox shows exactly the work items a team needs.",
      "optionReasons": [
        "Correct: A custom view defines which records the inbox shows for the team.",
        "Wrong: A custom experience profile shapes the overall app experience, not the inbox item list alone.",
        "Wrong: A session template controls session start behaviour, not inbox item selection.",
        "Wrong: Routing rules assign cases; they do not shape inbox views."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "A representative promotes an inbox session to a regular session. What happens to the conversation context?",
      "options": [
        "The context is cleared and the agent must restart the conversation.",
        "The context is transferred to the default session template.",
        "The context is retained, so the promoted session continues the same conversation.",
        "The context is written to a task for later handling."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Promoting an inbox session to a regular session retains the context, so the session continues the same conversation.",
      "optionReasons": [
        "Wrong: Promotion retains context rather than clearing it.",
        "Wrong: The default session template is not involved in promotion context.",
        "Correct: The promoted session retains the conversation context.",
        "Wrong: The context is not written to a task during promotion."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "A session template can set the default mode of the communication panel when a session starts. Which mode can it set?",
      "options": [
        "Only the pop-up chat mode.",
        "The chat mode or the proactive messaging mode.",
        "Only the voice call mode.",
        "No mode; the system always uses the default."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "A session template can set the default communication panel mode, such as chat or proactive messaging.",
      "optionReasons": [
        "Wrong: The session template can set more than the pop-up chat mode.",
        "Correct: The chat mode or proactive messaging mode can be set as the default.",
        "Wrong: Voice call mode is not a communication panel mode set by the template.",
        "Wrong: The template does set a default mode."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "A session template must define the anchor tab and the extra tabs that open when a session starts. How are these configured?",
      "options": [
        "The anchor tab is chosen per session by the representative.",
        "Only the anchor tab can be configured; extra tabs always come from the app designer.",
        "The communication panel alone defines the tabs opened at session start.",
        "The session template specifies the anchor application tab and the additional application tab panel entries."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Session templates define which application is the anchor tab and which additional application tabs open when a session starts.",
      "optionReasons": [
        "Wrong: The anchor tab is defined by the session template, not chosen per session.",
        "Wrong: Extra tabs are specified by the session template as well.",
        "Wrong: The communication panel is not the tab configuration surface.",
        "Correct: The session template specifies the anchor tab and the extra tabs."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "An admin builds a custom session template for a team that handles complex escalations and does not want the inbox included. Where is that controlled?",
      "options": [
        "The session template's application tab panel excludes the inbox application.",
        "The experience profile excludes the inbox by default.",
        "The representative disables the inbox in personal settings.",
        "The inbox setting is controlled by the SLA."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The inbox is a separate entry point and is excluded from custom session templates by design through the application tab panel.",
      "optionReasons": [
        "Correct: The inbox is excluded through the session template's tab configuration.",
        "Wrong: Experience profiles shape the experience, but the inbox exclusion is a session-template concern here.",
        "Wrong: Representatives cannot disable the inbox for a custom session.",
        "Wrong: The SLA does not control the inbox."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "An admin asks whether inbox settings belong to an experience profile or a session template. Where do they belong?",
      "options": [
        "Experience profiles only.",
        "Session templates only.",
        "Inbox settings are configured per experience profile for custom experiences, not per session template.",
        "Neither; the inbox is always a session template."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Inbox settings are configured for custom experiences through the experience profile, not through the session template.",
      "optionReasons": [
        "Wrong: Inbox behaviour is not configured only through experience profiles.",
        "Wrong: Inbox behaviour is not configured only through session templates.",
        "Correct: Custom inbox settings are configured on the experience profile.",
        "Wrong: The inbox is not a session template."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "When a representative accepts an incoming conversation, which application opens automatically?",
      "options": [
        "The customer's account form.",
        "The Active Conversation application defined as the anchor tab in the session template.",
        "The knowledge article form.",
        "The AI suggested contacts panel."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "When a session starts, the system opens the Active Conversation application defined as the anchor tab in the session template.",
      "optionReasons": [
        "Wrong: The account form is not the default session start application.",
        "Correct: The Active Conversation app opens as the anchor tab when a conversation is accepted.",
        "Wrong: The knowledge article form is not the session anchor.",
        "Wrong: The AI suggested contacts panel is not the session start application."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    },
    {
      "prompt": "A system customizer customises the session form used by the Active Conversation tab. How is the change published?",
      "options": [
        "Via the Copilot Service admin center session template editor.",
        "Via the Power Platform admin center environment settings.",
        "Via the admin app under Support experience > Collaboration.",
        "Via Settings > Customization > Customize the System > Components > Entities > Session > Forms, then Save and Publish."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Session form customisation lives on the classic path Settings > Customization > Customize the System > Components > Entities > Session > Forms, then Save and Publish.",
      "optionReasons": [
        "Wrong: The session template editor does not publish session forms.",
        "Wrong: Environment settings do not publish session forms.",
        "Wrong: The Collaboration admin area does not publish session forms.",
        "Correct: The system customizer saves and publishes the session form change."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/session-templates"
    }
  ],
  "MB-230-d3s1": [
    {
      "prompt": "A maker adds a knowledge search control to a custom table. Which relationship type is required between the custom table and the knowledge article table?",
      "options": [
        "A many-to-many relationship.",
        "A one-to-many relationship where the knowledge article is the child.",
        "A many-to-one relationship where the knowledge article is the parent.",
        "No relationship is required; search works on flat text."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Adding a knowledge search control to a custom table requires a many-to-many relationship with the knowledge article table.",
      "optionReasons": [
        "Correct: A many-to-many relationship is required for the knowledge search control.",
        "Wrong: The knowledge article is not the child in a one-to-many setup.",
        "Wrong: The knowledge article is not the parent in a many-to-one setup.",
        "Wrong: Search requires the relationship; flat text search is not supported."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker assembles a model-driven app and must add a new area to the app navigation. Which layer owns the sitemap configuration?",
      "options": [
        "The data layer, with the new table's metadata.",
        "The environment layer, with the Power Platform admin center settings.",
        "The presentation layer, with the sitemap defined in the app designer.",
        "The presentation layer, with the form definitions for the new area."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The sitemap is part of the presentation layer and is assembled in the app designer.",
      "optionReasons": [
        "Wrong: The data layer holds tables, not sitemap navigation.",
        "Wrong: The environment layer holds platform settings, not app navigation.",
        "Correct: The presentation layer owns the sitemap defined in the app designer.",
        "Wrong: Form definitions are not the sitemap."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker publishes a custom view to an app. When can users select the view?",
      "options": [
        "Immediately after saving the view, before publishing the app.",
        "Once the view is made available to the app and the app is published.",
        "Only when a system administrator assigns it manually.",
        "Never; custom views require a new environment."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Once a view is available to the app, users can select it; makers decide which public views to expose to app users.",
      "optionReasons": [
        "Wrong: A view must be made available to the app before users can select it.",
        "Correct: Available views can be selected once exposed to the app.",
        "Wrong: Administrators do not assign individual views to app users.",
        "Wrong: Custom views are supported without a new environment."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker builds a main form and places a section directly inside a tab. What is the enforced hierarchy?",
      "options": [
        "Sections come before columns, which come before tabs.",
        "Tabs hold columns directly, bypassing sections.",
        "Columns hold sections, which hold tabs.",
        "Tabs hold sections, and sections hold columns."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The enforced form hierarchy is tab, then section, then column.",
      "optionReasons": [
        "Wrong: The hierarchy is not section first.",
        "Wrong: Sections are required between tabs and columns.",
        "Wrong: Columns sit below sections, not above them.",
        "Correct: The hierarchy is tab, then section, then column."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "An admin wants to control notification behaviour for model-driven apps across an environment. Where is this configured?",
      "options": [
        "Power Platform admin center at the environment level.",
        "The app designer per individual app.",
        "The table metadata per column.",
        "The user profile per user."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Notification behaviour for model-driven apps is controlled at the environment level in the Power Platform admin center.",
      "optionReasons": [
        "Correct: The environment layer controls notification behaviour for the apps in that environment.",
        "Wrong: App-level designer settings do not own the organisation-wide notification behaviour.",
        "Wrong: Table metadata does not control notifications.",
        "Wrong: User profiles do not control the administrator-owned notification behaviour."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker creates a new custom table in Dataverse. What prerequisite role or privilege is required?",
      "options": [
        "A sitemap change only.",
        "A view named Quick Find.",
        "A system customizer security role, or equivalent privileges.",
        "An AI builder model."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Creating and editing tables in Dataverse requires a Power Platform environment with Dataverse and the system customizer security role or equivalent privileges.",
      "optionReasons": [
        "Wrong: Sitemaps are not table creation prerequisites.",
        "Wrong: Quick Find views are a convenience, not a prerequisite.",
        "Correct: The system customizer role or equivalent is required for table creation and editing.",
        "Wrong: AI builder is unrelated to table metadata."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker creates a main form by cloning the Information form. What does cloning provide?",
      "options": [
        "A fully independent form with no shared components.",
        "A simpler starting point for form development.",
        "A published form automatically added to all apps.",
        "A form that cannot be edited further."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cloning a form provides a simpler starting point for form development.",
      "optionReasons": [
        "Wrong: A clone is a starting point, not a fully independent form.",
        "Correct: Cloning gives a simpler starting point for development.",
        "Wrong: Cloning does not auto-publish to all apps.",
        "Wrong: A clone remains editable."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    },
    {
      "prompt": "A maker adds a dashboard to a model-driven app. What is a dashboard used for?",
      "options": [
        "To store the table's columns.",
        "To define the form hierarchy.",
        "To create a new table in Dataverse.",
        "To assemble charts and views for monitoring record status across the app."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "A dashboard assembles charts and views to monitor record status across the model-driven app.",
      "optionReasons": [
        "Wrong: Columns belong to tables, not dashboards.",
        "Wrong: Form hierarchy is defined by forms, not dashboards.",
        "Wrong: Tables are created in the data layer, not via dashboards.",
        "Correct: Dashboards assemble charts and views for monitoring."
      ],
      "source": "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-main-forms"
    }
  ],
  "MB-230-d3s2": [
    {
      "prompt": "In a Customer Voice project, what are reports used for?",
      "options": [
        "To analyse survey responses and satisfaction metrics such as NPS, CSAT, and sentiment.",
        "To create new surveys.",
        "To send surveys by email.",
        "To design survey questions."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Reports in a Customer Voice project are used to analyse survey responses and satisfaction metrics.",
      "optionReasons": [
        "Correct: Reports analyse survey responses and satisfaction metrics.",
        "Wrong: Surveys are created in the project, not in reports.",
        "Wrong: Sending surveys uses the Send tab.",
        "Wrong: Survey questions are designed in the survey editor."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "When a Customer Voice project is created from a template or blank, what happens to its surveys?",
      "options": [
        "No survey is created until the admin adds one manually.",
        "The project is created without a survey, and the admin must create the survey first.",
        "A survey is created automatically; the admin can also add surveys within the project.",
        "The survey is created only after the first response arrives."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Creating a project creates a survey automatically, and the admin can also add surveys within an existing project.",
      "optionReasons": [
        "Wrong: A project creation creates a survey automatically.",
        "Wrong: The project does not start survey-less.",
        "Correct: A survey is created automatically, with the option to add more within the project.",
        "Wrong: The survey is not created only after the first response."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "The invite-to-respond Power Automate flow in a Customer Voice project is triggered by which business event?",
      "options": [
        "When a new case is created.",
        "When a case is resolved.",
        "When an agent opens a knowledge article.",
        "When a survey response is submitted."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The invite-to-respond flow is triggered by a business event such as a case being resolved.",
      "optionReasons": [
        "Wrong: Invites are tied to resolution, not case creation.",
        "Correct: The invite-to-respond flow is triggered when a case is resolved.",
        "Wrong: Knowledge article opens do not trigger invites.",
        "Wrong: Response write-back flows handle responses, not invites."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "An admin wants to personalise survey invitations for enterprise customers. What should the admin use?",
      "options": [
        "The satisfaction metrics designer.",
        "The survey question designer.",
        "The survey response reporting view.",
        "The email templates used by the project to send the survey."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Customer Voice email templates are used to send survey invitations and reminders by email.",
      "optionReasons": [
        "Wrong: Satisfaction metrics measure responses; they are not invitation content.",
        "Wrong: Survey questions are part of the survey design.",
        "Wrong: Reporting views present results.",
        "Correct: The email templates used by the project send the survey invitations."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "A manager wants to map a customer satisfaction question to the CSAT metric. How should this be configured?",
      "options": [
        "Map the question to the CSAT metric in the project's satisfaction metrics.",
        "Add the question to the survey without mapping it.",
        "Create a new metric in a separate project.",
        "Disable the survey's feedback."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Satisfaction metrics, such as CSAT, are mapped to survey questions in the Customer Voice project.",
      "optionReasons": [
        "Correct: Metrics such as CSAT are mapped to survey questions.",
        "Wrong: An unmapped question does not feed the metric.",
        "Wrong: Metrics are defined within the project, not in separate projects.",
        "Wrong: Disabling feedback stops collection rather than mapping metrics."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "The response write-back flow in Customer Voice writes survey responses where?",
      "options": [
        "To the satisfaction metrics only.",
        "To the email templates.",
        "To Dataverse, associating the response with the case or conversation that prompted it.",
        "To the AI suggested contacts model."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The response write-back flow uses Power Automate to write responses back to Dataverse and associate them with cases or conversations.",
      "optionReasons": [
        "Wrong: Metrics are configured, not written by responses.",
        "Wrong: Email templates are for invitations and reminders.",
        "Correct: Responses are written back to Dataverse and linked to the originating case or conversation.",
        "Wrong: The AI model ranks contacts, not responses."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "An admin wants to collect customer feedback ratings with surveys. What must be enabled first?",
      "options": [
        "The AI suggested contacts feature.",
        "The feedback and ratings collection for the project.",
        "The satisfaction metrics alone.",
        "The email templates."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Feedback and ratings must be enabled for the project before ratings are collected.",
      "optionReasons": [
        "Wrong: AI suggested contacts are for chat participants.",
        "Correct: The feedback and ratings collection toggle enables rating collection.",
        "Wrong: Satisfaction metrics are configured after feedback is enabled.",
        "Wrong: Email templates are for invitations, not feedback collection."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    },
    {
      "prompt": "How many surveys can a Customer Voice project contain?",
      "options": [
        "Exactly one survey per project.",
        "Only surveys from ready-to-use templates.",
        "No survey; surveys live in a separate admin area.",
        "One or more surveys; the admin can add surveys within an existing project."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "A Customer Voice project can contain one or more surveys, and surveys can also be added within an existing project.",
      "optionReasons": [
        "Wrong: Multiple surveys per project are supported.",
        "Wrong: Blank projects can use non-template surveys.",
        "Wrong: Surveys live inside the project, not a separate area.",
        "Correct: A project can hold multiple surveys, including custom ones."
      ],
      "source": "https://learn.microsoft.com/en-us/dynamics365/customer-voice/create-project"
    }
  ]
};
