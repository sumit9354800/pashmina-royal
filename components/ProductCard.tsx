import Link from 'next/link';
import { CATS, pimg, type Product } from '@/lib/data';
export default function ProductCard({ p }: { p: Product }) {
  const [a, b] = p.imgs;
  return (
    <Link className="pc rv in" href={`/collection/${p.slug}`} aria-label={`${p.name} pashmina ${p.type.toLowerCase()}`}>
      <div className="im"><img src={pimg(a)} alt={`${p.name} pure pashmina ${p.type.toLowerCase()}`} loading="lazy" style={{ objectPosition: p.focus }} />{b && <img src={pimg(b)} alt="" loading="lazy" />}<span className="qvl">View</span></div>
      <h4>{p.name} {p.type}</h4>
      <span className="s"><i className="dot" style={{ background: p.hex }} />{CATS.find((c) => c.key === p.cat)?.label} · Pure pashmina</span>
    </Link>
  );
}
