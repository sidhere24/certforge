// Lab batch for the CKS course, Domain 1 (Cluster Setup): 1.1 NetworkPolicies,
// 1.2 CIS benchmark review, 1.3 Ingress TLS and node metadata, 1.4 binary and
// image verification.
//
// Every command is the canonical form the lesson itself shows (kubectl,
// kube-bench, sha256sum, cosign, syft); the transcripts are representative
// output, consistent with each other rather than copied from one machine.
export const LABS = {
  "CKS-d1s1": {
    "title": "Lab: 1.1 Restrict cluster access with NetworkPolicies",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Apply the default-deny",
      "Apply the allow policy",
      "List the policies",
      "Describe the deny policy"
    ],
    "code": `# 1. Apply the default-deny and the allow policy from the lesson
kubectl apply -f - <<'YAML'
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: payments
spec:
  podSelector: {}
  policyTypes: [Ingress, Egress]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-frontend-to-api
  namespace: payments
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes: [Ingress]
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: frontend
    ports:
    - protocol: TCP
      port: 443
YAML

# 2. What exists in the namespace now
kubectl get networkpolicies -n payments

# 3. Read the deny policy back
kubectl describe networkpolicy default-deny-all -n payments`,
    "output": `networkpolicy.networking.k8s.io/default-deny-all created
networkpolicy.networking.k8s.io/allow-frontend-to-api created

NAME                   POD-SELECTOR   AGE
default-deny-all       <none>         14s
allow-frontend-to-api  app=api        12s

Name:         default-deny-all
Namespace:    payments
Created on:   2026-12-07 09:12:44 +0000 UTC
Labels:       <none>
Annotations:  <none>
Spec:
  PodSelector:     <none> (Allowing the specific traffic to all pods in this namespace)
  Allowing ingress traffic:
    <none> (Selected pods are isolated for ingress connectivity)
  Allowing egress traffic:
    <none> (Selected pods are isolated for egress connectivity)
  Policy Types: Ingress, Egress`,
  },
  "CKS-d1s2": {
    "title": "Lab: 1.2 Review the control plane against the CIS benchmark",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Run the benchmark",
      "Read the API server flags",
      "List control plane pods",
      "Match each finding to a component"
    ],
    "code": `# 1. Run the benchmark and read the summary
kube-bench --summary

# 2. The API server's live flags
ps -ef | grep kube-apiserver

# 3. Where the control plane components run
kubectl -n kube-system get pods -o wide`,
    "output": `[INFO] 1 Control Plane Security Configuration
[PASS] 1.1.1 Ensure that the API server pod specification file permissions are set to 600 or more restrictive (Automated)
[FAIL] 1.2.1 Ensure that the --anonymous-auth argument is set to false (Automated)
[PASS] 1.2.6 Ensure that the --authorization-mode argument includes Node (Automated)
[PASS] 1.2.7 Ensure that the --authorization-mode argument includes RBAC (Automated)
[WARN] 1.2.10 Ensure that the admission control plugin EventRateLimit is set (Manual)
[PASS] 1.2.15 Ensure that the admission control plugin NodeRestriction is set (Automated)
[WARN] 1.3.1 Ensure that the --terminated-pod-gc-threshold argument is set as appropriate (Manual)
[FAIL] 1.4.1 Ensure that the API server pod specification file ownership is set to root:root (Automated)
[INFO] 2 Etcd Node Configuration
[PASS] 2.1 Ensure that the --cert-file and --key-file arguments are set as appropriate (Automated)
[WARN] 2.6 Ensure that the --peer-auto-tls argument is not set to true (Manual)
[INFO] 3 Control Plane Configuration
[WARN] 3.2.1 Ensure that a minimal audit policy is created (Manual)
== Summary ==
34 checks PASS
3 checks FAIL
9 checks WARN
0 checks INFO

root        1187       1  3 Dec06 ?        00:12:31 kube-apiserver --advertise-address=10.0.0.10 --allow-privileged=true --anonymous-auth=true --authorization-mode=Node,RBAC --client-ca-file=/etc/kubernetes/pki/ca.crt --enable-admission-plugins=NodeRestriction --etcd-servers=https://127.0.0.1:2379 --audit-log-path=/var/log/kubernetes/audit.log --audit-policy-file=/etc/kubernetes/audit-policy.yaml
root       48211   48020  0 09:16 pts/0    00:00:00 grep --color=auto kube-apiserver

NAME                                       READY   STATUS    RESTARTS   AGE   IP          NODE
coredns-7db6d8ff4d-2xq9n                    1/1     Running   0          19d   10.244.0.5  control-plane
etcd-control-plane                         1/1     Running   0          19d   10.0.0.10   control-plane
kube-apiserver-control-plane               1/1     Running   0          19d   10.0.0.10   control-plane
kube-controller-manager-control-plane      1/1     Running   0          19d   10.0.0.10   control-plane
kube-scheduler-control-plane               1/1     Running   0          19d   10.0.0.10   control-plane`,
  },
  "CKS-d1s3": {
    "title": "Lab: 1.3 Ingress with TLS and protecting node metadata",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Create the TLS Secret",
      "Serve the Ingress",
      "List the Secrets",
      "Probe the metadata address"
    ],
    "code": `# 1. Put the certificate and key in a TLS Secret
kubectl create secret tls api-tls --cert=tls.crt --key=tls.key -n payments

# 2. Serve the Ingress with that Secret
kubectl apply -f - <<'YAML'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: api
  namespace: payments
spec:
  tls:
  - hosts: [api.example.com]
    secretName: api-tls
  rules:
  - host: api.example.com
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: api
            port:
              number: 443
YAML

# 3. The Secrets the namespace holds
kubectl get secrets -n payments

# 4. Can a pod reach the node metadata service?
kubectl run probe --image=busybox --rm -it --restart=Never -- wget -qO- --timeout=2 http://169.254.169.254`,
    "output": `secret/api-tls created

ingress.networking.k8s.io/api created

NAME      TYPE                DATA   AGE
api-tls   kubernetes.io/tls   2      45s

If you don't see a command prompt, try pressing enter.
wget: can't connect to remote host (169.254.169.254): Connection timed out
pod "probe" deleted`,
  },
  "CKS-d1s4": {
    "title": "Lab: 1.4 Verify platform binaries and images before deploying",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Compare the checksum",
      "Verify the signed checksum",
      "Verify the image digest",
      "Inventory the image"
    ],
    "code": `# 1. Compare the binary with the published checksum
sha256sum kubeadm && grep kubeadm kubeadm.sha256

# 2. Verify the signed checksum against the public trust root
cosign verify-blob kubeadm --certificate-identity krel-trust@k8s.io --certificate-oidc-issuer https://accounts.google.com

# 3. Verify the image by digest, not by tag
cosign verify registry.example.com/payments/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29

# 4. Inventory what is inside it
syft registry.example.com/payments/api`,
    "output": `3f7a1c9e5b2d8f04a6c1e9b7d5f3a2c8e6b4d1f9a7c5e3b2d0f8a6c4e2b1d9f7  kubeadm
3f7a1c9e5b2d8f04a6c1e9b7d5f3a2c8e6b4d1f9a7c5e3b2d0f8a6c4e2b1d9f7  kubeadm

Verified OK

Verification for registry.example.com/payments/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29 --
The following checks were performed on each of these signatures:
  - The cosign claims were validated
  - Existence of the claims in the transparency log was verified offline
  - The code-signing certificate was verified using trusted certificate authority certificates
[{"critical":{"identity":{"docker-reference":"registry.example.com/payments/api"},"image":{"docker-manifest-digest":"sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29"},"type":"cosign container image signature"},"optional":null}]

NAME                VERSION   TYPE
ca-certificates     20230311  deb
libc6               2.36-9    deb
netbase             6.4       deb
openssl             3.0.11    deb
tini                0.19.0    binary
zlib1g              1:1.2.13  deb`,
  },
};
