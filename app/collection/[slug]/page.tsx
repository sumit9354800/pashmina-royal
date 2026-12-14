import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PRODUCTS, byProduct, pimg } from '@/lib/data';
import { SITE } from '@/lib/site';
import ProductView from '@/components/ProductView';
import ProductCard from '@/components/ProductCard';

export const dynamicParams = false;
export function generateStaticParams() { return PRODUCTS.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = byProduct((await params).slug); if (!p) return {};
  return { title: `${p.name} Pure Pashmina ${p.type}`, description: p.desc, openGraph: { images: [pimg(p.imgs[0])] } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = byProduct((await params).slug); if (!p) notFound();
  const same = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat === p.cat), rest = PRODUCTS.filter((x) => x.slug !== p.slug && x.cat !== p.cat);
  const others = [...same, ...rest].slice(0, 4);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: `${p.name} Pure Pashmina ${p.type}`, image: p.imgs.map((i) => `${SITE.url}${pimg(i)}`), description: p.desc, brand: { '@type': 'Brand', name: SITE.name }, material: 'Pashmina', color: p.colour };
  return (<>
    <section className="band" style={{ paddingTop: 0 }}><ProductView p={p} /></section>
    <section className="band snow"><div className="wrap"><p className="eye">You may also like</p><h2 style={{ marginBottom: 40 }}>More <em>from the collection</em></h2><div className="pg four">{others.map((x) => <ProductCard key={x.slug} p={x} />)}</div></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
  </>);
}
