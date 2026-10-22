# LFCS — Linux Foundation Certified System Administrator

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

- **Exam code:** LFCS
- **Course slug:** linux-foundation-certified-system-administrator
- **Examining body:** Linux Foundation
- **The bank has 200 questions. The floor is 300, so it needs 100 more — this round should bring 40.**

## The published blueprint

Operations Deployment (25%)
Networking (25%)
Storage (20%)
Essential Commands (20%)
Users and Groups (10%)

## Where the facts come from

- the examination page: https://training.linuxfoundation.org/certification/linux-foundation-certified-system-administrator-lfcs/

Write questions that fit the blueprint above. If a question needs a fact the blueprint
does not cover, it does not belong in this bank.

## The lessons, and where the questions go

Put every question into one of these lessons using its source key in "k". Spread the
questions across the lessons in proportion to how much of the syllabus each one covers,
and give every lesson at least one.

- LFCS-d1s1 — 1.1 The boot sequence and the bootloader   (domain: Operations Deployment; 7 questions already)
- LFCS-d1s2 — 1.2 Kernel parameters, modules and device handling   (domain: Operations Deployment; 7 questions already)
- LFCS-d1s3 — 1.3 systemd units, targets and timers   (domain: Operations Deployment; 7 questions already)
- LFCS-d1s4 — 1.4 Processes, signals and job control   (domain: Operations Deployment; 7 questions already)
- LFCS-d1s5 — 1.5 Packages, repositories and dependencies   (domain: Operations Deployment; 7 questions already)
- LFCS-d1s6 — 1.6 Confinement: SELinux, containers and virtual machines   (domain: Operations Deployment; 7 questions already)
- LFCS-d2s1 — 2.1 IPv4 and IPv6 addressing, and static routing   (domain: Networking; 8 questions already)
- LFCS-d2s2 — 2.2 Persistent network configuration with NetworkManager   (domain: Networking; 9 questions already)
- LFCS-d2s3 — 2.3 Troubleshooting the network, and DNS resolution   (domain: Networking; 8 questions already)
- LFCS-d2s4 — 2.4 Time synchronisation with time servers   (domain: Networking; 8 questions already)
- LFCS-d2s5 — 2.5 The OpenSSH server and client, and tunnels   (domain: Networking; 7 questions already)
- LFCS-d2s6 — 2.6 Packet filtering, port redirection and NAT   (domain: Networking; 9 questions already)
- LFCS-d3s1 — 3.1 Partitioning disks and creating file systems   (domain: Storage; 8 questions already)
- LFCS-d3s2 — 3.2 Mounting, the filesystem table and automounters   (domain: Storage; 7 questions already)
- LFCS-d3s3 — 3.3 Swap space and filesystem integrity   (domain: Storage; 8 questions already)
- LFCS-d3s4 — 3.4 LVM: physical volumes, groups and logical volumes   (domain: Storage; 9 questions already)
- LFCS-d3s5 — 3.5 RAID, remote filesystems and network block devices   (domain: Storage; 7 questions already)
- LFCS-d4s1 — 4.1 The shell, the command line and the system documentation   (domain: Essential Commands; 7 questions already)
- LFCS-d4s2 — 4.2 Text filters, pipelines and regular expressions   (domain: Essential Commands; 6 questions already)
- LFCS-d4s3 — 4.3 Files, links, permissions and the special files   (domain: Essential Commands; 8 questions already)
- LFCS-d4s4 — 4.4 Archives, compression and backups   (domain: Essential Commands; 6 questions already)
- LFCS-d4s5 — 4.5 Git and running the same command across many hosts   (domain: Essential Commands; 7 questions already)
- LFCS-d4s6 — 4.6 Services, performance monitoring and TLS certificates   (domain: Essential Commands; 6 questions already)
- LFCS-d5s1 — 5.1 Creating and managing local user and group accounts   (domain: Users and Groups; 8 questions already)
- LFCS-d5s2 — 5.2 Environment profiles, resource limits and sudo   (domain: Users and Groups; 8 questions already)
- LFCS-d5s3 — 5.3 Access control lists   (domain: Users and Groups; 7 questions already)
- LFCS-d5s4 — 5.4 Connecting the system to an external directory   (domain: Users and Groups; 7 questions already)

## The questions already in the bank

Do not write these again. They are cut short so you can see the angle each one takes.

- LFCS-d1s1: A maintenance host will not boot after a kernel update: GRUB loads the new kernel and the machine drops into a
- LFCS-d1s1: The operator picks the current kernel on host web01 and the machine hangs with no kernel message on the consol
- LFCS-d1s1: You have edited the defaults file on host mail03 so that the bootloader passes an extra parameter to the kerne
- LFCS-d1s1: On host srv07 the machine must come up with nothing but a root shell, because a disk is being replaced and the
- LFCS-d1s1: The kernel on host db02 was rebuilt under a different name and the boot menu still points at the old image, so
- LFCS-d1s1: Host node05 reaches the boot menu but every kernel entry drops it into an initramfs emergency shell, and the r
- LFCS-d1s1: On host web01 a health check has to leave a line in the system journal tagged with the word healthcheck, and y
- LFCS-d1s2: The edge03 host keeps resetting connections to slow clients, and the team has decided the TCP receive buffer m
- LFCS-d1s2: The storage controller on host db05 has no driver loaded and the new disk never appears under /dev. You need t
- LFCS-d1s2: A USB key is attached to host ops02 and the backup script insists the device must appear as /dev/backup rather
- LFCS-d1s2: You need the identifiers udev has recorded for the block device /dev/sdb1 on host store04, including the subsy
- LFCS-d1s2: The hardware inventory of host edge01 has to go into a procurement report, and you need every PCI and USB devi
- LFCS-d1s2: On host node07 the driver for the new network card has to be added to the set that loads at boot, and the driv
- LFCS-d1s2: A colleague on host gw02 is puzzled because the kernel parameter they changed with sysctl is back to its old v
- LFCS-d1s3: On host api01 a new service unit has been written into /etc/systemd/system, but systemctl reports the unit as 
- LFCS-d1s3: A service on host mail02 has to be running on the machine right now, and it also has to come back on its own a
- LFCS-d1s3: A unit on host gw03 has to be stopped now, and it must not be started at the next boot either, but the unit fi
- LFCS-d1s3: The nightly import on host batch02 must run at 02:30 every night, and if the machine happened to be switched o
- LFCS-d1s3: An application on host app03 opens port 5432 but nothing listens there until the first client connects. The se
- LFCS-d1s3: The service on host svc01 must be running whenever the machine is up in the ordinary multi-user stage, and it 
- LFCS-d1s3: On host queue01 the service import-orders has been configured with a timer, and the timer fires but the job ne
- LFCS-d1s4: A report job on host batch01 is saturating the processor and holding up the other nightly jobs behind it. You 
- LFCS-d1s4: The payments service on host pay02 has to stop, but it is mid-batch and the task says it must not lose a trans
- LFCS-d1s4: A long import on host ops04 was started with an ampersand and is still running in the background. You want its
- LFCS-d1s4: The nightly import on host srv09 has to keep running after the operator closes the terminal session it was sta
- LFCS-d1s4: On host proc01 you need to know which parent process started the runaway one, and you need the full command li
- LFCS-d1s4: A shell script on host cron02 reads a password from the terminal, and when the same script is run under cron t
- LFCS-d1s4: The finance team asks for the identifier and the parent identifier of every process the web service owns on ho
- LFCS-d1s5: On host build03 a package must be installed from a newly added internal mirror, but the package manager says t
- LFCS-d1s5: A package on host srv05 refuses to install because the package manager reports that a shared library it needs 
- LFCS-d1s5: On host app01 you need to know which package installed the file /usr/sbin/nginx, because a service is failing 
- LFCS-d1s5: The Debian-family host web02 has to take packages from the corporate mirror, and that mirror definition must b
- LFCS-d1s5: Before you change anything on host repo01, you must confirm what a repository is offering and whether the pack
- LFCS-d1s5: The security team has found that one internal repository on host mirror02 does not check the signature on its 
- LFCS-d1s5: The package database on host lab02 still says a package is installed, but its files are missing from the disk.
- LFCS-d1s6: The web server on host web03 is denied access to /srv/www/index.html even though the file mode looks correct, 
- LFCS-d1s6: On host apps02 a web container has to publish port 8080 on the host and forward the traffic to port 80 inside 
- LFCS-d1s6: The security desk wants a workload on host vm02 that has a kernel of its own and cannot reach the host kernel 
- LFCS-d1s6: A container on host ctr03 cannot read a host directory that was mounted into it, and the host is running SELin
- LFCS-d1s6: A daemonless container engine on host ops05 still holds a stopped container named api that you no longer need,
- LFCS-d1s6: On host sec01 the SELinux mode has been left permissive since an incident, and the auditor wants the policy en
- LFCS-d1s6: The task on host vm01 is to list the virtual machines that libvirt knows about, with the identifier and the cu
- LFCS-d2s1: The host edge02 has been given 192.0.2.77 with a /26 prefix, and you have to tell the network team how many ho
- LFCS-d2s1: A service on host net03 has to reach the network 198.51.100.0/24 through the router at 203.0.113.1, and the ro
- LFCS-d2s1: The IPv6 address on host v6-01 is fe80::a00:27ff:fe4e:66a1, and the operator cannot reach the neighbouring pri
- LFCS-d2s1: On host rtr02 you must confirm which interface and which next hop the kernel would use for a packet to 192.0.2
- LFCS-d2s1: The new server kit01 was given the address 172.20.5.4 with a /24 prefix, and the address came from a note that
- LFCS-d2s1: On host net07 the default route points at 203.0.113.1, but traffic for the office network 192.0.2.0/24 leaves 
- LFCS-d2s1: Two hosts on host net08 have to be reached over IPv6, and one of them answers only on its link-local address w
- LFCS-d2s1: The interface ens192 on host net09 has the address 203.0.113.5 with a /24 prefix and its traffic leaves the bu
- LFCS-d2s2: The interface ens192 on host office07 must carry a fixed address, a gateway and a name server, and it has to c
- LFCS-d2s2: On host office08 a new connection profile has been created, but the interface still has no address on it and n
- LFCS-d2s2: The machine host dual01 runs both NetworkManager and systemd-networkd, and the address on ens192 keeps disappe
- LFCS-d2s2: On host office09 you must confirm which device NetworkManager is currently managing and whether each connectio
- LFCS-d2s2: The task on host office10 is to add a second name server to the connection profile that already exists on the 
- LFCS-d2s2: On host office11 the resolver keeps asking a name server that the network team moved months ago and has now sw
- LFCS-d2s2: The task on host office12 is to keep the network settings on a machine that uses the systemd network daemon ra
- LFCS-d2s2: On host office13 a connection profile was created without autoconnect, so the interface stays down after every
- LFCS-d2s2: The task on host office14 is to give the machine a fixed address that comes back after every restart of the ma
- LFCS-d2s3: On host net11 a user cannot reach the file server by its name, but the address 192.0.2.20 answers a ping from 
- LFCS-d2s3: The client on host net12 has to reach 192.0.2.80 on port 443, and the task is to find out whether that port on
- LFCS-d2s3: On host net13 the name fileserver.internal resolves to the wrong address, and you need to see the full answer 
- LFCS-d2s3: Traffic from host net14 to the server at 198.51.100.5 leaves the building and never arrives at the far end. Th
- LFCS-d2s3: The support engineer on host net15 must confirm which program is holding port 8443 open, because the service b
- LFCS-d2s3: A service on host net16 answers on its address but not on its name, and the administrator wants to know whethe
- LFCS-d2s3: On host net17 the interface reports a carrier but the host still cannot reach anything at all, and the interfa
- LFCS-d2s3: The vendor for host net18 says the packets must not be fragmented, and the path to the customer crosses a link
- LFCS-d2s4: The clock on host time01 has drifted four seconds behind, and the daemon on the host is slowly correcting it w
- LFCS-d2s4: The organisation runs its own time servers, and the host time02 has to use those rather than the public ones t
- LFCS-d2s4: The support engineer on host time03 must confirm that the daemon is actually talking to a time server, and see
- LFCS-d2s4: The site has moved to a new region, and the host time04 must now show its time in the local zone of that regio
- LFCS-d2s4: The host time05 serves the time to the rest of the office, but the clients cannot reach it even though the dae
- LFCS-d2s4: After the last reboot the clock on host time06 shows the time the machine was powered off rather than the time
- LFCS-d2s4: The finance team on host time07 asks whether the clock of the machine agrees with the rest of the network, and
- LFCS-d2s4: The host time08 has to hand the time on to the other machines in the rack, and the clients must be able to que
- LFCS-d2s5: On host ssh01 the team wants key logins only, and the root account must be blocked from logging in over SSH at
- LFCS-d2s5: The operator on host ssh02 needs to log in with a key instead of a password, and the public half of that key h
- LFCS-d2s5: You have edited the SSH configuration on host ssh03, and the task says the change must be in force without dro
- LFCS-d2s5: The database on host ssh04 listens on 127.0.0.1 only, so nothing outside the server can reach it, and you need
- LFCS-d2s5: The audit on host ssh05 asks which file holds the public keys that are allowed to log in as the service accoun
- LFCS-d2s5: The host key of host ssh06 has changed since yesterday, and the client now warns about it every time somebody 
- LFCS-d2s5: On host ssh07 the team wants the server to listen on port 2222 instead of the usual 22, and the change has to 
- LFCS-d2s6: On host fw01 the gateway is the way in for the office network, and it has to accept SSH from there while dropp
- LFCS-d2s6: A web server at 192.0.2.10 inside the office has to be reachable on port 443 of the gateway at 203.0.113.1, an
- LFCS-d2s6: On host fw02 the rules look right and the firewall allows the traffic in, but the web server behind the gatewa
- LFCS-d2s6: A packet that reaches host fw03 is one that the machine is routing onwards to a network on the other side, not
- LFCS-d2s6: The rule set on host fw04 allows the SSH service, and the log shows that a connection is opened and then dropp
- LFCS-d2s6: The rules on host fw05 were added with the command and they are correct, but they are gone again after the mac
- LFCS-d2s6: The host fw06 has a server at 10.0.0.5 that clients on the internet must be able to reach on port 443, and the
- LFCS-d2s6: The site has moved its web server behind the gateway, and the clients now time out on port 443 while every oth
- LFCS-d2s6: On host fw07 the firewall has to let the office network reach the web server that sits on the gateway itself, 
- LFCS-d3s1: A new disk is attached to host storage01 and it must hold a system partition and a data partition, and the mac
- LFCS-d3s1: On host storage02 the second disk must hold a data partition that the colleagues on Windows and macOS have to 
- LFCS-d3s1: The report on host storage03 has to show every disk, every partition and the file system that sits on each one
- LFCS-d3s1: The task on host storage04 is to create two partitions on the new disk /dev/sdb and then put an ext4 file syst
- LFCS-d3s1: You have just written a new partition table on /dev/sdb and the kernel has not noticed it, so the new partitio
- LFCS-d3s1: The task on host storage05 is to record how many partitions an MBR table can hold and what the limit is on pri
- LFCS-d3s1: Two identical disks on host storage06 have been added and the task is to put them into one array that can lose
- LFCS-d3s1: On host storage07 the new disk has to carry two partitions, and each one has to hold a file system that the te
- LFCS-d3s2: The data disk on host data01 is going to be replaced next month, and the machine has to boot whether the disk 
- LFCS-d3s2: On host data02 a service is still writing to /mnt/backup, and you have to take the file system off before you 
- LFCS-d3s2: The task on host data03 is to check the mount table before the machine reboots on Friday evening, and to find 
- LFCS-d3s2: The home directories on host data04 live on a file server across the network, and the users should not pay for
- LFCS-d3s2: You are writing the mount table line for a new file system on host data05 and you want the kernel to check and
- LFCS-d3s2: The file system on host data06 has to be mounted read-only so that the monitoring tool cannot change anything 
- LFCS-d3s2: The mount table line for host data07 has to bring up a file system that lives on another machine, and the mach
- LFCS-d3s3: The host swap01 is short of memory and the team wants a four gigabyte swap file, and it has to still be in use
- LFCS-d3s3: The team on host swap02 thinks that adding more swap will make the application server faster, because the proc
- LFCS-d3s3: The file system on /dev/sdb1 was not unmounted cleanly after the power went, and the machine asks whether it s
- LFCS-d3s3: On host swap03 you must see what a repair of the file system on /dev/sdb1 would actually do, without changing 
- LFCS-d3s3: The file system on host swap04 is XFS and it is damaged after the machine was pulled out of the rack and moved
- LFCS-d3s3: The task on host swap05 is to find out whether the swap area on the host is in use at this moment and how much
- LFCS-d3s3: The auditor on host swap06 asks why the swap file on the host is readable by every account on the machine, and
- LFCS-d3s3: The swap area on host swap07 has to survive a restart of the machine, and the memory that the area holds must 
- LFCS-d3s4: The host lvm01 has a spare disk /dev/sdb1 and needs a twenty gigabyte logical volume inside a new volume group
- LFCS-d3s4: The volume group vg0 on host lvm02 has free extents and the file system on /dev/vg0/data has to be twenty giga
- LFCS-d3s4: The task on host lvm03 is to read back the storage arrangement and see how much space is left in each pool and
- LFCS-d3s4: A snapshot of the database volume on host lvm04 has to be the source of a consistent backup, and the database 
- LFCS-d3s4: The team on host lvm05 has taken a snapshot of a volume and then removed the original logical volume, and now 
- LFCS-d3s4: On host lvm06 the volume group vg0 has to take over the space on a second disk that has just been added to the
- LFCS-d3s4: On host lvm07 the file system on a logical volume is XFS and the volume has just been made larger, but the use
- LFCS-d3s4: The arrangement on host lvm08 has to be documented before a handover to another team, and the report has to sa
- LFCS-d3s4: The arrangement on host lvm09 has to be built from a new disk that has just been attached to the machine, and 
- LFCS-d3s5: The host raid01 has to keep working after two of the four disks in an array fail, and the team can afford to g
- LFCS-d3s5: The array on host raid02 was created with mdadm and the file system on it worked fine, but after a restart of 
- LFCS-d3s5: The client on host nfs01 has to mount a shared directory from the file server, and the machine must not hang a
- LFCS-d3s5: The server on host nfs02 has to share the directory /srv/reports with the other machines on the network, and t
- LFCS-d3s5: The team on host iscsi01 wants to use storage that lives in another rack as though it were a local disk, and t
- LFCS-d3s5: The four disks on host raid03 are to hold the database and the team wants the most usable space it can get whi
- LFCS-d3s5: On host nfs03 the clients have to reach a shared directory that lives on another machine on the network, and t
- LFCS-d4s1: A colleague on host shell01 needs to read the documentation for a tool whose name they cannot remember, but th
- LFCS-d4s1: On host shell02 a script calls a command that the shell reports it cannot find, although the package that prov
- LFCS-d4s1: The team on host shell03 wants the reference page for a command that has several numbered sections, and it nee
- LFCS-d4s1: On host shell04 a package installed its own documentation alongside the program, and the administrator wants t
- LFCS-d4s1: The script on host shell05 takes a file name and a count, and the task says the count has to be treated as a n
- LFCS-d4s1: On host shell06 the support engineer must show a colleague the exact path of the program that is called when t
- LFCS-d4s1: A colleague on host shell08 has to find a tool for a particular job and then read its documentation, and they 
- LFCS-d4s2: On host text01 the support engineer has to count the sshd processes that are running on the machine, and the c
- LFCS-d4s2: The report on host text02 has to list the ten paths that the web server has been asked for most often, and eac
- LFCS-d4s2: On host text03 a configuration file has to have the host name old-web01 replaced with new-web01 throughout it,
- LFCS-d4s2: The file hosts.txt on host text04 holds one host name per line, and the task is to find the lines that hold a 
- LFCS-d4s2: The task on host text06 is to see the result of a command on the screen and write exactly the same result into
- LFCS-d4s2: On host text07 the technician has a list of the addresses the firewall has blocked, and the task is to keep on
- LFCS-d4s3: On host files01 a report has to keep its old name for the audit trail and gain a second name that the scripts 
- LFCS-d4s3: On host files02 a script cannot read a file even though the mode on the file itself allows it to be read, and 
- LFCS-d4s3: The report on host files03 has to state the inode number and the link count of a file, and the technician need
- LFCS-d4s3: On host files04 the umask on the machine is 022 and a new directory has just been created by a script in the s
- LFCS-d4s3: The script on host files05 has to read from a device that produces nothing at all and throw away whatever is w
- LFCS-d4s3: On host files06 the ownership of a report has to move from the account that made it over to the audit account,
- LFCS-d4s3: On host files07 a symbolic link points at /etc/app/config.yml and the file it points to is then moved into a d
- LFCS-d4s3: The report on host files08 has to belong to the audit group, every member of that group has to be able to chan
- LFCS-d4s4: On host arc01 the directory /srv/app has to be packed into one compressed file, and when it is unpacked on ano
- LFCS-d4s4: The backup on host arc02 has to be checked before anybody trusts it, and exactly the same check has to be run 
- LFCS-d4s4: On host arc03 the image of a failing disk has to be taken before the disk is replaced and sent off site, and t
- LFCS-d4s4: On host arc05 the archives take too long to make because of the nightly job that builds them, and there is ple
- LFCS-d4s4: The team on host arc06 restores an archive on the test machine and finds that the files have landed in the wro
- LFCS-d4s4: The archive on host arc09 has to be packed and compressed in one step, and it has to be checked afterwards bef
- LFCS-d4s5: The administrator on host git01 has changed a configuration file in the repository and wants to see exactly wh
- LFCS-d4s5: The team on host git02 has a list of forty servers in a file and has to reload one service on each of them, an
- LFCS-d4s5: The configuration on host git03 has to be put under version control, and the first commit that is made has to 
- LFCS-d4s5: The change on host git04 was a mistake and has not been committed yet, and the administrator wants the file on
- LFCS-d4s5: On host git05 a change to the firewall rules has to be applied to twenty servers, and each of those servers ma
- LFCS-d4s5: The team on host git07 wants to apply a change to the hosts listed in a file, several at a time rather than on
- LFCS-d4s5: On host git08 a change has to be applied to a list of twenty servers, and the team wants exactly the same resu
- LFCS-d4s6: The machine on host mon01 has a processor that is only fifteen percent busy, but the users say it feels slow a
- LFCS-d4s6: The site on host mon02 has moved its database server and now the application server cannot reach it at all, an
- LFCS-d4s6: The certificate on host mon03 has to be checked against the private key that goes with it, and the technician 
- LFCS-d4s6: On host mon04 a web server has to serve the site to its visitors over an encrypted connection, and the visitor
- LFCS-d4s6: The disk on host mon05 is nearly full and the support engineer has to find out which directory on it is using 
- LFCS-d4s6: The manager on host mon06 wants the nginx server on the machine to serve the site from the application behind 
- LFCS-d5s1: The team on host users01 has to add an account for a contractor called ada, with the home directory at /home/a
- LFCS-d5s1: On host users02 the account ana already belongs to the developers group and now has to be given access to the 
- LFCS-d5s1: The account svc_backup on host users03 has to stop being able to log in interactively, and the account and eve
- LFCS-d5s1: On host users04 the auditor has to see the hashed password and the ageing rules for the account ana, and the f
- LFCS-d5s1: The password policy on host users05 says that a password has to be changed every ninety days, that the user is
- LFCS-d5s1: The report on host users06 has to say which supplementary groups the account ana belongs to, and the answer ha
- LFCS-d5s1: On host users07 the account named tom has to be given a home directory under /home/school and a group of its o
- LFCS-d5s1: On host users08 the account ana has to have the developers group as its primary group, the deployers group as 
- LFCS-d5s2: The account ana on host prof01 has to have the variable APP_HOME set to /opt/app every time she logs in to the
- LFCS-d5s2: On host prof02 the account svc_build has to be stopped from forking more than two hundred processes at a time,
- LFCS-d5s2: The security desk on host prof03 wants the operators to be able to restart the web server as root and to do no
- LFCS-d5s2: On host prof04 the rule in the sudo policy grants the deployers group the right to run a single command as roo
- LFCS-d5s2: The build script on host prof05 has to pick up the value of APP_HOME that the account has, and the script is r
- LFCS-d5s2: On host prof06 the account svc_report is taking more file descriptors than it should, and the limit on the num
- LFCS-d5s2: The audit on host prof07 found that an operator can run any command as root because a rule grants the whole gr
- LFCS-d5s2: On host prof08 the account svc_build has to be limited to two hundred processes and to a thousand open files, 
- LFCS-d5s3: On host acl01 the report /srv/reports/q3.csv has to be readable by the account ana as well as by the owner of 
- LFCS-d5s3: The entry that was added to the file on host acl02 is not giving the rights that it appears to give on the lis
- LFCS-d5s3: On host acl03 the shared directory /srv/finance has to give the finance group write access, and every file tha
- LFCS-d5s3: The file on host acl04 has an access list on it, and the operator wants to see every entry that is on the file
- LFCS-d5s3: On host acl05 the entry that gave the account ana read access to a report has to be taken away again, and noth
- LFCS-d5s3: The group on host acl06 shares a directory through a named group entry on it, and one member of that group sti
- LFCS-d5s3: On host acl07 the directory has to be readable and writable by the finance group, and the files created in it 
- LFCS-d5s4: On host dir01 the accounts have to come from the directory server rather than from the local files, and the ch
- LFCS-d5s4: The administrator on host dir02 has changed the client configuration for the directory and the machine still u
- LFCS-d5s4: The team on host dir03 has to check that a particular account really exists in the directory server and that i
- LFCS-d5s4: On host dir04 the directory server refuses to answer an anonymous search and the administrator has to bind wit
- LFCS-d5s4: The accounts on host dir05 now come from the directory server, and the users can log in but find that their ho
- LFCS-d5s4: On host dir06 the accounts are in the directory but the old copies are still in the local passwd file, and the
- LFCS-d5s4: On host dir07 the accounts are to come from the directory server, and the local machine still has to create th

## What to hand back

The JSON object, exactly as specified above, with 40 questions in
it. Nothing else except the two short lines of self-check at the end.
