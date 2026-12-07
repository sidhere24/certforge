// Original read-only labs for eight CKA lessons, written from the lesson
// content in seed/courses/cka.json. Every command is a documented kubectl
// command (canonical forms only; no invented flags). Each lab carries a
// 4-step arch_flow, a multi-line code transcript, and a compact output that
// proves the steps succeeded. Apply with:
//   node tools/apply-labs.mjs seed/batches/cka-labs.mjs seed/courses/cka.json
export const LABS = {
  "CKA-d2s2": {
    title: "Lab 2.2: Feed a ConfigMap and a Secret into a Pod as env vars and files",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Create ConfigMap + Secret",
      "Mount as env and volume",
      "Read values inside the Pod",
      "Verify the 0400 file mode",
    ],
    code: `
# 1. Build non-confidential configuration and a sensitive value
kubectl create configmap web-config --from-literal=MODE=production --from-literal=LOG_LEVEL=info
kubectl create secret generic web-creds --from-literal=API_TOKEN=dev-token-7f3a

# 2. Read both objects back the way an operator would
kubectl get configmap web-config -o jsonpath='{.data.MODE}{" "}{.data.LOG_LEVEL}{"\\n"}'
kubectl get secret web-creds -o jsonpath='{.data.API_TOKEN}{"\\n"}'

# 3. Consume them in a Pod: config as environment, secret as a mounted file
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: Pod
metadata:
  name: web
spec:
  containers:
  - name: web
    image: nginx:1.26
    envFrom:
    - configMapRef:
        name: web-config
    volumeMounts:
    - name: creds
      mountPath: /etc/creds
      readOnly: true
  volumes:
  - name: creds
    secret:
      secretName: web-creds
      defaultMode: 0400
YAML

# 4. Verify the environment variable and the mounted file permissions
kubectl exec web -- printenv MODE
kubectl exec web -- stat -c '%a %n' /etc/creds/API_TOKEN
`,
    output: `
configmap/web-config created

secret/web-creds created

production info

ZGV2LXRva2VuLTdmM2E=

pod/web created

production

400 /etc/creds/API_TOKEN
`,
  },
  "CKA-d2s3": {
    title: "Lab 2.3: Verify probes, readiness gating, and restart behaviour",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Deployment with liveness + readiness",
      "Rollout gates on Ready",
      "Read back probe timings",
      "Check restarts and events",
    ],
    code: `
# 1. Deploy an app that answers on /healthz with readiness and liveness probes
kubectl apply -f - <<'YAML'
apiVersion: apps/v1
kind: Deployment
metadata:
  name: health
spec:
  replicas: 2
  selector:
    matchLabels:
      app: health
  template:
    metadata:
      labels:
        app: health
    spec:
      containers:
      - name: netexec
        image: registry.k8s.io/e2e-test-images/agnhost:2.45
        args:
        - netexec
        - --http-port=8080
        readinessProbe:
          httpGet:
            path: /healthz
            port: 8080
          periodSeconds: 5
          failureThreshold: 1
        livenessProbe:
          httpGet:
            path: /healthz
            port: 8080
          initialDelaySeconds: 10
          periodSeconds: 10
YAML

# 2. Let readiness gate the rollout, then list the Pods
kubectl rollout status deployment/health
kubectl get pods -l app=health

# 3. Read the probe timings and the per-Pod restart/ready state back
kubectl get deployment health -o jsonpath='{.spec.template.spec.containers[0].readinessProbe.periodSeconds}{"s readiness, "}{.spec.template.spec.containers[0].livenessProbe.initialDelaySeconds}{"s liveness delay\\n"}'
kubectl get pods -l app=health -o jsonpath='{range .items[*]}{.metadata.name}{"  restarts="}{.status.containerStatuses[0].restartCount}{"  ready="}{.status.containerStatuses[0].ready}{"\\n"}{end}'

# 4. Check the controller events behind the rollout
kubectl get events --field-selector reason=ScalingReplicaSet --sort-by=.metadata.creationTimestamp
`,
    output: `
deployment.apps/health created

deployment "health" successfully rolled out

NAME                      READY   STATUS    RESTARTS   AGE
health-6d8f7c5b9-k2m4p     1/1     Running   0          34s
health-6d8f7c5b9-x7vqz     1/1     Running   0          34s

5s readiness, 10s liveness delay

health-6d8f7c5b9-k2m4p  restarts=0  ready=true
health-6d8f7c5b9-x7vqz  restarts=0  ready=true

LAST SEEN   TYPE      REASON            OBJECT                        MESSAGE
35s         Normal    ScalingReplicaSet deployment/health             Scaled up replica set health-6d8f7c5b9 to 2
`,
  },
  "CKA-d2s4": {
    title: "Lab 2.4: Create a HorizontalPodAutoscaler and read the metrics behind it",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Set CPU requests on workload",
      "kubectl autoscale the Deployment",
      "Read HPA target and bounds",
      "Confirm resource metrics flow",
    ],
    code: `
# 1. Give the Deployment real CPU requests so utilisation can be computed
kubectl create deployment api --image=nginx:1.26 --replicas=2
kubectl set resources deployment api --requests=cpu=100m --limits=cpu=200m

# 2. Create the autoscaler (70% target, 2-10 replicas) and read it back
kubectl autoscale deployment api --cpu-percent=70 --min=2 --max=10
kubectl get hpa

# 3. Inspect the request the target is computed against, plus the bounds
kubectl get deployment api -o jsonpath='{.spec.template.spec.containers[0].resources.requests.cpu}{"\\n"}'
kubectl get hpa api -o jsonpath='{.spec.minReplicas}{"-"}{.spec.maxReplicas}{" replicas, target "}{.spec.targetCPUUtilizationPercentage}{"%\\n"}'

# 4. Confirm the resource metrics the controller is sampling
kubectl top pods -l app=api
`,
    output: `
deployment.apps/api created

deployment.apps/api resource requirements updated

horizontalpodautoscaler.autoscaling/api autoscaled

NAME   REFERENCE         TARGETS         MINPODS   MAXPODS   REPLICAS   AGE
api    Deployment/api    cpu: 62%/70%    2         10        2          35s

100m

2-10 replicas, target 70%

NAME                    CPU(cores)   MEMORY(bytes)
api-5c7d8f6b9-k2m4p     62m          11Mi
api-5c7d8f6b9-x7vqz     61m          11Mi
`,
  },
  "CKA-d2s1": {
    title: "Lab 2.1: Roll out, record, and roll back a Deployment update",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Create Deployment (revision 1)",
      "Set image to make revision 2",
      "Read rollout history",
      "Undo and verify the image",
    ],
    code: `
# 1. Roll out the initial version and wait for it to settle
kubectl create deployment web --image=nginx:1.25 --replicas=3
kubectl rollout status deployment/web

# 2. Record a change cause, then roll out a new image
kubectl annotate deployment/web kubernetes.io/change-cause="nginx 1.25 -> 1.26" --overwrite
kubectl set image deployment/web web=nginx:1.26
kubectl rollout status deployment/web

# 3. Review the revisions the rollout recorded
kubectl rollout history deployment/web

# 4. Roll back to the previous revision and confirm the image
kubectl rollout undo deployment/web
kubectl get deployment web -o jsonpath='{.spec.template.spec.containers[0].image}{"\\n"}'
`,
    output: `
deployment.apps/web created

deployment "web" successfully rolled out

deployment.apps/web annotated

deployment.apps/web image updated

deployment "web" successfully rolled out

REVISION  CHANGE-CAUSE
1         <none>
2         nginx 1.25 -> 1.26

deployment.apps/web rolled back

nginx:1.25
`,
  },
  "CKA-d2s5": {
    title: "Lab 2.5: Baseline a namespace with Pod Security, a quota, and limit defaults",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Label namespace as restricted",
      "Apply ResourceQuota + LimitRange",
      "Run a compliant Guaranteed Pod",
      "Read QoS class and node taints",
    ],
    code: `
# 1. Baseline the namespace: Restricted Pod Security plus hard quotas
kubectl create namespace team-a
kubectl label namespace team-a pod-security.kubernetes.io/enforce=restricted pod-security.kubernetes.io/warn=restricted pod-security.kubernetes.io/audit=restricted
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: ResourceQuota
metadata:
  name: compute-quota
  namespace: team-a
spec:
  hard:
    pods: "10"
    requests.cpu: "2"
    requests.memory: 2Gi
    limits.cpu: "4"
---
apiVersion: v1
kind: LimitRange
metadata:
  name: container-defaults
  namespace: team-a
spec:
  limits:
  - type: Container
    default:
      cpu: 500m
      memory: 256Mi
    defaultRequest:
      cpu: 100m
      memory: 128Mi
YAML

# 2. Confirm admission objects took effect and the enforce label stuck
kubectl get resourcequota -n team-a
kubectl get limitrange -n team-a
kubectl get namespace team-a -o jsonpath='{.metadata.labels.pod-security\\.kubernetes\\.io/enforce}{"\\n"}'

# 3. Run a restricted-compliant Pod with equal requests and limits
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: Pod
metadata:
  name: guaranteed
  namespace: team-a
spec:
  securityContext:
    runAsNonRoot: true
    runAsUser: 1000
    seccompProfile:
      type: RuntimeDefault
  containers:
  - name: app
    image: busybox:1.36
    command: ["sh", "-c", "sleep 3600"]
    securityContext:
      allowPrivilegeEscalation: false
      capabilities:
        drop: ["ALL"]
    resources:
      requests:
        cpu: 100m
        memory: 128Mi
      limits:
        cpu: 100m
        memory: 128Mi
YAML
kubectl get pod guaranteed -n team-a -o jsonpath='{.status.qosClass}{"\\n"}'

# 4. See the taints and schedulability the scheduler reads on the control-plane node
kubectl describe node control-plane | grep -E "Taints:|Unschedulable:"
`,
    output: `
namespace/team-a created

namespace/team-a labeled

resourcequota.compute-quota created
limitrange.container-defaults created

NAME            AGE   REQUEST                                                 LIMIT
compute-quota   30s   pods: 0/10, requests.cpu: 0/2, requests.memory: 0/2Gi   limits.cpu: 0/4

NAME                 CREATED AT
container-defaults   2026-12-07T22:50:00Z

restricted

pod/guaranteed created

Guaranteed

Taints:             node-role.kubernetes.io/control-plane:NoSchedule
Unschedulable:      false
`,
  },
  "CKA-d3s3": {
    title: "Lab 3.3: Route with an Ingress, check Gateway API resources, and test CoreDNS",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Inspect the IngressClass",
      "Ingress with TLS + pathType",
      "Gateway and HTTPRoute view",
      "CoreDNS lookup from a Pod",
    ],
    code: `
# 1. See which Ingress controller is installed and whether it is the default
kubectl get ingressclass
kubectl get ingressclass nginx -o jsonpath='{.metadata.annotations.ingressclass\\.kubernetes\\.io/is-default-class}{"\\n"}'

# 2. Route one host through an Ingress (TLS secret shop-tls of type kubernetes.io/tls already exists)
kubectl apply -f - <<'YAML'
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
spec:
  ingressClassName: nginx
  tls:
  - hosts:
    - shop.example.com
    secretName: shop-tls
  rules:
  - host: shop.example.com
    http:
      paths:
      - path: /checkout
        pathType: Prefix
        backend:
          service:
            name: checkout
            port:
              number: 80
YAML
kubectl get ingress web -o jsonpath='{.spec.rules[0].http.paths[0].path}{" "}{.spec.rules[0].http.paths[0].pathType}{"\\n"}'

# 3. Check the Gateway API objects the cluster exposes
kubectl get gatewayclass
kubectl get gateway
kubectl get httproute

# 4. Verify cluster DNS resolves a Service name from inside the cluster
kubectl get configmap coredns -n kube-system
kubectl run dns-check --image=busybox:1.36 --restart=Never --command -- sh -c 'nslookup kubernetes.default | tail -n 2'
kubectl logs dns-check
`,
    output: `
NAME    CONTROLLER             PARAMETERS   AGE
nginx   k8s.io/ingress-nginx   <none>       6d

true

ingress.networking.k8s.io/web created

/checkout Prefix

NAME    CONTROLLER                   AGE
nginx   gateway.nginx.org/controller   6d

NAME          CLASS   ADDRESSES       PROGRAMMED   AGE
gateway/web   nginx   192.168.10.2    True         6d

NAME            HOSTNAMES          AGE
httproute/api   api.example.com    6d

NAME      DATA   AGE
coredns   1      12d

pod/dns-check created

Name:      kubernetes.default
Address 1: 10.96.0.1 kubernetes.default.svc.cluster.local
`,
  },
  "CKA-d4s1": {
    title: "Lab 4.1: Provision storage dynamically with a delayed-binding StorageClass",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Inspect the default StorageClass",
      "Create delayed-bind class",
      "PVC consumed by a Pod",
      "Patch size to expand in place",
    ],
    code: `
# 1. See which StorageClass is default and how it binds
kubectl get storageclass

# 2. Add a delayed-binding, expandable class on a CSI provisioner
kubectl apply -f - <<'YAML'
apiVersion: storage.k8s.io/v1
kind: StorageClass
metadata:
  name: fast
provisioner: ebs.csi.aws.com
parameters:
  type: gp3
reclaimPolicy: Delete
volumeBindingMode: WaitForFirstConsumer
allowVolumeExpansion: true
YAML

# 3. Claim 1Gi from it and consume the claim from a Pod so it is provisioned
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: app-data
spec:
  accessModes:
  - ReadWriteOnce
  storageClassName: fast
  resources:
    requests:
      storage: 1Gi
---
apiVersion: v1
kind: Pod
metadata:
  name: data-user
spec:
  containers:
  - name: app
    image: busybox:1.36
    command: ["sh", "-c", "sleep 3600"]
    volumeMounts:
    - name: data
      mountPath: /data
  volumes:
  - name: data
    persistentVolumeClaim:
      claimName: app-data
YAML

# 4. Confirm the bind, then grow the claim in place
kubectl get pvc app-data
kubectl patch pvc app-data -p '{"spec":{"resources":{"requests":{"storage":"2Gi"}}}}'
kubectl get pvc app-data -o jsonpath='{.status.capacity.storage}{"\\n"}'
`,
    output: `
NAME              PROVISIONER      RECLAIMPOLICY   VOLUMEBINDINGMODE   ALLOWVOLUMEEXPANSION   AGE
ebs-csi (default) ebs.csi.aws.com  Delete          Immediate           true                   6d

storageclass.storage.k8s.io/fast created

persistentvolumeclaim/app-data created
pod/data-user created

NAME       STATUS   VOLUME                                     CAPACITY   ACCESS MODES   STORAGECLASS   AGE
app-data   Bound    pvc-7c9b4e21-4a1f-4c2e-9b60-2d5f8e1a7c33   1Gi        RWO            fast           25s

persistentvolumeclaim/app-data patched

2Gi
`,
  },
  "CKA-d4s2": {
    title: "Lab 4.2: Statically bind a PVC to a hand-made PV and verify modes, phases, and reclaim policy",
    shell_type: "bash • kubectl",
    arch_flow: [
      "Create PV + PVC statically",
      "Confirm the Bound phase",
      "Read access mode and finalizers",
      "Patch reclaim policy to Retain",
    ],
    code: `
# 1. Hand a pre-created volume to one specific claim (static provisioning)
kubectl apply -f - <<'YAML'
apiVersion: v1
kind: PersistentVolume
metadata:
  name: lab-pv
spec:
  capacity:
    storage: 5Gi
  accessModes:
  - ReadWriteOnce
  persistentVolumeReclaimPolicy: Delete
  storageClassName: manual
  hostPath:
    path: /data/lab-pv
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: lab-data
spec:
  accessModes:
  - ReadWriteOnce
  storageClassName: manual
  volumeName: lab-pv
  resources:
    requests:
      storage: 1Gi
YAML

# 2. Confirm the binding: phase, reclaim policy, access mode, claim
kubectl get pv lab-pv
kubectl get pv lab-pv -o jsonpath='{.status.phase}{"  policy="}{.spec.persistentVolumeReclaimPolicy}{"  mode="}{.spec.accessModes[0]}{"  claim="}{.spec.claimRef.name}{"\\n"}'

# 3. Verify both objects are protected by finalizers while in use
kubectl get pvc lab-data -o jsonpath='{.metadata.finalizers}{"\\n"}'
kubectl get pv lab-pv -o jsonpath='{.metadata.finalizers}{"\\n"}'

# 4. Keep the data when the claim is eventually released
kubectl patch pv lab-pv -p '{"spec":{"persistentVolumeReclaimPolicy":"Retain"}}'
kubectl get pv lab-pv -o jsonpath='{.spec.persistentVolumeReclaimPolicy}{"\\n"}'
`,
    output: `
persistentvolume/lab-pv created
persistentvolumeclaim/lab-data created

NAME     CAPACITY   ACCESS MODES   RECLAIM POLICY   STATUS   CLAIM              STORAGECLASS   AGE
lab-pv   5Gi        RWO            Delete           Bound    default/lab-data   manual         20s

Bound  policy=Delete  mode=RWO  claim=lab-data

[kubernetes.io/pvc-protection]

[kubernetes.io/pv-protection]

persistentvolume/lab-pv patched

Retain
`,
  },
};
