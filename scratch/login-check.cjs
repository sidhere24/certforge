// End-to-end login check against the real instance on port 3000.
const base = "http://127.0.0.1:3000";
const jar = new Map();
const cookies = () => Array.from(jar.entries()).map(([k, v]) => `${k}=${v}`).join("; ");

function storeSetCookies(res) {
  const sc = typeof res.headers.getSetCookie === "function" ? res.headers.getSetCookie() : [];
  for (const c of sc) {
    const pair = c.split(";")[0];
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    jar.set(pair.slice(0, idx).trim(), pair.slice(idx + 1).trim());
  }
}

async function main() {
  const loginPage = await fetch(base + "/login");
  const html = await loginPage.text();
  storeSetCookies(loginPage);
  const m = html.match(/name="csrf_token"[^>]*value="([^"]+)"/);
  console.log("csrf input found:", Boolean(m));
  if (m) jar.set("csrf", m[1]);

  const body = new URLSearchParams({
    email: "mandavasiddardha@gmail.com",
    password: "eRHjTxkb47ua_IJOUZYBB3foIUcQvQcI",
  });
  const r = await fetch(base + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Cookie: cookies(), "X-CSRF-Token": jar.get("csrf") || "" },
    body: body.toString(),
    redirect: "manual",
  });
  storeSetCookies(r);
  console.log("login POST status:", r.status, "location:", r.headers.get("location"));
  const settings = await fetch(base + "/settings", { headers: { Cookie: cookies() } });
  console.log("GET /settings after login:", settings.status);
  const sessionCookie = jar.get("lms_session");
  console.log("lms_session set:", Boolean(sessionCookie));
}
main().catch((e) => { console.error("login check failed:", e.message); });
