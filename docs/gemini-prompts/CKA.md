# CKA — Certified Kubernetes Administrator (CKA)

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

- **Exam code:** CKA
- **Course slug:** cka-certified-kubernetes-administrator
- **Examining body:** Kubernetes
- **The bank has 201 questions. The floor is 300, so it needs 99 more — this round should bring 40.**

## The published blueprint

Cluster Architecture, Installation & Configuration (25%)
Workloads & Scheduling (15%)
Services & Networking (20%)
Storage (10%)
Troubleshooting (30%)

## Where the facts come from

- certificationPage: https://www.cncf.io/training/certification/cka/
- examTopics: https://raw.githubusercontent.com/cncf/curriculum/master/CKA_Curriculum_v1.37.pdf
- examTopicsMarkdown: https://github.com/cncf/curriculum/blob/master/cka/README.md
- examOverview: https://docs.linuxfoundation.org/tc-docs/certification/tips-cka-and-ckad
- faqs: https://docs.linuxfoundation.org/tc-docs/certification/faq-cka-ckad
- practiceQuestions: https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CKA-d1s1 — 1.1 Manage Role-Based Access Control (RBAC)   (domain: Domain 1: Cluster Architecture, Installation and Configuration; 13 questions already)
- CKA-d1s2 — 1.2 Install and Manage Kubernetes Clusters with kubeadm   (domain: Domain 1: Cluster Architecture, Installation and Configuration; 13 questions already)
- CKA-d1s3 — 1.3 High-Availability Control Plane, Lifecycle, and Cluster Extensions   (domain: Domain 1: Cluster Architecture, Installation and Configuration; 13 questions already)
- CKA-d2s1 — 2.1 Deployments, Rolling Updates, and Rollbacks   (domain: Domain 2: Workloads and Scheduling; 12 questions already)
- CKA-d2s2 — 2.2 ConfigMaps and Secrets for Application Configuration   (domain: Domain 2: Workloads and Scheduling; 12 questions already)
- CKA-d2s3 — 2.3 Self-Healing Workload Primitives and Probes   (domain: Domain 2: Workloads and Scheduling; 12 questions already)
- CKA-d2s4 — 2.4 Autoscaling Workloads   (domain: Domain 2: Workloads and Scheduling; 12 questions already)
- CKA-d2s5 — 2.5 Pod Admission, Resources, and Scheduling   (domain: Domain 2: Workloads and Scheduling; 13 questions already)
- CKA-d3s1 — 3.1 Pod Connectivity and Service Types   (domain: Domain 3: Services and Networking; 12 questions already)
- CKA-d3s2 — 3.2 Network Policies   (domain: Domain 3: Services and Networking; 12 questions already)
- CKA-d3s3 — 3.3 Ingress, Gateway API, and CoreDNS   (domain: Domain 3: Services and Networking; 12 questions already)
- CKA-d4s1 — 4.1 Storage Classes and Dynamic Volume Provisioning   (domain: Domain 4: Storage; 12 questions already)
- CKA-d4s2 — 4.2 Persistent Volumes, Claims, Access Modes, and Reclaim Policies   (domain: Domain 4: Storage; 12 questions already)
- CKA-d5s1 — 5.1 Troubleshoot Clusters and Nodes   (domain: Domain 5: Troubleshooting; 13 questions already)
- CKA-d5s2 — 5.2 Troubleshoot Cluster Components and Monitor Resource Usage   (domain: Domain 5: Troubleshooting; 14 questions already)
- CKA-d5s3 — 5.3 Manage Container Output Streams and Troubleshoot Services and Networking   (domain: Domain 5: Troubleshooting; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CKA-d1s1: A platform team must give three developers read access to Pods in the staging namespace only, with no access t
- CKA-d1s1: A developer is a subject of a RoleBinding in the development namespace that references the built-in view Clust
- CKA-d1s1: An administrator writes an RBAC rule so that a service account can read Secrets in one namespace. Which apiGro
- CKA-d1s1: A security review finds that one service account is a subject of two RoleBindings, one granting pod read acces
- CKA-d1s1: During a least-privilege review you find a Role that grants the create verb on roles and the bind verb on clus
- CKA-d1s1: A platform team maintains many small ClusterRoles and wants one aggregated role that always includes every Clu
- CKA-d1s1: A cluster policy requires that a service account may read only the single ConfigMap named app-settings, and mu
- CKA-d1s1: An on-call engineer needs a role that can read Pod logs in the production namespace but must not be able to ex
- CKA-d1s1: A team wants a namespace-scoped role that lets developers read most objects in their own namespace but not cre
- CKA-d1s1: A cluster policy requires every service account in the payments namespace to read ConfigMaps, and the administ
- CKA-d1s1: After changing RBAC objects in a shared cluster, an administrator wants to confirm exactly what a given servic
- CKA-d1s1: An administrator needs to change the roleRef of an existing RoleBinding from a Role to a different ClusterRole
- CKA-d1s1: A team stores its RBAC definitions in version control and wants an apply step that repairs a RoleBinding whose
- CKA-d1s2: An engineer finishes kubeadm init on a fresh Ubuntu node and runs kubectl get nodes. The control plane node re
- CKA-d1s2: A platform team is registering three new worker nodes with an existing kubeadm-managed cluster. Which command 
- CKA-d1s2: A cluster architect plans to run kubeadm and needs the Pod network address range to match what the CNI plugin 
- CKA-d1s2: A security auditor asks where the kubeadm-managed cluster keeps the PKI material for the API server, controlle
- CKA-d1s2: A node must be removed from a kubeadm cluster so that the machine can be rebuilt. On that node, the administra
- CKA-d1s2: After kubeadm init, the administrator must give a platform team full administrative access to the cluster from
- CKA-d1s2: CoreDNS pods in kube-system are not starting after a kubeadm installation, and the administrator wants to re-a
- CKA-d1s2: A team must upgrade a kubeadm-managed cluster from one Kubernetes minor version to the next without downtime. 
- CKA-d1s2: A node join fails with a certificate verification error, and the administrator needs to inspect the bootstrap 
- CKA-d1s2: A platform team wants to create every cluster from a reviewed file rather than command-line flags, and the fil
- CKA-d1s2: A reviewer wants to confirm that the API server, controller manager and scheduler on a kubeadm node are manage
- CKA-d1s2: A new node fails the kubeadm preflight checks with an error that swap is enabled on the host. The node uses ku
- CKA-d1s2: An administrator must add a node to a cluster and the kubelet must be started with the configuration files tha
- CKA-d1s3: A platform team is standardising on a container runtime for its kubeadm-based clusters and needs to know how t
- CKA-d1s3: A cluster engineer needs the Pod network to work after kubeadm init and is evaluating which component supplies
- CKA-d1s3: A storage administrator deploys a CSI driver so that PersistentVolumeClaims can be dynamically provisioned. Wh
- CKA-d1s3: A release engineer must review the manifests a Helm chart would install in a staging cluster and must not touc
- CKA-d1s3: A team keeps one base Deployment manifest and needs to produce environment-specific variants that add labels, 
- CKA-d1s3: A platform team wants to expose its own billing API through the Kubernetes API server so that custom resources
- CKA-d1s3: A vendor ships a control plane component that reconciles a custom resource describing managed database cluster
- CKA-d1s3: A company must run a highly available kubeadm control plane across three machines and is choosing an etcd topo
- CKA-d1s3: An engineer is adding a third control plane node to an existing two-node kubeadm cluster that already runs an 
- CKA-d1s3: Before a risky upgrade the site reliability team must take a restorable snapshot of the control plane's etcd d
- CKA-d1s3: A node must be taken out of service for kernel patching while its workloads keep running on other nodes. Which
- CKA-d1s3: A delivery pipeline builds a Helm chart for an internal service and wants to reuse the same manifests with a d
- CKA-d1s3: An auditor checks how a CRD-based API is registered and wants to confirm which custom resource kinds the clust
- CKA-d2s1: A release engineer updates a Deployment. Scaling the replica count from three to six starts new Pods, but the 
- CKA-d2s1: A team runs a stateless web tier on a Deployment with four replicas and wants zero-downtime upgrades. No maxSu
- CKA-d2s1: A Deployment is running a bad configuration and the on-call engineer needs to return to the last working relea
- CKA-d2s1: A team needs to make several corrections to a Pod template at once while a rollout is in progress, so that the
- CKA-d2s1: A rollout of a Deployment has been stuck for some time and the team wants to know whether the controller still
- CKA-d2s1: An auditor wants each rollout revision of a Deployment to carry a short description of what changed, so the hi
- CKA-d2s1: A team needs to change the label selector of a running Deployment from app=web to app=web-canary, but the upda
- CKA-d2s1: A workload cannot run two Pods at the same time on the same host because of a port conflict, so the team wants
- CKA-d2s1: An operator inspects a Deployment and sees two ReplicaSets, each with Pods carrying a different pod-template-h
- CKA-d2s1: A team reports that some Pods of a Deployment are counted as available even though they only just passed their
- CKA-d2s1: During an incident the team scales a Deployment from four replicas to ten and then back to four, and the rollo
- CKA-d2s1: A platform team needs to take a Deployment out of service but wants its Pods to keep running while a replaceme
- CKA-d2s2: A developer is told that the base64 text in a Secret manifest is protection for the credentials it holds. What
- CKA-d2s2: An application needs the value of FEATURE_FLAGS from a ConfigMap, and also needs the full config.yaml file fro
- CKA-d2s2: An operator must create a ConfigMap that holds a properties file already stored on disk plus one literal setti
- CKA-d2s2: A platform team wants to guarantee that a configuration object cannot be edited after it is created, so that a
- CKA-d2s2: A security review requires that a mounted credential file can only be read by the owning user in the container
- CKA-d2s2: A team terminates HTTPS at the ingress controller and must supply the certificate and its key in the cluster, 
- CKA-d2s2: A reviewer objects to passing a database password to a container as an environment variable taken from a Secre
- CKA-d2s2: A compliance auditor requires that Secret data at rest in etcd is encrypted with a KMS provider, and asks what
- CKA-d2s2: A workload needs a short-lived API token for its service account, and the team has not found a token Secret in
- CKA-d2s2: A cluster pulls container images from a private registry, and the workload spec needs credentials for that reg
- CKA-d2s2: A team wants to store a large build artifact bundle in a ConfigMap and a certificate plus key in a Secret. Whi
- CKA-d2s2: A platform team wants a Pod to learn its own namespace and Pod name at runtime, and considers putting that met
- CKA-d2s3: A service mesh reports that a Pod is up but its container answers requests with errors. The team wants the Pod
- CKA-d2s3: A container keeps exiting immediately after start and kubectl get pods shows the Pod in CrashLoopBackOff with 
- CKA-d2s3: A JVM based service needs two minutes of warm-up before it can serve traffic, and the team does not want the l
- CKA-d2s3: An engineer must probe a service that exposes a gRPC health endpoint as well as a plain TCP port, and wants to
- CKA-d2s3: A team adds a readiness probe to a Deployment and finds that a slow endpoint trips it after a single failed ca
- CKA-d2s3: A batch job runs a migration script that must not be retried automatically after the container exits with a no
- CKA-d2s3: A Pod keeps crash looping and the administrator notices that the restarts are getting further apart, from ten 
- CKA-d2s3: A platform team wants to guarantee that a voluntary disruption such as a node drain never takes a critical ser
- CKA-d2s3: A batch workload must run exactly twelve migrations in parallel and must stop creating new Pods once six have 
- CKA-d2s3: A nightly report runs on a schedule and the team does not want two report runs to overlap if one is still goin
- CKA-d2s3: A database platform team needs each replica to keep the same DNS name and its own dedicated volume, and replic
- CKA-d2s3: A cluster operator must run a log collection agent on every node, including nodes added later, and the agent m
- CKA-d2s4: A team sets a HorizontalPodAutoscaler to keep CPU utilisation at 60 percent, but the autoscaler reports unknow
- CKA-d2s4: A platform team wants a service to scale to zero replicas during quiet nights to save cost, and asks whether a
- CKA-d2s4: A site reliability engineer asks how often the autoscaler controller re-evaluates the target and how large a m
- CKA-d2s4: A workload's CPU usage fluctuates every few seconds, and the replica count oscillates as the autoscaler reacts
- CKA-d2s4: A team wants to create an autoscaler for a Deployment that keeps between three and twelve replicas and targets
- CKA-d2s4: An autoscaler reports that it cannot find the CPU metric for its target, and the administrator cannot install 
- CKA-d2s4: A HorizontalPodAutoscaler defines both a CPU target and a memory target, and the two metrics suggest different
- CKA-d2s4: A cluster owner wants to bound how quickly the autoscaler adds capacity during a traffic spike so that a slow 
- CKA-d2s4: A team's Pods are sized with fixed CPU and memory limits, and the memory limit is killed with an out of memory
- CKA-d2s4: A cluster cannot place a new batch Pod because no node has enough spare capacity, and the team wants new capac
- CKA-d2s4: An administrator reviews a HorizontalPodAutoscaler and notices it is attached to a DaemonSet in the production
- CKA-d2s4: A platform team wants to cap how many Pods the autoscaler may remove in a single minute, and to slow scale-dow
- CKA-d2s5: A container in a production Deployment is killed with reason OOMKilled, while a neighbouring container in the 
- CKA-d2s5: A cluster has 12 nodes with 16 CPUs each, and a Pod requests 4 CPUs with no limit set. The scheduler places th
- CKA-d2s5: A platform team wants its most critical DaemonSet Pods to be the last ones evicted under node memory pressure.
- CKA-d2s5: A node running GPU workloads is tainted with the key gpu and effect NoExecute, and an ordinary Pod that does n
- CKA-d2s5: A team must place a Pod only on nodes labelled disktype=ssd, but it also wants to prefer nodes labelled zone=e
- CKA-d2s5: A stateful service runs six replicas and the team wants no two replicas on the same node, so that a node failu
- CKA-d2s5: A team wants a label replicated evenly across availability zones and must block scheduling when a zone would b
- CKA-d2s5: A cluster runs a critical payments workload next to a best-effort batch workload, and the node is short of res
- CKA-d2s5: A security team wants every namespace in the cluster to reject Pods that run as root, escalate privileges or u
- CKA-d2s5: A namespace must guarantee a default CPU and memory request for every container and must reject containers tha
- CKA-d2s5: A Pod uses a RuntimeClass whose overhead is 200 millicores and 128 mebibytes, and the container itself request
- CKA-d2s5: An administrator cordons a node ahead of maintenance and wants to confirm what the scheduler now sees, before 
- CKA-d2s5: A cluster runs a second scheduler named custom-scheduler for a batch workload while the default scheduler hand
- CKA-d3s1: A team deploys a backend that must be reachable only from other Pods in the cluster and needs a stable address
- CKA-d3s1: A stateful client wants to reach the individual Pods behind a Service so that it can talk to a specific replic
- CKA-d3s1: An operator exposes a Service on every node of the cluster so that it can be reached on the node address even 
- CKA-d3s1: A legacy application must reach a database that lives outside the cluster at db.example.com, and the team want
- CKA-d3s1: A bank requires that a customer's session always lands on the same backend Pod, and the team cannot change the
- CKA-d3s1: A team wants a Service to front a set of manually managed Pods that a legacy controller creates, so no selecto
- CKA-d3s1: A Service fronts several hundred Pods, and the administrator wants to know how the cluster stores the backend 
- CKA-d3s1: A developer in the team namespace needs to reach the API server from inside the cluster and cannot use the ext
- CKA-d3s1: A developer needs to test a Pod directly while debugging and wants to avoid the Service load balancing that ke
- CKA-d3s1: A team uses a cloud LoadBalancer Service and the provider has started allocating node ports for it, which conf
- CKA-d3s1: A multi-zone cluster wants clients to prefer a backend in their own zone when one is available, so that traffi
- CKA-d3s1: A platform team needs to check that the DNS name of an in-cluster Service resolves to the expected address bef
- CKA-d3s2: A security engineer writes a NetworkPolicy to restrict traffic to the payments namespace and finds that all Po
- CKA-d3s2: A cluster has no NetworkPolicy objects at all, and the team asks what the traffic behaviour is before it write
- CKA-d3s2: A namespace should accept no inbound connections on any port, and a second policy will later allow specific tr
- CKA-d3s2: An engineer writes a NetworkPolicy with an empty podSelector and a single ingress rule, but forgets the policy
- CKA-d3s2: A namespace has three NetworkPolicy objects, and the team wants to know which traffic is actually permitted on
- CKA-d3s2: A front-end Pod may only reach the orders API, and the orders API Pod may only accept traffic from that front 
- CKA-d3s2: A policy must accept traffic from one specific namespace by name, and that namespace has no custom labels of i
- CKA-d3s2: A policy should allow inbound traffic from a single external address and from one internal subnet, and it must
- CKA-d3s2: A team wants to allow traffic only to the database port range from 5432 up to 5439 and not to the other ports 
- CKA-d3s2: A policy must accept traffic from the Pods of the payments app, which run in the team namespace, while the pol
- CKA-d3s2: A namespace has a deny-all policy in place and the team now wants one specific exception, such as accepting al
- CKA-d3s2: A Pod is selected by an ingress policy in its own namespace, and the team wants to know which Pods may still r
- CKA-d3s3: A team applies an Ingress object to expose a Service and the external URL still returns a connection error. Th
- CKA-d3s3: An operator wants a path rule that matches /api/v1 and every sub-path beneath it, and another rule that matche
- CKA-d3s3: A cluster runs two ingress controllers, and the team wants one of them to handle every Ingress that does not n
- CKA-d3s3: A team terminates HTTPS at the ingress controller and must supply the certificate and key. Which Secret type a
- CKA-d3s3: After deploying an Ingress, users report that the hostname does not resolve, although the controller is runnin
- CKA-d3s3: A platform team is moving from Ingress to the Gateway API and needs the role of each object before it writes i
- CKA-d3s3: A Gateway in the infrastructure namespace must accept HTTPRoutes from the application namespaces, but by defau
- CKA-d3s3: A cluster administrator must change the DNS behaviour of the cluster, for example to add a stub zone for an in
- CKA-d3s3: An application resolves short names such as db instead of the fully qualified Service name, and the name does 
- CKA-d3s3: A client needs to discover the named port of a Service through DNS rather than through the cluster DNS lookup 
- CKA-d3s3: A Pod cannot reach a Service in another namespace by name, and the operator must check what the cluster resolv
- CKA-d3s3: A team runs both Ingress objects and Gateway API objects in the same cluster and asks how the two relate for t
- CKA-d4s1: A team deletes a PersistentVolumeClaim that was dynamically provisioned, and the underlying cloud disk is remo
- CKA-d4s1: A namespace creates a PersistentVolumeClaim without naming a storageClassName, and the cluster administrator w
- CKA-d4s1: A stateful database runs on cloud disks that are only attachable within one zone, and the Pods currently stay 
- CKA-d4s1: A user sets volumeBindingMode to WaitForFirstConsumer and then pins the Pod to a node with the nodeName field.
- CKA-d4s1: A team needs to grow a volume from 20 GiB to 40 GiB after the claim is bound, and the storage class does not c
- CKA-d4s1: An application needs a volume that is not provisioned by the cluster, and the team writes a claim with storage
- CKA-d4s1: A team must restrict volume provisioning to two specific availability zones so that replicas land on separate 
- CKA-d4s1: A platform engineer wants to validate a StorageClass before it is applied and is unsure how many parameters a 
- CKA-d4s1: A cluster needs node-local SSD storage that is provisioned by the node itself rather than by a storage applian
- CKA-d4s1: An administrator accidentally marks two StorageClasses as default and a claim without a class is created. Whic
- CKA-d4s1: A StorageClass passes mount options such as discard to the storage driver, and provisioning fails with an unsu
- CKA-d4s1: A team wants a claim to keep using the volume it was bound to even if the StorageClass parameters are later co
- CKA-d4s2: A PersistentVolume uses the ReadWriteOnce access mode and is mounted by three Pods that all run on the same no
- CKA-d4s2: A team needs a volume that exactly one Pod in the entire cluster may mount, and the storage backend is a moder
- CKA-d4s2: A PersistentVolume shows the phase Released after a claim was deleted, and the administrator wants to know wha
- CKA-d4s2: A team wants the data to survive the deletion of a claim so that an operator can back it up and recreate the e
- CKA-d4s2: A cluster administrator wants one specific PersistentVolume reserved for a claim that does not exist yet. Whic
- CKA-d4s2: A PersistentVolumeClaim stays in the Pending phase and the events show no matching volume. The team checks the
- CKA-d4s2: A database claim is bound to a 10 GiB volume and the team now needs 30 GiB. The storage driver supports expans
- CKA-d4s2: A team must restore a database into a fresh environment and wants the new claim to be populated from an existi
- CKA-d4s2: An administrator tries to delete a PersistentVolume that is still bound to a claim in use by a running Pod, an
- CKA-d4s2: A team runs a read-write-many database on a shared filesystem so that any Pod on any node can mount it, and th
- CKA-d4s2: A team needs storage that is physically attached to one node and must be used by workloads scheduled on that n
- CKA-d4s2: A claim is Pending and the events show that no volume matched. The team must confirm what the binder is lookin
- CKA-d5s1: A node in the cluster has been NotReady for twenty minutes and the team needs to know what the API server reco
- CKA-d5s1: A node shows Ready as False and the team wants to know which other conditions the API server tracks for nodes,
- CKA-d5s1: A node stops responding and its Pods are eventually removed from it, while the other nodes keep running and th
- CKA-d5s1: A platform team wants a lightweight way to see whether nodes are still reporting status without polling the fu
- CKA-d5s1: A node reports DiskPressure and Pods on it are being evicted one after another. Which areas should the adminis
- CKA-d5s1: An administrator wants to stop new workloads from landing on a node before patching it, and separately needs t
- CKA-d5s1: A node runs a DaemonSet agent on every node, and the drain command refuses to proceed because of those Pods. W
- CKA-d5s1: A drain is waiting for a Pod to be evicted because a PodDisruptionBudget would be violated by removing it. Whi
- CKA-d5s1: A support engineer asks for a snapshot of the cluster state to attach to a ticket, including the component con
- CKA-d5s1: A node's kubelet is misbehaving and the administrator needs the component's own log output rather than the Pod
- CKA-d5s1: A brand new worker node was registered with the cluster but stays NotReady, while every other node is healthy.
- CKA-d5s1: An administrator has cordoned a node for maintenance and the patching work is now finished, and the workloads 
- CKA-d5s1: A cluster administrator needs to see the state of every node at a glance, including which ones are marked unsc
- CKA-d5s2: A site reliability engineer runs kubectl top pods and receives the error that the metrics API is not available
- CKA-d5s2: A control plane component is misbehaving and the administrator needs its log output from the node itself. Whic
- CKA-d5s2: An administrator suspects that the etcd cluster of a control plane has lost quorum and needs to confirm the me
- CKA-d5s2: A backup job produced a snapshot file and the operator must confirm the file is not corrupted before trusting 
- CKA-d5s2: A three member etcd cluster has one member that is down, and the administrator is worried about the data store
- CKA-d5s2: An operator wants to know which container inside a Pod is consuming the memory, because the Pod total looks hi
- CKA-d5s2: A platform team wants an automated check of the API server's health before rolling a change through the cluste
- CKA-d5s2: A team needs Prometheus to scrape the API server's own performance counters, such as request latency and reque
- CKA-d5s2: A monitoring stack wants to know how many Deployments and Pods exist and whether they are healthy, in a form P
- CKA-d5s2: A workload scales on a queue depth that comes from a message broker outside the cluster, and the team asks whi
- CKA-d5s2: A service cannot reach its backend Pods and the administrator suspects the proxy that implements Service virtu
- CKA-d5s2: A developer needs to know why a container on a node keeps restarting and wants the runtime's own view of the c
- CKA-d5s2: A cluster runs an internal service and the team wants to know whether the metrics pipeline for it is complete,
- CKA-d5s2: A performance review shows a high request latency on the API server and the team wants to know whether the del
- CKA-d5s3: A container crashed and restarted, and the operator needs the output of the instance that crashed rather than 
- CKA-d5s3: A Pod runs an application container and a log-shipper sidecar, and the operator wants the output of only the a
- CKA-d5s3: An operator needs to enter a running container to inspect a process, while a colleague needs to watch the outp
- CKA-d5s3: A developer needs to confirm that a Service is routing to the right Pods, and the Service has no external IP. 
- CKA-d5s3: A Pod is stuck in ImagePullBackOff and the operator needs the reason the image could not be fetched, including
- CKA-d5s3: An incident review needs the sequence of events on a namespace in the order they happened, and the namespace h
- CKA-d5s3: An administrator cannot reach the API server from a node and wants to see the raw container output that the ru
- CKA-d5s3: A developer needs to inspect a running container in a Pod without restarting it, and the image in the Pod has 
- CKA-d5s3: A Pod cannot reach a Service in another namespace by name, and the operator must check what the cluster resolv
- CKA-d5s3: A team waits for a LoadBalancer Service to receive an external address and the EXTERNAL-IP column stays pendin
- CKA-d5s3: A developer needs to copy a log file out of a running Pod to a local machine for analysis, and the container i
- CKA-d5s3: A Service has endpoints, but clients inside the cluster time out when they call it. The administrator suspects
- CKA-d5s3: A team must capture the output of a container continuously as it runs on the busiest node, and follow the log 
- CKA-d5s3: A container in a Pod exits immediately with a non-zero code and the Pod shows a rising restart count. Which se

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
