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
  ],
  "GCP-PCS-d1s2": [
    {
      "prompt": "A platform lead at a startup reviews a deployment where a Cloud Run service's service account holds Editor on the whole project solely so it can write objects into one Cloud Storage bucket. Which change applies least privilege?",
      "options": [
        "Remove the project-wide Editor role and grant the object-creation permission on that one bucket to the service account",
        "Keep Editor but add an IAM condition that limits the service account to weekday working hours",
        "Move the service account into a group that also holds Editor, so the grant is easier to audit",
        "Grant Owner on the bucket instead, because permissions cannot be granted more narrowly than that"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Service accounts should receive only the permissions their workload requires, and the narrowest grant is on the single bucket rather than the project.",
      "optionReasons": [
        "Correct: A bucket-scoped grant gives the workload exactly what it needs and nothing more.",
        "Wrong: A time condition still leaves the account with Editor across the whole project.",
        "Wrong: Grouping does not narrow the permissions; the account keeps the same broad reach.",
        "Wrong: Owner exceeds the need, and bucket permissions can be granted far more narrowly."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "The security team at an insurance firm notices that a service account for a nightly reporting job, which normally authenticates from one region between 02:00 and 04:00, generated tokens at 03:00 from an unrelated country. Which control surfaces this kind of misuse?",
      "options": [
        "Reviewing the service account's IAM bindings once a quarter, since permissions never change between reviews",
        "Monitoring service account usage, which flags authentication and activity patterns that deviate from the norm",
        "Rotating the account's keys on a schedule, which automatically reports anomalous sign-in locations",
        "Renaming the service account with a team prefix, which makes unusual activity visible in the console"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Monitoring service account usage is the listed control for detecting misuse and stale accounts, because it shows how and when each account authenticates rather than what permissions it holds.",
      "optionReasons": [
        "Correct: Usage monitoring reveals activity that deviates from an account's normal pattern.",
        "Wrong: IAM bindings describe granted permissions and say nothing about who is using them.",
        "Wrong: Key rotation protects credential material but does not analyze sign-in behaviour.",
        "Wrong: Naming conventions aid organization and reveal nothing about activity."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A build agent running in Azure must publish deployment artifacts to a Google Cloud bucket, and the security standard forbids downloading a service account key. Which pair of objects must the architect configure for Workload Identity Federation?",
      "options": [
        "A workforce identity pool with a workforce provider for the Azure identity, plus an IAM grant to the mapped principal",
        "A service account with a user-managed key stored in Azure Key Vault, plus a VPC firewall allow rule",
        "A per-agent service account created in Google Cloud, plus domain-wide delegation of directory scopes",
        "A shared API key issued per build agent, plus an organization policy permitting key downloads"
      ],
      "correct": 0,
      "difficulty": 2,
        "explanation": "Workload Identity Federation uses identity pools and providers for external platforms such as Azure: the provider validates the external identity, the pool maps it to a Google principal, and IAM then grants that principal access without any key.",
      "optionReasons": [
        "Correct: A pool and an Azure provider exchange the external token for Google credentials with no key file.",
        "Wrong: A stored key is exactly the long-lived credential the standard forbids, and a firewall rule does not authenticate workloads.",
        "Wrong: Per-agent accounts recreate the management burden federation removes, and directory delegation is unrelated.",
        "Wrong: API keys are long-lived credentials and organization policy should restrict, not permit, key downloads."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A service needs a credential to call a Cloud Storage API and a second credential to prove its identity to an internal gateway, and the security review insists both expire quickly instead of persisting. Which pair of credential types fits?",
      "options": [
        "A user-managed JSON key and a permanent API key, because both are held by the service",
        "A static password in the deployment bundle and a long-lived certificate file",
        "An access token and an ID token, both short-lived credentials minted for the service account",
        "A project-wide Editor grant and a shared group membership, because neither is a stored secret"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Short-lived credentials such as access tokens and ID tokens reduce exposure because they expire on their own, which bounds how long a leaked value can be replayed.",
      "optionReasons": [
        "Correct: Access tokens and ID tokens are the short-lived credentials named for this purpose.",
        "Wrong: A JSON key and a permanent API key both persist until an administrator revokes them.",
        "Wrong: A static password and a long-lived certificate are durable secrets that outlive any session.",
        "Wrong: Roles and group membership are authorizations, not credentials the service can present."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A deployment pipeline was granted Service Account User on a migration service account, yet its runs fail with permission denied when the migration starts. Which explanation fits how impersonation works?",
      "options": [
        "The pipeline also needs Owner on the project before any impersonation can succeed",
        "Impersonation carries the caller's own permissions only, so the service account itself lacks the role the workload needs",
        "Service Account User is only valid for human users, never for pipelines authenticating as identities",
        "The service account must be deleted and recreated before the first impersonated call"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Service Account User grants the actAs permission, which lets the caller act as the account, but the account still needs its own least-privilege role for the work being performed.",
      "optionReasons": [
        "Correct: actAs permits impersonation; the underlying role on the service account supplies the actual permissions.",
        "Wrong: Project Owner is not a prerequisite for impersonation and would break least privilege.",
        "Wrong: Impersonation is designed for identities such as pipelines acting as a service account.",
        "Wrong: Recreating the account changes nothing about how permissions combine."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "An operations manager proposes handing the on-call engineer a downloaded service account key so the engineer can debug production at night without a personal login. Why is that the wrong identity choice?",
      "options": [
        "Service accounts are identities for applications and workloads, not people, and human access should use user credentials",
        "Keys cannot be used from an interactive session, so the engineer would have no access at all",
        "Service accounts cannot hold any permissions unless a person authenticates alongside them",
        "On-call engineers must always share one named human account so the shift handover is simple"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Service accounts represent software rather than people. Handing a human a workload's long-lived key also destroys attribution, since every action then appears as the account rather than the engineer.",
      "optionReasons": [
        "Correct: Service accounts are for workloads; engineers should sign in with their own user identities.",
        "Wrong: Keys do work interactively, which is precisely why giving one to a person is attractive and risky.",
        "Wrong: Service accounts hold permissions directly through IAM bindings on the account.",
        "Wrong: Shared human accounts remove individual accountability rather than solve handover."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A Compute Engine VM in a regulated project still authenticates to Google Cloud APIs with a user-managed JSON key file, and the security standard requires the key gone by the end of the quarter without disrupting the workload. What is the correct replacement?",
      "options": [
        "Attach the service account to the VM so it obtains short-lived credentials from the instance's own environment instead of a key file",
        "Copy the key into a second location so the file cannot be lost, then mark it as rotated",
        "Replace the key with a permanent API key, which expires only when the project is deleted",
        "Leave the key in place but remove the account's IAM bindings so the key carries no permissions"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Workloads running on Google Cloud can present short-lived credentials obtained at run time, which removes the long-lived key entirely while the account and its least-privilege role stay in place.",
      "optionReasons": [
        "Correct: Running with the account attached yields short-lived credentials and eliminates the key file.",
        "Wrong: Duplicating the key doubles the places a leaked secret can be found.",
        "Wrong: A permanent API key is another long-lived credential and does not meet the standard.",
        "Wrong: Removing the bindings would break the workload's legitimate access."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A team discovers that a service account key committed to a repository a year ago was rotated last month, yet the original key still authenticates successfully. What does this tell the reviewer?",
      "options": [
        "Rotation is working as intended, because issuing a new key automatically expires the old one after twenty-four hours",
        "The key is harmless, because only tokens minted from it are ever usable",
        "Nothing is wrong; keys on service accounts cannot be revoked once created",
        "The old key was never revoked, so rotation is incomplete and the leaked credential remains usable"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Existing keys should be rotated and revoked when no longer needed; rotation only bounds exposure if the superseded key is actually revoked, and a still-valid old key means that step was skipped.",
      "optionReasons": [
        "Correct: A usable old key shows revocation was missed, leaving the leaked credential live.",
        "Wrong: Old keys do not expire on their own after a grace period; revocation is a deliberate step.",
        "Wrong: The private key in the file is the usable secret, so its continued validity is the problem.",
        "Wrong: Keys can and must be revoked; otherwise rotation provides no protection."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    }
  ],
  "GCP-PCS-d1s3": [
    {
      "prompt": "A cloud administrator at a bank has a valid console session but is challenged for their credentials again when they try to modify an IAM policy, while routine log reading in the same session proceeds normally. Which control produced that behaviour?",
      "options": [
        "A session control that requires reauthentication for sensitive actions",
        "A password policy that expires the account password mid-session",
        "An OAuth scope restriction that removes IAM permissions from the access token",
        "A SAML assertion that expired because the identity provider was unavailable"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Session controls can require reauthentication for sensitive actions, so a live session is deliberately insufficient when a high-risk change is attempted.",
      "optionReasons": [
        "Correct: Session management policies can demand step-up proof before sensitive operations.",
        "Wrong: A password expiry affects the next sign-in, not a specific action inside a live session.",
        "Wrong: Scopes bound delegated API access; they do not trigger re-prompting for IAM changes.",
        "Wrong: An expired assertion would break sign-in entirely rather than gate one action."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "An auditor at a software firm reviews the password standard and finds it specifies length and complexity but lets users cycle back through their previous passwords after every reset. Which requirement is missing?",
      "options": [
        "A minimum password length, so short passwords cannot be chosen",
        "A reuse rule that prevents a user from returning to recently used passwords",
        "A requirement that passwords be stored in plaintext for help desk resets",
        "A rule that disables 2-step verification whenever the password changes"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Password policies define length, complexity, reuse, and expiration requirements; the reuse element is what stops a freshly reset password from being an old, previously exposed one.",
      "optionReasons": [
        "Correct: A reuse or history rule is the missing element that blocks cycling back to old passwords.",
        "Wrong: The standard already specifies length, so that is not the gap.",
        "Wrong: Passwords are never stored in plaintext; this would weaken the standard, not complete it.",
        "Wrong: Changing a password does not disable the second factor, and nothing in the policy should."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "A compliance rule at a healthcare company says finance staff must authenticate with phishing-resistant security keys, while other organizational units may keep using one-time codes. How should the authentication policy be applied?",
      "options": [
        "Globally, forcing security keys on every user in the domain to keep the configuration simple",
        "Per group, by placing only finance users in a dedicated directory group and never using organizational units",
        "Per organizational unit, by enforcing the stricter method on the finance unit without affecting other units",
        "Per application, by changing the password of each finance user at every sign-in"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Authentication policies can be enforced per organizational unit or group, which lets one population receive the stricter method while the rest of the domain keeps its current settings.",
      "optionReasons": [
        "Correct: A policy scoped to the finance organizational unit enforces the stricter method only there.",
        "Wrong: A domain-wide rule would impose security keys on users the rule does not need to cover.",
        "Wrong: Organizational units are the natural boundary here; the statement wrongly rules them out.",
        "Wrong: Password rules do not select a second-factor method and would not meet the requirement."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "A partner reporting application receives two tokens from the sign-in flow: one it uses to call Google APIs, and one it uses to render the signed-in user's profile. Which statement about the second token is accurate?",
      "options": [
        "It is an OAuth access token, so its only job is to authorize API calls and it never identifies the user",
        "It is a SAML assertion, which the application validates against the identity provider's certificate",
        "It is an ID token built on OpenID Connect, which answers who signed in for the application",
        "It is a session cookie, so its lifetime is decided by the browser rather than by the issuer"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "OpenID Connect builds on OAuth 2.0 to add standardized authentication: the ID token carries the identity of the user, while the access token carries authorization for API calls.",
      "optionReasons": [
        "Correct: An ID token is the OpenID Connect identity token that tells the application who signed in.",
        "Wrong: An access token authorizes API access and is not the identity token used to render a profile.",
        "Wrong: A SAML assertion belongs to a browser-based SSO exchange, not this OAuth-based token pair.",
        "Wrong: A session cookie is a browser artifact, not the identity token issued by the sign-in flow."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "An incident analyst at an e-commerce firm is alerted to a burst of failed sign-ins for one employee account from a country the employee has never visited, occurring before any resource access. Which source shows this activity?",
      "options": [
        "Authentication logs, which record sign-in attempts and their outcomes for the account",
        "Cloud Audit Logs admin activity, which records changes made to the account's settings",
        "OAuth consent screen records, which capture the applications the user has approved",
        "Password policy reports, which list the requirements the account's password meets"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Authentication logs help detect suspicious sign-in activity: they show where a sign-in was attempted from and whether it succeeded, which is exactly the pre-access signal here.",
      "optionReasons": [
        "Correct: Authentication logs capture sign-in attempts, source, and outcome for detection.",
        "Wrong: Admin activity records configuration changes, not failed sign-in attempts.",
        "Wrong: Consent records show approved applications and carry no sign-in attempt data.",
        "Wrong: Password policy reports describe password rules, not authentication events."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "A finance user is fooled into visiting a look-alike site and types their password there, but the attacker cannot complete sign-in at the real domain: the second factor never produces a usable assertion for that origin. Which property of security keys caused this?",
      "options": [
        "The key transmits the password itself over an encrypted channel to the real site",
        "The key is cryptographically bound to the origin it was challenged by, so an assertion for a look-alike origin is rejected",
        "The key stores the user's session cookie, so the attacker cannot replay the sign-in",
        "The key automatically rotates after each use, leaving the attacker with a stale credential"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Security keys provide phishing-resistant MFA because the assertion they produce is bound to the genuine origin, which a relayed or forged site cannot satisfy even if the password was captured.",
      "optionReasons": [
        "Correct: Origin binding is what makes a security key resistant to a relayed phishing page.",
        "Wrong: The key never sends the typed password to Google; it proves possession of a credential instead.",
        "Wrong: The key is a second factor, not a store of session cookies.",
        "Wrong: Keys are long-lived authenticators and do not rotate after every use."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "After a reorganization, the administrators you must harden now sit in three different organizational units, so a policy attached to a single unit would miss some of them. Which approach enforces the control across that population?",
      "options": [
        "A policy attached to the organization node, which also changes every other user's settings",
        "A password length rule, because administrators are the only users who need long passwords",
        "A group-based authentication policy that targets the administrators wherever their unit sits",
        "A session timeout on the console, which applies only when an administrator is idle"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Authentication policies can be enforced per organizational unit or group, so a group follows the population across units after a reorg without sweeping in everyone else.",
      "optionReasons": [
        "Correct: A group-scoped policy follows the administrators regardless of which unit they occupy.",
        "Wrong: An organization-wide policy would impose the control on the entire domain, far beyond the group.",
        "Wrong: Password length says nothing about the authentication method being enforced.",
        "Wrong: An idle timeout governs session length, not the authentication control these users must meet."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    },
    {
      "prompt": "A security review at a logistics company proposes giving every employee a security key immediately and argues that 2-step verification is therefore redundant. Which statement justifies the tiered design the review actually adopted?",
      "options": [
        "2-step verification is only enforced at the password prompt, so it cannot work with any second factor",
        "Security keys replace passwords entirely, so no additional factor is ever required for them",
        "2-step verification adds a second factor to passwords, while security keys add phishing-resistant authentication for the highest-risk accounts",
        "The two controls are identical, so applying only one of them satisfies any authentication standard"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "The lesson treats them as distinct layers: 2-step verification adds a second factor on top of the password, and security keys provide phishing-resistant authentication, which is why the strongest form is reserved for the highest-risk accounts.",
      "optionReasons": [
        "Correct: The tiering reflects the two roles: a second factor for everyone, phishing resistance for privileged accounts.",
        "Wrong: 2-step verification works alongside a password as its second factor, not only at a prompt.",
        "Wrong: Security keys complement the password as a factor; they do not remove it.",
        "Wrong: The controls differ in strength, so applying one is not equivalent to applying the other."
      ],
      "source": "https://cloud.google.com/identity/docs/authentication"
    }
  ],
  "GCP-PCS-d1s1": [
    {
      "prompt": "An administrator at a manufacturer edits an employee's department attribute in the Cloud Identity console to satisfy an IAM condition, but the value reverts to the on-premises value after the nightly sync and the employee loses access again. Why does this happen?",
      "options": [
        "Google Cloud Directory Sync moves data one way from the source directory, so source values win at the next run",
        "Cloud Identity refuses all attribute edits unless made through the Admin SDK Directory API",
        "The IAM condition overwrote the directory value, because conditions write back to the source",
        "The sync runs continuously, so any local edit is overwritten within seconds of being saved"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "GCDS performs a one-way synchronization into Cloud Identity, so changes made in the console are not written back and are replaced by the source directory's values on the next scheduled run.",
      "optionReasons": [
        "Correct: One-way sync means the on-premises directory remains authoritative for synced attributes.",
        "Wrong: The console does accept edits; the problem is that they do not survive the sync.",
        "Wrong: IAM conditions evaluate attributes and never write them back to any directory.",
        "Wrong: GCDS runs on a schedule rather than continuously, so the edit survives until the next run."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "A company already uses Google Workspace for mail and is now starting to run workloads in Google Cloud. Its administrators ask whether they must create a separate set of accounts for Google Cloud access. Which statement is accurate?",
      "options": [
        "Yes, Google Cloud requires its own directory, so every Workspace user must be recreated as a Cloud Identity user",
        "No, Cloud Identity provides the managed user and group directory shared by Google Cloud and Google Workspace",
        "Only service accounts need to be created, because human users are recognised automatically from billing data",
        "Only groups must be recreated, since individual users are matched by their email address alone"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cloud Identity is the identity foundation for Google Cloud: it stores users and groups for both Google Cloud and Google Workspace, so the same directory serves both.",
      "optionReasons": [
        "Correct: One Cloud Identity directory holds the users and groups for Google Cloud and Workspace alike.",
        "Wrong: Recreating users would duplicate an account population that already exists in the shared directory.",
        "Wrong: No automatic matching from billing data occurs; users live in the identity directory.",
        "Wrong: Groups are part of the same shared directory, not a separate set to rebuild."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "After configuring single sign-on, employees at a consultancy sign in once with their corporate identity provider and then reach Gmail, Google Cloud console, and a reporting application without entering credentials again. Which capability describes this outcome?",
      "options": [
        "Directory synchronization, which keeps passwords identical across all three services",
        "Single sign-on, which lets a user authenticate once and then reach multiple approved applications",
        "Workforce Identity Federation, which creates a Google account for each application used",
        "Domain-wide delegation, which lets one login cover every API scope in the domain"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Single sign-on is a sign-in method where one authentication covers several approved applications, which is exactly what the employees are experiencing.",
      "optionReasons": [
        "Correct: Single sign-on means authenticating once and accessing multiple approved applications.",
        "Wrong: Directory synchronization copies account data; it does not create a shared login session.",
        "Wrong: Workforce federation lets external users in without Google accounts; it is not the once-only login itself.",
        "Wrong: Domain-wide delegation authorizes a service account for directory scopes, not employee sign-in."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "A company's on-premises directory is an OpenLDAP deployment, and the identity team wants to know whether Google Cloud Directory Sync can be its source before the pilot begins. Which statement is accurate?",
      "options": [
        "GCDS synchronizes one way from an on-premises LDAP or Active Directory into Cloud Identity, so OpenLDAP is a supported source",
        "GCDS only reads Google Workspace, so an on-premises directory must be exported manually first",
        "GCDS accepts any identity feed, including HR systems, without a directory protocol",
        "GCDS requires the source to be a SAML identity provider, since SSO and sync use the same connection"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "The lesson defines GCDS as a one-way synchronization from an on-premises LDAP or Active Directory into Cloud Identity, which covers an OpenLDAP source.",
      "optionReasons": [
        "Correct: LDAP-based sources such as OpenLDAP and Active Directory are what GCDS reads.",
        "Wrong: GCDS reads the on-premises directory directly; no manual export through Workspace is involved.",
        "Wrong: GCDS requires an LDAP or Active Directory source rather than an arbitrary feed.",
        "Wrong: SSO federation is a separate configuration from directory synchronization."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "A build engineer argues that the pipeline's service account, which has been granted domain-wide delegation, can therefore grant itself a project-level role. Which statement corrects this?",
      "options": [
        "Domain-wide delegation of directory scopes is required for directory administration, and it grants no Google Cloud resource roles of its own",
        "Domain-wide delegation automatically attaches Owner to the service account in every project in the domain",
        "Domain-wide delegation replaces the need for any IAM binding, because delegated accounts inherit everything",
        "Domain-wide delegation only works when the service account also holds a project-level role first"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Programmatic administration of Cloud Identity requires a service account with domain-wide delegation, which authorizes directory scopes on behalf of domain users; resource permissions still come separately from IAM role bindings.",
      "optionReasons": [
        "Correct: Delegation opens directory scopes only; Google Cloud resource roles are granted separately through IAM.",
        "Wrong: Delegation never attaches project roles such as Owner to the account.",
        "Wrong: An IAM binding is still required for any resource action the account performs.",
        "Wrong: The two controls are independent; a pre-existing project role is not a precondition for delegation."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "After an identity team enables SAML single sign-on through its corporate provider, an engineer asks whether employees still have Google accounts at all. Which statement is accurate?",
      "options": [
        "No, once SAML is enabled the accounts move to the provider and Cloud Identity no longer stores them",
        "Only administrators keep accounts, because ordinary users authenticate at the provider instead",
        "Yes, Cloud Identity still holds the users and groups; the provider authenticates them when they sign in",
        "Only users with IAM roles keep accounts, because federation removes all unassigned users"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "SSO changes where authentication happens, not where accounts live: Cloud Identity remains the directory of users and groups, and SAML 2.0 carries the provider's proof of identity at sign-in.",
      "optionReasons": [
        "Correct: The directory keeps the accounts while the identity provider performs the authentication.",
        "Wrong: Disabling provider sign-in for ordinary users is not what SAML configuration does.",
        "Wrong: SAML removes the need for a separate Google password, not the accounts themselves.",
        "Wrong: Users without roles remain directory members; accounts are not culled by role assignment."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "A departing contractor's Cloud Identity account is suspended rather than deleted, and a week later someone notices their IAM binding on a project is still present in the policy. What does this combination mean?",
      "options": [
        "The binding must be removed before suspension can take effect, so the suspension is currently incomplete",
        "Suspension also deletes directory group membership, which is why the binding appears orphaned",
        "The account retains its data and bindings, but without sign-in no session can be obtained to use them",
        "Suspension revokes the binding immediately, and the policy shown is only a cached copy"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Suspended users retain their data but cannot sign in or access services, so existing bindings remain visible in policy while being unusable; removing them is a separate cleanup step.",
      "optionReasons": [
        "Correct: The binding stays in place, but suspension blocks sign-in so nothing can act on it.",
        "Wrong: Suspension does not delete group membership; the account record remains intact.",
        "Wrong: Suspension takes effect for authentication regardless of the binding state.",
        "Wrong: The policy is not stale; bindings simply survive suspension as separate objects."
      ],
      "source": "https://cloud.google.com/identity/docs"
    },
    {
      "prompt": "A startup with no on-premises directory is onboarding its first fifty employees and asks where the accounts should be created so they can later be granted IAM roles. Which answer fits the lesson's model?",
      "options": [
        "In Cloud Identity, the managed directory that stores users and groups for Google Cloud",
        "In IAM, because creating a role binding automatically creates the matching user account",
        "In a workforce identity pool, which stores users alongside the external providers it trusts",
        "Through Google Cloud Directory Sync from an empty source directory, which populates the accounts"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cloud Identity provides the managed user and group directories for Google Cloud, so accounts created there become principals that IAM policies can reference.",
      "optionReasons": [
        "Correct: Cloud Identity is the managed directory where users and groups are stored.",
        "Wrong: IAM bindings reference principals; they never create the underlying accounts.",
        "Wrong: A workforce pool holds provider trust and mappings, not native user accounts.",
        "Wrong: GCDS imports from an existing on-premises directory, which this company does not have."
      ],
      "source": "https://cloud.google.com/identity/docs"
    }
  ],
  "GCP-PCS-d1s5": [
    {
      "prompt": "A security engineer wants to give a data-quality job read access to one Cloud Storage bucket rather than to every bucket in the project, and asks at which level of the hierarchy that grant should live. Which answer fits the lesson's model?",
      "options": [
        "On the resource itself, because resources are nodes of the hierarchy and inherit permissions from their parents",
        "On the organization node, because resources can only receive permissions at the root",
        "On the folder, because buckets are not addressable by IAM and folders are their closest parent",
        "Nowhere, because grants can only be attached to projects and never to individual resources"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "The hierarchy runs from organization to folders to projects to resources, and permissions inherit downward, so a grant placed on the resource reaches exactly that resource while parent grants still apply.",
      "optionReasons": [
        "Correct: Resources are hierarchy nodes, and a grant on one affects only that resource plus inherited rights.",
        "Wrong: An organization-wide grant would expose every project, not just the one bucket.",
        "Wrong: Buckets are addressable in their own right; they do not need the folder as a proxy.",
        "Wrong: IAM bindings can be placed at resource level, which is the narrowest point available."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "A holding company wants a subsidiary folder that contains an engineering department folder and a finance department folder, each with its own projects underneath. Which statement about the structure is accurate?",
      "options": [
        "Folders can contain other folders, so nested folders model that departmental arrangement",
        "Folders can only contain projects, so each department must become its own organization node",
        "Only one folder may exist under the organization, so departments must share a single folder",
        "Folders cannot be nested, so a separate organization node is required for the subsidiary"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The resource hierarchy consists of the organization, folders, projects, and resources, and folders group projects and other folders for departmental separation, which supports the nested design directly.",
      "optionReasons": [
        "Correct: Folders group projects and other folders, so nesting departments under a subsidiary folder works.",
        "Wrong: The hierarchy explicitly allows folders to contain other folders, not only projects.",
        "Wrong: Nothing limits the organization to a single folder; multiple folders are normal.",
        "Wrong: A second organization node would need a verified domain of its own and is not how subsidiaries nest."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "A compliance team must stop engineers from creating resources outside a list of approved countries, and discovers that Google Cloud already ships a constraint covering allowed locations rather than requiring a custom rule. Which policy approach should they use?",
      "options": [
        "A custom organization policy that evaluates each label at creation time",
        "A predefined organization policy constraint that controls allowed locations",
        "An IAM condition on the engineers' roles, which evaluates location during sign-in",
        "A firewall rule that blocks resource creation from unsupported source addresses"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Predefined and custom organization policies control allowed locations, services, and configurations, and where a built-in constraint already exists the predefined one is the direct choice.",
      "optionReasons": [
        "Correct: A predefined constraint on allowed locations enforces the residency rule without a custom rule.",
        "Wrong: A custom policy is for requirements no built-in constraint covers, which is not the case here.",
        "Wrong: IAM conditions evaluate principal attributes, not the location where a resource is created.",
        "Wrong: Firewall rules govern traffic and have no effect on where resources may be created."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "Finance at a retail company asks where costs actually accrue and which node should own a new inventory application so its spending and resources are reported together. Which answer follows the lesson's model?",
      "options": [
        "The organization node, because billing is attached at the root and rolled down to everything beneath",
        "The folder, because folders are the primary unit for billing and are invoiced directly",
        "The project, because projects are the primary unit for resource ownership, billing, and IAM",
        "The individual resources, because each resource carries its own billing account"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Projects are the primary unit for resource ownership, billing, and IAM, so the application's resources belong in a project that carries its costs and grants.",
      "optionReasons": [
        "Correct: The project is the unit for ownership, billing, and IAM in the hierarchy.",
        "Wrong: The organization node is the root for policy, not the billing unit for an application.",
        "Wrong: Folders group projects for administration; they are not the billing boundary.",
        "Wrong: Individual resources are not billed separately; costs roll up to their project."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "A project holding regulated data currently sits in the engineering folder, where every engineer inherits access, and a governance review orders it moved into a new compliance folder with a restricted admin group. What happens to access after the move?",
      "options": [
        "Nothing changes, because folder assignments are permanent once a project has been created",
        "Access is reset to no one, because moving a project revokes every binding including those on the project itself",
        "The project stops inheriting the engineering folder's permissions and starts inheriting the compliance folder's bindings instead",
        "Both folders' permissions continue to apply, because inheritance cannot be withdrawn once granted"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "IAM permissions inherit down the hierarchy from parent to child, so a project's inherited access follows its current parent; the old folder's bindings no longer reach it and the new folder's do.",
      "optionReasons": [
        "Correct: Inheritance follows the current parent, so the project picks up the new folder's bindings.",
        "Wrong: Folder placement is editable; projects move between folders as governance changes.",
        "Wrong: Bindings set directly on the project survive a move; only inherited access changes.",
        "Wrong: A former parent's bindings no longer reach a project that has been moved out from under it."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "A manager at a large firm asks for a Viewer grant on the organization node so they can see every project as it appears, and notes that nothing sensitive would be readable anyway. What should the architect consider?",
      "options": [
        "The grant is safe, because organization-level bindings expire automatically after thirty days",
        "The grant is safe, because folders isolate projects so the manager sees only folder names",
        "The grant should be replaced with a folder-scoped grant, because an organization-level binding reaches every project that exists later as well",
        "The grant should be replaced with a project-level binding, because organization-level bindings do not function"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Permissions inherit down the hierarchy, so a grant at the organization node applies to everything beneath it, including projects created after the grant was made, which directly widens blast radius.",
      "optionReasons": [
        "Correct: An organization-scoped grant extends to future projects, so a folder scope keeps it bounded.",
        "Wrong: Organization-level bindings do not expire on their own.",
        "Wrong: Folders do not hide projects from an organization-level Viewer; the grant still reaches them.",
        "Wrong: Organization-level bindings function correctly; the issue is their breadth, not their validity."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "A startup creates every resource directly under its organization node with no folders, and after a year two teams share administration of everything. Which problem does this structure create?",
      "options": [
        "Project deletion becomes impossible, because only folders can be deleted once resources exist",
        "Billing cannot be tracked, because the organization node has no billing account attached",
        "Resource hierarchy inheritance stops working below the organization node",
        "Administration and policy must be set at the organization level, so every team inherits the same broad access with no room for delegation"
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Folders exist to group projects for departmental separation and delegated administration; without them, grants and constraints land at the organization node and apply to everyone and everything beneath it.",
      "optionReasons": [
        "Correct: Skipping folders forces administration and policy to the root, where they reach every team.",
        "Wrong: Projects can be deleted regardless of whether folders exist.",
        "Wrong: Billing attaches to projects, so cost tracking still works without folders.",
        "Wrong: Inheritance works perfectly from the organization node down; it is the lack of separation that hurts."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    },
    {
      "prompt": "An acquiring company wants the acquired firm's teams to run their own projects and grant access inside their own area, while the parent retains control of organization-wide policy and keeps the teams away from the parent's projects. Which design fits?",
      "options": [
        "Move every project into one flat folder and give both companies' admins Owner on the organization node",
        "Create a folder for the acquired firm, delegate administration within that folder, and set organization policy at the parent level",
        "Give the acquired firm its own organization node, which removes the parent's ability to apply policy",
        "Leave all projects at the organization node and rely on naming conventions to keep teams apart"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Folders support separation of duties and administrative delegation while policy set higher up still applies, which gives the subsidiary autonomy without surrendering organization-wide control.",
      "optionReasons": [
        "Correct: A dedicated folder with delegated administration plus parent-level policy matches the requirement.",
        "Wrong: Organization-wide Owner for both sides erases the separation the design is meant to create.",
        "Wrong: A second organization node would sit outside the parent's hierarchy and policy reach.",
        "Wrong: Naming conventions provide no enforcement; hierarchy and policy are what separate the teams."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
    }
  ],
  "GCP-PCS-d2s1": [
    {
      "prompt": "A payments company finds that an attacker who reached one web VM started calling the internal order API on an unexpected HTTP route. The team wants application-layer inspection for traffic moving between servers inside the VPC, not just at the public edge. Which control fits?",
      "options": [
        "Cloud Next Generation Firewall with layer 7 application inspection for east-west traffic",
        "A load balancer with a web application firewall, because only it can read HTTP requests",
        "Identity-Aware Proxy on the API, which would inspect the packets between the two VMs",
        "DNSSEC on the internal zone, which validates application-layer requests"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Cloud NGFW supports layer 7 application inspection, which lets internal traffic between workloads be evaluated at the application layer rather than only port and address.",
      "optionReasons": [
        "Correct: Cloud NGFW brings layer 7 inspection to traffic inside the VPC, including east-west flows.",
        "Wrong: A load balancer sees traffic only where it terminates connections at the edge.",
        "Wrong: IAP authenticates users to applications and does not inspect traffic between VMs.",
        "Wrong: DNSSEC protects name resolution and has no role in application-layer requests."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "An internal analytics tool at a research institute must be reachable only by signed-in staff on managed devices, and the network team also wants the subnet restricted so the tool is never exposed generally. Which combination delivers both layers?",
      "options": [
        "An open firewall rule on port 443 plus a strong password on the application itself",
        "Identity-Aware Proxy for identity and context, combined with a firewall rule limiting the subnet's exposure",
        "A public IP address on the tool plus a web application firewall at the edge",
        "A Secure Web Proxy in the path plus DNSSEC on the tool's hostname"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Perimeter controls should be layered with identity and network policies: IAP enforces who may reach the application based on identity and context, while the firewall rule constrains the network path.",
      "optionReasons": [
        "Correct: IAP supplies the identity and context check and the firewall rule supplies the network restriction.",
        "Wrong: An open rule plus an application password provides no network-layer control at all.",
        "Wrong: A public IP widens exposure, which is the opposite of the required layering.",
        "Wrong: Secure Web Proxy filters outbound web traffic and DNSSEC protects resolution; neither gates access to the tool."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "Endpoint monitoring at a logistics firm shows a compromised VM talking to remote hosts on non-web ports, so web content filtering would not see the traffic. Which perimeter control should the team apply to that outbound path?",
      "options": [
        "A Secure Web Proxy in front of the browser, which inspects web destinations only",
        "Cloud DNS query logging, which records the names the VM resolved",
        "An outbound firewall rule at the VPC perimeter that restricts which destinations and ports the VM may reach",
        "A certificate issued by Certificate Authority Service for the VM's outbound connections"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Perimeter security controls outbound as well as inbound traffic, and a firewall rule on the egress path is what constrains non-web destinations and ports; web proxying only covers HTTP and HTTPS.",
      "optionReasons": [
        "Correct: An egress firewall rule restricts outbound destinations and ports directly at the VPC boundary.",
        "Wrong: Secure Web Proxy inspects web traffic and would miss non-web protocols.",
        "Wrong: Query logging records names after resolution and does not stop any connection.",
        "Wrong: A certificate authenticates connections; it does not decide which destinations are allowed."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "A security engineer at a bank suspects data exfiltration hidden in DNS traffic from a subnet, because hosts are resolving unusually long random names every few minutes. Which Cloud DNS capability gives the evidence to confirm this?",
      "options": [
        "DNSSEC signing, which encrypts the query so the pattern becomes visible in the zone",
        "Query logging, which records the lookups made through the zone for analysis",
        "Private zone peering, which forwards the queries to an internal resolver for inspection",
        "Zone export to Cloud Storage, which writes every response into an archive file"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Cloud DNS security settings include DNSSEC and query logging; query logging is what records the names clients looked up so the pattern can be analysed.",
      "optionReasons": [
        "Correct: Query logging captures the lookups made through the zone for later analysis.",
        "Wrong: DNSSEC authenticates responses against spoofing and does not record query patterns.",
        "Wrong: Zone peering changes where queries resolve and produces no record of them.",
        "Wrong: A zone export contains record data, not the sequence of queries clients made."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "A security reviewer at a healthcare company wants assurance that a database VM cannot be reached from the internet under any configuration mistake. Which design decision most directly limits that exposure?",
      "options": [
        "Assigning a public IP address so traffic can be inspected at the perimeter before reaching the VM",
        "Relying on a strong administrator password, since public addresses are required for management anyway",
        "Using private IP addressing for the VM so there is no internet-facing address to reach",
        "Placing the VM behind a public load balancer, which hides the address from attackers"
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Public and private IP addressing determine exposure to the internet; a VM with only a private address has no internet-facing endpoint for an attacker to connect to.",
      "optionReasons": [
        "Correct: A private IP address removes the internet-reachable address entirely.",
        "Wrong: A public IP keeps an internet path open regardless of password strength.",
        "Wrong: Passwords authenticate a session; they do not remove the exposed endpoint.",
        "Wrong: A public load balancer still exposes a reachable address in front of the backend."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "A network engineer claims that enabling DNSSEC means users can no longer be redirected to malicious domains. Which statement corrects that claim?",
      "options": [
        "DNSSEC is correct: it filters destination domains by checking them against a block list before resolution",
        "DNSSEC is correct: it terminates connections at the resolver so malicious hosts are unreachable",
        "DNSSEC authenticates DNS answers to prevent forged responses; destination filtering is a separate control",
        "DNSSEC has no security purpose; it only improves resolver performance"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "The lesson lists DNSSEC and query logging as Cloud DNS security settings: DNSSEC adds cryptographic protection to answers so forged responses cannot redirect traffic, while deciding which destinations users may visit belongs to proxy and firewall controls.",
      "optionReasons": [
        "Correct: DNSSEC authenticates responses; it does not filter which domains are reached.",
        "Wrong: DNSSEC does not maintain block lists or filter destinations in any way.",
        "Wrong: DNSSEC protects the integrity of answers rather than terminating connections.",
        "Wrong: DNSSEC does have a clear security purpose: preventing forged DNS responses."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "The SOC at a telecom company wants early warning when an internal host starts scanning its subnet, rather than learning about it after an incident. Which practice supports that detection?",
      "options": [
        "Continuous monitoring of firewall and proxy logs, which show allowed and denied connection attempts as they happen",
        "Increasing log retention after the incident, which retroactively reveals the scanning pattern",
        "Enabling DNSSEC, which alerts whenever a host resolves an unfamiliar name",
        "Rotating the project's service account keys, which surfaces unusual network behaviour"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Continuous monitoring of firewall and proxy logs supports detection: those logs show connection attempts as they occur, which is what a scanning pattern looks like before damage is done.",
      "optionReasons": [
        "Correct: Monitoring firewall and proxy logs in real time surfaces scanning behaviour early.",
        "Wrong: Retention only extends how long records live; it does not watch anything in real time.",
        "Wrong: DNSSEC authenticates responses and raises no scanning alerts.",
        "Wrong: Key rotation protects credentials and has no visibility into network behaviour."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    },
    {
      "prompt": "A security architect at a retailer is reviewing where Cloud Armor evaluates requests for a storefront behind an external Application Load Balancer and wants the protection to act before a malicious request reaches the application. Which statement is accurate?",
      "options": [
        "Cloud Armor runs on the backend instances, so requests are filtered only after the application receives them",
        "Cloud Armor runs in the browser, so it depends on each user installing an agent",
        "Cloud Armor evaluates requests at the load balancer, so a blocked request never reaches the backend",
        "Cloud Armor evaluates requests only after the response has been generated, for logging purposes"
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Load balancers distribute traffic and can integrate with Cloud Armor, and the web application firewall inspects HTTP requests at that point, which means blocked requests are stopped before the backend ever sees them.",
      "optionReasons": [
        "Correct: The policy is evaluated at the load balancer, upstream of the backend instances.",
        "Wrong: Cloud Armor is a cloud-side control and requires nothing to be installed in browsers.",
        "Wrong: Backend-side filtering would mean the malicious request already reached the application.",
        "Wrong: Requests are evaluated before forwarding, not after a response exists."
      ],
      "source": "https://cloud.google.com/firewall/docs"
    }
  ],
  "GCP-PCS-d2s2": [
    {
      "prompt": "A network engineer at a fintech company applies a firewall rule expecting it to affect one subnet, but traffic in a second subnet in the same VPC is also matched. Which statement explains the behaviour and the right way to scope the rule?",
      "options": [
        "Firewall rules apply at the VPC level, so scope the rule with targets such as network tags or service accounts",
        "Firewall rules apply per subnet, and the second subnet was accidentally included in the source range",
        "Firewall rules apply per project, so only splitting the VPC across projects will separate them",
        "Firewall rules apply per VM, and the match means the two VMs share an image"
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Firewall rules control ingress and egress at the VPC level, so matching is expected across subnets; network tags and service accounts are the lesson's mechanism for narrowing a rule to the intended workloads.",
      "optionReasons": [
        "Correct: Rules are VPC-wide, and tags or service accounts are how they are targeted narrowly.",
        "Wrong: The behaviour comes from VPC-wide evaluation, not from an accidental source range.",
        "Wrong: Rules are enforced within the VPC rather than by project boundaries alone.",
        "Wrong: VM image similarity plays no part in which firewall rules match traffic."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "A credential stolen from a developer is used to call the BigQuery API directly from outside the company's networks and copy a dataset. The team had layered firewall rules on every subnet. Which statement explains why the firewalls did not stop it?",
      "options": [
        "Firewall rules cannot inspect HTTPS traffic, so any API call is invisible to them",
        "A service perimeter around the managed services controls which service endpoints credentials can reach, independently of network paths",
        "Firewall rules are only enforced for traffic entering through a load balancer",
        "The rules expired, because VPC firewall rules have a maximum lifetime of one year"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "VPC Service Controls create service perimeters around Google Cloud services to help prevent data exfiltration, and they evaluate service access rather than network packets, which is why a perimeter is the control that answers this case.",
      "optionReasons": [
        "Correct: A service perimeter restricts access to service endpoints regardless of where the call originates.",
        "Wrong: Firewall rules do apply to traffic regardless of encryption, but they do not govern API authorization.",
        "Wrong: Firewall rules are enforced on VPC traffic paths whether or not a load balancer is involved.",
        "Wrong: VPC firewall rules do not expire after a fixed period."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "An autoscaling web tier gains and loses instances constantly, so source IP addresses change hourly and firewall rules keyed to addresses keep going stale. Which target keeps the rule correct as instances churn?",
      "options": [
        "The network tag or service account attached to the instances, which the rule references instead of addresses",
        "The ephemeral IP address recorded when the rule was created, which updates automatically",
        "The project ID of the instances, which is unique and never changes for the life of the project",
        "The subnet's CIDR range, which is broad enough to cover every future instance"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Firewall rules should follow least privilege and be tagged, and network tags and service accounts can be used in rules, so targeting the workload's label keeps the rule correct while addresses change.",
      "optionReasons": [
        "Correct: Tags and service accounts identify the workload independently of its current addresses.",
        "Wrong: An address captured at rule creation does not follow new instances as they appear.",
        "Wrong: A project ID is not a valid firewall target and would match everything in the project anyway.",
        "Wrong: Widening to the whole subnet abandons least privilege and matches unrelated workloads."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "After a web server was compromised at a retail company, the response team wants to make sure it could have reached only the application tier on its one required port and nothing else on the internet or the database subnet. Which rule direction addresses that?",
      "options": [
        "An ingress rule on the database subnet allowing the application tier, with no change to outbound traffic",
        "An egress rule on the web tier limiting permitted destinations and ports, complementing the ingress rules already in place",
        "A VPC peering connection, which blocks traffic that the rules would otherwise permit",
        "A Shared VPC arrangement, which gives the network team a single place to deny the traffic"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Firewall rules control ingress and egress at the VPC level, so containing a compromised host's outbound reach requires an egress rule; ingress rules alone leave the host free to call out.",
      "optionReasons": [
        "Correct: An egress rule constrains what the compromised host can reach outward, which is the gap.",
        "Wrong: An ingress rule on the database protects inbound paths but does not stop the host calling out.",
        "Wrong: Peering connects networks privately and does not restrict traffic within a VPC.",
        "Wrong: Shared VPC centralizes administration; it does not itself deny any connection."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "Two application teams at a logistics firm want their VPCs to talk privately, and one engineer worries that the traffic will cross the public internet because the networks are separate. Which statement is accurate?",
      "options": [
        "VPC peering connects the two VPC networks privately, so traffic between them does not travel over the public internet",
        "VPC peering requires a public endpoint on each side, so the traffic is public but encrypted",
        "The teams must merge into a single VPC, because separate networks can only communicate publicly",
        "Peering only carries management traffic; application traffic must use a VPN for privacy"
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "VPC peering connects separate VPC networks privately, which is exactly the arrangement the teams are asking about; the alternative offered, Shared VPC, serves a different purpose of one network shared across projects.",
      "optionReasons": [
        "Correct: Peering provides private connectivity between the two VPC networks.",
        "Wrong: No public endpoint is required; the connection stays private between the networks.",
        "Wrong: Merging is unnecessary because peering exists to join separate networks privately.",
        "Wrong: Peering carries application traffic as well; it is not limited to management."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "A platform team argues that because it has deployed a service perimeter around its data services, it can remove its VPC firewall rules to simplify operations. Which statement corrects this?",
      "options": [
        "The team is right: a service perimeter replaces firewall rules because both inspect the same traffic",
        "The team is right: perimeters make network segmentation unnecessary for every workload",
        "The team is wrong only about cost; perimeters and firewall rules perform the same control twice",
        "The team is wrong: perimeters govern access to service endpoints while firewalls govern network paths, so both belong in a layered design"
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Service perimeters help prevent data exfiltration at the service level while firewall rules control ingress and egress in the network, and segmentation supports defense in depth rather than offering a single control to rely on.",
      "optionReasons": [
        "Correct: The two controls operate at different layers, so removing firewalls would leave network paths ungoverned.",
        "Wrong: The perimeter and firewall do not inspect the same traffic; they evaluate different things.",
        "Wrong: The claim is wrong on substance, not merely on cost.",
        "Wrong: Defense in depth means keeping both layers rather than treating them as interchangeable."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "A partner company proposes VPC peering between two networks, but the connection cannot be established because both sides use the same private address range. Which requirement for peering has been violated?",
      "options": [
        "The IAM design, because neither side has granted the other network user permissions",
        "The routing design, because peering requires non-overlapping address ranges between the networks",
        "The tagging standard, because peered networks must share a common network tag",
        "The Shared VPC host project, because peering can only connect service projects to a host"
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Peering and Shared VPC both require careful IAM and routing design, and non-overlapping address ranges are the routing precondition that lets each side route traffic to the other unambiguously.",
      "optionReasons": [
        "Correct: Overlapping ranges break the routing design that peering depends on.",
        "Wrong: IAM governs who may create the connection, and it is not what blocks this one.",
        "Wrong: Network tags label firewall targets and are irrelevant to whether peering can form.",
        "Wrong: Shared VPC is a different arrangement and is not a prerequisite for peering."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    },
    {
      "prompt": "A software-as-a-service company hosts several customers' workloads and needs assurance that a compromise inside one customer's environment cannot reach another customer's data. Which segmentation design fits?",
      "options": [
        "All customers in one VPC with a firewall rule that allows traffic on the shared application port",
        "Separate network boundaries per customer with least-privilege rules controlling what crosses between them",
        "A single shared subnet with customer names recorded in firewall rule descriptions",
        "No segmentation, because customer isolation is handled entirely by IAM roles"
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Network isolation separates components into isolated zones and firewall rules control what may cross each boundary, which is what keeps one customer's compromise contained.",
      "optionReasons": [
        "Correct: Isolated boundaries plus least-privilege rules keep a compromise inside one customer's environment.",
        "Wrong: One VPC and a shared port allow rule leaves lateral movement between customers open.",
        "Wrong: Rule descriptions are documentation and enforce nothing at all.",
        "Wrong: IAM governs identities, not the network paths a compromised workload can take."
      ],
      "source": "https://cloud.google.com/vpc/docs"
    }
  ]
};
