// Lab batch 3 for CompTIA Linux+ (XK0-006): 4.2 Python basics, 4.3 automation
// and Git, 5.1 system monitoring and storage troubleshooting, 5.2 networking
// and security troubleshooting, 5.3 performance and resource analysis.
//
// Every command is one the lesson itself teaches (its content, its tasks or a
// worked answer); the transcripts are representative output from a typical
// Linux host, not copied from one machine.
export const LABS = {
  "CT-LINUX-PLUS-d4s2": {
    "title": "Lab: 4.2 Python Basics",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Check the interpreter",
      "Install a package",
      "Freeze the environment",
      "Run the report script"
    ],
    "code": `# 1. Which Python 3 is actually installed
python3 --version

# 2. Install a dependency into the active environment
python3 -m pip install requests

# 3. What the environment now contains
python3 -m pip list

# 4. Record it reproducibly and read the file back
python3 -m pip freeze > requirements.txt && cat requirements.txt

# 5. Run the script the lesson builds
python3 report.py Alice Bob Alice`,
    "output": `Python 3.12.3

Collecting requests
  Using cached requests-2.32.3-py3-none-any.whl.metadata (4.6 kB)
Collecting charset-normalizer<4,>=2 (from requests)
  Using cached charset_normalizer-3.4.0-cp312-cp312-manylinux1_x86_64.whl.metadata (34 kB)
Collecting idna<4,>=2.5 (from requests)
  Using cached idna-3.10-py3-none-any.whl.metadata (7.1 kB)
Collecting urllib3<3,>=1.21.1 (from requests)
  Using cached urllib3-2.2.3-py3-none-any.whl.metadata (6.7 kB)
Collecting certifi>=2017.4.17 (from requests)
  Using cached certifi-2024.8.30-py3-none-any.whl.metadata (2.5 kB)
Downloading requests-2.32.3-py3-none-any.whl (64 kB)
Installing collected packages: urllib3, idna, charset-normalizer, certifi, requests
Successfully installed certifi-2024.8.30 charset-normalizer-3.4.0 idna-3.10 requests-2.32.3 urllib3-2.2.3

Package            Version
------------------ -----------
certifi            2024.8.30
charset-normalizer 3.4.0
idna               3.10
pip                24.0
requests           2.32.3
setuptools         68.1.2
urllib3            2.2.3

certifi==2024.8.30
charset-normalizer==3.4.0
idna==3.10
requests==2.32.3
urllib3==2.2.3

{
  "status": "ok",
  "names": [
    "Alice",
    "Bob"
  ]
}`
  },
  "CT-LINUX-PLUS-d4s3": {
    "title": "Lab: 4.3 Automation, Version Control, and AI Best Practices",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Create the feature branch",
      "Review status and diff",
      "Commit the playbook",
      "Tag the release and read the log"
    ],
    "code": `# 1. Isolate the work on a feature branch
git checkout -b feature

# 2. What is changed but not staged
git status
git diff site.yml

# 3. Stage the new playbook and commit it
git add deploy.yml && git commit -m "Add deploy playbook"

# 4. Mark the release, then read the history
git tag v1.0.0 && git tag
git log --oneline`,
    "output": `Switched to a new branch 'feature'

On branch feature
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   site.yml
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	deploy.yml
no changes added to commit (use "git add" and/or "git commit -a")

diff --git a/site.yml b/site.yml
index 3f1a2b4..9c8d7e6 100644
--- a/site.yml
+++ b/site.yml
@@ -1,4 +1,9 @@
 - hosts: webservers
   become: true
-  tasks: []
+  tasks:
+    - name: Install nginx
+      ansible.builtin.package:
+        name: nginx
+        state: present

[feature 5e2f1a9] Add deploy playbook
 1 file changed, 8 insertions(+)
 create mode 100644 deploy.yml

v1.0.0

5e2f1a9 (HEAD -> feature, tag: v1.0.0) Add deploy playbook
8b3c2d1 (main) Initial Ansible inventory`
  },
  "CT-LINUX-PLUS-d5s1": {
    "title": "Lab: 5.1 System Monitoring and Hardware/Storage Troubleshooting",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Read the load average",
      "Look for kernel errors",
      "Read the service journal",
      "Check disk health and mounts"
    ],
    "code": `# 1. Uptime and load
uptime

# 2. Kernel messages mentioning errors
dmesg | grep -i error

# 3. The tail of one service's journal
journalctl -u nginx -e

# 4. SMART health of the disk
smartctl -a /dev/sda

# 5. What is mounted right now
findmnt

# 6. Check the spare partition (it is not mounted)
fsck /dev/sdb1`,
    "output": ` 09:42:11 up 2 days,  3:18,  2 users,  load average: 0.42, 0.35, 0.31

[    1.902114] ata2.00: failed command: READ FPDMA QUEUED
[    1.902318] ata2.00: error: { UNC }
[    1.905671] sd 1:0:0:0: [sdb] tag#12 FAILED Result: hostbyte=DID_OK driverbyte=DRIVER_OK
[    2.118350] EXT4-fs (sdb1): error count since last fsck: 3

Dec 08 09:38:02 host nginx[4822]: 2026/12/08 09:38:02 [error] 4822#4822: *7 open() "/usr/share/nginx/html/missing" failed (2: No such file or directory), client: 192.168.1.31, server: _, request: "GET /missing HTTP/1.1"
Dec 08 09:38:05 host nginx[4822]: 2026/12/08 09:38:05 [error] 4822#4822: *8 upstream timed out (110: Connection timed out) while connecting to upstream, client: 192.168.1.31, request: "GET /api HTTP/1.1", upstream: "http://127.0.0.1:8080/api"
Dec 08 09:39:12 host systemd[1]: nginx.service: Main process exited, code=exited, status=1/FAILURE
Dec 08 09:39:12 host systemd[1]: nginx.service: Failed with result 'exit-code'.

smartctl 7.4 2023-08-01 r5530 [x86_64-linux-6.8.0-45-generic] (local build)
Copyright (C) 2002-23, Bruce Allen, Christian Franke, www.smartmontools.org
=== START OF INFORMATION SECTION ===
Model Family:     Samsung based SSDs
Device Model:     Samsung SSD 870 EVO 1TB
Serial Number:    S5Y2NX0R123456
LU WWN Device Id: 5 002538 e40123456
Firmware Version: SVT02B6Q
User Capacity:    1,000,204,886,016 bytes [1.00 TB]
Sector Size:      512 bytes logical/physical
Rotation Rate:    Solid State Device
=== START OF READ SMART DATA SECTION ===
SMART overall-health self-assessment test result: PASSED
SMART Attributes Data Structure revision number: 1
ID# ATTRIBUTE_NAME          FLAG     VALUE WORST THRESH TYPE      UPDATED  WHEN_FAILED RAW_VALUE
  5 Reallocated_Sector_Ct   0x0033   100   100   010    Pre-fail  Always       -       0
  9 Power_On_Hours          0x0032   097   097   000    Old_age   Always       -       15412
194 Temperature_Celsius     0x0022   064   050   000    Old_age   Always       -       36 (Min/Max 18/45)

TARGET      SOURCE    FSTYPE OPTIONS
/           /dev/sda2 ext4   rw,relatime
├─/boot     /dev/sda1 ext4   rw,relatime
└─/mnt/data /dev/mapper/vg0-lv_data
                      xfs    rw,relatime

fsck from util-linux 2.39.3
e2fsck 1.47.0 (5-Feb-2023)
/dev/sdb1: clean, 12/1310720 files, 262144/5242880 blocks`
  },
  "CT-LINUX-PLUS-d5s2": {
    "title": "Lab: 5.2 Networking and Security Troubleshooting",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Query DNS directly",
      "Check the resolver",
      "Test the listener",
      "Explain the SELinux denial"
    ],
    "code": `# 1. Ask a name server for the record
dig example.com

# 2. Which servers the system resolver uses
cat /etc/resolv.conf

# 3. Is anything listening on 443?
ss -tlnp | grep :443

# 4. SELinux mode, then why the denial happened
getenforce
audit2why

# 5. Restore the default label on the web root
restorecon -Rv /var/www/html`,
    "output": `; <<>> DiG 9.18.28 <<>> example.com
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 41823
;; flags: qr rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; QUESTION SECTION:
;example.com.			IN	A
;; ANSWER SECTION:
example.com.		300	IN	A	93.184.216.34
;; Query time: 12 msec
;; SERVER: 192.168.1.1#53(192.168.1.1) (UDP)
;; WHEN: Tue Dec 08 09:45:02 UTC 2026
;; MSG SIZE  rcvd: 56

nameserver 192.168.1.1
search lab.local

LISTEN 0      511          0.0.0.0:443       0.0.0.0:*    users:(("nginx",pid=4821,fd=9))

Enforcing

type=AVC msg=audit(1765186200.412:305): avc:  denied  { read } for  pid=5012 comm="nginx" name="index.html" dev="sda2" ino=262148 scontext=system_u:system_r:httpd_t:s0 tcontext=system_u:object_r:user_home_t:s0 tclass=file permissive=0
	Was caused by:
		Missing type enforcement (TE) allow rule.
	You can use audit2allow to generate a loadable module to allow this access.

Relabeled /var/www/html/index.html from system_u:object_r:user_home_t:s0 to system_u:object_r:httpd_sys_content_t:s0
Relabeled /var/www/html/logo.png from system_u:object_r:user_home_t:s0 to system_u:object_r:httpd_sys_content_t:s0`
  },
  "CT-LINUX-PLUS-d5s3": {
    "title": "Lab: 5.3 Performance and Resource Analysis",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Load and CPU count",
      "Memory and swap",
      "I/O wait and device latency",
      "Lower a process priority"
    ],
    "code": `# 1. The one-line summary, and how many CPUs to compare it with
uptime
nproc

# 2. Memory: used, free, cache and available
free -h

# 3. Swap and I/O activity over five one-second samples
vmstat 1 5

# 4. Per-device I/O, including await and utilisation
iostat -xz 1 5

# 5. Give a busy process a lower scheduling priority
renice 10 -p 12345`,
    "output": ` 09:50:33 up 4 days,  7:02,  3 users,  load average: 3.82, 2.95, 2.41

4

               total        used        free      shared  buff/cache   available
Mem:            15Gi       9.4Gi       1.1Gi       312Mi       5.2Gi       5.7Gi
Swap:          2.0Gi       1.3Gi       0.7Gi

procs -----------memory---------- ---swap-- -----io---- -system-- ------cpu-----
 r  b   swpd   free   buff  cache   si   so    bi    bo   in   cs us sy id wa st
 4  1 1363968 1145608  98304 5451776  812 1024  1536  2048 2210 3820 34  8 51  7  0
 3  2 1366016 1128440  98304 5452800 1024 1536  2048  3072 2314 4012 38  9 46  7  0
 5  1 1368064 1115264  98432 5453824  768 1280  1024  2560 2188 3955 41  8 44  7  0
 3  2 1370112 1101824  98432 5454848 1280 1536  1536  2048 2402 4108 36  9 48  7  0
 4  1 1372160 1089536  98432 5455872  896 1408  2048  3072 2266 3877 39  8 46  7  0

Linux 6.8.0-45-generic (certforge-lab) 	12/08/2026 	_x86_64_	(4 CPU)
avg-cpu:  %user   %nice %system %iowait  %steal   %idle
          38.20    0.00    8.60    7.10    0.00   46.10
Device            r/s     rkB/s   rrqm/s  %rrqm r_await rareq-sz     w/s     wkB/s   wrqm/s  %wrqm w_await wareq-sz     d/s     dkB/s   drqm/s  %drqm d_await dareq-sz     f/s f_await  aqu-sz  %util
sda              0.20      8.00     0.00   0.00    1.20     40.0    2.40    192.00     0.60  20.00   18.40    80.0    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.05   1.20
sdb             42.00   5376.00     2.00   4.55   12.80   128.0   18.00   2304.00     1.00   5.26   28.60   128.0    0.00      0.00     0.00   0.00    0.00     0.00    0.00    0.00    0.63  62.40

12345 (process ID) old priority 0, new priority 10`
  }
};
