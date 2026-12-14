import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import WorldMap from '@/components/WorldMap';
import map from '@/lib/map.json';
export const metadata: Metadata = { title: 'Worldwide — India & 15 Countries', description: 'Pashmina Royal supplies pure pashmina across India and to buyers, stores and distributors in 15 countries, including the USA, UK, France, Italy, Germany, UAE, Japan and Australia.' };
export default function Page() {
  return (<>
    <PageHero eye="Worldwide" title={<>From Kashmir <em>to the world</em></>} sub="Across India, and to fifteen countries where pashmina is cherished most." photo="/products/crimson-paisley-cape.webp" focus="50% 20%" />
    <section className="band world"><div className="wrap">
      <div className="whd"><div><p className="eye">Where we ship</p><h2 style={{ margin: 0 }}>India <em>+ 15 countries</em></h2></div><p className="mut" style={{ margin: 0 }}>Hover a country to see its route. Not on the list? Ask us — we ship to more places on request.</p></div>
      <WorldMap map={map} />
      <div className="duo">
        <div className="rv"><h3>Across India</h3><p className="mut" style={{ margin: 0 }}>Retail orders, boutiques and stores, wedding and festive gifting, and corporate gifting — delivered pan-India.</p><ul><li>Single pieces &amp; gift boxes</li><li>Boutique and store supply</li><li>Corporate &amp; wedding gifting in bulk</li></ul></div>
        <div className="rv"><h3>International</h3><p className="mut" style={{ margin: 0 }}>Wholesale, distribution and private label for buyers abroad, with export packing and shipping arranged.</p><ul><li>Wholesale &amp; distributor pricing</li><li>Private label &amp; custom colours</li><li>Export documentation &amp; shipping</li></ul></div>
      </div>
      <div className="btns" style={{ marginTop: 44 }}><Link className="btn w" href="/trade">Trade &amp; export enquiry</Link></div>
    </div></section>
  </>);
}
