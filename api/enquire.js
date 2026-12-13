// Vercel serverless function: validates an enquiry, logs it, and emails it to the founder.
//
// Email delivery uses Resend (free tier: 3,000 emails a month, 100 a day). Set these in the Vercel
// project's Environment Variables (Settings → Environment Variables), never in the repository:
//   RESEND_API_KEY  the Resend API key
//   ENQUIRY_TO      the address that receives enquiries
//   ENQUIRY_FROM    optional; defaults to Resend's test sender, which can only send to the Resend
//                   account's own address. After verifying gozaika.in in Resend, use for example
//                   "Anapana <enquiries@gozaika.in>".
// Without RESEND_API_KEY and ENQUIRY_TO the enquiry is only logged (Vercel function logs).
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (b.company) return res.status(200).json({ ok: true }); // honeypot
  const clean = (v, n) => String(v ?? '').slice(0, n).trim();
  const e = { name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 40), from: clean(b.from, 40), trip: clean(b.trip, 40), guests: clean(b.guests, 6), when: clean(b.when, 160), message: clean(b.message, 4000), plan: clean(b.plan, 600), consent: b.consent === 'on' || b.consent === true };
  if (!e.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email) || !e.consent) return res.status(400).json({ ok: false, error: 'invalid' });
  const at = new Date().toISOString();
  console.log('ENQUIRY', JSON.stringify({ ...e, at }));

  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO;
  let mailed = false, mailStatus = 0; // mailStatus: Resend's HTTP status (401 = bad key, 403 = sender domain not verified)
  if (key && to) {
    const rows = [['Name', e.name], ['Email', e.email], ['Phone', e.phone], ['Travelling from', e.from], ['Trip', e.trip], ['Guests', e.guests], ['When', e.when], ['Plan from Build your trip', e.plan], ['Message', e.message], ['Received', at]].filter(([, v]) => v);
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const html = `<table cellpadding="6" style="font:14px/1.5 sans-serif;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top">${k}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table>`;
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: process.env.ENQUIRY_FROM || 'Anapana enquiries <onboarding@resend.dev>', to: to.split(',').map((s) => s.trim()), reply_to: e.email, subject: `Enquiry: ${e.trip || 'general'} · ${e.name}`, html, text }),
      });
      mailed = r.ok; mailStatus = r.status;
      if (!r.ok) { const t = (await r.text()).slice(0, 300); console.error('ENQUIRY EMAIL FAILED', r.status, t); }
    } catch (err) {
      console.error('ENQUIRY EMAIL FAILED', String(err).slice(0, 300));
    }
  }
  // The guest always gets a success reply once the enquiry is valid and logged; delivery problems show in the logs.
  return res.status(200).json({ ok: true, mailed, mailStatus });
}
