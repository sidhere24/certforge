import json

questions = [
    {
        "k": "CKAD-d1s1",
        "p": "A developer writes an image reference as myregistry.io:5000/project/service:v1.2.3 for a private registry. Which statement about the kubelet's behavior is correct?",
        "o": ["The kubelet pulls the image using the exact registry URL and tag provided in the manifest.", "The kubelet rewrites the registry URL to match the node's default search path.", "If the tag is omitted, the kubelet defaults to latest and ignores the manifest reference.", "The kubelet caches the image locally and never contacts the registry again."],
        "c": 0,
        "d": 2,
        "e": "The kubelet uses the manifest's imagePullPolicy and the full image reference to pull or verify the container image. The registry URL and tag are used exactly as specified.",
        "r": ["Correct: the kubelet contacts the registry at the exact URL given with the specified tag (or imagePullPolicy determines frequency).", "Wrong: the kubelet does not rewrite registry URLs; it uses the reference as-is.", "Wrong: latest is only the default when no tag is specified, not when the tag is omitted from a full reference, and the manifest reference is authoritative.", "Wrong: IfNotPresent avoids pulling when cached, but Always pulls, and the cache is per-node; the kubelet does not ignore the registry permanently."],
        "s": "https://www.cncf.io/training/certification/ckad/"
    },
    {
        "k": "CKAD-d1s1",
        "p": "Which of the following image reference formats are invalid or will cause a pull failure? (Select two)",
        "o": ["nginx:1.27-alpine", "registry.io/project/image:v1.2.3", "my_registry/project/image:tag", "DOCKERHUB/app:1.0"],
        "c": [2, 3],
        "d": 4,
        "e": "Image names must be lowercase and registry hostnames must be valid DNS names; uppercase letters in repository paths violate naming rules.",
        "r": ["Correct: lowercase tag and repository, valid format.", "Correct: fully-qualified URL with port and nested path is valid.", "Wrong: underscores in registry hostnames are invalid DNS names and will cause resolution/pull failures.", "Wrong: uppercase letters in the repository or image name violate Docker naming conventions (must be lowercase)."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d1s2",
        "p": "A team needs a workload that runs exactly once per node, survives node reboots, and keeps running continuously. Which resource fits?",
        "o": ["DaemonSet", "Deployment", "StatefulSet", "CronJob"],
        "c": 0,
        "d": 2,
        "e": "DaemonSet ensures one Pod per node (or selected nodes) and runs continuously, which matches the requirement of surviving reboots and staying active.",
        "r": ["Correct: DaemonSet schedules one Pod per matching node continuously.", "Wrong: Deployment manages replicas but does not guarantee one per node.", "Wrong: StatefulSet provides ordered, stable identity but not one-per-node scheduling.", "Wrong: CronJob runs periodically, not continuously."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d1s2",
        "p": "A developer writes a Job manifest and sets spec.template.spec.restartPolicy to Always. What happens?",
        "o": ["The Job completes successfully.", "The API server rejects the manifest.", "The Pods restart indefinitely and the Job never completes.", "The kubelet ignores the restartPolicy and uses Never."],
        "c": 1,
        "d": 3,
        "e": "A Job requires restartPolicy OnFailure or Never; Always is invalid for Job Pod templates and the API server rejects the manifest.",
        "r": ["Wrong: Always restartPolicy is not permitted for Jobs.", "Correct: the API server validates the manifest and rejects Always.", "Wrong: the Pods are never created because the manifest is rejected.", "Wrong: the kubelet does not override this; the validation catches it at admission."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d1s3",
        "p": "A Pod has an init container that writes a configuration file to an emptyDir volume. The application container reads that file. What must be true about the volume mount?",
        "o": ["The init container must mount the volume at a different path than the app container.", "The volume must be defined in both containers' volumeMounts, using the same mountPath.", "The init container does not need a volumeMount because init containers share the Pod's filesystem automatically.", "The volume can only be mounted by one container in the Pod."],
        "c": 1,
        "d": 2,
        "e": "Both containers must declare the volume mount with the same volume name (and typically the same mountPath) so they access the same shared directory.",
        "r": ["Wrong: different mount paths would mean the app container reads from a different directory.", "Correct: both containers declare volumeMounts referencing the same volume name.", "Wrong: init containers do not automatically share files; they must mount the volume explicitly.", "Wrong: volumes can be mounted by multiple containers in the same Pod."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d1s3",
        "p": "Which behaviors describe how Kubernetes handles sidecars and native sidecars in Pods? (Select two)",
        "o": ["Native sidecars restart independently of the main application containers.", "Init containers always run after the main containers finish.", "Sidecars in initContainers must have restartPolicy: Always for native behavior.", "A native sidecar container starts before the main containers."],
        "c": [0, 2],
        "d": 4,
        "e": "Native sidecars (defined in initContainers with restartPolicy: Always) start before main containers and restart independently, unlike regular init containers.",
        "r": ["Correct: native sidecars restart independently, allowing continuous operation alongside the main container.", "Wrong: init containers always run before main containers start, not after.", "Correct: native sidecars must be declared in initContainers with restartPolicy: Always.", "Wrong: native sidecars start before main containers, not after; the statement is reversed."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d1s4",
        "p": "A PersistentVolumeClaim requests 10Gi and a PersistentVolume of 5Gi exists with the same StorageClass. What happens when the PVC is bound?",
        "o": ["The PVC binds to the 5Gi PV and the application can use the full 10Gi.", "The PVC stays in Pending because no matching PV exists.", "The storage backend dynamically expands the PV to 10Gi automatically.", "The PVC binds but the Pod sees a 5Gi limit."],
        "c": 1,
        "d": 3,
        "e": "A PVC will only bind to a PV that meets or exceeds its requested size; a 5Gi PV does not satisfy a 10Gi request, so it remains Pending.",
        "r": ["Wrong: the PVC does not bind to a smaller PV.", "Correct: no PV satisfies the request, so the PVC remains Pending.", "Wrong: expansion depends on the storage class and is not automatic upon binding.", "Wrong: the PVC does not bind, so no Pod uses it."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d1s4",
        "p": "Two Pods on different nodes need to read and write the same persistent data. Which volume access mode supports this?",
        "o": ["ReadWriteOnce", "ReadWriteMany", "ReadOnlyMany", "ReadWriteOncePod"],
        "c": 1,
        "d": 3,
        "e": "ReadWriteMany allows multiple nodes to mount the volume as read-write at the same time, which is required for cross-node shared access.",
        "r": ["Wrong: ReadWriteOnce allows only one node to mount the volume.", "Correct: ReadWriteMany supports multiple nodes simultaneously.", "Wrong: ReadOnlyMany is for read-only access, not read-write.", "Wrong: ReadWriteOncePod restricts access to a single Pod."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s1",
        "p": "A team updates the image in a Deployment but applies the manifest without changing the tag. The Pod template remains unchanged. What is the rollout behavior?",
        "o": ["A new ReplicaSet is created and Pods are replaced.", "No new rollout is triggered because the Pod template did not change.", "The Deployment scales down and back up.", "The kubelet pulls the new image regardless of the unchanged manifest."],
        "c": 1,
        "d": 2,
        "e": "A Deployment only triggers a rollout when the Pod template (spec.template) changes; if the manifest update does not alter the template, no rollout occurs.",
        "r": ["Wrong: the ReplicaSet and rollout only occur on template changes.", "Correct: unchanged template means unchanged spec.selector/pod template, so no rollout.", "Wrong: the Deployment does not scale in this scenario.", "Wrong: imagePullPolicy controls pull behavior, not rollout triggers; unchanged manifest means unchanged container spec."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s1",
        "p": "Which fields can be changed in a running Deployment's spec without requiring recreation? (Select two)",
        "o": ["spec.selector", "spec.replicas", "spec.template.metadata.labels", "spec.template.spec.containers[*].image"],
        "c": [1, 3],
        "d": 3,
        "e": "replicas and container images are mutable in a Deployment, while selectors and pod labels are immutable after creation.",
        "r": ["Wrong: spec.selector is immutable for a Deployment.", "Correct: replicas can be scaled up or down at any time.", "Wrong: changing the pod template labels would break the selector match and is not allowed without recreation.", "Correct: the container image can be updated to trigger a rolling update."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d2s2",
        "p": "In a blue/green deployment, the Service points to the blue Deployment. After validating the green release, which action promotes green to production?",
        "o": ["Update the Service selector to point to the green Deployment's labels.", "Scale the blue Deployment to zero and scale green to full.", "Delete the green Deployment and rename blue.", "Apply a new Ingress pointing to green."],
        "c": 0,
        "d": 2,
        "e": "Changing the Service's selector to the green Deployment's labels routes all traffic to green instantly, which is the standard promotion mechanism.",
        "r": ["Correct: updating the Service selector switches traffic from blue to green.", "Wrong: scaling does not redirect Service traffic; the selector must match.", "Wrong: deleting green removes the validated release.", "Wrong: an Ingress is optional for Service-based routing and is not the standard promotion mechanism."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s2",
        "p": "What distinguishes a canary deployment from a standard rolling update? (Select two)",
        "o": ["Canary uses a second Deployment with a small replica count.", "Canary requires deleting the original Deployment first.", "Canary validates the new release with a subset of traffic before full rollout.", "Canary updates the original Deployment's image tag directly."],
        "c": [0, 2],
        "d": 2,
        "e": "Canary runs a separate Deployment (often one replica) behind the same Service, allowing a small fraction of traffic to test the new version before promoting it fully.",
        "r": ["Correct: a separate Deployment with fewer replicas is the standard canary pattern.", "Wrong: canary keeps the original Deployment running during validation.", "Correct: only a portion of traffic reaches the canary, allowing safe validation.", "Wrong: direct image updates on the original Deployment are rolling updates, not canary."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s3",
        "p": "A developer needs to check whether a Helm chart is well-formed without deploying it. Which command achieves this?",
        "o": ["helm install --dry-run", "helm lint", "helm template --debug", "helm upgrade --wait"],
        "c": 1,
        "d": 2,
        "e": "helm lint analyzes a chart for possible issues and structural errors without contacting a cluster.",
        "r": ["Wrong: --dry-run is for install/upgrade, not a standalone lint check.", "Correct: helm lint validates chart structure and best practices.", "Wrong: helm template renders manifests but does not specifically lint for errors.", "Wrong: upgrade --wait deploys and waits for readiness, not a validation command."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s3",
        "p": "What is the difference between chart version and appVersion in a Helm chart?",
        "o": ["chart version is the application release version; appVersion is the Helm package version.", "appVersion is the application release version; chart version is the Helm package version.", "Both refer to the same application release.", "chart version is set by Kubernetes; appVersion is set by Helm."],
        "c": 1,
        "d": 3,
        "e": "appVersion describes the application release the chart deploys; chart version describes the chart package itself, which may change independently.",
        "r": ["Wrong: the definitions are reversed.", "Correct: appVersion = app release; chart version = chart package.", "Wrong: they serve different purposes and can diverge.", "Wrong: both are defined in Chart.yaml by the chart author."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d3s1",
        "p": "A manifest declares a CronJob with apiVersion batch/v1beta1 on a cluster running v1.28. What is the correct action?",
        "o": ["Apply the manifest; the cluster supports v1beta1 for backward compatibility.", "Update the manifest to batch/v1 and apply it again.", "Use kubectl convert to migrate the resource automatically.", "The API server will translate v1beta1 to v1 internally."],
        "c": 1,
        "d": 3,
        "e": "Deprecated beta APIs are removed in newer Kubernetes versions; the manifest must use the current GA version (batch/v1) before applying to v1.28.",
        "r": ["Wrong: v1beta1 for CronJob was removed; the cluster does not serve it.", "Correct: the manifest must reference batch/v1.", "Wrong: kubectl convert is a helper but does not make an unsupported manifest work on the cluster.", "Wrong: removed versions are not translated; they are rejected."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d3s1",
        "p": "Which command shows the API versions currently served by the cluster for every resource type?",
        "o": ["kubectl api-versions", "kubectl api-resources", "kubectl get apiservices", "kubectl explain --list"],
        "c": 1,
        "d": 2,
        "e": "kubectl api-resources lists every resource type along with the API versions that serve it, providing a complete audit view.",
        "r": ["Wrong: api-versions shows group/version names but not which resources they serve.", "Correct: api-resources maps resource types to their served versions.", "Wrong: apiservices shows aggregated service endpoints, not resource versions.", "Wrong: explain --list shows fields of a resource, not cluster-wide versions."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d3s2",
        "p": "A Java service takes 90 seconds to warm up, but the liveness probe kills it during startup. Which probe settings solve this? (Select two)",
        "o": ["Set initialDelaySeconds to 90.", "Remove the readiness probe.", "Add startupProbe with failureThreshold and periodSeconds.", "Reduce failureThreshold to 1."],
        "c": [0, 2],
        "d": 3,
        "e": "A startupProbe disables liveness and readiness checks until the application starts, and initialDelaySeconds delays the first liveness check.",
        "r": ["Correct: initialDelaySeconds delays the first liveness probe so startup is not interrupted.", "Wrong: removing the readiness probe does not solve liveness killing the container during startup.", "Correct: a startupProbe protects startup from liveness/readiness failures.", "Wrong: reducing failureThreshold makes the probe kill faster, worsening the problem."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d3s2",
        "p": "What is the difference between a readiness probe and a liveness probe?",
        "o": ["Readiness determines when to restart a container; liveness determines when to send traffic.", "Readiness removes the Pod from Service endpoints; liveness restarts the container.", "Liveness and readiness are identical and interchangeable.", "Readiness runs only once at startup; liveness runs continuously."],
        "c": 1,
        "d": 2,
        "e": "Readiness controls Service endpoint membership; liveness determines whether the container should be restarted by the kubelet.",
        "r": ["Wrong: the roles are reversed.", "Correct: readiness affects traffic routing; liveness triggers restarts.", "Wrong: they serve different purposes and have different defaults.", "Wrong: both can run continuously, not just at startup."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d3s3",
        "p": "A container crashes immediately after start, and the Pod shows CrashLoopBackOff. Which command reveals the container's previous log output before the restart?",
        "o": ["kubectl logs --previous", "kubectl describe pod", "kubectl exec -- cat /var/log/app.log", "kubectl top pods"],
        "c": 0,
        "d": 1,
        "e": "kubectl logs --previous retrieves the logs from the previous instance of the crashed container before the most recent restart.",
        "r": ["Correct: --previous accesses the prior container instance's logs.", "Wrong: describe shows events and conditions, not container output.", "Wrong: exec requires the container to be running; the crashed container is not running.", "Wrong: top shows resource usage, not logs."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d3s3",
        "p": "A Pod runs an application container and a log shipper sidecar. Which command retrieves only the application container's logs?",
        "o": ["kubectl logs pod/app --container=app", "kubectl logs pod/app --all-containers", "kubectl describe pod/app", "kubectl exec pod/app --container=shipper -- cat /var/log/app.log"],
        "c": 0,
        "d": 2,
        "e": "When a Pod has multiple containers, --container specifies which container's logs to retrieve.",
        "r": ["Correct: --container selects the named application container.", "Wrong: --all-containers returns logs from every container mixed together.", "Wrong: describe does not show container logs.", "Wrong: --container=shipper selects the wrong container."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s1",
        "p": "A team wants a CustomResourceDefinition that supports multiple versions stored in etcd and served by the API server. Which fields must be set? (Select two)",
        "o": ["spec.names.kind must match the resource name.", "spec.versions[*].served must be true for each served version.", "spec.versions[*].storage must be false for all versions.", "Only one version may have storage set to true."],
        "c": [1, 3],
        "d": 4,
        "e": "Every served version must have served: true, and exactly one version must have storage: true to designate the persistent storage version.",
        "r": ["Wrong: names.kind must match but is required, not sufficient for multi-version.", "Correct: served: true makes the version available.", "Wrong: storage must be true for exactly one version, not false for all.", "Correct: only one version can be the stored version."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s1",
        "p": "Which statement about CustomResourceDefinitions and Operators is correct?",
        "o": ["A CRD defines a first-class resource; an Operator is a controller that manages instances of that resource.", "An Operator creates a CRD automatically.", "A CRD is a Kubernetes controller; an Operator is just a manifest.", "CRDs and Operators are the same thing with different names."],
        "c": 0,
        "d": 2,
        "e": "A CRD extends the Kubernetes API; an Operator watches those resources and takes actions to achieve the desired state, forming the operator pattern.",
        "r": ["Correct: CRD defines the resource; Operator manages it.", "Wrong: an Operator may deploy a CRD, but they are distinct concepts.", "Wrong: a CRD is an API extension, not a controller.", "Wrong: they serve different roles in the operator pattern."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s2",
        "p": "A team applies a Pod Security Admission label of restricted to a namespace. A developer submits a Pod that runs as root with privileged: true. What happens?",
        "o": ["The Pod is admitted and runs with reduced capabilities.", "The admission controller rejects the Pod.", "The label is ignored unless a Namespace object also sets enforce.", "The Pod is admitted but the container is downgraded to unprivileged automatically."],
        "c": 1,
        "d": 2,
        "e": "The restricted profile rejects privileged containers and requires non-root running; the admission controller denies the non-compliant Pod.",
        "r": ["Wrong: restricted does not allow privileged or root-running Pods.", "Correct: the admission controller rejects the Pod.", "Wrong: the label alone activates enforcement; no extra Namespace setting is required.", "Wrong: admission rejects rather than downgrading."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s2",
        "p": "Which of these authorization mechanisms are built into Kubernetes? (Select two)",
        "o": ["RBAC (Role-Based Access Control)", "Attribute-Based Access Control (deprecated)", "WebIdentity federation", "AlwaysDeny and AlwaysAllow authorizers"],
        "c": [0, 3],
        "d": 2,
        "e": "RBAC is the standard mechanism; AlwaysDeny and AlwaysAllow are built-in authorizers that Kubernetes supports natively.",
        "r": ["Correct: RBAC controls permissions through roles and bindings.", "Correct: ABAC was a native mechanism, though deprecated.", "Wrong: WebIdentity is an external authentication mechanism, not a native Kubernetes authorization mechanism.", "Correct: AlwaysDeny and AlwaysAllow are native authorizer modes."],
        "s": "https://raw.githubusercontent.com/cncf/curriculum/master/CKAD_Curriculum_v1.37.pdf"
    },
    {
        "k": "CKAD-d4s3",
        "p": "A container exceeds its memory limit. What is the result?",
        "o": ["The container is slowed down but continues running.", "The kubelet terminates the container (OOMKilled) and restarts it based on restartPolicy.", "The container is throttled like CPU overuse.", "The Pod is evicted but the container continues running."],
        "c": 1,
        "d": 2,
        "e": "Memory is a non-compressible resource; exceeding the limit triggers the OOM killer, which terminates the container, and the kubelet restarts it according to the restart policy.",
        "r": ["Wrong: CPU overuse causes throttling, not memory overuse.", "Correct: memory limits trigger termination (OOMKilled).", "Wrong: memory is not throttled; it is enforced by termination.", "Wrong: the container is terminated, not just evicted; the Pod may also be evicted if the node is under memory pressure."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s3",
        "p": "A namespace has a LimitRange that sets a default memory request of 128Mi. A Pod manifest does not specify memory. Which value is applied?",
        "o": ["128Mi request and 128Mi limit (from default).", "No request; the default applies only to limits.", "The Pod creation is rejected.", "The container uses the node's total memory."],
        "c": 0,
        "d": 3,
        "e": "When a container does not specify a resource, the LimitRange applies the default request and default limit values defined in the LimitRange object.",
        "r": ["Correct: the LimitRange injects default request and limit values.", "Wrong: LimitRange can set both default request and default limit separately.", "Wrong: the Pod is created with the injected defaults, not rejected.", "Wrong: the container is constrained by the injected values, not the node total."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s4",
        "p": "A Secret is created with stringData. How does the stored object appear?",
        "o": ["As plain text in etcd.", "As base64-encoded values in the data field.", "As encrypted binary data that only the API server can read.", "As an environment variable in every Pod automatically."],
        "c": 1,
        "d": 2,
        "e": "stringData allows plain-text input in the manifest, but Kubernetes stores the resulting Secret with base64-encoded values in the data field.",
        "r": ["Wrong: Secrets are base64-encoded in etcd, not plain text.", "Correct: the data field holds base64-encoded values.", "Wrong: base64 is not encryption; encryption at rest depends on cluster configuration.", "Wrong: Secrets must be explicitly mounted or referenced; they are not injected automatically."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s4",
        "p": "What is the key difference between a ConfigMap and a Secret for application settings?",
        "o": ["ConfigMaps are encrypted; Secrets are plain text.", "Secrets are intended for sensitive data and are base64-encoded; ConfigMaps store non-sensitive configuration.", "ConfigMaps can only be mounted as environment variables; Secrets can only be mounted as volumes.", "Only ConfigMaps can be updated without restarting Pods."],
        "c": 1,
        "d": 3,
        "e": "Secrets are designed for sensitive information (passwords, tokens) and use base64 encoding; ConfigMaps are for non-sensitive settings and are not encoded.",
        "r": ["Wrong: ConfigMaps are plain text; Secrets are base64-encoded (not encrypted by default).", "Correct: Secrets handle sensitive data with base64 storage.", "Wrong: both can be mounted as volumes or environment variables.", "Wrong: updates to either may or may not trigger restarts depending on the mount/update mechanism."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s5",
        "p": "A container runs with readOnlyRootFilesystem: true but tries to write temporary files to /tmp. What is the best solution? (Select two)",
        "o": ["Add an emptyDir volume mounted at /tmp.", "Set allowPrivilegeEscalation: false.", "Remove readOnlyRootFilesystem.", "Mount a ConfigMap at /tmp."],
        "c": [0, 2],
        "d": 3,
        "e": "An emptyDir volume provides a writable scratch space within a read-only root filesystem; removing the restriction defeats the security purpose.",
        "r": ["Correct: emptyDir provides writable temporary storage.", "Wrong: privilege escalation is unrelated to filesystem writability.", "Correct: removing readOnlyRootFilesystem allows writes but reduces security.", "Wrong: ConfigMaps are read-only and do not provide writable temporary storage."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s5",
        "p": "What does the restricted Pod Security profile enforce? (Select two)",
        "o": ["Requires containers to run as non-root.", "Allows privileged containers.", "Requires dropping all capabilities and only allowing NET_BIND_SERVICE.", "Requires readOnlyRootFilesystem: true for all containers."],
        "c": [0, 2],
        "d": 3,
        "e": "Restricted requires non-root running, drops unnecessary capabilities, and restricts volume types, but does not mandate readOnlyRootFilesystem by default in the basic profile; it requires seccomp profiles and capability drops.",
        "r": ["Correct: restricted requires non-root execution.", "Wrong: privileged containers are blocked.", "Correct: restricted limits capabilities; only NET_BIND_SERVICE is permitted.", "Wrong: readOnlyRootFilesystem is encouraged but the profile does not universally mandate it in all Kubernetes versions; the profile focuses on root, capabilities, seccomp, and volume types."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s1",
        "p": "A Service selects Pods with the label app: web. A new Pod with label app: api is added. What happens?",
        "o": ["The Service routes traffic to the new api Pod.", "The Service ignores the api Pod and continues routing only to web Pods.", "The Service is updated automatically to include api.", "The api Pod replaces the web Pods."],
        "c": 1,
        "d": 2,
        "e": "A Service routes traffic only to Pods that match its selector; if the selector requires app: web, Pods with app: api are excluded.",
        "r": ["Wrong: the selector does not match api.", "Correct: only matching Pods receive traffic.", "Wrong: selectors are static unless manually changed.", "Wrong: Pods do not replace each other based on labels."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s1",
        "p": "What is the purpose of a headless Service (clusterIP: None)?",
        "o": ["To expose a Service externally with a cloud load balancer.", "To provide direct Pod-level DNS resolution without load balancing.", "To disable all network access to the Pods.", "To create a Service that requires an Ingress."],
        "c": 1,
        "d": 2,
        "e": "A headless Service returns the IP addresses of the selected Pods directly, supporting direct Pod-to-Pod communication and stable DNS names per Pod.",
        "r": ["Wrong: headless Services are not for external load balancing.", "Correct: clusterIP: None provides direct endpoint resolution.", "Wrong: network access is not disabled; routing behavior changes.", "Wrong: headless Services are independent of Ingress."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s2",
        "p": "A NetworkPolicy selects Pods labelled role: database and allows ingress from pods with label app: client on port 5432. What traffic is allowed?",
        "o": ["All ingress traffic is blocked.", "Only TCP traffic on port 5432 from Pods labelled app: client is allowed.", "Only UDP traffic is allowed.", "Traffic from any namespace on any port is allowed."],
        "c": 1,
        "d": 2,
        "e": "NetworkPolicy rules are additive: a policy that selects database Pods and allows ingress from client Pods on TCP 5432 permits exactly that traffic; all other ingress to those Pods is denied.",
        "r": ["Wrong: the policy allows specific traffic, not blocks all.", "Correct: the policy permits exactly TCP 5432 from app: client.", "Wrong: only TCP 5432 is specified, not UDP.", "Wrong: the policy restricts traffic; unspecified sources are denied."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s2",
        "p": "What happens if no NetworkPolicy selects a Pod in a namespace?",
        "o": ["The Pod has full network access (no isolation).", "The Pod is isolated and all ingress is denied.", "The Pod can only communicate with Services.", "The Pod is deleted automatically."],
        "c": 0,
        "d": 2,
        "e": "When no NetworkPolicy applies to a Pod, Kubernetes applies no network isolation; the Pod can receive connections from any source.",
        "r": ["Correct: absence of selecting policies means no isolation.", "Wrong: isolation only applies when a NetworkPolicy selects the Pod.", "Wrong: there is no restriction to Services only.", "Wrong: the Pod is not deleted; it remains fully reachable."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s3",
        "p": "An Ingress uses pathType: Prefix with path /api. A request arrives at /api/v1/users. Is it matched?",
        "o": ["No, because the path does not exactly equal /api.", "Yes, because /api/v1/users starts with /api.", "Only if pathType is Exact.", "Only if the request method is GET."],
        "c": 1,
        "d": 2,
        "e": "pathType Prefix matches any path that begins with the specified path segment, so /api/v1/users matches /api.",
        "r": ["Wrong: Prefix allows longer paths.", "Correct: /api is a prefix of /api/v1/users.", "Wrong: Exact requires equality; Prefix allows subpaths.", "Wrong: path matching is independent of HTTP method."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s3",
        "p": "A team creates an Ingress with a host and path, but no traffic arrives, and kubectl get ingressclass shows no class. What is missing?",
        "o": ["A Service is missing for the Ingress.", "An Ingress controller is needed to fulfill the Ingress rules.", "The namespace label is incorrect.", "The pathType must be ImplementationSpecific."],
        "c": 1,
        "d": 2,
        "e": "An Ingress resource only defines routing rules; an Ingress controller (such as nginx or traefik) must be running to read those rules and route traffic.",
        "r": ["Wrong: a Service is needed for backends, but the missing controller explains why no traffic reaches anything.", "Correct: without a controller, the Ingress resource has no effect.", "Wrong: namespace labels are not relevant to traffic arrival.", "Wrong: pathType does not determine whether traffic arrives; the controller does."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s1",
        "p": "Which Service types are valid and what do they mean? (Select two)",
        "o": ["ClusterIP: exposes the Service internally.", "NodePort: exposes on each node's IP at a static port.", "Headless: creates an external cloud load balancer.", "LoadBalancer: requires a manual node port selection."],
        "c": [0, 1],
        "d": 3,
        "e": "ClusterIP provides internal cluster access; NodePort exposes the Service on each node's IP at a static port.",
        "r": ["Correct: ClusterIP is the default internal Service type.", "Correct: NodePort exposes the Service on node ports.", "Wrong: Headless does not create an external load balancer; LoadBalancer does that.", "Wrong: LoadBalancer is automatically provisioned by cloud providers; it does not require manual node port selection."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d3s1",
        "p": "A developer needs the exact schema of a custom resource before writing a manifest. Which command provides it?",
        "o": ["kubectl get crd myresource -o yaml", "kubectl explain customresource", "kubectl describe customresource myresource", "kubectl api-resources --api-group=mygroup"],
        "c": 0,
        "d": 2,
        "e": "kubectl get crd myresource -o yaml shows the full CRD definition, including the OpenAPI schema that defines the custom resource's fields.",
        "r": ["Correct: the CRD manifest contains the schema for the custom resource.", "Wrong: explain works for native resources; for CRDs, explain may not show the full custom schema.", "Wrong: describe shows instance status, not the schema definition.", "Wrong: api-resources shows groups but not the detailed field schema."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d2s1",
        "p": "A team applies a Deployment update and wants to avoid triggering a new rollout for small, non-template changes. Which strategy applies?",
        "o": ["Use kubectl apply with --prune=false.", "Use kubectl set image without changing the manifest file.", "Modify the annotation metadata.generation without changing spec.", "Use kubectl rollout pause before applying the change."],
        "c": 3,
        "d": 2,
        "e": "Pausing a rollout prevents the Deployment controller from creating new ReplicaSets until the pause is removed, allowing multiple changes to accumulate.",
        "r": ["Wrong: --prune affects resource ownership, not rollout behavior.", "Wrong: kubectl set image changes the Pod template and triggers a rollout.", "Wrong: changing annotations does not alter the rollout logic.", "Correct: rollout pause stops new ReplicaSets from being created."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d1s2",
        "p": "A CronJob must not create overlapping Jobs if a previous run exceeds the scheduled interval. Which field controls this?",
        "o": ["spec.concurrencyPolicy", "spec.suspend", "spec.jobTemplate.spec.parallelism", "spec.startingDeadlineSeconds"],
        "c": 0,
        "d": 1,
        "e": "spec.concurrencyPolicy (Forbid, Replace, or Allow) determines whether a new Job is created when the previous one is still running.",
        "r": ["Correct: concurrencyPolicy controls overlapping execution.", "Wrong: suspend stops scheduling entirely.", "Wrong: parallelism controls concurrent Pods within a Job, not overlapping Jobs.", "Wrong: startingDeadlineSeconds limits how late a missed schedule can be started."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d4s4",
        "p": "A ConfigMap is mounted as a volume in a running Pod. The ConfigMap is updated. When does the Pod see the new values?",
        "o": ["Immediately, without restart.", "Only after the Pod is restarted or the kubelet refreshes the volume (typically within a minute or upon restart).", "Never; ConfigMaps are immutable after creation.", "Only if the ConfigMap is mounted as an environment variable."],
        "c": 1,
        "d": 2,
        "e": "When mounted as a volume, ConfigMap updates are propagated to the Pod's filesystem by the kubelet, but there is a delay; environment variables do not update without a restart.",
        "r": ["Wrong: updates are not instantaneous.", "Correct: updates propagate with a delay when mounted as a volume.", "Wrong: ConfigMaps are mutable.", "Wrong: environment variables do not update dynamically; volume mounts do (with a delay)."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    },
    {
        "k": "CKAD-d5s3",
        "p": "Which fields define the TLS configuration for an Ingress that serves HTTPS? (Select two)",
        "o": ["spec.tls[*].hosts", "spec.tls[*].secretName", "spec.rules[*].host", "metadata.annotations.ingress.class"],
        "c": [0, 1],
        "d": 3,
        "e": "The tls array specifies which hosts use TLS and references a Secret containing the certificate; rules define routing, not TLS.",
        "r": ["Correct: tls.hosts lists the hostnames covered by TLS.", "Correct: tls.secretName references the TLS Secret.", "Wrong: rules[*].host defines routing hosts, not TLS configuration directly.", "Wrong: ingress.class annotation selects the controller, not TLS settings."],
        "s": "https://github.com/cncf/curriculum/blob/master/ckad/README.md"
    }
]

output = {
    "exam": "CKAD",
    "slug": "ckad-certified-kubernetes-application-developer",
    "questions": questions
}

with open(r'C:\CertForge\data\inbox\CKAD.json', 'w', encoding='utf-8') as f:
    json.dump(output, f, indent=2)

print(f"Wrote {len(questions)} questions.")
# Count key spread
spread = {0:0, 1:0, 2:0, 3:0}
arrays = 0
for q in questions:
    c = q['c']
    if isinstance(c, list):
        arrays += 1
    else:
        spread[c] = spread.get(c, 0) + 1
print("Single-response spread:", spread)
print("Multiple-response items:", arrays)
