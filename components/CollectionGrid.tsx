'use client';
import { useEffect, useState } from 'react';
import { CATS, FEATURED, PRODUCTS } from '@/lib/data';
import ProductCard from './ProductCard';
export default function CollectionGrid({ title = true, limit }: { title?: boolean; limit?: number }) {
  const [cat, setCat] = useState<string>('all');
  useEffect(() => { const h = window.location.hash.slice(1); if (CATS.some((c) => c.key === h)) setCat(h); }, []);
  const base = limit ? [...FEATURED.map((f) => PRODUCTS.find((p) => p.slug === f)!), ...PRODUCTS.filter((p) => !FEATURED.includes(p.slug))] : PRODUCTS;
  let list = cat === 'all' ? base : base.filter((p) => p.cat === cat);
  if (limit) list = list.slice(0, limit);
  return (
    <>
      <div className="colhd">
        {title ? <div><p className="eye">The collection</p><h2>Plain, woven <em>&amp; embroidered</em></h2></div> : <div />}
        <div className="tabs" role="tablist" aria-label="Filter the collection">
          {CATS.map((c) => <button key={c.key} role="tab" aria-selected={c.key === cat} className={c.key === cat ? 'on' : ''} onClick={() => { setCat(c.key); history.replaceState(null, '', c.key === 'all' ? location.pathname : '#' + c.key); }}>{c.label}</button>)}
        </div>
      </div>
      <div className="pg four">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </>
  );
}
