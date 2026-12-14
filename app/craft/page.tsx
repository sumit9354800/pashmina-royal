import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { STEPS } from '@/lib/data';
export const metadata: Metadata = { title: 'Our Craft & Care', description: 'How pure pashmina is combed, spun, woven and finished — and how to care for your shawl so it lasts a lifetime.' };
export default function Page() {
  return (<>
    <PageHero eye="Our craft" title={<>Light as air, <em>warm as a memory</em></>} sub="From the high Himalaya to your shoulders — the patient making of pure pashmina." photo="/products/natural-paisley-embroidered.webp" focus="50% 40%" />
    <section className="band"><div className="wrap ed">
      <div className="im rv"><img src="/products/beige-plain.webp" alt="Natural beige plain pashmina shawl" loading="lazy" style={{ objectPosition: '50% 30%' }} /></div>
      <div className="tx rv"><p className="eye">The fibre</p><h2>Among the finest <em>natural fibres</em></h2>
        <p className="mut">Pashmina is the soft under-fleece of the Changthangi goat, which lives on the high, cold plateaus of the Himalaya. Each spring the fine under-coat is gently combed — never shorn — and only the softest fibres are kept.</p>
        <p className="mut">Because the fibre is so fine, it is spun and woven with patience. Whether we keep a piece plain or add a woven motif or embroidery, nothing is allowed to distract from what makes pashmina special: its lightness, its warmth and the way it softens with every wear.</p>
        <ol className="steps">{STEPS.map((s) => <li key={s.t}><div><b>{s.t}</b><span>{s.d}</span></div></li>)}</ol></div>
    </div></section>
    <section className="band snow" id="care"><div className="wrap"><p className="eye">Care</p><h2>Kept for <em>a lifetime</em></h2>
      <div className="care">
        <div className="rv"><h4>Washing</h4><p className="mut" style={{ margin: 0 }}>Dry cleaning is best, especially for embroidered and woven pieces. Never wring a pashmina, and always dry it flat in the shade.</p></div>
        <div className="rv"><h4>Storing</h4><p className="mut" style={{ margin: 0 }}>Store folded, not hung, in a breathable cotton bag. Add cedar or neem to keep moths away.</p></div>
        <div className="rv"><h4>Wearing</h4><p className="mut" style={{ margin: 0 }}>Give each piece a day of rest between wears. Light pilling can be lifted gently with a fabric comb.</p></div>
      </div></div></section>
    <section className="quote"><img src="/products/garden-printed.webp" alt="" loading="lazy" style={{ objectPosition: '50% 40%' }} /><blockquote className="rv">“Royal in feel. <em>Pure by nature.</em>”<cite>Pashmina Royal</cite></blockquote></section>
    <section className="band center"><div className="wrap"><h2>Find <em>your piece</em></h2><p className="mut">Plain, woven and embroidered.</p><Link className="btn" href="/collection">Explore the collection</Link></div></section>
  </>);
}
