'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { LOOK, byProduct, pimg } from '@/lib/data';
export default function LookRail() {
  const r = useRef<HTMLDivElement>(null);
  const go = (d: number) => r.current?.scrollBy({ left: d * r.current.clientWidth * .7, behavior: 'smooth' });
  return (
    <>
      <div className="wrap lbhd"><div><p className="eye">Lookbook</p><h2>Worn <em>with grace</em></h2></div>
        <div className="rnav"><button onClick={() => go(-1)} aria-label="Previous"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M15 5l-7 7 7 7" /></svg></button><button onClick={() => go(1)} aria-label="Next"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M9 5l7 7-7 7" /></svg></button></div></div>
      <div className="rail" ref={r} tabIndex={0} aria-label="Lookbook" onKeyDown={(e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } }}>
        {LOOK.map((slug) => { const p = byProduct(slug)!; return (
          <figure key={slug}><Link href={`/collection/${slug}`}><div className="ph"><img src={pimg(p.imgs[0])} alt={`${p.name} pashmina ${p.type.toLowerCase()} being worn`} loading="lazy" style={{ objectPosition: p.focus }} /></div><figcaption><b>{p.name} {p.type}</b><span>{p.detail}</span></figcaption></Link></figure>); })}
      </div>
    </>
  );
}
