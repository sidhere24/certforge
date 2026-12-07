// Lab batch for RHCSA: 6.1 (format and mount), 6.2 (NFS and autofs), 6.3
// (grow and permissions), 7.1 (scheduling) and 7.2 (services).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: sizes, UUIDs and dates differ per machine, but the shape and
// every field name are real.
export const LABS = {
  "RHCSA-d6s1": {
    "title": "Lab 6.1: Format, mount and unmount a file system",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "See the volume unformatted",
      "Create the XFS file system",
      "Mount it and check",
      "Unmount it again"
    ],
    "code": `# 1. The logical volume has no file system yet
lsblk -f

# 2. Create an XFS file system on it
mkfs.xfs /dev/vg0/data

# 3. Mount it at a directory and check the result
mkdir -p /data && mount /dev/vg0/data /data && lsblk -f

# 4. Take it down again
umount /data && lsblk -f`,
    "output": `NAME        FSTYPE      FSVER LABEL UUID                                 FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1      xfs               4f2a1c8e-5d3b-4a7e-9c21-8e6f2b4d1a0c    927M    20% /boot
└─sda2      LVM2_member LVM2  b8d3e6f1-2a4c-4e8b-9f7d-3c1a5e2b8d6f
  └─vg0-data

meta-data=/dev/vg0/data         isize=512    agcount=4, agsize=655360 blks
         =                       sectsz=512   attr=2, projid32bit=1
         =                       crc=1        finobt=1, sparse=1, rmapbt=1
data     =                       bsize=4096   blocks=2621440, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
realtime =none                   extsz=4096   blocks=0, rtextents=0

NAME        FSTYPE FSVER LABEL UUID                                 FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1      xfs          4f2a1c8e-5d3b-4a7e-9c21-8e6f2b4d1a0c    927M    20% /boot
└─sda2      LVM2_member LVM2 b8d3e6f1-2a4c-4e8b-9f7d-3c1a5e2b8d6f
  └─vg0-data xfs         6f3c2a1e-8b4d-4c1e-9a2f-1d3e5b7c9a0b    8.9G     1% /data

NAME        FSTYPE FSVER LABEL UUID                                 FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1      xfs          4f2a1c8e-5d3b-4a7e-9c21-8e6f2b4d1a0c    927M    20% /boot
└─sda2      LVM2_member LVM2 b8d3e6f1-2a4c-4e8b-9f7d-3c1a5e2b8d6f
  └─vg0-data xfs         6f3c2a1e-8b4d-4c1e-9a2f-1d3e5b7c9a0b`,
  },
  "RHCSA-d6s2": {
    "title": "Lab 6.2: Mount an NFS export and enable autofs",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Mount the export",
      "Make it persistent",
      "Enable autofs",
      "Read the master map"
    ],
    "code": `# 1. Mount the export, then look at what the server shares
mkdir -p /mnt/reports && mount -t nfs fileserver.example.com:/share/reports /mnt/reports && ls /mnt/reports

# 2. Make it survive a reboot: the fstab line, then read it back
echo 'fileserver.example.com:/share/reports /mnt/reports nfs defaults,_netdev 0 0' >> /etc/fstab && grep reports /etc/fstab

# 3. Start autofs now and at every boot
systemctl enable --now autofs

# 4. The master map points at the map files
grep home /etc/auto.master`,
    "output": `daily  monthly  weekly

fileserver.example.com:/share/reports /mnt/reports nfs defaults,_netdev 0 0

Created symlink '/etc/systemd/system/multi-user.target.wants/autofs.service' → '/usr/lib/systemd/system/autofs.service'.

/home	/etc/auto.home`,
  },
  "RHCSA-d6s3": {
    "title": "Lab 6.3: Grow a file system and trace a permission problem",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Check the space",
      "Grow the XFS file system",
      "Check it again",
      "Trace the blocked path"
    ],
    "code": `# 1. How much room is there before?
df -h /data

# 2. Grow the XFS file system into the extended volume
xfs_growfs /data

# 3. And after?
df -h /data

# 4. Which component of the path blocks access, and who owns the file?
namei -l /srv/app/config
ls -l /srv/app/config

# 5. Give the file to the account that needs it
chown appuser:appgroup /srv/app/config && ls -l /srv/app/config`,
    "output": `Filesystem          Size  Used Avail Use% Mounted on
/dev/mapper/vg0-data   10G  4.1G  5.9G  41% /data

meta-data=/dev/mapper/vg0-data    isize=512    agcount=4, agsize=655360 blks
         =                       sectsz=512   attr=2, projid32bit=1
         =                       crc=1        finobt=1, sparse=1, rmapbt=1
data     =                       bsize=4096   blocks=2621440, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
realtime =none                   extsz=4096   blocks=0, rtextents=0
data blocks changed from 2621440 to 5242880

Filesystem          Size  Used Avail Use% Mounted on
/dev/mapper/vg0-data   20G  4.1G   16G  21% /data

f: /srv/app/config
drwxr-xr-x root root /
drwxr-xr-x root root srv
drwxr-x--- root root app
-rw-r----- root root config

-rw-r----- 1 root root 1240 Dec  7 09:30 /srv/app/config

-rw-r----- 1 appuser appgroup 1240 Dec  7 09:30 /srv/app/config`,
  },
  "RHCSA-d7s1": {
    "title": "Lab 7.1: Schedule with at, cron and a timer",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Queue a one-off job",
      "List the queue",
      "Read the crontab",
      "Read the timer"
    ],
    "code": `# 1. A one-off job at 03:00
at 03:00 /usr/local/bin/nightly-report.sh

# 2. What is queued?
atq

# 3. The root crontab: 02:30 every night
crontab -l

# 4. The systemd timer's schedule, as stored in the unit
grep -E 'OnCalendar|Persistent' /etc/systemd/system/backup.timer`,
    "output": `warning: commands will be executed using /bin/sh
job 3 at Mon Dec  7 03:00:00 2026

3	Mon Dec  7 03:00:00 2026 a root

30 2 * * * /usr/local/bin/backup.sh

OnCalendar=daily
Persistent=true`,
  },
  "RHCSA-d7s2": {
    "title": "Lab 7.2: Enable, disable and reload services",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Enable and start",
      "Check now and at boot",
      "Disable for good",
      "Reload a service"
    ],
    "code": `# 1. Start httpd now and at every boot
systemctl enable --now httpd

# 2. Is it running now? Is it enabled at boot?
systemctl is-active httpd
systemctl is-enabled httpd

# 3. Stop a service and keep it from coming back
systemctl disable --now telnet.socket

# 4. Re-read the configuration without a restart
systemctl reload sshd && systemctl is-active sshd`,
    "output": `Created symlink '/etc/systemd/system/multi-user.target.wants/httpd.service' → '/usr/lib/systemd/system/httpd.service'.

active

enabled

Removed '/etc/systemd/system/sockets.target.wants/telnet.socket'.

active`,
  },
};
