# Deploying CertForge LMS — Oracle Cloud Always Free + Cloudflare Tunnel

**Total cost: $0/month, permanently.** A real VM with 4 ARM cores and 24 GB of
RAM (your app uses 15 MB), a real persistent disk, and 10 TB/month of egress.

No inbound ports. No static IP. No TLS certificates to renew. The VM's real IP
is never exposed to the internet.

> The app has **zero dependencies**. There is no `npm install` anywhere in this
> process, so deploys take seconds.

---

## What you end up with

| Piece | What it does | Cost |
|---|---|---|
| Oracle Cloud VM (Ampere A1) | Runs the app + database | **$0** |
| Cloudflare Tunnel | Public HTTPS, hides the VM | **$0** |
| Cloudflare DNS | Your domain | **$0** |
| Domain name | `lms.yourdomain.com` | ~$10/year |
| Backups | `VACUUM INTO` snapshots | **$0** |

---

## Prerequisites

- An Oracle Cloud account (credit card for identity verification; not charged)
- A domain name
- 20–30 minutes

---

## Step 1 — Create the Oracle Cloud VM

1. Sign in to the Oracle Cloud Console.
2. **Compute → Instances → Create instance.**
3. **Image:** Ubuntu 24.04 (any recent LTS works).
4. **Shape:** click *Change shape* → **Ampere** → `VM.Standard.A1.Flex`.
   Set **4 OCPUs** and **24 GB memory** — this is the full Always Free
   allowance and still costs nothing.
5. **Boot volume:** 50 GB is plenty (the database is under 1 MB).
6. **Add your SSH key** (generate a new pair, or paste your public key).
7. Create it, then note the **public IP address**.

### If you get "Out of host capacity"

This is normal on the free ARM shape and not an error you caused. Try:

- A different **availability domain** (AD-1 / AD-2 / AD-3 in the same region)
- A different **region** entirely
- Simply retrying at a quieter hour

Once the VM is running, everything below happens over SSH.

```bash
ssh ubuntu@<YOUR_VM_IP>
```

---

## Step 2 — Install Docker

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
```

Log out and back in so the group change applies, then confirm:

```bash
docker --version && docker compose version
```

### ⚠️ Oracle-specific gotcha: iptables blocks Docker

Oracle's Ubuntu images ship with iptables rules that **REJECT forwarded
packets**, which silently breaks Docker containers' outbound networking — so
`cloudflared` cannot reach Cloudflare and the app cannot send email. Fix it:

```bash
sudo iptables -P FORWARD ACCEPT
sudo iptables -I FORWARD 1 -j ACCEPT
sudo apt-get install -y iptables-persistent
sudo netfilter-persistent save
```

**You do not need to touch the Oracle security list or open any ports.** The
tunnel is outbound-only.

---

## Step 3 — Put the project on the VM and configure it

Copy the project to `/opt/certforge` (via `git clone`, `scp`, or `rsync`), then:

```bash
cd /opt/certforge
cp .env.example .env
```

Now edit `.env`. **Only four things matter to get running:**

```ini
# 1. REQUIRED. Signs CSRF tokens. Without it, a new random secret is generated
#    on every boot and every CSRF token dies on restart.
LMS_SECRET=<paste the output of:  openssl rand -base64 48>

# 2. REQUIRED. Used to build verify / reset links in emails.
LMS_PUBLIC_URL=https://lms.yourdomain.com

# 3. REQUIRED behind Cloudflare. Makes the app trust X-Forwarded-For and
#    CF-Connecting-IP, so rate limiting sees real client IPs and cookies get
#    the Secure flag. Without this, every visitor shares one IP and gets
#    throttled together.
LMS_TRUST_PROXY=1

# 4. The tunnel token from Step 4. (Not in .env.example - just append it.)
CLOUDFLARE_TUNNEL_TOKEN=<paste from Cloudflare>
```

Generate the secret with:

```bash
openssl rand -base64 48
```

**Optional but recommended** — bootstrap your admin account so you are not
racing the first registration:

```ini
LMS_ADMIN_EMAIL=you@yourdomain.com
LMS_ADMIN_PASSWORD=<a long password>
LMS_ADMIN_NAME=Your Name
```

Then lock the file down:

```bash
chmod 600 .env
```

---

## Step 4 — Cloudflare Tunnel

### 4a. Put your domain on Cloudflare (free plan)

1. Add your site at [dash.cloudflare.com](https://dash.cloudflare.com).
2. Cloudflare gives you two nameservers — set them at your **domain registrar**.
3. Wait for activation (minutes to a few hours).

### 4b. Create the tunnel

1. Go to **Zero Trust → Networks → Tunnels → Create a tunnel**.
   (Direct link: [one.dash.cloudflare.com](https://one.dash.cloudflare.com))
2. Connector: **Cloudflared**. Name it `certforge`.
3. On the install screen, **copy the token** — the long `eyJ...` string.
   Put it in `.env` as `CLOUDFLARE_TUNNEL_TOKEN`.
   *(Ignore the install command it shows you — Docker Compose handles it.)*

### 4c. Point a hostname at the app

On the tunnel's **Public Hostnames** tab, add:

| Field | Value |
|---|---|
| Subdomain | `lms` |
| Domain | `yourdomain.com` |
| Service type | `HTTP` |
| URL | **`lms:3000`** |

### ⚠️ The number-one mistake

The URL must be **`lms:3000`** — the Compose *service name*, not
`localhost:3000`. `cloudflared` is its own container; `localhost` inside it
refers to itself, not your app. Getting this wrong produces a `502`.

---

## Step 5 — Launch

Create the backup directory **first**. Docker will happily create it if it is
missing, but it creates it owned by `root` — and then the container (uid 1000)
cannot write snapshots into it.

```bash
cd /opt/certforge
mkdir -p backups
docker compose up -d --build
```

Watch it come up:

```bash
docker compose ps
docker compose logs -f lms
```

You should see the server start and self-seed the curriculum on first boot.
Then visit **https://lms.yourdomain.com**.

---

## Step 6 — First login

Two ways, depending on what you did in Step 3:

- **If you set `LMS_ADMIN_EMAIL` / `LMS_ADMIN_PASSWORD`** — sign in with them.
  The account is created (or re-asserted) on every boot.
- **Otherwise** — the **first account registered on an empty database becomes
  the active admin automatically.** Register immediately after first boot.

Your SQLite database is brand new, so the curriculum imports itself from
`seed/` with no extra step.

---

## Step 7 — Backups

You already have a correct online backup: `tools/backup.mjs` uses SQLite's
`VACUUM INTO`, which takes a consistent snapshot **while the server is
running**, without blocking writers.

`deploy/backup.sh` wraps it: the snapshot is written through the bind mount
straight to `./backups` **on the host** (no `docker cp` round-trip), then files
older than 30 days are pruned and an offsite sync runs if configured. It also
verifies the container can really write there before reporting success.

Install it as a daily cron job:

```bash
chmod +x deploy/backup.sh
crontab -e
```

```cron
15 3 * * * /opt/certforge/deploy/backup.sh >> /var/log/certforge-backup.log 2>&1
```

**Add an offsite copy.** Free-tier VMs carry no guarantee, and a backup on the
same disk is not a backup:

```bash
sudo apt-get install -y rclone
rclone config          # add a remote, e.g. Cloudflare R2 or Backblaze B2
```

Then add to the cron line:

```cron
15 3 * * * RCLONE_REMOTE=r2:certforge-backups /opt/certforge/deploy/backup.sh >> /var/log/certforge-backup.log 2>&1
```

Cloudflare **R2** gives 10 GB free with **no egress fees** — far more than this
database will ever need.

---

## Step 8b — Shipping a change to a live site

This is the part that matters once people are using the site: **the site stays
up while you keep working on it.** You do not take it down, and you do not
rebuild it from scratch.

A change to CertForge is one of three things, and each has its own path:

| what changed | what has to happen | how long the site is affected |
|---|---|---|
| **a course file** (a new bank, or a rewritten one) | the file is pulled onto the VM and published into the live database | not at all - the old bank keeps serving until the publish lands, and the publish is one transaction per lesson |
| **the code** (a route, a template, a tool) | the container is rebuilt and restarted | a few seconds, during the restart |
| **the database** (a migration, a manual edit) | the migration runs against the live database | seconds, inside a transaction |

`deploy/update.sh` does all of it in the right order, and it takes a database
snapshot before it starts:

```bash
cd /opt/certforge

# just take the new code and restart
./deploy/update.sh

# and publish a new bank into the live database
./deploy/update.sh --publish seed/courses/az-104.json

# check the site without changing anything
./deploy/update.sh --check
```

It pulls, rebuilds, restarts, publishes anything you named, and then checks
`/healthz`. **If the health check fails, it puts the previous commit back and
restarts** - so a bad deploy is a bad few seconds, not a broken site.

### The rules for working on a live site

- **Publish one bank at a time.** The publisher writes a course in a
  transaction per lesson, but a batch that fails halfway leaves the site
  serving two versions of a bank.
- **Never publish a bank that has not passed the gates.** `tools/take-bank.mjs`
  validates before it copies, and `tools/publish-pending.mjs` validates again
  before it publishes - a bank that fails the strict validator is refused.
- **`--replace` refuses to touch a course a learner has progress in** - it is
  the safe flag. `--rebuild` keeps the lesson ids, so a learner's completed
  lessons stay completed, but it does reset the "seen" flags for the questions
  it rewrites - that is the one thing a publish costs a live learner.
- **Do the content work off-peak, the code work any time.** A bank publish is
  invisible until it lands, but a container restart is a few seconds of
  downtime.
- **Keep the snapshot.** `deploy/backup.sh` runs daily at 03:15 and
  `update.sh` takes one before every deploy. Rolling the code back does not
  roll the database back - that is what the snapshot is for.

### Where the work happens

The content pipeline is the same on the live server as it is here: a builder
writes a course file, the gates run, and the file is published into the
database. The bank files live in the repository, so a new bank reaches the
live site with a `git pull` and a publish - there is no second copy of the
content to keep in step.

## Step 8 — Email (optional, needed for real users)

Out of the box the app writes mail to `data/outbox/` and shows the link on
screen, so password reset and verification still work with zero configuration.
But for real users, configure a transport:

**Resend** (easiest — free 3,000/month):

```ini
LMS_MAIL_API_URL=https://api.resend.com/emails
LMS_MAIL_API_KEY=re_xxxxxxxx
LMS_MAIL_FROM=CertForge LMS <no-reply@yourdomain.com>
```

**Amazon SES** (cheapest at volume — works via the SMTP transport):

```ini
LMS_MAIL_MODE=smtp
LMS_SMTP_HOST=email-smtp.us-east-1.amazonaws.com
LMS_SMTP_PORT=587
LMS_SMTP_USER=<from the SES console>
LMS_SMTP_PASS=<from the SES console>
LMS_MAIL_FROM=CertForge LMS <no-reply@yourdomain.com>
```

> SES SMTP credentials are **not** your AWS access keys — SES generates separate
> SMTP credentials. And SES starts in *sandbox* mode, where you can only send to
> addresses you have verified, until you request production access.

Restart after changing mail settings:

```bash
docker compose restart lms
```

---

## Day-to-day operations

```bash
# Logs
docker compose logs -f lms
docker compose logs -f cloudflared

# Restart just the app
docker compose restart lms

# Update to a new version of the code
git pull
docker compose up -d --build

# Stop everything
docker compose down

# Health check from inside the container
docker compose exec lms node -e "fetch('http://127.0.0.1:3000/healthz').then(r=>console.log('status',r.status))"
```

`restart: unless-stopped` plus the Dockerfile's `HEALTHCHECK` means the app
comes back by itself after a crash or a VM reboot — this replaces the
`watchdog-lms.ps1` + scheduled-task setup you had on Windows.

---

## Restoring a backup

```bash
cd /opt/certforge
docker compose down

docker run --rm \
  -v certforge_lms-data:/data \
  -v "$PWD/backups:/backup:ro" \
  alpine sh -c '
    rm -f /data/lms.db /data/lms.db-wal /data/lms.db-shm &&
    cp /backup/lms-YYYY-MM-DD_HH-MM-SS.db /data/lms.db &&
    chown 1000:1000 /data/lms.db'

docker compose up -d
```

The `chown 1000:1000` matters — the app runs as the unprivileged `node` user
(uid 1000) inside the container and must own its database.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| **502 / 1033 from Cloudflare** | Tunnel can't reach the app | Check both containers are up (`docker compose ps`) and the public hostname URL is **`lms:3000`**, not `localhost:3000` |
| Tunnel shows **"No connections"** | Token wrong, or Docker can't reach the internet | Verify `CLOUDFLARE_TUNNEL_TOKEN`; apply the **iptables FORWARD fix** from Step 2 |
| **Everyone gets rate-limited at once** | `LMS_TRUST_PROXY` unset | Set `LMS_TRUST_PROXY=1` and restart |
| **Logged out / CSRF errors after restart** | `LMS_SECRET` unset | Set it, then restart (this invalidates existing sessions once) |
| **Can't log in via `http://<vm-ip>:3000`** | Expected — cookies are `Secure` behind the tunnel | Use the `https://` tunnel URL |
| **"Out of host capacity"** | Free ARM capacity is contended | Different availability domain or region; retry later |
| **502 right after `up`** | App still seeding | Wait ~20 s, then check `docker compose logs lms` |
| **Backup: permission denied** | `backups/` was auto-created by root at first `up` | `sudo chown -R 1000:1000 backups` |
| **Backup: "Cannot find module tools/backup.mjs"** | `tools/` bind mount missing | Confirm the `./tools:/app/tools:ro` line is present in `docker-compose.yml` |

---

## Appendix A — No Docker (systemd instead)

The app has zero dependencies, so you can skip Docker entirely. This is simpler
and has fewer moving parts.

```bash
sudo apt-get update && sudo apt-get install -y nodejs npm      # or NodeSource for Node 24
sudo mkdir -p /opt/certforge && sudo chown -R ubuntu:ubuntu /opt/certforge
# copy the project to /opt/certforge, then create .env as in Step 3
# (.env.example already ships HOST=127.0.0.1, which is what you want here)

sudo cp deploy/systemd/certforge-lms.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now certforge-lms
journalctl -u certforge-lms -f
```

`Restart=always` in the unit **is** the watchdog — the thing you had to build by
hand on Windows. For the tunnel without Docker:

```bash
curl -fsSL https://pkg.cloudflare.com/cloudflared.repo | sudo tee /etc/apt/sources.list.d/cloudflared.list
sudo apt-get update && sudo apt-get install -y cloudflared
sudo cloudflared service install <YOUR_TUNNEL_TOKEN>
```

---

## Appendix B — Caddy instead of the tunnel

If you would rather use a real public IP with automatic HTTPS:

```bash
# Caddyfile
lms.yourdomain.com {
    reverse_proxy lms:3000
}
```

You would then also need to **publish ports 80/443** in `docker-compose.yml`,
**open them in the Oracle security list**, and add matching iptables rules.

The tunnel avoids all three and hides your VM's IP. It is the better default
here — only switch if you need raw TCP or websockets on a custom port.
