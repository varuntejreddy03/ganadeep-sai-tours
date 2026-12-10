# Ganadeep Sai Tours & Travels

Marketing website for Ganadeep Sai Tours & Travels — a 24/7 tours, travels and
cab rental business in KPHB Colony, Hyderabad. The site's job is to turn
visitors into phone calls and WhatsApp enquiries. It is not an online-payment
booking engine.

**Stack:** Vite + React 19 + TypeScript + React Router v7 (framework mode,
pre-rendered static HTML) + Tailwind CSS v4 + shadcn/ui + lucide-react.
Brand: Navy `#0B1F3A` + Gold `#C9A227` only.

## Setup

```bash
npm install
npm run dev      # local development server
npm run build    # pre-rendered static build (runs the sitemap generator first)
npm run sitemap  # regenerate public/sitemap.xml from the data files
npm run typecheck
```

## Where to edit content

All business content lives in data files — no business data is hard-coded in
components. Edit these files to change anything on the site:

| File | What it holds |
| --- | --- |
| `app/data/site.ts` | Business name, phones, WhatsApp number, email, address, hours, social links, site URL, nav links, stats, FAQs, testimonials, Why Choose Us, How It Works |
| `app/data/services.ts` | The 8 services (titles, descriptions, images, what's included, FAQs, linked fleet) |
| `app/data/fleet.ts` | The 6 vehicles (name, models, seats, bags, AC, best for, features, optional starting price) |
| `app/data/packages.ts` | The 8 tour packages (duration, highlights, itinerary, inclusions/exclusions, FAQs) |
| `app/lib/whatsapp.ts` | `buildWhatsAppLink(message)`, `telLink(phone)`, `callLink()` — every CTA goes through these |

Images in the data files are Unsplash placeholders — see the client TODO list
below. Every image URL carries a `// TODO: replace with client photos` comment.

## Deploy (Vercel, static)

- Output directory is `build/client` (see `vercel.json`; `cleanUrls: true`).
- `npm run build` pre-renders every route to static HTML, including every
  `/services/:slug` and `/packages/:slug` page.
- `public/sitemap.xml` is regenerated at build time by
  `scripts/generate-sitemap.mjs` (via the `prebuild` script). It reads the
  slugs from `app/data/*.ts` by regex and writes absolute URLs from
  `site.siteUrl`.
- No database, no auth, no server. Enquiries go via WhatsApp
  (`https://wa.me/917095745037`).

## Client TODO list

Things the client still needs to supply or confirm:

- [ ] **Confirm email** — `manikantasuri03457@gmail.com` in `app/data/site.ts`
      (the enquiry form said `.co`, not `.com`).
- [ ] **Confirm the live domain** — `https://www.ganadeepsaitours.in` in
      `app/data/site.ts` (`siteUrl`).
- [ ] **Client photos** — replace every Unsplash placeholder image in
      `app/data/services.ts`, `app/data/fleet.ts` and `app/data/packages.ts`
      with real photos of the vehicles and trips.
- [ ] **Stats** — confirm the numbers in `app/data/site.ts` (`5000+ Happy
      Travellers`, `50+ Destinations`, `100% Safe Rides`). Do not publish
      numbers that cannot be verified.
- [ ] **Testimonials** — the 4 reviews in `app/data/site.ts` are placeholders;
      replace with real Google reviews (name, trip, rating, text).
- [ ] **Final services / packages list** — confirm the 8 services, 6 vehicles
      and 8 packages match the final offering.
- [ ] **Prices** — `startingPrice` is left empty on fleet and packages, so the
      site shows "Call for best price" / "Get Quote". Supply starting prices
      (and per-km rates, driver allowance, night charges) to show them.
- [ ] **FAQ figures** — the FAQs explain the pricing rules but quote no exact
      rates; confirm the exact per-km rates, driver allowance, advance amount
      and cancellation terms to add them.
