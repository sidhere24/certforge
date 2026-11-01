export const part2Courses = {
  'az-500-microsoft-azure-security-technologies': {
    file: 'az-500-microsoft-azure-security-technologies.json',
    exam: 'AZ-500',
    slug: 'az-500-microsoft-azure-security-technologies',
    published: 1,
    source: 'authored',
    title: 'AZ-500: Microsoft Azure Security Technologies',
    summary: 'Master Azure identity governance, network security, host protection, storage encryption, Microsoft Defender for Cloud, and Sentinel.',
    description: 'An advanced engineer-level course for Azure Security Technologies. Covers Privileged Identity Management, Conditional Access, Network Security Groups, Azure Firewall, Key Vault, Defender for Cloud, and Sentinel operations.',
    position: 75,
    modules: [
      {
        title: 'Manage Identity and Access (28%)',
        summary: 'Entra ID, Privileged Identity Management (PIM), Conditional Access policies, and app registrations.',
        position: 0,
        lessons: [
          {
            title: 'Microsoft Entra ID Governance, PIM and Conditional Access',
            position: 0,
            overview: 'Configure just-in-time privileged access with Microsoft Entra PIM and implement zero-trust Conditional Access policies.',
            content: `## What this is\nMicrosoft Entra Privileged Identity Management (PIM) provides time-bound, approval-based role activation to mitigate permanent privileged access risks. Conditional Access evaluates real-time signals (user, device, location, risk) to enforce granular access controls.\n\n## What you will be able to do\n- Configure eligible and active role assignments in Microsoft Entra PIM\n- Enforce Multi-Factor Authentication (MFA) and justification on role activation\n- Design Conditional Access policies targeting high-risk sign-ins and non-compliant devices\n- Configure Access Reviews to prevent privilege creep across administrative teams\n\n## Key concepts\n**Just-in-Time (JIT) Activation:** Users are assigned eligible roles rather than permanent active roles. When needed, users activate the role for a maximum configured duration (e.g. 8 hours) after MFA and approval.\n**Conditional Access Session Controls:** Limit session lifetime or restrict downloads when accessing corporate resources from unmanaged devices.`,
            est_minutes: 25,
            tasks: [
              'Configure an eligible assignment for the Security Administrator role in PIM',
              'Set up an Access Review for all Global Administrator accounts',
              'Create a Conditional Access policy requiring Compliant Devices for cloud apps'
            ],
            source_key: 'AZ-500-d1s1',
            questions: [
              {
                prompt: 'An organization wants to ensure that members of the cloud engineering team do not possess standing Contributor permissions on production subscriptions. Instead, engineers must request access that expires after 4 hours and requires managerial approval. Which solution meets these requirements?',
                options: [
                  'Create custom Azure RBAC roles with denial assignments applied at the subscription root.',
                  'Configure Microsoft Entra Privileged Identity Management (PIM) with eligible role assignments, a 4-hour activation limit, and an approval workflow.',
                  'Assign engineers permanent Contributor rights and run daily PowerShell scripts to remove expired access.',
                  'Use Microsoft Entra ID Protection sign-in risk policies to lock accounts after 4 hours of inactivity.'
                ],
                correct: 1,
                difficulty: 2,
                explanation: 'Microsoft Entra PIM allows assigning eligible Azure RBAC roles that require activation, managerial approval, and automatically revoke after the configured duration (4 hours).',
                optionReasons: [
                  'Wrong: Deny assignments block actions permanently, not just-in-time.',
                  'Correct: PIM provides native just-in-time activation with approval workflows and time limits.',
                  'Wrong: Scripted removal is prone to execution failures and leaves permanent standing privileges open.',
                  'Wrong: ID Protection evaluates risk signals; it is not a role-governance tool.'
                ],
                source: 'Microsoft Learn: Manage Azure resources with PIM'
              },
              {
                prompt: 'A security engineer must enforce Multi-Factor Authentication (MFA) exclusively when users access the Azure Portal from outside the corporate headquarters IP range. What is the most secure and maintainable method to achieve this?',
                options: [
                  'Enable per-user legacy MFA for every user account in the Microsoft 365 Admin Center.',
                  'Define a Named Location for the corporate public IP ranges in Entra ID, and create a Conditional Access policy targeting Microsoft Azure Management that requires MFA with the Named Location excluded.',
                  'Configure an Azure Firewall rule that blocks port 443 from non-corporate IP addresses.',
                  'Deploy an on-premises Active Directory Federation Services (AD FS) farm with claim rules.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'Conditional Access policies allow scoping rules to specific cloud apps (Microsoft Azure Management) and applying Named Locations. Excluding the trusted IP location while requiring MFA for all other locations enforces context-aware security.',
                optionReasons: [
                  'Wrong: Legacy per-user MFA applies universally to all logins regardless of location or app.',
                  'Correct: Conditional Access with Named Locations provides granular, context-aware MFA enforcement.',
                  'Wrong: Azure Firewall does not authenticate users to the Azure Portal.',
                  'Wrong: AD FS introduces heavy on-premises dependency and complexity compared to cloud-native Conditional Access.'
                ],
                source: 'Microsoft Learn: Conditional Access locations'
              },
              {
                prompt: 'Which feature in Microsoft Entra ID provides periodic automated reviews of group memberships and application assignments to ensure external guests do not retain unnecessary access?',
                options: [
                  'Entra ID Application Proxy',
                  'Microsoft Entra Access Reviews',
                  'Azure Service Health Alarms',
                  'Azure Monitor Activity Alerts'
                ],
                correct: 1,
                difficulty: 2,
                explanation: 'Microsoft Entra Access Reviews automate recurring attestations where managers or users verify whether guest users still require access to groups, teams, or enterprise applications.',
                optionReasons: [
                  'Wrong: Application Proxy publishes internal web apps to external users.',
                  'Correct: Access Reviews systematically detect and revoke stale guest permissions.',
                  'Wrong: Service Health tracks Azure service outages.',
                  'Wrong: Activity Alerts notify on control plane events, not identity attestations.'
                ],
                source: 'Microsoft Learn: Access reviews overview'
              },
              {
                prompt: 'An enterprise wants to allow an automated CI/CD pipeline hosted in GitHub Actions to deploy resources into Azure without storing long-lived Azure service principal client secrets in GitHub. What should the security engineer configure?',
                options: [
                  'Workload identity federation between the GitHub repository and an Azure Entra ID App Registration using OpenID Connect (OIDC).',
                  'Create an Azure Key Vault in the subscription and store the service principal password in a secret read via curl.',
                  'Deploy a self-hosted GitHub runner inside an Azure Virtual Machine and grant it Global Administrator rights.',
                  'Use a personal access token (PAT) stored as an unencrypted variable in GitHub repository secrets.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Workload identity federation uses OpenID Connect (OIDC) tokens issued by GitHub Actions. Azure trusts the GitHub identity token directly, eliminating the need to store or rotate long-lived secrets.',
                optionReasons: [
                  'Correct: Workload identity federation with OIDC completely removes secret exposure risks.',
                  'Wrong: Storing secrets in Key Vault still requires authenticating to Key Vault with a secret.',
                  'Wrong: Granting Global Admin to a VM violates least privilege and exposes the tenant.',
                  'Wrong: Unencrypted personal access tokens represent a severe credential leakage vulnerability.'
                ],
                source: 'Microsoft Learn: Workload identity federation'
              },
              {
                prompt: 'A security team investigates an alert where a user account attempted sign-ins from two geographically impossible locations within 10 minutes. Which Microsoft Entra feature flags and evaluates this anomalous activity?',
                options: [
                  'Microsoft Entra ID Protection atypical travel risk detection.',
                  'Azure Network Watcher packet capture.',
                  'Microsoft Defender for IoT sensor alerts.',
                  'Azure Resource Graph periodic explorer.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Microsoft Entra ID Protection detects "atypical travel" where consecutive sign-ins occur from different geographic locations within an impossibly short transit window.',
                optionReasons: [
                  'Correct: Atypical travel is an automated user and sign-in risk detection in Entra ID Protection.',
                  'Wrong: Network Watcher captures raw packets on virtual network interfaces.',
                  'Wrong: Defender for IoT monitors operational technology devices.',
                  'Wrong: Resource Graph queries Azure resource properties.'
                ],
                source: 'Microsoft Learn: What is risk in Entra ID Protection'
              }
            ]
          }
        ]
      },
      {
        title: 'Secure Networking and Platform Security (26%)',
        summary: 'Network Security Groups (NSGs), Azure Firewall, Bastion, and Private Endpoints.',
        position: 1,
        lessons: [
          {
            title: 'Virtual Network Security, NSGs and Azure Firewall',
            position: 0,
            overview: 'Design defense-in-depth network architectures using NSGs, ASGs, Azure Firewall Premium, and Private Endpoints.',
            content: `## What this is\nNetwork security in Azure relies on isolation boundaries: Network Security Groups (NSGs) filter layer-4 traffic, while Azure Firewall provides stateful layer-7 threat intelligence and TLS inspection.\n\n## What you will be able to do\n- Group virtual machines into Application Security Groups (ASGs) to simplify NSG rules\n- Deploy Azure Firewall in a hub-and-spoke topology with User Defined Routes (UDRs)\n- Replace public IP access to PaaS databases with Azure Private Endpoints\n- Provide secure administrative access via Azure Bastion without public IPs on VMs\n\n## Key concepts\n**Private Endpoints vs Service Endpoints:** Private Endpoints allocate a private IP from your VNet to a PaaS service via Private Link, preventing data exfiltration across tenants. Service Endpoints keep PaaS public IPs while restricting routing.`,
            est_minutes: 25,
            tasks: [
              'Deploy an Azure Firewall with IDPS in the Hub VNet',
              'Create a route table with 0.0.0.0/0 pointing to Azure Firewall private IP',
              'Create a Private Endpoint for an Azure SQL Database'
            ],
            source_key: 'AZ-500-d2s1',
            questions: [
              {
                prompt: 'A company needs to inspect all outbound internet traffic from virtual machines in spoke VNets using a centralized Azure Firewall in a hub VNet. What routing configuration must be applied to the spoke subnets?',
                options: [
                  'Associate a User Defined Route (UDR) table with a route for 0.0.0.0/0 with the Next Hop set to Virtual Appliance pointing to the Azure Firewall private IP.',
                  'Configure an NSG outbound rule on the spoke subnets with destination Internet and action Redirect to Firewall.',
                  'Attach an Internet Gateway directly to each spoke VNet and enable NAT Gateway peering.',
                  'Configure Azure DNS Private Resolver to redirect all HTTP traffic to the firewall.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'In Azure, forced tunneling is implemented by creating a User Defined Route (UDR) on spoke subnets with address prefix 0.0.0.0/0 and Next Hop type Virtual Appliance set to the Azure Firewall private IP.',
                optionReasons: [
                  'Correct: UDR with 0.0.0.0/0 directed to the firewall private IP forces all outbound internet traffic through inspection.',
                  'Wrong: NSGs filter traffic (allow/deny); they cannot rewrite next-hop routing paths.',
                  'Wrong: Azure VNets do not use AWS-style Internet Gateways.',
                  'Wrong: DNS Private Resolvers translate hostnames; they do not route IP packets.'
                ],
                source: 'Microsoft Learn: Hub-and-spoke network topology in Azure'
              },
              {
                prompt: 'How do Application Security Groups (ASGs) improve security administration compared to standard Network Security Groups (NSGs)?',
                options: [
                  'ASGs allow grouping virtual machine network interfaces by role (e.g., WebServers, DBServers) so NSG rules use natural group names instead of static IP addresses.',
                  'ASGs provide automated layer-7 antivirus scanning on inbound web connections.',
                  'ASGs automatically assign public static IP addresses to all backend database virtual machines.',
                  'ASGs decrypt TLS traffic before forwarding it to the target virtual machine.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Application Security Groups (ASGs) enable configuring network security rules based on workloads (e.g. source: WebServers, destination: DBServers) without maintaining hardcoded IP addresses.',
                optionReasons: [
                  'Correct: ASGs simplify NSG maintenance by abstracting IP addresses into application roles.',
                  'Wrong: ASGs are a layer-4 grouping abstraction; they do not perform antivirus or payload scanning.',
                  'Wrong: ASGs do not provision public IP addresses.',
                  'Wrong: ASGs do not terminate or decrypt TLS connections.'
                ],
                source: 'Microsoft Learn: Application Security Groups'
              },
              {
                prompt: 'An organization requires that developers access Azure virtual machines securely using browser-based SSH and RDP sessions without assigning public IP addresses to the VMs or exposing management ports to the internet. Which service meets this requirement?',
                options: [
                  'Azure Bastion',
                  'Azure Front Door',
                  'Azure Traffic Manager',
                  'Azure ExpressRoute Direct'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Azure Bastion provides fully managed browser-based RDP and SSH access over TLS (port 443) directly into private VMs without exposing public IPs or management ports.',
                optionReasons: [
                  'Correct: Azure Bastion provides secure, private management access over browser TLS.',
                  'Wrong: Front Door is a global web application load balancer and CDN, not an RDP/SSH jump host.',
                  'Wrong: Traffic Manager is a DNS-based traffic load balancer.',
                  'Wrong: ExpressRoute Direct is a physical 100 Gbps private connectivity circuit.'
                ],
                source: 'Microsoft Learn: Azure Bastion overview'
              },
              {
                prompt: 'A security auditor requires that communication between an Azure App Service web application and an Azure SQL Database never leaves the Microsoft backbone network and is unreachable from the public internet. Which feature fulfills this requirement?',
                options: [
                  'Azure Private Endpoint with VNet integration.',
                  'Allow Azure Services checkbox on the Azure SQL firewall.',
                  'Deploying a software VPN server on an EC2 instance in AWS.',
                  'Configuring an Azure DNS alias record pointing to the SQL server.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Combining App Service regional VNet integration with an Azure Private Endpoint assigns the SQL Database a private IP in the VNet, ensuring traffic stays completely private and the public endpoint can be disabled.',
                optionReasons: [
                  'Correct: Private Endpoints map PaaS services directly into private VNet IP address spaces.',
                  'Wrong: The "Allow Azure Services" setting allows any tenant in Azure to reach the database public endpoint if they have credentials.',
                  'Wrong: An AWS VPN routes traffic outside Azure, increasing latency and exposure.',
                  'Wrong: DNS alias records do not alter the underlying network access or public routing.'
                ],
                source: 'Microsoft Learn: What is Azure Private Endpoint?'
              },
              {
                prompt: 'Which Azure Firewall tier is required to perform Transport Layer Security (TLS) inspection and advanced Intrusion Detection and Prevention System (IDPS) signature filtering?',
                options: [
                  'Azure Firewall Premium',
                  'Azure Firewall Basic',
                  'Azure Firewall Standard',
                  'Azure Network Security Group Standard'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Azure Firewall Premium is the tier that includes TLS inspection, IDPS signatures, URL filtering, and web categories.',
                optionReasons: [
                  'Correct: Azure Firewall Premium provides TLS inspection and full IDPS protection.',
                  'Wrong: Basic is designed for SMBs with lower throughput and basic L3-L7 filtering.',
                  'Wrong: Standard includes threat intelligence and L3-L7 rules, but lacks TLS termination/inspection.',
                  'Wrong: Network Security Groups operate at L4 and do not offer IDPS or TLS inspection.'
                ],
                source: 'Microsoft Learn: Azure Firewall features and tiers'
              }
            ]
          }
        ]
      },
      {
        title: 'Secure Compute, Storage and Databases (24%)',
        summary: 'Azure Key Vault, Azure Storage security, disk encryption, and confidential computing.',
        position: 2,
        lessons: [
          {
            title: 'Key Vault, Storage Security and Host Hardening',
            position: 0,
            overview: 'Protect secrets, certificates, and cryptographic keys using Azure Key Vault and secure storage accounts with customer-managed keys (CMK).',
            content: `## What this is\nAzure Key Vault safeguards cryptographic keys, secrets (passwords/connection strings), and TLS certificates in hardware security modules (HSMs). Storage and compute services integrate with Key Vault for customer-managed encryption.\n\n## What you will be able to do\n- Configure Azure Key Vault access policies and Azure RBAC permission models\n- Enable Soft Delete and Purge Protection to prevent accidental or malicious destruction\n- Implement Customer-Managed Keys (CMK) for Azure Disk Encryption and Azure Storage\n- Generate Shared Access Signatures (SAS) with least privilege and short expiration times`,
            est_minutes: 25,
            tasks: [
              'Deploy an Azure Key Vault with RBAC authorization and Purge Protection',
              'Create a Customer-Managed Key (CMK) for storage service encryption',
              'Generate a scoped User Delegation SAS token for blob access'
            ],
            source_key: 'AZ-500-d3s1',
            questions: [
              {
                prompt: 'To protect critical encryption keys stored in Azure Key Vault against accidental or malicious deletion by a compromised administrative account, which two features must be enabled together?',
                options: [
                  'Soft Delete and Purge Protection',
                  'Key Vault Firewall and Private Link',
                  'Azure Backup and Azure Site Recovery',
                  'Diagnostic Logging and Sentinel Streaming'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Soft Delete retains deleted vaults and objects for a retention period (default 90 days), while Purge Protection enforces that deleted items cannot be permanently wiped until that retention period elapses.',
                optionReasons: [
                  'Correct: Soft Delete plus Purge Protection ensures cryptographic assets cannot be irrecoverably destroyed.',
                  'Wrong: Firewalls restrict network access but do not prevent authorized deletion commands.',
                  'Wrong: Backup copies items, but without purge protection, ransomware could delete both.',
                  'Wrong: Logging records events but does not prevent deletion actions.'
                ],
                source: 'Microsoft Learn: Azure Key Vault soft-delete overview'
              },
              {
                prompt: 'An application requires read access to an Azure Storage blob container. To minimize security risk, which type of Shared Access Signature (SAS) should be used?',
                options: [
                  'An Account SAS signed with the storage account master access key valid for 1 year.',
                  'A User Delegation SAS secured by Microsoft Entra credentials with the minimum required permissions and a short expiration window.',
                  'A Service SAS configured with read, write, delete, and list permissions with no start time.',
                  'Public anonymous read access enabled on the blob container.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'A User Delegation SAS is signed with Microsoft Entra ID credentials rather than the storage account key. If compromised, access is constrained by the user Entra permissions and revoked immediately if the Entra account is disabled.',
                optionReasons: [
                  'Wrong: Account SAS signed with master keys grants broad power and cannot be easily revoked without key rotation.',
                  'Correct: User Delegation SAS uses Entra ID authentication and enforces least privilege.',
                  'Wrong: Overly broad permissions and open start times violate security best practices.',
                  'Wrong: Anonymous access exposes corporate data publicly on the internet.'
                ],
                source: 'Microsoft Learn: Create a user delegation SAS'
              },
              {
                prompt: 'What is the recommended permission model for managing access to keys, secrets, and certificates within Azure Key Vault in modern enterprise environments?',
                options: [
                  'Azure role-based access control (Azure RBAC) permission model.',
                  'Vault access policies with broad Get, List, Set permissions.',
                  'Sharing the Key Vault subscription contributor password among team members.',
                  'Disabling all authentication and placing Key Vault inside an isolated subnet.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Azure RBAC is the recommended model for Key Vault because it provides unified role management (e.g. Key Vault Secrets Officer, Key Vault Crypto User) consistent with Azure resource governance.',
                optionReasons: [
                  'Correct: Azure RBAC provides granular, centralized access control across scopes.',
                  'Wrong: Vault access policies are legacy and do not integrate cleanly with Azure role management.',
                  'Wrong: Sharing credentials violates accountability and identity best practices.',
                  'Wrong: Key Vault requires identity authentication; it cannot function with authentication disabled.'
                ],
                source: 'Microsoft Learn: Key Vault Azure RBAC guide'
              },
              {
                prompt: 'Which Azure technology provides hardware-enforced protection of data in use by isolating memory pages in secure enclaves while code is executing?',
                options: [
                  'Azure Confidential Computing using hardware enclaves (Intel SGX / AMD SEV-SNP).',
                  'Azure Disk Encryption (ADE) using BitLocker.',
                  'Transparent Data Encryption (TDE) for Azure SQL.',
                  'Storage Service Encryption (SSE) at rest.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Azure Confidential Computing protects data in use by performing computations inside hardware-rooted Trusted Execution Environments (TEEs), preventing hypervisor or cloud operator access to memory.',
                optionReasons: [
                  'Correct: Confidential computing protects data in memory while it is being actively processed.',
                  'Wrong: BitLocker ADE protects data at rest on virtual disks.',
                  'Wrong: TDE encrypts database files and backups at rest.',
                  'Wrong: SSE encrypts storage blocks at rest in physical media.'
                ],
                source: 'Microsoft Learn: Azure Confidential Computing overview'
              },
              {
                prompt: 'A compliance policy requires that all Azure Storage accounts use Customer-Managed Keys (CMK) stored in Azure Key Vault. What identity mechanism allows the storage account to access the key in the Key Vault?',
                options: [
                  'A system-assigned or user-assigned Managed Identity enabled on the Storage Account with Key Vault Crypto Service Encryption User permissions.',
                  'Hardcoding the Key Vault master administrator username and password in the storage connection string.',
                  'Creating an unauthenticated public webhook between Key Vault and the storage account.',
                  'Configuring an Azure Active Directory domain controller inside the storage account.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Managed Identities allow Azure Storage to authenticate directly and securely to Azure Key Vault without storing credentials in code or configuration files.',
                optionReasons: [
                  'Correct: Managed Identities eliminate credential management by having Azure automatically handle authentication tokens.',
                  'Wrong: Storage accounts do not use connection strings with Key Vault passwords.',
                  'Wrong: Unauthenticated webhooks represent a severe security vulnerability.',
                  'Wrong: Domain controllers are not deployed inside storage accounts.'
                ],
                source: 'Microsoft Learn: Customer-managed keys for Azure Storage'
              }
            ]
          }
        ]
      },
      {
        title: 'Manage Security Operations (22%)',
        summary: 'Microsoft Defender for Cloud, Microsoft Sentinel (SIEM/SOAR), and incident investigation.',
        position: 3,
        lessons: [
          {
            title: 'Microsoft Defender for Cloud and Microsoft Sentinel',
            position: 0,
            overview: 'Operate security posture management (CSPM), workload protection (CWPP), and automated threat response with Microsoft Sentinel.',
            content: `## What this is\nMicrosoft Defender for Cloud provides Cloud Security Posture Management (CSPM) via Secure Score and Cloud Workload Protection (CWPP). Microsoft Sentinel is a cloud-native SIEM and SOAR solution for threat detection, hunting, and automated playbook response.\n\n## What you will be able to do\n- Assess and improve organizational Secure Score in Defender for Cloud\n- Configure Defender for Servers and Defender for Storage threat alerts\n- Ingest logs into Microsoft Sentinel using native connectors and AMA agents\n- Create analytic rules with Kusto Query Language (KQL) and automate responses with Logic Apps`,
            est_minutes: 25,
            tasks: [
              'Connect Azure Activity and Entra ID sign-in logs to Microsoft Sentinel',
              'Create a Sentinel Analytics rule detecting suspicious PowerShell commands',
              'Configure an automated response playbook using Azure Logic Apps'
            ],
            source_key: 'AZ-500-d4s1',
            questions: [
              {
                prompt: 'A security operations team wants to automate the remediation of high-severity alerts detected by Microsoft Sentinel, such as immediately revoking user sessions in Entra ID. Which service is used to build Sentinel automation playbooks?',
                options: [
                  'Azure Logic Apps',
                  'Azure Automation PowerShell Runbooks (classic)',
                  'Azure App Configuration Stores',
                  'Microsoft Power BI Dashboards'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Microsoft Sentinel SOAR (Security Orchestration, Automation, and Response) playbooks are powered by Azure Logic Apps, which provide prebuilt connectors to Microsoft Entra, Defender, and third-party tools.',
                optionReasons: [
                  'Correct: Azure Logic Apps provides native automated incident response workflows for Sentinel.',
                  'Wrong: Classic runbooks lack native graphical SOAR trigger integration compared to Logic Apps.',
                  'Wrong: App Configuration stores application settings, not security automation workflows.',
                  'Wrong: Power BI is for reporting and visualization, not executing remediation actions.'
                ],
                source: 'Microsoft Learn: Automate threat response with Microsoft Sentinel'
              },
              {
                prompt: 'In Microsoft Defender for Cloud, what metric evaluates an organization security posture across all evaluated cloud resources and provides prioritized remediation recommendations?',
                options: [
                  'Secure Score',
                  'CVSS Score',
                  'MTBF (Mean Time Between Failures)',
                  'DDoS Packet Drops Ratio'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'Secure Score is the central security posture metric in Defender for Cloud. Remediating identified security recommendations increases the score and reduces attack surface.',
                optionReasons: [
                  'Correct: Secure Score quantifies overall security posture and guides remediation.',
                  'Wrong: CVSS measures individual software vulnerability severity.',
                  'Wrong: MTBF measures reliability and hardware uptime.',
                  'Wrong: DDoS packet drop ratio measures scrubbing appliance performance.'
                ],
                source: 'Microsoft Learn: Secure score in Microsoft Defender for Cloud'
              },
              {
                prompt: 'Which query language is used by security analysts in Microsoft Sentinel and Azure Monitor Log Analytics to inspect logs and write incident detection rules?',
                options: [
                  'Kusto Query Language (KQL)',
                  'Transact-SQL (T-SQL)',
                  'GraphQL',
                  'PromQL'
                ],
                correct: 0,
                difficulty: 1,
                explanation: 'Kusto Query Language (KQL) is the query language used across Azure Monitor, Log Analytics, Microsoft Sentinel, and Defender for Cloud.',
                optionReasons: [
                  'Correct: KQL is the standard, high-performance query language for Azure telemetry and security logs.',
                  'Wrong: T-SQL is used for relational databases like SQL Server.',
                  'Wrong: GraphQL is an API query language for web clients.',
                  'Wrong: PromQL is used for Prometheus metrics.'
                ],
                source: 'Microsoft Learn: Kusto Query Language overview'
              },
              {
                prompt: 'To ingest security event logs and system telemetry from hybrid on-premises Windows servers into Microsoft Sentinel, which agent should be deployed?',
                options: [
                  'Azure Monitor Agent (AMA) connected via Azure Arc.',
                  'Legacy Log Analytics MMA agent without gateway connectivity.',
                  'Azure Network Watcher extension only.',
                  'Remote Desktop Services client extension.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'The Azure Monitor Agent (AMA) combined with Azure Arc is the modern, supported standard for streaming logs from non-Azure and hybrid servers into Log Analytics and Microsoft Sentinel.',
                optionReasons: [
                  'Correct: AMA with Azure Arc is Microsoft current standard for multi-cloud and on-premises server log collection.',
                  'Wrong: The legacy MMA agent has been retired and is no longer recommended.',
                  'Wrong: Network Watcher captures network traffic on Azure VNets, not server event logs.',
                  'Wrong: The RDS client extension is for user remote desktop sessions.'
                ],
                source: 'Microsoft Learn: Azure Monitor Agent overview'
              },
              {
                prompt: 'An organization enables Microsoft Defender for Storage. Which type of threat does this service detect using built-in behavioral analytics?',
                options: [
                  'Anomalous access patterns, suspicious data exfiltration, and uploads of malware payloads.',
                  'Slow database query execution plans in Azure SQL.',
                  'Overprovisioned virtual machine memory allocations.',
                  'DNS resolution latency spikes on public root servers.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Defender for Storage monitors blob, file, and data lake storage for anomalous activities such as unusual access locations, massive data downloads (exfiltration), and uploads of known malware hashes.',
                optionReasons: [
                  'Correct: Defender for Storage identifies threats targeting storage data layers.',
                  'Wrong: Query execution plans are monitored by Azure SQL Database Advisor.',
                  'Wrong: VM memory optimization is handled by Azure Advisor Cost recommendations.',
                  'Wrong: Public root DNS latency is external to Azure storage accounts.'
                ],
                source: 'Microsoft Learn: Microsoft Defender for Storage'
              }
            ]
          }
        ]
      }
    ]
  }
};
