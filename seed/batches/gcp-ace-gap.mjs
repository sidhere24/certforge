// Original scenario items for five GCP-ACE lessons, written from the
// published lesson content in seed/courses/gcp-ace.json. No item reproduces
// an existing lesson or bank question. Shape: prompt, options[4], correct (0-3),
// difficulty 2-3, explanation, optionReasons[4] ("Correct:"/"Wrong:" prefixes
// are stripped at seed time), source (lesson doc_url verbatim).
export const BATCH = {
  "GCP-ACE-d4s2": [
    {
      "prompt": "A new hire asks to use a service account for day-to-day console work so they have broad access. How should service accounts be used in IAM policies?",
      "options": [
        "As workload identities granted the minimum permissions needed for the task, not as personal identities for staff.",
        "As personal identities for every employee, with broad roles for convenience.",
        "Only as Google-managed identities created by Cloud services.",
        "Only with long-lived JSON keys so access never expires."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Service accounts are identities for workloads and are used in IAM policies with minimum permissions (least privilege). Keys should be avoided in favor of impersonation and federation.",
      "optionReasons": [
        "Correct: service accounts are workload identities given least-privilege IAM permissions, not personal staff identities.",
        "Wrong: service accounts are not personal identities for day-to-day staff use.",
        "Wrong: Google-managed accounts exist, but service accounts are also user-managed workload identities.",
        "Wrong: long-lived keys increase exposure and should be avoided."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A Cloud Run revision must call BigQuery as a defined service identity without storing keys on the revision. How is that done?",
      "options": [
        "Give the revision owner a user account to log in with.",
        "Attach a service account to the Cloud Run revision so the container runs as that identity.",
        "Embed a service account key in the image and rotate it weekly.",
        "Call BigQuery through a public endpoint without authentication."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Service accounts can be attached to resources such as VMs and Cloud Run. Attaching one lets the workload call APIs as a defined Google identity without keys on disk.",
      "optionReasons": [
        "Wrong: user accounts are not how a workload runs as a defined service identity.",
        "Correct: attaching a service account to the revision lets it act as that identity with no key on disk.",
        "Wrong: embedded keys are exactly what the guidance says to avoid.",
        "Wrong: BigQuery calls require authentication."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A pipeline needs ten minutes of access to Cloud Storage and wants to avoid long-lived JSON keys. What should it use?",
      "options": [
        "One service account key shared by every pipeline run.",
        "A personal user account for the pipeline.",
        "Short-lived credentials such as access tokens, ID tokens or JWTs, which reduce key exposure.",
        "IAM policies alone, without any credentials."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Short-lived credentials - access tokens, ID tokens, JWTs - reduce key exposure compared with long-lived service account keys.",
      "optionReasons": [
        "Wrong: shared long-lived keys are the exposure the guidance warns about.",
        "Wrong: pipelines should not run as personal user accounts.",
        "Correct: short-lived credentials reduce key exposure.",
        "Wrong: IAM policies authorize; they do not authenticate the pipeline itself."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "Jobs running on another cloud platform must call BigQuery using a Google service identity, without copying keys into that environment. What is the right mechanism?",
      "options": [
        "Create Google accounts for every operator on the other platform.",
        "Store service account keys in the other platform's secret store.",
        "Give the other platform's identities Owner access to the project.",
        "Workload Identity Federation, which lets external identities impersonate service accounts without keys."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Workload Identity Federation lets external workforce or workload identities access Google Cloud resources without managing service account keys.",
      "optionReasons": [
        "Wrong: creating Google accounts defeats the purpose of federation.",
        "Wrong: storing keys is the risky practice federation replaces.",
        "Wrong: Owner access is wildly over-privileged and is not federation.",
        "Correct: federation lets external identities impersonate service accounts without keys."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "The team creates service accounts for its own workloads; Google Cloud also creates identities such as the one Cloud Datastream uses. How do these differ?",
      "options": [
        "Team-created accounts are user-managed service accounts; Google-created ones for its services are Google-managed service accounts.",
        "Both are Google-managed because they run on Google Cloud.",
        "Team-created accounts are Google-managed; Google's own accounts are user-managed.",
        "Only Google-managed accounts can be used in IAM policies."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Service accounts can be user-managed or Google-managed. Google-managed service accounts are created by Google Cloud to run its own services.",
      "optionReasons": [
        "Correct: user-managed accounts are created by the organization; Google-managed accounts are created by Google Cloud for its services.",
        "Wrong: accounts created by the team are user-managed, not Google-managed.",
        "Wrong: this swaps the two categories.",
        "Wrong: both types can be used with IAM policies."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A support engineer must run a one-off job as the production service identity, with no standing key. What does service account impersonation allow, and what controls it?",
      "options": [
        "Any user can impersonate any service account by default.",
        "One identity to act as another, for short-lived, action-scoped access, where the caller needs permission to impersonate (for example the Service Account Token Creator role).",
        "Permanent elevation of the engineer's account to production rights.",
        "The service account to impersonate any user in the organization."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Service account impersonation lets one identity act as another. It is short-lived and tied to the action rather than a standing key, and impersonation requires the appropriate permission such as iam.serviceAccounts.actAs.",
      "optionReasons": [
        "Wrong: impersonation is not open to any user by default; it requires permission.",
        "Correct: impersonation is short-lived, action-scoped acting-as, gated by permission such as iam.serviceAccounts.actAs.",
        "Wrong: standing permanent elevation is exactly what impersonation avoids.",
        "Wrong: impersonation is about acting as service accounts, not service accounts impersonating users."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A security review finds JSON service-account keys in a container image. What is the recommended practice?",
      "options": [
        "Rotate the keys once a year and keep them in the image.",
        "Accept the risk because keys inside the image are hard to reach.",
        "Avoid service account keys in favor of impersonation and short-lived credentials or federation.",
        "Replace every service account with a user account."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Service account keys should be avoided in favor of impersonation and federation. Short-lived credentials such as access tokens, ID tokens and JWTs reduce key exposure.",
      "optionReasons": [
        "Wrong: annual rotation does not remove the risk of a key embedded in an image.",
        "Wrong: keys in images are a theft risk and should not be accepted.",
        "Correct: keys should be avoided; use impersonation, short-lived credentials or federation instead.",
        "Wrong: user accounts are not a substitute for workload service accounts."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
    {
      "prompt": "A GKE pod must write to BigQuery without an embedded service account key or long-lived secret. Which mechanism provides the pod's identity?",
      "options": [
        "A JSON key mounted from the image.",
        "A personal user account for the developer.",
        "Workload Identity, which lets the GKE workload use a service account identity.",
        "Making the cluster publicly accessible so authentication is unnecessary."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A Google Cloud service account can be used with a GKE application via Workload Identity, giving the pod a Google identity without embedded keys.",
      "optionReasons": [
        "Wrong: embedded JSON keys are the practice to avoid.",
        "Wrong: personal user accounts do not identify a pod workload.",
        "Correct: Workload Identity gives the GKE pod a service account identity without keys.",
        "Wrong: public access removes security rather than providing identity."
      ],
      "source": "https://cloud.google.com/iam/docs/service-accounts"
    },
  ],
  "GCP-ACE-d2s2": [
    {
      "prompt": "Website assets are accessed many times a day and must be served immediately. Which Cloud Storage class fits active, frequently accessed data?",
      "options": [
        "Archive, because it is the cheapest option.",
        "Coldline, because it is rarely accessed.",
        "Standard, for data accessed frequently.",
        "Nearline, because it is accessed less than once a month."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cloud Storage classes include Standard, Nearline, Coldline and Archive, with lifecycle transitions between them. Standard is for frequently accessed (hot) data; colder classes suit progressively rarer access.",
      "optionReasons": [
        "Wrong: Archive is for data accessed less than once a year, not hot website assets.",
        "Wrong: Coldline is for data accessed less than once a quarter.",
        "Correct: Standard suits frequently accessed, immediately served data.",
        "Wrong: Nearline targets data accessed less than once a month."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "A team must store unstructured backup files as objects, not as a file share or block store. Which product is object storage?",
      "options": [
        "Filestore, because it provides managed NFS.",
        "NetApp Volumes, because it provides enterprise file storage.",
        "Google Cloud Managed Lustre, because it is a high-performance file system.",
        "Cloud Storage, which is object storage for unstructured data such as backup files."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Cloud Storage is object storage. Filestore provides managed NFS, NetApp Volumes provides enterprise file storage, and Google Cloud Managed Lustre is a high-performance file system.",
      "optionReasons": [
        "Wrong: Filestore is file storage via NFS, not object storage.",
        "Wrong: NetApp Volumes is enterprise file storage.",
        "Wrong: Managed Lustre is a file system product, not object storage.",
        "Correct: Cloud Storage is the object storage product."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "A high-performance computing workload needs a managed parallel file system without running its own servers. Which storage product fits?",
      "options": [
        "Google Cloud Managed Lustre.",
        "Filestore, because it provides managed NFS.",
        "Cloud Storage, because it stores everything.",
        "NetApp Volumes, because it provides enterprise file storage."
      ],
      "correct": 0,
      "difficulty": 3,
      "explanation": "Google Cloud Managed Lustre provides managed high-performance file systems. Filestore is managed NFS, NetApp Volumes is enterprise file storage, and Cloud Storage is object storage.",
      "optionReasons": [
        "Correct: Managed Lustre is the managed parallel file system product.",
        "Wrong: Filestore provides managed NFS file shares, not a parallel file system.",
        "Wrong: Cloud Storage is object storage, not a file system for compute workloads.",
        "Wrong: NetApp Volumes provides enterprise file storage, not a Lustre file system."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "Every night, terabytes of archives must move from on-premises to Cloud Storage, with integrity checks, managed by the service rather than a custom script. Which service fits?",
      "options": [
        "The gcloud CLI upload for each file by hand.",
        "Storage Transfer Service, which manages background transfers with checksums.",
        "Pub/Sub, because it moves data between systems.",
        "BigQuery load jobs, because they ingest data."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Storage Transfer Service moves data into Cloud Storage in the background with verifiable integrity. CLI upload is manual, Pub/Sub is messaging, and BigQuery load jobs ingest into BigQuery rather than Cloud Storage.",
      "optionReasons": [
        "Wrong: CLI upload is manual and not a managed recurring transfer.",
        "Correct: Storage Transfer Service manages background transfers with checksum-based verification.",
        "Wrong: Pub/Sub is a messaging service, not a bulk transfer tool.",
        "Wrong: BigQuery load jobs ingest into BigQuery, not Cloud Storage."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "A pipeline must enrich streams of events in real time as they arrive. Which data product is built for stream processing?",
      "options": [
        "Bigtable, which stores wide-column data.",
        "BigQuery, which is serverless analytics.",
        "Dataflow, which processes streaming and batch data.",
        "Pub/Sub, which only transports messages."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Dataflow is the serverless stream and batch processing product. BigQuery is analytics, Bigtable is wide-column storage, and Pub/Sub transports messages.",
      "optionReasons": [
        "Wrong: Bigtable is storage for wide-column data, not a stream processor.",
        "Wrong: BigQuery analyzes stored data rather than processing event streams in real time.",
        "Correct: Dataflow is the stream (and batch) processing product.",
        "Wrong: Pub/Sub transports messages; it does not enrich them."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "Two services must communicate without the caller waiting, so events are queued and delivered asynchronously. Which product fits?",
      "options": [
        "Cloud SQL, because it stores relational data.",
        "Memorystore, because it is in-memory.",
        "Filestore, because it provides file shares.",
        "Pub/Sub, which provides asynchronous messaging between services."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Pub/Sub is the messaging service for asynchronous, decoupled communication between services. The other options are storage products.",
      "optionReasons": [
        "Wrong: Cloud SQL is a relational database.",
        "Wrong: Memorystore is an in-memory data store.",
        "Wrong: Filestore is managed NFS file storage.",
        "Correct: Pub/Sub is the asynchronous messaging product."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "An existing application writes to Kafka topics, and the team wants a managed service that keeps the Kafka API without running Kafka itself. Which product fits?",
      "options": [
        "Managed Service for Apache Kafka.",
        "Cloud Storage, because it can hold messages.",
        "Pub/Sub, because it is Google Cloud's messaging service.",
        "Memorystore, because it is in-memory."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Managed Service for Apache Kafka lets Kafka-based applications keep using the Kafka API in a managed service. Pub/Sub is Google Cloud's own messaging system, not Kafka-compatible.",
      "optionReasons": [
        "Correct: Managed Service for Apache Kafka preserves the Kafka API under management.",
        "Wrong: Cloud Storage stores objects, not Kafka topics.",
        "Wrong: Pub/Sub is Google Cloud's messaging system, not Kafka-compatible.",
        "Wrong: Memorystore is in-memory caching, not Kafka."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
    {
      "prompt": "One logical database must serve reads and writes across continents with strong consistency and no manual sharding. Which product fits?",
      "options": [
        "Cloud SQL, which is relational but regional.",
        "Spanner, which is globally distributed and strongly consistent.",
        "Firestore, which is a document database.",
        "Bigtable, which is wide-column."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Spanner provides globally distributed, strongly consistent relational storage. Cloud SQL and AlloyDB are relational but not globally distributed in the same way; Firestore is document; Bigtable is wide-column.",
      "optionReasons": [
        "Wrong: Cloud SQL is relational but not the globally distributed option.",
        "Correct: Spanner delivers global distribution with strong consistency.",
        "Wrong: Firestore stores document data.",
        "Wrong: Bigtable is a wide-column store."
      ],
      "source": "https://cloud.google.com/storage/docs"
    },
  ],
  "GCP-ACE-d3s4": [
    {
      "prompt": "A security analyst needs to see which IP addresses the VMs talked to and how much traffic flowed. Which logs capture network data?",
      "options": [
        "VPC Flow Logs and firewall logs.",
        "Admin Activity audit logs.",
        "Data Access audit logs.",
        "System Event audit logs."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "VPC Flow Logs and firewall logs capture network data. Audit logs include Admin Activity (control-plane changes), Data Access and System Event logs.",
      "optionReasons": [
        "Correct: VPC Flow Logs and firewall logs are the network-data logs.",
        "Wrong: Admin Activity logs record control-plane changes to resources.",
        "Wrong: Data Access logs record who read or modified data.",
        "Wrong: System Event logs record infrastructure events, not traffic flows."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "A team wants to see the status of the Google Cloud services they actually use, personalized to their project, rather than a general status page. What provides this?",
      "options": [
        "Cloud Monitoring dashboards.",
        "Personalized Service Health, which shows Google Cloud service status relevant to your usage.",
        "Cloud Logging log buckets.",
        "Cloud Trace."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Personalized Service Health shows Google Cloud service status for the services you use. Dashboards chart metrics, log buckets store logs, and Trace analyzes latency.",
      "optionReasons": [
        "Wrong: dashboards chart metrics you define; they are not the personalized service status view.",
        "Correct: Personalized Service Health shows Google Cloud service status for your used services.",
        "Wrong: log buckets store retained logs.",
        "Wrong: Trace breaks down application latency."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "A service is slow and the team wants to know which parts of its code consume CPU and allocate memory, continuously in production. Which diagnostic tool fits?",
      "options": [
        "Cloud Trace, which traces latency across services.",
        "Query Insights, which investigates database queries.",
        "Cloud Profiler, which profiles application CPU and memory use.",
        "Index Advisor, which recommends indexes."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Diagnostic tools include Cloud Trace, Cloud Profiler, Query Insights and Index Advisor. Cloud Profiler is the continuous application CPU and memory profiling tool.",
      "optionReasons": [
        "Wrong: Trace measures distributed latency, not application resource consumption.",
        "Wrong: Query Insights focuses on database query performance.",
        "Correct: Cloud Profiler continuously profiles CPU and memory in the application.",
        "Wrong: Index Advisor recommends indexes, not code-level resource use."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "Database queries are slow and the team wants to identify problem queries and get recommendations for missing indexes. Which tools fit?",
      "options": [
        "Cloud Monitoring alerts only.",
        "Cloud Logging error entries only.",
        "Cloud Trace only.",
        "Query Insights to investigate query performance and Index Advisor for index recommendations."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Query Insights and Index Advisor are diagnostic tools for database performance and index recommendations. Alerts, logs and trace answer different questions.",
      "optionReasons": [
        "Wrong: alerts notify on metric thresholds; they do not diagnose queries.",
        "Wrong: Logging records events, not query plans.",
        "Wrong: Trace follows request latency across services.",
        "Correct: Query Insights investigates queries and Index Advisor recommends indexes."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "A support engineer must search and filter production log entries for a specific error code. Which tool is used?",
      "options": [
        "Cloud Logging, where logs can be viewed and filtered.",
        "Cloud Monitoring, which charts metrics.",
        "Cloud Asset Inventory, which lists resources.",
        "BigQuery billing export, which shows cost rows."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Logs can be viewed and filtered in Cloud Logging. Monitoring charts metrics, Asset Inventory lists resources and IAM state, and billing export covers cost.",
      "optionReasons": [
        "Correct: Cloud Logging is where logs are viewed and filtered.",
        "Wrong: Monitoring charts metrics and alerts; it does not search log entries.",
        "Wrong: Asset Inventory lists resources and IAM state.",
        "Wrong: Billing export covers usage and cost rows."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "During an incident, an engineer wants to ask plain-language questions about the resources actually deployed and get an analysis instead of opening many dashboards. Which capability supports that?",
      "options": [
        "Log filters that match text in entries.",
        "Monitoring alerting on metric thresholds.",
        "Gemini Cloud Assist, which analyzes the environment and answers questions about it.",
        "Cloud Asset Inventory export to Pub/Sub."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Gemini Cloud Assist is the AI assistant that analyzes the resources in your environment and answers questions about them in plain language.",
      "optionReasons": [
        "Wrong: log filters narrow entries but perform no analysis.",
        "Wrong: alerting fires on thresholds; it does not answer questions.",
        "Correct: Gemini Cloud Assist analyzes deployed resources and answers plain-language questions.",
        "Wrong: Asset Inventory export moves snapshots; it does not answer questions."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "Where are log entries kept before the team runs analytics or exports them?",
      "options": [
        "Cloud Monitoring metric scopes.",
        "Log buckets, which store logs; log analytics then enables SQL queries over them.",
        "Pub/Sub topics, which only route messages.",
        "Compute Engine disks, which store VM boot data."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "Log buckets store logs; log analytics enables SQL queries over stored logs, and log routers direct logs to destinations.",
      "optionReasons": [
        "Wrong: Monitoring scopes organize metric workspaces, not log storage.",
        "Correct: log buckets retain the logs for analysis and export.",
        "Wrong: Pub/Sub transports messages; it is not log storage.",
        "Wrong: Compute Engine disks are VM storage, not log buckets."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
    {
      "prompt": "An application emits its own business measurements, such as queue depth and cart abandonment, and wants them charted and alerted alongside platform metrics. How are custom metrics ingested into Cloud Monitoring?",
      "options": [
        "Monitoring creates them automatically from every application.",
        "They can be created and ingested from applications or logs.",
        "Only BigQuery can produce custom metrics.",
        "They require a new VM per metric."
      ],
      "correct": 1,
      "difficulty": 3,
      "explanation": "Custom metrics can be created and ingested from applications or logs, and then charted and alerted on alongside platform metrics.",
      "optionReasons": [
        "Wrong: Monitoring does not invent application metrics automatically.",
        "Correct: custom metrics can be created and ingested from applications or logs.",
        "Wrong: BigQuery is an analytics warehouse, not the source of Monitoring metrics.",
        "Wrong: metrics do not require a dedicated VM each."
      ],
      "source": "https://cloud.google.com/monitoring/docs"
    },
  ],
  "GCP-ACE-d1s1": [
    {
      "prompt": "Which ordering matches the Google Cloud resource hierarchy?",
      "options": [
        "Organization, Projects, Folders, Resources.",
        "Organization, Folders, Projects, Resources.",
        "Folders, Organization, Projects, Resources.",
        "Projects, Organization, Folders, Resources."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "The resource hierarchy is Organization -> Folders -> Projects -> Resources. An organization node is created from a Cloud Identity or Google Workspace domain.",
      "optionReasons": [
        "Wrong: folders sit between the organization and projects, not after projects.",
        "Correct: the order is organization, folders, projects, resources.",
        "Wrong: the organization is the top level, not folders.",
        "Wrong: projects are not above the organization."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "Which identifier is auto-generated and used internally by Google Cloud services?",
      "options": [
        "The project number.",
        "The project ID.",
        "The project name.",
        "The folder name."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "The project ID is user-chosen, globally unique, 6-30 lowercase letters/digits/hyphens starting with a letter, and immutable. The project number is auto-generated and used internally.",
      "optionReasons": [
        "Correct: the project number is the auto-generated internal identifier.",
        "Wrong: the project ID is user-chosen and immutable, not auto-generated.",
        "Wrong: the project name is a mutable display label.",
        "Wrong: the folder name is not the project's internal identifier."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "An organization with no directory sync wants to manage its workforce users and groups in Cloud Identity. What does Cloud Identity do?",
      "options": [
        "It only syncs from Active Directory and cannot manage users manually.",
        "It replaces IAM for all access decisions.",
        "It manages users and groups, manually or through automated sync with Google Cloud Directory Sync (GCDS).",
        "It creates service accounts for workloads."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cloud Identity manages users and groups manually or through automated sync with Google Cloud Directory Sync. IAM policies then reference those accounts.",
      "optionReasons": [
        "Wrong: manual management is supported without sync.",
        "Wrong: IAM makes access decisions; Cloud Identity supplies the identities.",
        "Correct: Cloud Identity manages users and groups manually or via GCDS sync.",
        "Wrong: service accounts are workload identities, not Cloud Identity's main purpose."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "Which product provides an isolated private network for cloud resources, with subnets, routes and firewall rules?",
      "options": [
        "Cloud Storage.",
        "BigQuery.",
        "VPC (Virtual Private Cloud).",
        "Cloud Identity."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "Cloud networking foundations include VPC networks, subnets, firewall rules and connectivity options. A VPC is a private virtual network providing controlled connectivity among resources.",
      "optionReasons": [
        "Wrong: Cloud Storage is object storage.",
        "Wrong: BigQuery is an analytics warehouse.",
        "Correct: VPC provides isolated private networking with subnets, routes and firewall rules.",
        "Wrong: Cloud Identity manages identities, not networks."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "A firewall rule allows or denies traffic by matching specified criteria. Which of these is such a criterion?",
      "options": [
        "Source, destination, protocol or port.",
        "The identity of the person who created the rule.",
        "The cost of the VM sending traffic.",
        "The time zone of the project owner."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A Google Cloud firewall rule controls network traffic by allowing or denying traffic that matches specified criteria, such as source, destination, protocol, or port.",
      "optionReasons": [
        "Correct: firewall rules match on source, destination, protocol and port.",
        "Wrong: the rule creator's identity is not a traffic criterion.",
        "Wrong: VM cost is unrelated to firewall matching.",
        "Wrong: time zone is not a firewall criterion."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "Which container defines who is charged for Google Cloud usage and can group one or more projects?",
      "options": [
        "A project.",
        "A billing account.",
        "A folder.",
        "An IAM role."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "A billing account is the top-level container for managing billing and payment information, and it can be associated with one or more projects.",
      "optionReasons": [
        "Wrong: a project uses resources; it does not define who pays.",
        "Correct: the billing account defines who is charged and can contain multiple projects.",
        "Wrong: a folder organizes resources, not payment.",
        "Wrong: an IAM role grants permissions, not billing responsibility."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "A team wants to deploy resources in a geographic location containing multiple data centers, close to users. Which term describes that location?",
      "options": [
        "A zone.",
        "A folder.",
        "A region.",
        "An organization."
      ],
      "correct": 2,
      "difficulty": 2,
      "explanation": "A region is a geographic location containing multiple Google Cloud data centers where you deploy resources to serve users. A zone is an isolated deployment area within a region.",
      "optionReasons": [
        "Wrong: a zone is within a region, not the multi-data-center location itself.",
        "Wrong: a folder is a resource-organization container.",
        "Correct: a region contains multiple data centers in a geographic location.",
        "Wrong: an organization is the top-level policy and billing container."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
    {
      "prompt": "The team wants scheduled snapshots of project resources and their IAM policies for a queryable history. Where can Cloud Asset Inventory export them?",
      "options": [
        "Only to a local workstation.",
        "Only to Cloud Logging.",
        "Only to Compute Engine disks.",
        "To BigQuery or Pub/Sub."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Cloud Asset Inventory tracks GCP resources and IAM policies and can export snapshots to BigQuery or Pub/Sub.",
      "optionReasons": [
        "Wrong: exports go to BigQuery or Pub/Sub, not a local workstation.",
        "Wrong: Cloud Logging retains log entries, not resource and policy snapshots.",
        "Wrong: Compute Engine disks are VM storage, not an export destination.",
        "Correct: Cloud Asset Inventory can export snapshots to BigQuery or Pub/Sub."
      ],
      "source": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
    },
  ],
  "GCP-ACE-d1s2": [
    {
      "prompt": "Finance wants to reduce charges for eligible usage without changing architecture. What helps?",
      "options": [
        "Credits and free tier reduce charges for eligible usage.",
        "Budgets stop spending automatically.",
        "Closing the billing account immediately.",
        "Billing reports visualize past spend."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Credits and free tier reduce charges for eligible usage. Budgets only alert and do not stop spending; closing an account stops billing and may suspend resources.",
      "optionReasons": [
        "Correct: credits and free tier reduce charges for eligible usage.",
        "Wrong: budgets alert but do not stop spending on their own.",
        "Wrong: closing the account stops billing and may suspend resources; it is not a usage discount.",
        "Wrong: reports show what was spent; they do not reduce charges."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "During consolidation, the team learns a project cannot be charged to two accounts at once. How many billing accounts can a project link to?",
      "options": [
        "One; moving to another account is a re-link performed by an administrator.",
        "Two, to cover the transition period.",
        "As many as the project creates.",
        "Up to five, set in Cloud Billing settings."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "A project links to exactly one billing account at a time. Consolidating accounts means re-linking the project under an administrator with permission on both accounts.",
      "optionReasons": [
        "Correct: a project links to a single billing account, and a move is a re-link.",
        "Wrong: a second link is a re-link, not a parallel link to a second account.",
        "Wrong: a project links to exactly one billing account.",
        "Wrong: there is no multi-account allowance; the limit is one account per project."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "Finance wants a single account that issues monthly invoices on negotiated terms. Which billing account type requires credit approval and is billed monthly?",
      "options": [
        "Trial, which grants a fixed credit allowance for a limited period.",
        "Self-serve, which any account can create and pay for with a card.",
        "Prepaid, where the balance is paid down before services are used.",
        "Invoiced, which requires credit approval and is billed monthly."
      ],
      "correct": 3,
      "difficulty": 3,
      "explanation": "Invoiced accounts pass a credit check, are set up by Google, and receive a monthly invoice. Self-serve accounts are paid online by card; trial accounts carry evaluation credit.",
      "optionReasons": [
        "Wrong: a trial account carries evaluation credit, not monthly invoicing.",
        "Wrong: self-serve accounts are paid by card by the account owner.",
        "Wrong: prepaid accounts spend down a paid balance, not an invoice.",
        "Correct: invoiced accounts pass a credit check and receive a monthly invoice."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "An administrator needs to manage a billing account, link projects, edit budgets and pay invoices. Which predefined role grants that authority?",
      "options": [
        "Billing Account Administrator, which manages the account and its linked projects.",
        "Billing Account Viewer, which grants read-only access to cost and usage data.",
        "Billing Account User, which links projects to the account without other rights.",
        "Project Billing Manager, which is scoped to cost data for a single project."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Billing Account Administrator grants full control of a billing account, including linking projects, editing budgets and paying invoices. Viewer is read-only; User and Project Billing Manager are narrower.",
      "optionReasons": [
        "Correct: Billing Account Administrator grants full control of a billing account, including linking projects, editing budgets and paying invoices.",
        "Wrong: the Viewer role is read-only on cost data and changes no settings.",
        "Wrong: Billing Account User links projects but changes no account settings.",
        "Wrong: Project Billing Manager covers one project, not the whole account."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "A project has a quarterly budget and finance wants a warning when spend passes 90 percent of it. What happens when a budget threshold is reached?",
      "options": [
        "The billing account is closed and every linked project stops serving.",
        "Alert notifications are sent to the recipients listed on the budget.",
        "Billable resources are deleted automatically to bring spend down.",
        "Spending is capped at the threshold and further usage is rejected."
      ],
      "correct": 1,
      "difficulty": 2,
      "explanation": "A budget watches actual and forecast spend against thresholds such as 50, 90 or 100 percent and sends notifications when one is crossed. Budgets do not stop spending automatically.",
      "optionReasons": [
        "Wrong: a budget does not close the billing account or take projects offline.",
        "Correct: a budget sends notifications to the budget's recipients when a threshold is crossed.",
        "Wrong: a budget does not delete resources; it only reports on spend.",
        "Wrong: nothing is capped automatically; capping needs separate automation such as Pub/Sub to a Cloud Function."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "Finance wants cost controls that actually stop the meter once spend crosses a hard limit. Which mechanism delivers that?",
      "options": [
        "An auto-stop toggle in the budget configuration panel.",
        "Setting the budget amount to zero.",
        "Pub/Sub notifications from the budget trigger a Cloud Function that disables billing.",
        "Assigning Billing Account Viewer to the project owners."
      ],
      "correct": 2,
      "difficulty": 3,
      "explanation": "Budgets publish notifications to Pub/Sub, and a Cloud Function subscribed to that topic can call the API that disables billing for the project. That is the documented pattern for automatic cost control; a budget alone only alerts.",
      "optionReasons": [
        "Wrong: there is no auto-stop toggle; an alert does not switch billing off.",
        "Wrong: a zero budget alerts constantly and disables no billable service.",
        "Correct: Pub/Sub notifications from the budget can trigger a Cloud Function that disables billing.",
        "Wrong: a Viewer role reads cost data; it does not control spend."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "Finance wants detailed, queryable usage and cost data updated daily, joinable with other business data in SQL. What does the billing export to BigQuery provide?",
      "options": [
        "Real-time resource metrics for every instance and service.",
        "Audit log entries recording every IAM policy change.",
        "Quota increase approvals and the decisions behind them.",
        "Detailed usage and cost data, queryable in SQL alongside your own data."
      ],
      "correct": 3,
      "difficulty": 2,
      "explanation": "Billing export to BigQuery provides detailed, queryable usage and cost data updated daily. Real-time metrics come from Monitoring, audit entries from Logging, and quota decisions from the Quotas page.",
      "optionReasons": [
        "Wrong: real-time resource metrics come from Cloud Monitoring.",
        "Wrong: audit entries come from Cloud Logging and record activity, not spend.",
        "Wrong: quota decisions are recorded on the Quotas page, not in an export.",
        "Correct: the BigQuery billing export writes detailed usage and cost data into a dataset you own."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
    {
      "prompt": "A finance analyst needs a breakdown of last month's spend, sliced by project, service and SKU, from the console rather than a custom query. Which tool produces that view?",
      "options": [
        "Cloud Billing reports, which break spend down by project, service and SKU.",
        "The Cloud Logging explorer, filtering entries by resource type.",
        "Cloud Monitoring dashboards, charting cost metrics over time.",
        "Cloud Asset Inventory, which lists the resources that incurred the cost."
      ],
      "correct": 0,
      "difficulty": 2,
      "explanation": "Cloud Billing reports and cost tables visualize spend by project, service, and SKU. Monitoring charts metrics, Asset Inventory lists resources, and Logging searches entries.",
      "optionReasons": [
        "Correct: the Billing reports page breaks spend down by project, service, and SKU, with filtering and export.",
        "Wrong: Monitoring dashboards chart metrics, not spend by SKU.",
        "Wrong: the Logging explorer searches entries and holds no billing data.",
        "Wrong: Asset Inventory lists resources but does not attribute cost to them."
      ],
      "source": "https://cloud.google.com/billing/docs"
    },
  ],
};
