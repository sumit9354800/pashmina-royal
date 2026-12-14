import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/data';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/collection', '/craft', '/worldwide', '/lookbook', '/trade', '/contact', '/faq'];
  return [...pages.map((p) => ({ url: SITE.url + p, changeFrequency: 'monthly' as const, priority: p ? .8 : 1 })), ...PRODUCTS.map((c) => ({ url: `${SITE.url}/collection/${c.slug}`, changeFrequency: 'monthly' as const, priority: .7 }))];
}
