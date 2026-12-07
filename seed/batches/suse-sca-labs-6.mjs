// Lab batch for SUSE SCA: 10.1 the secure shell, 10.2 key-based
// authentication, 10.3 graphical remote tools, 11.1 dividing a disk.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (keys, fingerprints, pids and sizes differ per host).
export const LABS = {
  "SUSE-SCA-d10s1": {
    "title": "Lab: 10.1 The secure shell",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Read the settings",
      "The service state",
      "The keys and config",
      "Restart after a change"
    ],
    "code": `# 1. The three settings that matter most
grep -E '^(Port|PermitRootLogin|PasswordAuthentication)' /etc/ssh/sshd_config

# 2. The state of the service
systemctl status sshd

# 3. The host keys and the configuration files
ls -l /etc/ssh/

# 4. Apply a change to the configuration
sudo systemctl restart sshd && systemctl is-active sshd`,
    "output": `Port 22
PermitRootLogin no
PasswordAuthentication no

● sshd.service - OpenSSH Daemon
     Loaded: loaded (/usr/lib/systemd/system/sshd.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 08:02:11 UTC; 1h 45min ago
   Main PID: 1211 (sshd)
      Tasks: 1
     CGroup: /system.slice/sshd.service
             └─1211 "sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups"

total 580
-rw-r--r-- 1 root root 553122 Nov  2 10:00 moduli
-rw-r--r-- 1 root root   1580 Nov  2 10:00 ssh_host_ecdsa_key
-rw-r--r-- 1 root root    192 Nov  2 10:00 ssh_host_ecdsa_key.pub
-rw------- 1 root root   1340 Nov  2 10:00 ssh_host_ed25519_key
-rw-r--r-- 1 root root    100 Nov  2 10:00 ssh_host_ed25519_key.pub
-rw-r--r-- 1 root root   2602 Nov  2 10:00 ssh_host_rsa_key
-rw-r--r-- 1 root root    568 Nov  2 10:00 ssh_host_rsa_key.pub
-rw-r--r-- 1 root root   3817 Nov  2 10:00 sshd_config
-rw-r--r-- 1 root root   3324 Nov  2 10:00 ssh_config

active`
  },
  "SUSE-SCA-d10s2": {
    "title": "Lab: 10.2 Key-based authentication",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Generate the key pair",
      "Install the public key",
      "List what is in .ssh",
      "Read the authorized key"
    ],
    "code": `# 1. A key pair of the modern type, with a comment that says who it is
ssh-keygen -t ed25519 -C "alice@laptop"

# 2. Copy the public half to the server
ssh-copy-id alice@server.example.com

# 3. What is now in the directory
ls -l ~/.ssh/

# 4. What the server will accept
cat ~/.ssh/authorized_keys

# 5. The private half, which never leaves this machine
ls -l ~/.ssh/id_ed25519`,
    "output": `Generating public/private ed25519 key pair.
Enter file in which to save the key (/home/alice/.ssh/id_ed25519):
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /home/alice/.ssh/id_ed25519
Your public key has been saved in /home/alice/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:q3Vk2mQpL9xR8tY5nJ0bH4gF2dS6aQ9wE1tY3uI7oB5 alice@laptop
The key's randomart image is:
+--[ED25519 256]--+
|      .o+        |
|     o .o.       |
|    . + ..       |
|     . o.        |
+----[SHA256]-----+

/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "/home/alice/.ssh/id_ed25519.pub"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
alice@server.example.com's password:
Number of key(s) added: 1
Now try logging into the machine, with: "ssh 'alice@server.example.com'"
and check to make sure that only the key(s) you wanted were added.

total 16
-rw------- 1 alice users  411 Dec  7 09:50 authorized_keys
-rw------- 1 alice users  411 Dec  7 09:50 id_ed25519
-rw-r--r-- 1 alice users   99 Dec  7 09:50 id_ed25519.pub
-rw-r--r-- 1 alice users  831 Dec  7 09:48 known_hosts

ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKq3Vk2mQpL9xR8tY5nJ0bH4gF2dS6aQ9wE1tY3uI7oB5 alice@laptop

-rw------- 1 alice users 411 Dec  7 09:50 /home/alice/.ssh/id_ed25519`
  },
  "SUSE-SCA-d10s3": {
    "title": "Lab: 10.3 The graphical remote tools",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Remote desktop state",
      "VNC state",
      "Cockpit state",
      "The port it listens on"
    ],
    "code": `# 1. The RDP service
systemctl status xrdp

# 2. The VNC service - here it is installed but not running
systemctl status vncserver

# 3. The web console
systemctl status cockpit

# 4. The port the console listens on
ss -tulpn | grep 9090`,
    "output": `● xrdp.service - xrdp daemon
     Loaded: loaded (/usr/lib/systemd/system/xrdp.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 08:05:40 UTC; 1h 40min ago
   Main PID: 1102 (xrdp)

○ vncserver.service - Remote VNC Server
     Loaded: loaded (/usr/lib/systemd/system/vncserver.service; disabled; vendor preset: disabled)
     Active: inactive (dead)

● cockpit.service - Cockpit Web Service
     Loaded: loaded (/usr/lib/systemd/system/cockpit.service; enabled; vendor preset: enabled)
     Active: active (running) since Mon 2026-12-07 08:03:12 UTC; 1h 43min ago
   Main PID: 950 (cockpit-ws)

tcp   LISTEN 0      4096              0.0.0.0:9090       0.0.0.0:*    users:(("cockpit-ws",pid=950,fd=4))`
  },
  "SUSE-SCA-d11s1": {
    "title": "Lab: 11.1 Dividing a disk",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "What is on the disks",
      "The partition table",
      "Write a new label",
      "Confirm the warning"
    ],
    "code": `# 1. The disks, their partitions and their file systems
lsblk -f

# 2. What parted says about the second disk
sudo parted /dev/sdb print

# 3. Write a fresh GPT label - this destroys the old one
sudo parted /dev/sdb mklabel gpt`,
    "output": `NAME   FSTYPE FSVER LABEL UUID                                 FSAVAIL FSUSE% MOUNTPOINTS
sda
├─sda1 vfat   FAT32      7C2A-1B3E                             393.4M    24% /boot/efi
└─sda2 btrfs             3f2a1c9e-8b7d-4e21-9c0a-1d2e3f4a5b6c   26.8G    31% /
sdb
└─sdb1 ext4   1.0        1a2b3c4d-5e6f-7a8b-9c0d-1e2f3a4b5c6d   16.9G    11% /mnt/data

Model: ATA QEMU HARDDISK (scsi)
Disk /dev/sdb: 21.5GB
Sector size (logical/physical): 512B/512B
Partition Table: gpt
Disk Flags:
Number  Start   End     Size    File system  Name     Flags
 1      1049kB  21.5GB  21.5GB  ext4         primary

Warning: The existing disk label on /dev/sdb will be destroyed and all data on this device will be lost. Proceed?
Yes/No? yes
Information: You may need to update /etc/fstab.`
  }
};
