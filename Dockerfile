# syntax=docker/dockerfile:1
#
# CertForge LMS — production image.
#
# ZERO DEPENDENCIES, ON PURPOSE.
# The app is plain `node server.js` on top of node:http plus the built-in
# node:sqlite module (Node >= 22.5). There is no package-lock.json and no
# node_modules in this repo, so `npm ci` would fail with "lock file not found"
# and `npm install` would only ever produce an empty tree. We therefore copy the
# sources straight into the image and never run a package manager here.
#
# Node 24 is required: it is the LTS line we ship for node:sqlite support.

FROM node:24-alpine

# NOTE: no `npm install` / `npm ci` step — see the header. Zero deps, nothing to fetch.
# HOST=0.0.0.0 binds every interface inside the container; publish with `-p 3000:3000`.
# LMS_DATA_DIR keeps the SQLite file (and its WAL sidecars) on the mounted volume.
ENV NODE_ENV=production \
    PORT=3000 \
    HOST=0.0.0.0 \
    LMS_DATA_DIR=/app/data

WORKDIR /app

# package.json first: it changes rarely, so this layer stays cached across edits.
COPY package.json ./

# Runtime inputs, and nothing else:
#   server.js      — http server, routes, graceful SIGINT/SIGTERM shutdown
#   src/           — router, db (node:sqlite), auth, mail, rate limiting, views
#   seed/          — build-seed.js auto-imports course content on first boot
#   public/        — static CSS/JS served from /assets
COPY server.js ./
COPY src ./src
COPY seed ./seed
COPY public ./public

# Run as the unprivileged "node" user that already exists in the official image.
# /app/data must be owned by that user: SQLite needs to create lms.db, -wal and -shm.
RUN mkdir -p /app/data && chown -R node:node /app

USER node

# Persist the database across container replacement:
#   docker run -v certforge-data:/app/data ...
# A fresh volume simply boots empty and self-seeds from seed/.
VOLUME /app/data

EXPOSE 3000

# Alpine gives us no guaranteed curl, and busybox wget's exit codes vary, so probe
# /healthz with Node's built-in fetch. Exec form (JSON array) on purpose: the script
# contains "||", and exec form never hands it to /bin/sh.
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/healthz').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]

CMD ["node", "server.js"]