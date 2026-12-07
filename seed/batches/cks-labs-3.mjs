// Lab batch for the CKS course, Domain 3 (System Hardening): 3.1 host OS
// footprint, 3.2 least-privilege identity, 3.3 external network access,
// 3.4 AppArmor and seccomp.
//
// Commands are the ones the lessons show (ss, systemctl, rpm, sshd/sudoers
// reads, firewall-cmd, iptables, kubectl run, aa-status); transcripts are
// representative output from one hardened node.
export const LABS = {
  "CKS-d3s1": {
    "title": "Lab: 3.1 Minimise the host operating system footprint",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "List listening sockets",
      "List running services",
      "Count installed packages",
      "List services enabled at boot"
    ],
    "code": `# 1. Every listening socket on the node
ss -tulpn

# 2. The services that are running right now
systemctl list-units --type=service --state=running

# 3. How many packages the node image carries
rpm -qa | wc -l

# 4. The services that start at boot
systemctl list-unit-files --state=enabled`,
    "output": `Netid State  Recv-Q Send-Q Local Address:Port  Peer Address:Port Process
udp   UNCONN 0      0          127.0.0.54:53         0.0.0.0:*     users:(("systemd-resolve",pid=641,fd=20))
tcp   LISTEN 0      4096       127.0.0.53:53         0.0.0.0:*     users:(("systemd-resolve",pid=641,fd=18))
tcp   LISTEN 0      4096       0.0.0.0:22            0.0.0.0:*     users:(("sshd",pid=812,fd=3))
tcp   LISTEN 0      4096       127.0.0.1:10248       0.0.0.0:*     users:(("kubelet",pid=1421,fd=14))
tcp   LISTEN 0      4096       0.0.0.0:10250       0.0.0.0:*     users:(("kubelet",pid=1421,fd=16))
tcp   LISTEN 0      4096       0.0.0.0:10256       0.0.0.0:*     users:(("kube-proxy",pid=1533,fd=4))
tcp   LISTEN 0      4096       0.0.0.0:6443        0.0.0.0:*     users:(("kube-apiserver",pid=1187,fd=3))
tcp   LISTEN 0      4096       127.0.0.1:2379       0.0.0.0:*     users:(("etcd",pid=875,fd=12))

  UNIT                     LOAD   ACTIVE SUB     DESCRIPTION
  containerd.service       loaded active running containerd container runtime
  cron.service             loaded active running Regular background program processing daemon
  kubelet.service          loaded active running kubelet: The Kubernetes Node Agent
  rsyslog.service          loaded active running System Logging Service
  ssh.service              loaded active running OpenBSD Secure Shell server
  systemd-journald.service loaded active running Journal Service
  systemd-resolved.service loaded active running Network Name Resolution
6 loaded units listed.

482

UNIT FILE                STATE    PRESET
containerd.service       enabled  enabled
cron.service             enabled  enabled
kubelet.service          enabled  enabled
rsyslog.service          enabled  enabled
ssh.service              enabled  enabled
systemd-resolved.service enabled  enabled
6 unit files listed.`,
  },
  "CKS-d3s2": {
    "title": "Lab: 3.2 Run everything under a least-privilege identity",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Create a service account",
      "Find interactive shells",
      "Read the SSH policy",
      "Read the sudo grant"
    ],
    "code": `# 1. A service account with no login shell
useradd --system --shell /usr/sbin/nologin svc-payments && getent passwd svc-payments

# 2. Which accounts still have a real shell
getent passwd | awk -F: '$7 !~ /(nologin|false)$/ {print $1, $7}'

# 3. What SSH still accepts
grep -E '^(PermitRootLogin|PasswordAuthentication)' /etc/ssh/sshd_config

# 4. What the platform group may run as root
grep -E '^%platform' /etc/sudoers`,
    "output": `svc-payments:x:998:998::/home/svc-payments:/usr/sbin/nologin

root /bin/bash
ubuntu /bin/bash

PermitRootLogin no
PasswordAuthentication no

%platform ALL=(root) NOPASSWD: /usr/bin/systemctl restart kubelet, /usr/bin/journalctl -u kubelet`,
  },
  "CKS-d3s3": {
    "title": "Lab: 3.3 Minimise external access to the network",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Read the host firewall",
      "Read the raw rules",
      "Probe the metadata address",
      "Label a namespace"
    ],
    "code": `# 1. What the node firewall allows
firewall-cmd --list-all

# 2. The raw rule set
iptables -S

# 3. Can a pod reach the metadata address?
kubectl run probe --image=busybox --rm -it --restart=Never -- wget -qO- --timeout=2 http://169.254.169.254

# 4. Put a namespace under the restricted profile
kubectl label --overwrite namespace payments pod-security.kubernetes.io/enforce=restricted`,
    "output": `public (active)
  target: default
  interfaces: eth0
  services: dhcpv6-client ssh
  ports: 10250/tcp 6443/tcp

-P INPUT ACCEPT
-P FORWARD DROP
-P OUTPUT ACCEPT
-N CILIUM_INPUT
-N CILIUM_OUTPUT
-A INPUT -m conntrack --ctstate RELATED,ESTABLISHED -j ACCEPT
-A INPUT -p tcp -m tcp --dport 22 -j ACCEPT
-A INPUT -p tcp -m tcp --dport 6443 -s 10.0.0.0/24 -j ACCEPT
-A INPUT -p tcp -m tcp --dport 10250 -s 10.0.0.0/24 -j ACCEPT
-A INPUT -j CILIUM_INPUT
-A INPUT -j REJECT --reject-with icmp-port-unreachable
-A OUTPUT -j CILIUM_OUTPUT
-A FORWARD -j CILIUM_FORWARD

If you don't see a command prompt, try pressing enter.
wget: can't connect to remote host (169.254.169.254): Connection timed out
pod "probe" deleted

namespace/payments labeled`,
  },
  "CKS-d3s4": {
    "title": "Lab: 3.4 Harden the kernel with AppArmor and seccomp",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Read the seccomp state",
      "List AppArmor profiles",
      "Ship a local profile",
      "Reference it from a pod"
    ],
    "code": `# 1. The seccomp state of the process
cat /proc/1/status | grep Seccomp

# 2. The AppArmor profiles on the node
aa-status

# 3. A local profile delivered as a ConfigMap
kubectl create configmap seccomp-api --from-file=api.json`,
    "output": `Seccomp:	2
Seccomp_filters:	1

apparmor module is loaded.
14 profiles are loaded.
12 profiles are in enforce mode.
   /usr/bin/man
   cri-containerd.apparmor.d
   docker-default
   k8s-default-webserver-7b9c6d4f8a
2 profiles are in complain mode.
   kube-proxy
0 processes have profiles defined.
0 processes are in enforce mode.
0 processes are in complain mode.
0 processes are unconfined but have a profile defined.

configmap/seccomp-api created`,
  },
};
