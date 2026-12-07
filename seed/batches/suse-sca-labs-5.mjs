// Lab batch for SUSE SCA: 8.2 one-time jobs, 8.3 systemd timers,
// 9.1 real and effective identity, 9.3 running one command as root.
//
// Commands are the lesson's own forms; transcripts are representative SLES 15
// output (job numbers, pids and dates differ per host).
export const LABS = {
  "SUSE-SCA-d8s2": {
    "title": "Lab: 8.2 One-time jobs",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Submit a job",
      "List the queue",
      "Inspect the entry",
      "Remove it"
    ],
    "code": `# 1. Submit a job: at reads commands until Ctrl-D
at 17:00

# 2. The queue of pending jobs
atq

# 3. Remove one by its number
atrm 42 && echo "job 42 removed"`,
    "output": `warning: commands will be executed using /bin/sh
at> /usr/local/bin/backup
at> <EOT>
job 42 at Mon Dec  7 17:00:00 2026

42	Mon Dec  7 17:00:00 2026 a admin

job 42 removed`
  },
  "SUSE-SCA-d8s3": {
    "title": "Lab: 8.3 Scheduled jobs with systemd timers",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Reload the units",
      "Enable and start the timer",
      "List the timers",
      "Read the next run"
    ],
    "code": `# 1. After writing the .service and .timer files
sudo systemctl daemon-reload && echo "units reloaded"

# 2. Enable the timer at boot and start it now
sudo systemctl enable --now backup.timer

# 3. What is scheduled and when it fires next
systemctl list-timers`,
    "output": `units reloaded

Created symlink /etc/systemd/system/timers.target.wants/backup.timer → /usr/lib/systemd/system/backup.timer.

NEXT                         LEFT        LAST                         PASSED    UNIT                         ACTIVATES
Mon 2026-12-08 00:00:00 UTC  14h left    Sun 2026-12-07 00:00:00 UTC  9h ago    backup.timer                 backup.service
Mon 2026-12-07 10:00:00 UTC  22min left  Mon 2026-12-07 09:00:00 UTC  37min ago logrotate.timer              logrotate.service
Mon 2026-12-07 10:05:00 UTC  27min left  Mon 2026-12-07 09:05:00 UTC  32min ago systemd-tmpfiles-clean.timer systemd-tmpfiles-clean.service`
  },
  "SUSE-SCA-d9s1": {
    "title": "Lab: 9.1 The real and the effective identity",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "Who am I",
      "Real and effective ids",
      "The groups as well",
      "The setuid program"
    ],
    "code": `# 1. The ids of the shell you are typing in
id

# 2. The same ids as the kernel records them, real and effective
cat /proc/1234/status | grep -E 'Uid|Gid'

# 3. A program that changes the effective id when it runs
ls -l /usr/bin/passwd`,
    "output": `uid=1000(admin) gid=100(users) groups=100(users),10(wheel)

Uid:	1000	1000	1000	1000
Gid:	100	100	100	100

-rwsr-xr-x 1 root root 62048 Jan  9 10:02 /usr/bin/passwd`
  },
  "SUSE-SCA-d9s3": {
    "title": "Lab: 9.3 Running one command as root",
    "shell_type": "bash · SLES 15",
    "arch_flow": [
      "What may I run",
      "Run exactly that",
      "See the result",
      "Nothing else is allowed"
    ],
    "code": `# 1. The rule that was written in the sudoers file
sudo -l

# 2. The one command it allows, without a password prompt
sudo systemctl restart nginx && echo "nginx restarted"

# 3. The effect of the restart
systemctl status nginx`,
    "output": `Matching Defaults entries for admin on certforge:
    targetpw, !insults
User admin may run the following commands on certforge:
    (root) NOPASSWD: /usr/bin/systemctl restart nginx

nginx restarted

● nginx.service - A fast and responsive web server
     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled; vendor preset: disabled)
     Active: active (running) since Mon 2026-12-07 09:44:02 UTC; 3s ago
    Process: 2891 ExecStartPre=/usr/sbin/nginx -t (code=exited, status=0/SUCCESS)
   Main PID: 2894 (nginx)`
  }
};
