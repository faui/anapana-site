// Vercel serverless function: validates an enquiry and logs it.
// Email or CRM delivery is not configured yet: set it up (for example with an email API key in the project's
// environment variables) before launch. Until then enquiries appear only in the Vercel function logs.
export default async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ ok: false }); }
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (b.company) return res.status(200).json({ ok: true }); // honeypot
  const clean = (v, n) => String(v ?? '').slice(0, n).trim();
  const e = { name: clean(b.name, 120), email: clean(b.email, 160), phone: clean(b.phone, 40), from: clean(b.from, 40), trip: clean(b.trip, 40), guests: clean(b.guests, 6), when: clean(b.when, 160), message: clean(b.message, 4000), plan: clean(b.plan, 600), consent: b.consent === 'on' || b.consent === true };
  if (!e.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email) || !e.consent) return res.status(400).json({ ok: false, error: 'invalid' });
  console.log('ENQUIRY', JSON.stringify({ ...e, at: new Date().toISOString() }));
  return res.status(200).json({ ok: true });
}
