// Vercel serverless function: receives the website enquiry form and emails it to AlgoWise.
// Setup (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY  - API key from https://resend.com (free plan is enough to start)
//   MAIL_TO         - where enquiries go (default: info@algowisetech.com)
//   MAIL_FROM       - verified sender, e.g. "AlgoWise Website <noreply@algowisetech.com>"
//                     (verify the domain algowisetech.com in Resend first; until then Resend only
//                      allows its test sender onboarding@resend.dev, delivering to your own Resend login email)
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hits = new Map(); // simple per-instance rate limit

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  try {
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter(t => now - t < 10 * 60 * 1000);
    if (recent.length >= 5) return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' });
    recent.push(now); hits.set(ip, recent);

    let b = req.body;
    if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    b = b || {};
    const name = String(b.name || '').trim().slice(0, 120);
    const email = String(b.email || '').trim().slice(0, 160);
    const phone = String(b.phone || '').trim().slice(0, 30);
    const service = String(b.service || '').trim().slice(0, 120);
    const size = String(b.size || '').trim().slice(0, 80);
    const message = String(b.message || '').trim().slice(0, 4000);

    if (name.length < 2) return res.status(400).json({ ok: false, error: 'Name is required' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ ok: false, error: 'Valid email is required' });
    if (!/^\+\d{7,15}$/.test(phone)) return res.status(400).json({ ok: false, error: 'Valid phone number is required' });
    if (message.length < 10) return res.status(400).json({ ok: false, error: 'Message is too short' });

    const key = process.env.RESEND_API_KEY;
    if (!key) return res.status(500).json({ ok: false, error: 'Email service is not configured' });

    const subject = `Website enquiry: ${service || 'General'} - ${name}`;
    const text = `New enquiry from the AlgoWise website\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nBusiness size: ${size}\n\nDetails:\n${message}\n`;
    const html = `<h2>New enquiry from the AlgoWise website</h2><table cellpadding="6"><tr><td><b>Name</b></td><td>${esc(name)}</td></tr><tr><td><b>Phone</b></td><td>${esc(phone)}</td></tr><tr><td><b>Email</b></td><td>${esc(email)}</td></tr><tr><td><b>Service</b></td><td>${esc(service)}</td></tr><tr><td><b>Business size</b></td><td>${esc(size)}</td></tr></table><p style="white-space:pre-wrap">${esc(message)}</p>`;

    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.MAIL_FROM || 'AlgoWise Website <onboarding@resend.dev>',
        to: [process.env.MAIL_TO || 'info@algowisetech.com'],
        reply_to: email,
        subject, text, html
      })
    });
    if (!r.ok) {
      const detail = await r.text().catch(() => '');
      console.error('Resend error', r.status, detail);
      return res.status(502).json({ ok: false, error: 'Could not send email' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
};
