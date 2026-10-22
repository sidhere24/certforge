# RHCSA — Red Hat Certified System Administrator (RHCSA)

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

- **Exam code:** RHCSA
- **Course slug:** rhcsa-red-hat-certified-system-administrator
- **Examining body:** Red Hat
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Understand and use essential tools
Manage software
Create simple shell scripts
Operate running systems
Configure local storage
Create and configure file systems
Deploy, configure, and maintain systems
Manage basic networking
Manage users and groups
Manage security

## Where the facts come from

- examGuide: https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam
- objectives: https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam
- programGuide: https://docs.redhat.com/en/documentation/red_hat_learning_subscription/1-latest/html-single/red_hat_certification_program_guide/index
- sampleQuestions: null

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- RHCSA-d1s1 — 1.1 Command syntax, redirection, and pipes   (domain: 1. Understand and use essential tools; 6 questions already)
- RHCSA-d1s2 — 1.2 Searching text with grep and regular expressions   (domain: 1. Understand and use essential tools; 7 questions already)
- RHCSA-d1s3 — 1.3 Files, directories, links, archives, and text files   (domain: 1. Understand and use essential tools; 6 questions already)
- RHCSA-d1s4 — 1.4 Documentation, remote access, and switching users   (domain: 1. Understand and use essential tools; 6 questions already)
- RHCSA-d2s1 — 2.1 Configuring access to RPM repositories   (domain: 2. Manage software; 6 questions already)
- RHCSA-d2s2 — 2.2 Installing, querying, and removing RPM packages   (domain: 2. Manage software; 5 questions already)
- RHCSA-d2s3 — 2.3 Configuring and using Flatpak   (domain: 2. Manage software; 6 questions already)
- RHCSA-d3s1 — 3.1 Script structure, arguments, and exit status   (domain: 3. Create simple shell scripts; 6 questions already)
- RHCSA-d3s2 — 3.2 Conditionals and test expressions   (domain: 3. Create simple shell scripts; 6 questions already)
- RHCSA-d3s3 — 3.3 Loops and command substitution   (domain: 3. Create simple shell scripts; 6 questions already)
- RHCSA-d4s1 — 4.1 Booting, rebooting, shutting down, and boot targets   (domain: 4. Operate running systems; 6 questions already)
- RHCSA-d4s2 — 4.2 Interrupting the boot process and recovering access   (domain: 4. Operate running systems; 6 questions already)
- RHCSA-d4s3 — 4.3 Monitoring, prioritising, and stopping processes   (domain: 4. Operate running systems; 6 questions already)
- RHCSA-d4s4 — 4.4 System logs, journals, and secure file transfer   (domain: 4. Operate running systems; 5 questions already)
- RHCSA-d5s1 — 5.1 Partitioning GPT disks   (domain: 5. Configure local storage; 6 questions already)
- RHCSA-d5s2 — 5.2 Physical volumes, volume groups, and logical volumes   (domain: 5. Configure local storage; 6 questions already)
- RHCSA-d5s3 — 5.3 Persistent mounting, swap, and adding storage   (domain: 5. Configure local storage; 6 questions already)
- RHCSA-d6s1 — 6.1 Creating and mounting VFAT, ext4, and XFS file systems   (domain: 6. Create and configure file systems; 6 questions already)
- RHCSA-d6s2 — 6.2 Mounting NFS and configuring autofs   (domain: 6. Create and configure file systems; 6 questions already)
- RHCSA-d6s3 — 6.3 Extending logical volumes and fixing permission problems   (domain: 6. Create and configure file systems; 6 questions already)
- RHCSA-d7s1 — 7.1 Scheduling tasks with at, cron, and systemd timers   (domain: 7. Deploy, configure, and maintain systems; 5 questions already)
- RHCSA-d7s2 — 7.2 Starting, stopping, and enabling services at boot   (domain: 7. Deploy, configure, and maintain systems; 5 questions already)
- RHCSA-d7s3 — 7.3 Managing service unit files   (domain: 7. Deploy, configure, and maintain systems; 5 questions already)
- RHCSA-d7s4 — 7.4 Boot configuration: the bootloader and the time service   (domain: 7. Deploy, configure, and maintain systems; 6 questions already)
- RHCSA-d8s1 — 8.1 Configuring IPv4 and IPv6 addresses with nmcli   (domain: 8. Manage basic networking; 6 questions already)
- RHCSA-d8s2 — 8.2 Host names and name resolution   (domain: 8. Manage basic networking; 6 questions already)
- RHCSA-d8s3 — 8.3 Network services at boot and restricting access   (domain: 8. Manage basic networking; 6 questions already)
- RHCSA-d9s1 — 9.1 Creating, modifying, and deleting local user accounts   (domain: 9. Manage users and groups; 6 questions already)
- RHCSA-d9s2 — 9.2 Passwords and password aging   (domain: 9. Manage users and groups; 6 questions already)
- RHCSA-d9s3 — 9.3 Groups, group memberships, and privileged access   (domain: 9. Manage users and groups; 6 questions already)
- RHCSA-d10s1 — 10.1 Permanent firewalld rules and zones   (domain: 10. Manage security; 5 questions already)
- RHCSA-d10s2 — 10.2 Default file permissions and the umask   (domain: 10. Manage security; 5 questions already)
- RHCSA-d10s3 — 10.3 Key-based SSH authentication   (domain: 10. Manage security; 6 questions already)
- RHCSA-d10s4 — 10.4 SELinux modes, contexts, ports, and booleans   (domain: 10. Manage security; 8 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- RHCSA-d1s1: A nightly verification job on your RHEL 10 host has to add its report to /var/log/check.log and leave the entr
- RHCSA-d1s1: A configuration check writes both results and error messages. You need the error messages in errors.txt while 
- RHCSA-d1s1: A package inventory is far too long to read in the terminal, and the operations team wants to page through it 
- RHCSA-d1s1: A deployment script writes a lot of progress output that nobody wants to read, but the failures must still app
- RHCSA-d1s1: A backup job must write its report to /var/log/backup.log and print the same report on the screen so the opera
- RHCSA-d1s1: Your own script has to read a list of host names from a file instead of taking them on the command line, and t
- RHCSA-d1s2: You are auditing a configuration file for every line that sets password authentication, and the case of the di
- RHCSA-d1s2: You need to find every file under /etc whose contents contain the word listen, together with the matching line
- RHCSA-d1s2: A log line in the application log contains the word failed and later on the same line the word login, with an 
- RHCSA-d1s2: You are reviewing a unit file and want to see only the lines that do not mention ExecStart, so that the remain
- RHCSA-d1s2: A reviewer has to cite the exact line of the sshd configuration where a directive is set, so the line numbers 
- RHCSA-d1s2: Your extraction script has to pull the version string 2.0 out of a file, and the full stop must match a real f
- RHCSA-d1s2: You need the lines of /etc/passwd whose first field is the account name root, and only those lines, so that th
- RHCSA-d1s3: You need a copy of a whole directory tree at a new path on the same host, and the original tree has to stay ex
- RHCSA-d1s3: An empty directory called olddocs has to be removed during a clean-up, but you must be certain that no file is
- RHCSA-d1s3: A report at /home/user/report.txt has to end up at /var/reports/report.txt on the same host, replacing the fil
- RHCSA-d1s3: A symbolic link and its target both point at the same text file, and somebody then deletes the target file fro
- RHCSA-d1s3: You need a second name for data.txt in the same directory, and both names must show the same content and share
- RHCSA-d1s3: You have to pack the whole /data/backup directory into one file called backup.tar.gz that is compressed with g
- RHCSA-d1s4: A command is not behaving the way you expect and you want the full reference for it, including the option list
- RHCSA-d1s4: You cannot remember the name of the tool that edits the sshd configuration, but you know it works with the wor
- RHCSA-d1s4: A package you have just installed documents itself, and you need to find the directory it installed so that yo
- RHCSA-d1s4: You must open a command-line session on a remote RHEL server as the account named admin, and the traffic has t
- RHCSA-d1s4: You are logged in as an ordinary user and have to become root with root's profile and environment loaded, not 
- RHCSA-d1s4: The security desk has asked for the accounts that currently hold a session on the server, together with the te
- RHCSA-d2s1: Your team has a new RHEL 10 host and you must add the internal package mirror to it before anything at all can
- RHCSA-d2s1: A new RHEL 10 host has to be joined to the organisation so that it can reach Red Hat's own content as well as 
- RHCSA-d2s1: You have been asked what a repository can offer before you install anything from it, and the answer must not c
- RHCSA-d2s1: You have written a repository definition for the internal mirror and you need to see which repositories the sy
- RHCSA-d2s1: On a RHEL 10 host, you have just added a repository definition to a host and DNF still says it cannot find the
- RHCSA-d2s1: You are writing the definition for an internal repository and you have to say where the packages are served fr
- RHCSA-d2s2: A service you need is not on the host, and the package that provides it is available in one of the configured 
- RHCSA-d2s2: The samba-client package has to be taken off a RHEL 10 host because it has been replaced by something else. Wh
- RHCSA-d2s2: The security team has asked for every installed package on the host to be moved to the newest version the conf
- RHCSA-d2s2: A package file called package.rpm has been copied onto the host and has to be installed from that file rather 
- RHCSA-d2s2: A file on the host has been removed by mistake and you need to know which installed package put it there befor
- RHCSA-d2s3: Your RHEL 10 host has no Flatpak source configured at all, and you have to add the public one so that applicat
- RHCSA-d2s3: You have to install the Flatpak application org.gnome.TextEditor on a host that already has the Flathub remote
- RHCSA-d2s3: The text editor application has to come off the host again, and the configuration it kept must not be left beh
- RHCSA-d2s3: You have added two Flatpak remotes on the host and now need to see what they are and where each of them points
- RHCSA-d2s3: The host runs a desktop and the support team wants one account to have a Flatpak application that no other acc
- RHCSA-d2s3: The applications installed from the Flatpak remote are a version behind and the team wants them moved to the v
- RHCSA-d3s1: Your script has to print the first value it was called with, and the script may be called with no arguments at
- RHCSA-d3s1: A deployment script runs a series of steps and must stop at once if one of them fails, so that nothing later w
- RHCSA-d3s1: A wrapper script has to validate how many values the operator supplied before it uses any of them, and it must
- RHCSA-d3s1: A support script has to write its own name into the log so that the team can tell which script ran and on whic
- RHCSA-d3s1: A script must ask the operator to type a hostname at run time and check what was typed before it uses the valu
- RHCSA-d3s1: Your script reads a list of host names from a file rather than from the keyboard, and it has to process the fi
- RHCSA-d3s2: In the exam lab, a script must run a block of commands only when a condition is true, and it has to do somethi
- RHCSA-d3s2: In the exam lab, a script has to decide whether the value the operator typed matches the word yes, and the val
- RHCSA-d3s2: In the exam lab on RHEL 10, a script has to check that a file exists and is a regular file before it processes
- RHCSA-d3s2: In the exam lab, a script must continue only when the configuration file is present and the account running it
- RHCSA-d3s2: In the exam lab, the last command in your script ran a health check, and the next step must happen only when t
- RHCSA-d3s2: In the exam lab on RHEL 10, a script has to compare two numbers that came from a configuration file, and it mu
- RHCSA-d3s3: A deployment script is called with a list of file names and has to process each one separately inside the loop
- RHCSA-d3s3: In the exam lab, a script must take the output of a command and use it as the value of a variable, because the
- RHCSA-d3s3: In the exam lab, a script has to repeat a check exactly five times, with a different number available to the b
- RHCSA-d3s3: In the exam lab on RHEL 10, a script has to act on every line of a file in turn, and it must not stop and wait
- RHCSA-d3s3: In the exam lab on RHEL 10, a script has to work through a fixed list of host names that is written inside the
- RHCSA-d3s3: In the exam lab, a script has to count the entries in a file and then use that number in a later command, and 
- RHCSA-d4s1: A kernel package has just been installed on your RHEL 10 server and the new kernel only takes effect after a r
- RHCSA-d4s1: The maintenance window starts in ten minutes and the people using the machine have to be told before it goes d
- RHCSA-d4s1: A RHEL server must come up in a command-line environment for several users, with no graphical desktop at all, 
- RHCSA-d4s1: You have to confirm which target the machine will start in after the next reboot, without changing anything on
- RHCSA-d4s1: A demonstration needs the desktop on this machine for the rest of the session, but the machine has to return t
- RHCSA-d4s1: A lab host has to start in the graphical target after every reboot, and the change has to survive a restart of
- RHCSA-d4s2: On a RHEL 10 host, you must reach a root shell to repair a broken configuration file on a RHEL 10 host, and yo
- RHCSA-d4s2: You are at the GRUB menu on a host that will not boot, and you need the system to come up in the rescue enviro
- RHCSA-d4s2: You are in the rescue environment after a password reset, and the root password you set has to belong to the i
- RHCSA-d4s2: You are editing a GRUB boot entry to add a temporary kernel parameter for one boot, and you have finished the 
- RHCSA-d4s2: A host has to be recovered and you want the smallest possible environment, with nothing mounted and no service
- RHCSA-d4s2: You need to know which kernels and which kernel arguments the bootloader currently has recorded, so you can se
- RHCSA-d4s3: A web service has to be running on the host right now and it also has to come back by itself after the machine
- RHCSA-d4s3: You have found a runaway process with the process ID 1234 and it has to stop without corrupting what it is wri
- RHCSA-d4s3: A backup that is running now has to give way to the interactive work on the machine, so it must stop taking th
- RHCSA-d4s3: You want one line on the console that tells you how long the machine has been up, what the load average is and
- RHCSA-d4s3: The host has only 200 MB free and you need to know how much of the memory in use is really held by processes r
- RHCSA-d4s3: The laptop has to be set up for a long battery-powered afternoon, and the settings have to be in place after t
- RHCSA-d4s4: A service has failed since the last reboot and you want the entries that belong to the current boot only, not 
- RHCSA-d4s4: The historical log data has to survive a reboot of the host, and the audit needs the older entries as well. Wh
- RHCSA-d4s4: You are watching a service while you change its configuration, and you want the journal entries to appear on t
- RHCSA-d4s4: A configuration change has to be copied to a server on the other side of the network, and the file holds a key
- RHCSA-d4s4: A service you have just restarted is writing to the journal, and you want to see only what that one unit said 
- RHCSA-d5s1: On a RHEL 10 server, you have been given a new disk on a RHEL 10 host and it must carry a partition table befo
- RHCSA-d5s1: On a RHEL 10 host, you need to see which disks the machine has, what is partitioned on them, what file system 
- RHCSA-d5s1: You are inside fdisk on a new disk and have just created a partition, but the table is not yet written to the 
- RHCSA-d5s1: A partition on /dev/sdb is no longer needed and the whole disk has to be free again for a new one. Which comma
- RHCSA-d5s1: You must check what is already on a disk before you touch it, and you want to see the partition table exactly 
- RHCSA-d5s1: You need to create one partition on /dev/sdb that uses the whole disk apart from the first megabyte, and you w
- RHCSA-d5s2: On a RHEL 10 host, you have prepared the partition /dev/sdb1 and now have to turn it into the first layer of a
- RHCSA-d5s2: Two prepared partitions are to share one pool of space, and the pool has to be called vg0 on the host. Which c
- RHCSA-d5s2: On the RHEL 10 server, a volume group called vg0 has free space in it and you need a logical volume called dat
- RHCSA-d5s2: On the RHEL 10 server, you must see which physical volumes exist on the machine and which volume group each of
- RHCSA-d5s2: On a RHEL 10 host, a second disk has been prepared and the group vg0 has to take over its space so that the po
- RHCSA-d5s2: Before you take a disk out of service you need to know how much room is still free in each volume group, and t
- RHCSA-d5s3: A new file system has to be mounted at every boot of the machine, and the disk it sits on may be renamed when 
- RHCSA-d5s3: You have added a line to /etc/fstab and you want to know straight away whether it is correct, rather than find
- RHCSA-d5s3: On a RHEL 10 host, you have a spare partition that has to be usable as overflow memory for the host, and the m
- RHCSA-d5s3: A logical volume has to be made larger using the free extents that are already in its volume group, and the fi
- RHCSA-d5s3: On a RHEL 10 storage host, you have just enlarged the logical volume /dev/vg0/data and the file system on it s
- RHCSA-d5s3: On a RHEL 10 storage host, you need the identifiers that will go into the mount table for a new volume, and yo
- RHCSA-d6s1: You need a removable disk that will also have to be readable on a Windows machine when you carry it over to a 
- RHCSA-d6s1: A new logical volume has to hold the application data and be visible at the directory /data, and the file syst
- RHCSA-d6s1: On a RHEL 10 host, you have created the file system and now it has to be attached to the directory /data so th
- RHCSA-d6s1: You have edited the mount table and you want to see immediately whether every line in it works, rather than wa
- RHCSA-d6s1: The plan calls for an ext4 file system on a partition, and you have to check afterwards which format is really
- RHCSA-d6s1: A service is still writing to /data and you have to take the file system down before you can work on it. Which
- RHCSA-d6s2: On a RHEL 10 storage host, a file server exports the directory /share/reports and the RHEL 10 client has to mo
- RHCSA-d6s2: On a RHEL 10 host, you are writing the mount table entry for a network file system and the machine must not tr
- RHCSA-d6s2: On a RHEL 10 host, you are setting up autofs on the client and you need to know which of the two configuration
- RHCSA-d6s2: The autofs configuration on the host is right, but the mounts disappear every time the machine restarts and no
- RHCSA-d6s2: A user opens /home/ana on the client and the mount appears by itself, with nothing there a moment before the d
- RHCSA-d6s2: On a RHEL 10 host, the autofs map file has to describe where the home directory of each user on the client is 
- RHCSA-d6s3: You have added space to a logical volume and the file system on it still reports the old size, so the new spac
- RHCSA-d6s3: A logical volume on a RHEL 10 host has to be made larger using the free extents that are already sitting in it
- RHCSA-d6s3: On a RHEL 10 host, you have grown the file system and you want proof that it took the new space on the host. W
- RHCSA-d6s3: On a RHEL 10 host, a configuration file has to belong to the account that runs the service, and it currently b
- RHCSA-d6s3: On a RHEL 10 host, a service account cannot read /srv/app/config even though the file itself looks readable to
- RHCSA-d6s3: On a RHEL 10 host, a process cannot reach a file even though the file's own permissions look right, because on
- RHCSA-d7s1: On a RHEL 10 host, a report has to be produced once, at three in the morning tonight, and it must not run agai
- RHCSA-d7s1: On the RHEL 10 server, you have to write a crontab entry that runs a backup every night at half past two on th
- RHCSA-d7s1: On the RHEL 10 host, a job scheduled with `at` has not run, and the machine was switched off at the time the j
- RHCSA-d7s1: On a RHEL 10 host, you have written a timer unit for a backup service and you want the timer to start now and 
- RHCSA-d7s1: On a RHEL 10 server, a backup must run every night even if the server was powered off at the moment the timer 
- RHCSA-d7s2: On a RHEL 10 host, a web service has to be running on the host right now, and it also has to come back by itse
- RHCSA-d7s2: On a RHEL 10 server, a service has to be taken out of use on the host, and it must not come back when the mach
- RHCSA-d7s2: The configuration file of a service has been edited and the service has to pick the change up without dropping
- RHCSA-d7s2: On a RHEL 10 host, a service has to be restarted so that it reads a configuration file that it has already loa
- RHCSA-d7s2: On a RHEL 10 host, you need to confirm that a service is running at this moment, rather than what will happen 
- RHCSA-d7s3: On a RHEL 10 host, a unit must not start at all on a host, not even by hand and not through a dependency that 
- RHCSA-d7s3: On a RHEL 10 host, a unit has been masked and the administrator now has to be able to start it again on the ho
- RHCSA-d7s3: A configuration management run has written a new unit file into /etc/systemd/system, but systemctl still repor
- RHCSA-d7s3: On a RHEL 10 host, you have written a unit file for a service of your own and it has to be found by systemd wh
- RHCSA-d7s3: You are auditing a fleet of hosts and you need to see every service unit on one machine together with whether 
- RHCSA-d7s4: On a RHEL 10 host, the kernel package has been updated on the host and the new kernel has to appear in the boo
- RHCSA-d7s4: On a RHEL 10 host, a kernel argument has to be added to the boot entries that the bootloader has recorded, so 
- RHCSA-d7s4: On a RHEL 10 host, the clock on a RHEL 10 host has drifted and the log entries have to agree with the rest of 
- RHCSA-d7s4: On a RHEL 10 host, you have to confirm that the host is actually in step with its time servers, and to see whi
- RHCSA-d7s4: The organisation has its own time servers and the host must use them rather than the public ones. Which file h
- RHCSA-d7s4: On a RHEL 10 host, the kernel images, the initramfs files and the bootloader data all have to be found after a
- RHCSA-d8s1: A RHEL 10 server has to be given a fixed address and a gateway on its interface, and the setting has to be the
- RHCSA-d8s1: The interface enp1s0 must have the address 192.0.2.10 with a 24-bit prefix and a default gateway of 192.0.2.1,
- RHCSA-d8s1: On a RHEL 10 host, the same interface also has to carry an IPv6 address, and the change has to be saved in the
- RHCSA-d8s1: On a RHEL 10 host, you have changed a connection profile and the interface still has its old address after the
- RHCSA-d8s1: On a RHEL 10 host, you have to confirm the addresses the host really holds on its interfaces, rather than the 
- RHCSA-d8s1: On the RHEL 10 server, packets are leaving the host but taking the wrong path, and you need to see how the ker
- RHCSA-d8s2: On the RHEL 10 server, a new server has to carry the name server01.example.com, and the name has to still be t
- RHCSA-d8s2: You have to check the host name the machine is configured with, and the name has to match the certificate that
- RHCSA-d8s2: On a RHEL 10 host, an in-house server is called fileserver and only this machine needs to be able to reach it 
- RHCSA-d8s2: You have to say which name servers the system asks when it resolves a name for the applications running on the
- RHCSA-d8s2: On a RHEL 10 host, a script has to check whether a name resolves, using the same settings the applications on 
- RHCSA-d8s2: On the RHEL 10 server, the name resolves to the right address, but the host does not answer the test packets a
- RHCSA-d8s3: On a RHEL 10 host, the web server on the host has to be reachable from the network, and the rule has to still 
- RHCSA-d8s3: On the RHEL 10 server, an application on the host listens on port 8080 and nothing else is changed on it at al
- RHCSA-d8s3: On the RHEL 10 server, before you change the policy on a host you have to see what the zone that is in force a
- RHCSA-d8s3: On the RHEL 10 server, you are documenting the host's protection, and you need to state what firewalld actuall
- RHCSA-d8s3: On the RHEL 10 server, the firewall service on the host has been stopped by mistake, and you need to know befo
- RHCSA-d8s3: On the RHEL 10 server, the network connection on the host has to come up by itself every time the machine star
- RHCSA-d9s1: On a RHEL 10 host, you have to create a local account for a new member of the team, with a home directory and 
- RHCSA-d9s1: On a RHEL 10 server, a service account on a RHEL 10 host must not be able to log in interactively at all, and 
- RHCSA-d9s1: On a RHEL 10 host, an account has to be removed from the host, but the files it owns have to be kept there for
- RHCSA-d9s1: On a RHEL 10 server, an account has just been created and the person cannot log in because the home directory 
- RHCSA-d9s1: On the RHEL 10 server, you have to report the numeric identifiers and the group memberships of the account nam
- RHCSA-d9s1: On the RHEL 10 server, you need to see the login shell and the home directory that are recorded for an account
- RHCSA-d9s2: On a RHEL 10 host, you have to set the initial password for a new account and you want to check afterwards whe
- RHCSA-d9s2: On a RHEL 10 host, an account must not be able to log in while its details are checked, but the account and al
- RHCSA-d9s2: On the RHEL 10 server, the security policy says a password may live for ninety days at most. Which command set
- RHCSA-d9s2: On the RHEL 10 server, you have to report the aging rules that are in force for an account before you change t
- RHCSA-d9s2: On a RHEL 10 host, the password hashes and the password aging data have to be kept out of reach of the ordinar
- RHCSA-d9s2: On the RHEL 10 server, an account has been locked and the auditor has finished with it, so the account has to 
- RHCSA-d9s3: On the RHEL 10 server, a service account has to be given access to the backup group, and it must keep the othe
- RHCSA-d9s3: A service account has to be a member of a new group called backup, and the group does not exist on the host ye
- RHCSA-d9s3: On a RHEL 10 host, an administrator has to be given privileged access on a RHEL 10 host so that they can run t
- RHCSA-d9s3: On a RHEL 10 host, you are logged in as an ordinary user and have to run one administrative command without op
- RHCSA-d9s3: On the RHEL 10 server, before an account is deleted from the host you have to record the groups it belongs to 
- RHCSA-d9s3: On the RHEL 10 server, an account has just been added to a supplementary group and the new membership still do
- RHCSA-d10s1: On a RHEL 10 host, a database interface has to be placed in the trusted zone, and the binding has to be there 
- RHCSA-d10s1: On the RHEL 10 server, you have changed a firewall rule and the change is not in force, and you find it is in 
- RHCSA-d10s1: On a RHEL 10 host, the host is a public web server, and the rules that apply to the interfaces that are not pl
- RHCSA-d10s1: On a RHEL 10 host, the web service must no longer be reachable from outside, and the change has to survive a r
- RHCSA-d10s1: On the RHEL 10 server, you have to document how firewalld is organised on a host, and the part you need is wha
- RHCSA-d10s2: On the RHEL 10 server, a script has to give its owner full access, its group read and execute, and nobody else
- RHCSA-d10s2: On the RHEL 10 server, a file currently has mode 600, and other users have to be able to read it while the own
- RHCSA-d10s2: On the RHEL 10 server, you have to make a script executable by its owner without changing anything for the gro
- RHCSA-d10s2: On a RHEL 10 host, new files in a shared folder come out with permissions that are too open, and you want to c
- RHCSA-d10s2: A shared upload directory has to let any user create a file, but no user may remove a file that belongs to som
- RHCSA-d10s3: On a RHEL 10 host, you have to give an automation account a key pair so that it can log in to the managed node
- RHCSA-d10s3: On a RHEL 10 host, you have generated a key pair and now the public half has to reach the account on the serve
- RHCSA-d10s3: The server has to refuse password logins so that a key is required, and the accepted keys have to be kept in a
- RHCSA-d10s3: On the RHEL 10 server, the server keeps its accepted keys in a place other than the usual one, and you have to
- RHCSA-d10s3: The configuration of the SSH server has to be changed so that a key is required, and you are connected to the 
- RHCSA-d10s3: On a RHEL 10 host, the settings that govern what the SSH server accepts have to be changed, and you need to kn
- RHCSA-d10s4: On the RHEL 10 server, sELinux has to be put into enforcing mode on a RHEL 10 host, and the mode has to be the
- RHCSA-d10s4: On the RHEL 10 server, a service is being denied by the SELinux policy and you have to put the system into per
- RHCSA-d10s4: You have to check which mode SELinux is in on a RHEL 10 host before you change anything on it, and the answer 
- RHCSA-d10s4: On a RHEL 10 host, a file was copied onto the server and carries the wrong SELinux label, and the service that
- RHCSA-d10s4: On a RHEL 10 host, a service on the managed nodes has to listen on a non-standard port, and the SELinux policy
- RHCSA-d10s4: On the RHEL 10 server, a boolean has to be changed so that the policy allows a class of behaviour, and the cha
- RHCSA-d10s4: On the RHEL 10 server, the auditor has to record the security context of the files in the web root, and the co
- RHCSA-d10s4: On the RHEL 10 server, the SELinux mode has to be enforcing on this host after the next reboot, and the change

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
