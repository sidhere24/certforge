// Lab batch for SUSE SCA: 13.1 creating a Btrfs file system, 13.2 subvolumes
// and quotas, 13.3 snapshots, 14.1 the names of the interfaces.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (UUIDs, device names and sizes differ per host).
export const LABS = {
  "SUSE-SCA-d13s1": {
    "title": "Lab: 13.1 Creating a Btrfs file system",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Format the disk",
      "Mount it",
      "Read the usage",
      "Start a scrub"
    ],
    "code": `# 1. A Btrfs file system on the second disk
sudo mkfs.btrfs -f /dev/sdb

# 2. Mount it and check the space
sudo mkdir /mnt/btrfs && sudo mount /dev/sdb /mnt/btrfs && df -h /mnt/btrfs

# 3. The allocation of the file system
sudo btrfs filesystem usage /mnt/btrfs

# 4. Verify the checksums of every block in the background
sudo btrfs scrub start /mnt/btrfs`,
    "output": `btrfs-progs v6.3.3
See http://btrfs.wiki.kernel.org for more information.
Label:              (null)
UUID:               4f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c
Node size:          16384
Sector size:        4096
Filesystem size:    20.00GiB
Block group profiles:
  Data:             single            8.00MiB
  Metadata:         DUP             256.00MiB
  System:           DUP               8.00MiB
SSD detected:       no
Incompat features:  extref, skinny-metadata, no-holes
Number of devices:  1
Devices:
   ID        SIZE  PATH
    1    20.00GiB  /dev/sdb

Filesystem      Size  Used Avail Use% Mounted on
/dev/sdb         20G  3.5M   20G   1% /mnt/btrfs

Overall:
    Device size:                  20.00GiB
    Device allocated:            521.00MiB
    Device unallocated:           19.49GiB
    Device missing:                  0.00B
    Used:                        361.88MiB
    Free (estimated):             19.68GiB      (min: 9.94GiB)
    Data ratio:                       1.00
    Metadata ratio:                   2.00
    Global reserve:              160.00MiB  (used: 0.00B)
Data,single: Size:8.00MiB, Used:0.00B
   /dev/sdb        8.00MiB
Metadata,DUP: Size:256.00MiB, Used:180.94MiB
   /dev/sdb      512.00MiB
System,DUP: Size:8.00MiB, Used:16.00KiB
   /dev/sdb       16.00MiB

scrub started on /mnt/btrfs, fsid 4f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c (pid=2810)`
  },
  "SUSE-SCA-d13s2": {
    "title": "Lab: 13.2 Subvolumes and quotas",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Create a subvolume",
      "List the subvolumes",
      "Limit its space",
      "Read the usage again"
    ],
    "code": `# 1. A subvolume is an independently mountable tree
sudo btrfs subvolume create /mnt/btrfs/data

# 2. What exists below the top level
sudo btrfs subvolume list /mnt/btrfs

# 3. A quota group limit of 10 GB on it
sudo btrfs qgroup limit 10G /mnt/btrfs/data && echo "10G quota set on data"

# 4. The allocation of the whole file system
sudo btrfs filesystem usage /mnt/btrfs`,
    "output": `Create subvolume '/mnt/btrfs/data'

ID 256 gen 9 top level 5 path data

10G quota set on data

Overall:
    Device size:                  20.00GiB
    Device allocated:            529.00MiB
    Device unallocated:           19.48GiB
    Device missing:                  0.00B
    Used:                        361.94MiB
    Free (estimated):             19.68GiB      (min: 9.94GiB)
    Data ratio:                       1.00
    Metadata ratio:                   2.00
    Global reserve:              160.00MiB  (used: 0.00B)
Data,single: Size:8.00MiB, Used:0.00B
   /dev/sdb        8.00MiB
Metadata,DUP: Size:256.00MiB, Used:180.94MiB
   /dev/sdb      512.00MiB
System,DUP: Size:8.00MiB, Used:16.00KiB
   /dev/sdb       16.00MiB`
  },
  "SUSE-SCA-d13s3": {
    "title": "Lab: 13.3 Snapshots and the YaST module",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Take a read-only snapshot",
      "See it in the list",
      "Read the ids",
      "Delete it"
    ],
    "code": `# 1. A read-only snapshot of the subvolume
sudo btrfs subvolume snapshot -r /mnt/btrfs/data /mnt/btrfs/data-snap

# 2. Both subvolumes now
sudo btrfs subvolume list /mnt/btrfs

# 3. Remove the snapshot
sudo btrfs subvolume delete /mnt/btrfs/data-snap`,
    "output": `Create readonly snapshot of '/mnt/btrfs/data' in '/mnt/btrfs/data-snap'

ID 256 gen 12 top level 5 path data
ID 257 gen 13 top level 5 path data-snap

Delete subvolume (no-commit): '/mnt/btrfs/data-snap'`
  },
  "SUSE-SCA-d14s1": {
    "title": "Lab: 14.1 The names of the interfaces",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Short link state",
      "Short address list",
      "What udev knows",
      "Its rule directories"
    ],
    "code": `# 1. One line per interface: state and MAC
ip -br link

# 2. One line per interface: the addresses
ip -br addr

# 3. The udev properties that produced the name
udevadm info /sys/class/net/eno1

# 4. The local rules, and the ones the packages ship
ls /etc/udev/rules.d/
ls /usr/lib/udev/rules.d/`,
    "output": `lo               UNKNOWN        00:00:00:00:00:00 <LOOPBACK,UP,LOWER_UP>
eno1             UP             52:54:00:12:34:56 <BROADCAST,MULTICAST,UP,LOWER_UP>
eno2             DOWN           52:54:00:12:34:57 <BROADCAST,MULTICAST>
wlan0            DOWN           9c:6b:00:aa:bb:cc <BROADCAST,MULTICAST>

lo               UNKNOWN        127.0.0.1/8 ::1/128
eno1             UP             192.168.1.10/24 fe80::5054:ff:fe12:3456/64
eno2             DOWN
wlan0            DOWN

P: /devices/pci0000:00/0000:00:03.0/net/eno1
M: eno1
R: 1
U: net
I: 2
E: DEVPATH=/devices/pci0000:00/0000:00:03.0/net/eno1
E: INTERFACE=eno1
E: ID_NET_NAME_ONBOARD=eno1
E: ID_NET_NAME_SLOT=ens3
E: ID_NET_DRIVER=virtio_net
E: ID_PATH=pci-0000:00:03.0

10-net-naming.rules

60-evdev.rules
60-input-id.rules
60-persistent-alsa.rules
60-persistent-input.rules
60-persistent-storage.rules
70-uaccess.rules
71-seat.rules
73-seat-late.rules
75-net-description.rules
80-net-setup-link.rules
90-vconsole.rules
99-systemd.rules`
  }
};
