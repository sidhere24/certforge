#!/usr/bin/env bash
# Ship a change to a live CertForge site.
#
# WHY THIS EXISTS
#   The site is a container on a VM with the project in /opt/certforge and the
#   database in a bind-mounted volume. A content change is a commit; getting
#   that commit onto the running site is a pull, a restart and - for a new or
#   changed bank - a publish into the live database.
#
#   Doing that by hand at midnight is how a live site ends up serving a
#   half-published bank. This script does the same three steps in the right
#   order, checks the site afterwards, and rolls back if the health check
#   fails.
#
# USAGE
#   ./deploy/update.sh                     pull, rebuild, restart, check
#   ./deploy/update.sh --publish <file>    also publish a course file into the
#                                          live database (repeatable)
#   ./deploy/update.sh --check             just run the health check
#
# ON THE VM
#   chmod +x deploy/update.sh
#   /opt/certforge/deploy/update.sh --publish seed/courses/az-104.json
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/certforge}"
HEALTH_URL="${HEALTH_URL:-http://127.0.0.1:3000/healthz}"
COMPOSE="${COMPOSE:-docker compose}"
PUBLISH_FILES=()
CHECK_ONLY=0

while [ $# -gt 0 ]; do
  case "$1" in
    --publish) PUBLISH_FILES+=("$2"); shift 2 ;;
    --check) CHECK_ONLY=1; shift ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done

log() { printf '[update] %s\n' "$*"; }

health_check() {
  # The site answers /healthz when the app is up and the database is readable.
  local code
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$HEALTH_URL" || true)
  [ "$code" = "200" ]
}

if [ "$CHECK_ONLY" = "1" ]; then
  if health_check; then echo "the site is healthy"; exit 0; else echo "the site is NOT healthy" >&2; exit 1; fi
fi

cd "$APP_DIR"

PREVIOUS_COMMIT=$(git rev-parse --short HEAD 2>/dev/null || echo none)
log "the site is on $PREVIOUS_COMMIT"

# 1. Take the backup before touching anything. If the update goes wrong, this
#    is the database we go back to.
if [ -x "$APP_DIR/deploy/backup.sh" ]; then
  log "taking a database snapshot first"
  "$APP_DIR/deploy/backup.sh" || log "the snapshot failed - continuing, but there is no point to go back to"
fi

# 2. Take the new code. The content files are in the repository, so a new
#    bank arrives with the pull.
log "pulling"
if ! git pull --ff-only; then
  log "the pull failed; the site has not been changed"
  exit 1
fi
NEW_COMMIT=$(git rev-parse --short HEAD)
log "now on $NEW_COMMIT"

# 3. Rebuild the container and restart it. The database lives in the bind
#    mount, so it survives the restart.
log "rebuilding and restarting"
$COMPOSE up -d --build

# 4. Publish any bank that was named. This is the step that puts a new exam
#    into the live database - the course file in the repository is not the
#    course the site serves.
#
#    A publish that fails has to roll the whole update back, not just stop.
#    The old version of this script stopped at the first failed publish, so
#    the site was left running the new code with a half-published bank and
#    never reached the health check that would have rolled it back.
PUBLISH_FAILED=0
for file in "${PUBLISH_FILES[@]:-}"; do
  [ -z "$file" ] && continue
  log "publishing $file into the live database"
  if ! docker compose exec -T lms node tools/publish-exam.mjs --file="$file" --rebuild; then
    log "the publish of $file failed"
    PUBLISH_FAILED=1
    break
  fi
done

if [ "$PUBLISH_FAILED" = "1" ]; then
  log "a publish failed - rolling back to $PREVIOUS_COMMIT"
  # `git checkout <commit>` leaves the repository on a DETACHED HEAD, and the
  # next `git pull --ff-only` then fails with "not currently on a branch" -
  # so one rollback bricked every later deploy. `git reset --hard` moves the
  # branch back to the commit and keeps the branch.
  git reset --hard "$PREVIOUS_COMMIT" || log "the reset failed - the working tree needs a hand"
  $COMPOSE up -d --build
  sleep 3
  if health_check; then
    log "rolled back; the site is serving the previous version"
  else
    log "the site did not come back after the rollback - it needs a hand"
  fi
  exit 1
fi

# 5. Check it. If the site is not answering, put the previous code back and
#    restart.
sleep 3
if ! health_check; then
  log "the health check failed - rolling back to $PREVIOUS_COMMIT"
  git reset --hard "$PREVIOUS_COMMIT" || log "the reset failed - the working tree needs a hand"
  $COMPOSE up -d --build
  sleep 3
  if health_check; then
    log "rolled back; the site is serving the previous version"
  else
    log "the site did not come back after the rollback - it needs a hand"
  fi
  exit 1
fi

log "the site is healthy on $NEW_COMMIT"
log "to publish every bank that is behind: node tools/publish-pending.mjs (on the VM, inside the container)"
