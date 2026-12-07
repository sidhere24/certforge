// Lab batch for SUSE SCA: 11.2 file systems and mounting, 11.3 watching the
// space, 12.1 the LVM layers, 12.2 growing and removing, 12.3 snapshots.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (UUIDs, sizes and extent counts differ per host).
export const LABS = {
  "SUSE-SCA-d11s2": {
    "title": "Lab: 11.2 File systems and mounting",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Make the file system",
      "Mount it",
      "Identify it by UUID",
      "Make it permanent"
    ],
    "code": `# 1. Put an ext4 file system on the partition
sudo mkfs.ext4 /dev/sdb1

# 2. Mount it and look at the space it gives you
sudo mkdir /mnt/data && sudo mount /dev/sdb1 /mnt/data && df -h /mnt/data

# 3. The UUID that fstab should use instead of the device name
sudo blkid /dev/sdb1

# 4. The table that mounts it at boot
cat /etc/fstab`,
    "output": `mke2fs 1.47.0 (5-Feb-2023)
Creating filesystem with 5242880 4k blocks and 1310720 inodes
Filesystem UUID: 1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d
Superblock backups stored on blocks:
	32768, 98304, 163840, 229376, 294912, 819200, 884736, 1605632, 2654208, 4096000
Allocating group tables: done
Writing inode tables: done
Creating journal (32768 blocks): done
Writing superblocks and filesystem accounting information: done

Filesystem      Size  Used Avail Use% Mounted on
/dev/sdb1        20G   24K   19G   1% /mnt/data

/dev/sdb1: UUID="1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d" BLOCK_SIZE="4096" TYPE="ext4" PARTUUID="8f1c2d3e-04"

UUID=3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c  /          btrfs  defaults  0 0
UUID=8c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f  /home      xfs    defaults  0 0
UUID=1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d  /mnt/data  ext4   defaults  0 2`
  },
  "SUSE-SCA-d11s3": {
    "title": "Lab: 11.3 Watching the space and the YaST module",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Free space per mount",
      "What fills the log directory",
      "One user's quota",
      "Every user's quota"
    ],
    "code": `# 1. The space on every mounted file system
df -h

# 2. Which entries of the log directory take the space
du -sh /var/log/*

# 3. The quota of one user
quota -u alice

# 4. All of them, in a summary
repquota -s`,
    "output": `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda2        40G   12G   27G  31% /
devtmpfs        4.0G     0  4.0G   0% /dev
tmpfs           4.0G  1.2M  4.0G   1% /dev/shm
tmpfs           4.0G   12M  4.0G   1% /run
/dev/sda1       512M  120M  393M  24% /boot
/dev/sda3        20G  3.1G   16G  17% /home

1.2M	/var/log/YaST2
180K	/var/log/messages
44K	/var/log/zypper.log
1.1M	/var/log/supportconfig.log
12K	/var/log/cron

Disk quotas for user alice (uid 1001):
     Filesystem  blocks   quota   limit   grace   files   quota   limit   grace
     /dev/sda3     12M    100M    200M             120       0       0

*** Report for user quotas on device /dev/sda3
Block grace time: 7days; Inode grace time: 7days
                        Space limits                File limits
User            used    soft    hard  grace    used  soft  hard  grace
----------------------------------------------------------------------
root      --     1.2G      0K      0K             12k     0     0
alice     --     12.0M   100M    200M            120     0     0
bob       --    340.0M   100M    200M  6days     4k     0     0
----------------------------------------------------------------------`
  },
  "SUSE-SCA-d12s1": {
    "title": "Lab: 12.1 The three layers of LVM",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Physical volumes",
      "Volume group",
      "Logical volume",
      "The three reports"
    ],
    "code": `# 1. Two disks become physical volumes
sudo pvcreate /dev/sdb /dev/sdc

# 2. A volume group on top of them
sudo vgcreate vg0 /dev/sdb /dev/sdc

# 3. A 40 GB logical volume in the group
sudo lvcreate -L 40G -n data vg0

# 4. The three layers, each with its own report
sudo pvs
sudo vgs
sudo lvs`,
    "output": `  Physical volume "/dev/sdb" successfully created.
  Physical volume "/dev/sdc" successfully created.

  Volume group "vg0" successfully created

  Logical volume "data" created.

  PV         VG  Fmt  Attr PSize   PFree
  /dev/sdb   vg0 lvm2 a--  <20.00g <2.00g
  /dev/sdc   vg0 lvm2 a--  <22.00g     0

  VG  #PV #LV #SN Attr   VSize   VFree
  vg0   2   1   0 wz--n- <42.00g <2.00g

  LV   VG  Attr       LSize  Pool Origin Data%  Meta%  Move Log Cpy%Sync Convert
  data vg0 -wi-ao---- 40.00g`
  },
  "SUSE-SCA-d12s2": {
    "title": "Lab: 12.2 Growing, shrinking and removing",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Extend the volume",
      "Grow the file system",
      "Remove the volume",
      "Remove the group"
    ],
    "code": `# 1. Ten more gigabytes in the logical volume
sudo lvextend -L +10G /dev/vg0/data

# 2. The file system has to grow too
sudo xfs_growfs /data

# 3. Remove the logical volume
sudo lvremove /dev/vg0/data

# 4. And the volume group that held it
sudo vgremove vg0`,
    "output": `  Size of logical volume vg0/data changed from 40.00 GiB (10240 extents) to 50.00 GiB (12800 extents).
  Logical volume vg0/data successfully resized.

meta-data=/dev/mapper/vg0-data    isize=512    agcount=8, agsize=1310720 blks
         =                       sectsz=512   attr=2, projid32bit=1
data     =                       bsize=4096   blocks=10485760, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
         =                       sectsz=512   sunit=0 blks, lazy-count=1
realtime =none                   extsz=4096   blocks=0, rtextents=0
data blocks changed from 10485760 to 13107200

Do you really want to remove active logical volume vg0/data? [y/n]: y
  Logical volume "data" successfully removed.

  Volume group "vg0" successfully removed`
  },
  "SUSE-SCA-d12s3": {
    "title": "Lab: 12.3 Snapshots and the YaST module",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Create the snapshot",
      "See it beside the origin",
      "Read the attributes",
      "Remove it"
    ],
    "code": `# 1. A 1 GB snapshot of the data volume
sudo lvcreate -L 1G -s -n data-snap /dev/vg0/data

# 2. The origin and its snapshot
sudo lvs

# 3. Remove the snapshot
sudo lvremove /dev/vg0/data-snap`,
    "output": `  Logical volume "data-snap" created.

  LV        VG  Attr       LSize  Pool Origin Data%  Meta%  Move Log Cpy%Sync Convert
  data      vg0 owi-aos--- 40.00g
  data-snap vg0 swi-a-s---  1.00g      data   0.02

Do you really want to remove active logical volume vg0/data-snap? [y/n]: y
  Logical volume "data-snap" successfully removed.`
  }
};
