import Link from 'next/link';
import { SITE, waLink } from '@/lib/site';
import Newsletter from './Newsletter';

export default function Footer() {
  const wa = waLink('Hello Pashmina Royal!');
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <div className="top">
            <img src="/brand/wordmark-white.webp" alt="Pashmina Royal — Pure Pashmina" loading="lazy" width={380} height={53} />
            <p style={{ margin: 0, maxWidth: '44ch' }}>New colours, trade notes and invitations — rarely, and only when it matters.</p>
            <Newsletter />
          </div>
          <div className="cols">
            <div><h5>Collection</h5><ul><li><Link href="/collection">Shawls</Link></li><li><Link href="/collection#stole">Stoles</Link></li><li><Link href="/collection#muffler">Mufflers</Link></li><li><Link href="/lookbook">Lookbook</Link></li></ul></div>
            <div><h5>The house</h5><ul><li><Link href="/craft">Our craft</Link></li><li><Link href="/craft#care">Care</Link></li><li><Link href="/worldwide">Worldwide</Link></li><li><Link href="/faq">Questions</Link></li></ul></div>
            <div><h5>Trade</h5><ul><li><Link href="/trade">Wholesale</Link></li><li><Link href="/trade">Export</Link></li><li><Link href="/trade">Private label</Link></li><li><Link href="/trade">Corporate gifting</Link></li></ul></div>
            <div><h5>Contact</h5><ul>
              {SITE.phone && <li><a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></li>}
              {wa && <li><a href={wa} rel="noopener">WhatsApp</a></li>}
              {SITE.email && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
              {SITE.instagram && <li><a href={SITE.instagram} rel="noopener">Instagram</a></li>}
              {SITE.address && <li>{SITE.address}</li>}
              <li><Link href="/contact">Make an enquiry</Link></li>
            </ul></div>
          </div>
          <div className="fb"><span>© {new Date().getFullYear()} Pashmina Royal. All rights reserved.</span><span>Website Designed &amp; Developed by <a href={SITE.credit.url}>{SITE.credit.name}</a></span></div>
        </div>
      </footer>
      <a className="fab" href={wa || '/contact'} aria-label={wa ? 'Chat on WhatsApp' : 'Contact us'} rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.7l4.8-1.3A9.8 9.8 0 1 0 12 2.2z" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8.6 7.4c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.1.2-.1.4 0 .6a6.6 6.6 0 0 0 2.7 2.7c.2.1.4.1.6 0l.8-.6c.2-.1.4-.1.6 0l1.8.8c.4.2.5.4.5.6v.6c0 .3 0 .6-.6.9-1 .6-2.4.7-4.4-.5a10.4 10.4 0 0 1-3.8-3.8c-1.2-2-1.1-3.4-.5-4.4z" fill="currentColor" /></svg>
      </a>
    </>
  );
}
