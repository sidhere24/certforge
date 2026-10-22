# TF-ASSOC — HashiCorp Certified: Terraform Associate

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

- **Exam code:** TF-ASSOC
- **Course slug:** tf-associate-hashicorp-certified-terraform-associate
- **Examining body:** HashiCorp
- **The bank has 202 questions. The floor is 300, so it needs 98 more — this round should bring 40.**

## The published blueprint

Infrastructure as Code (IaC) with Terraform
Terraform fundamentals
Core Terraform workflow
Terraform configuration
Terraform modules
Terraform state management
Maintain infrastructure with Terraform
HCP Terraform

## Where the facts come from

- examGuide: https://developer.hashicorp.com/certifications/terraform-associate
- sampleQuestions: https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-questions-004
- examContentList: https://developer.hashicorp.com/terraform/tutorials/certification-004/associate-review-004

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- TF-ASSOC-d1s1 — 1.1 IaC concepts, IaC advantages, and multi-cloud workflows   (domain: Module 1: Infrastructure as Code (IaC) with Terraform; 13 questions already)
- TF-ASSOC-d2s1 — 2.1 Installing and versioning Terraform providers   (domain: Module 2: Terraform fundamentals; 13 questions already)
- TF-ASSOC-d2s2 — 2.2 Multiple providers and how Terraform manages state   (domain: Module 2: Terraform fundamentals; 13 questions already)
- TF-ASSOC-d3s1 — 3.1 The Terraform workflow, init and validate   (domain: Module 3: Core Terraform workflow; 13 questions already)
- TF-ASSOC-d3s2 — 3.2 Plan, apply, destroy and formatting   (domain: Module 3: Core Terraform workflow; 13 questions already)
- TF-ASSOC-d4s1 — 4.1 Resources, data sources, references and dependencies   (domain: Module 4: Terraform configuration; 13 questions already)
- TF-ASSOC-d4s2 — 4.2 Variables, outputs, complex types and functions   (domain: Module 4: Terraform configuration; 12 questions already)
- TF-ASSOC-d4s3 — 4.3 Custom conditions, validation and sensitive data   (domain: Module 4: Terraform configuration; 13 questions already)
- TF-ASSOC-d5s1 — 5.1 Module sources, structure and composition   (domain: Module 5: Terraform modules; 13 questions already)
- TF-ASSOC-d5s2 — 5.2 Module variable scope and module versions   (domain: Module 5: Terraform modules; 12 questions already)
- TF-ASSOC-d6s1 — 6.1 The local backend and configuring remote state   (domain: Module 6: Terraform state management; 12 questions already)
- TF-ASSOC-d6s2 — 6.2 State locking, drift and managing state   (domain: Module 6: Terraform state management; 13 questions already)
- TF-ASSOC-d7s1 — 7.1 Importing, inspecting state and enabling verbose logging   (domain: Module 7: Maintain infrastructure with Terraform; 12 questions already)
- TF-ASSOC-d8s1 — 8.1 Creating infrastructure with HCP Terraform and connecting the CLI   (domain: Module 8: HCP Terraform; 12 questions already)
- TF-ASSOC-d8s2 — 8.2 Collaboration and governance features   (domain: Module 8: HCP Terraform; 13 questions already)
- TF-ASSOC-d8s3 — 8.3 Organizing workspaces, projects and run triggers   (domain: Module 8: HCP Terraform; 12 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- TF-ASSOC-d1s1: New to the platform team, you need to explain infrastructure as code to a director whose company runs AWS, Azu
- TF-ASSOC-d1s1: Your platform team is deciding whether to move from hand-built infrastructure to infrastructure as code for a 
- TF-ASSOC-d1s1: A stakeholder asks what Terraform can actually manage beyond virtual machines, and wants the scope stated the 
- TF-ASSOC-d1s1: Your company runs a payments service split across AWS and Google Cloud so that a single provider outage cannot
- TF-ASSOC-d1s1: A platform engineer must explain why putting a network change under version control is safer than applying it 
- TF-ASSOC-d1s1: You are changing a VPC's properties and also scaling the number of virtual machines inside that VPC in one con
- TF-ASSOC-d1s1: A company wants one Terraform workflow to manage a Kubernetes cluster, a DNS zone and a SaaS ticketing tool. W
- TF-ASSOC-d1s1: A regulated bank runs its core ledger on-premises and its customer portal in a public cloud, and the infrastru
- TF-ASSOC-d1s1: Your change advisory board will not approve infrastructure changes until the team can show exactly what will h
- TF-ASSOC-d1s1: Two teams build environments for the same service in different regions. The lead engineer wants one reviewed d
- TF-ASSOC-d1s1: A team migrated a manually built staging stack into Terraform but keeps finding that the real environment and 
- TF-ASSOC-d1s1: A new colleague asks you to describe the core Terraform workflow from memory. Which description matches the th
- TF-ASSOC-d1s1: A team is moving from hand-built servers to Terraform, and the lead asks what IaC gives the organisation that 
- TF-ASSOC-d2s1: A new configuration declares no required_providers block, yet the plan output lists many resources of type aws
- TF-ASSOC-d2s1: Your team wants two AWS provider configurations in one root module, one for a production region and one for a 
- TF-ASSOC-d2s1: A platform team commits .terraform.lock.hcl to version control and wants every developer and every CI job to u
- TF-ASSOC-d2s1: A security reviewer assumes that pinning a module version in the dependency lock file will also freeze which p
- TF-ASSOC-d2s1: You want to upgrade a provider to a newer release, but you must first confirm the newer build still satisfies 
- TF-ASSOC-d2s1: An air-gapped build agent cannot reach the Terraform Registry, but the team has already downloaded provider pl
- TF-ASSOC-d2s1: A provider is installed but every operation fails with a message about a missing region. HashiCorp's provider 
- TF-ASSOC-d2s1: Your company has published an internal module that supports only a narrow range of its provider, and you want 
- TF-ASSOC-d2s1: A provider is released on a different schedule from Terraform itself, and the team wants to know who controls 
- TF-ASSOC-d2s1: A team keeps one shared provider configuration for every child module, and a reviewer asks whether that behavi
- TF-ASSOC-d2s1: Your organisation mirrors the Terraform Registry internally and wants every machine to fetch provider plugins 
- TF-ASSOC-d2s1: A reviewer asks which part of a provider requirement identifies the exact place a plugin is published, so that
- TF-ASSOC-d2s1: A team wants every machine to use exactly the same provider build, and to refuse a plugin whose contents have 
- TF-ASSOC-d2s2: A resource block contains no provider argument, and its type is aws_instance. According to HashiCorp's meta-ar
- TF-ASSOC-d2s2: A configuration deploys to two AWS regions. The west region resources must use the aliased provider configurat
- TF-ASSOC-d2s2: A shared module needs a non-default provider configuration for one resource type, and the root module already 
- TF-ASSOC-d2s2: A new engineer asks why Terraform cannot work at all without state, even for a brand new configuration with no
- TF-ASSOC-d2s2: Your team stores Terraform state on a shared filesystem that several engineers edit by hand when a binding loo
- TF-ASSOC-d2s2: Before Terraform prints a plan, it refreshes its view of the real infrastructure so the recorded state is curr
- TF-ASSOC-d2s2: A compliance auditor asks where sensitive values such as an initial database password end up when a team keeps
- TF-ASSOC-d2s2: You need to list every resource address currently tracked, and you also need the full attributes of one specif
- TF-ASSOC-d2s2: A team runs Terraform against a remote backend and a colleague claims the state subcommands only work against 
- TF-ASSOC-d2s2: Your organisation runs several Terraform configurations that each need to hand one resource over to a differen
- TF-ASSOC-d2s2: After a configuration change, an engineer finds that the plan proposes destroying a database that must keep ru
- TF-ASSOC-d2s2: A team relies on HCP Terraform for the infrastructure it manages and also keeps a backend block in its configu
- TF-ASSOC-d2s2: A configuration manages resources in two accounts of the same cloud, and the team must say what the state file
- TF-ASSOC-d3s1: A new engineer clones a repository that contains Terraform configuration and immediately runs terraform plan, 
- TF-ASSOC-d3s1: Your team wants to move to a newer build of a cloud provider after a security advisory, but the dependency loc
- TF-ASSOC-d3s1: A platform team stores backend credentials in a CI secret and wants them injected at init time instead of bein
- TF-ASSOC-d3s1: An engineer claims that terraform validate will tell you whether your Terraform can reach a remote state backe
- TF-ASSOC-d3s1: A module author wants to catch a misspelled resource argument before the module is published to a registry for
- TF-ASSOC-d3s1: Your editor integration wants to surface configuration errors as you type inside the editor pane. Which option
- TF-ASSOC-d3s1: A CI pipeline runs Terraform on every pull request and has started failing because init waits for an answer to
- TF-ASSOC-d3s1: Your team keeps configuration in a Git repository and wants a single command that checks the repository out an
- TF-ASSOC-d3s1: A developer wants to know where Terraform found the requirement for a particular provider, so they can decide 
- TF-ASSOC-d3s1: Two engineers disagree about whether terraform validate can confirm that a reusable module will work for the v
- TF-ASSOC-d3s1: A CI job fails intermittently with a message that another process holds the state lock. Which init option does
- TF-ASSOC-d3s1: A reviewer asks where in the documented core workflow the initialisation step belongs, and which stage it prep
- TF-ASSOC-d3s1: A new working directory of configuration has been written and no run has been attempted yet. Which TWO steps d
- TF-ASSOC-d3s2: You run terraform plan on a configuration that adds one instance and changes the size of another. Which three 
- TF-ASSOC-d3s2: Your CI script needs to know whether a plan contains any changes at all, and must tell that case apart from a 
- TF-ASSOC-d3s2: A reviewer wants the plan to refresh state from the real infrastructure without proposing any resource changes
- TF-ASSOC-d3s2: An operator uses terraform plan -target to limit a plan to one resource and is surprised when a related resour
- TF-ASSOC-d3s2: Your change window requires that exactly the plan reviewed in the meeting is what gets applied later. Which se
- TF-ASSOC-d3s2: A pipeline applies a configuration unattended and the run stops waiting for an approval answer. Which apply op
- TF-ASSOC-d3s2: Your Terraform Enterprise team wants to see what a destroy would remove before approving it, without removing 
- TF-ASSOC-d3s2: A wrapper script passes a saved plan file to terraform destroy and Terraform reports an error about that argum
- TF-ASSOC-d3s2: A pre-commit hook should fail when a configuration file is not in canonical style, without rewriting the file.
- TF-ASSOC-d3s2: Your repository keeps Terraform files in nested folders and you want formatting checked across all of them. Wh
- TF-ASSOC-d3s2: A teammate claims terraform fmt rewrites your configuration so that the code changes meaning, which is why rev
- TF-ASSOC-d3s2: Your platform team wants to test whether a configuration would destroy anything at all, before any real run ha
- TF-ASSOC-d3s2: A team wants to see what a change would do before it happens, and wants the configuration file kept in a consi
- TF-ASSOC-d4s1: You need a Terraform configuration that both creates a new bucket and reads the attributes of a bucket that al
- TF-ASSOC-d4s1: A data block in your configuration looks up an existing network by its tag. Which statement best describes Ter
- TF-ASSOC-d4s1: Your configuration creates three subnets from one block with for_each, and you must reference a single subnet 
- TF-ASSOC-d4s1: An instance block passes its identifier into another resource's argument using aws_instance.web.id. Which docu
- TF-ASSOC-d4s1: A configuration builds a bucket policy string from a variable and a resource attribute. The current code uses 
- TF-ASSOC-d4s1: Two resources are created independently by Terraform, but the second must only be created after the first has 
- TF-ASSOC-d4s1: Your team wants to create a fixed pool of identical instances from one block, and separately a set of instance
- TF-ASSOC-d4s1: A plan looks clean, but the apply later fails because an argument was built from a value Terraform could not k
- TF-ASSOC-d4s1: A database's storage must be replaced before the old volume is destroyed, because the service cannot lose its 
- TF-ASSOC-d4s1: A production database must not be destroyed by accident when someone deletes its block from the configuration.
- TF-ASSOC-d4s1: A tag applied by a separate policy tool keeps drifting away from the value in the Terraform configuration, and
- TF-ASSOC-d4s1: A team must run a command inside a newly created virtual machine before the application is deployed to it. Whi
- TF-ASSOC-d4s1: A configuration must read the id of an existing network that Terraform does not manage, and then use it. Which
- TF-ASSOC-d4s2: A shared module hard-codes the instance size and the subnet, so every team must edit the module source before 
- TF-ASSOC-d4s2: A variable has no default value and your CI job runs terraform plan with no value supplied for it. Which behav
- TF-ASSOC-d4s2: Your team sets the same variable in an environment variable, in terraform.tfvars and with the -var command lin
- TF-ASSOC-d4s2: A root module needs to publish the subnet identifiers it created so a separate configuration can consume them.
- TF-ASSOC-d4s2: Your module accepts a list of subnet CIDRs, and a caller passes a list that contains the same CIDR twice. Whic
- TF-ASSOC-d4s2: A reviewer asks how Terraform groups values into types, and wants the classification HashiCorp's type constrai
- TF-ASSOC-d4s2: Your team wants to compute a list of subnet identifiers from a map of subnets and join them into a single comm
- TF-ASSOC-d4s2: A developer asks whether the team can define a reusable helper function for building resource names inside a T
- TF-ASSOC-d4s2: A configuration needs the same set of tags applied to several resources, and the team wants one place to chang
- TF-ASSOC-d4s2: A module consumer must pass a list of strings, but the caller passes a single string instead. Which outcome do
- TF-ASSOC-d4s2: An automation tool needs the database endpoint after an apply, and your team wants it printed in the terminal 
- TF-ASSOC-d4s2: Your team wants to build a list of subnet names from a map of subnets, one element for each key, using a for e
- TF-ASSOC-d4s3: A resource must only be created if the environment variable it references resolves to a production value. Wher
- TF-ASSOC-d4s3: After creating a storage bucket, your team wants Terraform to fail if the bucket's region is not the one the p
- TF-ASSOC-d4s3: Your team wants a health check that reports whether a load balancer is working, without stopping the apply whe
- TF-ASSOC-d4s3: A module author wants a consumer to pass a valid region name, and the module should reject anything else befor
- TF-ASSOC-d4s3: A security review finds that a database password written as a sensitive variable still appears inside the plan
- TF-ASSOC-d4s3: Your organisation moved Terraform state to a managed remote backend and wants to know what Terraform itself gu
- TF-ASSOC-d4s3: A developer needs an API token for a provider, but it must not appear in the configuration file or be kept in 
- TF-ASSOC-d4s3: Your team wants to pass a generated password into a managed resource without Terraform ever recording it. Whic
- TF-ASSOC-d4s3: Secrets live in HashiCorp Vault and your team wants Terraform to consume them without putting them in configur
- TF-ASSOC-d4s3: A reviewer asks how to choose between variable validation, preconditions, postconditions and checks. Which gui
- TF-ASSOC-d4s3: A configuration creates a bucket and you want Terraform to refuse to proceed when the bucket name is empty, wi
- TF-ASSOC-d4s3: Your team applies resources with a nested module and one of the module's outputs contains a token that must be
- TF-ASSOC-d4s3: A team must stop a plan that would create a resource in a region it is not allowed to use, and keep a secret o
- TF-ASSOC-d5s1: Your team wants to reuse an internal module that lives in a Git repository, and the repository is large enough
- TF-ASSOC-d5s1: After terraform init in a directory that calls a registry module, an engineer cannot find the module's files i
- TF-ASSOC-d5s1: A root configuration calls the same network module twice with different subnets, and the second call fails bec
- TF-ASSOC-d5s1: Your team publishes a reusable network module to a private registry and wants the documentation tooling to rec
- TF-ASSOC-d5s1: A parent module needs the identifier of a subnet that a child module created, so it can pass it to another res
- TF-ASSOC-d5s1: Your team builds a configuration by nesting modules three levels deep and wants to know which rules still appl
- TF-ASSOC-d5s1: A reviewer asks why a module source address must be written as a literal string rather than built from a varia
- TF-ASSOC-d5s1: Your team wants to call the same module twice with different configuration each time, using a map of settings.
- TF-ASSOC-d5s1: A module consumer needs to pass the region into a module that declares an input called region. Which mapping d
- TF-ASSOC-d5s1: Your organisation hosts its own modules in a private registry and wants Terraform to install them alongside pu
- TF-ASSOC-d5s1: A Git-hosted module has moved to a new tag, and your team wants the configuration to pull that specific releas
- TF-ASSOC-d5s1: Your team's platform group wants one module that builds a network, another that builds compute, and a third th
- TF-ASSOC-d5s1: A team shares a module in a private registry, and another team keeps one in its own repository. Which TWO modu
- TF-ASSOC-d5s2: A parent module passes a value into a child module, and the child's own variable block declares a default for 
- TF-ASSOC-d5s2: Two modules in the same configuration each declare a variable called environment, and the parent needs to give
- TF-ASSOC-d5s2: A child module publishes a list of subnet identifiers, and the parent module needs to iterate over them to bui
- TF-ASSOC-d5s2: A child module must create resources in a specific region using an aliased provider configuration, and the par
- TF-ASSOC-d5s2: Your team consumes a registry module and wants to be sure that every developer and CI job installs exactly the
- TF-ASSOC-d5s2: A module block sets both a version argument and a count argument, and Terraform rejects the configuration. Whi
- TF-ASSOC-d5s2: Your team wants to move from one published release of a registry module to the next without changing the sourc
- TF-ASSOC-d5s2: A reviewer asks why a module sourced from a Git repository cannot use the version argument the way a registry 
- TF-ASSOC-d5s2: A root module defines a local value and a child module also defines a local value with the same name. Which st
- TF-ASSOC-d5s2: Your organisation publishes modules to a private registry and wants consumers to pick a stable release rather 
- TF-ASSOC-d5s2: A team wants a module to read a value from a parent configuration without the parent having to pass it explici
- TF-ASSOC-d5s2: A shared module declares its own provider requirement, and the root configuration already contains a provider 
- TF-ASSOC-d6s1: A team has no backend block in its configuration and stores state on the machine that runs Terraform. Which ba
- TF-ASSOC-d6s1: Your configuration must store state in a cloud object store, and an engineer puts the bucket name in a variabl
- TF-ASSOC-d6s1: A team wants to switch a configuration from local state to a remote object store, and a reviewer asks where th
- TF-ASSOC-d6s1: A configuration includes two backend blocks with different bucket names, one inside the terraform block and on
- TF-ASSOC-d6s1: Your organisation has adopted HCP Terraform and its workspaces already manage state for the configuration. An 
- TF-ASSOC-d6s1: A team stores state in a remote backend and asks what Terraform writes to the local disk during normal operati
- TF-ASSOC-d6s1: Two backends both provide locking for Terraform state, and the documentation distinguishes how each one acquir
- TF-ASSOC-d6s1: A developer needs to inspect the state stored in a remote backend without running a plan or an apply at all. W
- TF-ASSOC-d6s1: A local backend configuration uses non-default workspaces, and an engineer needs to know where those workspace
- TF-ASSOC-d6s1: Your CI job runs against a local backend and must write a specific state filename so it does not clash with th
- TF-ASSOC-d6s1: A reviewer asks why the backend block in a configuration cannot be switched to a different remote store withou
- TF-ASSOC-d6s1: A security review notes that state values never touch the local disk once a remote backend is configured, and 
- TF-ASSOC-d6s2: Two engineers run terraform apply against the same backend at the same time, and one of them waits and then fa
- TF-ASSOC-d6s2: A pipeline reports that it could not acquire the state lock within the configured timeout. Which option does H
- TF-ASSOC-d6s2: A run failed and left a state lock behind, and the team needs to release it before the next apply. Which requi
- TF-ASSOC-d6s2: A teammate suggests running force-unlock while another colleague's apply is still running in the same workspac
- TF-ASSOC-d6s2: Your team uses a backend whose documentation says it does not support locking, and a reviewer asks what Terraf
- TF-ASSOC-d6s2: Someone edited a security group directly in the cloud console, and the team wants Terraform to record that rea
- TF-ASSOC-d6s2: A team has renamed a resource in its configuration and the plan proposes destroying and recreating it. Which c
- TF-ASSOC-d6s2: A database must be handed over to a team that manages it with another tool, and the database itself must keep 
- TF-ASSOC-d6s2: A platform engineer knows a resource must leave Terraform's management but has not yet decided how to do it, a
- TF-ASSOC-d6s2: Your team is splitting a large configuration into several smaller ones and wants to know what the documentatio
- TF-ASSOC-d6s2: A configuration rename would otherwise look like a destroy and a create, but the remote object must stay in pl
- TF-ASSOC-d6s2: A reviewer asks what Terraform does when it detects that the real infrastructure no longer matches the recorde
- TF-ASSOC-d6s2: A team has renamed a resource in its configuration and has also taken one resource out of Terraform's care. Wh
- TF-ASSOC-d7s1: A team must bring an existing load balancer under Terraform management without rebuilding the object. Which co
- TF-ASSOC-d7s1: An engineer needs to import an existing AWS Route 53 hosted zone and asks what value to pass as the ID argumen
- TF-ASSOC-d7s1: A team imported the same virtual machine into two different resource addresses by mistake during an adoption p
- TF-ASSOC-d7s1: After a successful import, the object sits in Terraform state but the team still has to hand-edit configuratio
- TF-ASSOC-d7s1: A team is adopting twelve existing subnets and wants Terraform to write the resource blocks for each of them. 
- TF-ASSOC-d7s1: A team wants to import several existing objects and review the imports as part of the normal workflow before a
- TF-ASSOC-d7s1: An operator wants to see the full set of resource addresses Terraform currently tracks before running a plan. 
- TF-ASSOC-d7s1: A security engineer asks what a team risks when it pipes the output of terraform show -json straight into a ce
- TF-ASSOC-d7s1: A provider call keeps timing out during an apply and the team needs to see what Terraform is doing under the h
- TF-ASSOC-d7s1: A developer wants the most detailed Terraform logs but also wants to avoid noise from provider plugins. Which 
- TF-ASSOC-d7s1: A team sets TF_LOG_PATH to a file but the file stays empty after several runs of the plan. Which requirement d
- TF-ASSOC-d7s1: A support engineer asks which log level to choose when they need the most detailed output that Terraform produ
- TF-ASSOC-d8s1: A team wants every Terraform run to happen in a consistent, disposable environment rather than on each enginee
- TF-ASSOC-d8s1: Your team wants cost estimates and policy enforcement on every plan, and a colleague notes that these do not a
- TF-ASSOC-d8s1: A team starts a run from the CLI against an HCP Terraform workspace and sees the plan streaming in the termina
- TF-ASSOC-d8s1: A second run is queued behind a first run in the same workspace, and the team asks why it is waiting. Which be
- TF-ASSOC-d8s1: A platform team wants the configuration to run on engineers' own machines while the workspace keeps the state 
- TF-ASSOC-d8s1: A team wants to start a run automatically whenever a merge lands in their repository, and also be able to trig
- TF-ASSOC-d8s1: Your CI pipeline needs to authenticate with HCP Terraform without a browser, and a colleague suggests running 
- TF-ASSOC-d8s1: A reviewer asks where the HCP Terraform API token ends up after you authenticate with the CLI, and what protec
- TF-ASSOC-d8s1: Your team wants to tell Terraform which HCP Terraform workspaces a given working directory maps to for each te
- TF-ASSOC-d8s1: A reviewer asks which cloud block argument names the HCP Terraform organization that a working directory conne
- TF-ASSOC-d8s1: A team has an existing configuration with state in a local backend and wants HCP Terraform to manage the state
- TF-ASSOC-d8s1: A platform team wants each service team to land in its own workspace while still sharing one configuration dir
- TF-ASSOC-d8s2: A platform team must grant twelve engineers the ability to start runs and manage variables on one workspace, a
- TF-ASSOC-d8s2: A user works in two business units and each unit grants different permissions in the same organization. Which 
- TF-ASSOC-d8s2: A security team wants every plan that deploys to production to be checked against a rule set before it can be 
- TF-ASSOC-d8s2: A reviewer asks which policy frameworks HCP Terraform supports and which resource types each framework applies
- TF-ASSOC-d8s2: A platform team wants to detect when the real infrastructure no longer matches the configuration, without writ
- TF-ASSOC-d8s2: An administrator wants to know exactly what permissions are needed to work with health assessments on a worksp
- TF-ASSOC-d8s2: A team wants to answer how many workspaces in the organisation have drifted, and then open the ones that need 
- TF-ASSOC-d8s2: A reviewer finds workspaces in the explorer that need updating and wants the platform team to be told about th
- TF-ASSOC-d8s2: A security team wants to stop storing long-lived cloud credentials in their HCP Terraform workspaces. Which ca
- TF-ASSOC-d8s2: A reviewer asks how HCP Terraform scopes the permissions granted on a dynamically issued provider credential f
- TF-ASSOC-d8s2: A project spans several business units, and a reviewer asks how project-level access compares with organisatio
- TF-ASSOC-d8s2: A team wants a shared set of variable values applied automatically to every workspace in a business unit, and 
- TF-ASSOC-d8s2: A team wants pull requests to run a speculative plan, and the security team wants a policy to block a run that
- TF-ASSOC-d8s3: A company's infrastructure is split by business unit, and each unit needs its own access boundary over the wor
- TF-ASSOC-d8s3: A reviewer asks how many projects a single workspace can belong to, and which project it sits in by default be
- TF-ASSOC-d8s3: A workspace reads the subnet identifiers produced by a networking workspace, and the team wants that dependenc
- TF-ASSOC-d8s3: A platform engineer asks how many source workspaces a single workspace may be connected to using run triggers.
- TF-ASSOC-d8s3: A team wants to connect a run trigger between two workspaces but the operation fails with a permissions error.
- TF-ASSOC-d8s3: Two teams each run Terraform for part of the same estate, and the platform team wants one place that shows eve
- TF-ASSOC-d8s3: A team wants to apply the same environment-specific variable values to many workspaces and edit them in one pl
- TF-ASSOC-d8s3: An operator sets a variable on the command line for one run and notices the workspace value is ignored. Which 
- TF-ASSOC-d8s3: A reviewer asks what a workspace actually contains, by analogy with a local Terraform working directory on an 
- TF-ASSOC-d8s3: A company's platform team wants to group workspaces by business unit and other organisational lines. Which app
- TF-ASSOC-d8s3: A company's platform team needs to see every workspace that belongs to each business unit project, together wi
- TF-ASSOC-d8s3: A team wants to be able to see which run in one workspace triggered a run in another across their estate. Whic

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
