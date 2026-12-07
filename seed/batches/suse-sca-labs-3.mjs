// Lab batch for SUSE SCA: 5.2 special modes and umask, 5.3 ACLs,
// 6.1 seeing processes, 6.2 signals, 6.3 priority and background jobs.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (ids, dates and sizes differ per host).
export const LABS = {
  "SUSE-SCA-d5s2": {
    "title": "Lab: 5.2 Special modes and the umask",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Setuid on a program",
      "Setgid on a directory",
      "Sticky on a shared directory",
      "The umask decides new files"
    ],
    "code": `# 1. Setuid: the program runs with the owner of the file
chmod u+s /usr/bin/passthrough && ls -l /usr/bin/passthrough

# 2. Setgid on a directory: new files inherit its group
chmod g+s shared-directory && ls -ld shared-directory

# 3. Sticky on a shared directory: only the owner can delete a file
chmod +t /shared-directory && ls -ld /shared-directory

# 4. What the umask is now
umask

# 5. A tighter umask, then the file it produces
umask 077 && touch secret.txt && ls -l secret.txt`,
    "output": `-rwsr-xr-x 1 root root 15032 Jan  9 10:02 /usr/bin/passthrough

drwxr-sr-x 2 alice payments 4096 Jan  9 10:05 shared-directory

drwxrwxrwt 3 root root 4096 Jan  9 10:06 /shared-directory

0022

-rw------- 1 admin users 0 Dec  7 09:31 secret.txt`
  },
  "SUSE-SCA-d5s3": {
    "title": "Lab: 5.3 Extended access control lists",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Read the ACL",
      "Grant one user",
      "Read it back",
      "A default ACL for a directory"
    ],
    "code": `# 1. The ACL of a file - the mode shown as the three base entries
getfacl report.txt

# 2. Grant bob read access without touching the group or the others
setfacl -m u:bob:r-- report.txt && getfacl report.txt

# 3. A default ACL: everything created below inherits it
setfacl -m d:u:bob:r-- shared-directory && getfacl shared-directory`,
    "output": `# file: report.txt
# owner: alice
# group: payments
user::rw-
group::r--
other::r--

# file: report.txt
# owner: alice
# group: payments
user::rw-
user:bob:r--
group::r--
mask::r--
other::r--

# file: shared-directory
# owner: alice
# group: payments
user::rwx
group::r-x
other::r-x
default:user::rwx
default:user:bob:r--
default:group::r-x
default:mask::r-x
default:other::r-x`
  },
  "SUSE-SCA-d6s1": {
    "title": "Lab: 6.1 Seeing the processes",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The process table",
      "The other column set",
      "Who listens on what",
      "One process in /proc"
    ],
    "code": `# 1. Every process, with the user and the resource use
ps aux

# 2. The same table in the other column set, with the parent
ps -ef

# 3. The listening sockets and the process that holds each
ss -tulpn

# 4. The open file descriptors of one process
ls -l /proc/1234/fd

# 5. Its command line, with the NUL bytes turned into spaces
cat /proc/1234/cmdline | tr '\\0' ' '`,
    "output": `USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND
root         1  0.0  0.1 168400 12012 ?        Ss   08:02   0:02 /usr/lib/systemd/systemd --switched-root --system --deserialize 32
root       812  0.1  0.3 342112 28104 ?        Ss   08:02   0:05 /usr/sbin/sshd -D
wwwrun    2211  0.0  0.2 188472 19012 ?        S    08:10   0:00 nginx: worker process
alice     2418  0.0  0.1  14836  5240 pts/0    Ss   09:20   0:00 -bash
admin     1234  0.0  0.1  22104  8704 pts/0    S    09:24   0:00 python3 /usr/local/bin/report-worker.py

UID        PID  PPID  C STIME TTY          TIME CMD
root         1     0  0 08:02 ?        00:00:02 /usr/lib/systemd/systemd --switched-root --system --deserialize 32
root       812     1  0 08:02 ?        00:00:05 /usr/sbin/sshd -D
wwwrun    2211     1  0 08:10 ?        00:00:00 nginx: worker process
alice     2418  2405  0 09:20 pts/0    00:00:00 -bash
admin     1234  2418  0 09:24 pts/0    00:00:00 python3 /usr/local/bin/report-worker.py

Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process
udp   UNCONN 0      0          0.0.0.0:68        0.0.0.0:*    users:(("wickedd-dhcp4",pid=901,fd=9))
tcp   LISTEN 0      128        0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=812,fd=3))
tcp   LISTEN 0      511        0.0.0.0:80        0.0.0.0:*    users:(("nginx",pid=2211,fd=6))
tcp   LISTEN 0      128           [::]:22           [::]:*    users:(("sshd",pid=812,fd=4))

total 0
lrwx------ 1 admin users 64 Dec  7 09:32 0 -> /dev/pts/0
lrwx------ 1 admin users 64 Dec  7 09:32 1 -> /dev/pts/0
lrwx------ 1 admin users 64 Dec  7 09:32 2 -> /dev/pts/0
lr-x------ 1 admin users 64 Dec  7 09:32 3 -> /var/log/report.log

/usr/bin/python3 /usr/local/bin/report-worker.py --queue nightly `
  },
  "SUSE-SCA-d6s2": {
    "title": "Lab: 6.2 Signals and stopping a process",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Start a long job",
      "Ask with TERM",
      "Insist with KILL",
      "Reload a daemon with HUP"
    ],
    "code": `# 1. A long running job in the background
sleep 300 &

# 2. The polite signal, then the shell reports the job
kill -TERM 2612 && sleep 1

# 3. Another one, this time the signal it cannot catch
sleep 600 &

# 4. SIGKILL: no cleanup, no chance to finish
kill -9 2620 && sleep 1

# 5. The hangup asks a daemon to reread its configuration
kill -HUP $(pidof sshd) && echo "sshd reloaded"`,
    "output": `[1] 2612

[1]+  Terminated              sleep 300

[2] 2620

[2]+  Killed                  sleep 300

sshd reloaded`
  },
  "SUSE-SCA-d6s3": {
    "title": "Lab: 6.3 Priority and background processes",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Start at a lower priority",
      "Change it while it runs",
      "Background with nohup",
      "List, bg, fg"
    ],
    "code": `# 1. A backup at a lower priority, then its result
nice -n 10 tar -czf backup.tgz /var/log && ls -lh backup.tgz

# 2. Change the priority of a running process
renice -n 15 -p 1234

# 3. A job that survives the logout, with its output kept
nohup ./long-report.sh > report.log 2>&1 &

# 4. The jobs of this shell
jobs

# 5. Resume it in the background
bg %1

# 6. Bring it back to the foreground
fg %1`,
    "output": `-rw-r--r-- 1 admin users 1.4M Dec  7 09:40 backup.tgz

1234 (process ID) old priority 0, new priority 15

[1] 2712

[1]+  Running                 nohup ./long-report.sh > report.log 2>&1 &

[1]+ nohup ./long-report.sh > report.log 2>&1 &

nohup ./long-report.sh > report.log 2>&1`
  }
};
