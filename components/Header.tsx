'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useEnquiry } from './EnquiryProvider';

const LEFT = [['/collection', 'Collection'], ['/craft', 'Craft'], ['/worldwide', 'Worldwide']];
const RIGHT = [['/lookbook', 'Lookbook'], ['/trade', 'Trade & Export'], ['/contact', 'Contact']];
const ALL = [['/', 'Home'], ...LEFT, ...RIGHT, ['/faq', 'Questions'], ['/enquiry', 'Your enquiry']];

export default function Header() {
  const path = usePathname();
  const { count } = useEnquiry();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  const light = /^\/collection\/[^/]+/.test(path);
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h)) ? 'on' : '';
  return (
    <>
      <div className="ann">Pure pashmina · Across India &amp; to 15 countries worldwide</div>
      <header className={`hdr${solid ? ' solid' : light ? ' lt' : ''}`}>
        <div className="wrap">
          <div className="nl">
            <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}><span /><span /><span /></button>
            {LEFT.map(([h, l]) => <Link key={h} href={h} className={on(h)}>{l}</Link>)}
          </div>
          <Link className="brand" href="/" aria-label="Pashmina Royal home">
            <img className="w" src="/brand/monogram-white.webp" alt="Pashmina Royal" width={53} height={44} />
            <img className="b" src="/brand/monogram.webp" alt="" width={53} height={44} />
            <img className="wmk w" src="/brand/wordmark-white.webp" alt="" height={15} width={108} />
            <img className="wmk b" src="/brand/wordmark.webp" alt="" height={15} width={108} />
          </Link>
          <div className="nr">
            {RIGHT.map(([h, l]) => <Link key={h} href={h} className={`t ${on(h)}`}>{l}</Link>)}
            <Link className="bag" href="/enquiry" aria-label={`Your enquiry list, ${count} items`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
              {count > 0 && <b>{count}</b>}
            </Link>
          </div>
        </div>
      </header>
      <div className={`menu${open ? ' open' : ''}`} id="menu" aria-hidden={!open}>
        <button className="x" aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
        <nav>{ALL.map(([h, l]) => <Link key={h} href={h} tabIndex={open ? 0 : -1}>{l}</Link>)}</nav>
        <p className="mf">Pure pashmina · India &amp; 15 countries</p>
      </div>
    </>
  );
}
