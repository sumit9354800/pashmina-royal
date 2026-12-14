import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { LOOK, byProduct, pimg } from '@/lib/data';
export const metadata: Metadata = { title: 'Lookbook', description: 'Pure pashmina shawls and stoles from Pashmina Royal — plain, woven and embroidered — as they are worn.' };
export default function Page() {
  return (<>
    <PageHero eye="Lookbook" title={<>Worn <em>with grace</em></>} sub="Plain, woven and embroidered pashmina, as it is meant to be worn." photo="/products/mustard-buti.webp" focus="50% 22%" />
    <section className="band"><div className="wrap">
      <div className="lk">{LOOK.map((slug) => { const p = byProduct(slug)!; return <figure key={slug} className="rv"><Link href={`/collection/${slug}`}><div className="ph"><img src={pimg(p.imgs[0])} alt={`${p.name} pashmina ${p.type.toLowerCase()} being worn`} loading="lazy" style={{ objectPosition: p.focus }} /></div><figcaption><b>{p.name} {p.type}</b><span>{p.detail}</span></figcaption></Link></figure>; })}</div>
      <p className="center" style={{ marginTop: 110 }}><Link className="btn" href="/collection">Explore the collection</Link></p>
    </div></section>
  </>);
}
