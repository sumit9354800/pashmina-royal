import Link from 'next/link';
import CollectionGrid from '@/components/CollectionGrid';
import LookRail from '@/components/LookRail';
import WorldMap from '@/components/WorldMap';
import map from '@/lib/map.json';
import { STEPS } from '@/lib/data';

export default function Home() {
  return (
    <>
      <section className="hero split">
        <div className="txt">
          <picture><source media="(max-width:699px)" srcSet="/fab/hero-m.webp" /><img className="bg" src="/fab/hero.webp" alt="" /></picture>
          <div className="in">
            <img className="seal" src="/brand/monogram-white.webp" alt="" width={140} height={137} />
            <p className="eye">Pashmina Royal · Pure Pashmina</p>
            <h1>The quiet luxury<br />of <em>pure pashmina</em></h1>
            <p className="sub">Plain, woven and embroidered shawls, stoles and mufflers — made to be worn for a lifetime, and shipped from India to fifteen countries.</p>
            <div className="btns"><Link className="btn w" href="/collection">Discover the collection</Link><Link className="btn wo" href="/trade">Trade &amp; export</Link></div>
          </div>
        </div>
        <div className="pic">
          <img src="/products/grey-rose-embroidered.webp" alt="Model wearing the Grey Rose Embroidered pashmina shawl" fetchPriority="high" />
          <p className="tag">Featured · <Link href="/collection/grey-rose-embroidered-shawl">Grey Rose Embroidered Shawl</Link></p>
        </div>
      </section>

      <section className="band center" id="intro"><div className="wrap">
        <p className="eye rv">The house</p>
        <p className="q rv">Royal in feel. <em>Pure</em> by nature.</p>
        <p className="mut rv" style={{ maxWidth: '60ch', margin: '0 auto' }}>At Pashmina Royal we let the finest fibre lead. Whether a piece is a single solid colour, a woven jacquard or finely embroidered, what you notice first is the softness, the warmth and the weightlessness of true pashmina.</p>
        <div className="pillars rv"><div><b>Pure</b><span>Pashmina fibre</span></div><div><b>Plain</b><span>&amp; motif designs</span></div><div><b>Hand</b><span>Finished fringe</span></div><div><b>16</b><span>Countries incl. India</span></div></div>
      </div></section>

      <section className="band" style={{ paddingTop: 0 }}><div className="wrap">
        <CollectionGrid limit={8} />
        <p className="center" style={{ marginTop: 44 }}><Link className="btn o" href="/collection">View the full collection</Link></p>
      </div></section>

      <section className="band snow"><div className="wrap ed">
        <div className="im rv"><img src="/products/natural-paisley-embroidered.webp" alt="Natural pashmina shawl with dense paisley embroidery" loading="lazy" style={{ objectPosition: '50% 35%' }} /></div>
        <div className="tx rv">
          <p className="eye">The craft</p>
          <h2>Light as air, <em>warm as a memory</em></h2>
          <p className="mut">Pashmina comes from the soft under-fleece of the Changthangi goat of the high Himalaya — among the finest natural fibres in the world.</p>
          <ol className="steps">{STEPS.map((s) => <li key={s.t}><div><b>{s.t}</b><span>{s.d}</span></div></li>)}</ol>
          <p style={{ marginTop: 30 }}><Link className="lnk" href="/craft">Our craft &amp; care</Link></p>
        </div>
      </div></section>

      <section className="quote"><img src="/products/maroon-buti-detail.webp" alt="" loading="lazy" style={{ objectPosition: '50% 40%' }} /><blockquote className="rv">“A pashmina is not bought for a season. <em>It is kept for a lifetime.</em>”<cite>The Pashmina Royal philosophy</cite></blockquote></section>

      <section className="band world"><div className="wrap">
        <div className="whd"><div><p className="eye">National &amp; international</p><h2 style={{ margin: 0 }}>From Kashmir <em>to the world</em></h2></div>
          <div><p className="mut">Across India we serve individuals, boutiques and gifting clients. Abroad, we supply buyers, stores and distributors in fifteen countries.</p><Link className="lnk" href="/worldwide" style={{ color: '#fff' }}>Where we ship</Link></div></div>
        <WorldMap map={map} />
      </div></section>

      <section className="band snow"><LookRail /><div className="wrap"><p style={{ marginTop: 34 }}><Link className="lnk" href="/lookbook">See the lookbook</Link></p></div></section>

      <section className="band"><div className="wrap">
        <p className="eye">Trade, export &amp; gifting</p>
        <h2 style={{ maxWidth: '16ch' }}>For India, <em>and for the world</em></h2>
        <div className="svc">
          <div className="rv"><h3>Retail &amp; gifting</h3><p className="mut" style={{ margin: 0 }}>For yourself, for weddings and festivals, and for corporate gifting across India.</p></div>
          <div className="rv"><h3>Wholesale</h3><p className="mut" style={{ margin: 0 }}>For boutiques, department stores and distributors in India and abroad.</p></div>
          <div className="rv"><h3>Export &amp; private label</h3><p className="mut" style={{ margin: 0 }}>Shipping to fifteen countries, with your label or ours.</p></div>
        </div>
        <div className="btns" style={{ marginTop: 40 }}><Link className="btn" href="/trade">Trade enquiries</Link><Link className="btn o" href="/contact">Contact us</Link></div>
      </div></section>
    </>
  );
}
