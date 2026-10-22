# OR-OCAA-1072 — Oracle Cloud Infrastructure Architect Associate (1Z0-1072)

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

- **Exam code:** OR-OCAA-1072
- **Course slug:** or-ocaa-1072-oracle-cloud-infrastructure-architect-associate
- **Examining body:** Oracle
- **The bank has 258 questions. The floor is 300, so it needs 42 more — this round should bring 40.**

## The published blueprint

- the body publishes no domain list for this examination

## Where the facts come from

- examGuide: https://education.oracle.com/oracle-cloud-infrastructure-2024-architect-associate/pexam_1Z0-1072-24
- examInformation: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- OR-OCAA-1072-d1s1 — 1.1 Configure compute instances and select appropriate compute choices   (domain: Domain 1: Compute; 16 questions already)
- OR-OCAA-1072-d1s2 — 1.2 Describe OCI compute image options, OS Management, and infrastructure maintenance   (domain: Domain 1: Compute; 16 questions already)
- OR-OCAA-1072-d1s3 — 1.3 Configure Autoscaling with instance pools and instance configurations   (domain: Domain 1: Compute; 16 questions already)
- OR-OCAA-1072-d2s1 — 2.1 Implement and manage Virtual Cloud Networks   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d2s2 — 2.2 Configure Virtual Cloud Network routing and gateways, security lists, and network security groups   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d2s3 — 2.3 Implement and manage VCN connectivity: peering, transit routing, VPN, and FastConnect   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d2s4 — 2.4 Configure DNS and Traffic Management   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d2s5 — 2.5 Explain Load Balancer concepts and implement Web Application Acceleration   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d2s6 — 2.6 Implement Network Command Center Services   (domain: Domain 2: Networking; 14 questions already)
- OR-OCAA-1072-d3s1 — 3.1 Deploy and manage Block Storage: block volumes, boot volumes, and performance tiers   (domain: Domain 3: Storage; 14 questions already)
- OR-OCAA-1072-d3s2 — 3.2 Configure volume groups, backups, clones, and cross-region replication   (domain: Domain 3: Storage; 14 questions already)
- OR-OCAA-1072-d3s3 — 3.3 Configure and manage Object Storage: tiers, versioning, lifecycle, and retention   (domain: Domain 3: Storage; 14 questions already)
- OR-OCAA-1072-d3s4 — 3.4 Configure Object Storage replication and multipart uploads   (domain: Domain 3: Storage; 14 questions already)
- OR-OCAA-1072-d3s5 — 3.5 Implement and manage File Storage   (domain: Domain 3: Storage; 14 questions already)
- OR-OCAA-1072-d4s1 — 4.1 Explain the core concepts of Identity and Access Management   (domain: Domain 4: Identity and Access Management; 14 questions already)
- OR-OCAA-1072-d4s2 — 4.2 Create and manage IAM domains, users, groups, and compartments   (domain: Domain 4: Identity and Access Management; 14 questions already)
- OR-OCAA-1072-d4s3 — 4.3 Implement IAM policies to control access to resources   (domain: Domain 4: Identity and Access Management; 14 questions already)
- OR-OCAA-1072-d4s4 — 4.4 Configure dynamic groups, network sources, and tag-based access control   (domain: Domain 4: Identity and Access Management; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- OR-OCAA-1072-d1s1: You are sizing general-purpose web servers for a retail tenant running on AMD processors. The team wants to ch
- OR-OCAA-1072-d1s1: A genomics team needs a dense I/O instance with 32 OCPUs and 384 GB of memory, and its data volume must be abl
- OR-OCAA-1072-d1s1: An architect is billed for 8 OCPUs on x86 AMD shapes and needs the equivalent vCPU count for a vendor comparis
- OR-OCAA-1072-d1s1: A customer wants the lowest-cost general-purpose Arm shape and needs to know the physical core count behind ea
- OR-OCAA-1072-d1s1: You are planning a flexible shape for an in-memory analytics cluster and need to state the memory rule to the 
- OR-OCAA-1072-d1s1: Your team patches instances weekly and wants to keep the root disk after an instance is terminated so it can b
- OR-OCAA-1072-d1s1: A Windows Server image needs a larger root disk than the platform default and the architect wants to set a cus
- OR-OCAA-1072-d1s1: A batch analytics team can tolerate jobs being stopped and restarted and wants the cheapest capacity for overn
- OR-OCAA-1072-d1s1: A staging environment sits idle most of the day and sees short CPU spikes during deployments. The team wants a
- OR-OCAA-1072-d1s1: A two-tier application must survive the loss of an availability domain in its region, and the architect places
- OR-OCAA-1072-d1s1: A compute instance needs a second network interface that sits in a different subnet of the same VCN so a legac
- OR-OCAA-1072-d1s1: A flexible-shape VM needs more memory for a seasonal workload and the team wants to avoid rebuilding the insta
- OR-OCAA-1072-d1s1: A regulated bank needs single-tenant hardware with a predictable physical host and no shared hypervisor beneat
- OR-OCAA-1072-d1s1: A finance team wants an accurate monthly compute bill for instances that are started and stopped many times a 
- OR-OCAA-1072-d1s1: An application on a compute instance needs to call an OCI service without storing API signing keys on the inst
- OR-OCAA-1072-d1s1: A tenant needs 200 instances of one specific flexible shape in a region that was opened recently. The architec
- OR-OCAA-1072-d1s2: A platform team wants every new application server to come up with the same hardened configuration instead of 
- OR-OCAA-1072-d1s2: A customer must standardise a golden image across two OCI regions and needs to move the disk between them befo
- OR-OCAA-1072-d1s2: A fleet owner has a custom image that fails to boot on a flexible shape family the team wants to adopt next qu
- OR-OCAA-1072-d1s2: A company wants to patch operating systems across instances running in OCI, a private data centre, and a suppo
- OR-OCAA-1072-d1s2: An OS administrator uses OS Management Hub and wants to define which operating system repositories the fleet m
- OR-OCAA-1072-d1s2: An administrator has installed OS Management Hub in a private data centre and needs a component that can reach
- OR-OCAA-1072-d1s2: Oracle schedules infrastructure maintenance on a host and the customer wants to react to it in a scripted way 
- OR-OCAA-1072-d1s2: A customer wants to know exactly which maintenance actions OCI may take on a compute instance during routine d
- OR-OCAA-1072-d1s2: A security architect wants the strongest firmware posture for a Linux fleet and needs to know whether Secure B
- OR-OCAA-1072-d1s2: A Windows Server application team wants shielded instances with Windows Defender Credential Guard enabled on e
- OR-OCAA-1072-d1s2: A Windows VM shape is being prepared for shielded instance deployment and the team plans to enable only Secure
- OR-OCAA-1072-d1s2: A Linux fleet owner wants to know what Secure Boot actually contributes before enabling it on every host in th
- OR-OCAA-1072-d1s2: An instance is failing to boot after a patch and the team suspects the root disk is damaged. Which approach do
- OR-OCAA-1072-d1s2: A platform team wants to standardise patching across OCI, a private data centre and a supported third-party cl
- OR-OCAA-1072-d1s2: A customer wants to know how Oracle tells them that their compute instances will be affected by host maintenan
- OR-OCAA-1072-d1s2: A monitoring engineer needs to prove that a fleet is safe during an announced infrastructure maintenance windo
- OR-OCAA-1072-d1s3: A team wants to roll out twenty identical web servers that share the same image, shape, and metadata, and to b
- OR-OCAA-1072-d1s3: An instance pool runs from an instance configuration whose shape is no longer appropriate. The architect wants
- OR-OCAA-1072-d1s3: A streaming workload needs more servers when CPU on the existing pool crosses a threshold, and the platform te
- OR-OCAA-1072-d1s3: A retailer knows its traffic peaks every weekday morning and troughs overnight, and wants the pool resized on 
- OR-OCAA-1072-d1s3: An architect is reviewing an autoscaling configuration and notices it carries several schedule-based policies.
- OR-OCAA-1072-d1s3: A platform team runs a GPU inference pool and wants autoscaling on it across both virtual machines and bare me
- OR-OCAA-1072-d1s3: An operator watching a pool sees the state change while instances are added or removed because the target size
- OR-OCAA-1072-d1s3: A large-scale simulation team needs many tightly coupled nodes with predictable placement for its high-perform
- OR-OCAA-1072-d1s3: A governance team applies tags to an instance pool and to its instance configuration, then audits the resultin
- OR-OCAA-1072-d1s3: A web tier runs in an instance pool behind a public load balancer. The architect wants the load balancer to be
- OR-OCAA-1072-d1s3: A rolling deployment removes instances from a pool while the application is still serving traffic. The team wa
- OR-OCAA-1072-d1s3: A pre-termination lifecycle action is enabled with a two-minute timeout, and the application has not finished 
- OR-OCAA-1072-d1s3: A pool must be moved so that its instances sit in a second availability domain after the first one is evacuate
- OR-OCAA-1072-d1s3: A service desk operator asks what the Terminated state means for an instance pool that has just been deleted f
- OR-OCAA-1072-d1s3: A pool is stopped on purpose for a weekend maintenance window and restarted afterwards. Which pair of document
- OR-OCAA-1072-d1s3: An architect prefers a configuration that reacts to live demand but also wants a nightly batch window with a f
- OR-OCAA-1072-d2s1: An architect is designing a global application that spans two OCI regions and needs to know whether one VCN ca
- OR-OCAA-1072-d2s1: A network engineer must choose a VCN CIDR that will accommodate roughly 60,000 private IP objects across the e
- OR-OCAA-1072-d2s1: A subnet uses 10.0.1.0/24 and the team plans to hand out 10.0.1.10 to a new instance. Which addresses does the
- OR-OCAA-1072-d2s1: A team creates a subnet in the console and wants it to hold instances that receive no public IP addresses at a
- OR-OCAA-1072-d2s1: An architect wants each web tier instance to be placed in a different availability domain so the tier survives
- OR-OCAA-1072-d2s1: An instance has served traffic for months and an engineer wants to replace its network interface with a new on
- OR-OCAA-1072-d2s1: An instance's private IP address is the value other systems use to reach it, and a change would break those in
- OR-OCAA-1072-d2s1: A customer wants a stable public endpoint for a legacy application that is restarted every week. Which public 
- OR-OCAA-1072-d2s1: A compliance team needs IPv6 addressing inside the VCN and the architect is checking the address plan against 
- OR-OCAA-1072-d2s1: A network designer picks address ranges for a peering plan and needs to know which ranges OCI prohibits inside
- OR-OCAA-1072-d2s1: Two teams are planning to peer a production VCN with a partner VCN, and the addresses were picked independentl
- OR-OCAA-1072-d2s1: A network engineer wants to understand the blast radius of changing a route table before touching production. 
- OR-OCAA-1072-d2s1: A new VCN is created in the console and the architect needs to know what arrives with it automatically and wha
- OR-OCAA-1072-d2s1: An engineer has added an internet gateway and a route rule to a public subnet, yet instances there still canno
- OR-OCAA-1072-d2s2: An engineer is reviewing a VCN's route table and sees no rules at all, yet instances in the subnet still reach
- OR-OCAA-1072-d2s2: A junior engineer is writing a route rule and needs to know exactly what a VCN route rule contains before they
- OR-OCAA-1072-d2s2: A platform team needs compute instances in a private subnet to download operating system patches from the inte
- OR-OCAA-1072-d2s2: A database in a private subnet must write backups to Object Storage and the team wants that traffic to stay of
- OR-OCAA-1072-d2s2: A security engineer wants the web tier to allow only HTTPS from the load balancer and nothing else from any ot
- OR-OCAA-1072-d2s2: An architect wants the API tier and the web tier in the same VCN to have different firewall postures, and pref
- OR-OCAA-1072-d2s2: A team is deciding which virtual firewall to standardise on for a new VCN built this quarter and wants Oracle'
- OR-OCAA-1072-d2s2: An engineer is writing firewall rules and needs to know whether return traffic is tracked automatically for st
- OR-OCAA-1072-d2s2: A customer has added Zero Trust Packet Routing security attributes to some endpoints and the team reports the 
- OR-OCAA-1072-d2s2: An auditor is checking whether a new VCN follows the principle of least privilege and sees the default securit
- OR-OCAA-1072-d2s2: A least-privilege review finds that a network team can edit security lists in the tenancy. Which control shoul
- OR-OCAA-1072-d2s2: A tenant needs one instance in a shared subnet to follow a different egress path from every other instance in 
- OR-OCAA-1072-d2s2: An architect needs the web tier and the database tier in one VCN to use different egress paths to different pa
- OR-OCAA-1072-d2s2: An engineer creates an internet gateway in the console and then checks its state before wiring the route rules
- OR-OCAA-1072-d2s3: A company has three VCNs and one on-premises data centre that all need to reach each other over private addres
- OR-OCAA-1072-d2s3: An architect is building a transit routing design and needs to know which attachment types a dynamic routing g
- OR-OCAA-1072-d2s3: A customer has one on-premises network that needs private access to three separate VCNs in the same region, an
- OR-OCAA-1072-d2s3: Two teams in the same region need their VCNs to exchange private traffic without sending it over the internet 
- OR-OCAA-1072-d2s3: A customer needs private connectivity between a VCN in one region and a VCN in a different region, without exp
- OR-OCAA-1072-d2s3: A regulated customer must connect its on-premises data centre to a VCN over an encrypted tunnel, because traff
- OR-OCAA-1072-d2s3: A customer with an existing colocation presence wants a dedicated private link to OCI and needs to understand 
- OR-OCAA-1072-d2s3: A customer runs FastConnect for its main link and wants a backup path that encrypts the traffic across the sam
- OR-OCAA-1072-d2s3: A hub VCN has four attachments and the team needs two of them to exchange traffic with one another but not wit
- OR-OCAA-1072-d2s3: An on-premises application must reach Autonomous Database privately, and the customer refuses to route that tr
- OR-OCAA-1072-d2s3: A customer needs a private path from its on-premises network to three VCNs in one region, with the highest ban
- OR-OCAA-1072-d2s3: A tenant administrator is writing IAM policies for a local peering and needs the right resource types for the 
- OR-OCAA-1072-d2s3: A partner in another tenancy wants private connectivity to a VCN in the customer's tenancy, and the architect 
- OR-OCAA-1072-d2s3: A network team needs to take one VCN offline for a rebuild while keeping the rest of the transit routing estat
- OR-OCAA-1072-d2s4: A platform team needs hostnames that resolve only between the VCNs of its own tenancy and must never appear in
- OR-OCAA-1072-d2s4: A platform team has delegated its corporate domain to OCI and wants the edge network to answer queries for it.
- OR-OCAA-1072-d2s4: A platform team runs a large estate and needs to know the documented capacity of the DNS service before rollin
- OR-OCAA-1072-d2s4: An engineer planning a multi-region private DNS design needs to know the visibility rule for private zones bef
- OR-OCAA-1072-d2s4: An engineer wants to use a private DNS zone for the internal oraclevcn.com namespace inside a VCN and needs to
- OR-OCAA-1072-d2s4: A customer needs a resilient DNS setup in which a standby nameserver answers if the primary becomes unreachabl
- OR-OCAA-1072-d2s4: A business unit wants its public domain resolved by Oracle's nameservers and the plan mentions the OC1 commerc
- OR-OCAA-1072-d2s4: An operations team wants DNS answers to fail over automatically between a primary endpoint and a standby endpo
- OR-OCAA-1072-d2s4: A global business wants its website to return different content to users in different countries and needs to k
- OR-OCAA-1072-d2s4: A Traffic Management steering policy has been attached to a zone and the team finds that the zone's own record
- OR-OCAA-1072-d2s4: A platform team wants to spread DNS queries across several regional endpoints to even out load rather than fai
- OR-OCAA-1072-d2s4: A network engineer building a Traffic Management policy needs to know the building blocks the policy is made f
- OR-OCAA-1072-d2s4: An architect is choosing between public and private DNS for a hybrid estate and needs the practical difference
- OR-OCAA-1072-d2s4: A governance review asks how the team proves that a public domain's names are being answered by the platform r
- OR-OCAA-1072-d2s5: A team must front a set of network appliances that need the client's real source address preserved, and it als
- OR-OCAA-1072-d2s5: An architect needs a load balancer that can terminate TLS and route on HTTP headers for a web application runn
- OR-OCAA-1072-d2s5: A customer is load balancing VoIP endpoints, IoT devices, and a trading platform, and all three need long-live
- OR-OCAA-1072-d2s5: An engineer is deploying a public load balancer in a region that has three availability domains and needs to k
- OR-OCAA-1072-d2s5: A network engineer sizing a public subnet for a load balancer has counted the addresses it will consume and wa
- OR-OCAA-1072-d2s5: An operations team wants to convert an AD-specific load balancer into a regional one during a redesign and nee
- OR-OCAA-1072-d2s5: A backend needs the real client address because it writes it to a log, but the load balancer terminates a TCP 
- OR-OCAA-1072-d2s5: A platform team wants a rolling upgrade of the application tier without dropping user requests, and needs the 
- OR-OCAA-1072-d2s5: A security team wants to protect a public application from SQL injection and cross-site scripting without chan
- OR-OCAA-1072-d2s5: An architect has an existing public load balancer and wants to add web application protection without rebuildi
- OR-OCAA-1072-d2s5: A business wants to block traffic from one country while still inspecting the remaining traffic for injection 
- OR-OCAA-1072-d2s5: An engineer is writing a WAF policy and needs to understand what the Allow and Check actions do when a rule ma
- OR-OCAA-1072-d2s5: A junior engineer is learning the Load Balancer service and needs to know the core objects the architect has t
- OR-OCAA-1072-d2s5: A business case for introducing a load balancer cites resilience, scalability, and faster maintenance windows.
- OR-OCAA-1072-d2s6: A customer cannot reach an Object Storage endpoint from an instance and wants to know whether the path would w
- OR-OCAA-1072-d2s6: An engineer runs a Network Path Analyzer test and finds the analysis lists only part of the network path that 
- OR-OCAA-1072-d2s6: A network architect wants a diagram of how the VCNs in a region are wired to each other and to the gateways be
- OR-OCAA-1072-d2s6: A customer with a very large estate opens the regional topology in the Network Visualizer and notices that som
- OR-OCAA-1072-d2s6: A security engineer needs to mirror the traffic reaching a load balancer into a monitoring tool, and needs to 
- OR-OCAA-1072-d2s6: A network engineer has created a capture filter and attached it to two different VTAPs, then edits the filter 
- OR-OCAA-1072-d2s6: A team runs a flow log and finds it is capturing far more traffic than the team can afford to store or process
- OR-OCAA-1072-d2s6: A customer wants to mirror traffic from a database system into a test appliance and needs to know which source
- OR-OCAA-1072-d2s6: An operations team is planning backups between two regions and wants the expected round-trip latency for each 
- OR-OCAA-1072-d2s6: A customer operates in a realm that contains a single region and asks why the Inter-Region Latency dashboard i
- OR-OCAA-1072-d2s6: An architect is reading the Inter-Region Latency figures and wants to be precise about what they actually meas
- OR-OCAA-1072-d2s6: A troubleshooting engineer wants to use Network Path Analyzer to validate a virtual network setup before any t
- OR-OCAA-1072-d2s6: A customer wants to capture only the traffic between two specific ports on a database system and mirror it for
- OR-OCAA-1072-d2s6: A network engineer needs to know how the VTAP service treats the two kinds of capture filter and why a mismatc
- OR-OCAA-1072-d3s1: A customer stores an audit database on a 200 GB block volume and needs predictable IOPS without paying for a p
- OR-OCAA-1072-d3s1: A bioinformatics workload needs a data volume that reaches the service ceiling of 300,000 IOPS per volume. Whi
- OR-OCAA-1072-d3s1: An engineer has a volume at 20 VPUs per GB and needs to work out its IOPS per GB without opening the console. 
- OR-OCAA-1072-d3s1: A customer wants to archive large log data on block volumes for the lowest possible cost and accepts sequentia
- OR-OCAA-1072-d3s1: A team wants to change the performance level of a live database volume without rebuilding the data. Which stat
- OR-OCAA-1072-d3s1: A platform team must keep the root disk of a stopped instance so it can be relaunched on a different shape nex
- OR-OCAA-1072-d3s1: An engineer is sizing the root disk for a Linux platform image launch and needs the rule that governs a custom
- OR-OCAA-1072-d3s1: A customer running a Windows application needs a larger root disk than the platform image default and wants to
- OR-OCAA-1072-d3s1: A security reviewer asks how block storage data is protected at rest in OCI by default and wants the documente
- OR-OCAA-1072-d3s1: A capacity planner is modelling the throughput a volume will deliver and needs the documented throughput formu
- OR-OCAA-1072-d3s1: A customer has attached a high performance volume to an instance and sees less IOPS than the volume level prom
- OR-OCAA-1072-d3s1: A customer attaches an Ultra High Performance volume and the attach operation fails, and the team wants to kno
- OR-OCAA-1072-d3s1: A platform team launches an instance and wants to understand what the boot volume performance level will be wi
- OR-OCAA-1072-d3s1: A support engineer has a boot volume that is suspect and wants to investigate it without destroying the eviden
- OR-OCAA-1072-d3s2: A database instance has a boot volume and three data volumes that must be recovered together after a corruptio
- OR-OCAA-1072-d3s2: A customer needs to restore a volume after its source availability domain has been evacuated and the source vo
- OR-OCAA-1072-d3s2: An operations team runs a backup overnight and finds the volume is locked for the duration of the run. Which d
- OR-OCAA-1072-d3s2: A capacity planner is choosing between full and incremental volume backups and needs to know the documented di
- OR-OCAA-1072-d3s2: A regulated customer needs a backup that an administrator cannot delete or shorten, and wants to know what the
- OR-OCAA-1072-d3s2: A company needs its block volumes replicated to a second region for disaster recovery and wants to know the ch
- OR-OCAA-1072-d3s2: A business analyst asks what recovery point objective the team should assume for cross-region block volume rep
- OR-OCAA-1072-d3s2: A platform team needs to grow a replicated data volume by 50 GB and has discovered the replica will complicate
- OR-OCAA-1072-d3s2: A team wants to understand the difference between what a backup and what replication each give the business wh
- OR-OCAA-1072-d3s2: A customer needs a nightly copy of a set of volumes to land in a second region without writing a scheduler for
- OR-OCAA-1072-d3s2: An architect is planning the recovery procedure for a volume group and needs to know what a volume group resto
- OR-OCAA-1072-d3s2: A governance team wants to record which volumes belong together so that backups and clones treat them as one u
- OR-OCAA-1072-d3s2: A customer needs a second copy of its volumes in another region for a migration project and wants to understan
- OR-OCAA-1072-d3s2: An architect is documenting the disaster recovery options for a volume that already has a nightly backup and n
- OR-OCAA-1072-d3s3: A platform team wants to store an application's logs for ninety days, read them occasionally, and then keep th
- OR-OCAA-1072-d3s3: An architect is choosing where to put a bucket and has noticed that the bucket it belongs to also contains col
- OR-OCAA-1072-d3s3: A data engineer moves objects from Standard to Infrequent Access and then on to Archive, and the finance team 
- OR-OCAA-1072-d3s3: A customer needs an audit trail showing that an object has not been altered for seven years, and the team must
- OR-OCAA-1072-d3s3: A compliance officer asks how a bucket retention rule decides how long each individual object is protected fro
- OR-OCAA-1072-d3s3: A customer has enabled object versioning on a bucket and the finance team asks how previous versions are bille
- OR-OCAA-1072-d3s3: A platform team needs a bucket in a security zone and the security policy team has flagged two requirements. W
- OR-OCAA-1072-d3s3: A partner must upload nightly backups to a bucket without holding any API credentials of its own. Which Object
- OR-OCAA-1072-d3s3: A team uploads a nightly archive with the CLI and notices each upload is split into parts that transfer in par
- OR-OCAA-1072-d3s3: A developer uploads a large object and wants to retry only the part that failed rather than the whole file. Wh
- OR-OCAA-1072-d3s3: A resource manager names buckets for dozens of workloads and needs to know the naming rules before scripting t
- OR-OCAA-1072-d3s3: A bucket stores compliance data for a business unit and the business unit wants a copy of the records in a sec
- OR-OCAA-1072-d3s3: An operations team wants its bucket to raise notifications when individual objects change, and needs to know t
- OR-OCAA-1072-d3s3: A security architect needs to confirm that objects cannot be nested inside one another and that each bucket ha
- OR-OCAA-1072-d3s4: A customer stores its data set in one region and must be able to read an up to date copy in a second region wi
- OR-OCAA-1072-d3s4: An engineer uploads a 500 MiB archive with the CLI and notices the console behaves differently from the comman
- OR-OCAA-1072-d3s4: A pipeline fails partway through uploading a large object and the operator wants to retry only the piece that 
- OR-OCAA-1072-d3s4: A storage administrator finds uncommitted multipart uploads consuming space in a bucket and wants to clear the
- OR-OCAA-1072-d3s4: A support team must give a customer a temporary link to a single object so they can download it without holdin
- OR-OCAA-1072-d3s4: A security reviewer asks what happens to a pre-authenticated request after the identity that created it has it
- OR-OCAA-1072-d3s4: A customer wants to share access to every object in a bucket rather than a single file, and needs to know whet
- OR-OCAA-1072-d3s4: A compliance team must prove that every object written to a bucket is copied to a second jurisdiction within m
- OR-OCAA-1072-d3s4: An architect needs to encrypt every object in a bucket with a key the customer controls and wants to know whic
- OR-OCAA-1072-d3s4: A platform team wants objects written to a bucket to be moved automatically into cheaper storage as they age. 
- OR-OCAA-1072-d3s4: A governance team needs to reorganise its Object Storage layout so that billing by business unit is possible f
- OR-OCAA-1072-d3s4: A team has many buckets and needs their names to be consistent and predictable for the automation it is writin
- OR-OCAA-1072-d3s4: An architect is planning the replication of a data set and needs to know whether the destination may sit in a 
- OR-OCAA-1072-d3s4: A data engineer needs to know when an upload can carry an explicit storage tier and what the bucket default al
- OR-OCAA-1072-d3s5: A customer has a subnet with 13 available IP addresses and wants to place several mount targets inside it. Wha
- OR-OCAA-1072-d3s5: A customer has a subnet with 13 available IP addresses and wants to place several mount targets in it. What do
- OR-OCAA-1072-d3s5: An architect wants one mount target to serve several file systems so that the subnet address space is not cons
- OR-OCAA-1072-d3s5: A customer needs one export to be read-write for the application and another export on the same mount target t
- OR-OCAA-1072-d3s5: A security engineer wants to stop a legitimate Unix root user from browsing the whole file system through an e
- OR-OCAA-1072-d3s5: A finance analyst compares the size shown on a file system with the value used for billing and finds they diff
- OR-OCAA-1072-d3s5: A platform team wants to stop one department from filling a shared file system and taking the service down for
- OR-OCAA-1072-d3s5: A customer wants scheduled nightly snapshots of a file system with automatic cleanup of the old ones. Which Fi
- OR-OCAA-1072-d3s5: A customer needs a separate copy of a file system that the application can use for testing without disturbing 
- OR-OCAA-1072-d3s5: An architect is documenting the layers that protect a File Storage deployment and wants the complete set of th
- OR-OCAA-1072-d3s5: A customer needs to move a file system into a different compartment so that a new team can take charge of its 
- OR-OCAA-1072-d3s5: An operations team wants to stop a destructive change to a file system while another team reviews its configur
- OR-OCAA-1072-d3s5: A customer needs to keep an extra copy of the snapshots taken for a file system so that they survive a problem
- OR-OCAA-1072-d3s5: A platform engineer wants to see how much of a file system's capacity is in use and which directories are resp
- OR-OCAA-1072-d4s1: A new engineer asks what a user can do before any administrator has written a policy in the tenancy. Which sta
- OR-OCAA-1072-d4s1: A platform team needs a group that can manage everything in the tenancy, and the architect wants to understand
- OR-OCAA-1072-d4s1: A security analyst is comparing the four policy verbs and needs the exact ordering and meaning of the least po
- OR-OCAA-1072-d4s1: A network team needs to manage every networking resource in a VCN and the architect wants a policy that keeps 
- OR-OCAA-1072-d4s1: A multi-team tenancy has a parent compartment with a child compartment beneath it, and the architect wants a g
- OR-OCAA-1072-d4s1: A delegate administrator has been given a compartment to run and the security team wants to know what that del
- OR-OCAA-1072-d4s1: A policy must grant a group access to a compartment that is two levels below the tenancy root. Which statement
- OR-OCAA-1072-d4s1: A tenancy administrator wants a policy statement to apply to two different groups at once and needs the exact 
- OR-OCAA-1072-d4s1: A platform team has a policy that refers to a group by a name that has been renamed, and the architect wants t
- OR-OCAA-1072-d4s1: A security reviewer asks where in the hierarchy a tenancy's users, groups, and policies are created and manage
- OR-OCAA-1072-d4s1: A data platform team needs its policies to work with a service that calls OCI APIs on the team's behalf. Which
- OR-OCAA-1072-d4s1: A platform architect is writing a policy for a group and needs the exact ordering of the statement elements in
- OR-OCAA-1072-d4s1: A network engineer is asked why a group with inspect on networking resources can already read the contents of 
- OR-OCAA-1072-d4s1: A governance review asks what happens when a service adds a new individual resource type to a family that a po
- OR-OCAA-1072-d4s2: An architect is deciding how to separate a development environment from a production environment for the same 
- OR-OCAA-1072-d4s2: A customer wants to delete the Default identity domain because it does not fit their structure. What does Orac
- OR-OCAA-1072-d4s2: An identity architect needs a script to create and update users inside an identity domain. Which API does Orac
- OR-OCAA-1072-d4s2: A product team wants end users to sign themselves up and use a social login on a consumer-facing application. 
- OR-OCAA-1072-d4s2: A platform team is planning a tenancy that must run the same application in two regions and needs one set of u
- OR-OCAA-1072-d4s2: An operations lead has been locked out of the console and the team needs to restore access for every user in a
- OR-OCAA-1072-d4s2: A security architect is documenting what an identity domain can hold and needs the complete list of its respon
- OR-OCAA-1072-d4s2: A new joiner needs access to the billing compartment and the team wants to add them without editing any policy
- OR-OCAA-1072-d4s2: A platform engineer has just created a user in the console and the security team wants to know what happens at
- OR-OCAA-1072-d4s2: A governance project needs to move a running production resource into a different compartment so that a new te
- OR-OCAA-1072-d4s2: A platform team has created many compartments and wants to organise them so that policies and quotas can be in
- OR-OCAA-1072-d4s2: A security reviewer asks how a customer's own identity domain is kept in step with the identity provider the c
- OR-OCAA-1072-d4s2: An administrator needs to understand what a domain type determines before choosing one for a new business unit
- OR-OCAA-1072-d4s2: A customer wants to keep a business unit's identities but stop the accounts signing in for a period. Which ide
- OR-OCAA-1072-d4s3: A platform team needs a group that can add and remove members from a user group but must not be able to create
- OR-OCAA-1072-d4s3: A security auditor asks why a group with only inspect on policies can read the full text of every policy state
- OR-OCAA-1072-d4s3: A team must launch an instance into a private subnet, and the architect is writing the policy. Which resource 
- OR-OCAA-1072-d4s3: A platform team wants a group to manage users in a tenancy but never to touch the Administrators group. Which 
- OR-OCAA-1072-d4s3: A developer writes a policy condition that names the bucket BucketA and tests it against a request for bucketA
- OR-OCAA-1072-d4s3: A policy grants use users in tenancy with a condition on target.group.name, and the team finds that ListUsers 
- OR-OCAA-1072-d4s3: A network team needs to change the route tables and security lists of the VCNs it owns. Which verb does Oracle
- OR-OCAA-1072-d4s3: A storage team wants a group to list the objects in a bucket and check their headers, but not download them. W
- OR-OCAA-1072-d4s3: A service integration needs a policy that grants a managed service the right to work with resources in a compa
- OR-OCAA-1072-d4s3: A data engineer needs a policy that allows only one specific API operation on a resource type. Which construct
- OR-OCAA-1072-d4s3: A platform architect is writing policies for two groups that each need part of the access needed to create a v
- OR-OCAA-1072-d4s3: A network team wants to peer two VCNs and add a dynamic routing gateway attachment, and the architect needs to
- OR-OCAA-1072-d4s3: A team is writing a policy and needs to know whether it can edit the statements of an existing policy. Which v
- OR-OCAA-1072-d4s3: A platform architect needs to know what the family resource types cover for a compute launch. Which statement 
- OR-OCAA-1072-d4s4: A platform team wants a group whose membership follows the tagging of the compute instances in an autoscaled p
- OR-OCAA-1072-d4s4: A tenant administrator writes a policy that names a dynamic group and grants it access, but the members of the
- OR-OCAA-1072-d4s4: An operations team deletes a dynamic group by mistake and recreates it with the same name, and the instances n
- OR-OCAA-1072-d4s4: A security team needs to restrict access to a set of Object Storage buckets to people signing in from the corp
- OR-OCAA-1072-d4s4: An architect is planning where to create a network source and needs to know the documented constraint on its l
- OR-OCAA-1072-d4s4: A governance review asks how the sign-in experience of an identity domain is controlled for a given network ra
- OR-OCAA-1072-d4s4: A platform team wants one policy statement to cover several groups, and to grant access only to resources carr
- OR-OCAA-1072-d4s4: An engineer is writing a tag-based policy and needs the exact variable syntax for a tag applied to the target 
- OR-OCAA-1072-d4s4: A security officer is assessing the risk of a tag-based policy and asks what happens when a tag is applied to 
- OR-OCAA-1072-d4s4: A platform team wants to grant access to a dynamic group based on a tag that is applied to the compartment its
- OR-OCAA-1072-d4s4: A security team is reviewing a dynamic group and needs to know what the service requires at creation time. Whi
- OR-OCAA-1072-d4s4: An operations team wants to confirm that a network source is doing what they think before they rely on it for 
- OR-OCAA-1072-d4s4: A platform team wants one statement to grant a whole department access, and wants to be able to revoke it for 
- OR-OCAA-1072-d4s4: A team is enabling tag-based policies for the first time and wants guidance on the governance step that must c

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
