// Lab batch for SUSE SCA: 7.1 services with systemd, 7.2 the journal and unit
// state, 7.3 targets and masking, 8.1 recurring cron jobs.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (pids, dates and unit lists differ per host).
export const LABS = {
  "SUSE-SCA-d7s1": {
    "title": "Lab: 7.1 Managing services with systemd",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Check the state",
      "Restart it",
      "Enable at boot",
      "Read the unit"
    ],
    "code": `# 1. The state of a service
systemctl status sshd

# 2. Restart it, and say so
sudo systemctl restart sshd && echo "sshd restarted"

# 3. Enable it at boot and start it now
sudo systemctl enable --now sshd

# 4. Every service unit the manager knows
systemctl list-units --type=service

# 5. Which units are enabled at boot
systemctl list-unit-files --state=enabled

# 6. What the unit actually executes
systemctl show sshd -p ExecStart`,
    "output": `● sshd.service - OpenSSH Daemon
     Loaded: loaded (/usr/lib/systemd/system/sshd.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 08:02:11 UTC; 1h 34min ago
   Main PID: 1211 (sshd)
      Tasks: 1
     CGroup: /system.slice/sshd.service
             └─1211 "sshd: /usr/sbin/sshd -D [listener] 0 of 10-100 startups"

sshd restarted

Created symlink /etc/systemd/system/multi-user.target.wants/sshd.service → /usr/lib/systemd/system/sshd.service.

  UNIT                        LOAD   ACTIVE SUB     DESCRIPTION
  apparmor.service            loaded active exited  Load AppArmor profiles
  auditd.service              loaded active running Security Auditing Service
  chronyd.service             loaded active running NTP client/server
  cron.service                loaded active running Command Scheduler
  firewalld.service           loaded active running firewalld - dynamic firewall daemon
  nginx.service               loaded active running A fast and responsive web server
  sshd.service                loaded active running OpenSSH Daemon

UNIT FILE              STATE    VENDOR PRESET
apparmor.service       enabled  enabled
auditd.service         enabled  enabled
chronyd.service        enabled  enabled
cron.service           enabled  enabled
firewalld.service      enabled  enabled
sshd.service           enabled  disabled
wicked.service         enabled  enabled
7 unit files listed.

ExecStart={ path=/usr/sbin/sshd ; argv[]=/usr/sbin/sshd -D $SSHD_OPTS ; ignore_errors=no ; start_time=[n/a] ; stop_time=[n/a] ; pid=0 ; code=(null) ; status=0/0 }`
  },
  "SUSE-SCA-d7s2": {
    "title": "Lab: 7.2 The journal and the state of a unit",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "One unit since boot",
      "Only the errors",
      "Status of another unit",
      "The recorded result"
    ],
    "code": `# 1. One unit's entries for this boot, since an hour ago
journalctl -u sshd -b --since "1 hour ago"

# 2. Only the errors, for this boot
journalctl -p err -b

# 3. The state of another unit
systemctl status nginx

# 4. The short answer: is it running?
systemctl is-active nginx

# 5. What systemd recorded about its last run
systemctl show nginx -p Result -p ExecMainStatus`,
    "output": `Dec 07 09:02:11 sles15 systemd[1]: Starting OpenSSH Daemon...
Dec 07 09:02:11 sles15 sshd-gen-keys[801]: Missing privilege separation directory: /run/sshd
Dec 07 09:02:11 sles15 sshd[812]: Server listening on 0.0.0.0 port 22.
Dec 07 09:02:11 sles15 sshd[812]: Server listening on :: port 22.
Dec 07 09:02:12 sles15 systemd[1]: Started OpenSSH Daemon.
Dec 07 09:31:40 sles15 sshd[2488]: Accepted publickey for admin from 192.168.1.20 port 51234 ssh2: ED25519 SHA256:q3Vk2mQpL9xR

Dec 07 08:14:22 sles15 kernel: blk_update_request: I/O error, dev sda, sector 2048
Dec 07 08:15:01 sles15 nginx[2211]: open() "/usr/share/nginx/html/favicon.ico" failed (2: No such file or directory)

● nginx.service - A fast and responsive web server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 08:10:02 UTC; 1h 26min ago
    Process: 2208 ExecStartPre=/usr/sbin/nginx -t (code=exited, status=0/SUCCESS)
   Main PID: 2211 (nginx)

active

Result=success
ExecMainStatus=0`
  },
  "SUSE-SCA-d7s3": {
    "title": "Lab: 7.3 Targets, dependencies and masking",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Which target is default",
      "What it pulls in",
      "Change the default",
      "Mask and unmask"
    ],
    "code": `# 1. The target the system boots into
systemctl get-default

# 2. What that target depends on
systemctl list-dependencies multi-user.target | head -15

# 3. The targets that are active
systemctl list-units --type=target

# 4. Boot into the multi-user target from now on
sudo systemctl set-default multi-user.target

# 5. Mask a unit so nothing can start it
sudo systemctl mask cron.service

# 6. And unmask it again
sudo systemctl unmask cron.service`,
    "output": `graphical.target

multi-user.target
● ├─apparmor.service
● ├─auditd.service
● ├─chronyd.service
● ├─cron.service
● ├─cups.path
● ├─firewalld.service
● ├─getty.target
● ├─nginx.service
● ├─sshd.service
● ├─systemd-ask-password-wall.path
● ├─systemd-logind.service
● ├─systemd-update-utmp-runlevel.service
● ├─systemd-user-sessions.service
● ├─wicked.service
○ └─multi-user.target

  UNIT                   LOAD   ACTIVE SUB    DESCRIPTION
  basic.target           loaded active active Basic System
  cryptsetup.target      loaded active active Local Encrypted Volumes
  getty.target           loaded active active Login Prompts
  graphical.target       loaded active active Graphical Interface
  local-fs.target        loaded active active Local File Systems
  multi-user.target      loaded active active Multi-User System
  network.target         loaded active active Network
  paths.target           loaded active active Paths
  sockets.target         loaded active active Sockets
  sysinit.target         loaded active active System Initialization
  timers.target          loaded active active Timer Units
 18 targets listed.

Removed /etc/systemd/system/default.target.
Created symlink /etc/systemd/system/default.target → /usr/lib/systemd/system/multi-user.target.

Created symlink /etc/systemd/system/cron.service → /dev/null.

Removed /etc/systemd/system/cron.service.`
  },
  "SUSE-SCA-d8s1": {
    "title": "Lab: 8.1 Recurring jobs with cron",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "The user's table",
      "Only the active lines",
      "The system table",
      "The drop-in directory"
    ],
    "code": `# 1. The crontab of the current user
crontab -l

# 2. Without the comments - what actually runs
crontab -l | grep -v '^#'

# 3. The system wide table, which names the user to run as
sudo cat /etc/crontab

# 4. The drop-in directory
ls /etc/cron.d`,
    "output": `# DO NOT EDIT THIS FILE - edit the master and reinstall.
# (installed on Sun Dec  6 22:40:01 2026)
# (Cronie version: 4.2)
*/5 * * * * /usr/local/bin/check-disk
30 2 * * * /usr/local/bin/rotate-logs

*/5 * * * * /usr/local/bin/check-disk
30 2 * * * /usr/local/bin/rotate-logs

SHELL=/bin/sh
PATH=/usr/bin:/usr/sbin:/sbin:/bin
# min hour day month dow user command
-*/15 * * * *   root  test -x /usr/lib/cron/run-crons && /usr/lib/cron/run-crons
30 3 * * *      root  /usr/local/bin/lvm-backup

check-disk
lvm-backup
sa-rotation
yast2
zypper`
  }
};
