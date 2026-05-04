// Lightweight WhatsApp adapter.
// Strategy 1 (preferred): Twilio WhatsApp API
// Strategy 2 (fallback): build a wa.me click-to-send URL
//
// No external SDK — we hit the Twilio REST endpoint with built-in fetch.

function formatBody(e) {
  return [
    `*New Enquiry — JP Motors*`,
    ``,
    `*Name:* ${e.name}`,
    `*Phone:* ${e.phone}`,
    `*Email:* ${e.email}`,
    e.interest ? `*Interest:* ${e.interest}` : null,
    e.bike     ? `*Model:* ${e.bike}`        : null,
    e.message  ? `\n*Message:*\n${e.message}` : null,
    ``,
    `_Submitted ${new Date().toISOString()}_`,
  ].filter(Boolean).join('\n');
}

export function buildFallbackLink(enquiry) {
  const number = (process.env.WA_FALLBACK_NUMBER || '').replace(/\D/g, '');
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(formatBody(enquiry))}`;
}

export async function sendWhatsApp(enquiry) {
  const sid     = process.env.TWILIO_ACCOUNT_SID;
  const token   = process.env.TWILIO_AUTH_TOKEN;
  const from    = process.env.TWILIO_FROM;
  const to      = process.env.WHATSAPP_TO;

  if (!sid || !token || !from || !to) {
    return {
      status: 'fallback',
      sid: null,
      fallbackUrl: buildFallbackLink(enquiry),
      reason: 'Twilio credentials not configured — using wa.me fallback link.',
    };
  }

  try {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`;
    const auth = Buffer.from(`${sid}:${token}`).toString('base64');
    const body = new URLSearchParams({
      From: from,
      To:   to,
      Body: formatBody(enquiry),
    });

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization:  `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return {
        status: 'failed',
        sid: null,
        fallbackUrl: buildFallbackLink(enquiry),
        reason: data.message || `Twilio API ${res.status}`,
      };
    }

    return {
      status: 'sent',
      sid: data.sid || null,
      fallbackUrl: null,
      reason: null,
    };
  } catch (err) {
    return {
      status: 'failed',
      sid: null,
      fallbackUrl: buildFallbackLink(enquiry),
      reason: err.message,
    };
  }
}
