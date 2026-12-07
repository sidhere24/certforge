// Lab batch for LFCS: 1.6 confinement, 2.1 addressing and routing,
// 2.2 NetworkManager, 2.3 network troubleshooting, 2.4 time sync.
//
// Commands are the lesson's own forms; transcripts are representative of a
// Linux host. Silent commands are noted with what changed.
export const LABS = {
  "LFCS-d1s6": {
    "title": "Lab: 1.6 Confinement: SELinux, containers and virtual machines",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the label", "Check the mode", "Relabel the tree", "Run a container"],
    "code": `# 1. The SELinux label on the web root, and the mode the host is in
ls -Z /srv/www/index.html
getenforce

# 2. Fix the labels under the web root
restorecon -Rv /srv/www

# 3. Run the API in a container and publish its port
podman run -d --name api -p 8080:80 nginx
podman ps`,
    "output": `-rw-r--r--. 1 root root system_u:object_r:httpd_sys_content_t:s0 /srv/www/index.html

Enforcing

Relabeled /srv/www/index.html from unconfined_u:object_r:user_home_t:s0 to system_u:object_r:httpd_sys_content_t:s0

7e0e2fe46a077e5d048935550df96c17074f23129d3c1a3e1d16cc79ab82bfee

CONTAINER ID  IMAGE                           COMMAND               CREATED        STATUS        PORTS                 NAMES
7e0e2fe46a07  docker.io/library/nginx:latest  nginx -g daemon o...  5 seconds ago  Up 4 seconds  0.0.0.0:8080->80/tcp  api`,
  },
  "LFCS-d2s1": {
    "title": "Lab: 2.1 IPv4 and IPv6 addressing, and static routing",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read addresses", "Read the route table", "Add a static route", "Ask which route wins"],
    "code": `# 1. Addresses and routes in brief
ip -brief address
ip route

# 2. Add a route to the 192.0.2.0/24 network
ip route add 192.0.2.0/24 via 198.51.100.1 dev ens192

# 3. Ask the kernel which route it would use
ip route get 192.0.2.50`,
    "output": `lo               UNKNOWN        127.0.0.1/8 ::1/128
ens192           UP             198.51.100.10/24 fe80::a00:27ff:fe4e:66a1/64

default via 198.51.100.1 dev ens192 proto static
198.51.100.0/24 dev ens192 proto kernel scope link src 198.51.100.10

(no output - the route is added to the main table)

192.0.2.50 via 198.51.100.1 dev ens192 src 198.51.100.10 uid 0
    cache`,
  },
  "LFCS-d2s2": {
    "title": "Lab: 2.2 Persistent network configuration with NetworkManager",
    "shell_type": "bash · Linux",
    "arch_flow": ["List devices", "List profiles", "Change DNS", "Reactivate and check"],
    "code": `# 1. What NetworkManager sees
nmcli device status
nmcli connection show

# 2. Point the office profile at a second DNS server
nmcli connection modify office ipv4.dns "192.0.2.53,192.0.2.54"

# 3. Reactivate it and check the result
nmcli connection up office
ip -brief address`,
    "output": `DEVICE   TYPE      STATE         CONNECTION
ens192   ethernet  connected     office
lo       loopback  unmanaged     --
docker0  bridge    connected     docker0

NAME    UUID                                  TYPE      DEVICE
office  6f1c2d3e-4a5b-6c7d-8e9f-0a1b2c3d4e5f  ethernet  ens192
docker0 9b2f4c1d-7e80-4a11-8c3d-2b1a0f9e8d7c  bridge    docker0

(no output - the profile is updated on disk)

Connection successfully activated (D-Bus active path: /org/freedesktop/NetworkManager/ActiveConnection/4)

lo               UNKNOWN        127.0.0.1/8 ::1/128
ens192           UP             192.0.2.10/24 fe80::a00:27ff:fe4e:66a1/64
docker0          DOWN           172.17.0.1/16`,
  },
  "LFCS-d2s3": {
    "title": "Lab: 2.3 Troubleshooting the network, and DNS resolution",
    "shell_type": "bash · Linux",
    "arch_flow": ["Addresses and routes", "Ping the peer", "Resolve the name", "Ask the server directly"],
    "code": `# 1. The interface, its addresses and the route table
ip -brief address
ip route

# 2. Can we reach the file server?
ping -c 3 192.0.2.20

# 3. What name does the resolver give back?
getent hosts fileserver.internal

# 4. Which resolver is configured, and does it answer?
cat /etc/resolv.conf
dig fileserver.internal @192.0.2.53`,
    "output": `lo               UNKNOWN        127.0.0.1/8 ::1/128
enp1s0           UP             192.0.2.10/24 fe80::a00:27ff:fe4e:66a1/64

default via 192.0.2.1 dev enp1s0 proto static
192.0.2.0/24 dev enp1s0 proto kernel scope link src 192.0.2.10

PING 192.0.2.20 (192.0.2.20) 56(84) bytes of data.
64 bytes from 192.0.2.20: icmp_seq=1 ttl=64 time=0.412 ms
64 bytes from 192.0.2.20: icmp_seq=2 ttl=64 time=0.389 ms
64 bytes from 192.0.2.20: icmp_seq=3 ttl=64 time=0.401 ms
--- 192.0.2.20 ping statistics ---
3 packets transmitted, 3 received, 0% packet loss, time 2003ms
rtt min/avg/max/mdev = 0.389/0.400/0.412/0.009 ms

192.0.2.30      fileserver.internal

nameserver 192.0.2.53
search internal
options ndots:1

; <<>> DiG 9.18.28 <<>> fileserver.internal @192.0.2.53
;; global options: +cmd
;; Got answer:
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 41234
;; flags: qr aa rd ra; QUERY: 1, ANSWER: 1, AUTHORITY: 0, ADDITIONAL: 1
;; QUESTION SECTION:
;fileserver.internal.		IN	A
;; ANSWER SECTION:
fileserver.internal.	3600	IN	A	192.0.2.30
;; Query time: 1 msec
;; SERVER: 192.0.2.53#53(192.0.2.53)
;; WHEN: Mon Dec 07 09:22:14 UTC 2026
;; MSG SIZE  rcvd: 64`,
  },
  "LFCS-d2s4": {
    "title": "Lab: 2.4 Time synchronisation with time servers",
    "shell_type": "bash · Linux",
    "arch_flow": ["Read the config", "Start chronyd", "List the sources", "Check the clock"],
    "code": `# 1. The time sources this host is configured to use
cat /etc/chrony.conf

# 2. Start the daemon now and at every boot
systemctl enable --now chronyd

# 3. Which sources are reachable, and how far off is the clock?
chronyc sources -v
chronyc tracking

# 4. The timezone and the clock state
timedatectl status`,
    "output": `# Use public servers from the pool.ntp.org project.
pool 2.pool.ntp.org iburst
driftfile /var/lib/chrony/chrony.drift
makestep 1.0 3
rtcsync
logdir /var/log/chrony

Created symlink /etc/systemd/system/multi-user.target.wants/chronyd.service → /usr/lib/systemd/system/chronyd.service.

  .-- Source mode  '^' = server, '=' = peer, '#' = local clock.
 / .- Source state '*' = current best, '+' = combined, '-' = not combined,
| /             'x' = may be in error, '~' = too variable, '?' = unreachable.
||  .- xxxx [ yyyy ] +/- zzzz
|| /   Reachability register (octal) -.           |  xxxx = adjusted offset,
|| |   Original last sample offset (seconds) --.  |        yyyy = measured offset,
|| |                                            |        zzzz = estimated error.
MS Name/IP address         Stratum Poll Reach LastRx Last sample
^* ntp1.example.net              2   6   377    34   -12us[  -8us] +/-   18ms
^+ ntp2.example.net              2   6   377    35   +186us[ +190us] +/-   22ms
^? time.invalid                  0   6     0     -     +0ns[   +0ns] +/-    0ns

Reference ID    : C0A80001 (ntp1.example.net)
Stratum         : 2
Ref time (UTC)  : Mon Dec 07 09:20:11 2026
System time     : 0.000012 seconds fast of NTP time
Last offset     : -0.000008 seconds
RMS offset      : 0.000021 seconds
Frequency       : 3.214 ppm slow
Residual freq   : -0.002 ppm
Skew            : 0.041 ppm
Root delay      : 0.012345 seconds
Root dispersion : 0.000982 seconds
Update interval : 64.2 seconds
Leap status     : Normal

               Local time: Mon 2026-12-07 09:22:31 UTC
           Universal time: Mon 2026-12-07 09:22:31 UTC
                 RTC time: Mon 2026-12-07 09:22:30
                Time zone: UTC (UTC, +0000)
System clock synchronized: yes
              NTP service: active
          RTC in local TZ: no`,
  },
};
