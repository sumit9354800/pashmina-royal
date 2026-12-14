# Pashmina Royal — website (Next.js)

Luxury multi-page website for **Pashmina Royal — Pure Pashmina**.
Built with Next.js 15 (App Router), React 19 and TypeScript. Designed & developed by Alfa Solution.

## Pages
| URL | Page |
|---|---|
| `/` | Home — hero, collection, craft, world map, lookbook, trade |
| `/collection` | All products, filter: Plain / Woven & jacquard / Embroidered & printed |
| `/collection/[product]` | Product page for each piece (e.g. `/collection/black-vine-shawl`) |
| `/craft` | The fibre, how it is made, care guide |
| `/worldwide` | Dotted world map — India + 15 countries |
| `/lookbook` | Lookbook (international models) |
| `/trade` | Wholesale, export, private label + trade enquiry form |
| `/contact` | Contact details + enquiry form |
| `/faq` | Questions (with FAQ schema for Google) |
| `/enquiry` | The visitor's enquiry list ("bag") + form |
| `/api/enquiry` | Receives forms and emails them to you |

Also included: `sitemap.xml`, `robots.txt`, per-page SEO titles/descriptions, Product + Organization + FAQ structured data, favicon and app icon, 404 page.

## Run it
```bash
npm install
cp .env.example .env.local   # fill in your details
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Go live (recommended: Vercel, free)
1. Push this folder to a GitHub repository.
2. Import it at vercel.com → New Project.
3. Add the variables from `.env.example` under Settings → Environment Variables.
4. Add your domain (e.g. pashminaroyal.com) under Settings → Domains.

Any Node.js host works too (`npm run build && npm start`).

## Enquiries → your inbox
Forms post to `/api/enquiry`. To receive them by email:
1. Create a free account at resend.com and verify your domain.
2. Set `RESEND_API_KEY`, `ENQUIRY_TO` (your inbox) and `ENQUIRY_FROM`.
Without these, enquiries are logged on the server and visitors are offered WhatsApp / email / copy buttons.
The API checks required fields, has a spam honeypot and basic rate-limiting.

## Edit content
- Products, plain shades, sizes, countries, FAQs, lookbook: `lib/data.ts`
- Phone, WhatsApp, email, Instagram, address: `.env.local` (NEXT_PUBLIC_…)
- Product photos: `public/products/` (best at 1000 px wide or more, portrait). Hero fabric background: `public/fab/`.
- Logo files: `public/brand/`, icons: `app/icon.png`, `app/apple-icon.png`
- Add a product: put its photo in `public/products/` and add an entry to `PRODUCTS` in `lib/data.ts`.

## Static preview build
`STATIC_EXPORT=1 npm run build` (after temporarily moving `app/api` out) produces a static `out/` folder. Forms then fall back to WhatsApp / email links.
