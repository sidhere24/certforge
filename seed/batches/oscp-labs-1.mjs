// Lab batch for the OSCP course: 1.1 AD enumeration, 2.2 SQL injection,
// 4.1 Linux enumeration.
//
// Every command is one the lesson itself shows: the three legacy domain
// commands and SharpHound from 1.1, the three search requests from 2.2, and
// the four enumeration commands from 4.1. Transcripts are representative of a
// lab host: names, ids and counts are consistent with each other rather than
// copied from one machine.
export const LABS = {
  "OSCP-d1s1": {
    "title": "Lab: Enumerating an Active Directory domain",
    "shell_type": "cmd · Windows domain workstation",
    "arch_flow": [
      "Confirm the domain identity",
      "List the directory users",
      "Read the privileged group",
      "Collect the graph"
    ],
    "code": `# 1. The domain and SID behind the session
whoami /domain

# 2. The accounts the directory knows
net user /domain

# 3. The members of the privileged group
net group "Domain Admins" /domain

# 4. Collect the directory graph for BloodHound
SharpHound.exe -CollectionMethodAll -Domain northwind.local`,
    "output": `USER INFORMATION
----------------
User Name          SID
================== ==============================================
northwind\\svc_help S-1-5-21-3178224186-2997655874-1241633505-1105

The request will be processed at a domain controller for domain northwind.local.
User accounts for \\\\DC01.northwind.local
-------------------------------------------------------------------------------
Administrator            Guest                    krbtgt
a.nguyen                 j.martin                 p.okafor
svc_backup               svc_help                 svc_web
The command completed successfully.

Group name     Domain Admins
Comment        Designated administrators of the domain
Members
-------------------------------------------------------------------------------
Administrator            a.nguyen
The command completed successfully.

2026-12-07T09:12:44.1208180+00:00 | INIT | SharpHound 1.1.1
2026-12-07T09:12:44.1354941+00:00 | INFO | Resolved collector to DomainSid S-1-5-21-3178224186-2997655874-1241633505
2026-12-07T09:12:44.4418021+00:00 | INFO | Using LDAP filter: (objectClass=*)
2026-12-07T09:12:52.1160300+00:00 | INFO | Finished LDAP collection in 7.7s
2026-12-07T09:13:10.9071220+00:00 | INFO | Writing zip file to 20261207091310_BloodHound.zip
2026-12-07T09:13:10.9127310+00:00 | INFO | SharpHound finished in 26.8s`,
  },
  "OSCP-d2s2": {
    "title": "Lab: SQL injection: reading and changing the database",
    "shell_type": "bash · HTTP request lines (proxy)",
    "arch_flow": [
      "Send a true condition",
      "Send a false condition",
      "Compare the two responses",
      "Union a marker column"
    ],
    "code": `# 1. A condition that is always true returns the normal results
GET /search?q=widget' AND '1'='1

# 2. The same request with a false condition returns nothing
GET /search?q=widget' AND '1'='2

# 3. A UNION with a harmless marker proves the result is in-band
GET /search?q=widget' UNION SELECT 'marker'-- -`,
    "output": `HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Search results for "widget": 6 matches
1. Widget assembly kit
2. Widget spacer, 5 mm
3. Widget housing
4. Widget cable
5. Widget bracket
6. Widget toolkit

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Search results for "widget": 0 matches

HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Search results for "widget": 7 matches
1. Widget assembly kit
2. Widget spacer, 5 mm
3. Widget housing
4. Widget cable
5. Widget bracket
6. Widget toolkit
7. marker`,
  },
  "OSCP-d4s1": {
    "title": "Lab: Linux enumeration: what the account can really do",
    "shell_type": "bash · Linux host",
    "arch_flow": [
      "Read the identity",
      "Read the sudo policy",
      "List set-uid files",
      "List writable files"
    ],
    "code": `# 1. Who the account is, and which groups it holds
id

# 2. What the account may run with elevated rights
sudo -l

# 3. Programs that run with the file owner's rights
find / -perm -4000 -type f 2>/dev/null

# 4. Files this account can change
find / -writable -type f 2>/dev/null | head -50`,
    "output": `uid=1001(web) gid=1001(web) groups=1001(web),4(adm),100(users)

Matching Defaults entries for web on app01:
    env_reset, mail_badpass, secure_path=/usr/local/sbin\\:/usr/local/bin\\:/usr/sbin\\:/usr/bin\\:/sbin\\:/bin
User web may run the following commands on app01:
    (root) NOPASSWD: /usr/bin/systemctl status backup.service
    (root) NOPASSWD: /usr/bin/less /var/log/backup.log

/usr/bin/passwd
/usr/bin/sudo
/usr/bin/chsh
/usr/bin/gpasswd
/usr/bin/mount
/usr/bin/umount
/usr/bin/newgrp
/usr/bin/su
/usr/lib/openssh/ssh-keysign
/usr/lib/dbus-1.0/dbus-daemon-launch-helper
/usr/libexec/polkit-agent-helper-1
/opt/backup/backup-tool

/home/web/.bashrc
/home/web/.profile
/home/web/notes.txt
/tmp/session.log
/var/tmp/cache.db
/opt/backup/run-backup.sh
/etc/systemd/system/backup.service
/var/log/backup.log`,
  },
};
