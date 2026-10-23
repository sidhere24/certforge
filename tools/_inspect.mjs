import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 9334;
const BASE = 'http://127.0.0.1:3000';
const OUT = path.resolve('docs/audit-2026-10-23');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', `cf-inspect-${Date.now()}`);
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 80; i++) { try { if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break; } catch {} await sleep(150); }
const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const target = list.find((t) => t.type === 'page');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const events = new Map();
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id != null) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(m.error.message)) : p.resolve(m.result); }
  else for (const fn of events.get(m.method) || []) fn(m.params);
});
const send = (method, params = {}) => new Promise((resolve, reject) => { const i = ++id; pending.set(i, { resolve, reject }); ws.send(JSON.stringify({ id: i, method, params })); });
const once = (method) => new Promise((resolve) => { const fn = (p) => { events.set(method, (events.get(method) || []).filter((f) => f !== fn)); resolve(p); }; events.set(method, [...(events.get(method) || []), fn]); });
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');

const lr = await fetch(`${BASE}/login`); const lh = await lr.text();
const csrf = /<meta name="csrf-token" content="([^"]*)"/.exec(lh)?.[1] || '';
const lc = (lr.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');
const pr = await fetch(`${BASE}/login`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: lc }, body: new URLSearchParams({ email: 'audit+1@example.com', password: 'AuditPass123!', csrf_token: csrf }), redirect: 'manual' });
const session = (pr.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).find((c) => c.startsWith('lms_session=')).split('=').slice(1).join('=');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Network.clearBrowserCookies');
await send('Network.setCookie', { name: 'lms_session', value: session, domain: '127.0.0.1', path: '/', httpOnly: true });

for (const [name, url, selectors] of [
  ['insights', '/progress', ['.bento', '.bento > .panel', '.stat-row', '.mastery-module', '.habit-row', '.habit-name', '.habit-cells']],
  ['lesson', '/lessons/1', ['.topbar', '.lesson-layout', '.course-cta']],
]) {
  const loaded = once('Page.loadEventFired');
  await send('Page.navigate', { url: BASE + url }); await loaded; await sleep(500);
  const expr = `(() => {
    const out = { innerWidth: innerWidth, title: document.title, path: location.pathname };
    for (const sel of ${JSON.stringify(selectors)}) {
      out[sel] = [...document.querySelectorAll(sel)].slice(0, 4).map((el) => {
        const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        return { w: Math.round(r.width), h: Math.round(r.height), display: cs.display, cols: cs.gridTemplateColumns, overflow: cs.overflowX, text: (el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60) };
      });
    }
    return out;
  })()`;
  const { result } = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
  console.log('\n##', name, JSON.stringify(result.value, null, 2));
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: 390, height: 2600, scale: 1 } });
  fs.writeFileSync(path.join(OUT, `inspect-${name}.png`), Buffer.from(shot.data, 'base64'));
}
ws.close(); chrome.kill();
