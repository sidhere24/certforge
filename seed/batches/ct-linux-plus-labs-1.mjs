// Lab batch 1 for CompTIA Linux+ (XK0-006): 1.1 boot, kernel and filesystem
// basics, 1.2 device and LVM management, 1.3 networking/backups/virtualization,
// 2.1 files, directories and links, 2.2 accounts and process control.
//
// Every command is one the lesson itself teaches (its content, its tasks or a
// worked answer); the transcripts are representative output from a typical
// Linux host, not copied from one machine.
export const LABS = {
  "CT-LINUX-PLUS-d1s1": {
    "title": "Lab: 1.1 Linux Basics: Boot Process, Kernel, Filesystems, and Architectures",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Read the architecture and kernel release",
      "List the loaded kernel modules",
      "Find the root filesystem and its fstab entry",
      "Check which units failed to start"
    ],
    "code": `# 1. Architecture and running kernel release
uname -m
uname -r

# 2. The kernel modules currently loaded
lsmod

# 3. The root filesystem, then the entry that mounts it at boot
findmnt /
cat /etc/fstab

# 4. Units that failed during this boot
systemctl --failed`,
    "output": `x86_64

6.8.0-45-generic

Module                  Size  Used by
nf_tables             376832  2
overlay               212992  0
loop                   36864  0
ext4                 1146880  2
xfs                  2211840  0
btrfs               2146304  0

TARGET SOURCE    FSTYPE OPTIONS
/      /dev/sda2 ext4   rw,relatime

# /etc/fstab: static file system information.
UUID=6f3a1c2e-8b4d-4a1e-9c7f-2d5b8e0a1f3c /     ext4 errors=remount-ro 0 1
UUID=9b2d4e6f-1c8a-4e2b-8d5f-0a3c7e9b2d14 /boot ext4 defaults           0 2
UUID=1a2b3c4d-5e6f-4a7b-8c9d-0e1f2a3b4c5d none  swap sw                 0 0

  UNIT LOAD ACTIVE SUB DESCRIPTION
0 loaded units listed.`
  },
  "CT-LINUX-PLUS-d1s2": {
    "title": "Lab: 1.2 Device, Storage, and Mount Management",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Inspect the block devices",
      "Mark the partition as a physical volume",
      "Build the volume group and logical volume",
      "Extend the volume and grow the filesystem"
    ],
    "code": `# 1. What the kernel sees
lsblk

# 2. A spare partition becomes an LVM physical volume
pvcreate /dev/sdb1

# 3. Pool it into a volume group, then cut a logical volume from it
vgcreate vg0 /dev/sdb1
lvcreate -n lv_data -L 20G vg0

# 4. Add 5 GB and grow the mounted XFS filesystem online
lvextend -L +5G /dev/vg0/lv_data
xfs_growfs /mnt/data`,
    "output": `NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS
sda      8:0    0   40G  0 disk
├─sda1   8:1    0    1G  0 part /boot
└─sda2   8:2    0   39G  0 part /
sdb      8:16   0   30G  0 disk
└─sdb1   8:17   0   30G  0 part

  Physical volume "/dev/sdb1" successfully created.

  Volume group "vg0" successfully created

  Logical volume "lv_data" created.

  Size of logical volume vg0/lv_data changed from 20.00 GiB (5120 extents) to 25.00 GiB (6400 extents).
  Logical volume vg0/lv_data successfully resized.

meta-data=/dev/mapper/vg0-lv_data  isize=512    agcount=4, agsize=1638400 blks
         =                       sectsz=512   attr=2, projid32bit=1
data     =                       bsize=4096   blocks=5242880, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=2560, version=2
         =                       sectsz=512   sunit=0 blks, lazy-count=1
realtime =none                   extsz=4096   blocks=0, rtextents=0
data blocks changed from 5242880 to 6553600`
  },
  "CT-LINUX-PLUS-d1s3": {
    "title": "Lab: 1.3 Network Configuration, Shell Operations, Backups, and Virtualization",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Read the route and resolver",
      "Test connectivity",
      "Archive /etc and find one member",
      "Inspect the VM disk image"
    ],
    "code": `# 1. The routing table and the resolver the host uses
ip route
cat /etc/resolv.conf

# 2. Does the configured network actually reach the internet?
ping -c 4 example.com

# 3. Back up /etc, then locate one file inside the archive
tar -czf etc-backup.tar.gz /etc
tar -tzf etc-backup.tar.gz | grep '^etc/fstab$'

# 4. The virtual disk behind the guest
qemu-img info disk.qcow2`,
    "output": `default via 192.168.1.1 dev enp1s0 proto dhcp src 192.168.1.20 metric 100
192.168.1.0/24 dev enp1s0 proto kernel scope link src 192.168.1.20 metric 100

nameserver 192.168.1.1
search lab.local

PING example.com (93.184.216.34) 56(84) bytes of data.
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=11.2 ms
64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=10.9 ms
64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=11.4 ms
64 bytes from 93.184.216.34: icmp_seq=4 ttl=56 time=11.1 ms
--- example.com ping statistics ---
4 packets transmitted, 4 received, 0% packet loss, time 3004ms
rtt min/avg/max/mdev = 10.901/11.150/11.401/0.187 ms

tar: Removing leading \`/' from member names

etc/fstab

image: disk.qcow2
file format: qcow2
virtual size: 20 GiB (21474836480 bytes)
disk size: 4.2 GiB
cluster_size: 65536
Format specific information:
    compat: 1.1
    compression type: zlib
    lazy refcounts: false
    refcount bits: 16
    corrupt: false
    extended l2: false`
  },
  "CT-LINUX-PLUS-d2s1": {
    "title": "Lab: 2.1 Files, Directories, and Links",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Read the default umask",
      "Create the shared tree",
      "Apply ownership, setgid and sticky bits",
      "Compare hard and symbolic links"
    ],
    "code": `# 1. The mask applied to new files
umask

# 2. Create nested directories in one step and look at the result
mkdir -p /srv/app/logs /srv/shared && ls -ld /srv/shared /srv/app/logs

# 3. A shared group directory: setgid keeps the group, sticky protects files
chown root:project /srv/shared && chmod 2775 /srv/shared && ls -ld /srv/shared

# 4. Recursive ownership change
chown -R www-data:www-data /var/www && ls -ld /var/www

# 5. A hard link shares the inode and the link count
ln /etc/nginx/nginx.conf /tmp/nginx-hard && stat -c '%i %h %n' /etc/nginx/nginx.conf /tmp/nginx-hard

# 6. A symbolic link stores a path instead
ln -s /etc/nginx/nginx.conf /tmp/nginx-soft && ls -l /tmp/nginx-soft`,
    "output": `0022

drwxr-xr-x 2 root root 4096 Dec  8 09:12 /srv/shared
drwxr-xr-x 3 root root 4096 Dec  8 09:12 /srv/app/logs

drwxrwsr-x 2 root project 4096 Dec  8 09:14 /srv/shared

drwxr-xr-x 4 www-data www-data 4096 Dec  8 09:15 /var/www

1310723 2 /etc/nginx/nginx.conf
1310723 2 /tmp/nginx-hard

lrwxrwxrwx 1 root root 21 Dec  8 09:16 /tmp/nginx-soft -> /etc/nginx/nginx.conf`
  },
  "CT-LINUX-PLUS-d2s2": {
    "title": "Lab: 2.2 Account Management and Process Control",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Create the account",
      "Read the password aging policy",
      "Lower a process priority",
      "Signal the process and list jobs"
    ],
    "code": `# 1. A user with a home directory and a login shell
useradd -m -s /bin/bash alice && id alice

# 2. Aging policy for that account
chage -l alice

# 3. The priority of a running process, then a lower priority for it
ps -p 12345 -o pid,ni,comm
renice +10 -p 12345

# 4. Ask it to terminate, then review scheduled jobs
kill -TERM 12345 && echo "SIGTERM sent"
crontab -l; at -l`,
    "output": `uid=1002(alice) gid=1002(alice) groups=1002(alice),27(sudo)

Last password change                                    : Dec 08, 2026
Password expires                                        : never
Password inactive                                       : never
Account expires                                         : never
Minimum number of days between password change          : 0
Maximum number of days between password change          : 99999
Number of days of warning before password expires       : 7

    PID  NI COMMAND
  12345   0 compress

12345 (process ID) old priority 0, new priority 10

SIGTERM sent

# m h  dom mon dow   command
30 2 * * * /usr/local/bin/backup.sh
0 3 * * 0 /usr/local/bin/weekly-report.sh
2	Tue Dec  8 02:30:00 2026 a root`
  }
};
