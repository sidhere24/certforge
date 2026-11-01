import fs from 'node:fs';
import path from 'node:path';

// Definition of the 7 courses content
export const courseData = {
  'aws-advanced-networking-specialty': {
    file: 'aws-advanced-networking-specialty.json',
    exam: 'AWS-ANS',
    slug: 'aws-advanced-networking-specialty',
    published: 1,
    source: 'authored',
    title: 'AWS Certified Advanced Networking – Specialty',
    summary: 'Master AWS hybrid connectivity, Transit Gateway routing, network security, Direct Connect, and advanced VPC topologies.',
    description: 'An advanced specialty-level course for AWS Advanced Networking. Covers hybrid connectivity, multi-account VPC routing architectures, network security controls, and high-availability design.',
    position: 72,
    modules: [
      {
        title: 'Network Design & Architecture (30%)',
        summary: 'VPC design, subnetting, Transit Gateway architectures, and hybrid cloud connectivity.',
        position: 0,
        lessons: [
          {
            title: 'VPC Routing Boundaries and Transit Gateway Topologies',
            position: 0,
            overview: 'Learn how to architect scalable multi-VPC networks using Transit Gateways, route tables, and peering relationships.',
            content: `## What this is\nAWS Transit Gateway acts as a regional network transit hub that connects Amazon VPCs and on-premises networks through a single gateway. It simplifies network topology by replacing complex peering meshes with a centralized hub-and-spoke model.\n\n## What you will be able to do\n- Design multi-VPC routing topologies using Transit Gateway route tables\n- Isolate production and non-production traffic using separate TGW route tables\n- Prevent routing loops and handle blackhole routes in dynamic routing environments\n- Configure Equal-Cost Multi-Path (ECMP) routing across multiple VPN tunnels\n\n## Key ideas\n**Transit Gateway Route Table Associations vs Propagations:** An attachment is associated with exactly one route table, which dictates where traffic arriving from that attachment is routed. An attachment can propagate its CIDRs to multiple route tables.\n\n**Appliance VPC & Inspection:** By using Transit Gateway appliance mode, symmetrical traffic flow is maintained across Availability Zones for stateful third-party firewall appliances.\n\n## In practice\nIn a multi-account organization, place the Transit Gateway in a central Network account and share it via AWS RAM. Associate production VPC attachments with a Prod route table that propagates to on-premises Direct Connect gateways, but not to the Dev route table.\n\n## Key terms\n- **Transit Gateway (TGW):** A regional network transit hub connecting VPCs and customer gateways.\n- **Route Table Association:** Maps an attachment to a specific routing table for forwarding decisions.\n- **Route Table Propagation:** Automatically adds an attachment's CIDRs to a route table via BGP or static declaration.`,
            est_minutes: 25,
            tasks: [
              'Create a Transit Gateway in a dedicated network management VPC',
              'Share the Transit Gateway across accounts using AWS Resource Access Manager (RAM)',
              'Configure separate Route Tables for production and non-production isolation'
            ],
            source_key: 'AWS-ANS-d1s1',
            questions: [
              {
                prompt: 'A multinational enterprise requires complete traffic isolation between its Production and Staging VPCs, while allowing both environments to communicate with an on-premises data center over AWS Direct Connect. Which Transit Gateway configuration meets this requirement with minimal administrative overhead?',
                options: [
                  'Attach all VPCs to a Transit Gateway, associate them with a single default route table, and block cross-VPC traffic using Network ACLs in every subnet.',
                  'Create two Transit Gateway route tables: associate Prod with Table A and Staging with Table B, propagate the Direct Connect attachment to both, and do not cross-propagate VPC CIDRs.',
                  'Deploy two separate Transit Gateways in the region, one for Production and one for Staging, with separate Direct Connect gateways for each.',
                  'Configure VPC peering between all VPCs and use static route tables with blackhole routes to prevent inter-environment communication.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'Using dedicated Transit Gateway route tables allows complete layer-3 traffic segmentation. Associating Prod with Table A and Staging with Table B while propagating Direct Connect into both enables hybrid communication while making Prod-to-Staging routes completely unreachable.',
                optionReasons: [
                  'Wrong: Managing Network ACLs across hundreds of subnets introduces immense administrative overhead and stateful connection tracking issues.',
                  'Correct: Dedicated route tables in Transit Gateway provide clean cryptographic and routing segmentation between environments while sharing hybrid uplinks.',
                  'Wrong: Deploying multiple Transit Gateways multiplies infrastructure costs and connection limits unnecessarily.',
                  'Wrong: Full mesh VPC peering does not scale and Transit Gateway already provides native route table isolation.'
                ],
                source: 'AWS Transit Gateway Documentation'
              },
              {
                prompt: 'A solutions architect is deploying a pair of stateful firewall appliances in a dedicated inspection VPC attached to an AWS Transit Gateway. Traffic between VPCs that passes through the firewall is intermittently dropping packets. What is the root cause and remedy?',
                options: [
                  'The MTU on the Transit Gateway is set to 8500 bytes; reducing the MTU to 1500 bytes will stop fragment drops.',
                  'The inspection VPC subnets lack an Internet Gateway; attaching an IGW is required for transit stateful inspection.',
                  'Appliance Mode is disabled on the Transit Gateway VPC attachment; enabling Appliance Mode forces symmetric routing across availability zones.',
                  'Security groups on the firewall elastic network interfaces are blocking return traffic because they are stateless.'
                ],
                correct: 2,
                difficulty: 4,
                explanation: 'When traffic flows through stateful inspection firewalls deployed across multiple AZs, asymmetric routing can occur if the return packet hits a different firewall instance in another AZ. Enabling Transit Gateway Appliance Mode ensures bidirectional traffic uses the same AZ ENI for the lifetime of the flow.',
                optionReasons: [
                  'Wrong: MTU mismatches cause path MTU discovery failures or truncation, not intermittent state-drop on specific flows.',
                  'Wrong: Inter-VPC inspection does not require an Internet Gateway if the traffic is east-west.',
                  'Correct: Appliance Mode ensures that bidirectional traffic between source and destination VPCs stays on the same ENI in the same availability zone.',
                  'Wrong: Security groups are inherently stateful; NACLs are stateless.'
                ],
                source: 'AWS Transit Gateway Appliance Mode Deep Dive'
              },
              {
                prompt: 'An enterprise wants to establish private, high-bandwidth connectivity between its corporate data center and multiple AWS VPCs across two regions. Resilience against physical circuit failure is critical. Which architecture provides the most resilient hybrid connectivity?',
                options: [
                  'Dual AWS Direct Connect connections from two independent colocation facilities to two separate Direct Connect locations, terminated on a Direct Connect Gateway.',
                  'A single 10 Gbps AWS Direct Connect connection with an IPsec VPN backup over the public internet terminating on a Virtual Private Gateway.',
                  'Two AWS Site-to-Site VPN connections terminated on Transit Gateways across two regions without Direct Connect.',
                  'A single Direct Connect connection with two private virtual interfaces (VIFs) provisioned over the same physical cross-connect.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Maximum resilience requires redundant physical connections terminated at independent Direct Connect locations through diverse telecommunications providers, routed via a Direct Connect Gateway to reach multiple VPCs and regions.',
                optionReasons: [
                  'Correct: Diverse Direct Connect locations and circuits connected via a Direct Connect Gateway provide maximum fault tolerance against circuit and PoP outages.',
                  'Wrong: A single Direct Connect connection is a single point of failure; VPN failover offers much lower bandwidth and higher latency.',
                  'Wrong: Internet-based VPNs lack predictable bandwidth and SLAs compared to dedicated private connectivity.',
                  'Wrong: Multiple VIFs on a single physical link provide logical separation but zero physical circuit redundancy.'
                ],
                source: 'AWS Direct Connect Resiliency Recommendations'
              },
              {
                prompt: 'An organization needs to allow workloads in a private subnet to securely download software updates from an S3 bucket in the same region without passing traffic over the public internet or through a NAT Gateway. Which endpoint type is the most cost-effective solution?',
                options: [
                  'Deploy an AWS Site-to-Site VPN connection into the VPC.',
                  'Create an S3 Interface Endpoint powered by AWS PrivateLink.',
                  'Provision an S3 Gateway Endpoint and add its prefix list to the private subnet route table.',
                  'Use a public NAT Gateway with an IAM bucket policy restricting access to the NAT IP.'
                ],
                correct: 2,
                difficulty: 2,
                explanation: 'S3 Gateway Endpoints are completely free of hourly and data processing charges. They route traffic directly to S3 via route table prefix lists without traversing the internet or NAT gateways.',
                optionReasons: [
                  'Wrong: VPN connections are for on-premises connectivity, not VPC-to-S3 access.',
                  'Wrong: While Interface Endpoints work, they incur hourly and per-gigabyte data processing fees, making Gateway Endpoints much more cost-effective.',
                  'Correct: Gateway Endpoints provide direct, secure S3 access at zero cost with route table configuration.',
                  'Wrong: NAT Gateways incur hourly and data transfer fees and expose egress traffic to the internet.'
                ],
                source: 'AWS VPC Endpoints Documentation'
              },
              {
                prompt: 'A security engineer discovers that an EC2 instance in a private subnet is able to establish an outbound TCP connection to a malicious IP on port 443 despite having no public IP address. Which configuration explains this behavior?',
                options: [
                  'The subnet route table points 0.0.0.0/0 to a NAT Gateway, and the instance security group allows outbound traffic on port 443.',
                  'The VPC has an Internet Gateway attached, which automatically assigns public access to all private subnets.',
                  'The Network ACL has an inbound rule allowing port 443, which automatically opens matching outbound connections.',
                  'The instance is using an IPv6 address, and the VPC has an Internet Gateway with default allow rules.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'A private instance can establish outbound internet connections if its route table routes 0.0.0.0/0 to a NAT Gateway and its security group allows outbound TCP traffic on port 443.',
                optionReasons: [
                  'Correct: NAT Gateways perform source IP translation, allowing private instances to initiate outbound connections without a public IP.',
                  'Wrong: An Internet Gateway requires both a route table entry and a public IP on the ENI to function.',
                  'Wrong: Network ACLs are stateless; an inbound allow rule does not permit unsolicited outbound traffic.',
                  'Wrong: IPv6 outbound-only access requires an Egress-Only Internet Gateway, and IPv6 traffic does not use standard NAT gateways.'
                ],
                source: 'AWS VPC Routing & NAT Gateway Guide'
              }
            ]
          },
          {
            title: 'Hybrid DNS Resolution and Route 53 Resolver Endpoints',
            position: 1,
            overview: 'Configure bidirectional DNS resolution between AWS Route 53 Private Hosted Zones and on-premises Active Directory DNS servers.',
            content: `## What this is\nRoute 53 Resolver endpoints provide conditional DNS forwarding between on-premises DNS infrastructure and AWS Route 53 Private Hosted Zones (PHZs).\n\n## What you will be able to do\n- Deploy Route 53 Resolver Inbound Endpoints to resolve AWS names from on-premises\n- Configure Route 53 Resolver Outbound Endpoints and Forwarding Rules for on-premises domain names\n- Troubleshoot DNS resolution timeouts across Direct Connect and VPN connections\n\n## Key concepts\n**Inbound Endpoints:** Supply IP addresses in your VPC that on-premises DNS forwarders query to resolve `.aws.internal` domains.\n**Outbound Endpoints:** Dedicated ENIs that forward DNS queries matching Route 53 Resolver rules to on-premises DNS servers (e.g. `corp.example.com`).`,
            est_minutes: 20,
            tasks: [
              'Create a Route 53 Resolver Inbound Endpoint across two subnets',
              'Create an Outbound Endpoint with a Forwarding Rule for corp.internal',
              'Associate the Resolver Rule with application VPCs'
            ],
            source_key: 'AWS-ANS-d1s2',
            questions: [
              {
                prompt: 'An enterprise with an on-premises Microsoft Active Directory domain (corp.internal) wants workloads in AWS VPCs to resolve on-premises hostnames over AWS Direct Connect, while on-premises servers must resolve AWS Private Hosted Zone records (aws.internal). Which architecture fulfills this requirement?',
                options: [
                  'Deploy Route 53 Resolver Inbound Endpoints for on-premises queries, and Route 53 Resolver Outbound Endpoints with a forwarding rule for corp.internal.',
                  'Point all on-premises DNS servers directly to the Amazon Route 53 Resolver IP (.2) in the VPC over Direct Connect.',
                  'Configure an S3 Gateway Endpoint to host an automated BIND DNS export file downloaded hourly by on-premises cron jobs.',
                  'Deploy custom BIND DNS EC2 instances in public subnets with public elastic IPs exposed to the internet.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'Route 53 Resolver Inbound Endpoints provide VPC IP addresses for on-premises DNS servers to query, while Outbound Endpoints forward queries for corp.internal from VPCs back to on-premises DNS servers.',
                optionReasons: [
                  'Correct: Route 53 Resolver Inbound and Outbound Endpoints are the native, highly available AWS solution for bidirectional hybrid DNS.',
                  'Wrong: The VPC .2 Resolver address is link-local and cannot be queried over Direct Connect or VPN.',
                  'Wrong: S3 BIND file exports do not provide dynamic, real-time DNS resolution.',
                  'Wrong: Custom BIND instances increase maintenance overhead and public exposure unnecessarily.'
                ],
                source: 'Route 53 Resolver Hybrid Architectures'
              },
              {
                prompt: 'When creating Route 53 Resolver Endpoints for high availability, what is the minimum architectural requirement recommended by AWS?',
                options: [
                  'At least two IP addresses across two separate Availability Zones within the VPC.',
                  'One single IP address located in a multi-AZ placement group.',
                  'Three IP addresses in the same Availability Zone for round-robin load distribution.',
                  'One public IP and one private IP located in the primary Availability Zone.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'AWS requires and enforces selecting at least two IP addresses in two different Availability Zones to ensure high availability during maintenance or zone failures.',
                optionReasons: [
                  'Correct: Distributing Resolver endpoints across at least two AZs provides automatic failover and resilience.',
                  'Wrong: A single IP address creates a single point of failure.',
                  'Wrong: Multiple IPs in the same AZ do not protect against an availability zone outage.',
                  'Wrong: Resolver Endpoints are internal VPC ENIs and do not use public IP addresses.'
                ],
                source: 'AWS Route 53 Resolver Developer Guide'
              },
              {
                prompt: 'A company notices that DNS queries for an internal domain forwarded through an Outbound Resolver rule are failing with SERVFAIL. The on-premises DNS servers are verified healthy. What is the most common VPC configuration error causing this issue?',
                options: [
                  'The VPC lacks an attached Internet Gateway for the Outbound Resolver to reach external IPs.',
                  'The Security Group attached to the Outbound Resolver ENIs does not allow outbound UDP/TCP port 53 traffic to the on-premises DNS IPs.',
                  'The Outbound Resolver is associated with a public subnet rather than a private subnet.',
                  'Route 53 DNSSEC validation is globally enabled and cannot be used with on-premises forwarders.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'Route 53 Resolver Endpoints utilize ENIs governed by VPC Security Groups. If the Outbound Endpoint Security Group blocks outbound UDP or TCP port 53 to on-premises DNS servers, queries fail.',
                optionReasons: [
                  'Wrong: Outbound resolver traffic goes through private hybrid routes (Direct Connect / VPN), not an Internet Gateway.',
                  'Correct: Security groups attached to Outbound Resolver ENIs must allow outbound UDP and TCP port 53 to target DNS IPs.',
                  'Wrong: Subnet public/private status does not determine internal hybrid routing capabilities.',
                  'Wrong: DNSSEC issues cause specific validation errors, but security group blocks are the root cause of connection drops.'
                ],
                source: 'AWS Route 53 Resolver Troubleshooting'
              },
              {
                prompt: 'Workloads in a newly attached VPC cannot resolve records in a Private Hosted Zone (PHZ) created in another account. What configuration step is missing?',
                options: [
                  'The PHZ must be exported to a public Route 53 zone with authorization tokens.',
                  'The PHZ must be associated with the new VPC using an association authorization and association request.',
                  'The new VPC must enable VPC Peering with the account hosting the Private Hosted Zone.',
                  'The Amazon provided DNS (.2) must be replaced with Google Public DNS in the DHCP options set.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'To share a Route 53 Private Hosted Zone with a VPC in a different account, you must create an association authorization from the owner account and then associate the VPC from the consumer account.',
                optionReasons: [
                  'Wrong: Private Hosted Zones must not be made public as that would expose internal hostnames.',
                  'Correct: Cross-account PHZ association requires an authorization and association API call.',
                  'Wrong: VPC peering is not a prerequisite for cross-account Private Hosted Zone association.',
                  'Wrong: Changing DHCP options away from AmazonProvidedDNS breaks Route 53 Private Hosted Zone resolution completely.'
                ],
                source: 'Route 53 Cross-Account Private Hosted Zone Guide'
              },
              {
                prompt: 'An engineer wants to inspect all inbound and outbound DNS queries originating from EC2 instances within a VPC to detect malware beaconing. What is the best native service to enable?',
                options: [
                  'Route 53 Resolver Query Logging configured to export logs to an Amazon CloudWatch log group or S3 bucket.',
                  'VPC Flow Logs set to capture all rejected packets on port 80.',
                  'Amazon GuardDuty malware protection for EBS volumes.',
                  'AWS WAF Web ACL associated with the VPC router interface.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'Route 53 Resolver Query Logging records all DNS queries originating within the VPC, including domain queried, client IP, timestamp, and DNS response code.',
                optionReasons: [
                  'Correct: Route 53 Resolver Query Logging provides complete visibility into VPC DNS query flows.',
                  'Wrong: VPC Flow Logs show layer-4 IP traffic, not application-layer DNS domain names queried.',
                  'Wrong: EBS malware protection scans disk volumes at rest, not real-time network DNS traffic.',
                  'Wrong: AWS WAF protects ALBs, API Gateways, and CloudFront, not VPC recursive DNS resolvers.'
                ],
                source: 'AWS Route 53 Query Logging Documentation'
              }
            ]
          }
        ]
      },
      {
        title: 'Advanced Network Security and Monitoring (25%)',
        summary: 'AWS Network Firewall, Gateway Load Balancer, VPC Flow Logs, and traffic mirroring.',
        position: 1,
        lessons: [
          {
            title: 'Gateway Load Balancer and Appliance Insertion',
            position: 0,
            overview: 'Design bump-in-the-wire network inspection using AWS Gateway Load Balancer (GWLB) and GENEVE encapsulation.',
            content: `## What this is\nAWS Gateway Load Balancer (GWLB) allows transparent insertion, scaling, and health monitoring of third-party virtual appliances (e.g., next-generation firewalls, IDS/IPS).\n\n## Key concepts\n**GENEVE Protocol:** GWLB encapsulates original packets inside GENEVE packets (UDP port 6081) preserving client IP and metadata.\n**Routing:** Ingress traffic is directed to GWLB endpoints (GWLBE) via VPC route tables before reaching destination workloads.`,
            est_minutes: 25,
            tasks: [
              'Deploy a Gateway Load Balancer in the security inspection VPC',
              'Configure GWLB endpoints in consumer VPCs',
              'Route ingress and egress traffic through the GWLB endpoint'
            ],
            source_key: 'AWS-ANS-d2s1',
            questions: [
              {
                prompt: 'Which protocol and port does AWS Gateway Load Balancer use to encapsulate and forward packets to target inspection appliances while preserving original packet headers?',
                options: [
                  'VXLAN on UDP port 4789',
                  'IPsec on UDP port 500',
                  'GENEVE on UDP port 6081',
                  'GRE on IP protocol 47'
                ],
                correct: 2,
                difficulty: 3,
                explanation: 'AWS Gateway Load Balancer uses the GENEVE protocol on UDP port 6081 to encapsulate customer packets and forward them to firewall appliances with metadata headers.',
                optionReasons: [
                  'Wrong: VXLAN is used in data center fabrics, but GWLB standardized on GENEVE.',
                  'Wrong: IPsec is used for encrypted tunnels, not transparent load-balanced appliance insertion.',
                  'Correct: GWLB uses GENEVE encapsulation over UDP port 6081.',
                  'Wrong: Generic Routing Encapsulation (GRE) is not the protocol used by GWLB.'
                ],
                source: 'AWS Gateway Load Balancer Technical Specifications'
              },
              {
                prompt: 'An organization needs to inspect all inbound internet traffic destined for public-facing web servers in a VPC using a centralized firewall appliance. How should the VPC route table on the Internet Gateway be configured?',
                options: [
                  'Associate an Ingress Route Table with the Internet Gateway with a route directing the web server subnet CIDR to the Gateway Load Balancer endpoint (GWLBE).',
                  'Attach a NAT Gateway directly to the Internet Gateway and route all traffic to the firewall.',
                  'Set the default route 0.0.0.0/0 on the web server subnets to point to an S3 gateway endpoint.',
                  'Enable VPC Flow Logs with an automated Lambda function to quarantine suspicious instances.'
                ],
                correct: 0,
                difficulty: 4,
                explanation: 'Using an Ingress Route Table on the Internet Gateway (ingress routing) allows intercepting traffic entering the VPC and routing it to the GWLB endpoint before reaching the workload subnet.',
                optionReasons: [
                  'Correct: Internet Gateway ingress routing directs incoming CIDR traffic to a GWLBE for inspection before delivery.',
                  'Wrong: A NAT Gateway is an egress device, not an ingress inspection appliance.',
                  'Wrong: S3 gateway endpoints do not inspect or route internet traffic.',
                  'Wrong: Lambda quarantine is reactive and does not provide inline firewall inspection.'
                ],
                source: 'AWS Ingress Routing Guide'
              },
              {
                prompt: 'What happens to TCP session state if an appliance target registered behind a Gateway Load Balancer becomes unhealthy?',
                options: [
                  'Existing TCP sessions are reset immediately with TCP RST packets.',
                  'Existing connections established with that appliance are rerouted to a healthy appliance or dropped according to deregistration delay settings.',
                  'Traffic continues flowing to the unhealthy appliance until the TCP timeout expires.',
                  'The Gateway Load Balancer shuts down all traffic to the entire VPC.'
                ],
                correct: 1,
                difficulty: 3,
                explanation: 'When an appliance becomes unhealthy, GWLB removes it from the target group. Active flows are terminated or shifted according to target group deregistration settings.',
                optionReasons: [
                  'Wrong: GWLB does not inject TCP RST packets into the customer payload.',
                  'Correct: GWLB stops routing new connections to unhealthy targets and drains or closes active flows.',
                  'Wrong: Unhealthy targets do not continue receiving traffic once failed checks are verified.',
                  'Wrong: GWLB does not shut down other VPC networking components.'
                ],
                source: 'AWS GWLB Target Health Monitoring'
              },
              {
                prompt: 'A network administrator wants to mirror network traffic from an EC2 instance network interface for out-of-band deep packet inspection by a security appliance. What constraint applies to AWS Traffic Mirroring?',
                options: [
                  'Traffic Mirroring is only supported on instances powered by the AWS Nitro System.',
                  'Traffic Mirroring requires that the monitoring appliance be deployed in the same subnet as the source.',
                  'Traffic Mirroring only captures TCP traffic and ignores UDP and ICMP packets.',
                  'Traffic Mirroring requires an attached Internet Gateway on the mirror target.'
                ],
                correct: 0,
                difficulty: 3,
                explanation: 'VPC Traffic Mirroring is supported only on Nitro-based EC2 instance types (and a small subset of non-Nitro instances like m4/c4 with specific driver updates).',
                optionReasons: [
                  'Correct: The AWS Nitro System is required to provide hardware-accelerated traffic mirroring without impacting guest VM performance.',
                  'Wrong: The mirror target can be located in a different subnet or VPC connected via Transit Gateway.',
                  'Wrong: Traffic Mirroring filters can capture any protocol, including UDP and ICMP.',
                  'Wrong: Traffic Mirroring is internal to the VPC and does not require an Internet Gateway.'
                ],
                source: 'AWS VPC Traffic Mirroring User Guide'
              },
              {
                prompt: 'Which metric in Amazon CloudWatch indicates that a Gateway Load Balancer target group has insufficient healthy appliances to handle the current packet rate?',
                options: [
                  'HealthyHostCount dropping below the required threshold and UnHealthyHostCount rising.',
                  'HTTPCode_Target_5XXCount increasing on the Gateway Load Balancer.',
                  'ClientTLSNegotiationErrorCount reaching maximum capacity.',
                  'ActiveConnectionErrors rising on the Route 53 Resolver.'
                ],
                correct: 0,
                difficulty: 2,
                explanation: 'GWLB reports HealthyHostCount and UnHealthyHostCount. A drop in HealthyHostCount below baseline indicates capacity depletion.',
                optionReasons: [
                  'Correct: HealthyHostCount directly measures the number of operational appliance instances in the target group.',
                  'Wrong: GWLB operates at layer 3/4 and does not generate HTTP 5XX response codes.',
                  'Wrong: GWLB does not terminate or negotiate TLS connections.',
                  'Wrong: Route 53 Resolver metrics are unrelated to GWLB target health.'
                ],
                source: 'AWS Gateway Load Balancer CloudWatch Metrics'
              }
            ]
          }
        ]
      }
    ]
  }
};
