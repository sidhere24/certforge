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
