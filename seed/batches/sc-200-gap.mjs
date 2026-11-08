// Original scenario items for three SC-200 lessons, written from the published
// lesson content in seed/courses/sc-200.json. No item reproduces a live exam
// question. Shape: prompt, options[4], correct (0-3), difficulty 2-3,
// explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes are stripped at
// seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "SC-200-d1s2": [
    {
      "prompt": "An analyst needs to run a long-running, batch-style KQL analysis over several years of archived security data without keeping that data in hot interactive storage. Which Microsoft Sentinel retention tier fits?",
      "options": [
        "The Analytics tier, because it holds data for interactive queries.",
        "The XDR tier, because it unifies retention for Defender data.",
        "A workbook, because it can query archived data on demand.",
        "The Data Lake tier, because it provides cost-optimised long-term storage with KQL jobs."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "The Data Lake tier is long-term, cost-optimised storage for archival and hunting, and it supports KQL queries and KQL jobs. The Analytics tier is hot storage for interactive queries.",
      "optionReasons": [
        "Wrong: Analytics is hot storage intended for interactive queries, not years of low-cost archive.",
        "Wrong: the XDR tier covers Microsoft 365 Defender data, not arbitrary archived tables.",
        "Wrong: a workbook visualises data; it does not provide the retention tier.",
        "Correct: Data Lake provides long-term storage and KQL jobs for archived hunting."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "A compliance rule requires two years of searchable security evidence, but analysts only need about 90 days of interactive query performance. Which retention design meets both needs at the lowest cost?",
      "options": [
        "Set every table to 730 days in the Analytics tier.",
        "Keep roughly 90 days in the Analytics tier for interactive work and use the Data Lake tier for the two-year archive.",
        "Use the XDR tier for every data source so all tables share one retention period.",
        "Disable retention so nothing is deleted."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Retention is set per table. Hot interactive queries need the Analytics tier, while long-term compliance and hunting fit the cost-optimised Data Lake tier, so splitting the periods meets both needs.",
      "optionReasons": [
        "Wrong: 730 days of hot Analytics storage for every table is needlessly expensive.",
        "Correct: hot Analytics for daily work plus Data Lake for the archive balances cost and evidence.",
        "Wrong: the XDR tier is scoped to Microsoft 365 Defender data, not every source.",
        "Wrong: disabling retention is not a supported design and loses compliance control."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "SOC optimisation recommendations show that one analytics rule produces most of the daily alert volume and almost all of it is false positive. What is the appropriate response?",
      "options": [
        "Tune or disable that noisy analytics rule after reviewing its logic.",
        "Remove the data connector that feeds the rule.",
        "Increase the workspace retention period.",
        "Add more workbooks to make the alerts easier to read."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Recommendations identify analytics rules with high false-positive rates so the SOC can reduce noise. The rule is the source of the noise, so it is tuned or disabled rather than removing the underlying telemetry.",
      "optionReasons": [
        "Correct: a high-false-positive rule is tuned or retired after review to cut noise without losing data.",
        "Wrong: removing the connector also removes telemetry other detections may need.",
        "Wrong: retention affects storage and history, not alert quality.",
        "Wrong: a workbook changes presentation, not whether the rule fires."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "A Sentinel optimisation review finds a data connector that has ingested nothing for months while its subscription cost continues. What action does the recommendation support?",
      "options": [
        "Extend the retention on the unused table.",
        "Build a workbook that displays the connector status.",
        "Review the connector and remove it or stop its ingestion if it is genuinely unused.",
        "Assign the Admin role to more analysts."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Unused data connectors are one of the gaps optimisation recommendations surface. Removing an unused connector, or stopping its ingestion, removes cost without reducing coverage the SOC uses.",
      "optionReasons": [
        "Wrong: longer retention increases cost on data nobody uses.",
        "Wrong: a workbook would only document the waste, not remove it.",
        "Correct: retiring a genuinely unused connector addresses the cost and hygiene gap.",
        "Wrong: role assignment has no bearing on unused ingestion."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "A SOC lead wants a single view that shows whether each data source is still delivering and where ingestion gaps exist. Which workbook purpose fits?",
      "options": [
        "MITRE ATT&CK coverage, because it maps detections to techniques.",
        "Data connector health, because it shows the state of source ingestion.",
        "Incident timeline, because it orders events during an investigation.",
        "Workspace cost optimisation, because it reports spend by table."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Workbooks support several SOC views, including data connector health. That view answers whether sources are delivering and where the gaps are.",
      "optionReasons": [
        "Wrong: MITRE coverage shows detection breadth, not whether sources are ingesting.",
        "Correct: a connector-health workbook reports ingestion state and gaps per source.",
        "Wrong: an incident timeline is built around a specific investigation.",
        "Wrong: cost reporting is a different operational question from ingestion health."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "During a post-incident review, the team must reconstruct the order of alerts and analyst actions for a single incident. Which Sentinel workbook view is most appropriate?",
      "options": [
        "An incident timeline workbook.",
        "A data connector health workbook.",
        "A MITRE ATT&CK coverage workbook.",
        "A workspace cost optimisation workbook."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Workbooks can present incident timelines. For a retrospective that reconstructs what happened and when, the timeline is the relevant view.",
      "optionReasons": [
        "Correct: an incident timeline orders the alerts and actions for review.",
        "Wrong: connector health addresses ingestion, not the sequence of an incident.",
        "Wrong: ATT&CK coverage is a detection-gap view, not an incident chronology.",
        "Wrong: cost optimisation reports spend, not event order."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "A security engineer must create and maintain Sentinel playbooks and automation rules, but must not change workspace settings or manage data connectors. Which built-in role gives the needed access with least privilege?",
      "options": [
        "Microsoft Sentinel Reader.",
        "Microsoft Sentinel Responder.",
        "Microsoft Sentinel Admin.",
        "Microsoft Sentinel Contributor."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Contributor can create and manage analytics rules, workbooks, playbooks and automation rules. Admin is the role that governs workspace settings and data connectors, so Contributor is the least-privilege fit.",
      "optionReasons": [
        "Wrong: Reader is read-only and cannot build playbooks.",
        "Wrong: Responder triages incidents and runs playbooks but does not build them.",
        "Wrong: Admin would grant the workspace and connector control the engineer must not have.",
        "Correct: Contributor covers playbooks and automation rules without workspace governance."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    },
    {
      "prompt": "A table holding Microsoft 365 Defender data is set to 400 days in the Analytics tier, yet the Defender records do not follow that table setting. What explains this?",
      "options": [
        "The table setting applies but takes 30 days to propagate.",
        "The Data Lake tier overrides any Analytics tier setting.",
        "Defender data ingested into Sentinel uses the unified retention of the XDR tier.",
        "All Defender data is fixed at 30 days regardless of configuration."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The XDR tier provides unified retention for Microsoft 365 Defender data ingested into Sentinel. That data does not follow the ordinary per-table Analytics retention setting.",
      "optionReasons": [
        "Wrong: the setting does not apply after a delay; a different tier governs this data.",
        "Wrong: Data Lake is a separate long-term tier chosen for archival, not an override here.",
        "Correct: XDR tier retention governs Microsoft 365 Defender data in Sentinel.",
        "Wrong: the XDR tier is not a fixed 30-day period, and the claim ignores the tier entirely."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/roles"
    }
  ],
  "SC-200-d1s3": [
    {
      "prompt": "A Sentinel workspace collects Windows Security events, but process-creation event ID 4688 never appears even though the servers audit it. The connector is healthy and other event IDs arrive. What should the administrator check first?",
      "options": [
        "The Syslog facility configured on the Linux forwarder.",
        "The Azure Policy assignment for subscription activity logs.",
        "The event ID selection in the data collection rule.",
        "The Threat Intelligence connector's feed status."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Windows Security events are collected through AMA with a data collection rule, and the DCR specifies which event IDs to collect. If 4688 is absent while others arrive, the rule is the first place to check.",
      "optionReasons": [
        "Wrong: Syslog facility applies to Linux and appliance sources, not Windows event IDs.",
        "Wrong: Azure Policy diagnostic settings collect Azure activity logs, not guest Security events.",
        "Correct: the DCR's event ID list controls which Windows Security events are ingested.",
        "Wrong: threat indicators are IOCs for matching, not a source of Windows event records."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A DCR transformation removed a field that later analytics rules need. The transformation has now been corrected. What must the team understand about the data already ingested?",
      "options": [
        "The dropped field cannot be recovered from past records; only newly ingested data will have it.",
        "A KQL query can reconstruct the field from the original event.",
        "Reinstalling the Azure Monitor Agent backfills the missing values.",
        "Building a workbook will restore the field in the table."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "A DCR transformation is applied before ingestion. Once a field is dropped, the stored record does not contain it, so correcting the rule only fixes data ingested afterwards.",
      "optionReasons": [
        "Correct: pre-ingestion transformation is destructive for that record; history is not backfilled.",
        "Wrong: once the value was not stored, KQL has nothing to reconstruct it from.",
        "Wrong: reinstalling the agent does not rewrite records already in the workspace.",
        "Wrong: a workbook visualises stored columns and cannot recreate a missing value."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A Linux estate sends Syslog to Sentinel, but warning-level messages that the SOC needs are missing while higher-severity messages arrive. Which connector setting should be adjusted?",
      "options": [
        "The facility, because it selects the subsystem.",
        "The CEF field mappings, because they parse structured fields.",
        "The DCR event ID list, because it filters Windows events.",
        "The severity threshold, because it decides which messages are forwarded."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Linux and appliance Syslog collection through AMA uses the Syslog connector, where facility and severity are configured. A severity threshold that is too high excludes the warning messages.",
      "optionReasons": [
        "Wrong: facility selects the source subsystem; the missing level is severity.",
        "Wrong: CEF mapping applies to structured CEF appliances, not raw Syslog severity.",
        "Wrong: event ID selection is a Windows Security event concept.",
        "Correct: lowering the severity threshold admits the warning-level messages."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A web application firewall emits Common Event Format records. The team configured a plain Syslog connector, and the parsed fields are now missing. Which connector should have been used?",
      "options": [
        "A custom log table with the Data Collector API.",
        "The CEF via AMA connector, because it parses structured CEF fields into Sentinel tables.",
        "The Threat Intelligence connector, because the appliance reports threats.",
        "The Azure Activity connector, because the appliance runs in Azure."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "CEF is used by many security appliances, and the CEF via AMA connector parses the structured fields into Sentinel tables. Plain Syslog carries the text but does not perform that parsing.",
      "optionReasons": [
        "Wrong: a custom table is for data without a built-in schema; CEF already has a supported path.",
        "Correct: CEF via AMA parses the appliance's structured fields into tables.",
        "Wrong: the Threat Intelligence connector ingests IOCs, not appliance event records.",
        "Wrong: the Azure Activity connector is for subscription control-plane activity."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A threat-intelligence provider publishes STIX indicators over a TAXII server. How should the administrator bring those indicators into Sentinel?",
      "options": [
        "Through the CEF via AMA connector.",
        "Through the Syslog connector with a custom facility.",
        "Through the Threat Intelligence connector configured for the TAXII feed.",
        "Through the Data Collector API into a custom table."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Indicators of compromise are ingested through the Threat Intelligence connector, which supports STIX/TAXII, MISP and custom APIs. That makes the indicators available to analytics and hunting.",
      "optionReasons": [
        "Wrong: CEF is for appliance event formats, not a STIX/TAXII indicator feed.",
        "Wrong: Syslog is a transport for log messages, not the TI integration.",
        "Correct: the Threat Intelligence connector supports a TAXII feed of STIX indicators.",
        "Wrong: the Data Collector API is for custom log records, not the supported TI path."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "An administrator is designing a custom log table for an application that has no built-in schema. Queries must filter records by time. Which element is essential beyond the table name and columns?",
      "options": [
        "A defined time column, so KQL time filters work against the records.",
        "A primary key constraint on the application's record ID.",
        "A partition key chosen from the application's tenant field.",
        "A longer retention period than the workspace default."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A custom log table requires a table name, columns and a time column. The time column is what time-based KQL filtering and correlation rely on.",
      "optionReasons": [
        "Correct: the time column is required for time filtering and correlation in KQL.",
        "Wrong: primary keys are a relational database concept, not the custom-table requirement.",
        "Wrong: partition keys are not part of the documented custom-table definition.",
        "Wrong: retention is a lifecycle setting and does not enable time filtering."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A legacy appliance produces logs that fit no built-in Sentinel table and cannot emit CEF. What ingestion approach fits?",
      "options": [
        "The CEF via AMA connector, because it handles any appliance.",
        "The Azure Activity connector, because the appliance is a cloud resource.",
        "Windows Event Forwarding, because it forwards any text log.",
        "A custom log table fed by the Data Collector API or a custom connector."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Custom log tables exist for sources without a built-in schema. The administrator defines the table and sends records through the Data Collector API or a custom connector.",
      "optionReasons": [
        "Wrong: CEF requires the appliance to emit Common Event Format records.",
        "Wrong: Azure Activity covers subscription control-plane logs, not appliance logs.",
        "Wrong: WEF is a Windows event collection method and does not carry arbitrary appliance logs.",
        "Correct: a custom table plus the Data Collector API or a custom connector fits an unsupported source."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    },
    {
      "prompt": "A SOC wants Microsoft Defender XDR alerts and incidents available in Sentinel alongside its other data. Which connector should the administrator use?",
      "options": [
        "The CEF via AMA connector.",
        "The Microsoft Defender XDR connector.",
        "The Syslog connector.",
        "The Azure Activity connector."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Sentinel has data connectors for Microsoft services, including Defender XDR. The Defender XDR connector is the supported path for bringing its alerts and incidents into the workspace.",
      "optionReasons": [
        "Wrong: CEF is for third-party appliances, not the native Microsoft service integration.",
        "Correct: the Defender XDR connector brings its security data into Sentinel.",
        "Wrong: Syslog is a log transport for Linux and appliances.",
        "Wrong: Azure Activity covers subscription activity, not Defender incidents."
      ],
      "source": "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources"
    }
  ],
  "SC-200-d3s1": [
    {
      "prompt": "A hunt is looking for persistence created when a malware sample writes a value under a Windows Run key. Which Defender XDR advanced hunting table holds the evidence?",
      "options": [
        "DeviceProcessEvents.",
        "DeviceRegistryEvents.",
        "DeviceFileEvents.",
        "DeviceNetworkEvents."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "DeviceRegistryEvents records registry activity, including Run-key modifications. Registry persistence is not a process, file or network event.",
      "optionReasons": [
        "Wrong: DeviceProcessEvents records process creation and related execution activity.",
        "Correct: DeviceRegistryEvents records registry key and value changes.",
        "Wrong: DeviceFileEvents records file creation and modification.",
        "Wrong: DeviceNetworkEvents records network connections."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "An analyst has a process ID from an alert and wants to find the executable the process wrote to disk before it ran. Which table should the query use?",
      "options": [
        "DeviceProcessEvents.",
        "DeviceImageLoadEvents.",
        "DeviceRegistryEvents.",
        "DeviceFileEvents."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "File creation and modification appear in DeviceFileEvents. The table choice follows the behaviour being hunted, which here is a file being written.",
      "optionReasons": [
        "Wrong: process execution is already known; the question is the file it created.",
        "Wrong: image load events record modules loaded into processes.",
        "Wrong: registry events cover key and value changes.",
        "Correct: DeviceFileEvents records the file creation on disk."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "A threat hunter suspects DLL sideloading, where a malicious library is loaded into a legitimate process. Which table is the direct source of that evidence?",
      "options": [
        "DeviceImageLoadEvents.",
        "DeviceProcessEvents.",
        "DeviceFileEvents.",
        "DeviceLogonEvents."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "DeviceImageLoadEvents records modules loaded into processes, which is where DLL sideloading evidence appears. Process creation alone does not show which library was loaded.",
      "optionReasons": [
        "Correct: image load events show the library being loaded into the process.",
        "Wrong: process events show execution, not the module loaded afterwards.",
        "Wrong: file events show the library on disk but not that a process loaded it.",
        "Wrong: logon events concern authentication activity."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "An investigation finds that a user shared a sensitive file with an external tenant through a sanctioned cloud application. Which advanced hunting table covers that activity?",
      "options": [
        "EmailEvents.",
        "DeviceFileEvents.",
        "CloudAppEvents.",
        "IdentityLogonEvents."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "CloudAppEvents records activity in cloud applications, including file-sharing actions. Device file events cover endpoint files, and email events cover mail flow.",
      "optionReasons": [
        "Wrong: EmailEvents covers email delivery and related mail activity.",
        "Wrong: DeviceFileEvents covers files on managed endpoints, not cloud sharing.",
        "Correct: CloudAppEvents records activity inside cloud applications.",
        "Wrong: IdentityLogonEvents records authentication, not file sharing."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "An analyst needs the hash and details of the attachment that delivered a phishing message. Which table should be queried?",
      "options": [
        "EmailEvents.",
        "EmailUrlInfo.",
        "DeviceFileEvents.",
        "EmailAttachmentInfo."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "EmailAttachmentInfo holds attachment details such as the file hash and name. EmailEvents covers the message, and EmailUrlInfo covers URLs.",
      "optionReasons": [
        "Wrong: EmailEvents covers the message and delivery, not attachment metadata.",
        "Wrong: EmailUrlInfo holds URL details rather than attachment hashes.",
        "Wrong: DeviceFileEvents covers endpoint files, not mail attachments.",
        "Correct: EmailAttachmentInfo provides attachment identification such as the hash."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "A hunter is looking for reconnaissance in which a user account issued directory queries against identities. Which table is the best fit?",
      "options": [
        "IdentityLogonEvents.",
        "IdentityQueryEvents.",
        "DeviceLogonEvents.",
        "CloudAppEvents."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "IdentityQueryEvents records identity-related query activity, such as directory queries. IdentityLogonEvents covers authentication, not the queries themselves.",
      "optionReasons": [
        "Wrong: IdentityLogonEvents covers sign-in activity rather than directory queries.",
        "Correct: IdentityQueryEvents records queries made against identity data.",
        "Wrong: DeviceLogonEvents covers logons on devices.",
        "Wrong: CloudAppEvents covers activity within cloud applications."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "An analyst has a list of process executions and wants to find the rare binaries that appear on only one device in the estate. Which KQL operator produces the per-device counts needed to spot them?",
      "options": [
        "project, because it selects columns.",
        "render, because it draws a chart.",
        "summarize, because it aggregates counts by device.",
        "join, because it merges two tables."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Summarize aggregates records into groups, so counting executions by device exposes prevalence and highlights the rare binary. Project, render and join do not produce grouped counts.",
      "optionReasons": [
        "Wrong: project chooses columns but does not aggregate.",
        "Wrong: render visualises a result set rather than grouping it.",
        "Correct: summarize with count by device measures prevalence.",
        "Wrong: join combines tables and is unnecessary for counting within one table."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    },
    {
      "prompt": "A hunter has a query returning detections over the past week and wants a time-based chart for a briefing. Which KQL operator should be added?",
      "options": [
        "render, because it visualises the result set.",
        "summarize, because it groups records.",
        "project, because it limits columns.",
        "where, because it filters rows."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Render turns query output into a visualisation, such as a time chart. Summarize, project and where shape the data but do not draw it.",
      "optionReasons": [
        "Correct: render produces the chart from the query results.",
        "Wrong: summarize aggregates but does not display a chart.",
        "Wrong: project selects columns and leaves the output tabular.",
        "Wrong: where filters records and does not visualise them."
      ],
      "source": "https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview"
    }
  ]
};
