export const SITE = {
  name: 'Pashmina Royal',
  tagline: 'Pure Pashmina',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.pashminaroyal.com',
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || '',
  phone: process.env.NEXT_PUBLIC_PHONE || '',
  email: process.env.NEXT_PUBLIC_EMAIL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || '',
  address: process.env.NEXT_PUBLIC_ADDRESS || '',
  credit: { name: 'Alfa Solution', url: '#' },
};
export const waLink = (text: string) => (SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}` : '');
