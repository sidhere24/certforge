#!/usr/bin/env bash
# ===========================================================================
#  CertForge LMS - database backup
#
#  Safe to run while the server is live: tools/backup.mjs uses SQLite's
#  VACUUM INTO, which produces a consistent snapshot of a WAL database
#  without locking writers out.
#
#  Snapshots are written through the ./backups bind mount, so they appear
#  directly on the host - no docker cp round-trip needed.
#
#  Usage:
#      ./deploy/backup.sh
#      RCLONE_REMOTE=r2:certforge-backups ./deploy/backup.sh
#
#  Cron (daily, 03:15):
#      15 3 * * * /opt/certforge/deploy/backup.sh >> /var/log/certforge-backup.log 2>&1
# ===========================================================================

set -euo pipefail

# Project root (this script lives in deploy/).
cd "$(dirname "$0")/.."

KEEP_DAYS="${KEEP_DAYS:-30}"
OUT_DIR="${OUT_DIR:-./backups}"

mkdir -p "$OUT_DIR"

echo "[$(date -u +%FT%TZ)] backup starting"

# The container runs as uid 1000. On Ubuntu the login user is also 1000, so a
# directory you created is writable as-is. Verify it rather than write a backup
# that silently is not there.
if ! docker compose exec -T lms sh -c 'touch /app/backups/.write-test' 2>/dev/null; then
  echo "ERROR: the container cannot write to /app/backups." >&2
  echo "       Fix with:  sudo chown -R 1000:1000 backups" >&2
  exit 1
fi
docker compose exec -T lms rm -f /app/backups/.write-test

# 1. Consistent snapshot, written straight through to the host bind mount.
docker compose exec -T lms node tools/backup.mjs /app/backups

# 2. Retain KEEP_DAYS of history.
find "$OUT_DIR" -maxdepth 1 -name 'lms-*.db' -type f -mtime "+${KEEP_DAYS}" -print -delete

# 3. Optional offsite sync. Set RCLONE_REMOTE to any rclone remote:
#      Cloudflare R2 (free tier: 10 GB, no egress fees)
#      Backblaze B2  (~\$6/TB/month)
#    Skipped silently when unset, so the script works with zero config.
if [ -n "${RCLONE_REMOTE:-}" ]; then
  if command -v rclone >/dev/null 2>&1; then
    echo "syncing to ${RCLONE_REMOTE}"
    rclone sync "$OUT_DIR" "$RCLONE_REMOTE" --fast-list
  else
    echo "RCLONE_REMOTE is set but rclone is not installed - skipping offsite" >&2
  fi
fi

LATEST="$(find "$OUT_DIR" -maxdepth 1 -name 'lms-*.db' -type f | sort | tail -n1)"
COUNT="$(find "$OUT_DIR" -maxdepth 1 -name 'lms-*.db' -type f | wc -l | tr -d ' ')"
echo "[$(date -u +%FT%TZ)] backup done: ${LATEST:-none} (${COUNT} snapshot(s) on host, keeping ${KEEP_DAYS} days)"
