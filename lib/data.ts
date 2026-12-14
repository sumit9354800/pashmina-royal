export type Colour = { slug: string; name: string; hex: string; img: string; note: string };
export type Style = { key: 'shawl' | 'stole' | 'muffler'; name: string; plural: string; size: string; use: string };

/* Plain shades — offered on plain pieces (made to order). */
export const COLOURS: Colour[] = [
  { slug: 'ivory', name: 'Ivory', hex: '#F1ECE2', img: 'ivory', note: 'Soft, luminous and endlessly versatile — the colour of fresh Himalayan snow.' },
  { slug: 'pearl-grey', name: 'Pearl Grey', hex: '#C9CDD3', img: 'pearl', note: 'A cool, quiet grey that sits beautifully over tailoring and denim alike.' },
  { slug: 'charcoal', name: 'Charcoal', hex: '#3A3F48', img: 'charcoal', note: 'Deep and understated — the everyday essential for him and for her.' },
  { slug: 'jet-black', name: 'Jet Black', hex: '#1A1B1F', img: 'black', note: 'Evening black with a soft, matte depth that only pure fibre gives.' },
  { slug: 'midnight-navy', name: 'Midnight Navy', hex: '#182644', img: 'navy', note: 'Our signature: a rich navy that reads as black by night and blue by day.' },
  { slug: 'royal-blue', name: 'Royal Blue', hex: '#2850A0', img: 'royal', note: 'A confident, saturated blue for winter days that need a lift.' },
  { slug: 'kashmir-teal', name: 'Kashmir Teal', hex: '#1D6A74', img: 'teal', note: 'Inspired by the still waters of Dal Lake — calm, deep and rare.' },
  { slug: 'emerald', name: 'Emerald', hex: '#1A664E', img: 'emerald', note: 'A jewel green with real presence, beautiful against gold and ivory.' },
  { slug: 'wine', name: 'Wine', hex: '#681C30', img: 'wine', note: 'A deep, velvety red for weddings, festivals and winter evenings.' },
  { slug: 'blush', name: 'Blush', hex: '#E2BEC0', img: 'blush', note: 'A soft rose, gentle and romantic, lovely as a bridal or gifting piece.' },
];

export const STYLES: Style[] = [
  { key: 'shawl', name: 'Shawl', plural: 'Shawls', size: '100 × 200 cm', use: 'Wrap, drape or wear as a light throw.' },
  { key: 'stole', name: 'Stole', plural: 'Stoles', size: '70 × 200 cm', use: 'Everyday elegance over coats, kurtas and dresses.' },
  { key: 'muffler', name: 'Muffler', plural: 'Mufflers', size: '30 × 180 cm', use: 'A neat neck-warmer for men and women.' },
];

export const COUNTRIES: [string, string, string][] = [
  ['US', 'United States', 'North America'], ['CA', 'Canada', 'North America'], ['GB', 'United Kingdom', 'Europe'], ['FR', 'France', 'Europe'],
  ['IT', 'Italy', 'Europe'], ['DE', 'Germany', 'Europe'], ['CH', 'Switzerland', 'Europe'], ['NL', 'Netherlands', 'Europe'], ['ES', 'Spain', 'Europe'],
  ['AE', 'United Arab Emirates', 'Middle East'], ['SA', 'Saudi Arabia', 'Middle East'], ['QA', 'Qatar', 'Middle East'], ['JP', 'Japan', 'Asia'],
  ['SG', 'Singapore', 'Asia'], ['AU', 'Australia', 'Oceania'],
];

export type Cat = 'plain' | 'woven' | 'motif';
export const CATS: { key: Cat | 'all'; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'plain', label: 'Plain' }, { key: 'woven', label: 'Woven & jacquard' }, { key: 'motif', label: 'Embroidered & printed' },
];
export type Product = { slug: string; name: string; type: 'Shawl' | 'Stole'; cat: Cat; imgs: string[]; focus?: string; hex: string; colour: string; desc: string; detail: string; styles: Style['key'][] };
/* Product photos live in /public/products. Add a product by adding an entry here. */
export const PRODUCTS: Product[] = [
  { slug: 'grey-rose-embroidered-shawl', name: 'Grey Rose Embroidered', type: 'Shawl', cat: 'motif', imgs: ['grey-rose-embroidered'], focus: '50% 18%', hex: '#7C8191', colour: 'Dove grey with rose, amber and leaf green', desc: 'Dove grey pashmina covered in a trailing jaal of roses and leaves, framed by a fine embroidered border.', detail: 'All-over embroidered jaal', styles: ['shawl', 'stole'] },
  { slug: 'natural-paisley-embroidered-shawl', name: 'Natural Paisley Embroidered', type: 'Shawl', cat: 'motif', imgs: ['natural-paisley-embroidered'], focus: '50% 30%', hex: '#BDB2A2', colour: 'Natural with multicolour paisley', desc: 'A natural-toned shawl richly embroidered with paisleys and florals in blue, rust and lilac, leaving the ends plain.', detail: 'Dense paisley embroidery', styles: ['shawl'] },
  { slug: 'crimson-paisley-jamawar-shawl', name: 'Crimson Paisley Jamawar', type: 'Shawl', cat: 'woven', imgs: ['crimson-paisley-cape'], focus: '50% 22%', hex: '#7A2420', colour: 'Crimson and black', desc: 'A sweeping all-over paisley in crimson and black — dramatic worn as a cape, timeless as a shawl.', detail: 'All-over paisley weave', styles: ['shawl'] },
  { slug: 'pistachio-border-stole', name: 'Pistachio Border', type: 'Stole', cat: 'motif', imgs: ['pistachio-border'], focus: '50% 25%', hex: '#E2E3B4', colour: 'Pistachio with rust and blue', desc: 'Soft pistachio with a single embroidered border and a scattered buti — fresh, light and quietly festive.', detail: 'Embroidered border and buti', styles: ['stole', 'shawl'] },
  { slug: 'mustard-buti-shawl', name: 'Mustard Buti', type: 'Shawl', cat: 'motif', imgs: ['mustard-buti'], focus: '50% 25%', hex: '#D2B33E', colour: 'Mustard with plum', desc: 'Warm mustard scattered with small plum butis and an embroidered border — sunshine for winter days.', detail: 'Buti and border embroidery', styles: ['shawl', 'stole'] },
  { slug: 'ivory-mint-buti-stole', name: 'Ivory Mint Buti', type: 'Stole', cat: 'motif', imgs: ['ivory-mint-buti'], focus: '50% 22%', hex: '#CFE3D2', colour: 'Ivory with mint', desc: 'Ivory pashmina dotted with tiny mint motifs, finished with a soft fringe — modern and effortless.', detail: 'All-over mint motif', styles: ['stole'] },
  { slug: 'grey-border-embroidered-shawl', name: 'Grey Border Embroidered', type: 'Shawl', cat: 'motif', imgs: ['grey-border-embroidered'], focus: '50% 22%', hex: '#9D9898', colour: 'Melange grey with multicolour border', desc: 'Melange grey with a colourful embroidered border and a single paisley motif — understated with a flash of colour.', detail: 'Embroidered border', styles: ['shawl', 'stole'] },
  { slug: 'kashmir-garden-printed-shawl', name: 'Kashmir Garden', type: 'Shawl', cat: 'motif', imgs: ['garden-printed'], focus: '50% 30%', hex: '#B73A3A', colour: 'Red, pink, blue and green', desc: 'A bold garden of florals, paisleys and lattices in red, pink, blue and green — a statement piece.', detail: 'All-over printed design', styles: ['shawl'] },
  { slug: 'natural-beige-shawl', name: 'Natural Beige', type: 'Shawl', cat: 'plain', imgs: ['beige-plain'], focus: '50% 30%', hex: '#D8C3A0', colour: 'Natural beige', desc: 'A warm natural beige in a soft plain weave — the purest, most versatile pashmina you can own.', detail: 'Plain weave', styles: ['shawl', 'stole', 'muffler'] },
  { slug: 'crimson-red-shawl', name: 'Crimson Red', type: 'Shawl', cat: 'plain', imgs: ['crimson-plain'], focus: '50% 25%', hex: '#9E1B1B', colour: 'Crimson red', desc: 'A deep, confident red in a plain weave — beautiful for weddings, festivals and winter evenings.', detail: 'Plain weave', styles: ['shawl', 'stole', 'muffler'] },
  { slug: 'rose-taupe-stole', name: 'Rose & Taupe', type: 'Stole', cat: 'woven', imgs: ['rose-taupe'], focus: '50% 30%', hex: '#9B6B6E', colour: 'Rose and taupe', desc: 'A two-tone stole with a fine textured weave — rose on one half, soft taupe on the other.', detail: 'Two-tone textured weave', styles: ['stole'] },
  { slug: 'paisley-jacquard-shawl', name: 'Paisley Jacquard', type: 'Shawl', cat: 'woven', imgs: ['paisley'], focus: '50% 22%', hex: '#5A2A1E', colour: 'Black, rust and gold', desc: 'A classic all-over paisley woven in rich rust and black, finished with a plain border and fringe.', detail: 'All-over paisley jacquard', styles: ['shawl'] },
  { slug: 'black-vine-shawl', name: 'Black Vine', type: 'Shawl', cat: 'woven', imgs: ['black-vine'], focus: '50% 20%', hex: '#1E1A1C', colour: 'Black with rose and grey', desc: 'Trailing vines in rose and soft grey woven across deep black — understated and endlessly elegant.', detail: 'Woven vine motif', styles: ['shawl', 'stole'] },
  { slug: 'mahogany-jacquard-shawl', name: 'Mahogany Jacquard', type: 'Shawl', cat: 'woven', imgs: ['mahogany-jacquard'], focus: '50% 22%', hex: '#5C2A22', colour: 'Mahogany with blush and amber', desc: 'An all-over floral jacquard in mahogany, blush and amber, with a decorative border and fringe.', detail: 'All-over floral jacquard', styles: ['shawl'] },
  { slug: 'maroon-buti-stole', name: 'Maroon Buti', type: 'Stole', cat: 'motif', imgs: ['maroon-buti', 'maroon-buti-detail'], focus: '50% 22%', hex: '#6E1426', colour: 'Maroon with blue and ivory', desc: 'Rows of delicate buti motifs in blue and ivory on deep maroon, framed by a fine patterned border.', detail: 'Buti motif with border', styles: ['stole', 'shawl'] },
  { slug: 'powder-blue-floral-shawl', name: 'Powder Blue Floral', type: 'Shawl', cat: 'motif', imgs: ['blue-floral'], focus: '50% 20%', hex: '#5F7E92', colour: 'Powder blue with blush flowers', desc: 'Soft powder blue scattered with blush magnolia-like flowers — light, fresh and romantic.', detail: 'All-over floral motif', styles: ['shawl', 'stole'] },
  { slug: 'taupe-floral-border-stole', name: 'Taupe Floral Border', type: 'Stole', cat: 'motif', imgs: ['taupe-border'], focus: '50% 50%', hex: '#A88E7E', colour: 'Taupe with ivory', desc: 'A quiet taupe stole with an ivory floral border at each end — refined enough for every day.', detail: 'Floral border', styles: ['stole'] },
  { slug: 'ivory-embroidered-stole', name: 'Ivory Embroidered', type: 'Stole', cat: 'motif', imgs: ['ivory-embroidered'], focus: '50% 50%', hex: '#EDE6D8', colour: 'Ivory with saffron flowers', desc: 'Ivory pashmina embroidered with saffron and red flowers along the borders — a gift to treasure.', detail: 'Embroidered border', styles: ['stole', 'shawl'] },
];
export const pimg = (k: string) => `/products/${k}.webp`;
export const byProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
/* Lookbook uses the product photos. */
export const LOOK = ['grey-rose-embroidered-shawl', 'crimson-paisley-jamawar-shawl', 'pistachio-border-stole', 'black-vine-shawl', 'mustard-buti-shawl', 'ivory-mint-buti-stole', 'maroon-buti-stole', 'grey-border-embroidered-shawl', 'natural-beige-shawl', 'powder-blue-floral-shawl', 'crimson-red-shawl', 'mahogany-jacquard-shawl'];
/* Featured order on the home page. */
export const FEATURED = ['grey-rose-embroidered-shawl', 'natural-paisley-embroidered-shawl', 'crimson-paisley-jamawar-shawl', 'natural-beige-shawl', 'pistachio-border-stole', 'black-vine-shawl', 'mustard-buti-shawl', 'crimson-red-shawl'];

export const FAQS = [
  { q: 'What sizes do you offer?', a: 'Shawls are 100 × 200 cm, stoles 70 × 200 cm and mufflers 30 × 180 cm. Other sizes can be made for trade and private-label orders.' },
  { q: 'Are plain pieces available in other colours?', a: 'Yes. Our plain shawls, stoles and mufflers can be made in ten shades, from ivory and pearl grey to midnight navy and wine. Choose a shade on any plain product page.' },
  { q: 'How do I care for my pashmina?', a: 'Dry clean, or hand-wash in cold water with a mild wool wash. Never wring — press the water out in a towel and dry flat in the shade. Store folded in a cotton bag, with cedar or neem to keep moths away.' },
  { q: 'Do you ship outside India?', a: 'Yes. We ship to fifteen countries across Europe, the Middle East, Asia, North America and Australia, with export packing and documents arranged. Ask us about your country if it is not listed.' },
  { q: 'Can I order for my store or brand?', a: 'Yes — we supply boutiques, distributors and private-label clients. Send a trade enquiry with your colours and quantities and we will share trade pricing.' },
  { q: 'Why are prices on request?', a: 'Retail, gifting and trade quantities are priced differently. Add pieces to your enquiry list and we will reply with exact prices and availability.' },
];

export const STEPS = [
  { t: 'Combed', d: 'The fine under-fleece is gently combed each spring.' },
  { t: 'Spun', d: 'Cleaned, sorted and spun into a whisper-fine yarn.' },
  { t: 'Woven', d: 'A plain, even weave lets the fibre’s softness lead.' },
  { t: 'Finished', d: 'Washed, softened, fringed and inspected piece by piece.' },
];

export const fab = (img: string, v: 'a' | 'b' = 'a') => `/fab/${img}-${v}.webp`;
export const byColour = (slug: string) => COLOURS.find((c) => c.slug === slug);
