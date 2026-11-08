// Gap batch: original scenario items for the eight thinnest GCP-PCS lessons.
// Every item is written fresh from the lesson's published content (the vendor
// doc page linked in `source`); no item reproduces a live exam question.
// Shape matches seed/courses/*.json: prompt, options[4], correct (0-3),
// difficulty 2-3, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (vendor doc URL).
export const BATCH = {
  "GCP-PCS-d4s2": [
    {
      "prompt": "A network security engineer at a logistics company must inspect the actual contents of traffic reaching a payment-processing VM to validate a new detection rule, because the records already in place only show connection metadata. Which Google Cloud capability captures the traffic itself for deep inspection?",
      "options": [
        "Packet Mirroring, which copies packets out of a VPC so they can be sent to an inspection appliance",
        "VPC flow logs, which record source, destination, port, and byte counts for each connection",
        "Cloud Audit Logs admin activity entries, which record configuration changes made by administrators",
        "Security Command Center findings, which aggregate misconfigurations across projects"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Flow logs and audit logs describe metadata and configuration events, not payloads. Packet Mirroring duplicates the actual packets so an IDS or inspection tool can read what was on the wire.",
      "optionReasons": [
        "Correct: Packet Mirroring copies real packets for deep inspection of traffic content.",
        "Wrong: VPC flow logs hold connection metadata only and never carry the payload.",
        "Wrong: Admin activity records who changed settings, not the traffic flowing to a VM.",
        "Wrong: Security Command Center reports posture findings and does not capture traffic."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "The security team at a media company can already see permitted and denied connections in its VPC flow logs, but the lead wants a control that actively flags known attack signatures in that traffic rather than leaving detection to manual queries. Which capability is designed for network threat detection?",
      "options": [
        "Log Analytics, which gives analysts a SQL interface over exported log data",
        "Cloud IDS, which detects network threats in traffic",
        "Cloud Audit Logs data access entries, which show which principals read data",
        "Security Command Center resource configurations, which list public IP addresses on VMs"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cloud IDS is the intrusion detection service in the network log family: it inspects traffic for known threats and raises detections. Flow logs, audit logs, and posture findings describe different things entirely.",
      "optionReasons": [
        "Wrong: Log Analytics only lets analysts query logs; it performs no detection on its own.",
        "Correct: Cloud IDS is built to detect network threats in traffic.",
        "Wrong: Data access audit logs record read operations by principals, not network attacks.",
        "Wrong: Resource configuration findings describe exposure, not traffic contents."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "An auditor at a healthcare SaaS firm asks for evidence of which people actually read patient records from a BigQuery dataset, rather than who changed settings around it. Which Cloud Audit Logs category records those read operations?",
      "options": [
        "Admin activity logs, which capture configuration changes made by administrators",
        "VPC flow logs, which capture network connections to the dataset endpoint",
        "Data access logs, which record read and write operations against resources",
        "Security Command Center findings, which record policy violations on the project"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cloud Audit Logs split into admin activity and data access: the first records administrative actions, the second records the reads and writes that touch data, which is what an access audit needs.",
      "optionReasons": [
        "Wrong: Admin activity shows configuration changes, not who read the records.",
        "Wrong: Flow logs describe network connections and never identify data reads.",
        "Correct: Data access logs record the read and write operations the auditor is asking about.",
        "Wrong: Security Command Center findings are posture issues, not per-read evidence."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "A security operations lead at a fintech company wants only audit and network security events from five projects forwarded to the corporate SIEM, while verbose application debug logs stay in Cloud Logging to control cost and noise. Which approach fits?",
      "options": [
        "Delete the debug logs from each project so the SIEM receives whatever entries remain",
        "Configure one unfiltered sink per project so every log type is exported to the SIEM",
        "Grant the SIEM service account log reading rights in each project instead of exporting anything",
        "Create a log sink with a filter that routes only the security-relevant entries to the external destination"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Sinks are the export mechanism for sending logs to external security systems, and a sink filter decides which entries leave. An unfiltered sink forwards everything, and deleting logs destroys local evidence rather than controlling the export.",
      "optionReasons": [
        "Correct: A filtered sink exports exactly the security-relevant entries to the external system.",
        "Wrong: An unfiltered sink ships every entry, including the noisy debug logs you wanted to keep out.",
        "Wrong: Reading logs in place gives no central export stream and keeps the SIEM dependent on each project.",
        "Wrong: Deleting debug logs removes local records instead of shaping what the SIEM receives."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "An investigation at a manufacturing firm targets a project administrator who still holds rights over that project's logging configuration, and the compliance team wants the audit trail for the project to sit under security-team control alone. Which design keeps the evidence out of the administrator's reach?",
      "options": [
        "A sink that exports the project's audit logs to a destination project where only the security team holds logging permissions",
        "A longer retention setting on the source project, which the administrator is told not to change",
        "Security Command Center, which is said to keep an independent copy of every audit entry",
        "An organization policy that removes the administrator's log viewing rights while leaving them in charge of the project"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Exporting through a sink creates the evidence stream in a destination the investigated administrator has no rights over. Retention and access restrictions still leave the trail inside a project that person influences, and Security Command Center holds findings, not log copies.",
      "optionReasons": [
        "Correct: A sink moves the trail into a separate project controlled only by the security team.",
        "Wrong: Retention extends how long entries live but keeps them inside the project under suspicion.",
        "Wrong: Security Command Center stores findings and posture data, not copies of audit entries.",
        "Wrong: Removing view rights does not create an independent copy of the evidence."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "A security analyst at an insurance company needs to read log entries for one production project during a two-week hunt, and nothing else anywhere in the organization. Which grant follows least privilege?",
      "options": [
        "Owner on the organization, so the analyst never has to ask for access again",
        "A log viewing role scoped to that single project",
        "A log administration role at the organization, which covers reading and log configuration",
        "Editor on the project, because it happens to include log reading among many other permissions"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Log access should be secured with IAM and least privilege: the analyst needs read access to one project's logs, so the grant should be exactly that scope and nothing wider.",
      "optionReasons": [
        "Correct: A project-scoped log viewing role gives the needed read access and no more.",
        "Wrong: Organization-wide Owner is far broader than reading logs in one project.",
        "Wrong: A log administration role adds configuration rights the hunt does not need.",
        "Wrong: Editor bundles many write permissions alongside log reading, breaking least privilege."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "After an incident at an e-commerce company, an engineer must search three weeks of VPC flow logs for every connection from a suspect subnet to unusual ports, and wants to run the search as SQL from a notebook. Which capability supports that work?",
      "options": [
        "Packet Mirroring, which would recreate the historical traffic for the period under review",
        "A log sink on its own, which forwards entries but offers no query interface",
        "Log Analytics, which makes log data queryable with SQL-style analysis",
        "Security Command Center alerting, which raises a finding whenever a subnet is mentioned"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Log Analytics is listed among the network log options and exists for exactly this: analysis of log data with SQL-style queries. A sink only moves entries, and mirroring captures live traffic rather than searching history.",
      "optionReasons": [
        "Correct: Log Analytics supports SQL-style queries over log data for investigations.",
        "Wrong: Packet Mirroring copies traffic as it flows; it cannot reconstruct past connections.",
        "Wrong: A sink exports entries but provides no way to query them.",
        "Wrong: Security Command Center raises posture findings and does not query flow logs."
      ],
      "source": "https://cloud.google.com/logging/docs"
    },
    {
      "prompt": "At a telecom company, a SOC detects unauthorized crypto-mining on a VM, isolates the instance, patches the image that allowed the intrusion, updates the build baseline, and closes the incident record. Which statement correctly identifies that final set of actions?",
      "options": [
        "Detection, because the SOC has confirmed that a security signal exists",
        "Logging, because the actions taken are recorded for later review",
        "Monitoring, because the environment continues to be watched after the change",
        "Remediation, because the weakness was fixed and the environment returned to a secure state"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Security incidents run through logging, monitoring, response, and remediation: detection and monitoring surface the signal, and remediation is the fix that closes the gap.",
      "optionReasons": [
        "Correct: Remediation is the activity that fixes the weakness and restores a secure state.",
        "Wrong: Detection happened earlier, when the signal was first confirmed.",
        "Wrong: Logging records what happened; it is not the fix itself.",
        "Wrong: Monitoring is the ongoing observation that precedes and follows the fix."
      ],
      "source": "https://cloud.google.com/logging/docs"
    }
  ],
  "GCP-PCS-d5s1": [
    {
      "prompt": "A compliance reviewer at a bank asks who is responsible when a vulnerability is found in the hypervisor beneath a Compute Engine VM, versus who must patch the VM's own operating system. Which statement follows the shared responsibility model?",
      "options": [
        "Google patches the underlying infrastructure while the customer patches the guest operating system and applications",
        "The customer patches both the hypervisor and the guest OS, because the workload runs in their project",
        "Google patches both, because all software running on Google-owned hardware falls to the provider",
        "Neither party patches automatically; a third-party managed service provider must do both"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The shared responsibility model divides duties along that line: Google secures the underlying infrastructure, and the customer secures its own data and configurations, including the guest operating system.",
      "optionReasons": [
        "Correct: Google owns the infrastructure layer; the customer owns the guest OS and workload.",
        "Wrong: Customers have no access to the hypervisor and cannot patch it.",
        "Wrong: Guest software inside the customer's VM is not Google's to patch.",
        "Wrong: The model splits duties between Google and the customer, not to a third party."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "A payments company must process and store records of French customers inside France, and the architect is deciding where to place the workload and its storage. Which design most directly supports that residency requirement?",
      "options": [
        "A multi-region Cloud Storage bucket spanning Europe, so nothing leaves the continent",
        "A workload and storage located in a France region, with services regionalized to that location",
        "Resources in any region, protected by an IAM condition that limits who can read them",
        "Resources in a US region, with encryption keys held by the company's European office"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Data and services can be regionalized to meet residency requirements, so the direct answer is to place both compute and storage in a region of the required country rather than relying on continent-wide or access-based controls.",
      "optionReasons": [
        "Correct: Regionalizing the workload and storage to a France region satisfies the residency rule.",
        "Wrong: A multi-region spanning Europe still places data outside France.",
        "Wrong: IAM conditions limit who reaches data, not where the data physically sits.",
        "Wrong: Key location does not move the stored records into the required jurisdiction."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "A regulated customer's auditor asks two questions: show every instance where a Google engineer already accessed our data with the justification, and block any Google support access unless we approve it first. Which pairing of features answers these questions?",
      "options": [
        "Access Approval answers both, because it records the access after it happens",
        "Cloud Audit Logs answer both, because Google support activity sits alongside customer activity",
        "Access Transparency provides the record of access that occurred, and Access Approval provides the approval step before access",
        "Assured Workloads provides both, because it stops Google personnel from contacting the customer"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Access Transparency logs Google administrator access to customer data after the fact, while Access Approval requires customer approval before Google support can reach it. They answer the auditor's two questions respectively.",
      "optionReasons": [
        "Correct: Access Transparency records past Google access; Access Approval gates future access.",
        "Wrong: Access Approval is the pre-approval gate and does not produce the historical record itself.",
        "Wrong: Cloud Audit Logs cover customer-side activity; Google personnel access is recorded by Access Transparency.",
        "Wrong: Assured Workloads supports regulatory controls but is not the access recording or approval feature."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "A security architect at an insurance firm must show a regulator how each obligation in a new regulation connects to a specific Google Cloud service and control before any build starts. What artifact satisfies that requirement?",
      "options": [
        "A shared responsibility statement, which divides duties between Google and the customer in general terms",
        "An Access Transparency report, which records Google personnel access after it happens",
        "An organization policy set, which restricts resource configuration but does not document obligations",
        "A mapping of each compliance requirement to the Google Cloud services and controls that address it"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Compliance requirements must be mapped to Google Cloud services and controls; that translation is what the regulator asks to see before implementation begins.",
      "optionReasons": [
        "Correct: The requirement-to-control mapping is the artifact that connects obligations to services.",
        "Wrong: A shared responsibility statement splits duties generally and does not address each obligation.",
        "Wrong: An Access Transparency report is post-hoc evidence, not a plan mapping requirements.",
        "Wrong: Organization policies enforce restrictions at runtime but do not document which requirement each one serves."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "A platform team at a healthcare company proposes Assured Workloads and tells the compliance board that once the workload sits in an Assured environment, Google takes over all of the company's regulatory obligations. Which correction is accurate?",
      "options": [
        "Assured Workloads helps meet regulatory and sovereignty requirements, but the customer still secures its data and configurations",
        "Assured Workloads transfers every customer duty to Google for as long as the workload runs",
        "Assured Workloads is only a billing arrangement and has no bearing on security controls",
        "Assured Workloads covers data residency alone and does not affect how access is governed"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Assured Workloads provides controls that help meet regulatory and sovereignty needs, while shared responsibility still leaves data and configuration security with the customer.",
      "optionReasons": [
        "Correct: The service helps satisfy requirements, but customer duties under shared responsibility remain.",
        "Wrong: Shared responsibility is not suspended by any workload environment; customer duties persist.",
        "Wrong: Assured Workloads is a controls offering, not a billing arrangement.",
        "Wrong: It supports residency and sovereignty goals as part of a broader set of controls."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "During an audit at a logistics firm, the team discovers that admin activity is recorded automatically but no entries exist showing which users read customer records, because data access logging is off for those services. Under shared responsibility, what must the customer do?",
      "options": [
        "Wait for Google to turn on the missing log types, since log generation is entirely a provider-side duty",
        "Enable data access audit logging for the services in scope and retain the resulting records as evidence",
        "Move to Assured Workloads, which switches on every audit log type automatically",
        "Rely on Security Command Center findings, which include copies of every data access event"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Audit log coverage is the customer's side of the shared responsibility split: the customer must enable the log types its evidence depends on and keep them for the required period.",
      "optionReasons": [
        "Correct: Enabling data access logging and retaining the records is a customer configuration duty.",
        "Wrong: Provider-side defaults do not cover customer evidence obligations automatically.",
        "Wrong: Assured Workloads does not switch on data access logging for every service.",
        "Wrong: Security Command Center reports findings and does not store copies of access records."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "A hospital's security architect must make sure that a compromise of the marketing team's project cannot reach protected health information processed in Google Cloud. Which measure best supports that compliance goal?",
      "options": [
        "A single project holding both workloads, with an IAM condition on the marketing team's roles",
        "A folder-level read role for the marketing team on the regulated project, so they can at least see it",
        "A separate environment for the regulated data, with restricted network and access paths between it and everything else",
        "Regionalized storage alone, which prevents any access from outside the region"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Network and access segmentation support compliance by limiting which environments and principals can reach regulated data; keeping both workloads in one place leaves the blast radius shared.",
      "optionReasons": [
        "Correct: A separate environment with restricted paths limits who and what can reach the regulated data.",
        "Wrong: A shared project keeps the compromised workload inside the same boundary as the data.",
        "Wrong: Granting marketing read access to the regulated project widens exposure instead of reducing it.",
        "Wrong: Residency controls where data sits, not which other workloads can reach it."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    },
    {
      "prompt": "Six months after a regulated workload went live at a brokerage, a regulator amends a data-handling requirement, and the platform has changed several times since the original review. What should the compliance team do first?",
      "options": [
        "Nothing, because the original compliance review stays valid until the next annual certification",
        "Re-host the workload in an Assured Workloads environment, which reflects the amended rule automatically",
        "Freeze all configuration changes so the original evidence set stays accurate",
        "Re-map the amended requirement to Google Cloud services and controls, then update documentation and monitoring"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Compliance is continuous and requires monitoring and documentation, so an amended obligation means re-mapping it to controls and refreshing the evidence rather than resting on the original review.",
      "optionReasons": [
        "Correct: Continuous compliance means re-mapping the new requirement and updating documentation and monitoring.",
        "Wrong: Periodic certification alone does not absorb a regulatory amendment.",
        "Wrong: Moving environments does not translate the changed requirement into controls.",
        "Wrong: Freezing changes stops drift but does not address the new obligation."
      ],
      "source": "https://cloud.google.com/assured-workloads/docs"
    }
  ]
};
