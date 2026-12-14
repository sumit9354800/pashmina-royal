import { NextResponse } from 'next/server';

/* Receives enquiries and newsletter sign-ups. Emails them via Resend when RESEND_API_KEY and ENQUIRY_TO are set. */
const hits = new Map<string, number[]>();
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const clean = (v: unknown, max = 2000) => String(v ?? '').replace(/[\u0000-\u0008\u000B-\u001F]/g, '').trim().slice(0, max);

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
  const now = Date.now(), recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 8) return NextResponse.json({ error: 'Too many enquiries — please try again shortly.' }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }
  if (clean(body.website)) return NextResponse.json({ ok: true, emailed: false }); // honeypot

  let subject: string, lines: [string, string][];
  if (body.type === 'newsletter') {
    const email = clean(body.Email ?? body.email, 200);
    if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: 'Please enter a valid email.' }, { status: 400 });
    subject = 'Newsletter sign-up'; lines = [['Email', email]];
  } else {
    const f = (k: string, m = 300) => clean(body[k], m);
    if (!f('Name') || !f('Phone') || !f('Country') || !f('Enquiry')) return NextResponse.json({ error: 'Please fill in your name, phone, country and enquiry type.' }, { status: 400 });
    if (f('Email') && !/^\S+@\S+\.\S+$/.test(f('Email'))) return NextResponse.json({ error: 'Please check your email address.' }, { status: 400 });
    const items = Array.isArray(body.items) ? (body.items as unknown[]).slice(0, 50).map((x) => clean(x, 200)).filter(Boolean) : [];
    subject = `Enquiry: ${f('Enquiry')} — ${f('Name')} (${f('Country')})`;
    lines = [['Name', f('Name')], ['Company', f('Company')], ['Phone', f('Phone')], ['Email', f('Email')], ['Country', f('Country')], ['Enquiry', f('Enquiry')], ['Quantity', f('Quantity')], ['Pieces', items.join('; ')], ['Message', f('Message', 3000)]];
    lines = lines.filter(([, v]) => v);
  }

  const key = process.env.RESEND_API_KEY, to = process.env.ENQUIRY_TO;
  if (!key || !to) { console.log('[enquiry]', subject, Object.fromEntries(lines)); return NextResponse.json({ ok: true, emailed: false }); }
  const html = `<h2 style="font-family:Georgia,serif;color:#0F1E33">${esc(subject)}</h2><table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${lines.map(([k, v]) => `<tr><td style="color:#5E6878;border-bottom:1px solid #E2E6EC">${esc(k)}</td><td style="border-bottom:1px solid #E2E6EC">${esc(v)}</td></tr>`).join('')}</table>`;
  const replyTo = lines.find(([k]) => k === 'Email')?.[1];
  try {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.ENQUIRY_FROM || 'Pashmina Royal <onboarding@resend.dev>', to: to.split(',').map((s) => s.trim()), subject, html, ...(replyTo ? { reply_to: replyTo } : {}) }) });
    if (!r.ok) { console.error('[enquiry] email failed', r.status, await r.text()); return NextResponse.json({ ok: true, emailed: false }); }
    return NextResponse.json({ ok: true, emailed: true });
  } catch (e) { console.error('[enquiry] email error', e); return NextResponse.json({ ok: true, emailed: false }); }
}
