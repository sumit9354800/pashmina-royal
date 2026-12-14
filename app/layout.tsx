import type { Metadata, Viewport } from 'next';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import './globals.css';
import { EnquiryProvider } from '@/components/EnquiryProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Pashmina Royal — Pure Pashmina Shawls, Stoles & Mufflers', template: '%s · Pashmina Royal' },
  description: 'Pure pashmina shawls, stoles and mufflers in plain, timeless colours. Retail across India; wholesale, private label and export to 15 countries.',
  keywords: ['pure pashmina', 'pashmina shawl', 'pashmina stole', 'pashmina muffler', 'cashmere shawl India', 'pashmina wholesale', 'pashmina exporter', 'plain pashmina shawl'],
  openGraph: { type: 'website', siteName: 'Pashmina Royal', images: ['/fab/hero.webp'] },
  twitter: { card: 'summary_large_image' },
};
export const viewport: Viewport = { themeColor: '#0F1E33', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = { '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url, logo: `${SITE.url}/brand/logo-full.png`, slogan: 'Pure Pashmina', ...(SITE.email ? { email: SITE.email } : {}), ...(SITE.phone ? { telephone: SITE.phone } : {}), sameAs: [SITE.instagram].filter(Boolean) };
  return (
    <html lang="en">
      <body>
        <EnquiryProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Reveal />
        </EnquiryProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      </body>
    </html>
  );
}
