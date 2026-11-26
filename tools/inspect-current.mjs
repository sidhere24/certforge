// One-off inspection harness for the current sandbox. Not part of the app.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PORT = 9334;
const BASE = 'http://127.0.0.1:3100';
const OUT = path.resolve('docs/inspect-2026-11-26');
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
fs.mkdirSync(OUT, { recursive: true });

const profile = path.join(process.env.TEMP || 'C:\\Windows\\Temp', `cf-inspect-${Date.now()}`);
const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars',
  '--disable-extensions', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForChrome() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (r.ok) return r.json();
    } catch { /* not up yet */ }
    await sleep(150);
  }
  throw new Error('Chrome did not open the debugging port');
}

class CDP {
  constructor(url) { this.ws = new WebSocket(url); this.id = 0; this.pending = new Map(); this.events = new Map(); }
  async open() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id != null) {
        const p = this.pending.get(m.id);
        if (!p) return;
        this.pending.delete(m.id);
        if (m.error) p.reject(new Error(`${m.error.message}`)); else p.resolve(m.result);
      } else if (m.method) {
        for (const fn of this.events.get(m.method) || []) fn(m.params);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  once(method, timeout = 15000) {
    return new Promise((resolve, reject) => {
      const list = this.events.get(method) || [];
      const fn = (params) => { cleanup(); resolve(params); };
      const timer = setTimeout(() => { cleanup(); reject(new Error(`timeout waiting for ${method}`)); }, timeout);
      const cleanup = () => {
        clearTimeout(timer);
        this.events.set(method, (this.events.get(method) || []).filter((f) => f !== fn));
      };
      list.push(fn);
      this.events.set(method, list);
    });
  }
  close() { try { this.ws.close(); } catch { /* ignore */ } }
}

const version = await waitForChrome();
const pagesList = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const pageTarget = pagesList.find((t) => t.type === 'page');
const cdp = new CDP(pageTarget.webSocketDebuggerUrl);
await cdp.open();
await cdp.send('Page.enable');
await cdp.send('Runtime.enable');
await cdp.send('Network.enable');

const loginRes = await fetch(`${BASE}/login`);
const loginHtml = await loginRes.text();
const csrf = /<meta name="csrf-token" content="([^"]*)"/.exec(loginHtml)?.[1] || '';
const loginCookie = (loginRes.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');
const email = process.env.INSPECT_EMAIL || 'audit+1@example.com';
const password = process.env.INSPECT_PASS || 'AuditPass123!';
const post = await fetch(`${BASE}/login`, {
  method: 'POST',
  headers: { 'content-type': 'application/x-www-form-urlencoded', cookie: loginCookie },
  body: new URLSearchParams({ email, password, csrf_token: csrf }).toString(),
  redirect: 'manual',
});
const sessionPair = (post.headers.getSetCookie?.() || []).map((c) => c.split(';')[0])
  .find((c) => c.startsWith('lms_session='));
if (!sessionPair) throw new Error('login failed for ' + email + ' status ' + post.status);
const sessionValue = sessionPair.split('=').slice(1).join('=');
console.log('logged in as', email);

const pages = [
  ['landing', '/', 'guest'],
  ['catalog', '/catalog', 'guest'],
  ['dashboard', '/', 'auth'],
  ['library', '/catalog', 'auth'],
];

const viewports = [
  { name: 'mobile', width: 390, height: 844, mobile: true, scale: 2 },
  { name: 'desktop', width: 1440, height: 900, mobile: false, scale: 1 },
];

const measure = `(() => {
  const vw = window.innerWidth;
  const docW = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
  const clipped = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowX;
      if (o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') return true;
    }
    return false;
  };
  const offenders = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if ((r.right > vw + 1 || r.left < -1) && !clipped(el)) {
      offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 70), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), text: String(el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 50) });
    }
  }
  const small = [];
  for (const el of document.querySelectorAll('a,button,input,select,textarea,summary,[role="button"]')) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (r.width < 44 || r.height < 44) {
      small.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 45), w: Math.round(r.width), h: Math.round(r.height), text: String(el.getAttribute('aria-label') || el.textContent || el.value || '').replace(/\\s+/g, ' ').trim().slice(0, 45) });
    }
  }
  const noName = [];
  for (const el of document.querySelectorAll('a,button,input,select,textarea')) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (el.tagName === 'INPUT' && ['hidden', 'submit', 'button'].includes(el.type)) continue;
    const name = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || el.textContent.trim() || (el.labels && el.labels[0]?.textContent.trim()) || el.getAttribute('placeholder') || el.value;
    if (!name) noName.push({ tag: el.tagName.toLowerCase(), type: el.getAttribute('type'), id: el.id, cls: String(el.className || '').slice(0, 45) });
  }
  const wide = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (r.right > vw + 1) wide.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 60), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), pos: getComputedStyle(el).position, overflow: getComputedStyle(el).overflowX });
  }
  wide.sort((a, b) => b.right - a.right);
  return { vw, clientW: document.documentElement.clientWidth, docW, scrollsX: docW > vw + 1, scrollHeight: document.documentElement.scrollHeight, title: document.title, h1: (document.querySelector('h1') || {}).textContent?.trim() || '', offenderCount: offenders.length, offenders: offenders.slice(0, 10), wideCount: wide.length, wide: wide.slice(0, 12), smallCount: small.length, small: small.slice(0, 12), noNameCount: noName.length, noName: noName.slice(0, 10) };
})()`;

const results = [];
for (const vp of viewports) {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: vp.width, height: vp.height, deviceScaleFactor: vp.scale, mobile: vp.mobile });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: vp.mobile, maxTouchPoints: vp.mobile ? 5 : 1 });
  for (const [name, url, auth] of pages) {
    await cdp.send('Network.clearBrowserCookies');
    if (auth === 'auth') {
      await cdp.send('Network.setCookie', { name: 'lms_session', value: sessionValue, domain: '127.0.0.1', path: '/', httpOnly: true });
    }
    const loaded = cdp.once('Page.loadEventFired');
    await cdp.send('Page.navigate', { url: BASE + url });
    try { await loaded; } catch { /* ignore */ }
    await sleep(600);
    const { result } = await cdp.send('Runtime.evaluate', { expression: measure, returnByValue: true });
    const data = result.value;
    const shot = await cdp.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, fromSurface: true, clip: { x: 0, y: 0, width: vp.width, height: Math.min(data.scrollHeight, 22000), scale: 1 } });
    const file = path.join(OUT, `${name}-${vp.name}.png`);
    fs.writeFileSync(file, Buffer.from(shot.data, 'base64'));
    data.page = name; data.viewport = vp.name; data.url = url; data.file = file;
    results.push(data);
    console.log(`${vp.name.padEnd(7)} ${name.padEnd(10)} docW ${String(data.docW).padStart(4)}/${vp.width} h ${String(data.scrollHeight).padStart(5)} small ${String(data.smallCount).padStart(3)} unnamed ${data.noNameCount} overflow ${data.offenderCount}`);
  }
}

fs.writeFileSync(path.join(OUT, 'measurements.json'), JSON.stringify(results, null, 2));
console.log('\nwrote', path.join(OUT, 'measurements.json'));

// --- one functional pass over the catalogue's client-side filtering ---
// The screenshots prove the static page; this proves that typing/filtering
// actually changes it and never throws.
await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await cdp.send('Network.clearBrowserCookies');
await cdp.send('Network.setCookie', { name: 'lms_session', value: sessionValue, domain: '127.0.0.1', path: '/', httpOnly: true });
const errors = [];
cdp.events.set('Runtime.exceptionThrown', [(p) => errors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'exception')]);
cdp.events.set('Log.entryAdded', [(p) => { if (p.entry?.level === 'error') errors.push(p.entry.text); }]);
const probeLoaded = cdp.once('Page.loadEventFired');
await cdp.send('Page.navigate', { url: `${BASE}/catalog` });
await probeLoaded;
await sleep(500);
const probe = await cdp.send('Runtime.evaluate', {
  awaitPromise: true,
  returnByValue: true,
  expression: `(() => {
    const status = document.getElementById('catalogStatus');
    const empty = document.getElementById('catalogEmpty');
    const reset = document.getElementById('catalogReset');
    const rows = Array.from(document.querySelectorAll('#catalogGrid .crow'));
    const visible = () => rows.filter((r) => !r.hidden).length;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    return (async () => {
      const out = { initial: { status: status.textContent, visible: visible() } };
      const s = document.getElementById('catalogSearch');
      s.value = 'sc300';
      s.dispatchEvent(new Event('input', { bubbles: true }));
      await wait(400);
      out.search = { status: status.textContent, visible: visible(), resetHidden: reset.hidden, emptyHidden: empty.hidden };
      const sel = document.getElementById('catalogVendor');
      sel.value = 'aws';
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await wait(300);
      out.vendorAfterSearch = { status: status.textContent, visible: visible(), emptyHidden: empty.hidden, text: empty.textContent };
      reset.click();
      await wait(300);
      out.reset = { status: status.textContent, visible: visible(), resetHidden: reset.hidden, searchValue: s.value, vendor: sel.value };
      return out;
    })();
  })()`,
});
console.log('catalog js probe', JSON.stringify(probe.result.value, null, 2));
console.log('console errors', errors.length ? errors : 'none');
cdp.close();
chrome.kill();
