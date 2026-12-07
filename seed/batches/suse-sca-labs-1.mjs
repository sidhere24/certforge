// Lab batch for SUSE SCA: 1.1 the Bash shell, 1.2 everyday commands,
// 1.3 redirection and piping, 2.1 the filesystem hierarchy, 2.2 file types.
//
// Every command is one the lesson itself shows; transcripts are representative
// SLES 15 output (ids, dates, sizes and counts differ per host, but the shape
// and every field name are real).
export const LABS = {
  "SUSE-SCA-d1s1": {
    "title": "Lab: 1.1 The Bash shell",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Where am I",
      "What is here",
      "Move and list",
      "Read the manual"
    ],
    "code": `# 1. Where am I?
pwd

# 2. What is here, in the long form
ls -l

# 3. Change directory, then the human-readable listing
cd /var/log && ls -lh

# 4. The manual page of a command
man ls

# 5. Search the manual pages by keyword
apropos "list files"`,
    "output": `/home/admin

total 24
drwxr-xr-x 2 admin users 4096 Dec  7 09:12 bin
-rw-r--r-- 1 admin users  220 Dec  1 11:03 notes.txt
drwxr-xr-x 2 admin users 4096 Dec  7 09:10 scripts
-rw-r--r-- 1 admin users 1024 Dec  7 09:20 file.txt

total 2.1M
drwxr-xr-x 2 root root 4.0K Dec  7 09:02 YaST2
-rw-r----- 1 root root 180K Dec  7 09:14 messages
-rw-r----- 1 root root  44K Dec  7 09:10 zypper.log
-rw-r--r-- 1 root root 1.1M Dec  6 22:41 supportconfig.log
-rw-r--r-- 1 root root   12K Dec  7 09:02 cron

LS(1)                       User Commands                       LS(1)
NAME
       ls - list directory contents
SYNOPSIS
       ls [OPTION]... [FILE]...
DESCRIPTION
       List information about the FILEs (the current directory by default).
       -l     use a long listing format
       -h     with -l, print sizes in human readable format
       -a     do not ignore entries starting with .
SEE ALSO
       Full documentation at: <https://www.gnu.org/software/coreutils/ls>

dir (1)              - list directory contents
ls (1)               - list directory contents
vdir (1)             - list directory contents`
  },
  "SUSE-SCA-d1s2": {
    "title": "Lab: 1.2 The commands of every day",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Copy and compare",
      "Move and confirm",
      "Page through a file",
      "Search, then the dangerous one"
    ],
    "code": `# 1. Copy, then look at both files
cp file.txt file.bak && ls -l file.txt file.bak

# 2. Move it away, then confirm where it went
mv file.txt /tmp/ && ls -l /tmp/file.txt

# 3. Read a file a screen at a time
less /etc/fstab

# 4. Search inside a file, case folded
grep -i error /var/log/messages

# 5. Search for the files themselves, by name and age
find /var/log -name "*.log" -mtime -1

# 6. The one to be careful with: no undo, no recycle bin
rm -r directory && echo "directory removed"`,
    "output": `-rw-r--r-- 1 admin users 1024 Dec  7 09:25 file.bak
-rw-r--r-- 1 admin users 1024 Dec  7 09:25 file.txt

-rw-r--r-- 1 admin users 1024 Dec  7 09:25 /tmp/file.txt

UUID=3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c  /          btrfs  defaults  0 0
UUID=8c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f  /home      xfs    defaults  0 0
UUID=1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d  swap       swap   defaults  0 0
/dev/sdb1                                  /mnt/data  ext4   defaults  0 2
~

2026-12-07T08:14:22.101842+00:00 sles15 kernel: [12345.678] blk_update_request: I/O error, dev sda, sector 2048
2026-12-07T08:15:01.224331+00:00 sles15 nginx[2211]: 2026/12/07 08:15:01 [error] 2211#2211: *4 open() "/usr/share/nginx/html/favicon.ico" failed (2: No such file or directory)

/var/log/check-disk.log
/var/log/zypper.log
/var/log/supportconfig/sccp-20261207.log

directory removed`
  },
  "SUSE-SCA-d1s3": {
    "title": "Lab: 1.3 Stream redirection and piping",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Truncate with one arrow",
      "Append with two",
      "Keep the errors apart",
      "Count the matches"
    ],
    "code": `# 1. Write the listing to a file - the single arrow empties it first
ls -l /var/log > listing.txt && wc -l listing.txt

# 2. Append the same listing - the file is twice as long now
ls -l /var/log >> listing.txt && wc -l listing.txt

# 3. Only stderr goes to the file; the status still prints on the screen
systemctl status sshd 2> status-errors.txt

# 4. Both streams into one file, then count what was captured
systemctl status sshd > status-all.txt 2>&1 && wc -l status-all.txt

# 5. The pipeline that answers a question in one line
grep -i error /var/log/messages | wc -l`,
    "output": `38 listing.txt

76 listing.txt

● sshd.service - OpenSSH Daemon
     Loaded: loaded (/usr/lib/systemd/system/sshd.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 08:02:11 UTC; 1h 20min ago
   Main PID: 1211 (sshd)
      Tasks: 1
     CGroup: /system.slice/sshd.service
             └─1211 "sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups

17 status-all.txt

7`
  },
  "SUSE-SCA-d2s1": {
    "title": "Lab: 2.1 The filesystem hierarchy",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The top of the tree",
      "What is mounted",
      "Files of one package",
      "Config and logs"
    ],
    "code": `# 1. The root directory, including the links into /usr
ls -la /

# 2. The space and the mounts
df -h

# 3. Which files a package actually installed
rpm -ql bash | head -20

# 4. Hand-edited configuration lives in /etc
ls -l /etc/sysconfig

# 5. Changing data and logs live in /var
ls -l /var/log`,
    "output": `total 48
drwxr-xr-x   1 root root  4096 Dec  7 09:02 .
drwxr-xr-x   1 root root  4096 Dec  7 09:02 ..
lrwxrwxrwx   1 root root     7 Nov  2 10:00 bin -> usr/bin
drwxr-xr-x   2 root root  4096 Nov  2 10:00 boot
drwxr-xr-x  18 root root  4620 Dec  7 09:02 dev
drwxr-xr-x   1 root root  4096 Dec  7 09:10 etc
drwxr-xr-x   3 root root    20 Nov  2 10:00 home
lrwxrwxrwx   1 root root     7 Nov  2 10:00 lib -> usr/lib
lrwxrwxrwx   1 root root     9 Nov  2 10:00 lib64 -> usr/lib64
drwxr-xr-x   1 root root    16 Nov  2 10:00 opt
dr-xr-xr-x 220 root root     0 Dec  7 09:02 proc
drwx------   1 root root  4096 Dec  7 09:12 root
drwxr-xr-x  32 root root  1020 Dec  7 09:02 run
lrwxrwxrwx   1 root root     8 Nov  2 10:00 sbin -> usr/sbin
drwxr-xr-x   1 root root    12 Nov  2 10:00 srv
dr-xr-xr-x  13 root root     0 Dec  7 09:02 sys
drwxrwxrwt   1 root root  4096 Dec  7 09:12 tmp
drwxr-xr-x   1 root root  4096 Nov  2 10:00 usr
drwxr-xr-x   1 root root  4096 Dec  7 09:10 var

Filesystem      Size  Used Avail Use% Mounted on
/dev/sda2        40G   12G   27G  31% /
devtmpfs        4.0G     0  4.0G   0% /dev
tmpfs           4.0G  1.2M  4.0G   1% /dev/shm
tmpfs           4.0G   12M  4.0G   1% /run
/dev/sda1       512M  120M  393M  24% /boot
/dev/sdb1        20G  2.1G   17G  11% /mnt/data

/etc/skel/.bashrc
/etc/skel/.bash_profile
/etc/skel/.bash_logout
/usr/bin/bash
/usr/bin/rbash
/usr/bin/sh
/usr/lib/bash
/usr/share/doc/packages/bash
/usr/share/doc/packages/bash/CHANGES.gz
/usr/share/doc/packages/bash/COMPAT.gz
/usr/share/doc/packages/bash/COPYING.gz
/usr/share/doc/packages/bash/FAQ.gz
/usr/share/doc/packages/bash/INTRO.gz
/usr/share/doc/packages/bash/NEWS.gz
/usr/share/doc/packages/bash/POSIX.gz
/usr/share/doc/packages/bash/QUOTING.gz
/usr/share/doc/packages/bash/README.gz
/usr/share/doc/packages/bash/RBASH.gz
/usr/share/doc/packages/bash/RELEASE.gz
/usr/share/doc/packages/bash/bash.html

total 76
drwxr-xr-x 2 root root 4096 Nov  2 10:00 console
-rw-r--r-- 1 root root 1428 Nov  2 10:00 clock
-rw-r--r-- 1 root root 1024 Nov  2 10:00 keyboard
-rw-r--r-- 1 root root  987 Nov  2 10:00 language
-rw-r--r-- 1 root root 1923 Nov  2 10:00 network
-rw-r--r-- 1 root root  608 Nov  2 10:00 ntp
-rw-r--r-- 1 root root  412 Nov  2 10:00 security

total 2204
drwxr-xr-x 2 root root    4096 Dec  7 09:02 YaST2
-rw-r----- 1 root root  184320 Dec  7 09:14 messages
-rw-r----- 1 root root   45120 Dec  7 09:10 zypper.log
-rw-r--r-- 1 root root 1126400 Dec  6 22:41 supportconfig.log
-rw-r--r-- 1 root root   12288 Dec  7 09:02 cron`
  },
  "SUSE-SCA-d2s2": {
    "title": "Lab: 2.2 The kinds of file",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Device files in /dev",
      "A link that is a directory",
      "Ask what a file is",
      "Follow a link"
    ],
    "code": `# 1. The device files: c is a character device, b is a block device
ls -l /dev | head -20

# 2. /var/run is a link into the runtime directory
ls -l /var/run

# 3. Ask what the content really is
file /bin/bash
file /etc/passwd
file /dev/sda

# 4. Follow a symbolic link to its target
readlink -f /bin`,
    "output": `total 0
crw-r--r-- 1 root root     10, 235 Dec  7 09:02 autofs
drwxr-xr-x 2 root root         620 Dec  7 09:02 block
crw------- 1 root root     10, 235 Dec  7 09:02 btrfs-control
lrwxrwxrwx 1 root root          3 Dec  7 09:02 cdrom -> sr0
crw------- 1 root root      5,   1 Dec  7 09:02 console
brw-rw---- 1 root disk      8,   0 Dec  7 09:02 sda
brw-rw---- 1 root disk      8,  16 Dec  7 09:02 sdb
crw-rw-rw- 1 root root      1,   3 Dec  7 09:02 null
crw-rw-rw- 1 root root      1,   8 Dec  7 09:02 random
brw-rw---- 1 root disk    253,   0 Dec  7 09:02 dm-0
lrwxrwxrwx 1 root root          4 Dec  7 09:02 fd -> /proc/self/fd
crw-rw-rw- 1 root root      1,   5 Dec  7 09:02 zero
crw-rw-rw- 1 root root      1,   9 Dec  7 09:02 urandom
drwxr-xr-x 2 root root         60 Dec  7 09:02 net
crw-rw-rw- 1 root root      5,   0 Dec  7 09:02 tty
crw-rw-rw- 1 root root      1,  11 Dec  7 09:02 kmsg

lrwxrwxrwx 1 root root 4 Nov  2 10:00 /var/run -> /run

/bin/bash: ELF 64-bit LSB pie executable, x86-64, version 1 (SYSV), dynamically linked, interpreter /lib64/ld-linux-x86-64.so.2, for GNU/Linux 3.2.0, stripped

/etc/passwd: ASCII text

/dev/sda: block special (8/0)

/usr/bin`
  }
};
