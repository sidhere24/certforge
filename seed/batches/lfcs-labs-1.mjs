// Lab batch for LFCS: 1.1 boot sequence, 1.2 kernel parameters and modules,
// 1.3 systemd units and timers, 1.4 processes and signals, 1.5 packages.
//
// Every command is one the lesson itself shows; transcripts are representative
// of a Linux host (kernel versions, PIDs and hashes differ per machine).
// Commands that succeed silently are followed by a note of what changed,
// because a terminal shows no output for them.
export const LABS = {
  "LFCS-d1s1": {
    "title": "Lab: 1.1 The boot sequence and the bootloader",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the boot log", "Read the ring buffer", "Drop to emergency", "Remount root read-write"],
    "code": `# 1. The kernel messages the journal recorded for this boot
journalctl -k -b

# 2. The ring buffer, with human-readable timestamps
dmesg -T

# 3. Drop to the minimal repair target
systemctl isolate emergency.target

# 4. In the emergency shell the root is read-only - make it writable
mount -o remount,rw /`,
    "output": `Dec 07 09:01:02 host kernel: Linux version 6.8.0-45-generic (buildd@lcy02-amd64-045) #45-Ubuntu SMP PREEMPT_DYNAMIC
Dec 07 09:01:02 host kernel: Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-45-generic root=UUID=6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c ro quiet splash
Dec 07 09:01:03 host kernel: Memory: 16331284K/16777216K available
Dec 07 09:01:04 host kernel: EXT4-fs (sda2): mounted filesystem 6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c with ordered data mode
Dec 07 09:01:05 host kernel: systemd[1]: System time before build time, advancing clock.

[Mon Dec  7 09:01:02 2026] Linux version 6.8.0-45-generic (buildd@lcy02-amd64-045) #45-Ubuntu SMP PREEMPT_DYNAMIC
[Mon Dec  7 09:01:02 2026] Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-45-generic root=UUID=6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c ro quiet splash
[Mon Dec  7 09:01:03 2026] Memory: 16331284K/16777216K available
[Mon Dec  7 09:01:04 2026] EXT4-fs (sda2): mounted filesystem 6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c with ordered data mode

(no output - the host switches to emergency.target and presents a root shell)

(no output - the root file system is remounted read-write)`,
  },
  "LFCS-d1s2": {
    "title": "Lab: 1.2 Kernel parameters, modules and device handling",
    "shell_type": "bash · Linux",
    "arch_flow": ["Change a parameter now", "Make it persistent", "Inspect the driver", "Read the udev record"],
    "code": `# 1. Raise the TCP receive buffer for the running kernel
sysctl -w net.core.rmem_max=1048576

# 2. Keep the same value after the next reboot
echo 'net.core.rmem_max = 1048576' > /etc/sysctl.d/99-network.conf

# 3. Which driver is loaded, and what can it be told
lsmod | grep e1000
modinfo e1000

# 4. What udev knows about the new disk
udevadm info --query=all --name=/dev/sdb1`,
    "output": `net.core.rmem_max = 1048576

(no output - the setting is written to /etc/sysctl.d/99-network.conf)

e1000e                 245760  0

filename:       /lib/modules/6.8.0-45-generic/kernel/drivers/net/ethernet/intel/e1000e/e1000e.ko.zst
version:        3.8.4-NAPI
license:        GPL
description:    Intel(R) PRO/1000 Network Driver
author:         Intel Corporation, <linux.nics@intel.com>
parm:           debug:Debug level (0=none,...,16=all) (int)

P: /devices/pci0000:00/0000:00:17.0/ata1/host0/target0:0:0/0:0:0:0/block/sdb/sdb1
N: sdb1
S: disk/by-uuid/6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c
S: disk/by-partuuid/3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c
E: DEVPATH=/devices/pci0000:00/0000:00:17.0/ata1/host0/target0:0:0/0:0:0:0/block/sdb/sdb1
E: DEVNAME=/dev/sdb1
E: DEVTYPE=partition
E: SUBSYSTEM=block
E: ID_FS_TYPE=ext4
E: ID_FS_UUID=6b3c1e2a-0f9d-4a77-9c11-1d0e2f3a4b5c`,
  },
  "LFCS-d1s3": {
    "title": "Lab: 1.3 systemd units, targets and timers",
    "shell_type": "bash · Linux",
    "arch_flow": ["Reload the unit files", "Enable the service", "Enable the timer", "List the schedule"],
    "code": `# 1. Make systemd read the new unit files
systemctl daemon-reload

# 2. Start the service now and at every boot
systemctl enable --now import-orders.service

# 3. The same for the timer that runs it at 02:30
systemctl enable --now import-orders.timer

# 4. What is scheduled and when it fires next
systemctl list-timers`,
    "output": `(no output - systemd re-reads the unit files from disk)

Created symlink /etc/systemd/system/multi-user.target.wants/import-orders.service → /etc/systemd/system/import-orders.service.

Created symlink /etc/systemd/system/timers.target.wants/import-orders.timer → /etc/systemd/system/import-orders.timer.

NEXT                        LEFT       LAST                        PASSED   UNIT                  ACTIVATES
Mon 2026-12-08 02:30:00 UTC  17h left   Mon 2026-12-07 02:30:01 UTC  6h ago   import-orders.timer   import-orders.service
Mon 2026-12-07 12:00:00 UTC  2h 54min   n/a                         n/a      apt-daily.timer       apt-daily.service
2 timers listed.`,
  },
  "LFCS-d1s4": {
    "title": "Lab: 1.4 Processes, signals and job control",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the process table", "Lower the priority", "Send SIGTERM", "Start a background job"],
    "code": `# 1. Processes by nice value, highest first
ps -eo pid,ppid,user,ni,cmd --sort=-ni | head

# 2. Lower the priority of the report process
renice -n 19 -p 4821

# 3. Ask it to stop
kill -TERM 4821

# 4. Start a long job in the background and look at the job list
long-running-report &
jobs`,
    "output": `    PID    PPID USER      NI CMD
   4821    4102 ana        0 /usr/local/bin/long-running-report
   4102    4098 ana        0 -bash
   3987       1 root       0 /usr/lib/systemd/systemd --user
      1       0 root       0 /sbin/init

4821 (process ID) old priority 0, new priority 19

(no output - SIGTERM is delivered to PID 4821)

[1] 5123

[1]+  Running                 long-running-report &`,
  },
  "LFCS-d1s5": {
    "title": "Lab: 1.5 Packages, repositories and dependencies",
    "shell_type": "bash · Linux",
    "arch_flow": ["Add the mirror", "Refresh the lists", "Install a package", "Check version and owner"],
    "code": `# 1. Add the internal mirror as a repository
echo "deb http://mirror.internal/debian bookworm main" | tee /etc/apt/sources.list.d/internal.list

# 2. Refresh the package lists from it
apt update

# 3. Install from the mirror
apt install -y nginx

# 4. Which version would be installed, and from where
apt-cache policy nginx

# 5. Which package owns the binary
dpkg -S /usr/sbin/nginx`,
    "output": `deb http://mirror.internal/debian bookworm main

Hit:1 http://mirror.internal/debian bookworm InRelease
Get:2 http://mirror.internal/debian bookworm/main amd64 Packages [8,742 kB]
Fetched 8,742 kB in 2s (4,371 kB/s)
Reading package lists... Done

Reading package lists... Done
Building dependency tree... Done
The following NEW packages will be installed:
  nginx nginx-common nginx-core
0 upgraded, 3 newly installed, 0 to remove and 12 not upgraded.
Need to get 594 kB of archives.
After this operation, 2,101 kB of additional disk space will be used.
Setting up nginx-core (1.24.0-2) ...
Setting up nginx (1.24.0-2) ...

nginx:
  Installed: 1.24.0-2
  Candidate: 1.24.0-2
  Version table:
 *** 1.24.0-2 500
        500 http://mirror.internal/debian bookworm/main amd64 Packages
        100 /var/lib/dpkg/status

nginx-core: /usr/sbin/nginx`,
  },
};
