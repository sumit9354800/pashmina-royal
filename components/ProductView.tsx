'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CATS, COLOURS, STYLES, pimg, type Product } from '@/lib/data';
import { waLink } from '@/lib/site';
import { useEnquiry } from './EnquiryProvider';

export default function ProductView({ p }: { p: Product }) {
  const { add, toast } = useEnquiry();
  const styles = STYLES.filter((s) => p.styles.includes(s.key));
  const [t, setT] = useState(0), [v, setV] = useState(0), [q, setQ] = useState(1), [shade, setShade] = useState(''), [added, setAdded] = useState(false);
  const s = styles[t];
  const label = `${p.name} ${s.name.toLowerCase()}${shade ? ` in ${shade}` : ''}`;
  const wa = waLink(`Hello Pashmina Royal, I'd like to enquire about: ${label} (${s.size}) × ${q}.`);
  return (
    <div className="wrap pdp">
      <div className="gal">
        <div className="main"><img src={pimg(p.imgs[v])} alt={`${p.name} pure pashmina ${p.type.toLowerCase()}`} style={{ objectPosition: v ? '50% 50%' : p.focus }} /></div>
        {p.imgs.length > 1 && <div className="th">{p.imgs.map((x, i) => <button key={x} className={i === v ? 'on' : ''} onClick={() => setV(i)} aria-label={`Photo ${i + 1}`}><img src={pimg(x)} alt="" /></button>)}</div>}
      </div>
      <div className="info">
        <div className="crumbs" style={{ color: 'var(--mut)' }}><Link href="/">Home</Link> / <Link href="/collection">Collection</Link> / {p.name}</div>
        <p className="eye" style={{ marginBottom: 12 }}>{CATS.find((c) => c.key === p.cat)?.label} · Pure pashmina</p>
        <h1>{p.name} <em>{p.type}</em></h1>
        <p className="mut" style={{ margin: 0 }}>Price on request</p>
        <p style={{ marginTop: 22, maxWidth: '46ch' }}>{p.desc}</p>
        {styles.length > 1 && <div className="opt"><span>Style</span><div className="row">{styles.map((x, i) => <button key={x.key} className={i === t ? 'on' : ''} aria-pressed={i === t} onClick={() => setT(i)}>{x.name} · {x.size}</button>)}</div></div>}
        {styles.length === 1 && <div className="opt"><span>Size</span><p style={{ margin: 0 }}>{s.name} · {s.size}</p></div>}
        {p.cat === 'plain' && <div className="opt"><span>Shade — {shade || p.colour}</span><div className="sws">
          <button type="button" className={!shade ? 'on' : ''} style={{ background: p.hex }} aria-label={`As shown: ${p.colour}`} title={`As shown: ${p.colour}`} onClick={() => setShade('')} />
          {COLOURS.map((x) => <button type="button" key={x.slug} className={shade === x.name ? 'on' : ''} style={{ background: x.hex }} aria-label={x.name} title={x.name} onClick={() => setShade(x.name)} />)}
        </div><p className="mut" style={{ fontSize: 13, margin: '10px 0 0' }}>Also made to order in ten plain shades.</p></div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 30 }}>
          <div className="qty"><button onClick={() => setQ(Math.max(1, q - 1))} aria-label="Fewer">−</button><input value={q} inputMode="numeric" aria-label="Quantity" onChange={(e) => setQ(Math.max(1, Math.min(999, parseInt(e.target.value) || 1)))} /><button onClick={() => setQ(Math.min(999, q + 1))} aria-label="More">+</button></div>
          <button className="btn" onClick={() => { add({ product: p.slug, style: s.key, qty: q, ...(shade ? { shade } : {}) }); setAdded(true); toast(`${label} added to your enquiry`); }}>Add to enquiry</button>
        </div>
        {added && <p className="added">Added. <Link className="lnk" href="/enquiry" style={{ marginLeft: 10 }}>View enquiry list</Link></p>}
        {wa && <p style={{ marginTop: 20 }}><a className="lnk" href={wa} rel="noopener">Ask on WhatsApp</a></p>}
        <ul className="det"><li><span>Fibre</span>Pure pashmina</li><li><span>Colour</span>{shade || p.colour}</li><li><span>Design</span>{p.detail}</li><li><span>Size</span>{s.size}</li><li><span>Care</span>Dry clean only</li><li><span>Shipping</span>India &amp; 15 countries</li></ul>
      </div>
    </div>
  );
}
