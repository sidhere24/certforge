// Lab batch 2 for CompTIA Linux+ (XK0-006): 2.3 packages, services, logs and
// containers, 3.1 authentication and accounting, 3.2 firewalls and hardening,
// 3.3 account security, cryptography and compliance, 4.1 shell scripting.
//
// Every command is one the lesson itself teaches (its content, its tasks or a
// worked answer); the transcripts are representative output from a typical
// Linux host, not copied from one machine.
export const LABS = {
  "CT-LINUX-PLUS-d2s3": {
    "title": "Lab: 2.3 Software Management, Services, Logs, and Containers",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Install the package",
      "Enable the service",
      "Read status and journal",
      "Run and log a container"
    ],
    "code": `# 1. Install from the configured repository
apt install nginx

# 2. Make the service start at boot, then look at it
systemctl enable nginx
systemctl status nginx

# 3. What the service wrote during this boot
journalctl -u nginx -b

# 4. A detached container and its logs
docker run -d --name web nginx
docker logs web`,
    "output": `Reading package lists... Done
Building dependency tree... Done
Reading state information... Done
The following NEW packages will be installed:
  nginx nginx-common nginx-core
0 upgraded, 3 newly installed, 0 to remove and 2 not upgraded.
Need to get 1,012 kB of archives.
After this operation, 3,842 kB of additional disk space will be used.
Do you want to continue? [Y/n] Y
Get:1 http://archive.ubuntu.com/ubuntu noble/main amd64 nginx-common all 1.24.0-2ubuntu7 [31.1 kB]
Get:2 http://archive.ubuntu.com/ubuntu noble/main amd64 nginx-core amd64 1.24.0-2ubuntu7 [521 kB]
Get:3 http://archive.ubuntu.com/ubuntu noble/main amd64 nginx amd64 1.24.0-2ubuntu7 [460 kB]
Fetched 1,012 kB in 1s (1,013 kB/s)
Selecting previously unselected package nginx-common.
(Reading database ... 214523 files and directories currently installed.)
Preparing to unpack .../nginx-common_1.24.0-2ubuntu7_all.deb ...
Unpacking nginx-common (1.24.0-2ubuntu7) ...
Setting up nginx-common (1.24.0-2ubuntu7) ...
Setting up nginx-core (1.24.0-2ubuntu7) ...
Setting up nginx (1.24.0-2ubuntu7) ...
Processing triggers for man-db (2.12.0-4) ...

Created symlink /etc/systemd/system/multi-user.target.wants/nginx.service → /usr/lib/systemd/system/nginx.service.

● nginx.service - A high performance web server and a reverse proxy server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled; preset: enabled)
     Active: active (running) since Tue 2026-12-08 09:20:11 UTC; 12s ago
       Docs: man:nginx(8)
   Main PID: 4821 (nginx)
      Tasks: 3 (limit: 4657)
     Memory: 4.9M
        CPU: 38ms
     CGroup: /system.slice/nginx.service
             ├─4821 "nginx: master process /usr/sbin/nginx -g daemon on; master_process on;"
             ├─4822 "nginx: worker process"
             └─4823 "nginx: worker process"

Dec 08 09:20:10 host systemd[1]: Starting nginx.service - A high performance web server and a reverse proxy server...
Dec 08 09:20:11 host nginx[4819]: nginx: the configuration file /etc/nginx/nginx.conf syntax is ok
Dec 08 09:20:11 host nginx[4819]: nginx: configuration file /etc/nginx/nginx.conf test is successful
Dec 08 09:20:11 host systemd[1]: Started nginx.service - A high performance web server and a reverse proxy server.

6f1c2a9d8e7b4c3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f

/docker-entrypoint.sh: /docker-entrypoint.d/ is not empty, will attempt to perform configuration
/docker-entrypoint.sh: Looking for shell scripts in /docker-entrypoint.d/
/docker-entrypoint.sh: Launching /docker-entrypoint.d/10-listen-on-ipv6-by-default.sh
/docker-entrypoint.sh: Configuration complete; ready for start up
2026/12/08 09:22:03 [notice] 1#1: using the "epoll" event method
2026/12/08 09:22:03 [notice] 1#1: nginx/1.27.3
2026/12/08 09:22:03 [notice] 1#1: start worker processes`
  },
  "CT-LINUX-PLUS-d3s1": {
    "title": "Lab: 3.1 Authentication and Accounting",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Read the PAM stack",
      "Check the SSSD service",
      "Search audit events",
      "Compare successful and failed logins"
    ],
    "code": `# 1. The PAM modules sshd calls, with their control flags
cat /etc/pam.d/sshd

# 2. The identity broker behind pam_sss.so
systemctl status sssd

# 3. Events carrying the exec audit key
ausearch -k exec

# 4. Successful logins, then failed attempts
last
lastb`,
    "output": `# PAM configuration for the Secure Shell service
# Standard Un*x authentication.
@include common-auth
# Disallow non-root logins when /etc/nologin exists.
account    required     pam_nologin.so
# Standard Un*x authorization.
@include common-account
# Standard Un*x session setup and teardown.
@include common-session
# Print the message of the day upon successful login.
session    optional     pam_motd.so  motd=/run/motd.dynamic
session    optional     pam_mail.so standard

● sssd.service - System Security Services Daemon
     Loaded: loaded (/usr/lib/systemd/system/sssd.service; enabled; preset: enabled)
     Active: active (running) since Tue 2026-12-08 09:02:14 UTC; 18min ago
   Main PID: 812 (sssd)
      Tasks: 5 (limit: 4657)
     Memory: 42.1M

----
time->Tue Dec  8 09:15:02 2026
type=PROCTITLE msg=audit(1765185302.418:212): proctitle=2F7573722F62696E2F6375726C002D73
type=SYSCALL msg=audit(1765185302.418:212): arch=c000003e syscall=59 success=yes exit=0 a0=55d1c2e4f010 a1=55d1c2e4e0c0 a2=55d1c2e4f0a0 a3=8 items=2 ppid=4121 pid=4350 auid=1000 uid=0 gid=0 euid=0 suid=0 fsuid=0 egid=0 sgid=0 fsgid=0 tty=pts0 ses=3 comm="curl" exe="/usr/bin/curl" key="exec"
type=EXECVE msg=audit(1765185302.418:212): argc=2 a0="curl" a1="-s"
type=CWD msg=audit(1765185302.418:212): cwd="/root"
type=PATH msg=audit(1765185302.418:212): item=0 name="/usr/bin/curl" inode=131201 dev=08:02 mode=0100755 ouid=0 ogid=0 rdev=00:00 nametype=NORMAL cap_fp=0 cap_fi=0 cap_fe=0 cap_fver=0 cap_frootid=0

alice    pts/0        192.168.1.20     Tue Dec  8 09:04   still logged in
bob      pts/1        192.168.1.31     Tue Dec  8 08:52 - 09:10  (00:18)
reboot   system boot  6.8.0-45-generic Tue Dec  8 08:41   still running
wtmp begins Mon Dec  1 07:30:12 2026

alice    ssh:notty    192.168.1.99     Tue Dec  8 09:06 - 09:06  (00:00)
root     ssh:notty    203.0.113.7      Tue Dec  8 08:58 - 08:58  (00:00)
btmp begins Mon Dec  1 07:30:12 2026`
  },
  "CT-LINUX-PLUS-d3s2": {
    "title": "Lab: 3.2 Firewalls and OS Hardening",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Default deny",
      "Allow SSH and HTTP",
      "Enable the firewall",
      "Verify the ruleset"
    ],
    "code": `# 1. Inbound deny by default
ufw default deny incoming

# 2. Explicit allows for the two services the host offers
ufw allow ssh
ufw allow http

# 3. Turn it on
ufw enable

# 4. What is actually in force
ufw status verbose`,
    "output": `Default incoming policy changed to 'deny'
(be sure to update your rules accordingly)

Rules updated
Rules updated (v6)

Rules updated
Rules updated (v6)

Command may disrupt existing ssh connections. Proceed with operation (y|n)? y
Firewall is active and enabled on system startup

Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
New profiles: skip
To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere
80/tcp                     ALLOW IN    Anywhere
22/tcp (v6)                ALLOW IN    Anywhere (v6)
80/tcp (v6)                ALLOW IN    Anywhere (v6)`
  },
  "CT-LINUX-PLUS-d3s3": {
    "title": "Lab: 3.3 Account Security, Cryptography, and Compliance",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Lock the account",
      "Read the aging policy",
      "Hash a file and inspect a certificate",
      "Initialize the AIDE baseline"
    ],
    "code": `# 1. Lock the password without deleting the account
passwd -l alice

# 2. The policy that still governs it
chage -l alice

# 3. A checksum to compare against a trusted value
sha256sum notes.txt

# 4. What a PEM certificate actually says
openssl x509 -in cert.pem -text -noout

# 5. Build the file-integrity baseline AIDE compares against
aide --init`,
    "output": `passwd: password expiry information changed.

Last password change                                    : Dec 08, 2026
Password expires                                        : never
Password inactive                                       : never
Account expires                                         : never
Minimum number of days between password change          : 1
Maximum number of days between password change          : 90
Number of days of warning before password expires       : 7

9f2c1d4e6a8b0c2d4e6f8a0b2c4d6e8f0a2b4c6d8e0f2a4b6c8d0e2f4a6b8c0d  notes.txt

Certificate:
    Data:
        Version: 3 (0x2)
        Serial Number:
            3a:7f:12:9c:4d:0e:66:b1:2f:8a:55:10:9e:33:71:44
        Signature Algorithm: sha256WithRSAEncryption
        Issuer: C = US, O = CertForge Lab CA, CN = CertForge Intermediate CA
        Validity
            Not Before: Dec  1 00:00:00 2026 GMT
            Not After : Dec  1 00:00:00 2027 GMT
        Subject: C = US, ST = Texas, L = Austin, O = CertForge, CN = lms.certforge.local
        Subject Public Key Info:
            Public Key Algorithm: rsaEncryption
                Public-Key: (2048 bit)
        X509v3 extensions:
            X509v3 Subject Alternative Name:
                DNS:lms.certforge.local
            X509v3 Key Usage: critical
                Digital Signature, Key Encipherment
    Signature Algorithm: sha256WithRSAEncryption
         6b:1e:9a:44:d2:07:3c:8f

Start timestamp: 2026-12-08 09:30:00 -0600 (AIDE 0.18.6)
AIDE initialized database at /var/lib/aide/aide.db.new.gz
Number of entries:	18423
The attributes of the (uncompressed) database(s):
/var/lib/aide/aide.db.new.gz
  MD5 : 5Jf8kQ2m0bX7vR1sT3wYzA==
  SHA256: 9f2c1d4e6a8b0c2d4e6f8a0b2c4d6e8f0a2b4c6d8e0f2a4b6c8d0e2f4a6b8c0d`
  },
  "CT-LINUX-PLUS-d4s1": {
    "title": "Lab: 4.1 Shell Scripting",
    "shell_type": "bash · Linux",
    "arch_flow": [
      "Trace the script",
      "Lint it",
      "Loop over files",
      "Read input and expand defaults"
    ],
    "code": `# 1. Run the script under the trace
bash -x deploy.sh app.conf

# 2. Static analysis of the same script
shellcheck deploy.sh

# 3. Iterate over a glob
for f in /var/log/*.log; do echo "$f"; done

# 4. Read a file line by line, preserving whitespace
while IFS= read -r line; do echo "log: $line"; done < /etc/hostname

# 5. Substitute a default when the variable is unset
echo "\${APP_HOME:-/opt/app}"`,
    "output": `+ set -euo pipefail
+ for f in $@
+ echo 'deploying app.conf'
deploying app.conf
+ cp app.conf /etc/myapp/app.conf
+ echo done
done

In deploy.sh line 3:
for f in $@; do
         ^-- SC2068 (error): Double quote array expansions to avoid re-splitting elements.
In deploy.sh line 5:
  cp $f /etc/myapp/
     ^-- SC2086 (info): Double quote to prevent globbing and word splitting.

/var/log/alternatives.log
/var/log/auth.log
/var/log/bootstrap.log
/var/log/dpkg.log

log: certforge-lab

/opt/app`
  }
};
