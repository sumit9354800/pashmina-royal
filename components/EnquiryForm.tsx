'use client';
import { useState } from 'react';
import { COUNTRIES, PRODUCTS, STYLES } from '@/lib/data';
import { SITE, waLink } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

const TYPES = ['Personal purchase', 'Wedding / festive gifting', 'Corporate gifting', 'Boutique / store supply', 'Wholesale / distribution', 'Export order', 'Private label', 'Other'];
export const itemLine = (i: { product: string; style: string; qty: number; shade?: string }) => { const p = PRODUCTS.find((x) => x.slug === i.product), s = STYLES.find((x) => x.key === i.style); return `${p?.name} ${s?.name.toLowerCase()} (${s?.size})${i.shade ? ` in ${i.shade}` : ''} × ${i.qty}`; };

export default function EnquiryForm({ preset = '' }: { preset?: string }) {
  const { items, clear } = useEnquiry();
  const [busy, setBusy] = useState(false), [err, setErr] = useState(''), [done, setDone] = useState<{ text: string; emailed: boolean } | null>(null);
  if (done) {
    const wa = waLink(done.text);
    return (
      <div className="ok" role="status">
        <p className="eye" style={{ marginBottom: 12 }}>Thank you</p>
        <h3 style={{ color: 'var(--navy)' }}>{done.emailed ? 'Your enquiry has been sent' : 'Your enquiry is ready'}</h3>
        <p className="mut">{done.emailed ? 'Our team will reply with availability and pricing, usually within one working day.' : 'Send it to our team using one of the options below.'}</p>
        <pre>{done.text}</pre>
        <div className="btns">
          {wa && <a className="btn" href={wa} rel="noopener">{done.emailed ? 'Also send on WhatsApp' : 'Send on WhatsApp'}</a>}
          {!done.emailed && SITE.email && <a className="btn o" href={`mailto:${SITE.email}?subject=${encodeURIComponent('Pashmina enquiry')}&body=${encodeURIComponent(done.text)}`}>Send by email</a>}
          <button className="btn o" onClick={async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText(done.text); b.textContent = 'Copied'; } catch { b.textContent = 'Select the text above'; } }}>Copy</button>
        </div>
      </div>
    );
  }
  return (
    <form className="form" noValidate onSubmit={async (e) => {
      e.preventDefault(); const f = e.currentTarget; setErr('');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      const data = Object.fromEntries(new FormData(f).entries()) as Record<string, string>;
      const payload = { type: 'enquiry', ...data, items: items.filter((i) => PRODUCTS.some((p) => p.slug === i.product)).map(itemLine) };
      const lines = Object.entries(data).filter(([k, v]) => v && k !== 'website').map(([k, v]) => `${k}: ${v}`);
      const its = items.filter((i) => PRODUCTS.some((p) => p.slug === i.product)); if (its.length) lines.push('Pieces: ' + its.map(itemLine).join('; '));
      const text = 'Enquiry — Pashmina Royal website\n' + lines.join('\n');
      setBusy(true);
      let emailed = false;
      try { const r = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }); const j = await r.json().catch(() => ({})); if (r.status === 400) { setErr(j.error || 'Please check the form.'); setBusy(false); return; } emailed = !!j.emailed; } catch {}
      setBusy(false); setDone({ text, emailed }); if (emailed) clear(); f.reset();
    }}>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="f"><label htmlFor="e1">Name *</label><input id="e1" name="Name" required autoComplete="name" /></div>
      <div className="f"><label htmlFor="e2">Company / store</label><input id="e2" name="Company" autoComplete="organization" /></div>
      <div className="f"><label htmlFor="e3">Phone / WhatsApp *</label><input id="e3" name="Phone" type="tel" inputMode="tel" required autoComplete="tel" /></div>
      <div className="f"><label htmlFor="e4">Email</label><input id="e4" name="Email" type="email" autoComplete="email" /></div>
      <div className="f"><label htmlFor="e5">Country *</label><select id="e5" name="Country" required defaultValue=""><option value="">Select</option>{['India', ...COUNTRIES.map((c) => c[1]), 'Other'].map((c) => <option key={c}>{c}</option>)}</select></div>
      <div className="f"><label htmlFor="e6">Enquiry *</label><select id="e6" name="Enquiry" required defaultValue={preset}><option value="">Select</option>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="f full"><label htmlFor="e7">Quantity</label><select id="e7" name="Quantity" defaultValue="1 – 5 pieces">{['1 – 5 pieces', '6 – 50 pieces', '51 – 200 pieces', '200+ pieces'].map((x) => <option key={x}>{x}</option>)}</select></div>
      <div className="f full"><label htmlFor="e8">Message</label><textarea id="e8" name="Message" placeholder="Colours, delivery city or port, timeline" /></div>
      {err && <p className="err full">{err}</p>}
      <div className="full"><button className="btn" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button></div>
    </form>
  );
}
