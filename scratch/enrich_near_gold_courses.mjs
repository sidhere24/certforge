import fs from 'node:fs';

const courseEnrichments = [
  {
    file: 'seed/courses/ccna.json',
    pairs: [
      {
        orig: "What is the maximum total channel length for 1000BASE-T copper cabling?",
        repl: "A network technician is installing Cat6 UTP copper horizontal and patch cabling between a wiring closet patch panel and end-user work area outlets for a 1000BASE-T gigabit Ethernet deployment. According to the ANSI/TIA-568 standard, what is the maximum permissible total channel length?"
      },
      {
        orig: "What is the default VLAN on a Cisco switch?",
        repl: "An engineer boots a factory-default Cisco Catalyst switch out of the box and connects multiple access workstations to the switchports without entering configuration commands. By default, which VLAN is assigned to all operational switchports and handles untagged management traffic?"
      },
      {
        orig: "Which virtualization technology shares the host operating system kernel among containers?",
        repl: "An enterprise infrastructure architect evaluates compute isolation models to package microservices efficiently. Which virtualization technology uses OS-level namespaces and control groups (cgroups) to share the underlying host operating system kernel among isolated user spaces?"
      },
      {
        orig: "Which of the following are valid private IPv4 address ranges defined in RFC 1918?",
        repl: "A network administrator is designing an internal corporate addressing plan that will never be directly routed across the public Internet. Which of the following address blocks are reserved as private IPv4 address spaces under RFC 1918?"
      },
      {
        orig: "Which protocol resolves a known IPv4 address to a MAC address?",
        repl: "When a host prepares to transmit an IP packet to another host on the same local broadcast domain, it must encapsulate the frame with the destination Data Link hardware address. Which protocol resolves a known IPv4 address to its corresponding MAC address?"
      },
      {
        orig: "What is the primary function of a router in an IP network?",
        repl: "During a network architecture design review, an engineer explains the roles of various intermediary devices. What is the primary operational function of a router operating at Layer 3 in an enterprise IP internetwork?"
      },
      {
        orig: "Which switching method forwards the frame as soon as the destination MAC address is read?",
        repl: "A financial trading firm requires ultra-low latency packet forwarding on its top-of-rack switches. Which switching method forwards an Ethernet frame immediately after parsing the destination MAC address without buffering or FCS error checking?"
      },
      {
        orig: "What is the administrative distance of OSPF in Cisco IOS?",
        repl: "A Cisco router learns routes to the same destination network prefix from multiple dynamic routing protocols concurrently. In Cisco IOS, what is the default administrative distance assigned to OSPF routes when selecting the best path for the routing table?"
      }
    ]
  },
  {
    file: 'seed/courses/ccna-automation.json',
    pairs: [
      {
        orig: "A script receives HTTP 429 from an API. Which statements are true?",
        repl: "A Python network automation script queries the Cisco DNA Center / Catalyst Center REST API to collect telemetry across 500 switches. The script begins receiving HTTP 429 responses from the server. What does this status code indicate, and how should the script respond?"
      },
      {
        orig: "A parser receives an XML document describing interfaces. Which statements about XML are true?",
        repl: "A network automation engineer is building a custom Python parser to process network interface operational data retrieved from network switches via NETCONF. Which statement accurately describes the characteristics and syntax rules of XML documents?"
      },
      {
        orig: "A merge fails because two branches changed the same lines. Which statements about the situation are true?",
        repl: "Two developers independently modify the same Jinja2 switch configuration template on separate Git topic branches. When attempting to merge the branches, a merge conflict occurs. Which statement accurately describes how Git handles this situation?"
      },
      {
        orig: "Which data encoding format uses human-readable key-value pairs formatted with curly braces and colons?",
        repl: "A DevOps engineer is inspecting payload structures returned by a REST API endpoint. Which data serialization format organizes data into human-readable key-value pairs and ordered lists using curly braces, square brackets, and colons?"
      },
      {
        orig: "Which configuration management tool uses an agentless architecture over SSH and YAML playbooks?",
        repl: "An enterprise NetDevOps team wants to automate switch configuration pushes across legacy routers without installing client software daemons on each target network device. Which configuration management tool operates agentlessly over SSH using YAML playbooks?"
      }
    ]
  },
  {
    file: 'seed/courses/ccnp-auto.json',
    pairs: [
      {
        orig: "Which file records the dependency lock information for Terraform providers?",
        repl: "A NetDevOps engineer executes terraform init in a repository managing Cisco ACI tenant configurations. Which file is generated and managed by Terraform to lock provider dependencies, official source hashes, and exact version constraints?"
      },
      {
        orig: "What does terraform import do when onboarding devices that already exist in Catalyst Center?",
        repl: "An automation team transitions existing manually configured Cisco Catalyst Center fabric settings to Infrastructure as Code. When using the `terraform import` command, what action does Terraform execute regarding state and configuration files?"
      },
      {
        orig: "Which HTTP method does RESTCONF use to partially update an existing resource?",
        repl: "An automation engineer uses a RESTCONF client to modify specific leaf node attributes on an IOS XE router without replacing the entire target YANG data branch. Which HTTP method is specifically defined in RFC 8040 for partial resource updates?"
      },
      {
        orig: "Which YANG statement defines a leaf node that can hold a single value?",
        repl: "When creating a custom YANG data model to represent router interface properties, a network software engineer needs to define an endpoint element that stores exactly one data value of a specified type. Which YANG keyword must be declared?"
      },
      {
        orig: "Which protocol uses SSH as its mandatory transport layer to exchange XML-encoded RPC messages with network devices?",
        repl: "An enterprise automation framework requires an IETF-standardized protocol that operates securely over SSH on port 830, using XML-framed Remote Procedure Calls (RPCs) to manipulate candidate and running datastores. Which protocol is being utilized?"
      }
    ]
  },
  {
    file: 'seed/courses/ccst-cyb.json',
    pairs: [
      {
        orig: "What is an exploit?",
        repl: "During an enterprise cybersecurity orientation, a security analyst defines fundamental threat taxonomy concepts for junior operators. Which statement best defines an exploit in the context of computer security and vulnerability management?"
      },
      {
        orig: "In risk management, risk is most commonly expressed as a function of which two factors?",
        repl: "An organization conducts an annual cybersecurity risk assessment following the NIST Risk Management Framework. In qualitative and quantitative risk analysis, risk is most commonly evaluated as a function of which two core components?"
      },
      {
        orig: "Which statement about symmetric encryption is correct?",
        repl: "An information security engineer evaluates cryptographic algorithms for bulk database file encryption. Which statement accurately describes the core operational characteristics and key handling of symmetric encryption algorithms like AES?"
      },
      {
        orig: "What is the primary objective of the CIA triad in information security?",
        repl: "During a security policy review for a new banking application, the Chief Information Security Officer emphasizes foundational security objectives. What is the primary purpose of the Confidentiality, Integrity, and Availability (CIA) triad?"
      },
      {
        orig: "Which type of malware disguises itself as legitimate software to deceive users into installing it?",
        repl: "An incident response team analyzes an endpoint infected after an employee downloaded an executable masquerading as a PDF document viewer. Which classification of malware disguises malicious functionality inside seemingly benign, legitimate software?"
      }
    ]
  },
  {
    file: 'seed/courses/cka.json',
    pairs: [
      {
        orig: "Which command takes a restorable snapshot of an etcd data store?",
        repl: "A Kubernetes cluster administrator needs to perform an urgent pre-upgrade backup of the stacked etcd datastore on a control plane node. Which etcdctl command creates an atomic, restorable snapshot of the cluster state?"
      },
      {
        orig: "Which etcd topology runs etcd members on the same machines as the control plane components?",
        repl: "When architecting a high-availability production Kubernetes cluster using kubeadm, an administrator must select an etcd deployment pattern. Which etcd topology co-locates etcd member instances directly on the control plane nodes alongside the API server?"
      },
      {
        orig: "Which of the following are valid subject kinds in an RBAC RoleBinding or ClusterRoleBinding?",
        repl: "A Kubernetes security administrator is configuring fine-grained Role-Based Access Control (RBAC) to grant namespace permissions. Which of the following represent valid Subject kinds that can be bound to a Role using a RoleBinding or ClusterRoleBinding?"
      },
      {
        orig: "Which kube-scheduler algorithm phase filters out nodes that do not meet pod resource requirements?",
        repl: "When the Kubernetes kube-scheduler evaluates eligible worker nodes to schedule a newly created Pod, it runs a two-step cycle. Which scheduling phase examines node taints, ports, and resource availability to eliminate unsuitable nodes?"
      },
      {
        orig: "Which component is responsible for allocating IP addresses to Pods and attaching them to the network?",
        repl: "When a container runtime creates a new Pod sandbox on a Kubernetes worker node, which component is invoked to configure virtual network interfaces, allocate pod IP addresses, and connect the container to the cluster network overlay?"
      }
    ]
  },
  {
    file: 'seed/courses/ckad.json',
    pairs: [
      {
        orig: "A developer writes a Job manifest and sets spec.template.spec.restartPolicy to Always. What happens?",
        repl: "A developer writes a Kubernetes batch Job manifest and accidentally configures spec.template.spec.restartPolicy to Always. What occurs when the developer attempts to apply this manifest to the cluster using kubectl apply?"
      },
      {
        orig: "Two Pods on different nodes need to read and write the same persistent data. Which volume access mode supports this?",
        repl: "A multi-instance reporting application requires two Pods scheduled across distinct Kubernetes worker nodes to simultaneously read and write shared log files on the same underlying volume. Which PersistentVolume access mode must the storage class and volume support?"
      },
      {
        orig: "A CronJob must not create overlapping Jobs if a previous run exceeds the scheduled interval. Which field controls this?",
        repl: "A data pipeline team schedules a periodic reconciliation CronJob in Kubernetes that runs every 10 minutes. If a batch run takes longer than 10 minutes, the team must prevent concurrent overlapping executions. Which CronJob spec field controls this behavior?"
      },
      {
        orig: "Which probe is used by Kubernetes to determine if a container has crashed and needs to be restarted?",
        repl: "A developer configures container health checks for a memory-intensive microservice that periodically enters an unrecoverable deadlock state. Which Kubernetes probe detects that the container is no longer functional and triggers the kubelet to restart it?"
      },
      {
        orig: "Which Kubernetes resource allows developers to inject configuration key-value pairs as environment variables into Pod containers?",
        repl: "To adhere to Twelve-Factor app principles, a developer separates application configuration from container image code. Which Kubernetes API resource allows configuration key-value pairs and properties files to be injected into Pods as environment variables or volume mounts?"
      }
    ]
  }
];

for (const item of courseEnrichments) {
  if (!fs.existsSync(item.file)) continue;
  const course = JSON.parse(fs.readFileSync(item.file, 'utf8'));
  let count = 0;
  for (const m of course.modules || []) {
    for (const l of m.lessons || []) {
      for (const q of l.questions || []) {
        for (const p of item.pairs) {
          if (q.prompt.trim() === p.orig.trim()) {
            q.prompt = p.repl;
            count++;
          }
        }
      }
    }
  }
  fs.writeFileSync(item.file, JSON.stringify(course, null, 2), 'utf8');
  console.log(`[OK] Enriched ${count} prompts in ${item.file}`);
}
