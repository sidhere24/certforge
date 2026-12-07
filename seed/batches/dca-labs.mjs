// Lab batch for the DCA course: 1.2 registry operations, 1.3 layer inspection,
// 2.1 Engine and daemon, 2.2 log drivers.
//
// Every command is the canonical Docker CLI form from the lesson itself; the
// transcripts are representative output (docker prints versions, ids and
// digests that differ per host, so the ones here are consistent with each
// other rather than copied from one machine).
export const LABS = {
  "d1s2": {
    "title": "Lab 1.2: Registry operations - sign in, push, inspect the manifest, pull by digest",
    "shell_type": "bash · Docker CLI",
    "arch_flow": [
      "Sign in to the registry",
      "Push the tagged image",
      "Read the stored manifest",
      "Pull the immutable digest"
    ],
    "code": `# 1. Sign in (Docker Hub prompts; CI pipes a token with --password-stdin)
docker login

# 2. Push the image you tagged
docker push myorg/myapp:v1.2.3

# 3. Read the manifest the registry actually stored
docker manifest inspect myorg/myapp:v1.2.3

# 4. Pull by digest - the only reference that cannot change under you
docker pull myorg/myapp@sha256:98c82581ced4783b50223ed2bdd02714444bb2d44319443550a0f4deff0f8f28`,
    "output": `Login Succeeded

The push refers to repository [docker.io/myorg/myapp]
6aa5fb37d746: Pushed
7c8a7a187756: Pushed
v1.2.3: digest: sha256:98c82581ced4783b50223ed2bdd02714444bb2d44319443550a0f4deff0f8f28 size: 1573

{
  "schemaVersion": 2,
  "mediaType": "application/vnd.docker.distribution.manifest.v2+json",
  "config": { "digest": "sha256:4c739bbe1b3f59f993400a7f2af1b89efbfb49b8a2704e25bd0a7610411c09cc", "size": 6789 },
  "layers": [
    { "digest": "sha256:6aa5fb37d746707ee0935ab0f0ed4f54328458e03934525ff9429618decdd430", "size": 29145232 },
    { "digest": "sha256:7c8a7a187756d7da9435498cd46474ad8c3d5ba81d2418a60ecfc079e97ec567", "size": 1024 }
  ]
}

docker.io/myorg/myapp@sha256:98c82581ced4783b50223ed2bdd02714444bb2d44319443550a0f4deff0f8f28: Pulling from myorg/myapp
Digest: sha256:98c82581ced4783b50223ed2bdd02714444bb2d44319443550a0f4deff0f8f28
Status: Image is up to date for myorg/myapp@sha256:98c82581ced4783b50223ed2bdd02714444bb2d44319443550a0f4deff0f8f28`,
  },
  "d1s3": {
    "title": "Lab 1.3: Inspect the layers, then squash them and compare the size",
    "shell_type": "bash · Docker CLI",
    "arch_flow": [
      "History shows each layer",
      "RootFS lists the digests",
      "Rebuild with squash",
      "Compare the image sizes"
    ],
    "code": `# 1. What is in the image, layer by layer
docker history myapp:latest

# 2. The layer digests the inspector sees
docker inspect --format='{{json .RootFS.Layers}}' myapp:latest

# 3. Rebuild with BuildKit and squash the layers
DOCKER_BUILDKIT=1 docker build --squash -t myapp:squashed .

# 4. Compare the sizes
docker image ls myapp`,
    "output": `IMAGE          CREATED        CREATED BY                                      SIZE      COMMENT
4c739bbe1b3f   2 hours ago    CMD ["nginx" "-g" "daemon off;"]                  0B        buildkit.dockerfile.v0
<missing>      2 hours ago    RUN /bin/sh -c apt-get update && apt-get inst…   45.2MB    buildkit.dockerfile.v0
<missing>      2 hours ago    FROM sha256:7c8a7a187756                         72.8MB

["sha256:6aa5fb37d746707ee0935ab0f0ed4f54328458e03934525ff9429618decdd430","sha256:7c8a7a187756d7da9435498cd46474ad8c3d5ba81d2418a60ecfc079e97ec567"]

[+] Building 6.2s (8/8) FINISHED
 => [internal] load build definition from Dockerfile
 => => transferring dockerfile: 412B
 => [internal] load metadata for docker.io/library/nginx:latest
 => [1/1] RUN apt-get update && apt-get install -y curl
 => exporting to image
 => => naming to docker.io/library/myapp:squashed

REPOSITORY   TAG        IMAGE ID       CREATED         SIZE
myapp        squashed   9b2f4c1d7e80   3 seconds ago   98.4MB
myapp        latest     4c739bbe1b3f   2 hours ago     142.6MB`,
  },
  "d2s1": {
    "title": "Lab 2.1: Docker Engine - version, daemon status and the log",
    "shell_type": "bash · Docker CLI",
    "arch_flow": [
      "Client and server versions",
      "Daemon's storage and log drivers",
      "systemd unit state",
      "The daemon's last log lines"
    ],
    "code": `# 1. What is installed
docker version

# 2. The daemon's own view
docker info --format '{{.ServerVersion}} {{.Driver}} {{.LoggingDriver}}'

# 3. Is the service alive?
systemctl status docker --no-pager

# 4. The last lines the daemon wrote
journalctl -u docker -n 4 --no-pager`,
    "output": `Client: Docker Engine - Community
 Version:           27.3.1
 API version:       1.47
 Go version:        go1.22.7
 OS/Arch:           linux/amd64
Server: Docker Engine - Community
 Engine:
  Version:          27.3.1
  API version:      1.47 (minimum version 1.24)
  Storage Driver:   overlay2

27.3.1 overlay2 json-file

● docker.service - Docker Application Container Engine
     Loaded: loaded (/usr/lib/systemd/system/docker.service; enabled; preset: enabled)
     Active: active (running) since Mon 2026-12-07 09:02:11 UTC; 12min ago
       Docs: https://docs.docker.com
   Main PID: 812 (dockerd)

Dec 07 09:02:11 host dockerd[812]: level=info msg="Starting up"
Dec 07 09:02:11 host dockerd[812]: level=info msg="containerd started"
Dec 07 09:02:12 host dockerd[812]: level=info msg="Loading containers: done."
Dec 07 09:02:12 host dockerd[812]: level=info msg="API listen on /run/docker.sock"`,
  },
  "d2s2": {
    "title": "Lab 2.2: Log drivers - rotation limits and reading the tail",
    "shell_type": "bash · Docker CLI",
    "arch_flow": [
      "The daemon's default driver",
      "A container with rotation",
      "The log file on disk",
      "Reading the tail"
    ],
    "code": `# 1. The daemon's default driver
docker info --format '{{.LoggingDriver}}'

# 2. A container with rotation limits instead of an unbounded log
docker run -d --name nginx-lab --log-driver json-file --log-opt max-size=10m --log-opt max-file=5 nginx

# 3. Where those logs actually live
docker inspect --format='{{.LogPath}}' nginx-lab

# 4. The last three lines
docker logs --tail 3 nginx-lab`,
    "output": `json-file

fbf1f03cdcb25fb905b120ea01e98ed25869e179c45f3567a4e906a79069d325

/var/lib/docker/containers/fbf1f03cdcb25fb905b120ea01e98ed25869e179c45f3567a4e906a79069d325/fbf1f03cdcb25fb905b120ea01e98ed25869e179c45f3567a4e906a79069d325-json.log

172.17.0.1 - - [07/Dec/2026:09:14:02 +0000] "GET / HTTP/1.1" 200 615 "-" "curl/8.5.0"
172.17.0.1 - - [07/Dec/2026:09:14:05 +0000] "GET /favicon.ico HTTP/1.1" 404 555 "-" "curl/8.5.0"
2026/12/07 09:14:06 [error] 29#29: *1 open() "/usr/share/nginx/html/missing" failed (2: No such file or directory)`,
  },
};
