// PayPal integration for CertForge LMS.
// Zero npm dependencies: uses native Node.js fetch and crypto.
// Supports PayPal Smart Buttons, REST API v2 Orders & Capture, and Webhooks.

import crypto from 'node:crypto';

export const paypalClientId = process.env.PAYPAL_CLIENT_ID || '';
export const paypalClientSecret = process.env.PAYPAL_CLIENT_SECRET || '';
export const paypalWebhookId = process.env.PAYPAL_WEBHOOK_ID || '';
export const paypalMode = (process.env.PAYPAL_MODE || 'sandbox').toLowerCase();
export const isPayPalEnabled = Boolean(paypalClientId);

let tokenCache = {
  token: null,
  expiresAt: 0,
};

export function getPayPalBaseUrl() {
  return paypalMode === 'live' || paypalMode === 'production'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';
}

// Convert order currency and amount to PayPal-supported values.
// PayPal has restricted domestic INR operations, so INR is converted to USD equivalent.
export function normalizePayPalAmount(amountMinor, currency) {
  const code = String(currency || 'USD').toUpperCase();
  if (code === 'INR') {
    const rate = Number(process.env.INR_TO_USD_RATE) || 84.0;
    const usd = Math.max(1.0, Math.round((amountMinor / 100 / rate) * 100) / 100);
    return {
      currency: 'USD',
      value: usd.toFixed(2),
      originalCurrency: 'INR',
      originalAmount: (amountMinor / 100).toFixed(2),
      converted: true,
    };
  }
  return {
    currency: code,
    value: (amountMinor / 100).toFixed(2),
    converted: false,
  };
}

// Obtain an OAuth2 client_credentials bearer token from PayPal.
export async function getPayPalAccessToken() {
  if (!paypalClientId || !paypalClientSecret) {
    throw new Error('PAYPAL_CLIENT_ID and PAYPAL_CLIENT_SECRET must be configured.');
  }

  const now = Date.now();
  if (tokenCache.token && now < tokenCache.expiresAt) {
    return tokenCache.token;
  }

  const auth = Buffer.from(`${paypalClientId}:${paypalClientSecret}`).toString('base64');
  const res = await fetch(`${getPayPalBaseUrl()}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      'authorization': `Basic ${auth}`,
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal authentication failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const token = data.access_token;
  const expiresIn = Number(data.expires_in) || 3600;
  tokenCache = {
    token,
    expiresAt: now + (expiresIn - 60) * 1000,
  };
  return token;
}

// Create an order on PayPal via v2/checkout/orders.
export async function createPayPalOrder(order) {
  const token = await getPayPalAccessToken();
  const pricing = normalizePayPalAmount(order.amount_minor, order.currency);

  const payload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: `certforge_${order.id}`,
        custom_id: String(order.id),
        description: `CertForge ${order.plan}${order.exam_id ? ` (${order.exam_id})` : ''} - Order #${order.id}`,
        amount: {
          currency_code: pricing.currency,
          value: pricing.value,
        },
      },
    ],
    application_context: {
      brand_name: 'CertForge LMS',
      shipping_preference: 'NO_SHIPPING',
      user_action: 'PAY_NOW',
    },
  };

  const res = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      'authorization': `Bearer ${token}`,
      'content-type': 'application/json',
      'prefer': 'return=representation',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal create order failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  return {
    paypalOrderId: data.id,
    status: data.status,
    currency: pricing.currency,
    value: pricing.value,
  };
}

// Capture payment for an approved PayPal order via v2/checkout/orders/{id}/capture.
export async function capturePayPalOrder(paypalOrderId) {
  const token = await getPayPalAccessToken();

  const res = await fetch(`${getPayPalBaseUrl()}/v2/checkout/orders/${encodeURIComponent(paypalOrderId)}/capture`, {
    method: 'POST',
    headers: {
      'authorization': `Bearer ${token}`,
      'content-type': 'application/json',
      'prefer': 'return=representation',
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`PayPal capture order failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  const capture = data?.purchase_units?.[0]?.payments?.captures?.[0];
  const captureId = capture?.id || data?.id;
  const status = data.status; // 'COMPLETED'
  const customId = data?.purchase_units?.[0]?.custom_id || null;

  return {
    status,
    captureId,
    orderId: customId ? Number(customId) : null,
    raw: data,
  };
}

// Verify incoming webhook signature from PayPal.
export async function verifyPayPalWebhook(req, rawBuffer) {
  if (!paypalWebhookId) {
    // If webhook ID is not yet configured, return advisory false or allow dev mode
    return { verified: false, reason: 'PAYPAL_WEBHOOK_ID not set' };
  }

  const token = await getPayPalAccessToken();
  const headers = req.headers;

  const body = {
    auth_algo: headers['paypal-auth-algo'],
    cert_url: headers['paypal-cert-url'],
    transmission_id: headers['paypal-transmission-id'],
    transmission_sig: headers['paypal-transmission-sig'],
    transmission_time: headers['paypal-transmission-time'],
    webhook_id: paypalWebhookId,
    webhook_event: JSON.parse(rawBuffer.toString('utf8')),
  };

  const res = await fetch(`${getPayPalBaseUrl()}/v1/notifications/verify-webhook-signature`, {
    method: 'POST',
    headers: {
      'authorization': `Bearer ${token}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) return { verified: false, reason: `Verification endpoint returned ${res.status}` };

  const result = await res.json();
  return {
    verified: result.verification_status === 'SUCCESS',
    status: result.verification_status,
  };
}
