// Lab batch for RHCSA: 1.1 (streams), 1.3 (files and archives), 1.4 (docs and
// remote access), 2.1 (repositories) and 2.3 (Flatpak).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: inodes, ids, counts and dates differ per machine, but the
// shape and every field name are real.
export const LABS = {
  "RHCSA-d1s1": {
    "title": "Lab 1.1: Streams, redirection and pipes",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Inspect the null device",
      "Feed a file into stdin",
      "Pipe output into a pager",
      "Split output from errors"
    ],
    "code": `# 1. What is /dev/null? 'c' means character device
ls -l /dev/null

# 2. Feed a file into a command's standard input
wc -l < /var/log/messages

# 3. Pipe a long listing into the pager
dnf list installed | less

# 4. Append the report, keep the errors apart, then count the log
./check.sh >> /var/log/check.log 2> /var/log/check.err; wc -l < /var/log/check.log`,
    "output": `crw-rw-rw-. 1 root root 1, 3 Dec  7 09:58 /dev/null

1247

Installed Packages
NetworkManager.x86_64                    1:1.52.0-1.el10              @rhel-10-baseos
NetworkManager-libnm.x86_64              1:1.52.0-1.el10              @rhel-10-baseos
NetworkManager-team.x86_64              1:1.52.0-1.el10              @rhel-10-baseos
NetworkManager-tui.x86_64               1:1.52.0-1.el10              @rhel-10-baseos
:

14`,
  },
  "RHCSA-d1s3": {
    "title": "Lab 1.3: Copy a tree, link a file, pack an archive",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Copy the directory tree",
      "Hard link shares the inode",
      "Symbolic link holds a path",
      "Pack and list the archive"
    ],
    "code": `# 1. Copy a whole tree, then look at the copy
cp -r /project/source /project/backup && ls /project/backup

# 2. A hard link is a second name for the same inode
ln data.txt link.txt && ls -li data.txt link.txt

# 3. A symbolic link stores a path, not the data
ln -s /opt/app/current release && ls -l release

# 4. Create a gzip archive and list what is inside it
tar czf /tmp/backup.tar.gz /data/backup
tar tzf /tmp/backup.tar.gz`,
    "output": `app  config.yml  README.md

1234 -rw-r--r--. 2 admin admin 410 Dec  7 09:50 data.txt
1234 -rw-r--r--. 2 admin admin 410 Dec  7 09:50 link.txt

lrwxrwxrwx. 1 admin admin 16 Dec  7 09:52 release -> /opt/app/current

tar: Removing leading '/' from member names

data/backup/
data/backup/report.txt
data/backup/payload.bin`,
  },
  "RHCSA-d1s4": {
    "title": "Lab 1.4: Manuals, package docs, ssh and who",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Read the manual page",
      "Search by keyword",
      "Browse the package docs",
      "Open a remote session"
    ],
    "code": `# 1. Read the manual page of a command
man chmod

# 2. Search the manual database for a topic
apropos password

# 3. Where a package keeps its own documentation
ls /usr/share/doc/openssh

# 4. Open a session on another host, then see who is logged in
ssh admin@server.example.com
who`,
    "output": `CHMOD(1)                          User Commands                         CHMOD(1)
NAME
       chmod - change file mode bits
SYNOPSIS
       chmod [OPTION]... MODE[,MODE]... FILE...
       chmod [OPTION]... OCTAL-MODE FILE...
DESCRIPTION
       chmod changes the file mode bits of each given file according to mode,
       which can be either a symbolic representation of changes to make, or
       an octal number representing the bit pattern for the new mode bits.

chage (1)            - change user password expiry information
crypt (5)            - storage format for hashed passwords
pam_unix (8)         - Unix password module
passwd (1)           - update a user's authentication tokens
passwd (5)           - the password file

ChangeLog  OVERVIEW  README  README.platform  TODO

Activate the web console with: systemctl enable --now cockpit.socket
Last login: Mon Dec  7 09:58:12 2026 from 192.0.2.5
[admin@server ~]$

admin    tty1         2026-12-07 09:12 (:0)
admin    pts/0        2026-12-07 09:58 (192.0.2.5)`,
  },
  "RHCSA-d2s1": {
    "title": "Lab 2.1: Repositories - list, refresh and search",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "List the repo files",
      "List the enabled repos",
      "Refresh the metadata",
      "Search for a package"
    ],
    "code": `# 1. Which repository definitions exist on disk?
ls /etc/yum.repos.d

# 2. Which repositories is DNF using?
dnf repolist

# 3. Download the metadata now
dnf makecache

# 4. Search for a package
dnf search nginx`,
    "output": `internal-baseos.repo  redhat.repo

repo id                 repo name
internal-baseos         Internal BaseOS mirror
rhel-10-baseos          Red Hat Enterprise Linux 10 for x86_64 - BaseOS (RPMs)
rhel-10-appstream       Red Hat Enterprise Linux 10 for x86_64 - AppStream (RPMs)

Updating Subscription Management repositories.
Metadata cache created.

Last metadata expiration check: 0:12:01 ago on Mon Dec 07 10:20:14 2026.
nginx.x86_64 : A high performance web server and a reverse proxy server
nginx-core.x86_64 : nginx core package
nginx-filesystem.noarch : The nginx filesystem layout`,
  },
  "RHCSA-d2s3": {
    "title": "Lab 2.3: Flatpak - remote, install, list, remove with data",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Add the remote",
      "Install the application",
      "List what is installed",
      "Remove app and data"
    ],
    "code": `# 1. Add flathub once, then list the remotes
flatpak remote-add --if-not-installed flathub https://flathub.org/repo/flathub.flatpakrepo && flatpak remotes

# 2. Install an application from it
flatpak install flathub org.gnome.TextEditor

# 3. What is installed now?
flatpak list

# 4. Remove the application and everything it left behind
flatpak uninstall --delete-data org.gnome.TextEditor`,
    "output": `Name    Options
flathub system

Looking for matches...
Required runtime for org.gnome.TextEditor/x86_64/stable found in remote flathub
Installing org.gnome.Platform/x86_64/47
Installing org.gnome.TextEditor/x86_64/stable
Installation complete.

Name           Application ID          Version  Branch  Installation
Text Editor    org.gnome.TextEditor    47.1     stable  system
               org.gnome.Platform     47       stable  system

Uninstalling org.gnome.TextEditor/x86_64/stable
Deleting data for org.gnome.TextEditor/x86_64/stable`,
  },
};
