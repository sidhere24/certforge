# LPIC-1 — Linux Professional Institute LPIC-1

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

- **Exam code:** LPIC-1
- **Course slug:** lpi-lpic-1
- **Examining body:** LPI
- **The bank has 185 questions. The floor is 300, so it needs 115 more — this round should bring 40.**

## The published blueprint

101-500: System Architecture and Linux Essentials
102-500: Linux Administration and Essential Services

## Where the facts come from

- the examination page: https://www.lpi.org/en/our-certifications/lpic-1

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- LPIC-1-d1s1 — 1.1 Hardware, devices and the system tree   (domain: 101-500: System Architecture and Linux Essentials; 16 questions already)
- LPIC-1-d1s2 — 1.2 Booting the system, runlevels and shutdown   (domain: 101-500: System Architecture and Linux Essentials; 16 questions already)
- LPIC-1-d1s3 — 1.3 Disk layout, the boot manager and shared libraries   (domain: 101-500: System Architecture and Linux Essentials; 16 questions already)
- LPIC-1-d1s4 — 1.4 Package management on both families   (domain: 101-500: System Architecture and Linux Essentials; 16 questions already)
- LPIC-1-d1s5 — 1.5 The command line, filters, streams and text processing   (domain: 101-500: System Architecture and Linux Essentials; 16 questions already)
- LPIC-1-d1s6 — 1.6 Processes, priorities, file systems, permissions and links   (domain: 101-500: System Architecture and Linux Essentials; 15 questions already)
- LPIC-1-d2s1 — 2.1 The shell environment and shell scripting   (domain: 102-500: Linux Administration and Essential Services; 16 questions already)
- LPIC-1-d2s2 — 2.2 Users, groups and the account databases   (domain: 102-500: Linux Administration and Essential Services; 15 questions already)
- LPIC-1-d2s3 — 2.3 Scheduling work and localisation   (domain: 102-500: Linux Administration and Essential Services; 15 questions already)
- LPIC-1-d2s4 — 2.4 System time, logging, mail and printing   (domain: 102-500: Linux Administration and Essential Services; 15 questions already)
- LPIC-1-d2s5 — 2.5 Networking fundamentals, configuration and troubleshooting   (domain: 102-500: Linux Administration and Essential Services; 15 questions already)
- LPIC-1-d2s6 — 2.6 Security administration, host security and encryption   (domain: 102-500: Linux Administration and Essential Services; 14 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- LPIC-1-d1s1: The technician on host arch01 has to find out which network interfaces the kernel has found, and the host name
- LPIC-1-d1s1: On host arch02 the storage controller on the machine has no driver loaded, and the engineer has to bring the d
- LPIC-1-d1s1: The report on host arch03 has to say which of the block devices on the machine is which, and the engineer want
- LPIC-1-d1s1: On host arch04 the engineer has to see whether a particular network device is a character device or a block de
- LPIC-1-d1s1: The host arch05 is a guest system running on a hypervisor, and the administrator has to explain to the team wh
- LPIC-1-d1s1: On host arch06 the administrator needs to see the amount of memory the kernel has and how much of it is free, 
- LPIC-1-d1s1: The inventory on host arch07 has to list every USB device on the machine with the bus it is attached to. Which
- LPIC-1-d1s1: On host arch08 a device has been plugged in and its entry has not appeared under /dev, and the engineer has to
- LPIC-1-d1s1: The team on host arch09 has to find the module that is bound to a particular network interface, and it has to 
- LPIC-1-d1s1: On host arch10 the administrator has to see which processes are running, and the output has to be a snapshot t
- LPIC-1-d1s1: The classroom on host arch11 has to show the students how the kernel exposes the devices it has found, and the
- LPIC-1-d1s1: On host arch12 the storage team has to record the amount of memory in the machine for the asset register, and 
- LPIC-1-d1s1: The machine on host arch13 has a card in it that the kernel has found but has not been given a driver for, and
- LPIC-1-d1s1: On host arch14 the technician has to confirm that the driver for the network card is present in the running ke
- LPIC-1-d1s1: The host arch15 has a device file for a terminal under /dev, and the engineer has to work out whether the prog
- LPIC-1-d1s1: On host arch16 the machine has to be told about a new card that has been fitted, and the engineer has to see w
- LPIC-1-d1s2: The host boot01 has to be changed so that it comes up in the multi-user text mode with no display manager, and
- LPIC-1-d1s2: On host boot02 the machine has to be switched into the single user mode for one run so that a file system can 
- LPIC-1-d1s2: The administrator on host boot03 has to find out which runlevel a SysVinit machine is in at the moment, and th
- LPIC-1-d1s2: On host boot04 the engineer has to see the messages the kernel printed while the machine was coming up, and th
- LPIC-1-d1s2: The machine host boot05 has to be rebooted at the end of the maintenance window, and the file systems have to 
- LPIC-1-d1s2: On host boot06 the machine has to come up with nothing but a root shell so that a broken configuration can be 
- LPIC-1-d1s2: The report on host boot07 has to list the stages that the machine goes through between the power button and th
- LPIC-1-d1s2: On host boot08 the operator has to be told that the machine is going down for a kernel update, and the people 
- LPIC-1-d1s2: The boot on host boot09 stops with the message that the kernel cannot mount the root file system, and the engi
- LPIC-1-d1s2: On host boot10 the machine has to be changed so that it comes up in the graphical mode with a display manager,
- LPIC-1-d1s2: On host boot11 the engineer has to change the runlevel of a machine that is still running the older SysVinit s
- LPIC-1-d1s2: The machine host boot12 has to be shut down for the evening without anybody being able to start it again by ac
- LPIC-1-d1s2: On host boot13 the machine has to come up with the network and the ordinary services but with no display manag
- LPIC-1-d1s2: The kernel on host boot14 has been given a parameter that the task says has to be there on every future boot, 
- LPIC-1-d1s2: On host boot15 the engineer has to find out which service the machine starts in the last, because the last one
- LPIC-1-d1s2: On host boot16 the machine has to come up in the ordinary multi-user stage after the next restart, and the adm
- LPIC-1-d1s3: The host layout01 is being installed with UEFI and it will not start, and the engineer has to confirm that the
- LPIC-1-d1s3: On host layout02 the boot manager has to be pointed at a new kernel, and the engineer has to make the change i
- LPIC-1-d1s3: The service on host layout03 will not start and the error says that a shared object cannot be found, and the e
- LPIC-1-d1s3: On host layout04 a new library has been installed under /opt/app/lib and the application will not start until 
- LPIC-1-d1s3: The engineer on host layout05 has to lay out a new server with a separate partition for the home directories, 
- LPIC-1-d1s3: On host layout06 the machine has a separate partition for the boot files, and the engineer has to check the pa
- LPIC-1-d1s3: The application on host layout07 links against a library that has been moved to a new directory, and it has to
- LPIC-1-d1s3: On host layout08 the administrator has to find out whether the shared library that the program wants is presen
- LPIC-1-d1s3: The server host layout09 has to be installed on a disk with a GPT table rather than the older one, and the eng
- LPIC-1-d1s3: On host layout10 the swap area has to be created on a partition that has already been made, and the task says 
- LPIC-1-d1s3: The client host layout11 has a program that will not start and the message says a library cannot be found, and
- LPIC-1-d1s3: On host layout12 the boot manager has to be written into the Master Boot Record of the first disk of a BIOS ma
- LPIC-1-d1s3: The root file system on host layout13 is full and the administrator has to work out which of the directories u
- LPIC-1-d1s3: On host layout14 the plan calls for a separate swap partition, and the engineer has to work out how much swap 
- LPIC-1-d1s3: The boot loader on host layout15 has to be moved to the EFI System Partition of a machine that has been reinst
- LPIC-1-d1s3: On host layout16 the machine has to find a shared library that has been installed in a new directory, and the 
- LPIC-1-d1s4: The host pkg01 is a Debian-family machine and the package nginx has to be installed from the repository that i
- LPIC-1-d1s4: On host pkg02 a package that was installed on a Red Hat-family machine has been removed, and the packages that
- LPIC-1-d1s4: The engineer on host pkg03 has to find out which package installed the file /usr/bin/screen, and the machine i
- LPIC-1-d1s4: On host pkg04 a new repository has been added to a Red Hat-family machine and the package that is in it still 
- LPIC-1-d1s4: The package on host pkg05 will not install because the tool reports that a shared library it needs is not on t
- LPIC-1-d1s4: On host pkg06 the engineer has to see which version of a package the repository is offering before it is insta
- LPIC-1-d1s4: The workstation host pkg07 has a package that has to be removed because it has been replaced, and the configur
- LPIC-1-d1s4: On host pkg08 the security team has to know exactly which version of a package is installed on the machine, an
- LPIC-1-d1s4: The system on host pkg09 is a Debian-family machine and the task is to add a new repository while keeping it a
- LPIC-1-d1s4: On host pkg10 the engineer has to refresh the metadata of the repositories on a Debian-family machine after a 
- LPIC-1-d1s4: The machine host pkg11 has to have a package that is only in a new repository put on it, and the repository ha
- LPIC-1-d1s4: On host pkg12 the administrator has to list every package that is installed on a Debian-family machine, and th
- LPIC-1-d1s4: The team on host pkg13 has to decide which of the two package formats to standardise on for its own software, 
- LPIC-1-d1s4: On host pkg14 a package has been unpacked onto the machine by hand and the package database has no record of i
- LPIC-1-d1s4: The engineer on host pkg15 has to check whether a repository definition is going to work on a Red Hat-family m
- LPIC-1-d1s4: On host pkg16 the team has to add a repository to a machine and to make sure that what it offers is checked be
- LPIC-1-d1s5: The script on host cli01 has to keep a copy of the output of a command in a file and still show the output on 
- LPIC-1-d1s5: On host cli02 a command writes both its results and its error messages to the same file, and the report has to
- LPIC-1-d1s5: The report on host cli03 has to list the ten accounts in /var/log/secure that have failed to log in most often
- LPIC-1-d1s5: On host cli04 the file /etc/app.conf has the host name old-web01 replaced with new-web01 throughout it, and th
- LPIC-1-d1s5: The list of names on host cli05 has to be matched with a pattern that accepts a name beginning with web or wit
- LPIC-1-d1s5: On host cli06 the administrator has to see how much space each of the directories under /srv is taking, and th
- LPIC-1-d1s5: The script on host cli07 has to take a count from the command line and compare it with another value as a numb
- LPIC-1-d1s5: On host cli08 the file names are printed one after another and the operator needs them sorted with the duplica
- LPIC-1-d1s5: The engineer on host cli09 has to look up the documentation for a command whose name they cannot remember, and
- LPIC-1-d1s5: On host cli10 the administrator has to see the first ten lines of a long report on the screen, and then the sa
- LPIC-1-d1s5: On host cli11 the count of the lines in a file has to be printed without the spaces that the counting tool put
- LPIC-1-d1s5: The host cli12 has a file of comma separated values and the second column has to become the first, and the fir
- LPIC-1-d1s5: On host cli13 the editor that has to be used on the configuration file is the one that comes with the system, 
- LPIC-1-d1s5: The output on host cli14 has to be kept while the errors go to the terminal, and the two have to end up in dif
- LPIC-1-d1s5: On host cli15 the engineer has to change the text in a configuration file and keep the original for reference,
- LPIC-1-d1s5: On host text16 the output of a command has to go to a file and the diagnostics have to stay on the terminal, a
- LPIC-1-d1s6: The process on host proc01 is holding a lock and the service has to be restarted, and it is to be asked to sto
- LPIC-1-d1s6: On host proc02 a backup job is taking more of the processor than the other work needs, and it has to be left r
- LPIC-1-d1s6: The engineer on host proc03 has to make a file system on a new partition and then check it before it is used, 
- LPIC-1-d1s6: On host proc04 the file system on /dev/sdb1 has to be mounted at every boot, and the machine may be rebuilt wi
- LPIC-1-d1s6: The file /srv/reports/report.csv on host proc05 has to be readable and writable by the account ana, readable b
- LPIC-1-d1s6: On host proc06 a report has to keep its old name for the audit and also be available under a second name for t
- LPIC-1-d1s6: The machine host proc07 has to keep the load on the disk down and the administrator has been asked to look at 
- LPIC-1-d1s6: On host proc08 the administrator has to see which process is using the processor, and the output has to be a l
- LPIC-1-d1s6: The new files on host proc09 are coming out with permissions that are too open for the shared area, and the ad
- LPIC-1-d1s6: On host proc10 the new directory has to belong to the account that owns the files in it, and the group that is
- LPIC-1-d1s6: The engineer on host proc11 has to put a job in the background so that the shell prompt comes back straight aw
- LPIC-1-d1s6: On host proc12 the machine has a file system on a partition that has to be checked, and it is currently mounte
- LPIC-1-d1s6: The script host proc13 has to run a program that keeps going after the terminal session that started it has be
- LPIC-1-d1s6: On host proc14 the administrator has to find out which of the many programs on the machine is holding a partic
- LPIC-1-d1s6: The engineer on host proc15 has to make a file system on a partition and the task says it has to be the one th
- LPIC-1-d2s1: The script on host scr01 has to check that it was given at least two arguments before it does anything else, a
- LPIC-1-d2s1: The script on host scr02 has to take the host name that is the first argument and put it into a variable calle
- LPIC-1-d2s1: On host scr03 the script has to stop as soon as one of the steps in it fails, so that a later step does not ac
- LPIC-1-d2s1: The script on host scr04 has to check whether the file it was given exists and is a regular file, and it has t
- LPIC-1-d2s1: On host scr05 the script has to put the output of one command into a variable and then use it as the input of 
- LPIC-1-d2s1: The script on host scr06 has to compare the count of the lines in a file with the number ten, and the count co
- LPIC-1-d2s1: On host scr07 the administrator wants a script that can be run from any directory by anybody, and it has to ha
- LPIC-1-d2s1: The script on host scr08 has to work the same way whichever shell the operator happens to have, and the team h
- LPIC-1-d2s1: On host scr09 the script has to read a line from the terminal and put it into a variable, and the value may co
- LPIC-1-d2s1: The script on host scr10 has to run a command and then act on whether it worked, and the action has to depend 
- LPIC-1-d2s1: On host scr11 the script has to keep the list of the users on the machine in a variable and then print the thi
- LPIC-1-d2s1: The script on host scr12 has to loop over the files in a directory and do something with each of them, and it 
- LPIC-1-d2s1: On host scr13 the profile of the account has to have a variable set for it every time she signs in, and the va
- LPIC-1-d2s1: The team on host scr14 wants one script to do two things, and the first thing has to finish before the second 
- LPIC-1-d2s1: On host scr15 the script has to report the same usage message whichever way it was called, and the message has
- LPIC-1-d2s1: On host scr16 the script has to take the name of a file and the number of lines to read from it, and the numbe
- LPIC-1-d2s2: The team on host usr01 has to add an account for a new member of staff with the identifier 1500, and the ident
- LPIC-1-d2s2: The account ana on host usr02 has to be able to reach the files of the deployers group as well as the ones of 
- LPIC-1-d2s2: On host usr03 the account svc_ftp has to stop being able to log in at the console, and the account and the fil
- LPIC-1-d2s2: The administrator on host usr04 has to read the hashed password of an account for the audit, and the file that
- LPIC-1-d2s2: On host usr05 the security policy says that a password is good for ninety days, that the user may change it fr
- LPIC-1-d2s2: The account on host usr06 has to be prevented from logging in for a while, and the account and every file that
- LPIC-1-d2s2: On host usr07 the report has to say which group each of the accounts on the machine is a member of, and the an
- LPIC-1-d2s2: The account on host usr08 has to be given a home directory under /home/team and a group of its own, and the ho
- LPIC-1-d2s2: On host usr09 an account has to be removed, but the files that it owns have to be kept for the audit trail. Wh
- LPIC-1-d2s2: The team on host usr10 has to give the operators the right to restart one service as root, and the policy has 
- LPIC-1-d2s2: On host usr11 the build account has to be stopped from opening more than two thousand files at once, and the l
- LPIC-1-d2s2: The engineer on host usr12 has to find out which identifier the account ana has and which is its primary group
- LPIC-1-d2s2: On host usr13 a new group has to be created with the identifier 3000, and the group has to be the primary grou
- LPIC-1-d2s2: The account on host usr14 has to be given a shell that is not the one of an interactive login, so that nobody 
- LPIC-1-d2s2: The account on host usr16 has to be prevented from logging in and its password has to stop being good, and the
- LPIC-1-d2s3: The backup on host sch01 has to run every night at half past two in the morning, and the account that owns it 
- LPIC-1-d2s3: On host sch02 the report has to be run once at half past six tomorrow morning, and nobody will be at the machi
- LPIC-1-d2s3: The jobs that are waiting on host sch03 have to be listed so that the operator can see what is going to run to
- LPIC-1-d2s3: On host sch04 the script that parses a report has to produce the same output whatever the locale of the accoun
- LPIC-1-d2s3: The site on host sch05 has moved to the region that keeps the office hours, and the machines there have to sho
- LPIC-1-d2s3: The job on host sch06 runs from cron and fails every night because it cannot find the program that it calls, e
- LPIC-1-d2s3: On host sch07 the package has installed a job of its own that has to run every hour, and the administrator has
- LPIC-1-d2s3: The maintenance job on host sch08 has to run on the first Sunday of every month, and the month field of the cr
- LPIC-1-d2s3: On host sch09 the backup service has to be started by a systemd timer rather than by cron, and the timer has t
- LPIC-1-d2s3: The job on host sch10 has to run in a particular directory, because the script it calls uses relative paths, a
- LPIC-1-d2s3: On host sch11 the administrator has to see the whole set of locale settings on the machine, and the one that o
- LPIC-1-d2s3: The script on host sch12 has to write a report whose columns line up whatever the locale of the account, and t
- LPIC-1-d2s3: On host sch13 the job has to run at half past two every night, and the file that the report is written to has 
- LPIC-1-d2s3: The engineers on host sch14 have to be able to see the whole schedule of the system in one place, and the repe
- LPIC-1-d2s3: The job on host sch16 has to run at a fixed time every day, and the script that it calls has to find a program
- LPIC-1-d2s4: The clock on host log01 is four seconds out and the service that runs on it is complaining about the order of 
- LPIC-1-d2s4: The service on host log02 has to write everything it does into the system journal with a tag of its own, so th
- LPIC-1-d2s4: The engineer on host log03 has to look at what one particular service has written since the machine last start
- LPIC-1-d2s4: On host log04 the journal has to survive a reboot, and it must not be allowed to fill the disk when the machin
- LPIC-1-d2s4: The mail on host log05 has to go to the program that collects the reports rather than to a person, and the cha
- LPIC-1-d2s4: The administrator on host log06 has to read the log of the machine from a traditional logging system rather th
- LPIC-1-d2s4: On host log07 the report has to be sent to the root account on the machine with a subject line, and it has to 
- LPIC-1-d2s4: The print queue on host log08 has a job that has been stuck for a week and the user is not going to collect it
- LPIC-1-d2s4: On host log09 the log files on the machine are taking up more room than the disk has, and the team needs the o
- LPIC-1-d2s4: The machine on host log10 has to keep the time in step with the national time service, and the daemon that doe
- LPIC-1-d2s4: The administrator on host log11 has to change the region that the clock of the machine is shown in, and the ch
- LPIC-1-d2s4: On host log12 the mail for the account ana has to go on to another address without changing the account, and t
- LPIC-1-d2s4: The report on host log13 has to be a summary of what the services have written, and the entries of the last ho
- LPIC-1-d2s4: On host log14 the administrator has to see the queue of the printer on the machine and the jobs that are in it
- LPIC-1-d2s4: The review on host log16 has to show which of the services on the machine are running and which of them are no
- LPIC-1-d2s5: The engineer on host net01 has to work out which of the addresses on the machine belong to the private range, 
- LPIC-1-d2s5: The host net02 has to keep the address that it was given across a restart, and the setting has to be in the co
- LPIC-1-d2s5: On host net03 the applications cannot resolve a name, although the machine can reach the addresses, and the ad
- LPIC-1-d2s5: The service on host net04 is running but nothing can reach it, and the operator has to find out whether anythi
- LPIC-1-d2s5: On host net05 the name of the machine has to be the one that the certificate of the service was issued for, an
- LPIC-1-d2s5: The address 192.0.2.77 on host net06 has a prefix of 26, and the engineer has to say how many hosts the block 
- LPIC-1-d2s5: The client on host net07 has to reach a service in the next network, and the route through the router has to b
- LPIC-1-d2s5: On host net08 the engineer has to find out where the traffic to a particular address actually goes, and the an
- LPIC-1-d2s5: The service on host net09 answers on its address but the clients time out on it, and the administrator has to 
- LPIC-1-d2s5: On host net10 the two protocols that carry the traffic have to be told apart, and the team has to know which o
- LPIC-1-d2s5: The DNS configuration for host net11 has to be changed so that the resolver asks a different server, and the c
- LPIC-1-d2s5: On host net12 the engineer has to see which of the two protocols is carrying the traffic of a service, and the
- LPIC-1-d2s5: The host net13 has to have an IPv6 address put on an interface, and the setting has to be there after the mach
- LPIC-1-d2s5: The machine host net14 cannot reach the server in the next network, and the operator has to see the hops along
- LPIC-1-d2s5: The review on host net16 has to show the addresses that the machine holds and the routes that it has, and both
- LPIC-1-d2s6: The audit on host sec01 has to list every file on the machine that carries the setuid bit, because a program w
- LPIC-1-d2s6: The operator on host sec02 has to log in to the server without typing a password, and the server has to accept
- LPIC-1-d2s6: On host sec03 the report has to be signed so that the reader can tell that nobody has changed it since it was 
- LPIC-1-d2s6: The service on host sec04 is listening on a port that the team does not use, and it has to stop listening and 
- LPIC-1-d2s6: The reviewer on host sec05 has to be told which accounts on the machine have the identifier zero, because thos
- LPIC-1-d2s6: On host sec06 the firewall on the machine has to allow the traffic of one service and drop everything else, an
- LPIC-1-d2s6: The report on host sec07 has to say which of the services on the machine are running at the moment, and it has
- LPIC-1-d2s6: The file on host sec08 has to be encrypted so that only the holder of a key can read it, and the key that the 
- LPIC-1-d2s6: On host sec09 the audit has to find the directories in which the other accounts may not remove the files that 
- LPIC-1-d2s6: The reviewer on host sec10 has to be told which of the services on the machine accept connections from the old
- LPIC-1-d2s6: The key that the team has been using on host sec11 has been compromised, and the people who rely on it have to
- LPIC-1-d2s6: On host sec12 the client of the SSH service on the machine has to be stopped, and the port has to stop being l
- LPIC-1-d2s6: The engineer on host sec13 has to check that the key pair that the server presents to its clients is the one t
- LPIC-1-d2s6: On host sec14 the report has to list the ports that the machine is listening on and nothing else, so that the 

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
