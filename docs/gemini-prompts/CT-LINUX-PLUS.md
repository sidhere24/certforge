# CT-LINUX-PLUS — CompTIA Linux+ (Linux Administrator)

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

- **Exam code:** CT-LINUX-PLUS
- **Course slug:** ct-linux-plus
- **Examining body:** CompTIA
- **The bank has 196 questions. The floor is 300, so it needs 104 more — this round should bring 40.**

## The published blueprint

System Management (23%)
Services and User Management (20%)
Security (18%)
Automation, Orchestration, and Scripting (17%)
Troubleshooting (22%)

## Where the facts come from

- examGuide: https://www.comptia.org/en-us/certifications/linux/
- objectives: null
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- CT-LINUX-PLUS-d1s1 — 1.1 Linux Basics: Boot Process, Kernel, Filesystems, and Architectures   (domain: Domain 1: System Management; 14 questions already)
- CT-LINUX-PLUS-d1s2 — 1.2 Device, Storage, and Mount Management   (domain: Domain 1: System Management; 16 questions already)
- CT-LINUX-PLUS-d1s3 — 1.3 Network Configuration, Shell Operations, Backups, and Virtualization   (domain: Domain 1: System Management; 16 questions already)
- CT-LINUX-PLUS-d2s1 — 2.1 Files, Directories, and Links   (domain: Domain 2: Services and User Management; 13 questions already)
- CT-LINUX-PLUS-d2s2 — 2.2 Account Management and Process Control   (domain: Domain 2: Services and User Management; 13 questions already)
- CT-LINUX-PLUS-d2s3 — 2.3 Software Management, Services, Logs, and Containers   (domain: Domain 2: Services and User Management; 13 questions already)
- CT-LINUX-PLUS-d3s1 — 3.1 Authentication and Accounting   (domain: Domain 3: Security; 12 questions already)
- CT-LINUX-PLUS-d3s2 — 3.2 Firewalls and OS Hardening   (domain: Domain 3: Security; 12 questions already)
- CT-LINUX-PLUS-d3s3 — 3.3 Account Security, Cryptography, and Compliance   (domain: Domain 3: Security; 11 questions already)
- CT-LINUX-PLUS-d4s1 — 4.1 Shell Scripting   (domain: Domain 4: Automation, Orchestration, and Scripting; 11 questions already)
- CT-LINUX-PLUS-d4s2 — 4.2 Python Basics   (domain: Domain 4: Automation, Orchestration, and Scripting; 11 questions already)
- CT-LINUX-PLUS-d4s3 — 4.3 Automation, Version Control, and AI Best Practices   (domain: Domain 4: Automation, Orchestration, and Scripting; 11 questions already)
- CT-LINUX-PLUS-d5s1 — 5.1 System Monitoring and Hardware/Storage Troubleshooting   (domain: Domain 5: Troubleshooting; 14 questions already)
- CT-LINUX-PLUS-d5s2 — 5.2 Networking and Security Troubleshooting   (domain: Domain 5: Troubleshooting; 14 questions already)
- CT-LINUX-PLUS-d5s3 — 5.3 Performance and Resource Analysis   (domain: Domain 5: Troubleshooting; 15 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. A Linux server fails to reach the login 
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. Which virtual filesystem exposes kernel 
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. An administrator needs to identify the m
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. Which filesystem is a copy-on-write file
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. A new disk must be mounted automatically
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. Which component of GRUB2 is responsible 
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. An administrator suspects a filesystem h
- CT-LINUX-PLUS-d1s1: You are the on-call Linux administrator for a production environment. A distribution package is labeled x86_64
- CT-LINUX-PLUS-d1s1: Your team maintains 400 web servers and one of them hangs at the boot menu after a kernel upgrade. You need to
- CT-LINUX-PLUS-d1s1: A new server drops to a rescue shell and the team must confirm that the kernel image and its initramfs are pre
- CT-LINUX-PLUS-d1s1: The hardware team confirms the server is x86_64 but the vendor only ships 32-bit packages. The platform must s
- CT-LINUX-PLUS-d1s1: Before applying a firmware update, the on-call engineer wants a one-line summary of the kernel release the mac
- CT-LINUX-PLUS-d1s1: A compliance review asks for the specific release name of the distribution running on a fleet of Debian hosts,
- CT-LINUX-PLUS-d1s1: A server must boot into a command-line multi-user environment with networking and no graphical interface, and 
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. A server boots but a required storage co
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. Which command displays block devices, th
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. An administrator wants to create a GPT p
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. Which LVM command initializes a physical
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. A workload needs redundancy with the bes
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. Which command creates an ext4 filesystem
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. After extending a logical volume, an XFS
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. A volume must be mounted at boot using i
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. Which command enables a swap file that h
- CT-LINUX-PLUS-d1s2: You are the on-call Linux administrator for a production environment. An administrator needs to inspect PCI de
- CT-LINUX-PLUS-d1s2: Before adding a new disk to a volume group, the engineer needs the filesystem type and the persistent UUID tha
- CT-LINUX-PLUS-d1s2: The provisioning script must create a GPT partition table and three partitions on a new 3 TB disk without any 
- CT-LINUX-PLUS-d1s2: Four identical disks were added to a server to hold a fault-tolerant array, and the kernel has the driver but 
- CT-LINUX-PLUS-d1s2: A monitoring check needs to know how much of each mounted filesystem is already used before it raises an alert
- CT-LINUX-PLUS-d1s2: A junior administrator reads /etc/fstab and needs to know which field carries the mount options such as ro, no
- CT-LINUX-PLUS-d1s2: The data volume group vg0 has spare extents, and a new logical volume of 20 GB called lv_data is needed for an
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. Which file traditionally contains static
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. An administrator wants to view listening
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. Which shell redirection sends standard e
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. A backup script must preserve permission
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. Which command decompresses and extracts 
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. An administrator needs to make an enviro
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. Which virtualization component provides 
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. An administrator needs to inspect and co
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. A netplan configuration must apply a sta
- CT-LINUX-PLUS-d1s3: You are the on-call Linux administrator for a production environment. Which command displays the default gatew
- CT-LINUX-PLUS-d1s3: The resolver on a host was replaced during an image build and now the server cannot find any external names, t
- CT-LINUX-PLUS-d1s3: Support staff need to confirm which DNS server actually answered a lookup for a customer domain, including the
- CT-LINUX-PLUS-d1s3: A shell script needs to remember the ten commands the operator ran today so they can be recalled by number and
- CT-LINUX-PLUS-d1s3: The nightly backup copies an application directory to remote storage and must remove files on the destination 
- CT-LINUX-PLUS-d1s3: A forensic image of a failed laptop must be taken before the disk is re-imaged, and the acquisition has to inc
- CT-LINUX-PLUS-d1s3: The platform team runs virtual machines on a KVM host and needs a command-line tool that lists every guest, ru
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. A shared directory must allow all users 
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. Which numeric mode grants read and execu
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. A script must run with the privileges of
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. Which command changes both the owner and
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. Why can a hard link not be created for a
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. A symbolic link points to /etc/nginx/ngi
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. Which command displays the default permi
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. A FIFO special file is used for inter-pr
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. Which permission combination on a file a
- CT-LINUX-PLUS-d2s1: You are the on-call Linux administrator for a production environment. An administrator wants to recursively ch
- CT-LINUX-PLUS-d2s1: A provisioning script must create a nested path such as /srv/app/logs in one step even when /srv/app does not 
- CT-LINUX-PLUS-d2s1: An auditor must locate every file named app.conf anywhere under /srv, including nested directories, and see ex
- CT-LINUX-PLUS-d2s1: The support team needs to know how many directory entries point at a log file, because a link count of one mea
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. An administrator must create a user with
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. Which file stores hashed user passwords 
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. A process is consuming too much CPU but 
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. Which signal forcefully terminates a pro
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. A one-time maintenance script must run a
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. Which cron expression runs a job every d
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. A process shows state Z in ps output. Wh
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. Which command lists environment variable
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. An administrator needs to expire a user'
- CT-LINUX-PLUS-d2s2: You are the on-call Linux administrator for a production environment. Which command runs a process immune to h
- CT-LINUX-PLUS-d2s2: An operator needs to see the whole process tree on a busy host so they can find which parent spawned the runaw
- CT-LINUX-PLUS-d2s2: An application must be asked to shut down cleanly so it can finish writing its queue to disk, and the process 
- CT-LINUX-PLUS-d2s2: A contractor needs temporary access to the backup group for one week, and the administrator must add the accou
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. On a Debian-based system, which command 
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. Which file defines YUM/DNF repositories 
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. Which systemctl command enables a servic
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. An administrator wants to view logs for 
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. Which systemd unit type is used to sched
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. A container must be started from an imag
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. Which command lists all container images
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. A container needs to expose port 8080 on
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. Which logrotate directive compresses rot
- CT-LINUX-PLUS-d2s3: You are the on-call Linux administrator for a production environment. A package must be verified for integrity
- CT-LINUX-PLUS-d2s3: A new systemd unit file was copied into /etc/systemd/system, but systemctl still reports that the unit cannot 
- CT-LINUX-PLUS-d2s3: Before a maintenance window, the administrator must see exactly which units a service depends on, and which un
- CT-LINUX-PLUS-d2s3: The release pipeline builds a container image from a Dockerfile in the current directory and must push that im
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. Which PAM control flag causes a module f
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. A centralized identity solution must cac
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. Which protocol provides ticket-based sin
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. An administrator needs to record all cha
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. Which file configures persistent audit r
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. A Kerberos client must store a service p
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. Which command shows recent successful an
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. PAM module pam_faillock is commonly used
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. An LDAP client must map a user's UID and
- CT-LINUX-PLUS-d3s1: You are the on-call Linux administrator for a production environment. Which command searches audit logs for ev
- CT-LINUX-PLUS-d3s1: The PAM stack for interactive console logins must be changed so that a failing fingerprint reader still allows
- CT-LINUX-PLUS-d3s1: A module in a PAM stack may fail on an optional biometric reader, but the rest of the stack must still run and
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. Which command enables and activates UFW 
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. In iptables, which chain processes packe
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. A firewalld zone must allow HTTP and HTT
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. Which sudoers syntax grants the 'admins'
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. To harden SSH, which sshd_config setting
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. Which nftables concept replaces iptables
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. An administrator wants to persist iptabl
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. Which SSH key type is recommended for mo
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. A firewall should allow established and 
- CT-LINUX-PLUS-d3s2: You are the on-call Linux administrator for a production environment. Which command validates sudoers syntax b
- CT-LINUX-PLUS-d3s2: The web server's rules were changed with firewall-cmd and the result is correct in the running configuration, 
- CT-LINUX-PLUS-d3s2: The security team wants a single view of the firewall rules in force on a host, including the default zone, th
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. An administrator needs to prevent a serv
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. Which PAM module enforces password compl
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. A file must be encrypted with a passphra
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. Which command computes a SHA-256 checksu
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. A block device must be encrypted at rest
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. Which openssl command displays the detai
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. An integrity monitoring tool detects una
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. Which MFA method uses a time-based one-t
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. A user's account must be locked without 
- CT-LINUX-PLUS-d3s3: You are the on-call Linux administrator for a production environment. Which OpenSCAP command evaluates a syste
- CT-LINUX-PLUS-d3s3: Key-based SSH logins are required for a service account, and the administrator must confirm which public keys 
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. Which shebang line ensures a script runs
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. A script must exit immediately if any co
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. Which variable expansion safely handles 
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. A function needs a variable that does no
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. Which test operator checks whether a str
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. A script must iterate over all .log file
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. Which command traces each command in a s
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. A pipeline's exit status should reflect 
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. Which construct reads a file line by lin
- CT-LINUX-PLUS-d4s1: You are the on-call Linux administrator for a production environment. A script must ensure exactly two argumen
- CT-LINUX-PLUS-d4s1: A script must pass a fixed block of configuration text to a command as its standard input, and the text is too
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. Which command creates a Python 3 virtual
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. After activating a virtual environment, 
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. Which Python data type is immutable and 
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. A script must handle a missing file grac
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. Which module runs external commands and 
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. A dictionary maps usernames to UIDs. Whi
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. Which keyword ensures a file is closed a
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. A list comprehension filters even number
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. Which command exports the current enviro
- CT-LINUX-PLUS-d4s2: You are the on-call Linux administrator for a production environment. A script must parse a JSON configuration
- CT-LINUX-PLUS-d4s2: A maintenance script must accept a named option such as --dry-run and a positional path, validate both, and pr
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. Which configuration management tool is a
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. An Ansible inventory groups hosts under 
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. Which Git command creates a new branch a
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. A release version must be marked in Git 
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. Which Git command shows changes not yet 
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. A CI/CD pipeline should run tests before
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. When using AI to generate code, which pr
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. Which Puppet concept defines the desired
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. A repository must ignore build artifacts
- CT-LINUX-PLUS-d4s3: You are the on-call Linux administrator for a production environment. Which Git command integrates changes fro
- CT-LINUX-PLUS-d4s3: The team needs to review how a file changed over the last twenty commits before they revert a regression that 
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. A system fails to boot and drops to a GR
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. Which log command shows kernel ring buff
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. A filesystem fails to mount at boot due 
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. Which tool reports SMART health and attr
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. A service fails to start. Which command 
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. Which vmstat column indicates memory swa
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. A disk's filesystem is corrupted and mus
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. Which command activates an LVM volume gr
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. A monitoring script must alert when load
- CT-LINUX-PLUS-d5s1: You are the on-call Linux administrator for a production environment. Which command shows block device I/O sta
- CT-LINUX-PLUS-d5s1: A newly attached disk is visible in the hardware but its partition table is not. The engineer must read that t
- CT-LINUX-PLUS-d5s1: On a RHEL-family server the support engineer needs the kernel and service messages from the last boot, and sus
- CT-LINUX-PLUS-d5s1: A filesystem will not mount at boot because the fstab entry names a device that has changed, and the administr
- CT-LINUX-PLUS-d5s1: The monitoring agent must record how much disk space each process is using, and the operator wants to find whi
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. A host cannot resolve domain names but I
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. Which file contains the DNS resolver con
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. A service is unreachable on port 443. Wh
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. SELinux denies access to a file. Which c
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. A file has the wrong SELinux context aft
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. Which command displays the current SELin
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. A firewall rule appears correct but traf
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. Which command tests whether a specific T
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. A user cannot access a file despite corr
- CT-LINUX-PLUS-d5s2: You are the on-call Linux administrator for a production environment. Which tool identifies known vulnerabilit
- CT-LINUX-PLUS-d5s2: The application on a host can reach its local subnet but every request to a remote region times out, and the t
- CT-LINUX-PLUS-d5s2: Traffic leaves the host correctly, but engineers suspect the interface is running at the wrong speed and duple
- CT-LINUX-PLUS-d5s2: A user reports that the host cannot reach the corporate file server by name, although pinging its IP address w
- CT-LINUX-PLUS-d5s2: After a failed root login attempt the security team wants the authentication record for the last hour from a R
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. A system has high load average but low C
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which command lowers the I/O priority of
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which kernel parameter controls how aggr
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. A process is CPU-bound and needs more CP
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which command shows per-CPU utilization 
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. A server is running out of memory. Which
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which I/O scheduler is often recommended
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which command reports CPU, memory, and I
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. A process must be limited to 50% CPU usa
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which memory metric indicates anonymous 
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. A server reports a one-minute load avera
- CT-LINUX-PLUS-d5s3: You are the on-call Linux administrator for a production environment. Which command temporarily reduces a proc
- CT-LINUX-PLUS-d5s3: The on-call engineer opens a console and needs one line that shows how long the server has been up, its load a
- CT-LINUX-PLUS-d5s3: A deployment writes to a directory and the operations team wants to be told the moment a new file appears ther
- CT-LINUX-PLUS-d5s3: A server reports a one-minute load average of 4.0 on a four-core system, and the team wants to know whether th

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
