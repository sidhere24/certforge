// Lab batch for SUSE SCA: 2.3 finding and reading, 4.1 account files,
// 4.2 creating accounts, 5.1 the permission sets.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (ids, hashes, dates and sizes differ per host).
export const LABS = {
  "SUSE-SCA-d2s3": {
    "title": "Lab: 2.3 Finding things and reading them",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Navigate and come back",
      "Find by name and age",
      "Find by type",
      "Read without changing"
    ],
    "code": `# 1. Move around: into a directory, up, back, and where am I
cd /var/log && cd .. && cd - && pwd

# 2. Find files by name and how recently they changed
find /var/log -name "*.log" -mtime -1

# 3. Find directories by name, from the root down
find / -type d -name "systemd"

# 4. The beginning of a file
head -20 /etc/passwd

# 5. The whole file, a screen at a time
less /etc/fstab

# 6. The metadata: size, owner and the three timestamps
stat /etc/passwd`,
    "output": `/var/log
/var/log

/var/log/check-disk.log
/var/log/zypper.log
/var/log/supportconfig/sccp-20261207.log

find: '/root': Permission denied
/usr/lib/systemd
/etc/systemd
/run/systemd
/var/lib/systemd

root:x:0:0:root:/root:/bin/bash
bin:x:1:1:bin:/bin:/usr/sbin/nologin
daemon:x:2:2:daemon:/sbin:/usr/sbin/nologin
lp:x:4:7:lp:/var/spool/lpd:/usr/sbin/nologin
mail:x:8:12:mail:/var/spool/mail:/usr/sbin/nologin
news:x:9:13:news:/var/spool/news:/usr/sbin/nologin
uucp:x:10:14:uucp:/var/spool/uucp:/usr/sbin/nologin
games:x:12:100:games:/usr/games:/usr/sbin/nologin
man:x:13:15:man:/var/cache/man:/usr/sbin/nologin
wwwrun:x:30:8:WWW daemon apache:/var/lib/wwwrun:/usr/sbin/nologin
ftp:x:40:49:FTP account:/srv/ftp:/usr/sbin/nologin
nobody:x:65534:65533:nobody:/var/lib/nobody:/usr/sbin/nologin
chrony:x:100:102::/var/lib/chrony:/usr/sbin/nologin
sshd:x:101:104:SSH daemon:/var/lib/sshd:/usr/sbin/nologin
messagebus:x:102:106:User for D-Bus:/run/dbus:/usr/sbin/nologin
polkitd:x:103:107:User for polkitd:/var/lib/polkit:/usr/sbin/nologin
admin:x:1000:100:Administrator:/home/admin:/bin/bash
alice:x:1001:1001:Alice Smith:/home/alice:/bin/bash
bob:x:1002:1002:Bob Jones:/home/bob:/bin/bash
postfix:x:104:110:Postfix daemon:/var/spool/postfix:/usr/sbin/nologin

UUID=3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c  /          btrfs  defaults  0 0
UUID=8c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f  /home      xfs    defaults  0 0
UUID=1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d  swap       swap   defaults  0 0
/dev/sdb1                                  /mnt/data  ext4   defaults  0 2
~

  File: /etc/passwd
  Size: 2846      	Blocks: 8          IO Block: 4096   regular file
Device: 0,34	Inode: 1048        Links: 1
Access: (0644/-rw-r--r--)  Uid: (    0/    root)   Gid: (    0/    root)
Access: 2026-12-07 09:12:01.123456789 +0000
Modify: 2026-12-07 09:10:44.987654321 +0000
Change: 2026-12-07 09:10:44.987654321 +0000
 Birth: 2026-11-02 10:00:00.000000000 +0000`
  },
  "SUSE-SCA-d4s1": {
    "title": "Lab: 4.1 The account and group files",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The passwd row",
      "The shadow row",
      "Group membership",
      "The resolved identity"
    ],
    "code": `# 1. The account row every program reads
grep alice /etc/passwd

# 2. The password hash, readable by root only
sudo grep alice /etc/shadow

# 3. A group and its members
getent group wheel

# 4. The ids of one account, and every group it is in
id alice
groups alice

# 5. The same row, through the name service
getent passwd alice`,
    "output": `alice:x:1001:1001:Alice Smith:/home/alice:/bin/bash

alice:$6$Qm7Vx2Ld$5rP0nJ8kH4gF2dS6aQ9wE1tY3uI7oB5vC:19528:0:99999:7:::

wheel:x:10:alice,bob

uid=1001(alice) gid=1001(alice) groups=1001(alice),10(wheel),1002(payments),1003(reporting)

alice : alice wheel payments reporting

alice:x:1001:1001:Alice Smith:/home/alice:/bin/bash`
  },
  "SUSE-SCA-d4s2": {
    "title": "Lab: 4.2 Creating and changing accounts",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Create with a home and groups",
      "Set the password",
      "Add a supplementary group",
      "Read the result back"
    ],
    "code": `# 1. Create the account with a home, a login shell and two groups
sudo useradd -m -s /bin/bash -G wheel,payments alice && getent passwd alice

# 2. Give it a password
sudo passwd alice

# 3. Add one more group - the a keeps the ones it has
sudo usermod -aG reporting alice && groups alice

# 4. The ids and every group of the account
id alice`,
    "output": `alice:x:1001:1001::/home/alice:/bin/bash

New password:
Retype new password:
passwd: password updated successfully

alice : alice wheel payments reporting

uid=1001(alice) gid=1001(alice) groups=1001(alice),10(wheel),1002(payments),1003(reporting)`
  },
  "SUSE-SCA-d5s1": {
    "title": "Lab: 5.1 The three sets of permissions",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Read the mode",
      "Set it numerically",
      "Add and remove symbolically",
      "Change the owner"
    ],
    "code": `# 1. Read the mode: owner, group, other
ls -l report.txt

# 2. Set it numerically: 6 for the owner, 4 for the group, 0 for the others
chmod 640 report.txt && ls -l report.txt

# 3. Symbolically: add execute for the owner, take everything from the rest
chmod u+x,go-rwx script.sh && ls -l script.sh

# 4. Change the owner and the group
chown alice:payments report.txt && ls -l report.txt

# 5. Recursive with the capital X: execute only where it is a directory
chmod -R u=rwX,go=rX directory && ls -ld directory`,
    "output": `-rw-r--r-- 1 admin users 4096 Jan  9 10:22 report.txt

-rw-r----- 1 admin users 4096 Jan  9 10:22 report.txt

-rwx------ 1 admin users 512 Jan  9 10:24 script.sh

-rw-r----- 1 alice payments 4096 Jan  9 10:22 report.txt

drwxr-xr-x 4 alice payments 4096 Jan  9 10:30 directory`
  }
};
