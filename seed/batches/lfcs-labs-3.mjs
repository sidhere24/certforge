// Lab batch for LFCS: 2.5 OpenSSH, 2.6 nftables, 3.1 partitioning and file
// systems, 3.2 mounting and fstab, 3.3 swap and filesystem integrity.
//
// Commands are the lesson's own forms; transcripts are representative of a
// Linux host. Silent commands are noted with what changed.
export const LABS = {
  "LFCS-d2s5": {
    "title": "Lab: 2.5 The OpenSSH server and client, and tunnels",
    "shell_type": "bash · Linux",
    "arch_flow": ["Check the server", "Find the listener", "Make a key", "Install the public key"],
    "code": `# 1. Is the server running, and on which port?
systemctl status sshd
ss -ltnp | grep :22

# 2. Create a key and copy the public half to the server
ssh-keygen -t ed25519 -C "ana@ops"
ssh-copy-id ana@192.0.2.10`,
    "output": `● sshd.service - OpenSSH server daemon
     Loaded: loaded (/usr/lib/systemd/system/sshd.service; enabled; preset: enabled)
     Active: active (running) since Mon 2026-12-07 08:58:12 UTC; 24min ago
       Docs: man:sshd(8)
             man:sshd_config(5)
   Main PID: 1024 (sshd)
      Tasks: 1 (limit: 4655)
     Memory: 3.2M

LISTEN 0      128          0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=1024,fd=3))
LISTEN 0      128             [::]:22           [::]:*    users:(("sshd",pid=1024,fd=4))

Generating public/private ed25519 key pair.
Enter file in which to save the key (/home/ana/.ssh/id_ed25519):
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /home/ana/.ssh/id_ed25519
Your public key has been saved in /home/ana/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:9xQ2vK6mYw1pR4tL8nB3cD5fG7hJ0kM2sV4xZ6aQ8wE ana@ops
The key's randomart image is:
+--[ED25519 256]--+
|      . o        |
|     . + +       |
|    . o * o      |
|     . = B .     |
|      . S = .    |
|       o + o     |
|        . .      |
+----[SHA256]-----+

/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "/home/ana/.ssh/id_ed25519.pub"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
ana@192.0.2.10's password:
Number of key(s) added: 1
Now try logging into the machine, with:   "ssh 'ana@192.0.2.10'"
and check to make sure that only the key(s) you wanted were added.`,
  },
  "LFCS-d2s6": {
    "title": "Lab: 2.6 Packet filtering, port redirection and NAT",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the ruleset", "Validate the file", "Load it", "Read it back"],
    "code": `# 1. What the firewall has now
nft list ruleset

# 2. Check the new ruleset before loading it
nft -c -f /etc/nftables.conf

# 3. Load it
nft -f /etc/nftables.conf

# 4. Read back what is in force
nft list ruleset`,
    "output": `(no output - no ruleset is loaded yet)

(no output - the file parses cleanly)

(no output - the ruleset is loaded)

table inet filter {
	chain input {
		type filter hook input priority filter; policy drop;
		ct state established,related accept
		tcp dport 22 accept
	}
}`,
  },
  "LFCS-d3s1": {
    "title": "Lab: 3.1 Partitioning disks and creating file systems",
    "shell_type": "bash · Linux",
    "arch_flow": ["List the disks", "Read the identifiers", "Make ext4", "Make XFS and VFAT"],
    "code": `# 1. What the disks and partitions look like now
lsblk -f
blkid

# 2. Put file systems on the new partitions
mkfs.ext4 /dev/sdb1
mkfs.xfs /dev/sdb2
mkfs.vfat -F 32 /dev/sdc1`,
    "output": `NAME   FSTYPE FSVER LABEL UUID                                 FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1 ext4   1.0         6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c   42.1G    12% /
└─sda2 swap   1           f2a1c9e8-8b7d-4e21-9c0a-1d2e3f4a5b6c                [SWAP]
sdb
sdc

/dev/sda1: UUID="6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c" TYPE="ext4" PARTUUID="3f2a1c9e-01"
/dev/sda2: UUID="f2a1c9e8-8b7d-4e21-9c0a-1d2e3f4a5b6c" TYPE="swap" PARTUUID="3f2a1c9e-02"

mke2fs 1.47.0 (5-Feb-2023)
Creating filesystem with 2621440 4k blocks and 655360 inodes
Filesystem UUID: 8c1d2e3f-4a5b-6c7d-8e9f-0a1b2c3d4e5f
Superblock backups stored on blocks: 32768, 98304, 163840, 229376, 294912, 819200, 884736, 1605632, 2654208
Allocating group tables: done
Writing inode tables: done
Creating journal (16384 blocks): done
Writing superblocks and filesystem accounting information: done

meta-data=/dev/sdb2              isize=512    agcount=4, agsize=655360 blks
         =                       sectsz=512   attr=2, projid32bit=1
         =                       crc=1        finobt=1, sparse=1, rmapbt=0
data     =                       bsize=4096   blocks=2621440, imaxpct=25
         =                       sunit=0      swidth=0 blks
naming   =version 2              bsize=4096   ascii-ci=0, ftype=1
log      =internal log           bsize=4096   blocks=16384, version=2
         =                       sectsz=512   sunit=0 blks, lazy-count=1
realtime =none                   extsz=4096   blocks=0, rtextents=0

mkfs.fat 4.2 (2021-01-31)`,
  },
  "LFCS-d3s2": {
    "title": "Lab: 3.2 Mounting, the filesystem table and automounters",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the UUID", "Mount by hand", "See it mounted", "Unmount it"],
    "code": `# 1. Identify the file system by UUID
blkid /dev/sdb1

# 2. Mount it by hand
mount /dev/sdb1 /mnt/data

# 3. What the kernel now has mounted
mount

# 4. Unmount it again
umount /mnt/data`,
    "output": `/dev/sdb1: UUID="6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c" TYPE="ext4" PARTUUID="3f2a1c9e-01"

(no output - /dev/sdb1 is mounted on /mnt/data)

proc on /proc type proc (rw,nosuid,nodev,noexec,relatime)
sysfs on /sys type sysfs (rw,nosuid,nodev,noexec,relatime)
/dev/sda1 on / type ext4 (rw,relatime)
/dev/sdb1 on /mnt/data type ext4 (rw,relatime)

(no output - /mnt/data is unmounted)`,
  },
  "LFCS-d3s3": {
    "title": "Lab: 3.3 Swap space and filesystem integrity",
    "shell_type": "bash · Linux",
    "arch_flow": ["Format the swap", "Activate it", "Read swap and memory", "Check the file system"],
    "code": `# 1. Make the swap file usable and activate it
mkswap /swapfile
swapon /swapfile

# 2. What is active, and how does memory look?
swapon --show
free -h

# 3. Check a file system without repairing anything
umount /dev/sdb1
fsck -n /dev/sdb1`,
    "output": `Setting up swapspace version 1, size = 4 GiB (4294963200 bytes)
no label, UUID=9a8b7c6d-5e4f-4a3b-2c1d-0e9f8a7b6c5d

(no output - /swapfile is active as swap)

NAME      TYPE SIZE USED PRIO
/swapfile file   4G   0B   -2

               total        used        free      shared  buff/cache   available
Mem:            15Gi       2.1Gi       9.8Gi        34Mi       3.6Gi        13Gi
Swap:            4.0Gi          0B       4.0Gi

(no output - /dev/sdb1 is unmounted)

fsck from util-linux 2.39.3
e2fsck 1.47.0 (5-Feb-2023)
/dev/sdb1: clean, 11/655360 files, 58347/2621440 blocks`,
  },
};
