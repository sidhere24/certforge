// Lab batch for LFCS: 5.3 access control lists, 5.4 external directory.
//
// Commands are the lesson's own forms; transcripts are representative of a
// Linux host. Silent commands are noted with what changed.
export const LABS = {
  "LFCS-d5s2": {
    "title": "Lab: 5.2 Environment profiles, resource limits and sudo",
    "shell_type": "bash · Linux",
    "arch_flow": ["Set a user profile", "Set a system profile", "Cap processes", "Cap open files"],
    "code": `# 1. A setting for one user's login shells
echo 'export APP_HOME=/opt/app' >> ~/.bash_profile

# 2. A setting for every user
echo 'export APP_HOME=/opt/app' > /etc/profile.d/app.sh

# 3. Limits for this shell, then read them back
ulimit -u 200
ulimit -u
ulimit -n 1024
ulimit -n`,
    "output": `(no output - the line is appended to ~/.bash_profile)

(no output - /etc/profile.d/app.sh is written)

(no output - the process limit for this shell is now 200)

200

(no output - the open-file limit for this shell is now 1024)

1024`,
  },
  "LFCS-d5s3": {
    "title": "Lab: 5.3 Access control lists",
    "shell_type": "bash · Linux",
    "arch_flow": ["Add a user entry", "Remove it", "Add group entries", "Read the list"],
    "code": `# 1. Give one user read access to a report, then read the list
setfacl -m u:ana:r /srv/reports/q3.csv
getfacl /srv/reports/q3.csv

# 2. Remove that entry again
setfacl -x u:ana /srv/reports/q3.csv

# 3. A named group entry and a default entry on a directory
setfacl -m g:finance:rw /srv/finance
setfacl -d -m g:finance:rw /srv/finance

# 4. What the directory carries now
getfacl /srv/finance`,
    "output": `(no output - the ACL entry user:ana:r-- is added)

# file: /srv/reports/q3.csv
# owner: root
# group: audit
user::rw-
user:ana:r--
group::r--
mask::r--
other::---

(no output - the entry for ana is removed)

(no output - the group entry is added)

(no output - the default group entry is added)

# file: /srv/finance
# owner: root
# group: finance
user::rwx
group::r-x
group:finance:rw-
mask::rwx
other::r-x
default:user::rwx
default:group::r-x
default:group:finance:rw-
default:mask::rwx
default:other::r-x`,
  },
  "LFCS-d5s4": {
    "title": "Lab: 5.4 Connecting the system to an external directory",
    "shell_type": "bash · Linux",
    "arch_flow": ["Resolve an account", "Read the switch", "Query the server", "Expire the cache"],
    "code": `# 1. Where does the account information come from?
getent passwd ana
grep passwd /etc/nsswitch.conf

# 2. Ask the directory server directly
ldapsearch -x -H ldap://dir.internal -b "dc=example,dc=com" "(uid=ana)"

# 3. Drop the cached answers after a change in the directory
sssctl cache-expire`,
    "output": `ana:x:1001:1001:Ana Ruiz:/home/ana:/bin/bash

passwd:         files sss

# extended LDIF
# LDAPv3
# base <dc=example,dc=com> with scope subtree
# filter: (uid=ana)
# requesting: ALL
# ana, people, example.com
dn: uid=ana,ou=people,dc=example,dc=com
uid: ana
cn: Ana Ruiz
objectClass: inetOrgPerson
sn: Ruiz
mail: ana@example.com
# search result
search: 2
result: 0 Success
# numResponses: 2
# numEntries: 1

(no output - the cached directory answers are dropped)`,
  },
};
