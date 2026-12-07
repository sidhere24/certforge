// Lab batch for the CKS course, Domain 6 (Monitoring, Logging and Runtime
// Security): 6.1 audit log, 6.2 runtime detection, 6.3 attack phases,
// 6.4 container immutability.
//
// Commands are the lesson's own (jq/grep over the audit log, kubectl against
// the falco DaemonSet, kubectl exec/debug); transcripts are representative.
export const LABS = {
  "CKS-d6s1": {
    "title": "Lab: 6.1 Read the Kubernetes audit log",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Read the log tail",
      "Find the role binding changes",
      "Filter by audit level",
      "Match entries to identities"
    ],
    "code": `# 1. The last requests the API server recorded
sudo tail -n 50 /var/log/kubernetes/audit.log

# 2. Who changed the role bindings, and what did they do?
grep "rolebindings" /var/log/kubernetes/audit.log | jq '.user.username, .verb, .objectRef.name'

# 3. Every request that was recorded with its full body
jq -c 'select(.level == "RequestResponse") | {user: .user.username, verb, resource: .objectRef.resource}' /var/log/kubernetes/audit.log`,
    "output": `{"kind":"Event","apiVersion":"audit.k8s.io/v1","level":"Metadata","auditID":"9f2c1a7e-4b3d-4c8e-9a1f-2d6b8e0c4a75","stage":"ResponseComplete","requestURI":"/api/v1/namespaces/payments/secrets?limit=500","verb":"list","user":{"username":"kubernetes-admin","groups":["system:masters","system:authenticated"]},"sourceIPs":["10.0.0.5"],"objectRef":{"resource":"secrets","namespace":"payments","apiVersion":"v1"},"responseStatus":{"metadata":{},"code":200},"requestReceivedTimestamp":"2026-12-07T09:41:02.184416Z","stageTimestamp":"2026-12-07T09:41:02.201873Z"}
{"kind":"Event","apiVersion":"audit.k8s.io/v1","level":"Metadata","auditID":"2b7d4e1a-8c9f-4a2b-b3d6-5e8f0a7c1d24","stage":"ResponseComplete","requestURI":"/apis/rbac.authorization.k8s.io/v1/namespaces/payments/rolebindings","verb":"create","user":{"username":"kubernetes-admin","groups":["system:masters","system:authenticated"]},"sourceIPs":["10.0.0.5"],"objectRef":{"resource":"rolebindings","namespace":"payments","name":"deployer-deployments","apiVersion":"rbac.authorization.k8s.io/v1"},"responseStatus":{"metadata":{},"code":201},"requestReceivedTimestamp":"2026-12-07T09:41:19.551220Z","stageTimestamp":"2026-12-07T09:41:19.563011Z"}
{"kind":"Event","apiVersion":"audit.k8s.io/v1","level":"RequestResponse","auditID":"4c1e9a2b-6d8f-4b7c-a1e3-9f0d2c8b5a46","stage":"ResponseComplete","requestURI":"/api/v1/namespaces/payments/secrets","verb":"create","user":{"username":"kubernetes-admin","groups":["system:masters","system:authenticated"]},"sourceIPs":["10.0.0.5"],"objectRef":{"resource":"secrets","namespace":"payments","name":"db-creds","apiVersion":"v1"},"responseStatus":{"metadata":{},"code":201},"requestReceivedTimestamp":"2026-12-07T09:41:44.902118Z","stageTimestamp":"2026-12-07T09:41:44.918702Z"}

kubernetes-admin
create
deployer-deployments

{"user":"kubernetes-admin","verb":"create","resource":"secrets"}
{"user":"system:serviceaccount:payments:deployer","verb":"get","resource":"secrets"}`,
  },
  "CKS-d6s2": {
    "title": "Lab: 6.2 Detect behaviour at runtime",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Check node coverage",
      "Count ready agents",
      "Read the alerts",
      "Map each alert to a rule"
    ],
    "code": `# 1. The detector runs on every node
kubectl -n falco get pods -o wide

# 2. How many nodes it is on, and how many are ready
kubectl get daemonset falco -n falco -o jsonpath='{.status.desiredNumberScheduled}{" desired, "}{.status.numberReady}{" ready\\n"}'

# 3. The alerts it has produced
kubectl -n falco logs -l app=falco --tail=50`,
    "output": `NAME          READY   STATUS    RESTARTS   AGE   IP           NODE
falco-4m2qz   1/1     Running   0          3d    10.0.0.21    worker-1
falco-7x9kp   1/1     Running   0          3d    10.0.0.22    worker-2
falco-q2w5n   1/1     Running   0          3d    10.0.0.10    control-plane

3 desired, 3 ready

09:41:02.184416311: Warning Shell spawned in a container (user=root container_id=8f3a2c1e9b04 container_name=web shell=sh parent=nginx)
09:41:19.551220873: Notice Unexpected outbound connection (command=curl container=web fd.name=203.0.113.7:443)
09:42:07.118604229: Error File below /etc opened for writing (command=sh file=/etc/passwd container_name=web)`,
  },
  "CKS-d6s3": {
    "title": "Lab: 6.3 Recognise the phase of the attack",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Look for persistence",
      "Look for bindings",
      "Look for host namespace",
      "Read the runtime view"
    ],
    "code": `# 1. Scheduled jobs are a persistence signal
kubectl get cronjobs -A

# 2. Bindings are the other one
kubectl get rolebindings -A

# 3. Any pod sharing the host PID namespace?
kubectl get pods -A -o json | jq -r '.items[] | select(.spec.hostPID == true) | .metadata.namespace + "/" + .metadata.name'

# 4. What the runtime detector saw
kubectl -n falco logs -l app=falco --tail=50`,
    "output": `NAMESPACE    NAME          SCHEDULE       SUSPEND   ACTIVE   LAST SCHEDULE   AGE
default      backup        0 2 * * *      False     0        7h              12d
kube-system  system-sync   */5 * * * *    False     0        2m              2h
monitoring   rotate-logs   0 0 * * *      False     0        9h              30d
payments     reconcile     */15 * * * *   False     0        6m              3d

NAMESPACE    NAME                   ROLE                              AGE
default      system-sync            ClusterRole/cluster-admin         2h
kube-system  kube-proxy             ClusterRole/system:node-proxier   19d
payments     deployer-deployments   Role/deployments-editor           3d

default/troubleshooter

10:12:44.318204119: Warning Shell spawned in a container (user=root container_id=2c9f1a8e7d3b container_name=web shell=bash parent=runc)
10:13:02.904451873: Notice Unexpected outbound connection (command=curl container=web fd.name=198.51.100.23:8080)
10:13:29.661033741: Warning Sensitive file opened for reading by non-trusted program (user=root command=cat file=/etc/shadow container_name=web)`,
  },
  "CKS-d6s4": {
    "title": "Lab: 6.4 Keep containers immutable while they run",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Run with a read-only root",
      "Read the image reference",
      "Try a write outside the mount",
      "Debug without changing it"
    ],
    "code": `# 1. A container with a read-only root, and a writable /tmp
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: Pod
metadata:
  name: api
  namespace: payments
spec:
  containers:
  - name: api
    image: registry.example.com/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29
    securityContext:
      readOnlyRootFilesystem: true
      allowPrivilegeEscalation: false
    volumeMounts:
    - name: tmp
      mountPath: /tmp
  volumes:
  - name: tmp
    emptyDir: {}
YAML

# 2. The image the pod actually runs
kubectl get pod api -n payments -o jsonpath='{.spec.containers[0].image}'

# 3. A write outside the writable mount is refused
kubectl exec api -n payments -- sh -c 'echo hi > /app/x'

# 4. Debug without changing the pod
kubectl debug -n payments pod/api --image=busybox --target=api`,
    "output": `pod/api created

registry.example.com/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29

sh: 1: can't create /app/x: Read-only file system

Defaulting debug container name to debugger-8xz4k.
If you don't see a command prompt, try pressing enter.`,
  },
};
