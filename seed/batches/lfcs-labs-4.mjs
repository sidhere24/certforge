// Lab batch for LFCS: 3.4 LVM, 3.5 RAID and NFS, 4.1 shell and documentation,
// 4.2 text filters, 4.3 files, links and permissions.
//
// Commands are the lesson's own forms; transcripts are representative of a
// Linux host. Silent commands are noted with what changed.
export const LABS = {
  "LFCS-d3s4": {
    "title": "Lab: 3.4 LVM: physical volumes, groups and logical volumes",
    "shell_type": "bash · Linux",
    "arch_flow": ["Create the PV", "Create the VG", "Create the LV", "Read the layers"],
    "code": `# 1. Build the stack: physical volume, volume group, logical volume
pvcreate /dev/sdb1
vgcreate vg0 /dev/sdb1
lvcreate -L 20G -n data vg0

# 2. Put a file system on the logical volume
mkfs.ext4 /dev/vg0/data

# 3. Read the three layers back
pvs
lvs`,
    "output": `  Physical volume "/dev/sdb1" successfully created.

  Volume group "vg0" successfully created

  Logical volume "data" created.

mke2fs 1.47.0 (5-Feb-2023)
Creating filesystem with 5242880 4k blocks and 1310720 inodes
Filesystem UUID: 8c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f
Allocating group tables: done
Writing inode tables: done
Creating journal (32768 blocks): done
Writing superblocks and filesystem accounting information: done

  PV         VG  Fmt  Attr PSize   PFree
  /dev/sdb1  vg0 lvm2 a--  <20.00g    0

  LV   VG  Attr       LSize  Pool Origin Data%  Meta%  Move Log Cpy%Sync Convert
  data vg0 -wi-ao---- 20.00g`,
  },
  "LFCS-d3s5": {
    "title": "Lab: 3.5 RAID, remote filesystems and network block devices",
    "shell_type": "bash · Linux",
    "arch_flow": ["Assemble the array", "Record the array", "Export the share", "Mount it remotely"],
    "code": `# 1. Assemble a RAID 5 array from three disks
mdadm --create /dev/md0 --level=5 --raid-devices=3 /dev/sdb1 /dev/sdc1 /dev/sdd1

# 2. Record the array in the config the initramfs reads
mdadm --detail --scan > /etc/mdadm/mdadm.conf

# 3. Export a directory and mount it from the file server
exportfs -o rw,sync /srv/share
mount -t nfs fileserver:/srv/share /mnt/share`,
    "output": `mdadm: Defaulting to version 1.2 metadata
mdadm: array /dev/md0 started.

(no output - the ARRAY line is written to /etc/mdadm/mdadm.conf)

(no output - /srv/share is exported read-write to the network)

(no output - fileserver:/srv/share is mounted on /mnt/share)`,
  },
  "LFCS-d4s1": {
    "title": "Lab: 4.1 The shell, the command line and the system documentation",
    "shell_type": "bash · Linux",
    "arch_flow": ["Search descriptions", "Locate ls", "Search by keyword", "Read package docs"],
    "code": `# 1. Search the man page descriptions
apropos list directories

# 2. Where does ls come from?
type -a ls
which ls

# 3. Search the manual pages by keyword
man -k 'pattern'

# 4. The documentation a package ships
ls /usr/share/doc/nginx`,
    "output": `ls (1)               - list directory contents
dir (1)              - list directory contents
vdir (1)             - list directory contents
tree (1)             - list contents of directories in a tree-like format

ls is aliased to 'ls --color=auto'
ls is /usr/bin/ls
ls is /bin/ls

/usr/bin/ls

pattern (7)          - bash built-in commands, see bash(1)
Pattern (3pm)        - A base class for Perl patterns
glob (3)             - globbing pathnames
fnmatch (3)          - match filename or pathname patterns

README.Debian  changelog.Debian.gz  copyright  html  modules-available.d`,
  },
  "LFCS-d4s2": {
    "title": "Lab: 4.2 Text filters, pipelines and regular expressions",
    "shell_type": "bash · Linux",
    "arch_flow": ["Count processes", "Rank 404s", "Rewrite a file", "Match with a regex"],
    "code": `# 1. Count the sshd processes without counting grep itself
ps -ef | grep sshd | grep -v grep | wc -l

# 2. The most requested URLs that returned 404
grep ' 404 ' /var/log/nginx/access.log | cut -d'"' -f2 | sort | uniq -c | sort -rn | head

# 3. Rewrite a host name everywhere in a file
sed 's/old-host/new-host/g' /etc/app.conf > /etc/app.conf.new

# 4. Only lines that start with web or db and end in a number
grep -E '^(web|db)[0-9]+$' hosts.txt`,
    "output": `3

   42 GET /missing.png
   17 GET /favicon.ico
    6 GET /old/page

(no output - the rewritten file is /etc/app.conf.new)

web01
web02
db1`,
  },
  "LFCS-d4s3": {
    "title": "Lab: 4.3 Files, links, permissions and the special files",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the metadata", "Make a hard link", "Make a symlink", "Set mode and owner"],
    "code": `# 1. The metadata of a file
stat /etc/passwd

# 2. A hard link and a symbolic link
ln /var/log/app.log /var/log/app.log.1
ln -s /data/current /srv/live

# 3. Change the mode and the owner
chmod 640 /srv/reports/report.csv
chown ana:audit /srv/reports/report.csv

# 4. What a new file would get
umask`,
    "output": `  File: /etc/passwd
  Size: 2754      	Blocks: 8          IO Block: 4096   regular file
Device: 8,1	Inode: 1835009     Links: 1
Access: (0644/-rw-r--r--)  Uid: (    0/    root)   Gid: (    0/    root)
Access: 2026-12-07 08:57:11.000000000 +0000
Modify: 2026-11-28 14:02:45.000000000 +0000
Change: 2026-11-28 14:02:45.000000000 +0000
 Birth: 2026-06-14 10:11:02.000000000 +0000

(no output - app.log.1 is a second name for the same inode)

(no output - /srv/live points at /data/current)

(no output - report.csv is now rw-r-----)

(no output - report.csv is now owned by ana:audit)

0022`,
  },
};
