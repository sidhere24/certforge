// Lab batch for RHCSA: 1.2 (grep), 9.1 (accounts), 9.2 (passwords and aging).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: ids, dates and counts differ per machine, but the shape and
// every field name are real.
export const LABS = {
  "RHCSA-d1s2": {
    "title": "Lab 1.2: grep - find, count, invert and extract",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Find a setting with line numbers",
      "Count the matches",
      "Invert the match",
      "Extract only the hit"
    ],
    "code": `# 1. Find the setting, with line numbers and case folded
grep -n -i 'passwordauthentication' /etc/ssh/sshd_config

# 2. How many times does it appear?
grep -c -i 'passwordauthentication' /etc/ssh/sshd_config

# 3. Everything EXCEPT the password lines
grep -v -i 'password' /etc/ssh/sshd_config | head -n 4

# 4. Only the matched host names
grep -o '[a-z0-9.-]*\\.example\\.com' /var/log/hosts.log`,
    "output": `12:PasswordAuthentication no

1

Include /etc/ssh/sshd_config.d/*.conf
AuthorizedKeysFile	.ssh/authorized_keys
ChallengeResponseAuthentication no
Subsystem	sftp	/usr/libexec/openssh/sftp-server

api.example.com
mail.example.com
www.example.com`,
  },
  "RHCSA-d9s1": {
    "title": "Lab 9.1: Accounts - create, inspect, read the row, remove",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Create the account",
      "Inspect the ids",
      "Read the passwd row",
      "Remove it cleanly"
    ],
    "code": `# 1. Create an account with a home and a login shell, then look at it
useradd -m -s /bin/bash ana && id ana

# 2. The passwd row behind it
getent passwd ana

# 3. Its own group
getent group ana

# 4. Remove the account and its home
userdel -r ana && echo "removed ana and /home/ana"`,
    "output": `uid=1001(ana) gid=1001(ana) groups=1001(ana)

ana:x:1001:1001::/home/ana:/bin/bash

ana:x:1001:

removed ana and /home/ana`,
  },
  "RHCSA-d9s2": {
    "title": "Lab 9.2: Passwords - status, aging, lock and unlock",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read the status",
      "Set the aging policy",
      "Lock the account",
      "Unlock it again"
    ],
    "code": `# 1. The status of a password (PS = usable, LK = locked)
passwd -S ana

# 2. Aging: 7 days minimum, 90 days maximum, then read it back
chage -M 90 -m 7 ana && chage -l ana

# 3. Lock it - the hash stays, the login stops
passwd -l ana && passwd -S ana

# 4. Unlock it again
passwd -u ana && passwd -S ana`,
    "output": `ana PS 2026-12-07 0 99999 7 -1

Last password change					: Dec 07, 2026
Password expires					: Mar 07, 2027
Password inactive					: never
Account expires						: never
Minimum number of days between password change		: 7
Maximum number of days between password change		: 90
Number of days of warning before password expires	: 7

Locking password for user ana.
passwd: Success
ana LK 2026-12-07 0 99999 7 -1

Unlocking password for user ana.
passwd: Success
ana PS 2026-12-07 0 99999 7 -1`,
  },
};
