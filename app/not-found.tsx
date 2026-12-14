import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Page not found' };
import Link from 'next/link';
export default function NotFound() {
  return (<section className="nf" style={{ background: 'var(--navy)', color: '#fff' }}><div><img src="/brand/monogram-white.webp" alt="" width={120} height={99} style={{ margin: '0 auto 30px' }} /><h1>Page <em>not found</em></h1><p style={{ color: '#AEB9C9' }}>The page you were looking for has moved or no longer exists.</p><Link className="btn w" href="/">Return home</Link></div></section>);
}
