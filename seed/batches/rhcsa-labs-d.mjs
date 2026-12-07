// Lab batch for RHCSA: 3.1 (script arguments), 3.2 (conditionals), 3.3
// (loops), 4.1 (boot targets) and 4.2 (boot recovery).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: kernel versions, dates and ids differ per machine, but the
// shape and every field name are real.
export const LABS = {
  "RHCSA-d3s1": {
    "title": "Lab 3.1: Arguments, read and exit status",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read a value from the operator",
      "Run the script with no argument",
      "Run it with a host name",
      "Inspect the exit status"
    ],
    "code": `# 1. Ask the operator for a value
read -p "Enter the hostname: " host; echo "checking $host"

# 2. The script with no argument: usage, then exit 1
./hostcheck.sh

# 3. The script with one argument: grep the name in /etc/hosts
./hostcheck.sh web01

# 4. The exit status of the last command
echo $?`,
    "output": `Enter the hostname: web01
checking web01

usage: ./hostcheck.sh <hostname>

192.0.2.10	web01 web01.example.com

0`,
  },
  "RHCSA-d3s2": {
    "title": "Lab 3.2: Conditionals with test expressions",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Compare a string",
      "Test a missing directory",
      "Require two tests at once",
      "Test a command's status"
    ],
    "code": `# 1. Compare a string value
user=root; if [ "$user" = "root" ]; then echo "this is root"; else echo "this is not root"; fi

# 2. A directory that does not exist
target=/srv/nfs; if [ ! -d "$target" ]; then echo "$target does not exist"; fi

# 3. Two tests must both be true
target=/tmp; if [ -w "$target" ] && [ -x "$target" ]; then echo "ready to write"; fi

# 4. The condition can be the status of a command
if systemctl is-active --quiet sshd; then echo "sshd is running"; fi`,
    "output": `this is root

/srv/nfs does not exist

ready to write

sshd is running`,
  },
  "RHCSA-d3s3": {
    "title": "Lab 3.3: Loops and command substitution",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Repeat a body five times",
      "Loop over files",
      "Read a file line by line",
      "Capture command output"
    ],
    "code": `# 1. Repeat a body five times
for i in {1..5}; do echo "pass $i"; done

# 2. Run a body once per file
for file in /etc/hosts /etc/fstab; do ls -lh "$file"; done

# 3. Read /etc/passwd line by line and report the admin lines
while read line; do case "$line" in *admin*) echo "found: $line" ;; esac; done < /etc/passwd

# 4. Command substitution: use the output of wc as a value
count=$(wc -l < /etc/passwd); echo "there are $count account lines"`,
    "output": `pass 1
pass 2
pass 3
pass 4
pass 5

-rw-r--r--. 1 root root 158 Jan 12  2026 /etc/hosts
-rw-r--r--. 1 root root 680 Dec  7 10:14 /etc/fstab

found: admin:x:1000:1000:Admin:/home/admin:/bin/bash

there are 47 account lines`,
  },
  "RHCSA-d4s1": {
    "title": "Lab 4.1: Boot targets and shutdown",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read the default target",
      "Change it for the next boot",
      "Confirm the change",
      "Schedule a shutdown"
    ],
    "code": `# 1. Which target does the system boot into?
systemctl get-default

# 2. Make the next boot go to multi-user
systemctl set-default multi-user.target

# 3. Read it back
systemctl get-default

# 4. Warn the users before the maintenance window
shutdown +10`,
    "output": `graphical.target

Removed "/etc/systemd/system/default.target".
Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/multi-user.target.

multi-user.target

Shutdown scheduled for Mon 2026-12-07 10:55:00 UTC, use 'shutdown -c' to cancel.`,
  },
  "RHCSA-d4s2": {
    "title": "Lab 4.2: Rescue access and the bootloader record",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read the boot entries",
      "Enter the rescue root",
      "Reset the root password",
      "Request an SELinux relabel"
    ],
    "code": `# 1. What the bootloader has recorded
grubby --info=ALL

# 2. From the rescue shell: change root inside /sysroot
chroot /sysroot passwd root

# 3. Every file's label may have changed, so ask for a relabel at boot
touch /sysroot/.autorelabel && ls -l /sysroot/.autorelabel`,
    "output": `index=0
kernel="/boot/vmlinuz-6.12.0-32.el10.x86_64"
args="ro rhgb quiet"
root="/dev/mapper/rhel-root"
initrd="/boot/initramfs-6.12.0-32.el10.x86_64.img"
title="Red Hat Enterprise Linux (6.12.0-32.el10.x86_64) 10.0 (Coughlan)"
id="a1b2c3d4e5f6a7b8-6.12.0-32.el10.x86_64"

Changing password for user root.
New password:
Retype new password:
passwd: all authentication tokens updated successfully.

-rw-r--r--. 1 root root 0 Dec  7 10:48 /sysroot/.autorelabel`,
  },
};
