// Gets one reported reply from the Private Friend app on Android and emails it to us.
// Nothing is saved or logged here. The key is RESEND_API_KEY in Vercel's settings, never in this file.
const MOST = { reply: 2000, why: 500 };

const clean = (value, most) => (typeof value === 'string' ? value.trim().slice(0, most) : '');

module.exports = async (request, response) => {
  if (request.method !== 'POST') return response.status(405).json({ ok: false });
  if (Number(request.headers['content-length'] || 0) > 20000) return response.status(413).json({ ok: false });
  let body;
  try {
    body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
  } catch {
    return response.status(400).json({ ok: false });
  }
  const reply = clean(body?.reply, MOST.reply);
  if (body?.app !== 'private-friend' || !reply) return response.status(400).json({ ok: false });
  if (!process.env.RESEND_API_KEY) return response.status(503).json({ ok: false });

  try {
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.REPORT_FROM || 'Private Friend <reports@getvibedancer.com>',
        to: ['info@aayhtech.com'],
        subject: 'Private Friend: bad reply',
        text: `The reply:\n${reply}\n\nWhat was wrong with it:\n${clean(body.why, MOST.why) || '(nothing written)'}\n`,
      }),
    });
    return response.status(sent.ok ? 200 : 502).json({ ok: sent.ok });
  } catch {
    return response.status(502).json({ ok: false });
  }
};
