import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import EnquiryForm from '@/components/EnquiryForm';
import EnquiryList from '@/components/EnquiryList';
export const metadata: Metadata = { title: 'Trade, Wholesale & Export', description: 'Wholesale, distribution, private label and export of pure pashmina to 15 countries. Corporate and wedding gifting across India.' };
const STEPS = [['Enquire', 'Tell us your colours, styles and quantities.'], ['Samples', 'We share swatches or samples where needed.'], ['Confirm', 'Pricing, timeline and packing are agreed.'], ['Deliver', 'Delivered across India or shipped abroad, documents arranged.']];
export default function Page() {
  return (<>
    <PageHero eye="Trade & export" title={<>For India, <em>and for the world</em></>} sub="Wholesale, private label, export and gifting — handled personally." photo="/products/grey-border-embroidered.webp" focus="50% 22%" />
    <section className="band snow"><div className="wrap">
      <div className="svc">
        <div className="rv"><h3>Retail &amp; gifting</h3><p className="mut" style={{ margin: 0 }}>Across India — for yourself, weddings, festivals and corporate gifting.</p><ul><li>Single pieces in gift boxes</li><li>Wedding &amp; festive orders</li><li>Corporate gifting in volume</li></ul></div>
        <div className="rv"><h3>Wholesale</h3><p className="mut" style={{ margin: 0 }}>For boutiques, department stores and distributors.</p><ul><li>Trade pricing on request</li><li>Assorted colour packs</li><li>Reliable repeat supply</li></ul></div>
        <div className="rv"><h3>Export &amp; private label</h3><p className="mut" style={{ margin: 0 }}>Shipping to fifteen countries, with your label or ours.</p><ul><li>Custom colours &amp; labels</li><li>Export packing &amp; documents</li><li>Shipping arranged worldwide</li></ul></div>
      </div>
      <ol className="steps" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '0 30px', marginTop: 60 }}>{STEPS.map(([t, d]) => <li key={t}><div><b>{t}</b><span>{d}</span></div></li>)}</ol>
    </div></section>
    <section className="band" id="enquire"><div className="wrap fm">
      <div><h2>Make a <em>trade enquiry</em></h2><p className="mut">Pieces in your enquiry list are included automatically. We reply with availability and pricing, usually within one working day.</p><EnquiryList compact /></div>
      <EnquiryForm preset="Wholesale / distribution" />
    </div></section>
  </>);
}
