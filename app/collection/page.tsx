import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CollectionGrid from '@/components/CollectionGrid';
export const metadata: Metadata = { title: 'The Collection — Pure Pashmina Shawls & Stoles', description: 'Plain, woven jacquard and embroidered pure pashmina shawls and stoles. Plain pieces made to order in ten shades. Prices on request.' };
export default function Page() {
  return (<>
    <PageHero eye="The collection" title={<>Plain, woven <em>&amp; embroidered</em></>} sub="Pure pashmina shawls and stoles — from solid colours to woven jacquards and delicate embroidery." photo="/products/garden-printed.webp" focus="50% 30%" />
    <section className="band"><div className="wrap"><CollectionGrid title={false} /><p className="mut center" style={{ fontSize: 13.5, marginTop: 40 }}>Prices on request · Plain pieces made to order in ten shades · Retail, gifting and trade rates</p></div></section>
  </>);
}
