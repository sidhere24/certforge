// Lab batch for the CKS course, Domain 5 (Supply Chain Security): 5.1 base
// image footprint, 5.2 understanding the chain, 5.3 securing it, 5.4 static
// analysis.
//
// Commands are the lesson's own (docker build, syft, trivy, cosign, crane,
// kube-linter, kubesec); the digests and versions are representative and used
// consistently across the batch.
export const LABS = {
  "CKS-d5s1": {
    "title": "Lab: 5.1 Minimise the base image footprint",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Build the multi-stage image",
      "Inventory the final image",
      "List every package",
      "Compare with the base image"
    ],
    "code": `# 1. Build the multi-stage image from the lesson Dockerfile
docker build -t registry.example.com/payments/api:1.4.2 .

# 2. Inventory what the final image inherited
syft registry.example.com/payments/api:1.4.2

# 3. Every package in the image, vulnerable or not
trivy image --list-all-pkgs registry.example.com/payments/api:1.4.2`,
    "output": `[+] Building 8.4s (11/11) FINISHED
 => [internal] load build definition from Dockerfile
 => [build 1/4] FROM docker.io/library/golang:1.22 AS build
 => [build 4/4] RUN go build -o /out/api ./cmd/api
 => [stage-1 1/2] FROM gcr.io/distroless/static-debian12
 => [stage-1 2/2] COPY --from=build /out/api /api
 => exporting to image
 => => naming to registry.example.com/payments/api:1.4.2

NAME                VERSION   TYPE
ca-certificates     20230311  deb
libc6               2.36-9    deb
netbase             6.4       deb
openssl             3.0.11    deb
tini                0.19.0    binary
zlib1g              1:1.2.13  deb

registry.example.com/payments/api:1.4.2 (debian 12.5)
=====================================================
Total: 8 (unknown: 8)
+-------------------+----------+
|      LIBRARY      | VERSION  |
+-------------------+----------+
| ca-certificates   | 20230311 |
| libc6             | 2.36-9   |
| netbase           | 6.4      |
| openssl           | 3.0.11   |
| zlib1g            | 1:1.2.13 |
+-------------------+----------+`,
  },
  "CKS-d5s2": {
    "title": "Lab: 5.2 Understand the supply chain",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Generate the SBOM",
      "Attest it",
      "Read the digest",
      "Read the manifest"
    ],
    "code": `# 1. The inventory of the build, in SPDX form
syft registry.example.com/payments/api:1.4.2 -o spdx-json > sbom.json

# 2. Sign the inventory as an attestation
cosign attest --predicate sbom.json registry.example.com/payments/api:1.4.2

# 3. What the registry actually stores for the tag
crane digest registry.example.com/payments/api:1.4.2

# 4. The manifest behind that digest
crane manifest registry.example.com/payments/api:1.4.2`,
    "output": ` ✔ Loaded image
 ✔ Parsed image
 ✔ Cataloged packages      [41 packages]

Using payload from: sbom.json
Pushing attestation manifest to registry.example.com/payments/api:1.4.2

sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29

{
  "schemaVersion": 2,
  "mediaType": "application/vnd.oci.image.manifest.v1+json",
  "config": {
    "mediaType": "application/vnd.oci.image.config.v1+json",
    "size": 6789,
    "digest": "sha256:4c739bbe1b3f59f993400a7f2af1b89efbfb49b8a2704e25bd0a7610411c09cc"
  },
  "layers": [
    {
      "mediaType": "application/vnd.oci.image.layer.v1.tar+gzip",
      "size": 29145232,
      "digest": "sha256:6aa5fb37d746707ee0935ab0f0ed4f54328458e03934525ff9429618decdd430"
    }
  ]
}`,
  },
  "CKS-d5s3": {
    "title": "Lab: 5.3 Secure the supply chain",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Sign the image",
      "Verify signature and identity",
      "Write the admission policy",
      "Read the policy back"
    ],
    "code": `# 1. Sign the image the pipeline built
cosign sign --key cosign.key registry.example.com/payments/api:1.4.2

# 2. Verify the signature, and the identity that made it
cosign verify --certificate-identity release@company.example --certificate-oidc-issuer https://accounts.example.com registry.example.com/payments/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29

# 3. Refuse unsigned images at admission
kubectl apply -f - <<'YAML'
apiVersion: kyverno.io/v1
kind: ClusterPolicy
metadata:
  name: verify-image-signature
spec:
  validationFailureAction: Enforce
  rules:
  - name: check-signature
    match:
      any:
      - resources:
          kinds: ["Pod"]
    verifyImages:
    - imageReferences: ["*"]
      attestors:
      - entries:
        - keys:
            publicKeys: |-
              -----BEGIN PUBLIC KEY-----
              MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE
              -----END PUBLIC KEY-----
YAML

# 4. The policy as the cluster sees it
kubectl get clusterpolicy verify-image-signature`,
    "output": `Pushing signature to: registry.example.com/payments/api

Verification for registry.example.com/payments/api@sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29 --
The following checks were performed on each of these signatures:
  - The cosign claims were validated
  - The claims were present in the transparency log
  - The signatures were integrated into the transparency log when the certificate was submitted
  - The code-signing certificate was verified using trusted certificate authority certificates
[{"critical":{"identity":{"docker-reference":"registry.example.com/payments/api"},"image":{"docker-manifest-digest":"sha256:6f1c8d2a41b7e09c5d3f4a8b6c2e1d0f9a7b5c3d1e8f6a4b2c0d9e7f5a3b1c29"},"type":"cosign container image signature"},"optional":{"Subject":"release@company.example"}}]

clusterpolicy.kyverno.io/verify-image-signature created

NAME                     ADMISSION   BACKGROUND   VALIDATE ACTION   READY   AGE
verify-image-signature   true        true         Enforce           true    9s`,
  },
  "CKS-d5s4": {
    "title": "Lab: 5.4 Find the problems before they run",
    "shell_type": "bash · Kubernetes",
    "arch_flow": [
      "Lint the manifests",
      "Score one manifest",
      "Scan the image",
      "Run the scan as a gate"
    ],
    "code": `# 1. Lint the manifests before they are submitted
kube-linter lint manifests/

# 2. Score the risk of one manifest offline
kubesec scan manifest.yaml

# 3. Scan the image for known advisories
trivy image registry.example.com/payments/api:1.4.2

# 4. The same scan as a gate that fails the build
trivy image --exit-code 1 --severity CRITICAL registry.example.com/payments/api:1.4.2`,
    "output": `KubeLinter 0.6.8
manifests/deployment.yaml: (object: payments/api apps/v1, Kind=Deployment) container "api" does not have a read-only root file system (check: no-read-only-root-fs, remediation: Set readOnlyRootFilesystem to true in the container securityContext.)
manifests/deployment.yaml: (object: payments/api apps/v1, Kind=Deployment) container "api" is not set to runAsNonRoot (check: run-as-non-root, remediation: Set runAsUser to a non-zero number and runAsNonRoot to true in the pod or container securityContext.)
Error: found 2 lint errors

{
  "score": -30,
  "scoring": {
    "advise": [
      {
        "selector": "containers.api.resources.limits.memory",
        "reason": "Memory limit is not set"
      }
    ],
    "critical": [
      {
        "selector": "containers.api.securityContext.privileged",
        "reason": "Privileged containers can access all devices on the host"
      }
    ],
    "passed": [
      {
        "selector": "containers.api.securityContext.runAsNonRoot",
        "reason": "Runs as a non-root user"
      }
    ]
  }
}

registry.example.com/payments/api:1.4.2 (debian 12.5)
=====================================================
Total: 3 (CRITICAL: 1, HIGH: 2)
+-----------+----------------+----------+-------------------+-------------------+
|  LIBRARY  | VULNERABILITY  | SEVERITY | INSTALLED VERSION |  FIXED VERSION    |
+-----------+----------------+----------+-------------------+-------------------+
| libssl3   | CVE-2024-0727  | CRITICAL | 3.0.11-1~deb12u2  | 3.0.13-1~deb12u1   |
| zlib1g    | CVE-2023-45853 | HIGH     | 1:1.2.13.dfsg-1   | 1:1.2.13.dfsg-1+deb12u1 |
| libc6     | CVE-2024-2961  | HIGH     | 2.36-9+deb12u4    | 2.36-9+deb12u7    |
+-----------+----------------+----------+-------------------+-------------------+

registry.example.com/payments/api:1.4.2 (debian 12.5)
=====================================================
Total: 1 (CRITICAL: 1)
+-----------+----------------+----------+-------------------+-------------------+
|  LIBRARY  | VULNERABILITY  | SEVERITY | INSTALLED VERSION |  FIXED VERSION    |
+-----------+----------------+----------+-------------------+-------------------+
| libssl3   | CVE-2024-0727  | CRITICAL | 3.0.11-1~deb12u2  | 3.0.13-1~deb12u1   |
+-----------+----------------+----------+-------------------+-------------------+`,
  },
};
