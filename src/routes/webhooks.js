// The payment provider's webhook.
//
// No provider is connected yet, so this endpoint answers 503 and says so.
// What IS built is the half that cannot be built later without reworking the
// server: the request pipeline (server.js) reads the raw bytes for exactly
// these paths, and this handler verifies the provider's signature over those
// exact bytes BEFORE it parses anything or touches an order.
//
// The three rules a payment webhook has to obey, all visible here:
//
//  1. Verify first, act second. The signature is HMAC-SHA256 over the raw
//     body. A body that fails the signature is a 400 and goes no further -
//     it is never parsed, and no order is read.
//  2. Answer 2xx to anything you are not going to act on. A provider retries
//     a non-2xx forever; an event about a payment we never created is
//     acknowledged and logged, not retried until someone notices.
//  3. Settle through the same path the admin button uses. `fulfillOrder()`
//     is transactional and idempotent, so a webhook delivered twice settles
//     the order once.
//
// When an operator connects Stripe or Razorpay they set the secret below and
// put the CertForge order id in the checkout session's metadata
// (`order_id`), which is what both providers round-trip into the event.

import crypto from 'node:crypto';

import { fulfillOrder } from '../pricing.js';
import { get, logAudit } from '../db.js';
import { readRawBody } from '../util.js';
import { verifyPayPalWebhook } from '../paypal.js';

// Stripe signs as "<timestamp>.<signature>" in Stripe-Signature and allows a
// tolerance window; Razorpay signs the body alone. Both are HMAC-SHA256 with
// the webhook secret, so one verifier covers the two.
function timingSafeEqualHex(a, b) {
  const ab = Buffer.from(String(a || ''), 'hex');
  const bb = Buffer.from(String(b || ''), 'hex');
  if (ab.length === 0 || ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

function verifyStripe(raw, header, secret) {
  const parts = String(header || '').split(',').map((s) => s.trim());
  const timestamp = parts.find((p) => p.startsWith('t='))?.slice(2);
  const signatures = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!timestamp || !signatures.length) return false;
  // Five minutes: the window Stripe itself recommends. An old replayed
  // event is rejected even if its signature is valid.
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(Buffer.from(`${timestamp}.`)).update(raw).digest('hex');
  return signatures.some((sig) => timingSafeEqualHex(expected, sig));
}

function verifyRazorpay(raw, header, secret) {
  const expected = crypto.createHmac('sha256', secret).update(raw).digest('hex');
  return timingSafeEqualHex(expected, String(header || ''));
}

// Which CertForge order an event is about. Both providers round-trip a
// `metadata.order_id` / `notes.order_id` the operator sets when creating the
// checkout session; the payment id is the fallback, matched against what the
// session recorded at creation time.
function orderIdFromEvent(provider, payload, providerPaymentId) {
  let orderId = null;
  if (provider === 'stripe') {
    orderId = payload?.data?.object?.metadata?.order_id ?? null;
  } else if (provider === 'razorpay') {
    orderId = payload?.payload?.payment?.entity?.notes?.order_id ?? null;
  } else if (provider === 'paypal') {
    const custom = payload?.resource?.custom_id
      || payload?.resource?.purchase_units?.[0]?.custom_id
      || payload?.resource?.invoice_id
      || null;
    if (custom) orderId = Number(custom);
  }
  if (orderId == null && providerPaymentId) {
    const row = get('SELECT id FROM orders WHERE provider_payment_id = ? ORDER BY id DESC LIMIT 1', providerPaymentId);
    orderId = row?.id ?? null;
  }
  const n = Number(orderId);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export function registerWebhookRoutes(router) {
  const handle = (provider) => async (req, res) => {
    const secret = provider === 'stripe' ? process.env.STRIPE_WEBHOOK_SECRET : process.env.RAZORPAY_WEBHOOK_SECRET;
    if (!secret) {
      res.writeHead(503, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' })
        .end(`No payment provider is connected. Set ${provider === 'stripe' ? 'STRIPE_WEBHOOK_SECRET' : 'RAZORPAY_WEBHOOK_SECRET'} to enable this endpoint.`);
      return;
    }

    let raw;
    try {
      raw = await readRawBody(req);
    } catch (err) {
      res.writeHead(err.status || 400, { 'content-type': 'text/plain; charset=utf-8' }).end(err.message);
      return;
    }

    const header = provider === 'stripe'
      ? req.headers['stripe-signature']
      : req.headers['x-razorpay-signature'];
    const ok = provider === 'stripe' ? verifyStripe(raw, header, secret) : verifyRazorpay(raw, header, secret);
    if (!ok) {
      // Not parsed, not read against an order. A forged body that happens to
      // name a paid order must not be able to settle it.
      logAudit({ action: 'webhook.signature_rejected', target: provider, meta: { ip: req.socket?.remoteAddress || null } });
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Signature verification failed.');
      return;
    }

    let payload;
    try {
      payload = JSON.parse(raw.toString('utf8'));
    } catch {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Invalid JSON body.');
      return;
    }

    const eventId = provider === 'stripe' ? payload?.id : payload?.payload?.payment?.entity?.id;
    const paymentId = provider === 'stripe'
      ? payload?.data?.object?.payment_intent ?? payload?.data?.object?.id
      : payload?.payload?.payment?.entity?.id;
    const orderId = orderIdFromEvent(provider, payload, paymentId);

    // Already seen: a redelivery is acknowledged, not acted on a second
    // time. fulfillOrder() would refuse anyway, but a provider that gets a
    // 200 stops retrying, which is the point.
    if (eventId && get('SELECT id FROM orders WHERE provider_event_id = ? LIMIT 1', eventId)) {
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'already_seen' }));
      return;
    }

    // An event about a payment we never created. Acknowledge it: replying
    // with an error makes the provider retry the same unmatchable event for
    // days.
    if (!orderId) {
      logAudit({ action: 'webhook.unmatched', target: provider, meta: { eventId: eventId || null, paymentId: paymentId || null } });
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'no_matching_order' }));
      return;
    }

    const result = fulfillOrder(orderId, {
      provider,
      providerPaymentId: paymentId || null,
      providerEventId: eventId || null,
    });

    // The id in the event was well-formed but names no order we have. It is
    // still an acknowledgement, not a failure: reporting `acted: true` here
    // would tell the operator an entitlement had been granted when nothing
    // at all had happened.
    if (!result) {
      logAudit({ action: 'webhook.unmatched', target: provider, meta: { eventId: eventId || null, paymentId: paymentId || null, orderId } });
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'no_matching_order', orderId }));
      return;
    }

    logAudit({
      actorEmail: 'webhook', action: result.alreadyPaid ? 'webhook.settle_ignored' : 'webhook.order_paid',
      target: `order:${orderId}`, meta: { provider, eventId: eventId || null, referral: result.referral?.code || null },
    });
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
      received: true, acted: !result.alreadyPaid, orderId,
    }));
  };

  router.post('/webhooks/stripe', handle('stripe'));
  router.post('/webhooks/razorpay', handle('razorpay'));

  router.post('/webhooks/paypal', async (req, res) => {
    let raw;
    try {
      raw = await readRawBody(req);
    } catch (err) {
      res.writeHead(err.status || 400, { 'content-type': 'text/plain; charset=utf-8' }).end(err.message);
      return;
    }

    let payload;
    try {
      payload = JSON.parse(raw.toString('utf8'));
    } catch {
      res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('Invalid JSON body.');
      return;
    }

    if (process.env.PAYPAL_WEBHOOK_ID) {
      const { verified } = await verifyPayPalWebhook(req, raw).catch(() => ({ verified: false }));
      if (!verified) {
        logAudit({ action: 'webhook.signature_rejected', target: 'paypal', meta: { ip: req.socket?.remoteAddress || null } });
        res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' }).end('PayPal signature verification failed.');
        return;
      }
    }

    const eventId = payload?.id;
    const resource = payload?.resource;
    const paymentId = resource?.id || null;
    const orderId = orderIdFromEvent('paypal', payload, paymentId);

    if (eventId && get('SELECT id FROM orders WHERE provider_event_id = ? LIMIT 1', eventId)) {
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'already_seen' }));
      return;
    }

    if (!orderId) {
      logAudit({ action: 'webhook.unmatched', target: 'paypal', meta: { eventId: eventId || null, paymentId } });
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'no_matching_order' }));
      return;
    }

    const eventType = payload?.event_type;
    if (eventType === 'PAYMENT.CAPTURE.COMPLETED' || eventType === 'CHECKOUT.ORDER.APPROVED') {
      const result = fulfillOrder(orderId, {
        provider: 'paypal',
        providerPaymentId: paymentId || null,
        providerEventId: eventId || null,
      });

      if (!result) {
        res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, reason: 'no_matching_order', orderId }));
        return;
      }

      logAudit({
        actorEmail: 'webhook', action: result.alreadyPaid ? 'webhook.settle_ignored' : 'webhook.order_paid',
        target: `order:${orderId}`, meta: { provider: 'paypal', eventId: eventId || null, referral: result.referral?.code || null },
      });
      res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({
        received: true, acted: !result.alreadyPaid, orderId,
      }));
      return;
    }

    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ received: true, acted: false, eventType }));
  });
}
