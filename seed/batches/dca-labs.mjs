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
  "d2s3": {
    "title": "Lab 2.3: Resource limits - what the daemon records and what the container uses",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["CPU quota", "Memory cap", "Recorded config", "Live usage"],
    "code": `# 1. Run with 1.5 CPUs and a 512 MB memory limit
docker run -d --name limited --cpus=1.5 --memory=512m nginx

# 2. What the daemon actually recorded
docker inspect --format='{{.HostConfig.CpuShares}} {{.HostConfig.Memory}}' limited

# 3. Live usage against the limit
docker stats --no-stream limited

# 4. Raise the CPU limit - memory is not live-resizable
docker update --cpus=2 limited`,
    "output": `9f73ae1057b489299776269bb99de69771f500e11697c5172e9054a4ea11dda9

0 536870912

CONTAINER ID   NAME      CPU %     MEM USAGE / LIMIT   MEM %     NET I/O       BLOCK I/O   PIDS
9f73ae1057b4   limited   0.00%     3.7MiB / 512MiB     0.72%     1.09kB / 0B   0B / 0B     3

limited`,
  },
  "d2s4": {
    "title": "Lab 2.4: Swarm - initialise, create a service, inspect the tasks, scale",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Single-node swarm", "Replicated service", "Task list", "Scale out"],
    "code": `# 1. Start a single-node swarm (the lab host)
docker swarm init --advertise-addr 192.168.1.10

# 2. Create a replicated service
docker service create --name web --replicas 3 -p 8080:80 nginx

# 3. List and inspect
docker service ls
docker service ps web

# 4. Scale it
docker service scale web=5`,
    "output": `Swarm initialized: current node (k3j9x2m8p4q7r1t6v0w5y3b8) is now a manager.
To add a worker to this swarm, run the following command:
    docker swarm join --token SWMTKN-1-49nlk2... 192.168.1.10:2377

x7k2m9q4p1v8n3r6t0w5y2b4

ID             NAME      MODE         REPLICAS   IMAGE          PORTS
x7k2m9q4p1v8   web       replicated   3/3        nginx:latest   *:8080->80/tcp

ID             NAME     IMAGE          NODE      DESIRED STATE   CURRENT STATE
q1w2e3r4t5y6   web.1    nginx:latest   node1     Running         Running 8 seconds ago
a1s2d3f4g5h6   web.2    nginx:latest   node1     Running         Running 8 seconds ago
z1x2c3v4b5n6   web.3    nginx:latest   node1     Running         Running 8 seconds ago

web scaled to 5
overall progress: 5 out of 5 tasks
1/5: running   [==================================================>]
2/5: running   [==================================================>]
3/5: running   [==================================================>]
4/5: running   [==================================================>]
5/5: running   [==================================================>]
verify: Service converged`,
  },
  "d3s1": {
    "title": "Lab 3.1: Network drivers - list, create a user-defined bridge, inspect it, attach a container",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Default networks", "User-defined bridge", "Inspect the subnet", "Attach a container"],
    "code": `# 1. What exists by default
docker network ls

# 2. A user-defined bridge with its own subnet
docker network create --driver bridge --subnet 172.20.0.0/16 --gateway 172.20.0.1 my-bridge

# 3. Inspect what was created
docker network inspect --format='{{.Driver}} {{range .IPAM.Config}}{{.Subnet}}{{end}}' my-bridge

# 4. Attach a container at create time
docker run -d --network my-bridge --name web nginx`,
    "output": `NETWORK ID     NAME      DRIVER    SCOPE
8f6a2c1d9b04   bridge    bridge    local
c1d2e3f4a5b6   host      host      local
a9b8c7d6e5f4   none      null      local

d4e5f6a7b8c9

bridge 172.20.0.0/16

7e0e2fe46a077e5d048935550df96c17074f23129d3c1a3e1d16cc79ab82bfee`,
  },
  "d3s2": {
    "title": "Lab 3.2: Service discovery - the embedded DNS and a sibling name",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Create the network", "Two containers on it", "Read resolv.conf", "Resolve a sibling"],
    "code": `# 1. A user-defined network (the default bridge has no name resolution)
docker network create mynet

# 2. Two containers on it
docker run -d --network mynet --name db postgres
docker run -d --network mynet --name web nginx

# 3. The resolver the container was given
docker exec web cat /etc/resolv.conf

# 4. Resolve the sibling by name
docker exec web nslookup db`,
    "output": `b7c8d9e0f1a2

916982c93c6c336ac80ceee9a15f1c73be679d92e4d8a76368e748e5c12cf826

f26b47fc17d270ef096e8637c3dd26fb373ecd5ba2134e5bbca794dcd5061b5d

nameserver 127.0.0.11
options ndots:0

Server:		127.0.0.11
Address:	127.0.0.11:53
Non-authoritative answer:
Name:	db
Address: 172.18.0.2`,
  },
  "d3s3": {
    "title": "Lab 3.3: Load balancing - published ports, the routing mesh and DNSRR",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Publish a port", "Inspect the port mapping", "VIP by default", "DNSRR instead"],
    "code": `# 1. Publish a port: it opens on EVERY node
docker service create --name web -p 8080:80 nginx

# 2. Inspect the routing mesh
docker service inspect web --format '{{json .Endpoint.Ports}}'

# 3. DNS round-robin instead of the VIP
docker service create --name api --endpoint-mode dnsrr --network my-overlay myimage`,
    "output": `m4n7b2v9c1x6z8l3k5j0h4g2

[{"Protocol":"tcp","TargetPort":80,"PublishedPort":8080,"PublishMode":"ingress"}]

p9o8i7u6y5t4r3e2w1q0a9s8`,
  },
  "d3s4": {
    "title": "Lab 3.4: Network troubleshooting - port map, DNS, listeners and NAT rules",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Port mapping", "Name resolution", "Listener inside", "NAT on the host"],
    "code": `# 1. What the published port maps to
docker port web

# 2. Ask the embedded DNS directly
docker exec web nslookup db 127.0.0.11

# 3. What is listening inside the container
docker exec web ss -tlnp

# 4. The host rule that makes the port work
iptables -t nat -L DOCKER -n -v`,
    "output": `80/tcp -> 0.0.0.0:8080

Server:		127.0.0.11
Address:	127.0.0.11:53
Non-authoritative answer:
Name:	db
Address: 172.18.0.2

State   Recv-Q  Send-Q   Local Address:Port   Peer Address:Port  Process
LISTEN  0       511            0.0.0.0:80          0.0.0.0:*      users:(("nginx",pid=1,fd=6))

Chain DOCKER (2 references)
 pkts bytes target     prot opt in     out     source               destination
    0     0 RETURN     all  --  docker0 *       0.0.0.0/0            0.0.0.0/0
    4   240 DNAT       tcp  --  !docker0 *       0.0.0.0/0            0.0.0.0/0            tcp dpt:8080 to:172.17.0.2:80`,
  },
  "d4s1": {
    "title": "Lab 4.1: Storage - the driver, a named volume, and where it is mounted",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Storage driver", "Create a volume", "Mount it", "Inspect the mount"],
    "code": `# 1. The driver in use
docker info --format '{{.Driver}}'

# 2. A named volume
docker volume create mydata

# 3. Mount it into a container
docker run -d -v mydata:/data --name writer nginx

# 4. Where it actually landed
docker inspect --format='{{range .Mounts}}{{.Type}} {{.Name}} {{.Destination}}{{end}}' writer`,
    "output": `overlay2

mydata

6a1735113ecdb68e0a9f380e2e1edb10de36ca945bad1c1e3e9a4762812d691a

volume mydata /data`,
  },
  "d5s1": {
    "title": "Lab 5.1: Isolation - the container's PID namespace and cgroup",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Start a container", "Host-visible PID", "Namespace table", "Inside the namespace"],
    "code": `# 1. Start a container
docker run -d --name ns-lab nginx

# 2. Its process id on the HOST
docker inspect --format '{{.State.Pid}}' ns-lab

# 3. The namespaces that process belongs to
lsns -p 24187

# 4. What PID 1 sees from inside
docker exec ns-lab readlink /proc/1/ns/pid`,
    "output": `0a3340f0352ccbea5f60089383c6648e5c00fb433e6b5251c473a3c3184a1b44

24187

        NS TYPE   NPROCS   PID USER COMMAND
4026531834 time      168     1 root /sbin/init
4026531835 cgroup    168     1 root /sbin/init
4026531992 net       168     1 root /sbin/init
4026532193 pid         3 24187 root nginx: master process nginx -g daemon off;

pid:[4026532193]`,
  },
  "d5s2": {
    "title": "Lab 5.2: Hardening - read-only rootfs, dropped capabilities, no privilege escalation",
    "shell_type": "bash · Docker CLI",
    "arch_flow": ["Daemon security options", "Hardened run", "What was applied", "The write that fails"],
    "code": `# 1. The security features the daemon reports
docker info --format '{{.SecurityOptions}}'

# 2. Run hardened: read-only root, no capabilities, no new privileges
docker run -d --name hardened --read-only --cap-drop ALL --security-opt no-new-privileges nginx

# 3. What the container was actually given
docker inspect --format='{{.HostConfig.Privileged}} {{.HostConfig.ReadonlyRootfs}} {{.HostConfig.CapDrop}}' hardened

# 4. The filesystem refuses the write
docker exec hardened sh -c 'echo hi > /tmp/x'`,
    "output": `[name=seccomp,profile=builtin name=cgroupns]

eba03af782c1ada872a0c739c3c4278fac430350a5b89ce9a5a73fcac6fff329

false true [ALL]

sh: 1: cannot create /tmp/x: Read-only file system`,
  },
};
