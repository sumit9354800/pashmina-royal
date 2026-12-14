import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { FAQS } from '@/lib/data';
export const metadata: Metadata = { title: 'Questions — Sizes, Care & Shipping', description: 'Sizes, care, shipping, trade orders and custom colours — answers to common questions about Pashmina Royal.' };
export default function Page() {
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  return (<>
    <PageHero eye="Questions" title={<>Care &amp; <em>enquiries</em></>} photo="/products/pistachio-border.webp" focus="50% 22%" />
    <section className="band"><div className="wrap"><div className="faq">{FAQS.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      <p className="center" style={{ marginTop: 60 }}><Link className="btn" href="/contact">Ask us anything</Link></p></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
  </>);
}
