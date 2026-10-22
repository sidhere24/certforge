# RHCE — Red Hat Certified Engineer in Enterprise Linux (EX294)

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

- **Exam code:** RHCE
- **Course slug:** rhce-red-hat-certified-engineer
- **Examining body:** Red Hat
- **The bank has 195 questions. The floor is 300, so it needs 105 more — this round should bring 40.**

## The published blueprint

All tasks expected of a Red Hat Certified System Administrator (essential tools, operating systems, storage, file systems, deploying and maintaining systems, users and groups, security, shell scripts)
Understand core components of Ansible
Configure Ansible
Run playbooks
Create Ansible plays and playbooks
Automate standard RHCSA tasks using Ansible modules
Manage content (templates, Ansible Vault)

## Where the facts come from

- examGuide: https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux
- objectives: https://www.redhat.com/en/services/training/ex294-red-hat-certified-engineer-rhce-exam-red-hat-enterprise-linux
- programGuide: https://docs.redhat.com/en/documentation/red_hat_learning_subscription/1-latest/html-single/red_hat_certification_program_guide/index
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- RHCE-d1s1 — 1.1 Essential tools and shell scripts on a managed node   (domain: 1. All tasks expected of a Red Hat Certified System Administrator (essential tools, operating systems, storage, file systems, deploying and maintaining systems, users and groups, security, shell scripts); 9 questions already)
- RHCE-d1s2 — 1.2 Operating systems, storage, and file systems on a managed node   (domain: 1. All tasks expected of a Red Hat Certified System Administrator (essential tools, operating systems, storage, file systems, deploying and maintaining systems, users and groups, security, shell scripts); 9 questions already)
- RHCE-d1s3 — 1.3 Deploying systems, users, groups, and security on a managed node   (domain: 1. All tasks expected of a Red Hat Certified System Administrator (essential tools, operating systems, storage, file systems, deploying and maintaining systems, users and groups, security, shell scripts); 9 questions already)
- RHCE-d2s1 — 2.1 Inventories and the hosts they select   (domain: 2. Understand core components of Ansible; 8 questions already)
- RHCE-d2s2 — 2.2 Modules, facts, and variables   (domain: 2. Understand core components of Ansible; 8 questions already)
- RHCE-d2s3 — 2.3 Loops, conditionals, and task failure   (domain: 2. Understand core components of Ansible; 8 questions already)
- RHCE-d2s4 — 2.4 Plays, playbooks, and roles   (domain: 2. Understand core components of Ansible; 9 questions already)
- RHCE-d3s1 — 3.1 ansible.cfg and the content navigator configuration   (domain: 3. Configure Ansible; 9 questions already)
- RHCE-d3s2 — 3.2 Static inventories, groups, and host variables   (domain: 3. Configure Ansible; 9 questions already)
- RHCE-d3s3 — 3.3 Configuring managed nodes: SSH keys, privilege escalation, and file deployment   (domain: 3. Configure Ansible; 10 questions already)
- RHCE-d4s1 — 4.1 Running playbooks with ansible-playbook and ansible-navigator   (domain: 4. Run playbooks; 9 questions already)
- RHCE-d4s2 — 4.2 Finding modules and building inventories with the content navigator   (domain: 4. Run playbooks; 9 questions already)
- RHCE-d4s3 — 4.3 Running playbooks from an editor and a development container   (domain: 4. Run playbooks; 8 questions already)
- RHCE-d5s1 — 5.1 Commonly used modules and retrieving command results   (domain: 5. Create Ansible plays and playbooks; 8 questions already)
- RHCE-d5s2 — 5.2 Conditionals, error handling, and a specified state   (domain: 5. Create Ansible plays and playbooks; 9 questions already)
- RHCE-d5s3 — 5.3 Roles and Ansible Content Collections   (domain: 5. Create Ansible plays and playbooks; 8 questions already)
- RHCE-d5s4 — 5.4 Versioning playbooks with Git and editing them in an editor   (domain: 5. Create Ansible plays and playbooks; 8 questions already)
- RHCE-d6s1 — 6.1 Software packages, repositories, services, and firewall rules   (domain: 6. Automate standard RHCSA tasks using Ansible modules; 9 questions already)
- RHCE-d6s2 — 6.2 Storage devices, file systems, file content, and archiving   (domain: 6. Automate standard RHCSA tasks using Ansible modules; 10 questions already)
- RHCE-d6s3 — 6.3 Task scheduling, security, users, and groups   (domain: 6. Automate standard RHCSA tasks using Ansible modules; 9 questions already)
- RHCE-d7s1 — 7.1 Templates for customised configuration files   (domain: 7. Manage content (templates, Ansible Vault); 10 questions already)
- RHCE-d7s2 — 7.2 Ansible Vault for sensitive data   (domain: 7. Manage content (templates, Ansible Vault); 10 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- RHCE-d1s1: You are analysing a bash script on a Red Hat Enterprise Linux 10 host that must stop immediately when any comm
- RHCE-d1s1: You are analysing a short bash script on a Red Hat Enterprise Linux 10 host and the script branches on the out
- RHCE-d1s1: A shell script on a Red Hat Enterprise Linux 10 host fails because the shell that runs it does not support the
- RHCE-d1s1: A bash script on Red Hat Enterprise Linux 10 is called with a list of file names and must process each one sep
- RHCE-d1s1: A shell script that is going to be run on the managed nodes by the automation has to stop as soon as one of it
- RHCE-d1s1: Your script runs a command and then has to act on whether that command succeeded, and the check has to come im
- RHCE-d1s1: A script on a managed node uses an array, and it fails when the shell that runs it is the plain POSIX shell ra
- RHCE-d1s1: A deployment script is called with a list of file names and has to treat each of them as a single value, becau
- RHCE-d1s1: An automation play runs a command on every managed node and then has to decide, on each node, whether to go on
- RHCE-d1s2: You are preparing for the EX294 exam on Red Hat Enterprise Linux 10 and need to know which tool manages softwa
- RHCE-d1s2: You are automating a managed node on Red Hat Enterprise Linux 10 and the file system you just created has to m
- RHCE-d1s2: Your playbook has to put a package on the managed nodes and leave the second run of the same play with nothing
- RHCE-d1s2: A managed node needs a spare disk prepared before anything can be stored on it, and the partition table has to
- RHCE-d1s2: A new logical volume has to be prepared for data, and the file system on it has to be the XFS format that the 
- RHCE-d1s2: The file system on the managed node has to be mounted at every boot, and the grader checks the state of the ma
- RHCE-d1s2: A volume group has to be made from a partition that has already been prepared for LVM, and the group has to be
- RHCE-d1s2: Your automation has to report which logical volumes exist on a managed node and which volume group each of the
- RHCE-d1s2: The file system on a managed node has to be mounted by UUID rather than by device path, because the disk can b
- RHCE-d1s3: Your team writes a systemd unit for an internal service on Red Hat Enterprise Linux 10 and needs it loaded aut
- RHCE-d1s3: You are working through the RHCSA task set that EX294 assumes, and on a Red Hat Enterprise Linux 10 host you n
- RHCE-d1s3: A file copied onto a Red Hat Enterprise Linux 10 host carries the wrong SELinux type, and the service that mus
- RHCE-d1s3: You are reviewing firewall policy on a Red Hat Enterprise Linux 10 host and need to know which packet filterin
- RHCE-d1s3: You are auditing account access on Red Hat Enterprise Linux 10 hosts and need to read the supplementary groups
- RHCE-d1s3: Red Hat's EX294 exam page explains how the work a candidate produces is graded. You are reviewing that descrip
- RHCE-d1s3: Your automation has to put the service account into the backup group without taking away the other groups it a
- RHCE-d1s3: A service on the managed node has to be running and it also has to start automatically after the machine is re
- RHCE-d1s3: Your play copies a configuration file onto the managed node and the service that reads it is denied by the SEL
- RHCE-d2s1: You are building the first playbook for the EX294 lab and need a file that tells Ansible which systems to mana
- RHCE-d2s1: Your static inventory on the control node has a web group and a database group, and a third group that should 
- RHCE-d2s1: Your inventory gives the webservers group a variable app_port and gives the host web1 its own value for that s
- RHCE-d2s1: Before you rely on a variable in a play, you want to see the full variable set that Ansible resolves for one s
- RHCE-d2s1: Your inventory is written in the YAML format, and a play has to reach the machines of one group and apply the 
- RHCE-d2s1: Before a play runs against the whole estate you want to be certain that the group it names really holds the ma
- RHCE-d2s1: A play gives the wrong value to one host, and you need to know which value Ansible resolved for it before you 
- RHCE-d2s1: A play has to reach a whole tier of servers, and the tier is made up of two other groups that are already in t
- RHCE-d2s2: You are reviewing a playbook that uses the ansible.builtin.copy module and you need to explain to a colleague 
- RHCE-d2s2: You need the exact argument names and defaults for a module you have not used before, and Red Hat's EX294 obje
- RHCE-d2s2: Your playbook needs to make a decision based on the operating system of the managed node, and you want Ansible
- RHCE-d2s2: Your play only copies a static file to a large fleet of managed nodes and the fact-gathering step adds minutes
- RHCE-d2s2: You are testing a playbook against a staging group and want to override a variable defined in the inventory fo
- RHCE-d2s2: A task needs to remember a value it computed so later tasks in the same play can use it, and the value should 
- RHCE-d2s2: A task runs a command on the managed node, and the next task has to know both whether the command worked and w
- RHCE-d2s2: Your play copies one small file to a fleet of several hundred managed nodes and does not need to know anything
- RHCE-d2s3: Your playbook has to add the same SELinux boolean to twenty managed nodes and the list of boolean names is alr
- RHCE-d2s3: A loop over a list of forty host entries produces an unreadable wall of output in your Ansible run. Which sett
- RHCE-d2s3: A task registers the output of a command, and you want the next task to run only when that command returned a 
- RHCE-d2s3: You want a task to run on a managed node only when that node reports the Red Hat distribution, and the play ha
- RHCE-d2s3: A task in your playbook fails on one managed node but the rest of the play should carry on, and you still want
- RHCE-d2s3: Your playbook writes a configuration file and then starts a service, and if the service refuses to start you m
- RHCE-d2s3: A task in your play is expected to fail on the nodes that are still being built, and the play has to carry on 
- RHCE-d2s3: A task fails on one managed node and you have to repair the configuration and try again before the rest of the
- RHCE-d2s4: You are writing your first play for the EX294 lab and need to be clear about the vocabulary Red Hat's objectiv
- RHCE-d2s4: Your team keeps playbooks in a Git repository and a reviewer needs to know what a playbook file looks like at 
- RHCE-d2s4: Your playbook edits a configuration file and then reloads the service that reads it, but the reload must happe
- RHCE-d2s4: You are writing a role so that several plays can share the same configuration work on the EX294 lab. Which set
- RHCE-d2s4: A role you wrote defines a variable called web_root, and a play that uses the role overrides that value. Which
- RHCE-d2s4: Your playbook runs a command task that always reports a change even though it makes no change to the system, a
- RHCE-d2s4: Your playbook changes a configuration file and then restarts the service that reads it, and the restart has to
- RHCE-d2s4: A command task in your play always reports that it changed something, even on a run where nothing was differen
- RHCE-d2s4: You are writing a role so that three playbooks can share the same configuration work, and you need to know whi
- RHCE-d3s1: You are preparing a control node for the EX294 lab and need to point every user of the machine at the same inv
- RHCE-d3s1: Your team's project directory contains an ansible.cfg used for development, but the system-wide file must win 
- RHCE-d3s1: You have changed ansible.cfg on the control node and you want to confirm that Ansible is reading the values yo
- RHCE-d3s1: You want to start a new ansible.cfg from scratch and see every available setting with its default value commen
- RHCE-d3s1: You have a control node with one inventory file that every team member should use, and you want to record that
- RHCE-d3s1: Your automation reaches managed nodes for the first time and the run stops with a question about the SSH host 
- RHCE-d3s1: You want the content navigator to use your project's own playbook directory and execution environment instead 
- RHCE-d3s1: You are following the EX294 objective to configure the Ansible environment with the content navigator and you 
- RHCE-d3s1: Every run on the shared control node has to reach the managed nodes as the same account and with the same key,
- RHCE-d3s2: Your inventory has grown and the team wants to express the groups and their variables in YAML rather than the 
- RHCE-d3s2: You want to keep the variables for the webservers group in a file of their own rather than inside the inventor
- RHCE-d3s2: You have edited an inventory and you want to confirm that the hosts really ended up in the groups you intended
- RHCE-d3s2: You want to keep the values of one host out of the inventory file, and Ansible has to find that file without a
- RHCE-d3s2: Your team builds its own collection on the control node and every run has to find it, and you do not want to i
- RHCE-d3s2: One shared control node has to use the same inventory, the same remote account and privilege escalation for ev
- RHCE-d3s2: Your team keeps three inventories, one for each environment, and the pipeline has to be told which one to use 
- RHCE-d3s2: A playbook expects a variable called environment, and the pipeline has to run it against the staging configura
- RHCE-d3s2: The values of a group can be written inside the inventory file itself, next to the hosts of that group, and th
- RHCE-d3s3: You are preparing managed nodes for the EX294 lab and want the control node to log in without a password. Whic
- RHCE-d3s3: You have generated a key pair for the automation account and you want the public key installed on a managed no
- RHCE-d3s3: Your team wants the SSH key of the automation account deployed to every managed node from the control node, ra
- RHCE-d3s3: Your organisation requires modern key types for the automation account and you want to generate a key pair wit
- RHCE-d3s3: Your playbook must restart a systemd service on a managed node, and the account Ansible logs in with is not al
- RHCE-d3s3: Your playbook escalates through sudo but the sudoers file on the managed nodes grants privilege to a named acc
- RHCE-d3s3: The automation account on your managed nodes needs to run systemctl restart for specific units, and you want t
- RHCE-d3s3: You need to place a configuration file from the control node onto a managed node with a specific mode, owner, 
- RHCE-d3s3: The file you need to deploy to a managed node already exists on that node rather than on the control node, and
- RHCE-d3s3: A playbook copies a configuration file to managed nodes and you want Ansible to leave the file alone when its 
- RHCE-d4s1: You have a playbook named site.yml and an inventory named hosts.ini on your control node, and you want to run 
- RHCE-d4s1: You want to see what a playbook would change on the managed nodes, and you want the lines that would differ, b
- RHCE-d4s1: Your playbook fails to start and the error message does not say which line is wrong. You want Ansible to parse
- RHCE-d4s1: Your playbook run has finished and you are reading the PLAY RECAP block at the end of the output to see how th
- RHCE-d4s1: Your team runs playbooks through the content navigator so that the execution environment supplies the collecti
- RHCE-d4s1: Your exam lab supplies the Ansible content through a fixed execution environment, and the grader inspects the 
- RHCE-d4s1: A playbook has several plays and you only want to run the one that reconfigures the web tier during tonight's 
- RHCE-d4s1: Your playbook marks the tasks that touch the firewall with a tag, and you want to run only those tasks tonight
- RHCE-d4s1: You ran a playbook in check mode and a task reported that it would change a configuration file. You want to se
- RHCE-d4s2: You need to see which content collections are available inside the execution environment that the content navi
- RHCE-d4s2: You know the collection you want but not the module inside it, and Red Hat's objectives include using the navi
- RHCE-d4s2: You have found a module in the content navigator catalogue and you need the exact names of its parameters befo
- RHCE-d4s2: Your exam environment provides the content inside a fixed execution environment, and the module you want may o
- RHCE-d4s2: You are on a fresh control node in the exam lab and you need a static inventory file that names your managed n
- RHCE-d4s2: You created a static inventory with the content navigator and you now want to confirm the groups and the hosts
- RHCE-d4s2: Your playbook needs the posix collection, and the content navigator reports that the collection is not in the 
- RHCE-d4s2: You are inside an execution environment that has the ansible packages but not the tooling you expect, and you 
- RHCE-d4s2: You need to add a locally built collection to the paths that the content navigator searches when it looks for 
- RHCE-d4s3: Your team authors its playbooks in Visual Studio Code and you want the editor to understand the Ansible file t
- RHCE-d4s3: Red Hat's development tools give you one command that installs the Ansible tooling, including the editor exten
- RHCE-d4s3: You want the Ansible development tools installed in a Python virtual environment so that they stay isolated fr
- RHCE-d4s3: Your team wants everyone to run the same playbook from the same toolchain, and the environment has to work on 
- RHCE-d4s3: You want to create and start an Ansible development container on your workstation so that you can run the play
- RHCE-d4s3: You have written a playbook in the Visual Studio Code editor and you need it on the shared Git repository so a
- RHCE-d4s3: You are working inside a development container in Visual Studio Code and you want to run your playbook with th
- RHCE-d4s3: Your team's review policy is that every playbook must pass the Ansible linter before it is committed. Which to
- RHCE-d5s1: You need to run a simple command on a managed node and capture its output so that the later tasks in the play 
- RHCE-d5s1: The command you need on the managed node pipes the output of one program into another and uses a wildcard, so 
- RHCE-d5s1: A task runs a command on a managed node and the next task needs to read what that command printed. Which keywo
- RHCE-d5s1: You have registered the result of a command task and you want to write a conditional that fires when the comma
- RHCE-d5s1: A task registers the output of a command, and the next task has to work through the lines of that output one a
- RHCE-d5s1: A task computes a value that several later tasks in the same play need, and the value has to survive for the w
- RHCE-d5s1: You have written a long playbook and you want to see the value of a variable at the point where a task is fail
- RHCE-d5s1: Your play should stop early with a clear message if a managed node does not meet a condition, so that the rest
- RHCE-d5s2: Your task should run only on a managed node that is running Red Hat Enterprise Linux and only when the value o
- RHCE-d5s2: A previous task registered the result of a health check on the managed node, and the next task should run only
- RHCE-d5s2: You want a task to run only when the previous task completed without an error, and you would rather write the 
- RHCE-d5s2: Your play changes a configuration file and then starts a service, and if the service fails to start you must r
- RHCE-d5s2: Your playbook has to configure a fleet of RHEL 10 managed nodes, and the exam checks that running the playbook
- RHCE-d5s2: Two teams write playbooks for the same task: one uses the copy module to place a configuration file and the ot
- RHCE-d5s2: A task on one managed node is expected to fail on a node that is still being built, and the play must continue
- RHCE-d5s2: A handler is notified early in the play but the play fails before the end, and the handler has to run anyway s
- RHCE-d5s2: You are rolling a new configuration out to a fleet of managed nodes and you must restart the service on only a
- RHCE-d5s3: You are building a role so that several playbooks in your automation repository can share the same configurati
- RHCE-d5s3: You have scaffolded a role and you want to put the variable that says which port a service listens on in the p
- RHCE-d5s3: A role you wrote defines a variable in both its defaults directory and its vars directory, and a play that use
- RHCE-d5s3: A colleague has published a role in Ansible Galaxy and you want to use it in your own playbooks on the control
- RHCE-d5s3: Your team installs roles into a shared directory on the control node rather than into the default location for
- RHCE-d5s3: You have written a role and you want a play to run it against the hosts in the webservers group of your invent
- RHCE-d5s3: You want to share a set of modules and roles that your team has written with the rest of the organisation, and
- RHCE-d5s3: You have installed a collection called ansible.posix and you want to call its firewalld module in one of your 
- RHCE-d5s4: Your team keeps all the playbooks in a Git repository, and you need a working copy of it on the control node s
- RHCE-d5s4: You need to work against the release branch of the automation repository rather than its default branch, and y
- RHCE-d5s4: You have written a new playbook in the cloned repository and you want the repository to record that file in it
- RHCE-d5s4: You have staged a playbook and you want to check what the repository thinks is modified, staged, and untracked
- RHCE-d5s4: You have staged a playbook and you want to review the exact lines that the next commit will record before you 
- RHCE-d5s4: Your staged playbook is ready and you want to record it in the repository history with a message that explains
- RHCE-d5s4: You have committed the new playbook locally and your teammate needs to see it on the shared remote repository 
- RHCE-d5s4: Your team has decided to start a fresh repository for a new set of playbooks rather than clone the existing on
- RHCE-d6s1: Your playbook has to make sure that a package is installed on the managed nodes and that a second run does not
- RHCE-d6s1: A package has to be removed from the managed nodes because it has been replaced by a module from your collecti
- RHCE-d6s1: Your managed nodes need an internal repository that is not part of the standard Red Hat subscription, and the 
- RHCE-d6s1: Your internal repository is served over HTTPS and the GPG keys for it are already imported on the managed node
- RHCE-d6s1: A service on the managed nodes has to be running right now, and it also has to come back by itself after the m
- RHCE-d6s1: You need to mask a systemd unit on the managed nodes so that nothing can start it, and you want to do it with 
- RHCE-d6s1: Your managed nodes all run systemd, and you want your playbook to use the module that gives you access to syst
- RHCE-d6s1: Your playbook has to open a service port in the firewall on the RHEL 10 managed nodes, and the port has to sur
- RHCE-d6s1: You are testing a new firewall rule on one managed node and you want it applied right now so that the test can
- RHCE-d6s2: Your playbook has to prepare a spare disk on the managed node before anything can be stored on it, and it need
- RHCE-d6s2: You have just created a partition on a managed node and you now need to put a file system on it so that data c
- RHCE-d6s2: Your playbook mounts a new file system on a managed node, and the mount has to still be there after the node i
- RHCE-d6s2: Your playbook has to make sure that a single line in a configuration file on the managed node has a particular
- RHCE-d6s2: Your playbook has to add a block of configuration lines to a file on the managed node, and it has to be able t
- RHCE-d6s2: Your team has to schedule a recurring maintenance job on the managed nodes and it must be removed cleanly when
- RHCE-d6s2: Your playbook has to create a service account on the managed nodes, give it a home directory, and make sure it
- RHCE-d6s2: Your playbook has to create a group and then add an existing account to it as a supplementary member, and the 
- RHCE-d6s2: An application on the RHEL 10 managed nodes needs an SELinux boolean turned on and the change has to survive a
- RHCE-d6s2: Your playbook has to unpack an archive that is already on the managed node into a directory, stripping the top
- RHCE-d6s3: Your playbook has to take a spare disk on a managed node all the way to a mounted file system that survives a 
- RHCE-d6s3: Your playbook writes the same configuration to a fleet of RHEL 10 managed nodes from a template, and it must s
- RHCE-d6s3: A recurring maintenance job has to be on the managed node, and when the task is withdrawn from the play the sc
- RHCE-d6s3: A service account has to exist on the managed node with a home directory of its own and with a login shell tha
- RHCE-d6s3: A group called backup has to exist and a service account has to be a member of it, without taking away the oth
- RHCE-d6s3: An SELinux boolean has to be turned on for the web server and the change has to still be there after the manag
- RHCE-d6s3: The directory that a service owns has to exist on the managed node with an owner, a group and a mode that the 
- RHCE-d6s3: A later task has to know whether the web service is actually running on the managed node before it tries to us
- RHCE-d6s3: The play has to make sure a package is installed on the managed nodes and that a second run of the same play l
- RHCE-d7s1: Your team keeps one configuration file as a template in the repository and it has to be rendered with the valu
- RHCE-d7s1: Your template has to print the value of a variable called app_port on the managed node so that the service lis
- RHCE-d7s1: A variable is not defined on every managed node, and the template must still render a valid configuration file
- RHCE-d7s1: Your repository holds a configuration file with a database password in it, and the file has to be stored encry
- RHCE-d7s1: Only one value in your playbook is secret, and the rest of the file has to stay readable in the repository so 
- RHCE-d7s1: Your rendered configuration file has to land on the managed node with a specific owner, a specific group, and 
- RHCE-d7s1: Your team is rotating the vault password and every vaulted file in the repository has to be readable with the 
- RHCE-d7s1: Your team has a configuration template that contains a database password taken from a vaulted variable, and th
- RHCE-d7s1: Your playbook has to write a rendered configuration file to a path on the managed node, and the rendered conte
- RHCE-d7s1: Your team renders a configuration file for every managed node from a template, and the grader expects that a s
- RHCE-d7s2: Your playbooks are vaulted and the automation account has to run them without anyone typing a password. Where 
- RHCE-d7s2: Your team runs the vaulted playbooks by hand during an incident and you do not want the password in the shell 
- RHCE-d7s2: A configuration file in the repository holds a database password and the file has to be committed and still be
- RHCE-d7s2: Only one value in your playbook is a secret and the rest of the file has to stay readable in the repository so
- RHCE-d7s2: The playbooks are vaulted and the automation account has to run them with nobody there to type anything. Where
- RHCE-d7s2: You are running a vaulted playbook by hand during an incident and you do not want the vault password in the sh
- RHCE-d7s2: The team is rotating the vault password and every vaulted file in the repository has to be readable with the n
- RHCE-d7s2: You have to look at a vaulted file on the control node to check one value in it before you write the task that
- RHCE-d7s2: A template on the managed node has to be rendered with a value that is stored in a vaulted file, and the file 
- RHCE-d7s2: A vaulted value has to reach a template on the managed node, and the file that holds the value is encrypted in

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
