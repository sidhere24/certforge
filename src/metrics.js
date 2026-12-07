// What the server is doing, in numbers.
//
// /healthz answers "is it up". It cannot answer "is it slow", "which page",
// or "how often is it failing" - the questions that actually get asked when
// something feels wrong. This keeps a bounded in-memory record per route and
// exposes percentiles, with no dependency and no disk writes on the hot path.
//
// Route keys are normalised (/lessons/1210 -> /lessons/:id) so one exam's
// 7,000 lesson pages are one row, not 7,000.
const startedAt = Date.now();
const MAX_SAMPLES = 200;
const routes = new Map();

export function routeKey(pathname) {
  const parts = String(pathname || '/').split('/');
  return parts.map((seg) => (/^\d+$/.test(seg) || /^[0-9a-f]{8,}$/i.test(seg) ? ':id' : seg)).join('/') || '/';
}

export function record(method, pathname, status, ms) {
  const key = `${String(method || 'GET').toUpperCase()} ${routeKey(pathname)}`;
  let row = routes.get(key);
  if (!row) {
    row = { route: key, count: 0, errors: 0, totalMs: 0, maxMs: 0, samples: [] };
    routes.set(key, row);
  }
  const duration = Math.max(0, Number(ms) || 0);
  row.count += 1;
  if (Number(status) >= 500) row.errors += 1;
  row.totalMs += duration;
  row.maxMs = Math.max(row.maxMs, duration);
  row.samples.push(duration);
  if (row.samples.length > MAX_SAMPLES) row.samples.shift();
}

const percentile = (sorted, p) => {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return Math.round(sorted[idx] * 10) / 10;
};

export function snapshot() {
  const list = [...routes.values()].map((row) => {
    const sorted = [...row.samples].sort((a, b) => a - b);
    return {
      route: row.route,
      count: row.count,
      errors: row.errors,
      avgMs: Math.round((row.totalMs / Math.max(1, row.count)) * 10) / 10,
      p50Ms: percentile(sorted, 50),
      p95Ms: percentile(sorted, 95),
      maxMs: Math.round(row.maxMs * 10) / 10,
    };
  }).sort((a, b) => b.count - a.count);
  return {
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    totalRequests: list.reduce((a, r) => a + r.count, 0),
    totalErrors: list.reduce((a, r) => a + r.errors, 0),
    routes: list,
  };
}
