import json
with open(r'C:\CertForge\data\inbox\CKAD.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
questions = data['questions']
questions = questions[:40]
# Adjust some answers for spread
# Index 3: d1s2 Job restartPolicy -> rearrange options so correct is index 2
q = questions[3]
q['o'] = ["The kubelet ignores the restartPolicy and uses Never.", "The Job completes successfully.", "The API server rejects the manifest.", "The Pods restart indefinitely and the Job never completes."]
q['c'] = 2
q['r'] = ["Wrong: the kubelet does not override this; the validation catches it at admission.", "Wrong: Always restartPolicy is not permitted for Jobs.", "Correct: the API server validates the manifest and rejects Always.", "Wrong: the Pods are never created because the manifest is rejected."]

# Index 7: d1s4 ReadWriteMany -> rearrange so correct index 0
q = questions[7]
q['o'] = ["ReadWriteMany", "ReadWriteOnce", "ReadOnlyMany", "ReadWriteOncePod"]
q['c'] = 0
q['r'] = ["Correct: ReadWriteMany supports multiple nodes simultaneously.", "Wrong: ReadWriteOnce allows only one node to mount the volume.", "Wrong: ReadOnlyMany is for read-only access, not read-write.", "Wrong: ReadWriteOncePod restricts access to a single Pod."]

# Index 14: d3s1 batch/v1beta1 -> rearrange so correct index 2
q = questions[14]
q['o'] = ["The API server will translate v1beta1 to v1 internally.", "Apply the manifest; the cluster supports v1beta1 for backward compatibility.", "Update the manifest to batch/v1 and apply it again.", "Use kubectl convert to migrate the resource automatically."]
q['c'] = 2
q['r'] = ["Wrong: removed versions are not translated; they are rejected.", "Wrong: v1beta1 for CronJob was removed; the cluster does not serve it.", "Correct: the manifest must reference batch/v1.", "Wrong: kubectl convert is a helper but does not make an unsupported manifest work on the cluster."]

# Index 15: d3s1 api-resources -> rearrange so correct index 0
q = questions[15]
q['o'] = ["kubectl api-resources", "kubectl api-versions", "kubectl get apiservices", "kubectl explain --list"]
q['c'] = 0
q['r'] = ["Correct: api-resources maps resource types to their served versions.", "Wrong: api-versions shows group/version names but not which resources they serve.", "Wrong: apiservices shows aggregated service endpoints, not resource versions.", "Wrong: explain --list shows fields of a resource, not cluster-wide versions."]

# Index 19: d3s3 container logs -> rearrange so correct index 2
q = questions[19]
q['o'] = ["kubectl describe pod/app", "kubectl logs pod/app --all-containers", "kubectl logs pod/app --container=app", "kubectl exec pod/app --container=shipper -- cat /var/log/app.log"]
q['c'] = 2
q['r'] = ["Wrong: describe does not show container logs.", "Wrong: --all-containers returns logs from every container mixed together.", "Correct: --container selects the named application container.", "Wrong: --container=shipper selects the wrong container."]

# Index 24: d4s3 memory limit -> rearrange so correct index 0
q = questions[24]
q['o'] = ["The kubelet terminates the container (OOMKilled) and restarts it based on restartPolicy.", "The container is slowed down but continues running.", "The container is throttled like CPU overuse.", "The Pod is evicted but the container continues running."]
q['c'] = 0
q['r'] = ["Correct: memory limits trigger termination (OOMKilled).", "Wrong: CPU overuse causes throttling, not memory overuse.", "Wrong: memory is not throttled; it is enforced by termination.", "Wrong: the container is terminated, not just evicted; the Pod may also be evicted if the node is under memory pressure."]

# Index 26: d4s4 Secret stringData -> rearrange so correct index 3
q = questions[26]
q['o'] = ["As an environment variable in every Pod automatically.", "As encrypted binary data that only the API server can read.", "As plain text in etcd.", "As base64-encoded values in the data field."]
q['c'] = 3
q['r'] = ["Wrong: Secrets must be explicitly mounted or referenced; they are not injected automatically.", "Wrong: base64 is not encryption; encryption at rest depends on cluster configuration.", "Wrong: Secrets are base64-encoded in etcd, not plain text.", "Correct: the data field holds base64-encoded values."]

# Index 30: d5s1 Service selects web -> rearrange so correct index 3
q = questions[30]
q['o'] = ["The api Pod replaces the web Pods.", "The Service is updated automatically to include api.", "The Service routes traffic to the new api Pod.", "The Service ignores the api Pod and continues routing only to web Pods."]
q['c'] = 3
q['r'] = ["Wrong: Pods do not replace each other based on labels.", "Wrong: selectors are static unless manually changed.", "Wrong: the selector does not match api.", "Correct: only matching Pods receive traffic."]

# Index 31: d5s1 headless -> rearrange so correct index 0
q = questions[31]
q['o'] = ["To provide direct Pod-level DNS resolution without load balancing.", "To expose a Service externally with a cloud load balancer.", "To disable all network access to the Pods.", "To create a Service that requires an Ingress."]
q['c'] = 0
q['r'] = ["Correct: clusterIP: None provides direct endpoint resolution.", "Wrong: headless Services are not for external load balancing.", "Wrong: network access is not disabled; routing behavior changes.", "Wrong: headless Services are independent of Ingress."]

# Index 34: d5s3 Ingress prefix -> rearrange so correct index 2
q = questions[34]
q['o'] = ["Only if the request method is GET.", "No, because the path does not exactly equal /api.", "Yes, because /api/v1/users starts with /api.", "Only if pathType is Exact."]
q['c'] = 2
q['r'] = ["Wrong: path matching is independent of HTTP method.", "Wrong: Prefix allows longer paths.", "Correct: /api is a prefix of /api/v1/users.", "Wrong: Exact requires equality; Prefix allows subpaths."]

data['questions'] = questions
with open(r'C:\CertForge\data\inbox\CKAD.json', 'w', encoding='utf-8') as f:
    json.dump(data, f, indent=2)

single = {}
arrays = 0
for q in questions:
    c = q['c']
    if isinstance(c, list):
        arrays += 1
    else:
        single[c] = single.get(c, 0) + 1
print("Count:", len(questions))
print("Single spread:", single)
print("Arrays:", arrays)
