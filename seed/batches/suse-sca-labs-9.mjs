// Lab batch for SUSE SCA: 14.2 configuring the network, 14.3 testing and
// resolving, 15.1 the package tools, 15.2 the repositories.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (packages, versions and addresses differ per host).
export const LABS = {
  "SUSE-SCA-d14s2": {
    "title": "Lab: 14.2 Configuring the network",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "wicked's view",
      "The service status",
      "The kernel's view",
      "A temporary change"
    ],
    "code": `# 1. What wicked has configured
wicked show

# 2. Is the service running?
wicked status

# 3. The addresses the kernel has
ip addr show

# 4. The routing table
ip route show

# 5. Add an address and bring the link up, then look at it
sudo ip addr add 192.168.1.20/24 dev eno1 && sudo ip link set eno1 up && ip addr show eno1`,
    "output": `lo              up
      link:     #1, state up
eno1            up
      addr:     192.168.1.10/24
      route:    192.168.1.0/24
      route:    default via 192.168.1.1
eno2            down

wicked: running

1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: eno1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
    link/ether 52:54:00:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.10/24 brd 192.168.1.255 scope global eno1
       valid_lft forever preferred_lft forever

default via 192.168.1.1 dev eno1 proto static
192.168.1.0/24 dev eno1 proto kernel scope link src 192.168.1.10

2: eno1: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc pfifo_fast state UP group default qlen 1000
    link/ether 52:54:00:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.10/24 brd 192.168.1.255 scope global eno1
       valid_lft forever preferred_lft forever
    inet 192.168.1.20/24 scope global secondary eno1
       valid_lft forever preferred_lft forever`
  },
  "SUSE-SCA-d14s3": {
    "title": "Lab: 14.3 Testing the network and resolving names",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Reach the gateway",
      "Trace the path",
      "Ask the resolver",
      "The local configuration"
    ],
    "code": `# 1. Three packets to the gateway
ping -c 3 192.168.1.1

# 2. The path to a name
traceroute example.com

# 3. What the DNS says
dig example.com

# 4. Where the resolver is configured
cat /etc/resolv.conf

# 5. The name of this machine
cat /etc/hostname

# 6. Every listening socket and its process
ss -tulpn`,
    "output": `PING 192.168.1.1 (192.168.1.1) 56(84) bytes of data.
64 bytes from 192.168.1.1: icmp_seq=1 ttl=64 time=0.412 ms
64 bytes from 192.168.1.1: icmp_seq=2 ttl=64 time=0.398 ms
64 bytes from 192.168.1.1: icmp_seq=3 ttl=64 time=0.401 ms
--- 192.168.1.1 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
rtt min/avg/max/mdev = 0.398/0.403/0.412/0.006 ms

traceroute to example.com (93.184.216.34), 30 hops max, 60 byte packets
 1  _gateway (192.168.1.1)  0.421 ms  0.388 ms  0.372 ms
 2  10.0.0.1 (10.0.0.1)  6.212 ms  6.178 ms  6.144 ms
 3  ae1-0.example.net (203.0.113.9)  11.902 ms  11.871 ms  11.842 ms
 4  93.184.216.34 (93.184.216.34)  18.334 ms  18.301 ms  18.270 ms

; <<>> DiG 9.18.24 <<>> example.com
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 42871
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; OPT PSEUDOSECTION:
; EDNS: version: 0, flags:; udp: 1232
;; QUESTION SECTION:
;example.com.			IN	A
;; ANSWER SECTION:
example.com.		3600	IN	A	93.184.216.34
;; Query time: 14 msec
;; SERVER: 192.168.1.1#53(192.168.1.1)
;; WHEN: Mon Dec 07 09:52:14 UTC 2026
;; MSG SIZE  rcvd: 56

nameserver 192.168.1.1
search example.com

sles15

Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process
udp   UNCONN 0      0          0.0.0.0:68        0.0.0.0:*    users:(("wickedd-dhcp4",pid=901,fd=9))
tcp   LISTEN 0      128        0.0.0.0:22        0.0.0.0:*    users:(("sshd",pid=812,fd=3))
tcp   LISTEN 0      511        0.0.0.0:80        0.0.0.0:*    users:(("nginx",pid=2211,fd=6))
tcp   LISTEN 0      128           [::]:22           [::]:*    users:(("sshd",pid=812,fd=4))`
  },
  "SUSE-SCA-d15s1": {
    "title": "Lab: 15.1 The package tools",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "List the installed packages",
      "Read one package's record",
      "Which package owns a file",
      "Install, remove, refresh"
    ],
    "code": `# 1. The installed packages, at the top of the list
rpm -qa | head

# 2. Everything recorded about one of them
rpm -qi bash

# 3. Which package owns this file
rpm -qf /usr/bin/bash

# 4. Install a package with zypper
sudo zypper install vim

# 5. Remove it again
sudo zypper remove vim

# 6. Refresh the repository metadata
sudo zypper refresh`,
    "output": `aaa_base-84.87+git20180409.04c9dae-150300.10.3.1.x86_64
aaa_base-extras-84.87+git20180409.04c9dae-150300.10.3.1.x86_64
acl-2.3.1-150300.10.3.1.x86_64
apparmor-4.0.1-150600.1.2.x86_64
apparmor-abstractions-4.0.1-150600.1.2.x86_64
apparmor-parser-4.0.1-150600.1.2.x86_64
audit-3.1.2-150600.1.1.x86_64
autofs-5.1.9-150600.1.1.x86_64
bash-5.2.15-150400.8.3.1.x86_64
bash-completion-2.11-150600.1.1.noarch

Name        : bash
Version     : 5.2.15
Release     : 150400.8.3.1
Architecture: x86_64
Install Date: Mon Nov  2 10:00:00 2026
Group       : System/Shells
Size        : 1585234
License     : GPL-3.0-or-later
Signature   : RSA/SHA256, Mon Oct 20 08:12:00 2026, Key ID 70af9e8139db7c82
Source RPM  : bash-5.2.15-150400.8.3.1.src.rpm
Build Date  : Fri Oct 17 11:20:00 2026
Packager    : https://bugzilla.suse.com
URL         : https://www.gnu.org/software/bash/
Summary     : The standard GNU Bourne again shell
Description :
The GNU Bourne Again Shell (Bash) is a shell compatible with sh.
Distribution: SUSE Linux Enterprise Server 15 SP6

bash-5.2.15-150400.8.3.1.x86_64

Loading repository data...
Reading installed packages...
Resolving package dependencies...
The following NEW package is going to be installed:
  vim
1 new package to install.
Retrieving package vim-9.0.1588-150000.5.28.1.x86_64  (1.8 MiB), 102.3 KiB
Retrieving: vim-9.0.1588-150000.5.28.1.x86_64.rpm ..........[done]
Checking for file conflicts: .............................................[done]
(1/1) Installing: vim-9.0.1588-150000.5.28.1.x86_64 ....................[done]

Reading installed packages...
Resolving package dependencies...
The following package is going to be REMOVED:
  vim
1 package to remove.
After the operation, 3.2 MiB will be freed.
Continue? [y/n/v/...? shows all options] (y): y
(1/1) Removing vim-9.0.1588-150000.5.28.1.x86_64 ......................[done]

Repository 'SLE-Module-Basesystem15-SP6-Updates' is up to date.
Repository 'SLE-Module-Server-Applications15-SP6-Pool' is up to date.
All repositories have been refreshed.`
  },
  "SUSE-SCA-d15s2": {
    "title": "Lab: 15.2 The repositories",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "List the repositories",
      "Add one",
      "Read its settings",
      "Refresh the metadata"
    ],
    "code": `# 1. Every configured repository
sudo zypper repos

# 2. Add one by URI, with an alias
sudo zypper ar https://download.example.com/suse/ repo-example

# 3. Fetch the metadata of all of them
sudo zypper refresh`,
    "output": `#  | Alias                            | Name                          | Enabled | GPG Check | Refresh
---+----------------------------------+-------------------------------+---------+-----------+--------
 1 | SLE-Module-Basesystem15-SP6-Pool  | Basesystem Module (Pool)      | Yes     | (r ) Yes  | No
 2 | SLE-Module-Basesystem15-SP6-Upd   | Basesystem Module (Updates)   | Yes     | (r ) Yes  | Yes
 3 | SLE-Module-Server-Applications   | Server Applications (Pool)    | Yes     | (r ) Yes  | No

Adding repository 'repo-example' ......................................[done]
Repository 'repo-example' successfully added
URI         : https://download.example.com/suse/
Enabled     : Yes
GPG Check   : Yes
Autorefresh : No

Repository 'repo-example' is up to date.
All repositories have been refreshed.`
  }
};
