// Lab batch for RHCSA: 9.3 (groups), 10.2 (permissions), 10.3 (SSH keys) and
// 10.4 (SELinux).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: ids, fingerprints and dates differ per machine, but the
// shape and every field name are real.
export const LABS = {
  "RHCSA-d9s3": {
    "title": "Lab 9.3: Groups and privileged access",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Create a group",
      "Add a member safely",
      "Grant wheel access",
      "Check the group file"
    ],
    "code": `# 1. Create a group, add an account with -aG, and read the result
groupadd backup && usermod -aG backup svcbackup && id svcbackup

# 2. ana before
groups ana

# 3. Give ana privileged access, keeping her other groups
usermod -aG wheel ana && groups ana

# 4. What does the group file say?
grep wheel /etc/group`,
    "output": `uid=1002(svcbackup) gid=1002(svcbackup) groups=1002(svcbackup),1003(backup)

ana : ana

ana : ana wheel

wheel:x:10:ana`,
  },
  "RHCSA-d10s2": {
    "title": "Lab 10.2: chmod - symbolic, octal and the sticky bit",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Add execute for the owner",
      "Symbolic mode for all",
      "The same in octal",
      "Protect a shared directory"
    ],
    "code": `# 1. Start from a plain file: add execute only for the owner
chmod u+x deploy.sh && ls -l deploy.sh

# 2. The full symbolic form
chmod u=rwx,g=rx,o= deploy.sh && ls -l deploy.sh

# 3. The same thing in octal
chmod 750 deploy.sh && ls -l deploy.sh

# 4. A shared directory where nobody may delete somebody else's file
chmod +t /srv/uploads && ls -ld /srv/uploads`,
    "output": `-rwxr--r--. 1 admin admin 512 Dec  7 11:02 deploy.sh

-rwxr-x---. 1 admin admin 512 Dec  7 11:02 deploy.sh

-rwxr-x---. 1 admin admin 512 Dec  7 11:02 deploy.sh

drwxrwxrwt. 5 root root 4096 Dec  7 11:05 /srv/uploads`,
  },
  "RHCSA-d10s3": {
    "title": "Lab 10.3: Key-based SSH authentication",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Generate the key pair",
      "Copy the public key",
      "Log in with the key",
      "Check sshd's setup"
    ],
    "code": `# 1. Generate an ed25519 key pair with a comment
ssh-keygen -t ed25519 -C automation

# 2. Install the public half on the server
ssh-copy-id automation@server.example.com

# 3. Log in without a password
ssh automation@server.example.com

# 4. Which file does the server accept keys from?
grep -i authorizedkeysfile /etc/ssh/sshd_config

# 5. Check the configuration before reloading the service
sshd -t && systemctl reload sshd && echo "sshd reloaded"`,
    "output": `Generating public/private ed25519 key pair.
Enter file in which to save the key (/home/admin/.ssh/id_ed25519):
Created directory '/home/admin/.ssh'.
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /home/admin/.ssh/id_ed25519
Your public key has been saved in /home/admin/.ssh/id_ed25519.pub
The key fingerprint is:
SHA256:0aB1cD2eF3gH4iJ5kL6mN7oP8qR9sT0uV1wX2yZ3 automation

/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "/home/admin/.ssh/id_ed25519.pub"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys
automation@server.example.com's password:
Number of key(s) added: 1

Last login: Mon Dec  7 11:14:02 2026 from 192.0.2.5
[automation@server ~]$

AuthorizedKeysFile	.ssh/authorized_keys

sshd reloaded`,
  },
  "RHCSA-d10s4": {
    "title": "Lab 10.4: SELinux - mode, contexts, ports and booleans",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read the mode",
      "Inspect the labels",
      "Repair a label",
      "Label a port and boolean"
    ],
    "code": `# 1. The mode in one word, then the full status
getenforce
sestatus

# 2. The label of the web files
ls -Z /var/www/html

# 3. Repair a file that was copied in with the wrong label
restorecon -v /var/www/html/index.html

# 4. Let httpd listen on 8443 and make the boolean change last
semanage port -a -t http_port_t -p tcp 8443 && echo "port 8443 added to http_port_t"
setsebool -P httpd_can_network_connect on && echo "boolean set persistently"`,
    "output": `Enforcing

SELinux status:                 enabled
SELinuxfs mount:                /sys/fs/selinux
SELinux root directory:         /etc/selinux
Loaded policy name:             targeted
Current mode:                   enforcing
Mode from config file:          enforcing
Policy MLS status:              enabled
Policy deny_unknown status:     allowed
Memory protection checking:     actual (secure)
Max kernel policy version:      33

unconfined_u:object_r:httpd_sys_content_t:s0 index.html
unconfined_u:object_r:httpd_sys_content_t:s0 style.css

Relabeled /var/www/html/index.html from unconfined_u:object_r:user_home_t:s0 to unconfined_u:object_r:httpd_sys_content_t:s0

port 8443 added to http_port_t

boolean set persistently`,
  },
};
