// Email validation: syntax, disposable email detection, typo correction, and DNS MX verification.
// Zero external dependencies — built on native Node.js APIs (node:dns/promises).

import dns from 'node:dns/promises';

// RFC 5322 compliant regex for practical email validation
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Common typos on popular email domains
const COMMON_TYPOS = {
  'gmai.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gname.com': 'gmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'hotmali.com': 'hotmail.com',
  'hotamil.com': 'hotmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'yaho.co': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outloo.com': 'outlook.com',
  'outlock.com': 'outlook.com',
  'iclud.com': 'icloud.com',
  'icoud.com': 'icloud.com',
  'prtonmail.com': 'protonmail.com',
  'prton.me': 'proton.me',
};

// Known temporary and disposable email providers
const DISPOSABLE_DOMAINS = new Set([
  '10minutemail.com',
  '10minutemail.net',
  '10minutemail.org',
  '10minutemail.co.uk',
  '10minutemail.co.za',
  '20minutemail.com',
  'airmail.news',
  'anonaddy.com',
  'anonaddy.me',
  'binkmail.com',
  'bobmail.info',
  'burnermail.io',
  'chacuo.net',
  'crazymailing.com',
  'curryworld.de',
  'dayrep.com',
  'deadaddress.com',
  'dispostable.com',
  'discard.email',
  'discardmail.com',
  'discardmail.de',
  'dropmail.me',
  'emailondeck.com',
  'emailondeck.net',
  'emailsensei.com',
  'fakemailgenerator.com',
  'fakeinbox.com',
  'filzmail.com',
  'fleckens.hu',
  'getairmail.com',
  'getnada.com',
  'generator.email',
  'grr.la',
  'guerrillamail.biz',
  'guerrillamail.com',
  'guerrillamail.de',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamailblock.com',
  'harakirimail.com',
  'inboxbear.com',
  'inboxkitten.com',
  'incognitomail.org',
  'jetable.org',
  'kasmail.com',
  'maildrop.cc',
  'mailcatch.com',
  'mailinator.com',
  'mailinator.net',
  'mailinator2.com',
  'mailin8r.com',
  'mailnesia.com',
  'mailsac.com',
  'meltmail.com',
  'mohmal.com',
  'mytrashmail.com',
  'mytemp.email',
  'nada.ltd',
  'nada.email',
  'noclickemail.com',
  'nonspam.eu',
  'oneoffmail.com',
  'owlpic.com',
  'pokemail.net',
  'sharklasers.com',
  'spambog.com',
  'spambog.de',
  'spambog.ru',
  'spamex.com',
  'spamfree24.org',
  'spamgourmet.com',
  'spaml.com',
  'spamspot.com',
  'superrito.com',
  'suremail.info',
  'tafmail.com',
  'teleworm.us',
  'temp-mail.org',
  'temp-mail.ru',
  'tempail.com',
  'tempinbox.com',
  'tempmail.com',
  'tempmail.net',
  'tempmail.us',
  'tempmailaddress.com',
  'tempmailo.com',
  'throwawaymail.com',
  'trashmail.com',
  'trashmail.de',
  'trashmail.net',
  'trashmail.org',
  'trashymail.com',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
  'zippymail.info',
]);

// RFC 2606 reserved domains for local testing & documentation
const TEST_DOMAINS = new Set([
  'example.com',
  'example.org',
  'example.net',
]);

function isTestDomain(domain) {
  if (TEST_DOMAINS.has(domain)) return true;
  return domain.endsWith('.test') || domain.endsWith('.example') || domain.endsWith('.invalid') || domain.endsWith('.localhost');
}

/**
 * Basic synchronous syntax check.
 */
export function isValidEmailFormat(email) {
  if (typeof email !== 'string') return false;
  const s = email.trim();
  if (s.length < 5 || s.length > 254) return false;
  const at = s.indexOf('@');
  if (at < 1 || at > 64) return false; // local part max 64 chars
  const domain = s.slice(at + 1);
  if (!domain || domain.indexOf('.') < 1 || domain.endsWith('.')) return false;
  if (s.includes('..')) return false; // no consecutive dots
  return EMAIL_REGEX.test(s);
}

/**
 * Checks if a domain is a known disposable/temporary email provider.
 */
export function isDisposableDomain(domain) {
  if (!domain) return false;
  const d = domain.trim().toLowerCase();
  if (DISPOSABLE_DOMAINS.has(d)) return true;
  // Also check top-level or parent domain (e.g. sub.mailinator.com)
  const parts = d.split('.');
  if (parts.length > 2) {
    const parent = parts.slice(-2).join('.');
    if (DISPOSABLE_DOMAINS.has(parent)) return true;
  }
  return false;
}

/**
 * Checks for common domain typos and suggests a correction.
 */
export function checkDomainTypo(domain) {
  if (!domain) return null;
  const d = domain.trim().toLowerCase();
  return COMMON_TYPOS[d] || null;
}

/**
 * Full asynchronous email legitimacy check.
 * Checks format, disposable blocklist, domain typos, and DNS MX/A records.
 *
 * @param {string} email
 * @returns {Promise<{ ok: boolean, error?: string, suggestion?: string, domain?: string }>}
 */
export async function validateEmailLegitimacy(email) {
  if (!email || typeof email !== 'string') {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const trimmed = email.trim().toLowerCase();
  if (!isValidEmailFormat(trimmed)) {
    return { ok: false, error: 'Please enter a valid email address (e.g. learner@example.com).' };
  }

  const atIndex = trimmed.lastIndexOf('@');
  const localPart = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex + 1);

  // 1. Check for common domain typos
  const suggestedDomain = checkDomainTypo(domain);
  if (suggestedDomain) {
    return {
      ok: false,
      error: `Did you mean ${localPart}@${suggestedDomain}? Please double-check your spelling.`,
      suggestion: `${localPart}@${suggestedDomain}`,
      domain,
    };
  }

  // 2. Check disposable email blocklist
  if (isDisposableDomain(domain)) {
    return {
      ok: false,
      error: 'Please use a permanent email address. Disposable and temporary inboxes are not supported.',
      domain,
    };
  }

  // 3. Skip DNS lookup for test/reserved domains (RFC 2606)
  if (isTestDomain(domain)) {
    return { ok: true, domain };
  }

  // 4. DNS MX / Mail Server Resolution with 1500ms timeout
  try {
    const mxLookup = dns.resolveMx(domain);
    const timeout = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('DNS_TIMEOUT')), 1500);
    });

    const mxRecords = await Promise.race([mxLookup, timeout]);

    if (Array.isArray(mxRecords) && mxRecords.length > 0) {
      // RFC 7505: "Null MX" record (priority 0, exchange ".") explicitly signals "this domain does not accept email"
      const isNullMx = mxRecords.some((r) => r.priority === 0 && (!r.exchange || r.exchange === '.' || r.exchange === ''));
      if (isNullMx && mxRecords.length === 1) {
        return {
          ok: false,
          error: `The domain "${domain}" does not accept incoming email.`,
          domain,
        };
      }
      return { ok: true, domain };
    }
  } catch (err) {
    // If DNS query timed out, fail-open to never block users due to network lag
    if (err.message === 'DNS_TIMEOUT') {
      return { ok: true, domain };
    }

    // Domain explicitly not found in DNS
    if (err.code === 'ENOTFOUND') {
      return {
        ok: false,
        error: `The email domain "${domain}" does not exist. Please check your spelling.`,
        domain,
      };
    }

    // If MX query returned ENODATA (domain exists, but no MX record),
    // check RFC 5321 fallback: MTAs fall back to A or AAAA records.
    if (err.code === 'ENODATA' || err.code === 'EREFUSED') {
      try {
        const aRecords = await dns.resolve(domain).catch(() => []);
        if (aRecords.length > 0) {
          return { ok: true, domain };
        }
      } catch {
        // Fall back below
      }
      return {
        ok: false,
        error: `The domain "${domain}" is not configured to receive email.`,
        domain,
      };
    }

    // On other network/DNS errors (e.g. SERVFAIL, EAI_AGAIN), fail-open
    return { ok: true, domain };
  }

  return { ok: true, domain };
}
