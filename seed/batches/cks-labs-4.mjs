// Lab batch for the CKS course, Domain 4 (Minimize Microservice
// Vulnerabilities): 4.1 Pod Security Standards, 4.2 Secrets, 4.3 tenant
// isolation, 4.4 pod-to-pod encryption.
//
// Commands are the lesson's own (kubectl label, get, auth can-i, taint,
// cilium status, istioctl proxy-status); transcripts are representative.
export const LABS = {
  "CKS-d4s1": {
    "title": "Lab: 4.1 Enforce the pod security standards",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Label the namespace",
      "Read the labels back",
      "See a non-compliant pod refused",
      "Match the error to the profile"
    ],
    "code": `# 1. Enforce the restricted profile on the namespace
kubectl label --overwrite namespace payments pod-security.kubernetes.io/enforce=restricted pod-security.kubernetes.io/enforce-version=v1.35

# 2. The labels the namespace now carries
kubectl get namespace payments --show-labels

# 3. A pod that breaks the profile is refused
kubectl run privileged --image=busybox --privileged --restart=Never`,
    "output": `namespace/payments labeled

NAME       STATUS   AGE   LABELS
payments   Active   19d   kubernetes.io/metadata.name=payments,pod-security.kubernetes.io/enforce=restricted,pod-security.kubernetes.io/enforce-version=v1.35

Error from server (Forbidden): pods "privileged" is forbidden: violates PodSecurity "restricted:v1.35": privileged (container "privileged" must not be privileged), allowPrivilegeEscalation != false (container "privileged" must set securityContext.allowPrivilegeEscalation=false), unrestricted capabilities (container "privileged" must set securityContext.capabilities.drop=["ALL"]), runAsNonRoot != true (pod or container "privileged" must set securityContext.runAsNonRoot=true), seccompProfile (pod or container "privileged" must set securityContext.seccompProfile.type to "RuntimeDefault" or "Localhost")`,
  },
  "CKS-d4s2": {
    "title": "Lab: 4.2 Manage Kubernetes secrets",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Create a Secret",
      "List the Secrets",
      "Decode the value",
      "Check who may read them"
    ],
    "code": `# 1. A Secret, created from a literal
kubectl create secret generic db-creds --from-literal=password=S3cr3t -n payments

# 2. What the namespace holds
kubectl get secrets -n payments

# 3. The value comes back out - base64 is not encryption
kubectl get secret db-creds -n payments -o jsonpath='{.data.password}' | base64 -d

# 4. Who may read them
kubectl auth can-i list secrets -n payments`,
    "output": `secret/db-creds created

NAME       TYPE     DATA   AGE
db-creds   Opaque   1      18s

S3cr3t

yes`,
  },
  "CKS-d4s3": {
    "title": "Lab: 4.3 Isolate tenants and workloads from each other",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Read the tenant quota",
      "Read the tenant policies",
      "Check cross-tenant access",
      "Reserve a node"
    ],
    "code": `# 1. The quota that bounds the tenant namespace
kubectl get resourcequota -n tenant-a

# 2. The policies that stop cross-tenant traffic
kubectl get networkpolicy -n tenant-a

# 3. Can tenant-a read the secrets of tenant-b?
kubectl auth can-i list secrets -n tenant-b

# 4. Reserve a node for the tenant
kubectl taint nodes node-3 dedicated=tenant-a:NoSchedule`,
    "output": `NAME     AGE   REQUEST                                                      LIMIT
tenant   12d   pods: 7/40, requests.cpu: 1/4, requests.memory: 2Gi/16Gi      limits.cpu: 2/8, limits.memory: 4Gi/32Gi

NAME           POD-SELECTOR   AGE
default-deny   <none>         12d
allow-dns      <none>         12d

no

node/node-3 tainted`,
  },
  "CKS-d4s4": {
    "title": "Lab: 4.4 Encrypt the traffic between pods",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Ask Cilium for encryption",
      "Require mutual TLS",
      "Check the agent state",
      "Check the proxy state"
    ],
    "code": `# 1. Ask Cilium to encrypt the traffic between the two apps
kubectl apply -f - <<'YAML'
apiVersion: cilium.io/v2
kind: CiliumNetworkPolicy
metadata:
  name: encrypted-between-namespaces
spec:
  endpointSelector:
    matchLabels:
      app: api
  ingress:
  - fromEndpoints:
    - matchLabels:
        app: frontend
    toPorts:
    - ports:
        - port: 443
          protocol: TCP
  egress:
  - toEndpoints:
    - matchLabels:
        app: payments
    encryption:
      enabled: true
YAML

# 2. Require mutual TLS in the mesh
kubectl apply -f - <<'YAML'
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata:
  name: default
  namespace: payments
spec:
  mtls:
    mode: STRICT
YAML

# 3. The encryption state on the node
cilium status

# 4. The proxy connections of the mesh
istioctl proxy-status`,
    "output": `ciliumnetworkpolicy.cilium.io/encrypted-between-namespaces created

peerauthentication.security.istio.io/default created

Cilium:             OK
Operator:           OK
Envoy DaemonSet:    OK
Hubble Relay:       disabled
ClusterMesh:        disabled
DaemonSet              cilium             Desired: 3   Ready: 3/3   Available: 3/3
Deployment             cilium-operator    Desired: 2   Ready: 2/2   Available: 2/2
Encryption             WireGuard          [OK]
Cluster Pods:          38/38 managed by Cilium

NAME                                CLUSTER      CDS      LDS      EDS      RDS      ECDS   ISTIOD                    VERSION
api-6d8f7c5b9-k2m4p.payments        Kubernetes   SYNCED   SYNCED   SYNCED   SYNCED   N/A    istiod-7b9c6d4f8-q2x9n    1.23.2
frontend-5c7d8f6b9-x7vqz.payments   Kubernetes   SYNCED   SYNCED   SYNCED   SYNCED   N/A    istiod-7b9c6d4f8-q2x9n    1.23.2`,
  },
};
