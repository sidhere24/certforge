// Lab batch for SUSE SCA: 15.3 the updates, 16.1 kernel messages and the
// logging daemon, 16.2 rotation and the journal, 16.3 the support bundle.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (package versions, sizes and timestamps differ per host).
export const LABS = {
  "SUSE-SCA-d15s3": {
    "title": "Lab: 15.3 The graphical manager and the updates",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "What can be updated",
      "Read the versions",
      "Apply the patches",
      "Roll the last transaction back"
    ],
    "code": `# 1. The updates that are waiting
sudo zypper list-updates

# 2. Install every patch
sudo zypper patch

# 3. Undo the last transaction
sudo zypper rollback`,
    "output": `Loading repository data...
Reading installed packages...
S | Repository                      | Name           | Current Version     | Available Version   | Arch
--+---------------------------------+----------------+---------------------+---------------------+-----
v | SLE-Module-Basesystem15-SP6-Upd | bash           | 5.2.15-150400.8.3.1 | 5.2.15-150400.8.9.1 | x86_64
v | SLE-Module-Basesystem15-SP6-Upd | kernel-default | 6.4.0-150600.23.30  | 6.4.0-150600.23.33  | x86_64
v | SLE-Module-Basesystem15-SP6-Upd | openssh        | 9.6p1-150600.8.3    | 9.6p1-150600.8.6    | x86_64

Loading repository data...
Reading installed packages...
Resolving package dependencies...
The following 3 patches are going to be installed:
  SUSE-2026-3241  Security update for openssh
  SUSE-2026-3257  Recommended update for kernel-default
  SUSE-2026-3262  Security update for bash
3 patches to install.
Continue? [y/n/v/...? shows all options] (y): y
Retrieving: SUSE-2026-3241-1.noarch.rpm ....................................[done]
(1/3) Installing: SUSE-2026-3241-1.noarch .................................[done]
(2/3) Installing: SUSE-2026-3257-1.noarch .................................[done]
(3/3) Installing: SUSE-2026-3262-1.noarch .................................[done]

Loading repository data...
Reading installed packages...
Resolving package dependencies...
The following package is going to be downgraded:
  bash
1 package to downgrade.
Continue? [y/n/v/...? shows all options] (y): y
(1/1) Installing: bash-5.2.15-150400.8.3.1.x86_64 ....................[done]`
  },
  "SUSE-SCA-d16s1": {
    "title": "Lab: 16.1 The kernel messages and the logging daemon",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The kernel ring buffer",
      "What the log directory holds",
      "Where each facility goes",
      "Read the rules"
    ],
    "code": `# 1. The last thirty kernel messages
dmesg | tail -30

# 2. The log directory
ls -l /var/log/

# 3. The rules that route each facility to a file
cat /etc/rsyslog.conf`,
    "output": `[    0.000000] Linux version 6.4.0-150600.23.30-default (geeko@buildhost) (gcc (SUSE Linux) 13.2.1, GNU ld (GNU Binutils) 2.41.0.20230619-16) #1 SMP PREEMPT_DYNAMIC Thu Nov 21 10:11:22 UTC 2026 (abc1234)
[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-6.4.0-150600.23.30-default root=UUID=3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c splash=silent quiet
[    0.000000] BIOS-provided physical RAM map:
[    0.000000] BIOS-e820: [mem 0x0000000000000000-0x000000000009fbff] usable
[    0.000000] NX (Execute Disable) protection: active
[    0.000000] SMBIOS 2.8 present.
[    0.000000] DMI: QEMU Standard PC (i440FX + PIIX, 1996), BIOS 1.16.2-1 04/01/2014
[    0.000000] Hypervisor detected: KVM
[    0.000000] tsc: Fast TSC calibration using PIT
[    0.000000] e820: update [mem 0x00000000-0x00000fff] usable ==> reserved
[    0.000000] Memory: 3924836K/4194304K available (14336K kernel code, 2124K rwdata, 5520K rodata, 2180K init, 1944K bss, 269468K reserved, 0K cma-reserved)
[    0.000000] CPU: 0 PID: 0 Comm: swapper/0 Not tainted 6.4.0-150600.23.30-default #1 SLE15-SP6
[    0.004000] ACPI: Early table checksum verification disabled
[    0.012000] AppArmor: AppArmor initialized
[    0.028000] Mount-cache hash table entries: 8192 (order: 4, 65536 bytes, linear)
[    0.042000] PCI: Using configuration type 1 for base access
[    0.061000] Freeing unused kernel image (initmem) memory: 2180K
[    0.101000] virtio_blk virtio2: [vda] 41943040 512-byte logical blocks (21.5 GB/20.0 GiB)
[    0.118000]  vda: vda1 vda2 vda3
[    0.142000] Btrfs loaded, zoned=yes, fsverity=yes
[    0.201000] systemd[1]: systemd 254 running in system mode (+PAM -AUDIT -SELINUX +APPARMOR -IMA +SMACK +SECCOMP +GCRYPT +GNUTLS +OPENSSL +ACL +BLKID +CURL +ELFUTILS +FIDO2 +IDN2 -IDN +IPTC +KMOD +LIBCRYPTSETUP +LIBFDISK +PCRE2 +PWQUALITY +P11KIT +QRENCODE +TPM2 +BZIP2 +LZ4 +XZ +ZLIB +ZSTD +BPF_FRAMEWORK -XKBCOMMON +UTMP +SYSVINIT default-hierarchy=hybrid)
[    0.330000] Key type asymmetric registered
[    0.412000] virtio_net virtio0 eno1: renamed from eth0
[    0.520000] xfs: XFS (vda3): Mounting V5 Filesystem
[    0.701000] BTRFS info (device vda2): using crc32c (crc32c-intel) checksum algorithm
[    0.702000] BTRFS info (device vda2): disk space caching is enabled
[    1.102000] audit: type=1400 audit(1796634131.123:2): apparmor="STATUS" operation="profile_load" profile="unconfined" name="klogd" pid=512 comm="apparmor_parser"
[    1.204000] e1000e: eno1 NIC Link is Up 1000 Mbps Full Duplex, Flow Control: None
[    1.304000] systemd[1]: Detected virtualization kvm.
[    9.812000] systemd-journald[700]: Received client request to flush runtime journal.

total 2204
drwxr-xr-x 2 root root    4096 Dec  7 09:02 YaST2
-rw-r----- 1 root root  184320 Dec  7 09:14 messages
-rw-r----- 1 root root   45120 Dec  7 09:10 zypper.log
-rw-r--r-- 1 root root 1126400 Dec  6 22:41 supportconfig.log
-rw-r--r-- 1 root root   12288 Dec  7 09:02 cron
drwxr-xr-x 2 root root    4096 Dec  7 08:02 journal
-rw-r--r-- 1 root root       0 Dec  7 08:02 warn
-rw-r--r-- 1 root root       0 Dec  7 08:02 boot.log

# rsyslog configuration file
$ModLoad imuxsock
$ModLoad imjournal
$WorkDirectory /var/spool/rsyslog
$ActionFileDefaultTemplate RSYSLOG_TraditionalFileFormat
*.info;mail.none;authpriv.none;cron.none                /var/log/messages
authpriv.*                                              /var/log/secure
mail.*                                                  -/var/log/mail
cron.*                                                  /var/log/cron
*.emerg                                                 :omusrmsg:*
# Include all config files in /etc/rsyslog.d/
$IncludeConfig /etc/rsyslog.d/*.conf`
  },
  "SUSE-SCA-d16s2": {
    "title": "Lab: 16.2 Rotating the logs and the journal",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The rotation policy",
      "Per-service policies",
      "One unit's journal",
      "How much space it takes"
    ],
    "code": `# 1. The system wide rotation policy
cat /etc/logrotate.conf

# 2. The policies the packages drop in
ls /etc/logrotate.d/

# 3. One unit's journal for this boot
journalctl -u sshd -b

# 4. The space the journal takes on disk
journalctl --disk-usage`,
    "output": `# see "man logrotate" for details
# rotate log files weekly
weekly
# keep 4 weeks worth of backlogs
rotate 4
# create new (empty) log files after rotating old ones
create
# use date as a suffix of the rotated file
dateext
# uncomment this if you want your log files compressed
compress
# packages drop log rotation information into this directory
include /etc/logrotate.d
# systemd-tmpfiles uses logrotate
/var/log/wtmp {
    missingok
    monthly
    create 0664 root utmp
    rotate 1
}

apache2
bootlog
chrony
cups
firewalld
nginx
samba
sssd
wicked
zypper

Dec 07 09:02:11 sles15 systemd[1]: Starting OpenSSH Daemon...
Dec 07 09:02:11 sles15 sshd-gen-keys[801]: Missing privilege separation directory: /run/sshd
Dec 07 09:02:11 sles15 sshd[812]: Server listening on 0.0.0.0 port 22.
Dec 07 09:02:11 sles15 sshd[812]: Server listening on :: port 22.
Dec 07 09:02:12 sles15 systemd[1]: Started OpenSSH Daemon.
Dec 07 09:31:40 sles15 sshd[2488]: Accepted publickey for admin from 192.168.1.20 port 51234 ssh2: ED25519 SHA256:q3Vk2mQpL9xR

Archived and active journals take up 128.0M in the file system.`
  },
  "SUSE-SCA-d16s3": {
    "title": "Lab: 16.3 The support bundle",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Collect the bundle",
      "Find the archive",
      "List its contents",
      "Read the totals"
    ],
    "code": `# 1. Collect the system information
sudo supportconfig

# 2. The archive that was produced
ls -l /var/log/supportconfig/

# 3. What is inside it
unzip -l /var/log/supportconfig/sccp-*.zip`,
    "output": `supportconfig started at Mon Dec  7 10:02:11 2026
Basic Server Information
  Hostname: sles15
  Kernel: 6.4.0-150600.23.30-default
  SUSE Linux Enterprise Server 15 SP6
Gathering information
  rpm -qa
  systemd journal
  network
  logs
Creating the supportconfig archive
  sccp-sles15-20261207-1002.zip

total 4
-rw------- 1 root root 1843200 Dec  7 10:03 sccp-sles15-20261207-1002.zip

Archive:  /var/log/supportconfig/sccp-sles15-20261207-1002.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
     2846  2026-12-07 10:02   sccp-sles15-20261207-1002/passwd.txt
     1923  2026-12-07 10:02   sccp-sles15-20261207-1002/group.txt
    45120  2026-12-07 10:02   sccp-sles15-20261207-1002/rpms.txt
     1284  2026-12-07 10:02   sccp-sles15-20261207-1002/system.txt
   184320  2026-12-07 10:02   sccp-sles15-20261207-1002/messages.txt
     9214  2026-12-07 10:02   sccp-sles15-20261207-1002/network.txt
     4096  2026-12-07 10:02   sccp-sles15-20261207-1002/boot.txt
   112640  2026-12-07 10:02   sccp-sles15-20261207-1002/dmesg.txt
   245760  2026-12-07 10:03   sccp-sles15-20261207-1002/journal.txt
     8192  2026-12-07 10:03   sccp-sles15-20261207-1002/proc.txt
---------                     -------
   615395                     10 files`
  }
};
