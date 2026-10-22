# CCNP-DC — CCNP Data Center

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

- **Exam code:** CCNP-DC
- **Course slug:** ccnp-dc
- **Examining body:** Cisco
- **The bank has 195 questions. The floor is 300, so it needs 105 more — this round should bring 40.**

## The published blueprint

Network (25%)
Compute (25%)
Storage Network (20%)
Automation and Artificial Intelligence (15%)
Security (15%)

## Where the facts come from

- certificationPage: https://www.cisco.com/site/us/en/learn/training-certifications/exams/dccor.html
- examTopics: https://learningnetwork.cisco.com/s/dccor-exam-topics
- examTopicsPdf: https://learningcontent.cisco.com/documents/marketing/exam-topics/350-601-DCCOR-v1.2.pdf
- examTutorial: https://learningnetwork.cisco.com/s/certification-exam-tutorials

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CCNP-DC-d1s1 — 1.1-1.3 Routing, switching and overlay protocols   (domain: Domain 1: Network; 27 questions already)
- CCNP-DC-d1s2 — 1.4-1.11 ACI, packet flow, cloud models, updates and assurance   (domain: Domain 1: Network; 22 questions already)
- CCNP-DC-d2s1 — 2.1-2.2 UCS rack servers and blade chassis   (domain: Domain 2: Compute; 25 questions already)
- CCNP-DC-d2s2 — 2.3-2.6 UCS-X, firmware, configuration management and monitoring   (domain: Domain 2: Compute; 24 questions already)
- CCNP-DC-d3s1 — 3.1 Fibre Channel implementation   (domain: Domain 3: Storage Network; 21 questions already)
- CCNP-DC-d3s2 — 3.2-3.4 Network storage systems, updates and monitoring   (domain: Domain 3: Storage Network; 18 questions already)
- CCNP-DC-d4s1 — 4.1 Automation and scripting tools   (domain: Domain 4: Automation and Artificial Intelligence; 15 questions already)
- CCNP-DC-d4s2 — 4.2-4.3 Orchestration technologies and AI infrastructure   (domain: Domain 4: Automation and Artificial Intelligence; 14 questions already)
- CCNP-DC-d5s1 — 5.1 Network security   (domain: Domain 5: Security; 16 questions already)
- CCNP-DC-d5s2 — 5.2-5.3 Compute and storage security   (domain: Domain 5: Security; 13 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CCNP-DC-d1s1: A network engineer is verifying route-selection behavior on a Cisco NX-OS switch running OSPF, EIGRP, BGP, sta
- CCNP-DC-d1s1: A network team is maintaining redundant Layer 2 gateways for a production VLAN. After the active router fails 
- CCNP-DC-d1s1: An administrator is preparing a pair of routers for first-time VRRP operation in a data center segment. One ro
- CCNP-DC-d1s1: During a GLBP design review for a critical server VLAN, the team is clarifying which role responds to ARP requ
- CCNP-DC-d1s1: A network engineer is troubleshooting two equal-cost BGP paths received by a Cisco router and reviewing the or
- CCNP-DC-d1s1: A network engineer is designing multicast for a video service and must avoid relying on a rendezvous point. Th
- CCNP-DC-d1s1: During a campus migration, a network engineer reviews the first-generation HSRP configuration on broadcast LAN
- CCNP-DC-d1s1: After an RSTP topology change, a network engineer observes that a designated port should resume forwarding qui
- CCNP-DC-d1s1: An access switch connects end devices to a campus VLAN, and the network team wants to reduce the risk of a rog
- CCNP-DC-d1s1: A network engineer is building an LACP port channel on a data-center switch and must distinguish negotiated me
- CCNP-DC-d1s1: During a vPC deployment, the primary and secondary devices lose their normal peer-link path. Identify the traf
- CCNP-DC-d1s1: In an access network, spanning tree is converging across a pair of switches configured as virtual Port Channel
- CCNP-DC-d1s1: When troubleshooting a VXLAN overlay between two VTEPs, you inspect UDP traffic leaving the encapsulating devi
- CCNP-DC-d1s1: A network engineer is allocating overlay segment identifiers for a VXLAN fabric and must choose a value width 
- CCNP-DC-d1s1: In a BGP EVPN fabric, a VTEP must learn which remote VTEPs participate in a VNI before sending broadcast, unkn
- CCNP-DC-d1s1: After an engineer enables VXLAN EVPN across a leaf-and-spine data center, hosts on several VLANs must use the 
- CCNP-DC-d1s1: A network architect is selecting a standards-based link aggregation protocol for two NX-OS switches connected 
- CCNP-DC-d1s1: An OSPF engineer reviews a topology containing a totally stubby area connected to an area border router. Devic
- CCNP-DC-d1s1: A large enterprise uses several internal BGP routers within one autonomous system. Maintaining a full mesh of 
- CCNP-DC-d1s1: A branch office advertises its partner network through a distribution router that also carries other areas. Th
- CCNP-DC-d1s1: The operations team is debugging an IPv6 network and needs to know where OSPFv3 sends its messages, since the 
- CCNP-DC-d1s1: A network engineer is reviewing why one path to a customer prefix was chosen over another, and needs to know w
- CCNP-DC-d1s1: An engineer has two egress paths from the same autonomous system and needs to influence which one the internal
- CCNP-DC-d1s1: Two Nexus switches are cabled with four links and the team wants them aggregated. One side brings the links up
- CCNP-DC-d1s1: The data centre team has deployed a virtual Port Channel so that two switches present one logical device to th
- CCNP-DC-d1s1: In a VXLAN EVPN fabric the leaf switches must learn which MAC addresses exist in each VNI before they can forw
- CCNP-DC-d1s1: A video service must reach receivers across a routed network without a rendezvous point, and the receivers joi
- CCNP-DC-d1s2: A network architect is documenting the ACI object hierarchy for a new data center. Which sequence correctly sh
- CCNP-DC-d1s2: An application team needs a model that provides a managed runtime but still allows the team to deploy and mana
- CCNP-DC-d1s2: A cloud program manager is classifying deployments under the NIST cloud model and encounters an environment sh
- CCNP-DC-d1s2: A security engineer reviews an ACI fabric where applications in separate EPGs need east-west access. The desig
- CCNP-DC-d1s2: A data center engineer must apply common interface settings to many access ports in ACI, including CDP, LLDP, 
- CCNP-DC-d1s2: An ACI fabric administrator configures integration with a vCenter cluster so that virtual machines can be disc
- CCNP-DC-d1s2: An ACI administrator wants virtual machines to enter the appropriate EPG automatically when they are created o
- CCNP-DC-d1s2: A Nexus switch administrator must update the field-programmable devices on its line cards and fabric modules w
- CCNP-DC-d1s2: During a scheduled patch on a Nexus switch, engineers confirm that the device continues forwarding production 
- CCNP-DC-d1s2: Before modifying a Nexus switch configuration, an administrator wants to save the current running configuratio
- CCNP-DC-d1s2: During an ACI incident review, a network engineer compares the switches’ SNMP interface counters with exported
- CCNP-DC-d1s2: A network assurance team is evaluating telemetry for a routed fabric. The team wants subscribed device data to
- CCNP-DC-d1s2: An NX-OS fabric engineer must capture live traffic from selected access ports without disrupting production fo
- CCNP-DC-d1s2: During a data center migration, an administrator uses Cisco Nexus Dashboard to onboard a separate pair of stan
- CCNP-DC-d1s2: In a VXLAN EVPN fabric, a newly attached host sends broadcast and unknown unicast traffic through its local le
- CCNP-DC-d1s2: A customer is comparing cloud delivery models for a workload running on a dedicated virtual machine. The custo
- CCNP-DC-d1s2: An ACI fabric administrator is validating Layer 2 behavior for a new tenant segment. Unknown unicast packets, 
- CCNP-DC-d1s2: A security team wants a tenant's application endpoints to reach nothing except each other, even if a misconfig
- CCNP-DC-d1s2: The fabric team needs the IPv4 and IPv6 prefixes of a tenant to be advertised to the routed outside and to be 
- CCNP-DC-d1s2: A customer is comparing delivery models for a workload that must run on a dedicated machine in the customer's 
- CCNP-DC-d1s2: The operations team wants a service in the data centre fabric that continuously analyses the state of the fabr
- CCNP-DC-d1s2: A telemetry collector wants device state delivered on a schedule, using a structured schema over gRPC rather t
- CCNP-DC-d2s1: During a new Cisco UCS deployment, a network engineer inspects a fabric interconnect before configuring its up
- CCNP-DC-d2s1: In a campus data center, a consultant reviews spanning-tree behavior on a Cisco UCS fabric interconnect that h
- CCNP-DC-d2s1: A data center architect is designing a Cisco UCS fabric uplink and wants one interconnect port type to support
- CCNP-DC-d2s1: An administrator creates a service profile for a new Cisco UCS server and must provide the logical identity va
- CCNP-DC-d2s1: A Cisco UCS administrator wants qualifying physical servers to be placed into a pool automatically for later s
- CCNP-DC-d2s1: A data center administrator must ensure that a rack server uses the required boot devices in a defined sequenc
- CCNP-DC-d2s1: A storage administrator is building a resilient boot configuration for a UCS server whose primary SAN target m
- CCNP-DC-d2s1: A UCS administrator changes an updating template that is associated with several existing service profiles. Th
- CCNP-DC-d2s1: During a hardware maintenance review, an administrator must define how a UCS server should respond when a main
- CCNP-DC-d2s1: Before returning a UCS server to a reusable hardware pool, an administrator must apply the organization's clea
- CCNP-DC-d2s1: A UCS-managed server has a vNIC configured with fabric failover enabled. During a planned maintenance window, 
- CCNP-DC-d2s1: A network engineer is classifying storage, web, and background traffic entering a UCS LAN. The design must pla
- CCNP-DC-d2s1: An engineer is inspecting a populated UCS blade chassis and needs to identify the component that carries serve
- CCNP-DC-d2s1: A data center operator must perform local administration of a standalone Cisco UCS C-Series rack server, inclu
- CCNP-DC-d2s1: After installing a C-Series rack server, a technician needs remote access to the server's operating-system con
- CCNP-DC-d2s1: A company uses Cisco UCS Manager and wants each department to receive delegated control over its own policies,
- CCNP-DC-d2s1: A UCS administrator must standardize how a vNIC discovers neighboring devices and how its MAC address is regis
- CCNP-DC-d2s1: A finance application on the UCS LAN must keep its traffic ahead of the backup traffic when the uplink becomes
- CCNP-DC-d2s1: The team needs a block of addresses that the hypervisor can assign to the virtual machines it hosts, and the a
- CCNP-DC-d2s1: After a power supply failure the site team has to know whether the server should power on by itself, stay off,
- CCNP-DC-d2s1: The administrator must change the firmware boot order and the hypervisor configuration that a server will use 
- CCNP-DC-d2s1: A maintenance window is about to start on a server and the operations lead wants the actions that the system s
- CCNP-DC-d2s1: A server profile must reach a storage array over Fibre Channel, and the team has to define the connectivity, t
- CCNP-DC-d2s1: The team wants to prepare service configurations for a set of servers that have not arrived yet, so that hardw
- CCNP-DC-d2s1: The architects are describing a UCS domain and need the name of the component that holds the shared policy, th
- CCNP-DC-d2s2: A data center team is planning a refresh that requires high-density, programmable compute nodes. The architect
- CCNP-DC-d2s2: A UCS X-Series installation must be managed through Cisco Intersight rather than the embedded service. The adm
- CCNP-DC-d2s2: A security architect must select a Cisco Intersight operating model for a regulated environment. The design te
- CCNP-DC-d2s2: An operations team reviews collected inventory, configuration, and health data for a UCS X-Series environment.
- CCNP-DC-d2s2: A server administrator must ensure that a newly discovered UCS server receives a defined set of BIOS and adapt
- CCNP-DC-d2s2: A UCS domain is scheduled for a coordinated firmware refresh. The administrator must identify the first upgrad
- CCNP-DC-d2s2: Before replacing the equipment supporting a UCS domain, an administrator must create a backup that can restore
- CCNP-DC-d2s2: An administrator is moving a proven UCS design to another domain and needs a portable record of organizations,
- CCNP-DC-d2s2: A systems team is automating classic UCS Manager tasks for profiles, pools, and policies. The interface must b
- CCNP-DC-d2s2: An administrator is confirming where management services run in a redundant UCS fabric cluster. The design use
- CCNP-DC-d2s2: A UCS domain has primary and secondary fabric interconnects. An administrator needs to locate the authoritativ
- CCNP-DC-d2s2: A data center architect is reviewing the CCNP Data Center blueprint for compute infrastructure monitoring. Whi
- CCNP-DC-d2s2: A new host firmware package is downloaded to a UCS-managed server and associated with its service profile. Whe
- CCNP-DC-d2s2: A regulated organization requires its management data to remain on premises while retaining access to the Cisc
- CCNP-DC-d2s2: After hardware failure, a UCS service profile is associated with a replacement server. Which mechanism preserv
- CCNP-DC-d2s2: A data center administrator must deploy and operate Kubernetes clusters across on-premises and cloud environme
- CCNP-DC-d2s2: The asset team must produce a single list of every device, its model, its serial number and the software it ru
- CCNP-DC-d2s2: After a configuration change the security team must know where the running configuration no longer matches the
- CCNP-DC-d2s2: A support case has been raised with the vendor and the engineer must attach the diagnostic data from the affec
- CCNP-DC-d2s2: The operations manager wants one page that shows how the whole estate is doing, with the active faults and the
- CCNP-DC-d2s2: A scheduled refresh must update the shared infrastructure of the domain, including the chassis and the fabric 
- CCNP-DC-d2s2: The platform team must forward the alerts raised by the UCS estate into the company service management system 
- CCNP-DC-d2s2: A team is rolling out compute nodes and wants the firmware versions and the configuration that every node shou
- CCNP-DC-d2s2: New servers have been racked and cabled into the domain, and the administrator must bring them into the invent
- CCNP-DC-d3s1: Which process assigns an FCID to a host adapter when it joins a Fibre Channel fabric?
- CCNP-DC-d3s1: During a fabric review, an engineer sees an identifier assigned to a host's N_Port in the login output. The en
- CCNP-DC-d3s1: A storage host connects through a Fibre Channel switch and performs a fabric login. The switch assigns a VSAN 
- CCNP-DC-d3s1: Two data center switches support VSANs, but the design team wants to carry traffic for several of them over th
- CCNP-DC-d3s1: How is WWN-based (soft) zoning enforced?
- CCNP-DC-d3s1: As a storage administrator, you need to determine where a Fibre Channel hard zone is enforced after a host was
- CCNP-DC-d3s1: A storage team is redesigning Fibre Channel zones across two switches to reduce unauthorized paths and simplif
- CCNP-DC-d3s1: After adding a Fibre Channel zone to a Cisco fabric, the administrator sees that traffic still follows the pre
- CCNP-DC-d3s1: A Cisco Fibre Channel fabric administrator is comparing classic zoning with enhanced zoning during a maintenan
- CCNP-DC-d3s1: During a Cisco Fibre Channel fabric review, the administrator is checking how zone-set and zoning data are syn
- CCNP-DC-d3s1: A storage administrator is troubleshooting host discovery in a Fibre Channel fabric. Which information must th
- CCNP-DC-d3s1: A Fibre Channel administrator wants zone definitions to use recognizable storage identifiers while retaining t
- CCNP-DC-d3s1: An NPV edge switch is connected to a core Fibre Channel switch, and a new host must log in and discover storag
- CCNP-DC-d3s1: A hypervisor requires each virtual machine to appear as an independent Fibre Channel endpoint on one physical 
- CCNP-DC-d3s1: During startup of a multi-switch Fibre Channel fabric, the switches must identify one member to allocate uniqu
- CCNP-DC-d3s1: A storage administrator is designing a consolidated Fibre Channel fabric for two departments that require sepa
- CCNP-DC-d3s1: A data center operator needs to increase throughput and add resilience between two Fibre Channel switches. Sev
- CCNP-DC-d3s1: During a fabric review, an engineer finds ports that have not been assigned to a configured VSAN. Which reserv
- CCNP-DC-d3s1: The storage team is writing a host configuration and needs the identifier that the manufacturer assigns to an 
- CCNP-DC-d3s1: A host has joined the fibre fabric and now asks the name server which storage it is allowed to log in to, befo
- CCNP-DC-d3s1: The administrator is configuring a Fibre Channel port on a Nexus switch and must set the VSAN it belongs to an
- CCNP-DC-d3s2: Which TCP port does iSCSI use for its data and control traffic?
- CCNP-DC-d3s2: A Linux server must mount a shared filesystem from a Unix storage server, and the network team is identifying 
- CCNP-DC-d3s2: A storage team is selecting a protocol so a server can present remote capacity as a local disk and send block-
- CCNP-DC-d3s2: During an iSCSI deployment, the storage administrator must verify an initiator's identity before the target gr
- CCNP-DC-d3s2: A host connects to an iSCSI array through two independent network paths, and operations requires continued LUN
- CCNP-DC-d3s2: A Linux administrator exports a home directory over NFS, but remote users should not be able to modify server 
- CCNP-DC-d3s2: An iSCSI administrator is preparing a new host and needs to locate available storage services before creating 
- CCNP-DC-d3s2: An administrator on a production Fibre Channel switch must install a new system image during a maintenance win
- CCNP-DC-d3s2: During a maintenance review of a Fibre Channel switch, the administrator has applied an EPLD update to a modul
- CCNP-DC-d3s2: After a performance issue is suspected, a storage administrator must capture selected Fibre Channel frames for
- CCNP-DC-d3s2: A data center architect opens Cisco Nexus Dashboard to review telemetry from an NX-OS fabric, identify anomali
- CCNP-DC-d3s2: During storage testing, an iSCSI initiator opens several TCP connections to the same target port. The architec
- CCNP-DC-d3s2: A storage engineer is tuning an iSCSI path between a host and a SAN array and wants to reduce packet-processin
- CCNP-DC-d3s2: A company operates two Fibre Channel fabrics at separate data center sites and wants to extend connectivity ac
- CCNP-DC-d3s2: A storage team is using iSCSI over the data centre network and one of the paths to the array has failed, so th
- CCNP-DC-d3s2: The file server team wants a shared export to appear under a directory only when a user first opens a file in 
- CCNP-DC-d3s2: The firewall team must write a rule for the storage cluster and wants the smallest number of ports for the NFS
- CCNP-DC-d3s2: The change window allows a storage switch to take a new image, but the production traffic must keep flowing wh
- CCNP-DC-d4s1: An NX-OS engineer must trigger a scripted response when a configured CLI command pattern or syslog message app
- CCNP-DC-d4s1: A network administrator needs a recurring action to run automatically without a screen-scraping tool. The acti
- CCNP-DC-d4s1: During an automation design review, a developer needs to run a Python script on a Nexus switch while keeping i
- CCNP-DC-d4s1: After enabling on-box automation on an NX-OS switch, a team compares the Guest Shell with the native bash shel
- CCNP-DC-d4s1: A monitoring platform sends CLI-style requests to the NX-OS NX-API interface and must parse the returned paylo
- CCNP-DC-d4s1: A data center engineer must retrieve the output of a show command from an NX-OS switch through its management 
- CCNP-DC-d4s1: Before developing a client for a Nexus switch, a network engineer opens the switch-provided web interface to c
- CCNP-DC-d4s1: An engineer creates a Python script that runs directly on a Nexus switch and needs to execute show commands wh
- CCNP-DC-d4s1: An automation client must log in to a Nexus switch through the REST or NX-API service and reuse its authentica
- CCNP-DC-d4s1: A data center engineer is building an EEM applet that responds to a specific switch event and then runs the re
- CCNP-DC-d4s1: A data center engineer must configure an NX-OS switch so a set of operational commands runs at a designated ti
- CCNP-DC-d4s1: A network automation engineer is integrating a Cisco Nexus switch with an external controller. The controller 
- CCNP-DC-d4s1: A security reviewer is checking the default remote-access capabilities of a newly deployed NX-OS switch before
- CCNP-DC-d4s1: A network operations team wants to automate configuration across several NX-OS switches from a central control
- CCNP-DC-d4s1: A newly installed Nexus switch has no startup configuration and must obtain its software, baseline configurati
- CCNP-DC-d4s2: A platform team is standardizing infrastructure automation across data-center resources. It needs a declarativ
- CCNP-DC-d4s2: An engineer has defined infrastructure resources in Terraform and must assess their effect before making any c
- CCNP-DC-d4s2: A Windows systems engineer must automate Cisco UCS Manager from PowerShell while maintaining access to UCS ope
- CCNP-DC-d4s2: A network engineer uses Ansible to configure NX-OS switches and wants repeated runs to avoid unnecessary chang
- CCNP-DC-d4s2: A data-center architect needs to design, provision, and maintain an NX-OS VXLAN EVPN fabric from a central gra
- CCNP-DC-d4s2: A data center architect is integrating an application with Cisco ACI through the APIC REST API and must addres
- CCNP-DC-d4s2: A network automation engineer is running Ansible NX-OS modules against a device that supports several access m
- CCNP-DC-d4s2: An application developer must call the APIC REST API from a monitoring system. The developer needs to authenti
- CCNP-DC-d4s2: A data center engineer is designing an Ethernet fabric for latency-sensitive RDMA workloads using RoCEv2. The 
- CCNP-DC-d4s2: A data center architect is evaluating congestion handling in an Ethernet fabric where switches should notify s
- CCNP-DC-d4s2: A data center architect is building a new fabric for tightly coupled GPU training. Which design should be sele
- CCNP-DC-d4s2: A network engineer is selecting leaf and spine switch ports for a newly deployed AI cluster that will connect 
- CCNP-DC-d4s2: During an AI training run, engineers notice that occasional network jitter extends the time required to comple
- CCNP-DC-d4s2: An AI cluster operator wants RDMA-based accelerator traffic to traverse the existing Ethernet leaf-spine netwo
- CCNP-DC-d5s1: A network administrator must select a device administration protocol that protects the complete packet payload
- CCNP-DC-d5s1: A network engineer is configuring TACACS+ access for routers and switches in a data center. The security polic
- CCNP-DC-d5s1: A data center team is reviewing how access to switch configuration commands is controlled on a Cisco device. T
- CCNP-DC-d5s1: A data center engineer enables DHCP snooping on an access switch and identifies a port connected to a legitima
- CCNP-DC-d5s1: A security engineer enables dynamic ARP inspection on data center access switches to reduce ARP spoofing. The 
- CCNP-DC-d5s1: A network engineer secures a user access switch port where unauthorized devices may attempt to send traffic wi
- CCNP-DC-d5s1: A security analyst reviews a switch access port that must accept traffic from a defined set of workstations. W
- CCNP-DC-d5s1: A network administrator needs authentication keys for a routing protocol that can change on a schedule without
- CCNP-DC-d5s1: An engineer must protect traffic across a trusted Ethernet link between two adjacent switches. The design shou
- CCNP-DC-d5s1: Two directly connected switches are establishing MACsec protection for an Ethernet link. The design requires t
- CCNP-DC-d5s1: During a maintenance window, the TACACS servers backing an NX-OS device become unreachable. The platform still
- CCNP-DC-d5s1: An ACI administrator is building a contract to allow approved database traffic while excluding other flows. Wh
- CCNP-DC-d5s1: An operations lead is reviewing an ACI contract between two endpoint groups and needs the correct terminology 
- CCNP-DC-d5s1: A data center engineer is choosing a remote administration protocol for NX-OS devices reached across a shared 
- CCNP-DC-d5s1: An ACI administrator needs one security policy to be consumed by endpoint groups in several separate tenants. 
- CCNP-DC-d5s1: During a data center security review, a network engineer must identify how a MACsec secure channel is distingu
- CCNP-DC-d5s2: A systems engineer is configuring a Cisco UCS Manager appliance for a data center team that uses centralized i
- CCNP-DC-d5s2: A data center administrator is reviewing role-based access control in Cisco UCS Manager. The administrator nee
- CCNP-DC-d5s2: A network engineer is reviewing the built-in roles available on a Cisco Nexus switch running NX-OS. The engine
- CCNP-DC-d5s2: A storage engineer is hardening a Cisco MDS Fibre Channel fabric. The engineer must restrict access to a selec
- CCNP-DC-d5s2: A storage architect is strengthening switch membership controls in a Cisco MDS fabric. The architect wants int
- CCNP-DC-d5s2: A network architect is preventing a rogue Fibre Channel switch from joining an authorized inter-switch link. W
- CCNP-DC-d5s2: An administrator needs to grant a support team limited access to selected NX-OS commands without granting a bu
- CCNP-DC-d5s2: In a multi-tenant UCS deployment, a security administrator must limit one delegated role to a chosen organizat
- CCNP-DC-d5s2: Two Fibre Channel hosts are not members of any active zone in an MDS fabric. The administrator needs to determ
- CCNP-DC-d5s2: A storage engineer is reviewing MDS safeguards used to reduce connection risk from unauthorized hosts and swit
- CCNP-DC-d5s2: During a security audit of an MDS-based Fibre Channel fabric, the team needs authentication, configuration, an
- CCNP-DC-d5s2: A storage administrator must ensure that a specific host world wide port name can access the Fibre Channel fab
- CCNP-DC-d5s2: A security team is reviewing local administrator accounts in Cisco UCS Manager and needs consistent limits on 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
