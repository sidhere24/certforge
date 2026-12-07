// Lab batch for the CompTIA A+ course: 6.2 the Windows command line and
// 6.3 the Linux command line.
//
// Every command is one the lesson itself names (the objectives list in 6.2 and
// 6.3); the transcripts are representative output for a bench machine, with
// host names, addresses and versions that are consistent with each other.
export const LABS = {
  "CT-A-PLUS-d6s2": {
    "title": "Lab: 6.2 Installing, upgrading and driving Windows from the command line",
    "shell_type": "cmd · Windows",
    "arch_flow": [
      "Identify the host",
      "Navigate and list",
      "Read the network configuration",
      "Resolve a name and check the disk"
    ],
    "code": `# 1. Which machine am I on?
hostname

# 2. Where am I, and what is in this directory?
cd
dir

# 3. The network configuration of this machine
ipconfig

# 4. Resolve a name to an address
nslookup comptia.org

# 5. Check the file system for errors (read-only without /f)
chkdsk`,
    "output": `DESKTOP-7QK2M1L

C:\\Users\\tech

 Volume in drive C has no label.
 Volume Serial Number is 7A3E-91C5
 Directory of C:\\Users\\tech
12/07/2026  09:14 AM    <DIR>          .
12/07/2026  09:14 AM    <DIR>          ..
12/02/2026  04:20 PM    <DIR>          Desktop
12/02/2026  04:20 PM    <DIR>          Documents
12/06/2026  08:45 AM    <DIR>          Downloads
12/05/2026  11:02 AM             1,204 notes.txt
               1 File(s)          1,204 bytes
               5 Dir(s)  84,213,760,000 bytes free

Windows IP Configuration
Ethernet adapter Ethernet:
   Connection-specific DNS Suffix  . : litware.local
   Link-local IPv6 Address . . . . . : fe80::a9c3:4f21:8b6e:1d54%12
   IPv4 Address. . . . . . . . . . . : 192.168.1.20
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1

Server:  dns.litware.local
Address:  192.168.1.10
Non-authoritative answer:
Name:    comptia.org
Address:  104.18.22.19

The type of the file system is NTFS.
Volume label is OS.
WARNING!  F parameter not specified.
Running CHKDSK in read-only mode.
Stage 1: Examining basic file system structure ...
  412160 file records processed.
Stage 2: Examining file name linkage ...
  518922 index entries processed.
Stage 3: Examining security descriptors ...
Windows has scanned the file system and found no problems.
No further action is required.
 499712000 KB total disk space.
 201337312 KB in 356210 files.
    812380 KB in 98652 indexes.
         0 KB in bad sectors.
   1138424 KB in use by the system.
 297260884 KB available on disk.
      4096 bytes in each allocation unit.
 124928000 total allocation units on disk.
  74315221 allocation units available on disk.`,
  },
  "CT-A-PLUS-d6s3": {
    "title": "Lab: 6.3 macOS and Linux: the tools the technician uses",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "List and read files",
      "Check disk space",
      "Inspect the network and DNS",
      "Update packages with sudo"
    ],
    "code": `# 1. File management: list a directory with its permissions
ls -l /var/log

# 2. Information: read a configuration file
cat /etc/os-release

# 3. Information: how full are the file systems?
df -h

# 4. Network: the addresses on this machine
ip addr

# 5. Network: resolve a name with the DNS client
dig comptia.org

# 6. Administrative and package management: refresh the package lists as root
sudo apt update`,
    "output": `total 2056
drwxr-xr-x  2 root      root      4096 Dec  1 00:00 apt
-rw-r-----  1 root      adm     812340 Dec  7 09:12 auth.log
drwxr-xr-x  2 root      root      4096 Dec  7 09:10 journal
-rw-r-----  1 root      adm     402118 Dec  7 09:14 syslog
-rw-r--r--  1 root      root     10420 Dec  6 18:40 dpkg.log

PRETTY_NAME="Ubuntu 24.04.1 LTS"
NAME="Ubuntu"
VERSION_ID="24.04"
VERSION="24.04.1 LTS (Noble Numbat)"
VERSION_CODENAME=noble
ID=ubuntu
ID_LIKE=debian
HOME_URL="https://www.ubuntu.com/"

Filesystem      Size  Used Avail Use% Mounted on
tmpfs           1.6G  1.8M  1.6G   1% /run
/dev/sda2        98G   42G   51G  46% /
tmpfs           7.9G     0  7.9G   0% /dev/shm
/dev/sda1       511M  6.1M  505M   2% /boot/efi

1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
2: enp3s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 3c:52:82:1a:6f:04 brd ff:ff:ff:ff:ff:ff
    inet 192.168.1.24/24 brd 192.168.1.255 scope global dynamic enp3s0
       valid_lft 86142sec preferred_lft 86142sec

; <<>> DiG 9.18.28-0ubuntu0.24.04.1-Ubuntu <<>> comptia.org
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 42117
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; QUESTION SECTION:
;comptia.org.			IN	A
;; ANSWER SECTION:
comptia.org.		300	IN	A	104.18.22.19
;; Query time: 24 msec
;; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)
;; WHEN: Mon Dec 07 09:16:44 UTC 2026
;; MSG SIZE  rcvd: 56

[sudo] password for tech:
Hit:1 http://archive.ubuntu.com/ubuntu noble InRelease
Hit:2 http://archive.ubuntu.com/ubuntu noble-updates InRelease
Hit:3 http://security.ubuntu.com/ubuntu noble-security InRelease
Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
All packages are up to date.`,
  },
};
