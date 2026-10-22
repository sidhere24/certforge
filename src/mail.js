// Outbound email. Zero npm dependencies, so three transports are supported:
//
//   api    - HTTPS JSON POST to a mail provider (LMS_MAIL_API_URL).
//            Resend-shaped body: { from, to: [..], subject, text, html }.
//            Works with Resend out of the box; any provider with a similar
//            endpoint can be used by pointing LMS_MAIL_API_URL at it.
//   smtp   - minimal SMTP/STARTTLS client over node:net / node:tls
//            (LMS_SMTP_HOST, LMS_SMTP_PORT, LMS_SMTP_USER, LMS_SMTP_PASS).
//   file   - development fallback. Appends the message to data/outbox/ and
//            reports the link so the app can show it on screen.
//
// Mode selection: LMS_MAIL_MODE = auto (default) | api | smtp | file | off.
// With nothing configured we fall back to `file`, so password reset and email
// verification work out of the box on a laptop with no provider account.

import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import tls from 'node:tls';

import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTBOX = process.env.LMS_OUTBOX_DIR || path.join(ROOT, 'data', 'outbox');

const env = (k, d = '') => String(process.env[k] || d).trim();
const configuredMode = env('LMS_MAIL_MODE', 'auto').toLowerCase();

export function publicBaseUrl() {
  return env('LMS_PUBLIC_URL').replace(/\/+$/, '');
}

function resolveTransport() {
  if (['api', 'smtp', 'file', 'off'].includes(configuredMode)) {
    if (configuredMode === 'api' && !env('LMS_MAIL_API_URL')) return 'file';
    if (configuredMode === 'smtp' && !env('LMS_SMTP_HOST')) return 'file';
    return configuredMode;
  }
  if (env('LMS_MAIL_API_URL')) return 'api';
  if (env('LMS_SMTP_HOST')) return 'smtp';
  return 'file';
}

export const mailTransport = resolveTransport();
// True when we are writing to the outbox instead of really sending. The UI
// uses this to show the action link directly instead of pretending it was sent.
export const mailIsDevOutbox = mailTransport === 'file';

// Whether an action link may be shown in the page.
//
// A password-reset link is a full takeover of the account it points at, and
// the outbox mode is the SHIPPED DEFAULT: a deployment with no mail provider
// configured would otherwise answer an unauthenticated POST /forgot-password
// with the admin's own reset link. So the link is only ever shown when the
// operator has explicitly asked for it - on a laptop, with the database in
// front of them - and never on a public deployment.
//
// The message still reaches the outbox file either way, so the operator can
// read it there.
export const devMailLinksMayBeShown =
  mailIsDevOutbox && String(process.env.LMS_DEV_MAIL_LINKS || '').trim() === '1';

function fromAddress() {
  return env('LMS_MAIL_FROM') || `CertForge LMS <no-reply@${env('LMS_SMTP_HOST') || 'localhost'}>`;
}

// The SMTP envelope needs a bare address. LMS_MAIL_FROM may carry a display name
// ("CertForge <lms@example.com>"), and "MAIL FROM:<CertForge <lms@example.com>>"
// is malformed - providers reject it with a syntax error. Strip down to the
// address for the envelope and keep the pretty form for the From: header only.
function envelopeAddress(value) {
  const raw = String(value || '').trim();
  const angled = /<([^>]+)>/.exec(raw);
  return (angled ? angled[1] : raw).trim();
}

// Header-injection guard: a newline in any of these would let a caller forge headers.
function safeHeaderValue(value) {
  return String(value == null ? '' : value).replace(/[\r\n]+/g, ' ').trim();
}

function writeOutbox({ to, subject, text, html }) {
  fs.mkdirSync(OUTBOX, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const file = path.join(OUTBOX, `${stamp}-${Math.random().toString(36).slice(2, 8)}.txt`);
  const body = [
    `Date:    ${new Date().toUTCString()}`,
    `From:    ${fromAddress()}`,
    `To:      ${safeHeaderValue(to)}`,
    `Subject: ${safeHeaderValue(subject)}`,
    '',
    text || '',
    html ? `\n--- HTML ---\n${html}` : '',
    '',
  ].join('\n');
  fs.writeFileSync(file, body, 'utf8');
  console.log(`[mail] ${mailTransport}: wrote ${file} (to ${safeHeaderValue(to)})`);
  return file;
}

async function sendViaApi({ to, subject, text, html }) {
  const res = await fetch(env('LMS_MAIL_API_URL'), {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(env('LMS_MAIL_API_KEY') ? { authorization: `Bearer ${env('LMS_MAIL_API_KEY')}` } : {}),
      ...(env('LMS_MAIL_API_KEY_HEADER')
        ? { [env('LMS_MAIL_API_KEY_HEADER')]: env('LMS_MAIL_API_KEY') }
        : {}),
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [safeHeaderValue(to)],
      subject: safeHeaderValue(subject),
      text,
      html,
    }),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`mail api responded ${res.status}: ${detail.slice(0, 200)}`);
  }
  return true;
}

// ---- minimal SMTP client ----------------------------------------------------------
// Supports implicit TLS (port 465) and STARTTLS (587/25). AUTH LOGIN only,
// which every mainstream provider supports.

function smtpConfig() {
  return {
    host: env('LMS_SMTP_HOST'),
    port: Number(env('LMS_SMTP_PORT') || 587),
    user: env('LMS_SMTP_USER'),
    pass: env('LMS_SMTP_PASS'),
    from: envelopeAddress(env('LMS_MAIL_FROM') || env('LMS_SMTP_USER')),
    tls: env('LMS_SMTP_TLS', 'auto').toLowerCase() !== 'off',
    rejectUnauthorized: env('LMS_SMTP_INSECURE') !== '1',
  };
}

function smtpConnect(config) {
  return new Promise((resolve, reject) => {
    const onError = (err) => reject(new Error(`smtp connect failed: ${err.message}`));
    const socket = config.port === 465
      ? tls.connect({ host: config.host, port: config.port, rejectUnauthorized: config.rejectUnauthorized }, () => resolve(socket))
      : net.connect({ host: config.host, port: config.port }, () => resolve(socket));
    socket.once('error', onError);
  });
}

function readReply(socket, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    let buffer = '';
    const timer = setTimeout(() => {
      socket.removeListener('data', onData);
      reject(new Error('smtp reply timed out'));
    }, timeoutMs);
    function onData(chunk) {
      buffer += chunk.toString('utf8');
      // A reply is "<code> text\r\n"; continuation lines are "<code>-<text>\r\n".
      const lines = buffer.split(/\r?\n/).filter((l) => l.length);
      const last = lines[lines.length - 1];
      if (!last || !/^\d{3} /.test(last)) return;
      clearTimeout(timer);
      socket.removeListener('data', onData);
      const code = Number(last.slice(0, 3));
      resolve({ code, text: buffer });
    }
    socket.on('data', onData);
  });
}

function smtpCommand(socket, command, expect) {
  return new Promise((resolve, reject) => {
    socket.write(command + '\r\n');
    readReply(socket).then((reply) => {
      if (expect && !expect.includes(reply.code)) {
        reject(new Error(`smtp "${command.split(' ')[0]}" got ${reply.code}: ${reply.text.trim().slice(0, 200)}`));
      } else resolve(reply);
    }, reject);
  });
}

async function sendViaSmtp(message) {
  const config = smtpConfig();
  let socket = await smtpConnect(config);
  const encoder = new TextEncoder();
  const write = (s) => socket.write(encoder.encode(s));
  const expectGreeting = async () => {
    const greeting = await readReply(socket);
    if (greeting.code !== 220) throw new Error(`smtp greeting ${greeting.code}`);
  };
  const starttls = async () => {
    if (!config.tls || config.port === 465) return;
    await smtpCommand(socket, 'STARTTLS', [220]);
    socket = await new Promise((resolve, reject) => {
      const secure = tls.connect(
        { socket, servername: config.host, rejectUnauthorized: config.rejectUnauthorized },
        () => resolve(secure),
      );
      secure.once('error', reject);
    });
    await smtpCommand(socket, 'EHLO ' + config.host, [250]);
  };

  try {
    await expectGreeting();
    await smtpCommand(socket, `EHLO ${config.host}`, [250]);
    await starttls();
    if (config.user) {
      await smtpCommand(socket, 'AUTH LOGIN', [334]);
      await smtpCommand(socket, Buffer.from(config.user).toString('base64'), [334]);
      await smtpCommand(socket, Buffer.from(config.pass).toString('base64'), [235]);
    }
    await smtpCommand(socket, `MAIL FROM:<${config.from}>`, [250]);
    await smtpCommand(socket, `RCPT TO:<${safeHeaderValue(message.to)}>`, [250, 251]);
    write('DATA\r\n');
    const dataReply = await readReply(socket);
    if (dataReply.code !== 354) throw new Error(`smtp DATA got ${dataReply.code}`);

    // Dot-stuffing: any line starting with "." must gain another dot.
    const payload = [
      `From: ${fromAddress()}`,
      `To: ${safeHeaderValue(message.to)}`,
      `Subject: ${safeHeaderValue(message.subject)}`,
      `Date: ${new Date().toUTCString()}`,
      'MIME-Version: 1.0',
      'Content-Type: text/plain; charset=utf-8',
      '',
      message.text || '',
    ].join('\r\n').replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');

    write(payload + '\r\n.\r\n');
    const done = await readReply(socket);
    if (done.code !== 250) throw new Error(`smtp send got ${done.code}: ${done.text.trim().slice(0, 200)}`);
  } finally {
    try { socket.write('QUIT\r\n'); socket.end(); socket.destroy(); } catch { /* ignore */ }
  }
  return true;
}

// ---- public API ------------------------------------------------------------------

/**
 * Send one message. Never throws — returns a result object instead, because a
 * mail outage must not 500 the page that triggered it.
 */
export async function sendMail({ to, subject, text, html = '' }) {
  const message = { to: safeHeaderValue(to), subject: safeHeaderValue(subject), text: String(text || ''), html: String(html || '') };
  if (!message.to) return { ok: false, transport: mailTransport, error: 'no recipient' };
  if (mailTransport === 'off') return { ok: false, transport: 'off', error: 'mail is disabled (LMS_MAIL_MODE=off)' };

  try {
    if (mailTransport === 'api') {
      await sendViaApi(message);
    } else if (mailTransport === 'smtp') {
      await sendViaSmtp(message);
    } else {
      writeOutbox(message);
    }
    return { ok: true, transport: mailTransport };
  } catch (err) {
    // Never lose the message: fall back to the outbox so the link is recoverable.
    try { writeOutbox(message); } catch { /* ignore */ }
    console.warn(`[mail] send failed (${err.message}) — wrote a copy to the outbox instead`);
    return { ok: false, transport: mailTransport, error: err.message };
  }
}

export function absoluteUrl(pathname) {
  const base = publicBaseUrl();
  if (base) return `${base}${pathname}`;
  // No public URL is configured. The link is still completed against the
  // local origin: a path with no host in it is a link nobody can click, and
  // the person who asked for a password reset is the one who has to click it.
  const port = process.env.PORT || 3000;
  return `http://127.0.0.1:${port}${pathname}`;
}
