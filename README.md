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
| `app/data/site.ts` | Business name, phones, WhatsApp number, email, address, hours, social links, site URL, nav links, How It Works |
| `app/data/services.ts` | The 8 services (titles, descriptions, images, what's included, FAQs, linked fleet) |
| `app/data/fleet.ts` | The 6 vehicles (name, models, seats, bags, AC, best for, features, optional starting price) |
| `app/data/packages.ts` | The 8 tour packages (duration, highlights, itinerary, inclusions/exclusions, FAQs) |
| `app/lib/whatsapp.ts` | `buildWhatsAppLink(message)`, `telLink(phone)`, `callLink()` — every CTA goes through these |

Images are placeholders (Wikimedia Commons, credited in `app/data/credits.ts`, and Unsplash) — see the client TODO list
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

See [CLIENT_CONFIRM.md](CLIENT_CONFIRM.md).
