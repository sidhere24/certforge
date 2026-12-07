// Lab batch for RHCSA: 7.3 (unit files), 7.4 (bootloader and time), 8.1
// (nmcli), 8.2 (host names) and 8.3 (autoconnect and firewall).
//
// Commands are the lesson's own RHEL 10 forms. Outputs are representative of a
// RHEL 9/10 host: kernel versions, addresses and dates differ per machine, but
// the shape and every field name are real.
export const LABS = {
  "RHCSA-d7s3": {
    "title": "Lab 7.3: Mask, unmask and re-read unit files",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Mask a unit",
      "See it is masked",
      "Unmask it",
      "Re-read and audit"
    ],
    "code": `# 1. Block a unit completely
systemctl mask httpd

# 2. What does systemd say now?
systemctl is-enabled httpd

# 3. Undo the mask
systemctl unmask httpd

# 4. A new unit file on disk: re-read it, then look at it
systemctl daemon-reload && systemctl status newservice

# 5. Audit the boot-time setting of every service
systemctl list-unit-files --type=service`,
    "output": `Created symlink '/etc/systemd/system/httpd.service' → '/dev/null'.

masked

Removed '/etc/systemd/system/httpd.service'.

● newservice.service - New Service
     Loaded: loaded (/etc/systemd/system/newservice.service; disabled; preset: disabled)
     Active: inactive (dead)

UNIT FILE                    STATE    PRESET
auditd.service               enabled  enabled
autofs.service               disabled enabled
chronyd.service              enabled  enabled
crond.service                enabled  enabled
firewalld.service            enabled  enabled
httpd.service                disabled disabled
sshd.service                 enabled  enabled`,
  },
  "RHCSA-d7s4": {
    "title": "Lab 7.4: Rebuild the boot menu and set the clock",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Rebuild the boot menu",
      "Look at /boot",
      "Set time zone and NTP",
      "Check the time sources"
    ],
    "code": `# 1. Rebuild the bootloader configuration
grub2-mkconfig -o /boot/grub2/grub.cfg

# 2. What is in /boot?
ls /boot

# 3. Time zone and synchronisation, then the status
timedatectl set-timezone Europe/London && timedatectl set-ntp true && timedatectl status

# 4. Which servers is chrony using?
chronyc sources
grep -E '^(server|pool)' /etc/chrony.conf`,
    "output": `Generating grub configuration file ...
Found linux image: /boot/vmlinuz-6.12.0-32.el10.x86_64
Found initrd image: /boot/initramfs-6.12.0-32.el10.x86_64.img
Adding boot menu entry for UEFI Firmware Settings ...
done

config-6.12.0-32.el10.x86_64   initramfs-6.12.0-32.el10.x86_64.img   symvers-6.12.0-32.el10.x86_64.gz
efi                           loader                              System.map-6.12.0-32.el10.x86_64
grub2                         lost+found                          vmlinuz-6.12.0-32.el10.x86_64

               Local time: Mon 2026-12-07 10:35:12 GMT
           Universal time: Mon 2026-12-07 10:35:12 UTC
                 RTC time: Mon 2026-12-07 10:35:12
                Time zone: Europe/London (GMT, +0000)
System clock synchronized: yes
              NTP service: active
          RTC in local TZ: no

MS Name/IP address         Stratum Poll Reach LastRx Last sample
===============================================================================
^* time.cloudflare.com           3   6   377    34   +312us[ +298us] +/-   18ms
^+ ntp1.example.net              2   6   377    41   -1.2ms[ -1.4ms] +/-   25ms

pool 2.rhel.pool.ntp.org iburst`,
  },
  "RHCSA-d8s1": {
    "title": "Lab 8.1: Static IPv4 and IPv6 with nmcli",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "List the devices",
      "Set the IPv4 address",
      "Read addresses and routes",
      "Add an IPv6 address"
    ],
    "code": `# 1. Which devices exist and what are they doing?
nmcli device status

# 2. Give enp1s0 a static IPv4 address and gateway, then activate it
nmcli connection modify enp1s0 ipv4.addresses 192.0.2.10/24 ipv4.gateway 192.0.2.1 && nmcli connection up enp1s0

# 3. Read back the addresses and the routes
ip addr show
ip route show

# 4. The same interface also needs an IPv6 address
nmcli connection modify enp1s0 ipv6.addresses 2001:db8::10/64 && nmcli connection up enp1s0`,
    "output": `DEVICE  TYPE      STATE                   CONNECTION
enp1s0  ethernet  connected               enp1s0
lo      loopback  connected (externally)  lo

Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/3)

1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000
    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00
    inet 127.0.0.1/8 scope host lo
       valid_lft forever preferred_lft forever
    inet6 ::1/128 scope host
       valid_lft forever preferred_lft forever
2: enp1s0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:8a:1b:2c brd ff:ff:ff:ff:ff:ff
    inet 192.0.2.10/24 brd 192.0.2.255 scope global noprefixroute enp1s0
       valid_lft forever preferred_lft forever

default via 192.0.2.1 dev enp1s0 proto static metric 100
192.0.2.0/24 dev enp1s0 proto kernel scope link src 192.0.2.10 metric 100

Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/4)`,
  },
  "RHCSA-d8s2": {
    "title": "Lab 8.2: Host name and name resolution",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Set the host name",
      "Add a hosts entry",
      "Resolve the name",
      "Ping the host"
    ],
    "code": `# 1. Set the persistent host name and read the result
hostnamectl set-hostname server01.example.com && hostnamectl

# 2. Add a short name to /etc/hosts, then show the line
echo '192.0.2.10  server01 fileserver' >> /etc/hosts && grep fileserver /etc/hosts

# 3. Ask the resolver for the name
getent hosts fileserver

# 4. And check that the host answers
ping -c 3 fileserver`,
    "output": ` Static hostname: server01.example.com
       Icon name: computer-vm
         Chassis: vm
      Machine ID: 9f3c1a2b4d5e6f708192a3b4c5d6e7f8
         Boot ID: 1a2b3c4d5e6f708192a3b4c5d6e7f809
  Virtualization: kvm
Operating System: Red Hat Enterprise Linux 10.0 (Coughlan)
          Kernel: Linux 6.12.0-32.el10.x86_64
    Architecture: x86-64

192.0.2.10  server01 fileserver

192.0.2.10      server01

PING server01 (192.0.2.10) 56(84) bytes of data.
64 bytes from server01 (192.0.2.10): icmp_seq=1 ttl=64 time=0.312 ms
64 bytes from server01 (192.0.2.10): icmp_seq=2 ttl=64 time=0.298 ms
64 bytes from server01 (192.0.2.10): icmp_seq=3 ttl=64 time=0.301 ms
--- server01 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
rtt min/avg/max/mdev = 0.298/0.304/0.312/0.006 ms`,
  },
  "RHCSA-d8s3": {
    "title": "Lab 8.3: Autoconnect and the firewall",
    "shell_type": "bash · RHEL",
    "arch_flow": [
      "Make the connection auto",
      "Read the firewall state",
      "Open a service",
      "Open a port"
    ],
    "code": `# 1. The connection must come up by itself at boot
nmcli connection modify enp1s0 connection.autoconnect yes && nmcli connection show enp1s0 | grep autoconnect

# 2. Is firewalld running, and what is allowed?
firewall-cmd --state
firewall-cmd --list-all

# 3. Open httpd's service for good
firewall-cmd --add-service=http --permanent --reload

# 4. Open one port for an application on 8080
firewall-cmd --add-port=8080/tcp --permanent --reload`,
    "output": `connection.autoconnect:             yes

running

public (active)
  target: default
  icmp-block-inversion: no
  interfaces: enp1s0
  sources:
  services: cockpit dhcpv6-client ssh
  ports:
  protocols:
  forward: yes
  masquerade: no
  forward-ports:
  source-ports:
  icmp-blocks:
  rich rules:

success

success`,
  },
};
