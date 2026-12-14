import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import { SITE, waLink } from '@/lib/site';
export const metadata: Metadata = { title: 'Contact', description: 'Contact Pashmina Royal for pure pashmina — retail, gifting, wholesale and export enquiries.' };
export default function Page() {
  const wa = waLink('Hello Pashmina Royal!');
  return (<>
    <PageHero eye="Contact" title={<>We would love <em>to hear from you</em></>} photo="/products/ivory-mint-buti.webp" focus="50% 20%" />
    <section className="band"><div className="wrap fm">
      <div><h2>Get <em>in touch</em></h2><p className="mut">Questions about a colour, a gift or a trade order — write to us and we will reply personally.</p>
        <div className="contact-rows">
          {SITE.phone && <div><span>Phone</span><a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></div>}
          {wa && <div><span>WhatsApp</span><a href={wa} rel="noopener">Chat with us</a></div>}
          {SITE.email && <div><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>}
          {SITE.instagram && <div><span>Instagram</span><a href={SITE.instagram} rel="noopener">Follow us</a></div>}
          {SITE.address && <div><span>Address</span><span>{SITE.address}</span></div>}
          <div><span>Ships to</span><span>India &amp; 15 countries</span></div>
          <div><span>Replies</span><span>Usually within one working day</span></div>
        </div></div>
      <EnquiryForm />
    </div></section>
  </>);
}
