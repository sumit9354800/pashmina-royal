'use client';
import Link from 'next/link';
import { PRODUCTS, STYLES, pimg } from '@/lib/data';
import { useEnquiry } from './EnquiryProvider';
export default function EnquiryList({ compact = false }: { compact?: boolean }) {
  const { items, remove, setQty } = useEnquiry();
  const list = items.map((i, k) => ({ i, k, p: PRODUCTS.find((x) => x.slug === i.product), s: STYLES.find((x) => x.key === i.style) })).filter((r) => r.p && r.s);
  if (!list.length) return compact ? <div className="bagsum">Tip: add pieces from the <Link className="lnk" href="/collection">collection</Link> to include them in your enquiry.</div>
    : <div className="bagsum" style={{ padding: 28 }}><p style={{ margin: '0 0 16px' }}>Your enquiry list is empty.</p><Link className="btn" href="/collection">Explore the collection</Link></div>;
  return (
    <div>
      {list.map(({ i, k, p, s }) => (
        <div className="bi" key={`${i.product}-${i.style}-${i.shade || ''}`}>
          <Link href={`/collection/${p!.slug}`}><img src={pimg(p!.imgs[0])} alt={p!.name} style={{ objectPosition: p!.focus }} /></Link>
          <div><b>{p!.name}</b><span>{s!.name} · {s!.size}{i.shade ? ` · ${i.shade}` : ''}</span>
            {!compact && <div className="qty" style={{ marginTop: 10 }}><button onClick={() => setQty(k, i.qty - 1)} aria-label="Fewer">−</button><input value={i.qty} inputMode="numeric" aria-label="Quantity" onChange={(e) => setQty(k, parseInt(e.target.value))} /><button onClick={() => setQty(k, i.qty + 1)} aria-label="More">+</button></div>}
            {compact && <span> · Qty {i.qty}</span>}</div>
          <button className="rm" onClick={() => remove(k)}>Remove</button>
        </div>))}
    </div>
  );
}
