// Lab batch for the CKS course, Domain 2 (Cluster Hardening): 2.1 RBAC,
// 2.2 service accounts, 2.3 restricting the API server, 2.4 upgrades.
//
// Commands are the canonical forms the lessons show (kubectl auth can-i,
// kubeadm, etcdctl, ps/grep); the transcripts are representative output that
// stays consistent from one chunk to the next.
export const LABS = {
  "CKS-d2s1": {
    "title": "Lab: 2.1 Use role-based access control to minimise exposure",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Create the namespaced Role",
      "Bind it to a subject",
      "Check deployments",
      "Check secrets and list all"
    ],
    "code": `# 1. A namespaced Role and the binding that grants it
kubectl apply -f - <<'YAML'
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployments-reader
  namespace: payments
rules:
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: deployments-reader
  namespace: payments
subjects:
- kind: User
  name: alice
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: Role
  name: deployments-reader
YAML

# 2. What the subject may do with deployments
kubectl auth can-i list deployments --as=alice -n payments

# 3. What the subject may do with secrets
kubectl auth can-i list secrets --as=alice -n payments

# 4. Everything the subject holds in this namespace
kubectl auth can-i --list --as=alice -n payments`,
    "output": `role.rbac.authorization.k8s.io/deployments-reader created
rolebinding.rbac.authorization.k8s.io/deployments-reader created

yes

no

Resources                                     Non-Resource URLs   Resource Names   Verbs
deployments.apps                              []                  []               [get list watch]
selfsubjectaccessreviews.authorization.k8s.io []                  []               [create]
selfsubjectrulesreviews.authorization.k8s.io  []                  []               [create]`,
  },
  "CKS-d2s2": {
    "title": "Lab: 2.2 Use service accounts carefully",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Create the account",
      "Grant it one role",
      "Check the grant",
      "Read the token setting"
    ],
    "code": `# 1. A dedicated account that does not mount a token
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: ServiceAccount
metadata:
  name: deployer
  namespace: payments
automountServiceAccountToken: false
YAML

# 2. A narrow role and a binding that names only this account
kubectl apply -f - <<'YAML'
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployments-editor
  namespace: payments
rules:
- apiGroups: ["apps"]
  resources: ["deployments"]
  verbs: ["get", "list", "update"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: deployer-deployments
  namespace: payments
subjects:
- kind: ServiceAccount
  name: deployer
  namespace: payments
roleRef:
  apiGroup: rbac.authorization.k8s.io
  kind: Role
  name: deployments-editor
YAML

# 3. What the account may do, asked of the API server
kubectl auth can-i update deployments --as=system:serviceaccount:payments:deployer -n payments

# 4. The accounts in the namespace, and the token setting on ours
kubectl get serviceaccounts -n payments
kubectl get serviceaccount deployer -n payments -o jsonpath='{.automountServiceAccountToken}{"\\n"}'`,
    "output": `serviceaccount/deployer created

role.rbac.authorization.k8s.io/deployments-editor created
rolebinding.rbac.authorization.k8s.io/deployer-deployments created

yes

NAME       SECRETS   AGE
default    0         19d
deployer   0         12s

false`,
  },
  "CKS-d2s3": {
    "title": "Lab: 2.3 Restrict access to the Kubernetes API",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Read the live flags",
      "Read the static pod manifest",
      "Read the audit log",
      "Match each entry to a level"
    ],
    "code": `# 1. The API server's live flags
ps -ef | grep kube-apiserver

# 2. The same settings in the static pod manifest
sudo grep -E 'anonymous-auth|authorization-mode|enable-admission-plugins|audit-log-path|audit-policy-file' /etc/kubernetes/manifests/kube-apiserver.yaml

# 3. What the audit log recorded, one line per request
sudo tail -n 20 /var/log/kubernetes/audit.log | jq -c '{user: .user.username, verb, resource: .objectRef.resource, level: .level}'`,
    "output": `root        1187       1  3 Dec06 ?        00:12:31 kube-apiserver --advertise-address=10.0.0.10 --allow-privileged=true --anonymous-auth=false --authorization-mode=Node,RBAC --client-ca-file=/etc/kubernetes/pki/ca.crt --enable-admission-plugins=NodeRestriction --audit-log-path=/var/log/kubernetes/audit.log --audit-policy-file=/etc/kubernetes/audit-policy.yaml
root       48211   48020  0 09:16 pts/0    00:00:00 grep --color=auto kube-apiserver

    - --anonymous-auth=false
    - --authorization-mode=Node,RBAC
    - --enable-admission-plugins=NodeRestriction
    - --audit-log-path=/var/log/kubernetes/audit.log
    - --audit-policy-file=/etc/kubernetes/audit-policy.yaml

{"user":"system:node:worker-1","verb":"get","resource":"pods","level":"Metadata"}
{"user":"kubernetes-admin","verb":"create","resource":"rolebindings","level":"Metadata"}
{"user":"kubernetes-admin","verb":"create","resource":"secrets","level":"RequestResponse"}
{"user":"system:kube-controller-manager","verb":"update","resource":"events","level":"None"}`,
  },
  "CKS-d2s4": {
    "title": "Lab: 2.4 Upgrade Kubernetes to avoid vulnerabilities",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Plan the upgrade",
      "Snapshot etcd",
      "Drain and upgrade a node",
      "Check the node versions"
    ],
    "code": `# 1. What the upgrade would do
kubeadm upgrade plan

# 2. Snapshot the store before touching anything
etcdctl snapshot save /var/backups/etcd-$(date +%F).db

# 3. Drain the node, upgrade its kubelet config, bring it back
kubectl drain worker-1 --ignore-daemonsets
kubeadm upgrade node
kubectl uncordon worker-1

# 4. Every node reports its version
kubectl get nodes -o wide`,
    "output": `[upgrade/config] Making sure the configuration is correct:
[upgrade/version] You have chosen to change the cluster version to "v1.35.1"
[upgrade/versions] Cluster version: v1.34.2
[upgrade/versions] kubeadm version: v1.35.1
[upgrade/plan] Components that will be upgraded:
    kube-apiserver               v1.34.2 -> v1.35.1
    kube-controller-manager      v1.34.2 -> v1.35.1
    kube-scheduler               v1.34.2 -> v1.35.1
    kube-proxy                   v1.34.2 -> v1.35.1
    CoreDNS                      v1.11.1 -> v1.12.0
    etcd                         3.5.12 -> 3.5.15

{"level":"info","ts":"2026-12-07T09:20:11Z","caller":"snapshot/v3_snapshot.go:65","msg":"created temporary db file","path":"/var/backups/etcd-2026-12-07.db.part"}
{"level":"info","ts":"2026-12-07T09:20:12Z","caller":"snapshot/v3_snapshot.go:76","msg":"fetching snapshot","endpoint":"127.0.0.1:2379"}
{"level":"info","ts":"2026-12-07T09:20:13Z","caller":"snapshot/v3_snapshot.go:89","msg":"fetched snapshot","endpoint":"127.0.0.1:2379","size":"5.2 MB","took":"1 second"}
{"level":"info","ts":"2026-12-07T09:20:13Z","caller":"snapshot/v3_snapshot.go:98","msg":"saved","path":"/var/backups/etcd-2026-12-07.db"}
Snapshot saved at /var/backups/etcd-2026-12-07.db

node/worker-1 cordoned
Warning: ignoring DaemonSet-managed Pods: kube-system/cilium-4m2qz, kube-system/kube-proxy-x7k2p
evicting pod default/web-6d8f7c5b9-k2m4p
evicting pod kube-system/coredns-7db6d8ff4d-2xq9n
pod/web-6d8f7c5b9-k2m4p evicted
pod/coredns-7db6d8ff4d-2xq9n evicted
node/worker-1 drained

[upgrade] Reading configuration from the "kubeadm-config" ConfigMap in namespace "kube-system"...
[upgrade] Using kubelet config from the cluster
[upgrade/version] You have chosen to change the node version to "v1.35.1"
[upgrade] Upgrading the kubelet configuration
[upgrade] The kubelet configuration has been upgraded

node/worker-1 uncordoned

NAME            STATUS   ROLES           AGE   VERSION   INTERNAL-IP   OS-IMAGE             KERNEL-VERSION      CONTAINER-RUNTIME
control-plane   Ready    control-plane   19d   v1.35.1   10.0.0.10     Ubuntu 24.04.1 LTS   6.8.0-45-generic    containerd://1.7.22
worker-1        Ready    <none>          19d   v1.35.1   10.0.0.21     Ubuntu 24.04.1 LTS   6.8.0-45-generic    containerd://1.7.22
worker-2        Ready    <none>          19d   v1.34.2   10.0.0.22     Ubuntu 24.04.1 LTS   6.8.0-45-generic    containerd://1.7.22`,
  },
};
