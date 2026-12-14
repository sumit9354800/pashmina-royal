import Link from 'next/link';
/* photo + focus: split hero (text on navy, product photo beside). Without photo: fabric band. */
export default function PageHero({ title, eye, sub, img = '/fab/hero.webp', photo, focus = '50% 25%', crumbs }: { title: React.ReactNode; eye: string; sub?: string; img?: string; photo?: string; focus?: string; crumbs?: [string, string][] }) {
  const text = (
    <>
      <div className="crumbs"><Link href="/">Home</Link>{(crumbs || []).map(([h, l]) => <span key={h}> / <Link href={h}>{l}</Link></span>)} / {eye}</div>
      <p className="eye">{eye}</p>
      <h1>{title}</h1>
      {sub && <p className="sub">{sub}</p>}
    </>
  );
  if (photo) return (
    <section className="phero split">
      <div className="txt"><img className="bg" src="/fab/hero.webp" alt="" /><div className="in">{text}</div></div>
      <div className="pic"><img src={photo} alt="" fetchPriority="high" style={{ objectPosition: focus }} /></div>
    </section>
  );
  return (<section className="phero"><img className="bg" src={img} alt="" fetchPriority="high" /><div className="wrap">{text}</div></section>);
}
