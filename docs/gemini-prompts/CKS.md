# CKS — Certified Kubernetes Security Specialist (CKS)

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

- **Exam code:** CKS
- **Course slug:** certified-kubernetes-security-specialist
- **Examining body:** The Linux Foundation (with CNCF)
- **The bank has 165 questions. The floor is 300, so it needs 135 more — this round should bring 40.**

## The published blueprint

Cluster Setup (15%)
Cluster Hardening (15%)
System Hardening (10%)
Minimize Microservice Vulnerabilities (20%)
Supply Chain Security (20%)
Monitoring, Logging and Runtime Security (20%)

## Where the facts come from

- certificationPage: https://training.linuxfoundation.org/certification/certified-Kubernetes-security-specialist/
- curriculumPdf: https://github.com/cncf/curriculum/blob/master/CKS_Curriculum%20v1.34.pdf
- curriculumReadme: https://github.com/cncf/curriculum/blob/master/cks/README.md
- examDetails: https://docs.linuxfoundation.org/tc-docs/certification/important-instructions-cks
- faqs: https://docs.linuxfoundation.org/tc-docs/certification/faq-cka-ckad-cks
- programChanges: https://training.linuxfoundation.org/cks-program-changes/
- cncfPage: https://www.cncf.io/training/certification/cks/
- resourcesAllowed: https://docs.linuxfoundation.org/tc-docs/certification/certification-resources-allowed

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CKS-d1s1 — 1.1 Restrict cluster access with NetworkPolicies   (domain: Domain 1: Cluster Setup; 5 questions already)
- CKS-d1s2 — 1.2 Review the control plane against the CIS benchmark   (domain: Domain 1: Cluster Setup; 6 questions already)
- CKS-d1s3 — 1.3 Ingress with TLS and protecting node metadata   (domain: Domain 1: Cluster Setup; 6 questions already)
- CKS-d1s4 — 1.4 Verify platform binaries and images before deploying   (domain: Domain 1: Cluster Setup; 8 questions already)
- CKS-d2s1 — 2.1 Use role-based access control to minimise exposure   (domain: Domain 2: Cluster Hardening; 6 questions already)
- CKS-d2s2 — 2.2 Use service accounts carefully   (domain: Domain 2: Cluster Hardening; 6 questions already)
- CKS-d2s3 — 2.3 Restrict access to the Kubernetes API   (domain: Domain 2: Cluster Hardening; 7 questions already)
- CKS-d2s4 — 2.4 Upgrade Kubernetes to avoid vulnerabilities   (domain: Domain 2: Cluster Hardening; 6 questions already)
- CKS-d3s1 — 3.1 Minimise the host operating system footprint   (domain: Domain 3: System Hardening; 4 questions already)
- CKS-d3s2 — 3.2 Run everything under a least-privilege identity   (domain: Domain 3: System Hardening; 4 questions already)
- CKS-d3s3 — 3.3 Minimise external access to the network   (domain: Domain 3: System Hardening; 4 questions already)
- CKS-d3s4 — 3.4 Harden the kernel with AppArmor and seccomp   (domain: Domain 3: System Hardening; 5 questions already)
- CKS-d4s1 — 4.1 Enforce the pod security standards   (domain: Domain 4: Minimize Microservice Vulnerabilities; 8 questions already)
- CKS-d4s2 — 4.2 Manage Kubernetes secrets   (domain: Domain 4: Minimize Microservice Vulnerabilities; 8 questions already)
- CKS-d4s3 — 4.3 Isolate tenants and workloads from each other   (domain: Domain 4: Minimize Microservice Vulnerabilities; 8 questions already)
- CKS-d4s4 — 4.4 Encrypt the traffic between pods   (domain: Domain 4: Minimize Microservice Vulnerabilities; 9 questions already)
- CKS-d5s1 — 5.1 Minimise the base image footprint   (domain: Domain 5: Supply Chain Security; 8 questions already)
- CKS-d5s2 — 5.2 Understand the supply chain   (domain: Domain 5: Supply Chain Security; 8 questions already)
- CKS-d5s3 — 5.3 Secure the supply chain   (domain: Domain 5: Supply Chain Security; 8 questions already)
- CKS-d5s4 — 5.4 Find the problems before they run   (domain: Domain 5: Supply Chain Security; 8 questions already)
- CKS-d6s1 — 6.1 Read the Kubernetes audit log   (domain: Domain 6: Monitoring, Logging and Runtime Security; 9 questions already)
- CKS-d6s2 — 6.2 Detect behaviour at runtime   (domain: Domain 6: Monitoring, Logging and Runtime Security; 8 questions already)
- CKS-d6s3 — 6.3 Recognise the phase of the attack   (domain: Domain 6: Monitoring, Logging and Runtime Security; 8 questions already)
- CKS-d6s4 — 6.4 Keep containers immutable while they run   (domain: Domain 6: Monitoring, Logging and Runtime Security; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CKS-d1s1: A payments team runs three namespaces on one Kubernetes cluster. A compromised pod in staging can open a socke
- CKS-d1s1: A team wants the frontend namespace to reach the payments API on port 443 and nothing else. The API server sto
- CKS-d1s1: An engineer writes one NetworkPolicy in the payments namespace that allows port 443 from the frontend namespac
- CKS-d1s1: A network rule needs to allow traffic from a fixed range of addresses in the corporate data centre to the paym
- CKS-d1s1: The payments namespace has a default-deny policy and an allow policy. An auditor asks which of the following c
- CKS-d1s2: A security review asks for evidence that the Kubernetes control plane meets the CIS benchmark before the clust
- CKS-d1s2: The reviewer asks specifically how the API server treats a request that carries no credentials at all. Which s
- CKS-d1s2: A cluster stores its application secrets in etcd, and the reviewer points out that anyone who can read the etc
- CKS-d1s2: A junior administrator assumes that because kube-bench reported PASS for the kubelet section on the control pl
- CKS-d1s2: The review asks for the kubelet settings that stop the unauthenticated read-only port and the anonymous access
- CKS-d1s2: A reviewer wants the control plane to produce a record of every request it handles, including the request body
- CKS-d1s3: A team publishes its payments API through an Ingress. The client connects with HTTPS, but the browser reports 
- CKS-d1s3: A security tester notes that a Secret holding a database password can be read by anyone with list permission o
- CKS-d1s3: A pod in the staging namespace can reach the cloud metadata address on its node and read temporary credentials
- CKS-d1s3: An auditor asks why the kubelet on every node is configured to require the session-oriented version of the met
- CKS-d1s3: A cluster exposes the API server on a public address behind a network firewall that only permits port 443 from
- CKS-d1s3: A team terminates TLS for two host names at one Ingress and wants a single certificate that covers both of the
- CKS-d1s4: A team downloads the kubeadm binary for a new node and finds a checksum file published next to the archive. Th
- CKS-d1s4: A release pipeline deploys a container image referenced by the tag api:latest. The image was reviewed yesterda
- CKS-d1s4: A company wants to prove that a container image was built by its own release pipeline, so that a developer can
- CKS-d1s4: Six months after a release, an advisory names a library with a critical flaw. The team needs to know which of 
- CKS-d1s4: A platform team verifies a container image signature during admission, but a developer notices that images tag
- CKS-d1s4: A cluster pulls images only from an internal registry, and the platform team wants the admission controller to
- CKS-d1s4: A new node is being added to the cluster and an engineer downloads the kubelet binary and the container runtim
- CKS-d1s4: A platform team writes an admission policy that refuses any image whose tag can be moved, and rejects every re
- CKS-d2s1: A team runs the payments namespace and wants a group of new joiners to read deployments but nothing else, in t
- CKS-d2s1: A rule in the payments namespace grants get, list and watch on pods. A reviewer asks why the rule does not als
- CKS-d2s1: An auditor asks how the platform team can prove that a service account in the payments namespace has no permis
- CKS-d2s1: A developer needs to exec into a pod in the payments namespace to debug it, but must not be able to read secre
- CKS-d2s1: A security review finds that a developer can create a ClusterRole holding permissions the developer does not h
- CKS-d2s1: A team wants a deployment pipeline in its own namespace to update the deployments there, and the same team mus
- CKS-d2s2: A pod in the staging namespace does not name a service account, and a junior engineer asks whether that pod ha
- CKS-d2s2: A team upgrades a cluster to Kubernetes 1.24 and finds that no Secret of type kubernetes.io/service-account-to
- CKS-d2s2: A batch job processes files and never calls the Kubernetes API, yet every pod in the namespace mounts a servic
- CKS-d2s2: A pipeline in the payments namespace needs to update Deployments and nothing else. The team writes a RoleBindi
- CKS-d2s2: An investigator finds a service account token on a node, well past the expiry time stamped inside it. What doe
- CKS-d2s2: A platform team keeps service accounts for workloads that were decommissioned two years ago, and an auditor fi
- CKS-d2s3: A security review asks how the cluster responds to a request that arrives at the API server with no client cer
- CKS-d2s3: A cluster runs kube-apiserver with --authorization-mode=RBAC only, and no other authoriser. The platform team 
- CKS-d2s3: An auditor wants to know which secret objects were changed during an incident, including the values that were 
- CKS-d2s3: A platform team finds that a workload on one node created a Pod running as root with a host path mounted on th
- CKS-d2s3: An administrator keeps the API server on a public address behind an HTTPS load balancer that forwards to it. A
- CKS-d2s3: An operator copies a kubeconfig file to a laptop to run kubectl from home, and a reviewer objects that the fil
- CKS-d2s3: A cluster upgrade finishes and the platform team checks that every node reports the expected version. Which tw
- CKS-d2s4: A cluster runs Kubernetes 1.34 and the team must move to 1.35 to pick up a security fix that is listed in the 
- CKS-d2s4: After an upgrade to a new minor version, a Deployment stops working and its events show that the apps/v1beta1 
- CKS-d2s4: A platform engineer must state the version skew rule to the change advisory board before the upgrade window op
- CKS-d2s4: A release announcement describes a flaw in the API server that lets an authenticated user read data it should 
- CKS-d2s4: A team is two minor versions behind and wants to reach the current release in one maintenance window. The upgr
- CKS-d2s4: A change window has been booked, and the runbook ends with a check that every node reports the expected versio
- CKS-d3s1: A platform team is building a hardened node image for the worker nodes of a production cluster. The image alre
- CKS-d3s1: A container image for a payments service is built from a full distribution image that carries a shell, a packa
- CKS-d3s1: A node administrator finds that the kubelet is configured with swap enabled on the worker nodes. Which consequ
- CKS-d3s1: A security review asks which container settings together stop a compromised process from installing a tool ins
- CKS-d3s2: An auditor finds that three engineers share one account on the bastion host, and that the account can run any 
- CKS-d3s2: A service account on a node exists only to run the payment reconciliation process, and a reviewer notices that
- CKS-d3s2: A platform team wants the operators of a cluster to be able to restart the kubelet and read its journal on the
- CKS-d3s2: A node exposes the kubelet to the network so that the control plane can reach it, and a reviewer asks which cr
- CKS-d3s3: A platform team is asked which ports of a worker node have to be reachable from outside the node, and the answ
- CKS-d3s3: A pod in the staging namespace can reach the cloud metadata address and read the credentials of the node it ru
- CKS-d3s3: A namespace has a NetworkPolicy that allows ingress from the frontend and nothing else, and no egress section.
- CKS-d3s3: A security review finds that the administration port of the node is reachable from every address on the corpor
- CKS-d3s4: A platform team wants every workload in the cluster to be limited to a safe set of system calls without writin
- CKS-d3s4: A developer writes a seccomp profile that allows every system call and installs it on one node, then asks for 
- CKS-d3s4: A team runs workloads it does not control, such as code submitted by customers, and the security review asks f
- CKS-d3s4: A node administrator asks how to confirm that the profile they asked for in the pod spec is the one the proces
- CKS-d3s4: A reviewer asks which of the two Linux mechanisms stops a compromised container from opening a file it should 
- CKS-d4s1: A namespace runs workloads that must not start a container as root, must not add Linux capabilities, and must 
- CKS-d4s1: A team applies the restricted profile to the namespace that holds the cluster DNS service and the CNI agent, a
- CKS-d4s1: A platform team wants to find out which of its existing workloads would break if the restricted profile were e
- CKS-d4s1: A cluster still has PodSecurityPolicy objects in its manifests, and the platform team cannot work out why they
- CKS-d4s1: A reviewer asks what the restricted profile adds on top of the baseline profile for a container that runs as r
- CKS-d4s1: An engineer applies the restricted profile to a namespace and a pod is refused with a message naming the secur
- CKS-d4s1: A team wants to apply a profile to a single pod for a legacy workload that has not been cleaned up yet, withou
- CKS-d4s1: Two teams need two different profiles for the workloads in a single namespace, and a reviewer says the standar
- CKS-d4s2: A developer stores a database password in a Secret, and a reviewer asks what actually protects it from another
- CKS-d4s2: An auditor wants to know which subjects in the payments namespace can read the secrets it holds, including the
- CKS-d4s2: A platform team wants the values of the secrets in etcd to be unreadable from a copy of the data directory tak
- CKS-d4s2: A team needs to change the certificate in a Secret that the ingress controller reads, and the platform group w
- CKS-d4s2: A developer passes a database password to a container as an environment variable, and a reviewer asks for a ch
- CKS-d4s2: A release pipeline puts the signing key for the registry into a command line argument when it pushes the image
- CKS-d4s2: A team has to rotate a credential that an application reads from a Secret mounted as a file. Which two propert
- CKS-d4s2: An incident report shows that a workload read a secret it had no business reading, and the platform team check
- CKS-d4s3: Two teams share one cluster and each has its own namespace. A reviewer asks what stops the payments team from 
- CKS-d4s3: A team runs code submitted by customers and cannot promise that the code is safe, so the platform team wants t
- CKS-d4s3: A cluster has a dedicated node for one tenant, and the taint on it is right, but the tenant workloads stay on 
- CKS-d4s3: A tenant namespace has a resource quota of ten CPUs and a hundred gigabytes, and it is well inside both. The t
- CKS-d4s3: A platform team has not written any NetworkPolicy objects in the cluster, and a tenant reports that a pod in t
- CKS-d4s3: Two tenants share one cluster, and one of them runs a workload that the other tenant must never be able to rea
- CKS-d4s3: A team wants to give one department a namespace it can run its own workloads in without touching the cluster c
- CKS-d4s3: A platform review asks whether a sandboxed runtime is worth its cost for a workload the organisation itself wr
- CKS-d4s4: A security review asks how the traffic between two pods in different namespaces is protected on the node netwo
- CKS-d4s4: A team runs a service mesh and the security review asks what the mesh proves that a one-way TLS connection wou
- CKS-d4s4: A workload in the mesh reports that some of its callers connect without encryption. The review finds that the 
- CKS-d4s4: A platform team has enabled the encryption of the pod-to-pod traffic with Cilium in one namespace and wants to
- CKS-d4s4: A team enables the service mesh across the cluster and the workload owners complain that the applications now 
- CKS-d4s4: A reviewer asks why the mesh only protects the traffic that passes between the sidecar proxies, and which traf
- CKS-d4s4: A platform team compares the two designs and asks which one keeps the application unaware of the encryption an
- CKS-d4s4: An operator wants to see, from inside a pod, whether the connection it makes to another service is encrypted, 
- CKS-d4s4: A review asks what the team gains by turning on the mesh in a cluster that already encrypts the node network w
- CKS-d5s1: A team rebuilds its payments image every month and the security report lists forty packages that came from the
- CKS-d5s1: An image is built with a compiler stage and a final stage, and only the compiled binary is copied across. A re
- CKS-d5s1: A team moves its API to a distroless base image, and the on-call engineer can no longer open a shell inside th
- CKS-d5s1: A security review finds that the image the team ships carries a compiler, a shell and a package manager, and t
- CKS-d5s1: A team builds its image FROM scratch with a statically linked binary, and the pod starts and then fails to rea
- CKS-d5s1: The team rebuilds its images weekly, and a reviewer asks how the packages in the base image are kept patched w
- CKS-d5s1: A platform team wants one automated check that tells it whether the packages inside an image match the invento
- CKS-d5s1: A reviewer asks why the scanner reports packages that the application never imports, and what the team should 
- CKS-d5s2: A release pipeline builds an image, pushes it to an artefact repository, and the cluster pulls it from a regis
- CKS-d5s2: Six months after a release, an advisory names a library with a critical flaw, and the team cannot say which of
- CKS-d5s2: A reviewer asks what a consumer gains from a signed provenance attestation on an image, compared with a signat
- CKS-d5s2: A platform team finds that the token used by its build pipeline can push to every repository in the organisati
- CKS-d5s2: A team generates the bill of materials by scanning the image after it has been built and pushed, and a reviewe
- CKS-d5s2: A team reviews its supply chain and finds that the pipeline runs any commit that lands on the main branch, inc
- CKS-d5s2: A team stores the software bill of materials in the pipeline that produced it and nowhere else, and an auditor
- CKS-d5s2: A reviewer asks where the boundary of the supply chain sits for a team that builds its images itself and runs 
- CKS-d5s3: A platform team wants to make sure that only images signed by the release pipeline can run in the cluster. A r
- CKS-d5s3: An admission policy verifies that every image carries a signature, and the cluster still pulls images from an 
- CKS-d5s3: A team signs its images with a key it keeps in a secret store, and a reviewer asks about the keyless alternati
- CKS-d5s3: A verifier is configured to accept any signature it finds, whatever the identity on the certificate may be, an
- CKS-d5s3: A team signs its images in the pipeline and the verification runs as a separate job a week later, after the im
- CKS-d5s3: A cluster allows images from the internal registry only, and the admission policy verifies the signature on th
- CKS-d5s3: A team has signed its images and restricted the registries it pulls from, and a reviewer asks what the signatu
- CKS-d5s3: A reviewer asks why the pipeline should sign the image by its digest rather than by the tag that it published 
- CKS-d5s4: A platform team wants to catch the dangerous settings in a workload before it is created, and a reviewer asks 
- CKS-d5s4: A linter reports that a deployment does not set a memory limit on its containers, and a reviewer asks what the
- CKS-d5s4: A team scans its images once at build time and files the report, and six months later an advisory appears for 
- CKS-d5s4: A reviewer asks which of the two findings a linter produces is the one that matters most for a workload that m
- CKS-d5s4: A team runs Kubesec against a manifest and gets a low risk score, and a reviewer asks what that score does not
- CKS-d5s4: A reviewer asks why the image scan and the manifest scan have to run at different moments in the release pipel
- CKS-d5s4: A team wants to refuse an image at admission when it contains a package with a critical advisory, and a review
- CKS-d5s4: A reviewer asks which of the following a manifest linter can decide on its own, with no access to a cluster an
- CKS-d6s1: A security review asks for evidence of who created a ClusterRoleBinding in the cluster last month, and a revie
- CKS-d6s1: An auditor asks why a policy that logs secrets at the RequestResponse level is risky, and the platform team ex
- CKS-d6s1: A platform team enables audit logging on the API server and writes the file to the node filesystem, and a revi
- CKS-d6s1: A team writes an audit policy whose first rule matches the controllers and logs them at the None level, and wh
- CKS-d6s1: An operator wants to find every change to the role bindings in the cluster over the last week, and has the aud
- CKS-d6s1: A cluster has been running for months with no audit policy, and a reviewer asks what the team can still find o
- CKS-d6s1: A platform team enables auditing and the audit file on the node grows until the disk is nearly full, and the r
- CKS-d6s1: An investigation needs to know whether a service account token was used from outside the cluster, and a review
- CKS-d6s1: A reviewer asks which of these two records the security team should rely on to answer the question of what a c
- CKS-d6s2: A security team installs a runtime detection tool on a few nodes of the cluster and finds nothing unusual, and
- CKS-d6s2: A reviewer asks why the detection tools are built on eBPF rather than on a kernel module, and the platform tea
- CKS-d6s2: A team writes a detection rule that fires on every exec of a shell inside a container, and after two days the 
- CKS-d6s2: An investigation needs to know what a compromised pod did on the node after it had been admitted, and the revi
- CKS-d6s2: A platform team runs a runtime detector across the cluster and finds that it adds a noticeable amount of proce
- CKS-d6s2: A team deploys a detector and routes its alerts to a log file that nobody queries, and a reviewer asks what ha
- CKS-d6s2: A reviewer asks how a detector can tell the difference between a container that is behaving normally for its w
- CKS-d6s2: A team wants to catch a container that writes a new binary into its own filesystem while it is running, and a 
- CKS-d6s3: An investigation finds a CronJob in a namespace that no team owns, and a reviewer asks which phase of the atta
- CKS-d6s3: A reviewer asks why the security team should look for the earlier phases of an attack after it has already blo
- CKS-d6s3: A team writes detection rules for the attacks it already knows about, and a reviewer asks what it should add t
- CKS-d6s3: A physical machine in the same datacentre as the cluster is found on a management network it has no business b
- CKS-d6s3: An incident is in progress and the team has blocked the command and control connection from the compromised po
- CKS-d6s3: A reviewer asks which of the six layers in the domain a given signal belongs to, and the signal is an outbound
- CKS-d6s3: A team has blocked the command and control traffic, removed the container and closed the incident, and a revie
- CKS-d6s3: A reviewer asks what the audit log gives an investigation that the runtime records do not, and why both of the
- CKS-d6s4: A platform team sets readOnlyRootFilesystem on every workload, and the reporting service starts failing becaus
- CKS-d6s4: A reviewer asks what happens to a file that a compromised process wrote into the writable layer of a running c
- CKS-d6s4: A team deploys everything with a tag such as api:1.4.2, and a reviewer asks what happens to the deployment whe
- CKS-d6s4: An engineer has to look at a file inside a running container, and the reviewer says not to exec into the conta
- CKS-d6s4: A security review asks how the team can be sure that the image that was scanned is the image that actually run
- CKS-d6s4: A team wants to make sure that no workload in the cluster can be created with a mutable image reference, and a
- CKS-d6s4: A reviewer asks what a read-only root filesystem buys the team that a non-root user does not, and asks for the
- CKS-d6s4: A platform team reads the pod specification of a deployment and sees an image reference with a digest rather t

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
