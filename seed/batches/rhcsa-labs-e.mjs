// Lab batch for RHCSA: 4.3 (processes), 4.4 (journal and scp), 5.1 (parted),
// 5.2 (LVM) and 5.3 (persistent mounts and swap).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: sizes, extents and dates differ per machine, but the shape
// and every field name are real.
export const LABS = {
  "RHCSA-d4s3": {
    "title": "Lab 4.3: Processes - top, renice, kill and tuned",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Watch the process table",
      "Change a process priority",
      "Send TERM then KILL",
      "List the tuning profiles"
    ],
    "code": `# 1. The process table, sorted by CPU
top

# 2. Make a running process more polite (higher nice = lower priority)
renice -n 10 -p 2456

# 3. Ask a process to stop, then force it
kill 1234 && echo "SIGTERM sent to 1234"
kill -9 1234 && echo "SIGKILL sent to 1234"

# 4. Which tuning profiles exist on this host?
tuned-adm list`,
    "output": `top - 10:24:31 up 3 days,  2:11,  2 users,  load average: 0.08, 0.12, 0.09
Tasks: 187 total,   1 running, 186 sleeping,   0 stopped,   0 zombie
%Cpu(s):  1.3 us,  0.7 sy,  0.0 ni, 97.7 id,  0.3 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :   7884.5 total,   3021.3 free,   2144.0 used,   2719.2 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   5432.7 avail Mem
    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
   1234 root      20   0  412340  51200  18000 R  12.3   0.6   0:02.14 dnf
   2456 backup    20   0  201100  24000   9000 S   0.7   0.3   0:11.02 rsync

2456 (process ID) old priority 0, new priority 10

SIGTERM sent to 1234

SIGKILL sent to 1234

Available profiles:
- balanced                  - General non-specialized tuned profile
- desktop                   - Optimize for the desktop use-case
- latency-performance       - Optimize for deterministic performance at the cost of increased power consumption
- network-latency           - Optimize for deterministic performance focused on low latency network performance
- powersave                 - Optimize for low power consumption
- throughput-performance    - Broadly applicable tuning for common server workloads
- virtual-guest             - Optimize for running inside a virtual guest
Current active profile: virtual-guest`,
  },
  "RHCSA-d4s4": {
    "title": "Lab 4.4: Journald and secure copy",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read this boot's journal",
      "Narrow to one unit",
      "Check where it is stored",
      "Copy a file securely"
    ],
    "code": `# 1. Everything from this boot
journalctl -b

# 2. Only sshd, only this boot
journalctl -u sshd -b

# 3. Where is the journal stored?
grep Storage /etc/systemd/journald.conf

# 4. Copy a file over the encrypted connection
scp report.txt admin@server.example.com:/var/reports/`,
    "output": `-- Logs begin at Mon 2026-12-07 10:01:10 UTC, end at Mon 2026-12-07 10:29:44 UTC. --
Dec 07 10:01:12 server01 systemd[1]: Started Journal Service.
Dec 07 10:01:15 server01 kernel: Linux version 6.12.0-32.el10.x86_64 (mockbuild@x86-64-04-builder) #1 SMP
Dec 07 10:01:18 server01 NetworkManager[812]: <info>  [1765180878.1234] device (enp1s0): state change: activated

-- Logs begin at Mon 2026-12-07 10:01:10 UTC, end at Mon 2026-12-07 10:30:02 UTC. --
Dec 07 10:03:44 server01 sshd[1122]: Server listening on 0.0.0.0 port 22.
Dec 07 10:03:44 server01 sshd[1122]: Server listening on :: port 22.

#Storage=auto

report.txt                                    100%  4820     4.7MB/s   00:00`,
  },
  "RHCSA-d5s1": {
    "title": "Lab 5.1: Partition a GPT disk with parted",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "See the disks",
      "Write a GPT label",
      "Create a partition",
      "Show it, then remove it"
    ],
    "code": `# 1. Block devices, file systems and mount points
lsblk -f

# 2. Put a GPT label on the second disk
parted /dev/sdb mklabel gpt

# 3. One partition using the whole disk
parted /dev/sdb mkpart primary 1MiB 100%

# 4. Show the table, then remove the partition again
parted /dev/sdb print
parted /dev/sdb rm 1`,
    "output": `NAME        FSTYPE      FSVER    LABEL UUID                                   FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1      xfs                          4f2a1c8e-5d3b-4a7e-9c21-8e6f2b4d1a0c    927M    20% /boot
├─sda2      LVM2_member LVM2 001   b8d3e6f1-2a4c-4e8b-9f7d-3c1a5e2b8d6f
│ └─rhel-root
│           xfs                          8b1d9e2a-7f4c-4a2d-8e6b-1c9d3f5a7b2e      8.2G    47% /
└─sda3      swap        1          0f9e8d7c-6b5a-4c3d-2e1f-0a9b8c7d6e5f                  [SWAP]
sdb
sr0         iso9660     Joliet Extension RHEL-10-BaseOS 2026-08-14-10-22-33-00

Information: You may need to update /etc/fstab.

Information: You may need to update /etc/fstab.

Model: VMware Virtual disk (scsi)
Disk /dev/sdb: 21.5GB
Sector size (logical/physical): 512B/512B
Partition Table: gpt
Disk Flags:
Number  Start   End     Size    File system  Name     Flags
 1      1049kB  21.5GB  21.5GB               primary

Information: You may need to update /etc/fstab.`,
  },
  "RHCSA-d5s2": {
    "title": "Lab 5.2: Build an LVM volume and extend it",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Prepare the physical volume",
      "Create the volume group",
      "Create and format the LV",
      "Add a disk and grow"
    ],
    "code": `# 1. Three layers: PV, then VG, then LV
pvcreate /dev/sdb1 && vgcreate vg0 /dev/sdb1 && lvcreate -n data -L 5G vg0

# 2. A file system before it can hold data
mkfs.xfs /dev/vg0/data

# 3. Report each layer
pvs; vgs; lvs

# 4. Add a disk to the pool and take the space into the volume
vgextend vg0 /dev/sdc1
lvextend -L +10G /dev/vg0/data`,
    "output": `  Physical volume "/dev/sdb1" successfully created.
  Volume group "vg0" successfully created
  Logical volume "data" created.

meta-data=/dev/vg0/data         isize=512    agcount=4, agsize=327680 blks
         =                       sectsz=512   attr=2, projid32bit=1
         =                       crc=1        finobt=1, sparse=1, rmapbt=1
data     =                       bsize=4096   blocks=1310720, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
realtime =none                   extsz=4096   blocks=0, rtextents=0

  PV         VG  Fmt  Attr PSize   PFree
  /dev/sdb1  vg0 lvm2 a--  <20.00g 15.00g
  VG  #PV #LV #SN Attr   VSize   VFree
  vg0   1   1   0 wz--n- <20.00g 15.00g
  LV   VG  Attr       LSize Pool Origin Data%  Meta%  Move Log Cpy%Sync Convert
  data vg0 -wi-ao---- 5.00g

  Volume group "vg0" successfully extended

  Size of logical volume vg0/data changed from 5.00 GiB (1280 extents) to 15.00 GiB (3840 extents).
  Logical volume vg0/data successfully resized.`,
  },
  "RHCSA-d5s3": {
    "title": "Lab 5.3: Persistent mounts, swap and added storage",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Identify the file system",
      "Check the mount table line",
      "Add swap permanently",
      "Grow the file system"
    ],
    "code": `# 1. UUID and type of the data volume
blkid /dev/vg0/data

# 2. The line that makes the mount persistent
grep /data /etc/fstab

# 3. Swap: prepare it, turn it on, then write it into fstab
mkswap /dev/sdb2 && swapon /dev/sdb2
echo '/dev/sdb2 none swap defaults 0 0' >> /etc/fstab && grep swap /etc/fstab

# 4. Add a disk's space to the volume and grow the file system into it
lvextend -L +20G /dev/vg0/data && xfs_growfs /data`,
    "output": `/dev/vg0/data: UUID="6f3c2a1e-8b4d-4c1e-9a2f-1d3e5b7c9a0b" BLOCK_SIZE="512" TYPE="xfs"

UUID=6f3c2a1e-8b4d-4c1e-9a2f-1d3e5b7c9a0b /data xfs defaults 0 0

Setting up swapspace version 1, size = 2 GiB (2147479552 bytes)
no label, UUID=9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d

/dev/sdb2 none swap defaults 0 0

  Size of logical volume vg0/data changed from 15.00 GiB (3840 extents) to 35.00 GiB (8960 extents).
  Logical volume vg0/data successfully resized.
meta-data=/dev/mapper/vg0-data    isize=512    agcount=4, agsize=983040 blks
         =                       sectsz=512   attr=2, projid32bit=1
         =                       crc=1        finobt=1, sparse=1, rmapbt=1
data     =                       bsize=4096   blocks=3932160, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
realtime =none                   extsz=4096   blocks=0, rtextents=0
data blocks changed from 3932160 to 9175040`,
  },
};
