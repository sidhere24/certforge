# SUSE-SCA — SUSE Certified Administrator in SUSE Linux Enterprise Server (SCA)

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

- **Exam code:** SUSE-SCA
- **Course slug:** suse-certified-linux-administrator
- **Examining body:** SUSE
- **The bank has 179 questions. The floor is 300, so it needs 121 more — this round should bring 40.**

## The published blueprint

The Command Line
The Linux filesystem
VIM
Manage users and groups from command line and YaST
File and Directory Permissions
Process Management
System and Service Management
Task Scheduling
Privilege Delegation
Remote Administration
Storage Management Fundamentals
Logical Volume Manager
Btrfs Management
Network Management Fundamentals
Software Management
System Logging

## Where the facts come from

- certificationPage: https://www.suse.com/training/exam/sca-sles-15/
- certificationPageSles16: https://www.suse.com/training/exam/sca_sles16/
- retiredSles15Exam: https://www.suse.com/training/exam/sca-sles-15-retiring/
- examCatalogue: https://www.suse.com/training/exam/
- courseSles15: https://www.suse.com/training/course/sle201v15/
- courseSles16: https://www.suse.com/training/course/sle201v16/
- productDocumentation: https://documentation.suse.com/sles/15-SP6/html/SLES-all/cha-overview.html

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- SUSE-SCA-d1s1 — 1.1 The Bash shell   (domain: Domain 1: The Command Line; 5 questions already)
- SUSE-SCA-d1s2 — 1.2 The commands of every day   (domain: Domain 1: The Command Line; 3 questions already)
- SUSE-SCA-d1s3 — 1.3 Stream redirection and piping   (domain: Domain 1: The Command Line; 5 questions already)
- SUSE-SCA-d2s1 — 2.1 The filesystem hierarchy   (domain: Domain 2: The Linux filesystem; 5 questions already)
- SUSE-SCA-d2s2 — 2.2 The kinds of file   (domain: Domain 2: The Linux filesystem; 5 questions already)
- SUSE-SCA-d2s3 — 2.3 Finding things and reading them   (domain: Domain 2: The Linux filesystem; 5 questions already)
- SUSE-SCA-d3s1 — 3.1 The modes of Vim   (domain: Domain 3: VIM; 5 questions already)
- SUSE-SCA-d3s2 — 3.2 Moving, editing and saving   (domain: Domain 3: VIM; 5 questions already)
- SUSE-SCA-d3s3 — 3.3 Searching, replacing and configuring   (domain: Domain 3: VIM; 6 questions already)
- SUSE-SCA-d4s1 — 4.1 The account and group files   (domain: Domain 4: Manage users and groups from command line and YaST; 5 questions already)
- SUSE-SCA-d4s2 — 4.2 Creating and changing accounts   (domain: Domain 4: Manage users and groups from command line and YaST; 5 questions already)
- SUSE-SCA-d4s3 — 4.3 The same work in YaST   (domain: Domain 4: Manage users and groups from command line and YaST; 5 questions already)
- SUSE-SCA-d5s1 — 5.1 The three sets of permissions   (domain: Domain 5: File and Directory Permissions; 5 questions already)
- SUSE-SCA-d5s2 — 5.2 Special modes and the umask   (domain: Domain 5: File and Directory Permissions; 5 questions already)
- SUSE-SCA-d5s3 — 5.3 Extended access control lists   (domain: Domain 5: File and Directory Permissions; 5 questions already)
- SUSE-SCA-d6s1 — 6.1 Seeing the processes   (domain: Domain 6: Process Management; 4 questions already)
- SUSE-SCA-d6s2 — 6.2 Signals and stopping a process   (domain: Domain 6: Process Management; 6 questions already)
- SUSE-SCA-d6s3 — 6.3 Priority and background processes   (domain: Domain 6: Process Management; 6 questions already)
- SUSE-SCA-d7s1 — 7.1 Managing services with systemd   (domain: Domain 7: System and Service Management; 5 questions already)
- SUSE-SCA-d7s2 — 7.2 The journal and the state of a unit   (domain: Domain 7: System and Service Management; 5 questions already)
- SUSE-SCA-d7s3 — 7.3 Targets, dependencies and masking   (domain: Domain 7: System and Service Management; 5 questions already)
- SUSE-SCA-d8s1 — 8.1 Recurring jobs with cron   (domain: Domain 8: Task Scheduling; 3 questions already)
- SUSE-SCA-d8s2 — 8.2 One-time jobs   (domain: Domain 8: Task Scheduling; 3 questions already)
- SUSE-SCA-d8s3 — 8.3 Scheduled jobs with systemd timers   (domain: Domain 8: Task Scheduling; 2 questions already)
- SUSE-SCA-d9s1 — 9.1 The real and the effective identity   (domain: Domain 9: Privilege Delegation; 3 questions already)
- SUSE-SCA-d9s2 — 9.2 Changing the identity   (domain: Domain 9: Privilege Delegation; 3 questions already)
- SUSE-SCA-d9s3 — 9.3 Running one command as root   (domain: Domain 9: Privilege Delegation; 2 questions already)
- SUSE-SCA-d10s1 — 10.1 The secure shell   (domain: Domain 10: Remote Administration; 3 questions already)
- SUSE-SCA-d10s2 — 10.2 Key-based authentication   (domain: Domain 10: Remote Administration; 3 questions already)
- SUSE-SCA-d10s3 — 10.3 The graphical remote tools   (domain: Domain 10: Remote Administration; 2 questions already)
- SUSE-SCA-d11s1 — 11.1 Dividing a disk   (domain: Domain 11: Storage Management Fundamentals; 3 questions already)
- SUSE-SCA-d11s2 — 11.2 File systems and mounting   (domain: Domain 11: Storage Management Fundamentals; 3 questions already)
- SUSE-SCA-d11s3 — 11.3 Watching the space and the YaST module   (domain: Domain 11: Storage Management Fundamentals; 3 questions already)
- SUSE-SCA-d12s1 — 12.1 The three layers of LVM   (domain: Domain 12: Logical Volume Manager; 3 questions already)
- SUSE-SCA-d12s2 — 12.2 Growing, shrinking and removing   (domain: Domain 12: Logical Volume Manager; 3 questions already)
- SUSE-SCA-d12s3 — 12.3 Snapshots and the YaST module   (domain: Domain 12: Logical Volume Manager; 2 questions already)
- SUSE-SCA-d13s1 — 13.1 Creating a Btrfs file system   (domain: Domain 13: Btrfs Management; 3 questions already)
- SUSE-SCA-d13s2 — 13.2 Subvolumes and quotas   (domain: Domain 13: Btrfs Management; 3 questions already)
- SUSE-SCA-d13s3 — 13.3 Snapshots and the YaST module   (domain: Domain 13: Btrfs Management; 2 questions already)
- SUSE-SCA-d14s1 — 14.1 The names of the interfaces   (domain: Domain 14: Network Management Fundamentals; 3 questions already)
- SUSE-SCA-d14s2 — 14.2 Configuring the network   (domain: Domain 14: Network Management Fundamentals; 3 questions already)
- SUSE-SCA-d14s3 — 14.3 Testing the network and resolving names   (domain: Domain 14: Network Management Fundamentals; 3 questions already)
- SUSE-SCA-d15s1 — 15.1 The package tools   (domain: Domain 15: Software Management; 3 questions already)
- SUSE-SCA-d15s2 — 15.2 The repositories   (domain: Domain 15: Software Management; 3 questions already)
- SUSE-SCA-d15s3 — 15.3 The graphical manager and the updates   (domain: Domain 15: Software Management; 2 questions already)
- SUSE-SCA-d16s1 — 16.1 The kernel messages and the logging daemon   (domain: Domain 16: System Logging; 3 questions already)
- SUSE-SCA-d16s2 — 16.2 Rotating the logs and the journal   (domain: Domain 16: System Logging; 3 questions already)
- SUSE-SCA-d16s3 — 16.3 The support bundle   (domain: Domain 16: System Logging; 2 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- SUSE-SCA-d1s1: You are the administrator of a payments cluster, and a command you type comes back with a not found message. A
- SUSE-SCA-d1s1: You are on a production node and you have to remove a directory tree of thousands of files. A colleague asks w
- SUSE-SCA-d1s1: You are asked to watch a log file while it is being written to, and a colleague asks which command keeps readi
- SUSE-SCA-d1s1: You cannot remember the name of a command you need, and a colleague asks how you find its documentation from t
- SUSE-SCA-d1s1: You are writing a script and you want to see which commands it runs and in what order, and a colleague asks wh
- SUSE-SCA-d1s2: You are asked to look at a long configuration file without changing it and without scrolling through all of it
- SUSE-SCA-d1s2: You are asked to find every file under the log directory that was changed in the last day, and a colleague ask
- SUSE-SCA-d1s2: You have to look at a long file without scrolling through all of it, and a colleague gives you two options. Wh
- SUSE-SCA-d1s3: Your monitoring script writes the results of every check into one report file, and one morning the file holds 
- SUSE-SCA-d1s3: You want the error messages of a service check kept in a separate file from the normal output of the same comm
- SUSE-SCA-d1s3: You need to count the lines of a log file that mention a particular error, and a colleague asks for the one-li
- SUSE-SCA-d1s3: Your script has to feed a block of configuration text to a command without writing the text to a file first, a
- SUSE-SCA-d1s3: Your script runs three checks in a pipeline and stops when the first one reports a failure, and a colleague as
- SUSE-SCA-d2s1: You are looking for the file that configures the SSH service on a SUSE Linux Enterprise Server, and a colleagu
- SUSE-SCA-d2s1: You are auditing a server and a colleague points out that the /bin directory is a symbolic link rather than a 
- SUSE-SCA-d2s1: You need to know which files a package installed on the machine, and a colleague asks which command answers th
- SUSE-SCA-d2s1: You are told that the /proc and /sys directories are unusual, and a colleague asks what makes them different f
- SUSE-SCA-d2s1: You are asked which two directories a colleague should search when a service is misbehaving and the evidence h
- SUSE-SCA-d2s2: You are reading a long listing and you see an entry whose permissions begin with the letter l, and a colleague
- SUSE-SCA-d2s2: You want to know what a file called /etc/passwd actually contains, and a colleague asks which command reads th
- SUSE-SCA-d2s2: You are reading the manual for a service that takes input from another program, and a colleague asks what a na
- SUSE-SCA-d2s2: You copy a symbolic link into a new directory and the copy turns out to hold the data of the file it pointed a
- SUSE-SCA-d2s2: You are looking at the devices in /dev and a colleague asks why one entry is marked as a character device and 
- SUSE-SCA-d2s3: You are writing a script that has to edit a file in /etc no matter which directory it is started from, and a c
- SUSE-SCA-d2s3: You are looking for a configuration file that was created this morning, and a colleague asks why the locate co
- SUSE-SCA-d2s3: You are asked to find every file under /var/log that changed in the last day, and a colleague asks which comma
- SUSE-SCA-d2s3: You are asked how to look at the end of a long configuration file without scrolling through all of it, and a c
- SUSE-SCA-d2s3: You are looking at a file and you want to know when it was last changed, when its permissions were changed and
- SUSE-SCA-d3s1: You open a file with Vim on a server, the key d does nothing useful at all, and a colleague explains why that 
- SUSE-SCA-d3s1: You have changed a configuration file in Vim and you want to leave the editor, and a colleague says the quit c
- SUSE-SCA-d3s1: You are asked to select three lines of a configuration file and change them all at once, and a colleague asks 
- SUSE-SCA-d3s1: A colleague explains that Vim has four modes and asks which of them you use when you type a search pattern aft
- SUSE-SCA-d3s1: You are asked to explain to a colleague why Vim is worth learning on a server where only a terminal is availab
- SUSE-SCA-d3s2: You have to reach the end of a long file to check the last entry in it, and a colleague asks how you get there
- SUSE-SCA-d3s2: You copy a line, move the cursor somewhere else and paste it, and a colleague asks what the difference is betw
- SUSE-SCA-d3s2: You make a change to a configuration file by mistake and a colleague asks what to press to get the file back a
- SUSE-SCA-d3s2: You are asked to delete one line of a configuration file in the editor, and a colleague asks which key does it
- SUSE-SCA-d3s2: You are told that the file you have changed in Vim is not yet the file that the other programs on the machine 
- SUSE-SCA-d3s3: You want to change every occurrence of a setting in a configuration file, and a colleague warns you that the s
- SUSE-SCA-d3s3: You have searched for a word in a file and you want the same search to find it in the other direction as well,
- SUSE-SCA-d3s3: You have the cursor on a hostname in a configuration file and you want to search for that word forwards throug
- SUSE-SCA-d3s3: You want the editor to show the line numbers and to ignore the case of a search, and a colleague asks where th
- SUSE-SCA-d3s3: You search for a version number with a dot in it and get many more matches than you expected, and a colleague 
- SUSE-SCA-d3s3: You are asked to replace a hostname in a configuration file and you want the editor to ask before each change,
- SUSE-SCA-d4s1: You are asked to find out whether two different names on a system are really the same account, and a colleague
- SUSE-SCA-d4s1: You are asked to read the hash of a colleague password on a server, and a colleague explains why the answer is
- SUSE-SCA-d4s1: You have to create a service account for a daemon, and a colleague tells you which shell to give it. Which ans
- SUSE-SCA-d4s1: Your company keeps its accounts in a network directory, and a colleague asks why grep on the passwd file is th
- SUSE-SCA-d4s1: You are auditing the accounts on a server and a colleague points out that the home directory of a new user was
- SUSE-SCA-d4s2: You have to add a user to a group so that the user can reach the files of that group, and a colleague warns yo
- SUSE-SCA-d4s2: You are asked to remove an account of somebody who has left, and a colleague asks what happens to the home dir
- SUSE-SCA-d4s2: You are writing a script that has to create a service account for a daemon, and a colleague asks which two thi
- SUSE-SCA-d4s2: You have to give a new administrator the right to run privileged commands, and a colleague asks how SUSE expec
- SUSE-SCA-d4s2: You have changed the groups of an account and you want to be sure that it kept the ones it had, and a colleagu
- SUSE-SCA-d4s3: A colleague asks how the graphical tool and the command line relate to each other on a SUSE system, and you ha
- SUSE-SCA-d4s3: You are asked to add a new user to an existing group on a machine that has the graphical tool installed, and a
- SUSE-SCA-d4s3: You are asked where to look for a record of the changes that the graphical tool made to the system last week, 
- SUSE-SCA-d4s3: You have to make the same change on forty servers, and a colleague asks why you would use the command line rat
- SUSE-SCA-d4s3: You are about to close the graphical tool after it has shown you a summary of the changes it is about to make,
- SUSE-SCA-d5s1: You are asked what a directory that has read permission but no execute permission actually allows a user to do
- SUSE-SCA-d5s1: You are asked to work out the numeric form of the permissions rwxr-x--- and a colleague wants the three digits
- SUSE-SCA-d5s1: You have to give the owner full access and everybody else nothing at all, and a colleague asks for the symboli
- SUSE-SCA-d5s1: You are asked why the owner of a file is often changed before the permissions are, and a colleague asks you to
- SUSE-SCA-d5s1: You are asked to give a whole directory tree the same permissions, and a colleague warns you about one of the 
- SUSE-SCA-d5s2: You are asked what the setgid bit does on a directory rather than on a file, and a colleague wants the answer.
- SUSE-SCA-d5s2: A shared temporary directory has the sticky bit set, and a colleague asks what that changes for the users who 
- SUSE-SCA-d5s2: You are asked what a new file will look like when the umask is 022, and a colleague wants the answer. Which an
- SUSE-SCA-d5s2: You are asked to set the umask for a session so that the files you create are not readable by anybody else, an
- SUSE-SCA-d5s2: You are looking at a long listing and one entry shows an s in the execute position of the owner class, and a c
- SUSE-SCA-d5s3: You are asked what an access control list gives you that the three ordinary permission classes cannot, and a c
- SUSE-SCA-d5s3: A file has a list in which a named user is given read and write, and the mask says read only, and a colleague 
- SUSE-SCA-d5s3: You are asked to give read access to a file to one more person without changing the group or the permissions f
- SUSE-SCA-d5s3: You are asked how a whole project directory can give every file created inside it the same access control list
- SUSE-SCA-d5s3: You are looking at a listing and one file shows a plus sign in place of the group permissions, and a colleague
- SUSE-SCA-d6s1: You are asked to find the process that is holding a network port on a busy server, and a colleague asks which 
- SUSE-SCA-d6s1: A colleague shows you a process in the list whose command line is cut off, and asks where the full command lin
- SUSE-SCA-d6s1: You are asked to explain what the parent identifier in a process entry is for, and a colleague wants the pract
- SUSE-SCA-d6s1: A service has stopped and its process is gone from the list, and a colleague asks what the parent identifier w
- SUSE-SCA-d6s2: You are asked to stop a service that is not responding to the polite request, and a colleague asks what the si
- SUSE-SCA-d6s2: You have changed the configuration of a running service and want it to pick the change up without a restart, a
- SUSE-SCA-d6s2: You are asked what the kill command sends when you give it an identifier and no signal at all, and a colleague
- SUSE-SCA-d6s2: You are asked to stop every worker process of one application on a server, and a colleague asks which command 
- SUSE-SCA-d6s2: A colleague asks you to explain what the stop signal and the continue signal do to a process, and why they are
- SUSE-SCA-d6s2: A service is asked to stop, and it takes a long time to shut down because it is finishing a request. A colleag
- SUSE-SCA-d6s3: You are asked to start a report that will take the processor for an hour, and a colleague says it should run a
- SUSE-SCA-d6s3: You have a process running that is taking too much of the processor, and a colleague asks which command change
- SUSE-SCA-d6s3: You are asked which of two things a user can and cannot do with the priority of their own processes, and a col
- SUSE-SCA-d6s3: You are asked to start a long job in the background and then to bring it back to the foreground to watch it, a
- SUSE-SCA-d6s3: You have to start a copy that will take several hours, and you know that you will close the terminal before it
- SUSE-SCA-d6s3: A colleague asks what actually happens to a job that you put in the background of a shell, and you have to be 
- SUSE-SCA-d7s1: You are asked to make a service start by itself the next time the machine boots, and a colleague asks which co
- SUSE-SCA-d7s1: You are asked how the service manager can tell you the command that a service really runs, and a colleague ask
- SUSE-SCA-d7s1: You are asked what a socket unit is for, and a colleague wants the practical answer. Which answer is correct? 
- SUSE-SCA-d7s1: A service is not doing its job, and a colleague asks which report to look at first, and why it is the right on
- SUSE-SCA-d7s1: You have enabled a service so that it starts at the next boot, and then you stop it because it is misbehaving.
- SUSE-SCA-d7s2: You are asked to find the reason why a service failed to start, and a colleague asks where the answer is. Whic
- SUSE-SCA-d7s2: You are asked to watch a service while it starts, and a colleague asks which journal option gives you the mess
- SUSE-SCA-d7s2: A colleague asks what the difference is between the journal of the service manager and the log files under the
- SUSE-SCA-d7s2: You are asked to see only the error messages of the current run of the system, and a colleague asks which two 
- SUSE-SCA-d7s2: You are asked what it means when a unit is in the activating state for a long time, and a colleague wants the 
- SUSE-SCA-d7s3: You are asked what the difference is between a wanted unit and a required unit in a target, and a colleague wa
- SUSE-SCA-d7s3: You are asked what masking a unit does, and a colleague asks how it is undone. Which answer is correct? You ha
- SUSE-SCA-d7s3: You are asked why a server that will not boot normally should be started into the emergency target instead of 
- SUSE-SCA-d7s3: You are asked how to find out which units a target pulls in, and a colleague asks which command lists them. Wh
- SUSE-SCA-d7s3: You are asked to change the target that the machine boots into the next time it starts, and a colleague asks h
- SUSE-SCA-d8s1: You are asked to write a scheduled job that runs every fifteen minutes, and a colleague asks how the time fiel
- SUSE-SCA-d8s1: A scheduled job on a server fills the mailbox of the user that owns it, and a colleague asks how that is avoid
- SUSE-SCA-d8s1: A colleague asks where the scheduled jobs of the system itself are kept, and you have to answer accurately. Wh
- SUSE-SCA-d8s2: You are asked to run a heavy report once, when the machine is next idle rather than at a fixed time, and a col
- SUSE-SCA-d8s2: You are asked to queue a command for a fixed time and then to look at what is waiting, and a colleague asks ab
- SUSE-SCA-d8s2: You have queued a job for later and a colleague asks how you would take it out of the queue again if it is no 
- SUSE-SCA-d8s3: You are asked what the persistent setting of a systemd timer is for, and a colleague wants the practical answe
- SUSE-SCA-d8s3: You have written a new timer and a service for it, and the manager does not know about them. A colleague asks 
- SUSE-SCA-d9s1: You are asked what the difference is between the real and the effective identifier of a process, and a colleag
- SUSE-SCA-d9s1: You have found a program on the server with the setuid bit set, and a colleague asks what it means for anyone 
- SUSE-SCA-d9s1: You are asked where the identifiers of a process that is running now can be read, and a colleague asks which a
- SUSE-SCA-d9s2: You are asked to run a command as another user and a colleague asks which form of the switch command to use, a
- SUSE-SCA-d9s2: You are asked to let one of the administrators run a single command as root, and a colleague asks which comman
- SUSE-SCA-d9s2: You need to read the files of a group that your own account is not the owner of, and a colleague asks which co
- SUSE-SCA-d9s3: You are asked to let a group of administrators restart one service and nothing else, and a colleague asks how 
- SUSE-SCA-d9s3: A colleague says that a command does not work for one of the administrators, and you have to find out what tha
- SUSE-SCA-d10s1: You are asked what the host key of a server is used for on the client side, and a colleague wants the practica
- SUSE-SCA-d10s1: You are asked why it is better to refuse the direct login of the superuser and to use the privileged command t
- SUSE-SCA-d10s1: You are asked what changing the port of the secure shell daemon actually buys you, and a colleague wants an ac
- SUSE-SCA-d10s2: You are asked which half of a key pair has to be given to a server so that you can log in with it. Which two s
- SUSE-SCA-d10s2: A colleague cannot log in with a key and the log of the server says the permissions of the key file are refuse
- SUSE-SCA-d10s2: You are asked to explain what the passphrase of a key is for, and a colleague wants the practical answer. Whic
- SUSE-SCA-d10s3: You are asked what the web console of a SUSE server is and how it is reached, and a colleague wants the answer
- SUSE-SCA-d10s3: You are asked why a remote desktop session has to be carried inside a secure channel, and a colleague wants th
- SUSE-SCA-d11s1: You are asked what a partitioning tool prints when you ask it to print, and a colleague wants to know what tha
- SUSE-SCA-d11s1: You are about to divide a disk and a colleague reminds you of the thing that is destroyed first. Which answer 
- SUSE-SCA-d11s1: You are asked which tool to use for a partitioning job that runs from a script, and a colleague asks the reaso
- SUSE-SCA-d11s2: You are asked why the boot file names the file systems by their identifier and not by the name of the device, 
- SUSE-SCA-d11s2: You are choosing a file system for a volume of several terabytes that only ever grows, and a colleague asks wh
- SUSE-SCA-d11s2: You are asked what the journal of a file system is for, and a colleague wants the practical answer. Which answ
- SUSE-SCA-d11s3: A disk on a server is full and a colleague asks which two commands to use and in what order, and why. Which tw
- SUSE-SCA-d11s3: You are asked what a quota does and where it can be set, and a colleague wants the answer. Which answer is cor
- SUSE-SCA-d11s3: You are asked what the storage module of the graphical administration tool covers, and a colleague wants the a
- SUSE-SCA-d12s1: You are asked what the three layers of the logical volume manager are, and a colleague wants the answer. Which
- SUSE-SCA-d12s1: You are asked why the logical volume manager is used at all, and a colleague wants the practical reason. Which
- SUSE-SCA-d12s1: You are asked which of the listing commands reports the free space of a volume group, and a colleague wants th
- SUSE-SCA-d12s2: You are asked what has to happen after a logical volume has been made bigger, and a colleague wants the answer
- SUSE-SCA-d12s2: You are asked why making a volume smaller is the more careful of the two operations, and a colleague wants the
- SUSE-SCA-d12s2: You are asked in what order the layers of a volume group have to come off, and a colleague wants the answer. W
- SUSE-SCA-d12s3: You are asked why a volume cannot be reduced while a snapshot of it exists, and a colleague wants the reason. 
- SUSE-SCA-d12s3: You are asked what happens to the space that a snapshot holds when the snapshot is removed, and a colleague wa
- SUSE-SCA-d13s1: You are asked what the checksums of the Btrfs file system do for an administrator, and a colleague wants the a
- SUSE-SCA-d13s1: You are asked what a subvolume is and how it differs from an ordinary directory, and a colleague wants the ans
- SUSE-SCA-d13s1: You are asked which check finds the errors that nothing else would notice on a Btrfs file system, and a collea
- SUSE-SCA-d13s2: You are asked what a quota on a subvolume is and whether it reserves the space, and a colleague wants the answ
- SUSE-SCA-d13s2: You are asked how you find out how much of a Btrfs file system is used, and a colleague wants the command. Whi
- SUSE-SCA-d13s2: You are asked how a subvolume is told apart from another one when you are working with the file system, and a 
- SUSE-SCA-d13s3: You are asked why taking a snapshot of a subvolume is cheap, and a colleague wants the reason. Which two state
- SUSE-SCA-d13s3: You are asked when the balance operation of a Btrfs file system is worth running, and a colleague wants the an
- SUSE-SCA-d14s1: You are asked why the names of the interfaces were changed from the old scheme to the predictable one, and a c
- SUSE-SCA-d14s1: You are asked what a persistent MAC address gives an interface, and a colleague wants the practical answer. Wh
- SUSE-SCA-d14s1: You are asked where the rules that give the network interfaces their names are kept, and a colleague wants the
- SUSE-SCA-d14s2: You are asked what the difference is between the service and the command of the network management of SUSE, an
- SUSE-SCA-d14s2: You have set an address on an interface with the address command and the machine has been rebooted, and the ch
- SUSE-SCA-d14s2: You are asked which two network stacks a SUSE machine can run, and a colleague wants the answer. Which answer 
- SUSE-SCA-d14s3: You are asked why it is worth checking that a name resolves before you ping anything, and a colleague wants th
- SUSE-SCA-d14s3: You are asked what the path check shows that the reachability check does not, and a colleague wants the answer
- SUSE-SCA-d14s3: You are asked where the resolver of a machine gets the servers that it asks, and a colleague wants the answer.
- SUSE-SCA-d15s1: You are asked what the difference is between the two package tools of SUSE, and a colleague wants the answer. 
- SUSE-SCA-d15s1: You are asked which package owns a particular file, and a colleague wants the command. Which answer is correct
- SUSE-SCA-d15s1: You have to install a package that needs another one that is not on the machine, and a colleague asks how that
- SUSE-SCA-d15s2: You are asked what the refresh operation of the package tool does, and a colleague wants the answer. Which two
- SUSE-SCA-d15s2: You are asked what the key of a repository is for, and a colleague wants the answer. Which answer is correct? 
- SUSE-SCA-d15s2: You are asked what the two kinds of repository are, and a colleague wants the answer. Which answer is correct?
- SUSE-SCA-d15s3: You are asked what the rollback of an update on SUSE does, and a colleague wants the reason it is possible. Wh
- SUSE-SCA-d15s3: You are asked what a patch is in the update service of SUSE, and a colleague wants the answer. Which answer is
- SUSE-SCA-d16s1: You are asked where the messages of the kernel live on a running system, and a colleague wants the answer. Whi
- SUSE-SCA-d16s1: You are asked what the four fields of a rule in the configuration of the logging daemon are, and a colleague w
- SUSE-SCA-d16s1: You are asked why the level of a message matters to an administrator, and a colleague wants the answer. Which 
- SUSE-SCA-d16s2: You are asked what makes the journal of the service manager different from the old log files, and a colleague 
- SUSE-SCA-d16s2: You are asked what the rotation rule of a log file decides, and a colleague wants the answer. Which two statem
- SUSE-SCA-d16s2: You are asked what the persistent setting of the journal is for, and a colleague wants the answer. Which answe
- SUSE-SCA-d16s3: You are asked what the support bundle of SUSE is for, and a colleague wants the answer. Which two statements a
- SUSE-SCA-d16s3: You are asked why the support tool has to be run as the superuser, and a colleague wants the reason. Which ans

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
