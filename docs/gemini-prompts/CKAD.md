# CKAD — Certified Kubernetes Application Developer (CKAD)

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

- **Exam code:** CKAD
- **Course slug:** ckad-certified-kubernetes-application-developer
- **Examining body:** Kubernetes
- **The bank has 216 questions. The floor is 300, so it needs 84 more — this round should bring 40.**

## The published blueprint

Application Design and Build (20%)
Application Deployment (20%)
Application Observability and Maintenance (15%)
Application Environment, Configuration and Security (25%)
Services and Networking (20%)

## Where the facts come from

- certificationPage: https://www.cncf.io/training/certification/ckad/
- examTopics: https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf
- examTopicsMarkdown: https://github.com/cncf/curriculum/blob/master/ckad/README.md
- examOverview: https://docs.linuxfoundation.org/tc-docs/certification/tips-cka-and-ckad
- faqs: https://docs.linuxfoundation.org/tc-docs/certification/faq-cka-ckad
- practiceQuestions: https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CKAD-d1s1 — 1.1 Define, Build, and Modify Container Images   (domain: Domain 1: Application Design and Build; 12 questions already)
- CKAD-d1s2 — 1.2 Choose and Use the Right Workload Resource   (domain: Domain 1: Application Design and Build; 12 questions already)
- CKAD-d1s3 — 1.3 Multi-Container Pod Design Patterns   (domain: Domain 1: Application Design and Build; 12 questions already)
- CKAD-d1s4 — 1.4 Persistent and Ephemeral Volumes   (domain: Domain 1: Application Design and Build; 12 questions already)
- CKAD-d2s1 — 2.1 Deployments and Rolling Updates   (domain: Domain 2: Application Deployment; 12 questions already)
- CKAD-d2s2 — 2.2 Blue/Green and Canary Deployment Strategies   (domain: Domain 2: Application Deployment; 12 questions already)
- CKAD-d2s3 — 2.3 Helm and Kustomize   (domain: Domain 2: Application Deployment; 12 questions already)
- CKAD-d3s1 — 3.1 API Deprecations and Version Compatibility   (domain: Domain 3: Application Observability and Maintenance; 12 questions already)
- CKAD-d3s2 — 3.2 Probes and Health Checks   (domain: Domain 3: Application Observability and Maintenance; 12 questions already)
- CKAD-d3s3 — 3.3 Monitoring, Container Logs, and Debugging   (domain: Domain 3: Application Observability and Maintenance; 12 questions already)
- CKAD-d4s1 — 4.1 Custom Resource Definitions and Operators   (domain: Domain 4: Application Environment, Configuration and Security; 12 questions already)
- CKAD-d4s2 — 4.2 Authentication, Authorization, Admission Control, and Service Accounts   (domain: Domain 4: Application Environment, Configuration and Security; 12 questions already)
- CKAD-d4s3 — 4.3 Resource Requirements, Limits, and Quotas   (domain: Domain 4: Application Environment, Configuration and Security; 12 questions already)
- CKAD-d4s4 — 4.4 ConfigMaps and Secrets   (domain: Domain 4: Application Environment, Configuration and Security; 12 questions already)
- CKAD-d4s5 — 4.5 SecurityContexts and Application Security   (domain: Domain 4: Application Environment, Configuration and Security; 12 questions already)
- CKAD-d5s1 — 5.1 Services, Cluster DNS, and Service Troubleshooting   (domain: Domain 5: Services and Networking; 12 questions already)
- CKAD-d5s2 — 5.2 NetworkPolicies   (domain: Domain 5: Services and Networking; 12 questions already)
- CKAD-d5s3 — 5.3 Ingress Rules   (domain: Domain 5: Services and Networking; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CKAD-d1s1: A platform team publishes a public web app and writes the container image as busybox in the Pod template, expe
- CKAD-d1s1: A release pipeline builds a service image and pushes it to an internal registry as api:2.4.0. The Pod template
- CKAD-d1s1: A developer deploys a Pod with the image nginx and watches the kubelet download the image on every node where 
- CKAD-d1s1: A team pushes a container image to a private registry hosted on the corporate network and the Pods fail to sta
- CKAD-d1s1: A developer changes the image of a running Deployment from api:2.3.0 to api:2.4.0 with kubectl set image. Whic
- CKAD-d1s1: A reviewer asks why the Pod template for a service that must always run the audited build specifies the image 
- CKAD-d1s1: An operator changes imagePullPolicy on a running Pod from Always to IfNotPresent and expects the next containe
- CKAD-d1s1: A developer writes an image reference as registry.example.com:5000/team/api:2.4.0 for a registry that lives on
- CKAD-d1s1: A developer notices that a Pod scheduled onto a node that already ran the same image starts faster than one la
- CKAD-d1s1: A developer writes a Dockerfile that sets ENTRYPOINT ["/app"] and CMD ["--serve"], then a Pod spec that sets a
- CKAD-d1s1: A developer expects the kubelet to pull the image registry.example.com/api:2.4.0 during every container start 
- CKAD-d1s1: A developer writes a container image reference with capital letters and an underscore in the repository name, 
- CKAD-d1s2: A platform team must run a log collector on every node in the cluster, including nodes added later, and exactl
- CKAD-d1s2: A team runs a database with a stable DNS name per replica, a dedicated persistent volume per replica, and orde
- CKAD-d1s2: A developer needs a one-off task that runs a data export to completion and then disappears, with retries cappe
- CKAD-d1s2: A nightly batch must run at 02:00 daily and the team does not want two runs of the same job to overlap when th
- CKAD-d1s2: A developer writes a Job manifest and the API server rejects it because the pod template sets restartPolicy to
- CKAD-d1s2: A team runs a stateless web tier and wants the platform to replace Pods that fail without the team tracking re
- CKAD-d1s2: A developer deploys a stateless API and later needs to change the selector of its Deployment so it selects a d
- CKAD-d1s2: A batch import of 500 records must run with ten workers at a time and stop once every record has been processe
- CKAD-d1s2: A team wants a CronJob to stop creating new Jobs for a maintenance window without deleting the CronJob object 
- CKAD-d1s2: A developer needs a controller that keeps exactly four replica Pods running for a stateless API and replaces a
- CKAD-d1s2: A developer needs a workload that keeps a Pod on every node where a specific node label is present, and that u
- CKAD-d1s2: An operations team wants the completed Job Pods and the Job object to be cleaned up automatically once the exp
- CKAD-d1s3: A developer needs a Pod that fetches a configuration file once at startup, writes it to a shared volume, and o
- CKAD-d1s3: A Pod has an init container that runs a database schema migration and fails on the third attempt. Which behavi
- CKAD-d1s3: A team wants a log shipper to start before the application, keep running for the whole life of the Pod, and be
- CKAD-d1s3: A developer adds a container to the initContainers list with restartPolicy: Always so it behaves like a sideca
- CKAD-d1s3: Two containers in one Pod need to exchange data over TCP without going through a Service, and the application 
- CKAD-d1s3: An on-call engineer must inspect the processes and filesystem of a container that is crash looping in a runnin
- CKAD-d1s3: A developer wants to trial a debug build of an image against a Pod that holds real traffic, and must leave the
- CKAD-d1s3: A developer writes a Pod whose init container needs to run as root to prepare a directory, while the applicati
- CKAD-d1s3: A slow-starting Java application in a Pod is being killed by the kubelet before it finishes warming up, and th
- CKAD-d1s3: A team runs a Job whose Pod carries a native sidecar, and the Job object stays in the Running phase long after
- CKAD-d1s3: A developer adds an entry to the initContainers list of a Pod but forgets the restartPolicy field, and the con
- CKAD-d1s3: A developer needs to copy a file produced by an init container into a directory that the application container
- CKAD-d1s4: A data pipeline stage writes intermediate files to a shared path that a second container in the same Pod reads
- CKAD-d1s4: A developer writes a Pod that mounts an emptyDir with medium set to Memory and gives the container a memory li
- CKAD-d1s4: A team deploys a Pod that reads configuration from a directory on the node filesystem, and the directory does 
- CKAD-d1s4: A developer creates a PersistentVolumeClaim for 5Gi of storage with no PersistentVolume matching it in the clu
- CKAD-d1s4: Two Pods on different nodes both need to attach the same block-backed volume, and each of them writes to it. W
- CKAD-d1s4: An operator deletes a PersistentVolumeClaim whose PersistentVolume has the reclaim policy set to Retain. Which
- CKAD-d1s4: A StatefulSet runs a database where each replica needs its own volume, and the StatefulSet is deleted during a
- CKAD-d1s4: A developer declares a volume in a Pod spec that creates its own claim from a template, so that the storage ex
- CKAD-d1s4: A developer mounts the same named volume into two containers of a Pod at different paths and needs the applica
- CKAD-d1s4: A cluster has three storage backends, and a team wants its database claims provisioned automatically onto the 
- CKAD-d1s4: A developer schedules two Pods on two different nodes and both mount the same ReadWriteOnce claim. One Pod att
- CKAD-d1s4: A developer needs a scratch directory that is created on the node as soon as the Pod is scheduled and shared b
- CKAD-d2s1: A team rolls out a new image to a Deployment with ten replicas and wants to limit how many Pods are unavailabl
- CKAD-d2s1: A legacy application cannot run two versions at once because both would try to bind the same port on the node,
- CKAD-d2s1: A developer changes the image of a Deployment whose tag was not bumped, so the Pod template is unchanged and n
- CKAD-d2s1: After a bad release, a team needs to return a Deployment to the configuration it ran before the change. Which 
- CKAD-d2s1: A reviewer asks why a Deployment that has been rolled back ten times still returns to a specific old configura
- CKAD-d2s1: A developer applies a Deployment manifest and then tries to change spec.selector so that it matches a differen
- CKAD-d2s1: A team needs a Deployment to handle a traffic spike this afternoon without waiting for an autoscaler to react.
- CKAD-d2s1: A developer applies several fixes to a Deployment while a rollout is in progress and wants to avoid triggering
- CKAD-d2s1: An operator sees a Deployment with more Pods than its replica count during an update and wonders whether that 
- CKAD-d2s1: A developer updates the image in a Deployment with kubectl set image deployment/frontend frontend=nginx:1.27 a
- CKAD-d2s1: A developer changes the container image inside a Deployment manifest but applies the file and no new Pods are 
- CKAD-d2s1: A release engineer wants the old Pods to drain gracefully before the new ones take their place, and the Pods h
- CKAD-d2s2: A team keeps the current release running while a second Deployment runs the new release, and a single Service 
- CKAD-d2s2: A team has a blue and a green environment with identical Deployments, and wants to move all production traffic
- CKAD-d2s2: A team runs a stable Deployment with three replicas and a canary Deployment with one replica behind the same S
- CKAD-d2s2: A team wants to test a new image on a single Pod before the rest of the Deployment rolls over, and it wants a 
- CKAD-d2s2: A platform team wants to run a canary release without a second Deployment, using the standard Deployment contr
- CKAD-d2s2: A team has validated the canary release and wants to finish the rollout, yet the stable Deployment still carri
- CKAD-d2s2: An operator notices that every request still reaches the old release although a canary Deployment exists and t
- CKAD-d2s2: A team runs blue and green environments and has to justify the extra infrastructure cost to a reviewer. Which 
- CKAD-d2s2: A developer follows the canary tutorial and labels the stable Deployment with track: stable and the canary wit
- CKAD-d2s2: A release engineer is told that a canary should be validated with real production traffic before the rollout i
- CKAD-d2s2: A team wants to promote a canary release to production traffic and still be able to roll back within seconds i
- CKAD-d2s2: A reviewer asks how the canary and blue/green patterns differ from an ordinary rolling update in terms of the 
- CKAD-d2s3: A developer renders a chart locally to review the exact manifests it would create, without contacting the clus
- CKAD-d2s3: A chart package exposes a chart version and an appVersion, and a reviewer asks which one tells the operator wh
- CKAD-d2s3: A team keeps environment-specific settings for a chart in a file and wants to override the packaged defaults a
- CKAD-d2s3: A developer needs to add a fixed prefix to the names of every resource in a set of manifests, without templati
- CKAD-d2s3: A team wants to confirm what a Kustomize overlay will produce before applying it to the cluster. Which command
- CKAD-d2s3: A developer needs a ConfigMap built from a properties file, generated as part of a Kustomize overlay rather th
- CKAD-d2s3: A release manager installs a chart from a repository and the command fails because the repository index was ne
- CKAD-d2s3: A chart is published as version 2.1.0 and deploys application release 4.5.0, and a reviewer wants the two fact
- CKAD-d2s3: A team runs an application whose configuration must differ between staging and production, and it wants one pa
- CKAD-d2s3: A developer writes a chart and wants to check it for problems before it reaches the cluster or a chart reposit
- CKAD-d2s3: A platform team keeps base manifests in one directory and wants a staging variant that changes the image tag, 
- CKAD-d2s3: A team upgrades a Helm release to a newer chart version and the deployment fails because the new chart require
- CKAD-d3s1: A developer applies a manifest that declares a CronJob with apiVersion batch/v1beta1 to a cluster running a cu
- CKAD-d3s1: A platform team still has manifests that create NetworkPolicy objects with apiVersion extensions/v1beta1 and w
- CKAD-d3s1: A developer upgrades a manifest from admissionregistration.k8s.io/v1beta1 to the v1 version of the webhook con
- CKAD-d3s1: A team has to justify a migration plan to its governance group and wants the rule that governs how long a beta
- CKAD-d3s1: A reviewer asks whether a GA API version can be deleted from a cluster as soon as a newer GA version exists. W
- CKAD-d3s1: An engineer on a workstation runs kubectl 1.38 against a control plane whose kube-apiserver is at 1.37, and th
- CKAD-d3s1: A cluster operator wants to know which kubelet versions remain supported against a kube-apiserver at v1.37. Ac
- CKAD-d3s1: A team wants to list every resource type and API version the cluster currently serves so it can audit its mani
- CKAD-d3s1: A developer needs the exact schema of a custom resource so they can write a valid manifest for it. Which comma
- CKAD-d3s1: A team that upgraded manifests to apps/v1 wants to know how long the apps/v1 version has been available, so it
- CKAD-d3s1: A release engineer migrates an autoscaling manifest from autoscaling/v2beta2 to a current version and has to c
- CKAD-d3s1: A reviewer asks why a deprecated beta API version can be replaced by another beta version but not by an alpha 
- CKAD-d3s2: A service Pod passes its readiness check but the kubelet restarts its container every few minutes, and the ope
- CKAD-d3s2: A backend Pod is running but its dependency is not ready yet, so the Service keeps routing requests to it and 
- CKAD-d3s2: A Java service needs about ninety seconds to warm up, and the liveness probe currently kills it during startup
- CKAD-d3s2: A developer defines a probe with no timing fields and wonders when it will first run and how often it repeats 
- CKAD-d3s2: A team wants to check whether the database port on a Pod is accepting connections, and it does not want the pr
- CKAD-d3s2: A developer needs a probe that calls the application's standard gRPC health checking service on port 50051. Wh
- CKAD-d3s2: An operator asks who actually runs the health probes against the Pod, because the control plane was unreachabl
- CKAD-d3s2: A Pod's liveness probe fails twice, then succeeds, and the operator wants to know how the failure counter is t
- CKAD-d3s2: A developer needs an HTTP readiness check on port 8080 at the path /ready and wants the kubelet to send an ext
- CKAD-d3s2: A team serves an application that speaks HTTP/2 cleartext only, and the health endpoint rejects HTTP/1.1 reque
- CKAD-d3s2: A developer writes an exec probe whose command returns a non-zero exit code while the application is healthy. 
- CKAD-d3s2: A reviewer asks whether a Pod with only a readiness probe can still be restarted by Kubernetes if the applicat
- CKAD-d3s3: A developer runs kubectl top pods in a cluster and gets no output at all, while kubectl get pods works normall
- CKAD-d3s3: A Pod has been accepted by the API server but never starts, and the operator needs the reason. Which command s
- CKAD-d3s3: A Pod is stuck in the Pending phase and the operator suspects the cluster has no room for the memory the Pod r
- CKAD-d3s3: A container starts and immediately exits, then Kubernetes restarts it repeatedly with a growing delay between 
- CKAD-d3s3: A developer needs the output that a crashed container printed before it exited, while the Pod has already been
- CKAD-d3s3: A Pod runs an application container and a log shipper container, and the operator wants the application output
- CKAD-d3s3: An operator wants the recent cluster events in time order so that the first failure can be identified in the c
- CKAD-d3s3: A developer wants a shell inside a running container to inspect the process list and the filesystem without re
- CKAD-d3s3: A team must look inside a container of a Pod that is crashing, and they do not want to alter the running Pod o
- CKAD-d3s3: An operator needs to investigate a node level problem such as a stuck kubelet, and the debugging documentation
- CKAD-d3s3: A developer wants to pull one column of a custom resource listing rather than the whole table. Which output fo
- CKAD-d3s3: A team needs the application's own log lines to reach a central store, and asks which layer of Kubernetes hand
- CKAD-d4s1: A platform team wants to add a first class Backup resource to the cluster so that backups are requested in the
- CKAD-d4s1: A definition lists two versions of a custom resource, one with served true and storage false and one with serv
- CKAD-d4s1: A developer needs the custom resource a team created to be visible in every namespace of the cluster rather th
- CKAD-d4s1: A team adds fields to a custom resource definition and finds that extra fields sent by a client are silently d
- CKAD-d4s1: A platform team wants the status of a custom resource to be updated without rewriting the whole object through
- CKAD-d4s1: A team operates two versions of a custom resource whose fields differ, and the API server needs to translate b
- CKAD-d4s1: A team has built a controller that watches a custom resource and creates the backup jobs it describes. Which p
- CKAD-d4s1: A team runs an operator inside the cluster and needs it to create and watch the resources it manages. Which Ku
- CKAD-d4s1: A developer needs to know whether the cluster already serves a custom resource type before writing the manifes
- CKAD-d4s1: A developer wants to read the fields of a custom resource type before writing a manifest for it, and wants the
- CKAD-d4s1: A team upgrades a custom resource definition so that a new version is stored, but objects already written stil
- CKAD-d4s1: A reviewer asks why an operator design keeps the custom resource as the source of truth rather than storing th
- CKAD-d4s2: A team wants a shared ClusterRole granted to three developers in only the staging namespace. Which combination
- CKAD-d4s2: An administrator needs a rule that lets a service account read Secrets but only the one named database-credent
- CKAD-d4s2: A reviewer asks how a developer could be given access to a container's log stream, which lives under a subreso
- CKAD-d4s2: A team wants a role that automatically gains every permission granted by the labels on a set of other ClusterR
- CKAD-d4s2: A developer needs to confirm whether a service account may list Pods in a namespace, without creating any test
- CKAD-d4s2: A security team must ensure that every Pod submitted to a namespace gets a resource limit injected even when t
- CKAD-d4s2: A platform team applies the Pod Security Standards to a namespace so that privileged containers are rejected o
- CKAD-d4s2: A Pod needs no access to the Kubernetes API at all, and the team wants to remove the credential that normally 
- CKAD-d4s2: A developer finds that no Secret object exists for the default service account of a namespace on a current clu
- CKAD-d4s2: An administrator needs a subject to have exactly the permissions of the built-in view role across every namesp
- CKAD-d4s2: A reviewer asks how a subject ends up with no permission to list Pods in a namespace where two Roles are bound
- CKAD-d4s2: A team needs an API server that accepts RBAC rules and also delegates some decisions to an external authorizer
- CKAD-d4s3: A developer asks which of the request and the limit actually influences where a Pod is placed in the cluster. 
- CKAD-d4s3: A container exceeds the CPU limit it was given and becomes slow but is not killed, while a container that exce
- CKAD-d4s3: A Pod's containers all declare equal CPU and memory requests and limits, and the operator wants to know which 
- CKAD-d4s3: A node is under memory pressure and the kubelet has to choose which Pod to evict first from that node. Which P
- CKAD-d4s3: A developer sets only a CPU request on a container and no limits, and asks what the effective limit will be at
- CKAD-d4s3: A namespace has a LimitRange and a team keeps forgetting to set memory requests on new Pods. Which behaviour d
- CKAD-d4s3: A Pod creation is rejected because it would use more memory than the namespace is allowed to consume. Which ob
- CKAD-d4s3: A reviewer wants to see how much of a namespace's quota is already in use today. Which command reports the use
- CKAD-d4s3: A team wants to stop a namespace from creating more than twenty Pods, and asks which quota field expresses tha
- CKAD-d4s3: A container writes a large scratch file into an emptyDir that has medium set to Memory, and the container is t
- CKAD-d4s3: A developer wants to know which objects a namespace's quota governs, and the documentation lists both object c
- CKAD-d4s3: A namespace contains no ResourceQuota object, and an operator asks whether the team can create an unlimited nu
- CKAD-d4s4: A developer needs to hand a non-sensitive application setting to a Pod and wants the value to appear as a file
- CKAD-d4s4: A developer writes a Secret manifest and notices that the values appear base64 encoded, then asks whether the 
- CKAD-d4s4: A team needs a Secret that holds a TLS certificate and its private key for an Ingress controller to use in the
- CKAD-d4s4: A Pod pulls its image from a private registry and the kubelet cannot authenticate against it. Which Secret typ
- CKAD-d4s4: A developer must create a Secret whose value is typed literally on the command line and must be consumed as an
- CKAD-d4s4: A team wants to guarantee that a configuration object can never be altered after it is published, so that ever
- CKAD-d4s4: A developer writes a Secret with a plain text password under stringData and asks how the stored object will lo
- CKAD-d4s4: A Pod mounts a ConfigMap as a volume, and the operator deletes the ConfigMap while the Pod keeps running. Whic
- CKAD-d4s4: A developer needs the Pod's own name and namespace inside the container without hard-coding them in the manife
- CKAD-d4s4: A team needs to hand a Pod several non-sensitive settings as environment variables without listing each one in
- CKAD-d4s4: A developer writes a ConfigMap with binary content and asks which field should hold it so that the API server 
- CKAD-d4s4: A reviewer asks why a Pod should be given a ConfigMap for its settings rather than a Secret, given that a Secr
- CKAD-d4s5: A developer sets runAsNonRoot to true on a container whose image declares no user, so it runs as root by defau
- CKAD-d4s5: A container's securityContext does not mention allowPrivilegeEscalation, and a reviewer wants to know the valu
- CKAD-d4s5: A security review flags a manifest that sets allowPrivilegeEscalation to false while the container is also mar
- CKAD-d4s5: A developer sets readOnlyRootFilesystem to true on a container and the application fails because it tries to w
- CKAD-d4s5: A team wants to harden its containers and plans to drop NET_RAW, but the application's health check uses ping 
- CKAD-d4s5: A cluster applies the restricted Pod Security profile to a namespace and a developer submits a Pod that runs a
- CKAD-d4s5: A reviewer asks which Linux capabilities a container in a restricted Pod must have, and what the profile deman
- CKAD-d4s5: A container must write into a shared volume that is owned by root, and the team does not want to run the conta
- CKAD-d4s5: A team wants a container to be limited to the system calls it actually needs, and asks which security context 
- CKAD-d4s5: A developer needs to know which Pod Security profile blocks host namespaces and privileged containers while st
- CKAD-d4s5: A reviewer asks which namespace label makes the Pod Security Admission controller reject non-compliant Pods ra
- CKAD-d4s5: A developer wants the container's process to be confined to the node's default AppArmor program profile rather
- CKAD-d5s1: A team needs to expose a web application to traffic arriving from outside the cluster on a node port, without 
- CKAD-d5s1: A developer creates a Service with clusterIP set to None so that the client library can talk to each Pod direc
- CKAD-d5s1: A developer declares a Service with port 80 and targetPort 8080, and the Pods behind it listen on 8080. Which 
- CKAD-d5s1: A client Pod tries to resolve the name of a Service in a different namespace and gets no answer, while the sam
- CKAD-d5s1: A Service exists and clients get a connection refused even though the Pods behind it are running and ready. Wh
- CKAD-d5s1: A developer wants a client to keep reaching the same Pod for a period so that in-memory session state stays va
- CKAD-d5s1: A team wants a Service that points at an external database host name without proxying any traffic, so that cli
- CKAD-d5s1: A platform team must expose an application to the internet and needs an address supplied by the cloud provider
- CKAD-d5s1: A developer needs to forward a local port to the Service in a namespace so that a browser on the workstation c
- CKAD-d5s1: A reviewer asks why the cluster creates EndpointSlice objects rather than leaving the endpoints of a Service i
- CKAD-d5s1: A developer wants the Service for a Deployment that already exists, and asks which command creates a Service t
- CKAD-d5s1: A developer sets the hostname and subdomain fields on a Pod so that it can be addressed by a stable DNS name. 
- CKAD-d5s2: A team writes a NetworkPolicy that selects Pods labelled role: database and lists Ingress in its policyTypes, 
- CKAD-d5s2: A policy lists a peer with both a podSelector and a namespaceSelector in the same from entry. Which traffic do
- CKAD-d5s2: A security team writes a policy allowing ingress from Pods labelled app: client and from Pods labelled app: ad
- CKAD-d5s2: A cluster administrator has written sensible NetworkPolicy objects, but traffic between Pods is still flowing 
- CKAD-d5s2: A team adds a policy with Egress in its policyTypes and an empty to list to a namespace, and then every Pod in
- CKAD-d5s2: A reviewer asks what happens to the response packets of a connection that a Pod initiated and that a NetworkPo
- CKAD-d5s2: A developer wants a policy that limits the sources of traffic to a CIDR range but excludes one subnet inside i
- CKAD-d5s2: A team applies two separate policies to the same namespace, one allowing ingress from Pods in the frontend nam
- CKAD-d5s2: A developer needs to allow traffic on TCP port 5432 only, and asks which fields of the policy express the prot
- CKAD-d5s2: A platform team wants a policy that applies to every Pod in a namespace without listing labels one by one. Whi
- CKAD-d5s2: A developer writes a policy with only a podSelector and no policyTypes field, and asks which direction the pol
- CKAD-d5s2: A reviewer asks what a NetworkPolicy is able to filter, given that it works at the IP address and port level. 
- CKAD-d5s3: A team creates an Ingress with the right hosts and paths, but no traffic arrives, and kubectl get ingressclass
- CKAD-d5s3: An Ingress has a rule with path /api using pathType Prefix and another rule with path /api/v1 using pathType P
- CKAD-d5s3: A developer needs a path to match only the exact request target and no longer path beneath it. Which pathType 
- CKAD-d5s3: A team serves HTTPS through an Ingress and the controller reports a missing certificate. Which part of the Ing
- CKAD-d5s3: A team wants the requests that match none of the rules of an Ingress to be forwarded to a specific Service. Wh
- CKAD-d5s3: A developer needs one Ingress object to serve three applications on three host names, each with its own path p
- CKAD-d5s3: A reviewer asks how a request is forwarded once a rule and path have matched, and which object the Ingress bac
- CKAD-d5s3: A team has manifests that use the old kubernetes.io/ingress.class annotation, and a reviewer asks what replace
- CKAD-d5s3: An operator checks the status of an Ingress and finds the external address the controller has provisioned for 
- CKAD-d5s3: A reviewer asks whether an Ingress object alone is enough to route traffic in a cluster. Which statement about
- CKAD-d5s3: A developer creates an Ingress from the command line and wants to see the rules the tool produced afterwards. 
- CKAD-d5s3: A team runs an Ingress controller that understands a different set of path semantics from the one the API defi

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
