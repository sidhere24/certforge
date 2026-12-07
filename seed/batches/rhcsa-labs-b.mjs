// Lab batch for RHCSA: 2.2 (RPM/DNF) and 10.1 (firewalld).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: versions, ids and dates differ per machine, but the shape and
// every field name are real.
export const LABS = {
  "RHCSA-d2s2": {
    "title": "Lab 2.2: RPM and DNF - install, query the owner, update, undo",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Install with DNF",
      "Ask RPM who owns a file",
      "Update and read the history",
      "Undo the transaction"
    ],
    "code": `# 1. Install a package with DNF
dnf install -y httpd

# 2. Which package owns this file?
rpm -qf /usr/lib64/libssl.so.3

# 3. Update the host, then look at the transaction history
dnf update
dnf history

# 4. Undo the last transaction
dnf history undo last`,
    "output": `Dependencies resolved.
================================================================================
 Package          Architecture   Version               Repository        Size
================================================================================
Installing:
 httpd            x86_64         2.4.62-2.el10         rhel-10-baseos     47 k
Installing dependencies:
 httpd-core       x86_64         2.4.62-2.el10         rhel-10-baseos    1.3 M
 httpd-filesystem  noarch        2.4.62-2.el10         rhel-10-baseos     17 k
================================================================================
Complete!

openssl-libs-1:3.2.2-9.el10.x86_64

Dependencies resolved.
================================================================================
 Package        Architecture  Version                 Repository         Size
================================================================================
Upgrading:
 kernel-core    x86_64        6.12.0-32.el10          rhel-10-baseos     31 M
 openssl-libs   x86_64        1:3.2.2-10.el10         rhel-10-baseos    2.2 M
================================================================================
Upgrade  2 Packages
Complete!

ID     | Command line             | Date and time    | Action(s)      | Altered
-------------------------------------------------------------------------------
     4 | update                   | 2026-12-07 10:10 | Upgrade        |    2
     3 | install -y httpd         | 2026-12-07 10:08 | Install        |    3

Undoing transaction 4, from Mon 07 Dec 2026 10:10:44 UTC
    Upgrade kernel-core-6.12.0-31.el10.x86_64 @rhel-10-baseos
    Upgrade openssl-libs-1:3.2.2-9.el10.x86_64 @rhel-10-baseos
Complete!`,
  },
  "RHCSA-d10s1": {
    "title": "Lab 10.1: firewalld - permanent zone changes, reload, and the running state",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Change the permanent config",
      "Reload into the running config",
      "Read the active zones",
      "Remove a service for good"
    ],
    "code": `# 1. Bind an interface to a zone permanently, then apply it
firewall-cmd --permanent --zone=trusted --change-interface=ens4
firewall-cmd --reload

# 2. Which zones are active, and what is bound to them?
firewall-cmd --get-active-zones

# 3. The default zone
firewall-cmd --get-default-zone

# 4. Remove a service from the stored rules and see the difference
firewall-cmd --list-services
firewall-cmd --remove-service=http --permanent --reload
firewall-cmd --list-services`,
    "output": `success

success

trusted
  interfaces: ens4
public
  interfaces: ens3

public

cockpit dhcpv6-client http ssh

success

cockpit dhcpv6-client ssh`,
  },
};
