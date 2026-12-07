// Lab batch for LFCS: 4.4 archives and backups, 4.5 Git and remote command
// loops, 4.6 services and TLS, 5.1 local accounts, 5.2 profiles and limits.
//
// Commands are the lesson's own forms; transcripts are representative of a
// Linux host. Silent commands are noted with what changed.
export const LABS = {
  "LFCS-d4s4": {
    "title": "Lab: 4.4 Archives, compression and backups",
    "shell_type": "bash · Linux",
    "arch_flow": ["Archive the tree", "List the archive", "Restore it", "Image and hash"],
    "code": `# 1. Archive and compress a directory, named by date
tar -czf /backup/app-$(date +%F).tar.gz /srv/app

# 2. List it without extracting
tar -tzf /backup/app-2026-03-01.tar.gz

# 3. Restore it into another place
tar -xzf /backup/app-2026-03-01.tar.gz -C /restore

# 4. Image a disk and verify the image
dd if=/dev/sdb of=/backup/disk.img bs=4M status=progress
sha256sum /backup/disk.img`,
    "output": `(no output - /backup/app-2026-12-07.tar.gz is written)

srv/app/
srv/app/config.yml
srv/app/import-orders
srv/app/static/index.html

(no output - the tree is restored under /restore)

1073741824 bytes (1.1 GB, 1.0 GiB) copied, 8 s, 134 MB/s
256+0 records in
256+0 records out
1073741824 bytes (1.1 GB, 1.0 GiB) copied, 7.98 s, 135 MB/s

3f2a1c9e8b7d4e219c0a1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a  /backup/disk.img`,
  },
  "LFCS-d4s5": {
    "title": "Lab: 4.5 Git and running the same command across many hosts",
    "shell_type": "bash · Linux",
    "arch_flow": ["Enter the tree", "Initialise the repo", "Stage and commit", "Read the status"],
    "code": `# 1. Put the nginx configuration under version control
cd /etc/nginx
git init
git add .
git commit -m "Initial import of the nginx configuration"

# 2. What changed since the commit?
git status`,
    "output": `(no output - the shell is now in /etc/nginx)

hint: Using 'master' as the name for the initial branch. Its name can be changed with:
hint: 	git branch -m <name>
Initialized empty Git repository in /etc/nginx/.git/

(no output - every file is staged)

[master (root-commit) 8c1d2e3] Initial import of the nginx configuration
 12 files changed, 486 insertions(+)
 create mode 100644 nginx.conf
 create mode 100644 sites-available/default
 create mode 100644 snippets/fastcgi-params

On branch master
nothing to commit, working tree clean`,
  },
  "LFCS-d4s6": {
    "title": "Lab: 4.6 Services, performance monitoring and TLS certificates",
    "shell_type": "bash · Linux",
    "arch_flow": ["Load and memory", "Top in batch mode", "Probe TLS", "Read the certificate"],
    "code": `# 1. Load, memory and disk
uptime
free -h
df -h

# 2. The top processes, one batch of output
top -b -n 1 | head -20

# 3. What the server presents on 443
openssl s_client -connect example.com:443 -servername example.com </dev/null

# 4. Read a certificate file
openssl x509 -in /etc/ssl/certs/site.pem -noout -subject -issuer -dates`,
    "output": ` 09:31:02 up 6 days,  2:14,  1 user,  load average: 0.14, 0.09, 0.08

               total        used        free      shared  buff/cache   available
Mem:            15Gi       2.4Gi       9.2Gi        41Mi       3.9Gi        12Gi
Swap:            4.0Gi          0B       4.0Gi

Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        98G   18G   75G  20% /
tmpfs           7.9G     0  7.9G   0% /dev/shm
/dev/sdb1       196G   62G  125G  34% /data

top - 09:31:04 up 6 days,  2:14,  1 user,  load average: 0.14, 0.09, 0.08
Tasks: 128 total,   1 running, 127 sleeping,   0 stopped,   0 zombie
%Cpu(s):  1.3 us,  0.7 sy,  0.0 ni, 97.9 id,  0.1 wa,  0.0 hi,  0.0 si,  0.0 st
MiB Mem :  15986.0 total,   9421.0 free,   2458.0 used,   4107.0 buff/cache
MiB Swap:   4096.0 total,   4096.0 free,      0.0 used.  12890.0 avail Mem
    PID USER      PR  NI    VIRT    RES    SHR S  %CPU  %MEM     TIME+ COMMAND
   1024 root      20   0 1087632  23456  12344 S   0.7   0.1   0:12.31 sshd
   2048 www-data  20   0  412588  18234   9876 S   0.3   0.1   0:04.12 nginx
   4096 postgres  20   0  356812  42112  10234 S   0.0   0.3   0:31.02 postgres
      1 root      20   0  168392  11234   8234 S   0.0   0.1   0:03.11 systemd

CONNECTED(00000003)
depth=2 C = US, O = Internet Security Research Group, CN = ISRG Root X1
depth=1 C = US, O = Let's Encrypt, CN = R3
depth=0 CN = example.com
---
Certificate chain
 0 s:CN = example.com
   i:C = US, O = Let's Encrypt, CN = R3
 1 s:C = US, O = Let's Encrypt, CN = R3
   i:C = US, O = Internet Security Research Group, CN = ISRG Root X1
---
Server certificate
-----BEGIN CERTIFICATE-----
MIIDrzCCApegAwIBAgIQCDvgVpBCRrGhdWrJWZHHSjANBgkqhkiG9w0BAQUFADBv
...
-----END CERTIFICATE-----
---
SSL handshake has read 3456 bytes and written 412 bytes
---
New, TLSv1.3, Cipher is TLS_AES_256_GCM_SHA384
Server public key is 2048 bit
Verify return code: 0 (ok)

subject=CN = site.example.com
issuer=C = US, O = Let's Encrypt, CN = R3
notBefore=Nov 12 09:00:00 2026 GMT
notAfter=Feb 10 09:00:00 2027 GMT`,
  },
  "LFCS-d5s1": {
    "title": "Lab: 5.1 Creating and managing local user and group accounts",
    "shell_type": "bash · Linux",
    "arch_flow": ["Create group and user", "Set the password", "Add a group", "Set ageing"],
    "code": `# 1. Create a group and an account in it
groupadd -g 3000 developers
useradd -m -g developers -s /bin/bash -c "Ana Ruiz" ana

# 2. Give the account a password and read it back
passwd ana
id ana

# 3. Add a supplementary group and set the ageing rules
usermod -aG deployers ana
chage -M 90 -m 7 -W 14 ana`,
    "output": `(no output - group developers is created with GID 3000)

(no output - account ana is created with /home/ana and /bin/bash)

Changing password for user ana.
New password:
Retype new password:
passwd: all authentication tokens updated successfully.

uid=1001(ana) gid=3000(developers) groups=3000(developers)

(no output - ana is added to deployers without losing developers)

(no output - the password now expires after 90 days)`,
  },
};
