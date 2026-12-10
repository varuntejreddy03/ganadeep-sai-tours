# Build Prompt: Ganadeep Sai Tours & Travels Website

You are a senior frontend engineer and UI designer. Build a complete, production-ready, mobile-first marketing website for **Ganadeep Sai Tours & Travels**, a 24/7 tours, travels and cab rental business in KPHB Colony, Hyderabad. The site's main job is to turn visitors into **phone calls and WhatsApp enquiries**. It is not an online-payment booking engine.

---

## 1. Tech stack (use the latest stable versions)

- **Vite + React 19 + TypeScript**
- **React Router v7 in FRAMEWORK mode** (`@react-router/dev` Vite plugin) with file-based routes in `app/routes`
- **Pre-render every route to static HTML at build time** using `prerender` in `react-router.config.ts`, with `ssr: false`. The prerender list must include every `/services/:slug` and `/packages/:slug`, generated from the data files. This step is required: the site must be fully crawlable HTML for Google, not an empty SPA shell.
- **SEO per route** through the route `meta` export (title, description, Open Graph, Twitter, canonical) and `links` export
- **Tailwind CSS v4** through the `@tailwindcss/vite` plugin (CSS-first `@theme` config in `app.css`, no `tailwind.config.js`)
- **shadcn/ui** (Vite setup) for Button, Card, Tabs, Accordion, Dialog, Sheet (mobile menu), Select, Input, Textarea, Calendar/Popover (date picker) and Sonner (toasts)
- **Motion** (`motion/react`) for subtle scroll-reveal and hover animations. Respect `prefers-reduced-motion`.
- **lucide-react** for icons
- **React Hook Form + Zod** for the enquiry/booking form
- **Fonts:** self-hosted with `@fontsource`. Use `Cinzel` or `Playfair Display` for headings (matches the serif logo) and `Inter` or `Montserrat` for body text. Preload the heading font.
- **Images:** optimized WebP/AVIF (use `vite-imagetools` or pre-optimized files in `/public`). Every image gets explicit `width`/`height` and `loading="lazy"`. The hero image gets `fetchpriority="high"` and is preloaded.
- Deploy target: **Vercel**, static output (`build/client`). No database, no auth, no server.

## 2. Brand

- Primary navy: `#0B1F3A`. Gold accent: `#C9A227`. Light gold for hovers: `#E3C766`. Off-white background: `#F8F6F1`. Text: `#1A1A1A`, muted `#5B6472`.
- Feel: premium, trustworthy, warm. Think "luxury travel" polish, but simple enough for a local Hyderabad family to use in 5 seconds.
- Gold is the accent only: CTAs, dividers, icons, small highlights. Navy carries headers, the footer and dark sections.
- Rounded-2xl cards, soft shadows, thin gold divider lines, generous whitespace.
- Logo files are in `/public/brand/`:
  - `logo-horizontal.svg` for the navbar on light backgrounds
  - `logo-horizontal-white.svg` for the navbar over the hero or on navy
  - `logo-full-white.svg` for the footer
  - `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `android-chrome-192.png`, `android-chrome-512.png`, `og-image.png`, all wired into `app/root.tsx` `links`/`meta`
  - `theme-color`: `#0B1F3A`

## 3. Business data

Put **all** business data in one file, `app/data/site.ts`, so it's easy to edit later:

```ts
name: "Ganadeep Sai Tours & Travels"
phones: ["+91 70957 45037", "+91 99665 55467"]
whatsapp: "917095745037"
email: "manikantasuri03457@gmail.com"   // CONFIRM with client: form said ".co"
address: "KPHB Colony, Hyderabad, Telangana"
hours: "Open 24/7 — 365 days"
instagram: "https://www.instagram.com/ganadeep_sai_tours"
facebook: ""   // hide icon if empty
linkedin: ""   // hide icon if empty
```

Render any empty social link as nothing. Never show a broken icon.

**Services and packages (placeholder content: client hasn't sent the final list, so keep it data-driven in `app/data/services.ts`, `fleet.ts` and `packages.ts`):**

- **Services:** Local Cab Rentals (8 hrs/80 km), Outstation Trips (one-way and round trip), Airport Pickup & Drop (RGIA Shamshabad), Tempo Traveller Hire, Tour Packages, Pilgrimage Tours, Corporate & Employee Transport, Wedding & Event Cars
- **Fleet:** Sedan (Dzire/Etios, 4+1), SUV (Ertiga, 6+1), Innova Crysta (7+1), Tempo Traveller (12/17 seater), Urbania (premium, 12+1), Mini Bus (on request). Each fleet item has: name, image, seats, bags, AC, a "Best for" line, and an optional `startingPrice` (show "Call for best price" when empty).
- **Popular packages:** Hyderabad City Sightseeing (1 day), Ramoji Film City, Tirupati Darshan, Srisailam, Yadagirigutta, Vijayawada Kanaka Durga, Araku Valley, Goa. Each one has: title, duration, highlights[], image, `startingPrice?`.

Use high-quality royalty-free images (Unsplash) as placeholders and mark them `// TODO: replace with client photos`.

## 4. Pages and routes

1. `/` Home
2. `/services` and `/services/[slug]` (one page per service: hero, what's included, fleet that fits, FAQs, CTA)
3. `/fleet` with vehicle cards and a filter by seats (4 / 7 / 12+)
4. `/packages` and `/packages/[slug]` (itinerary timeline, highlights, inclusions/exclusions, enquiry CTA)
5. `/about`
6. `/contact`
7. `/privacy-policy`, `/terms` and `/cancellation-policy` (simple, standard text)
8. Custom branded 404 page (catch-all `$.tsx` route plus a root `ErrorBoundary`)

Every dynamic route must appear in the `prerender` list (read slugs from `app/data`).

## 5. Home page sections, in order

1. **Sticky navbar:** transparent over the hero with the white logo, turning solid white with the navy logo and a shadow on scroll. Links: Home, Services, Fleet, Packages, About, Contact. A gold **"Call Now"** button on the right. On mobile, a shadcn Sheet menu.
2. **Hero:** full-height image of a highway or Hyderabad landmark (Charminar or Golconda at golden hour) under a navy gradient overlay.
   - Headline: "Your Journey, Our Responsibility". Subline: "Trusted cabs, tempo travellers & tour packages from Hyderabad — available 24/7, 365 days."
   - **Quick enquiry card** on the right on desktop and below the text on mobile. It has tabs (**Local / Outstation / Airport / Tour Package**) and fields for pickup, drop, date and time, vehicle type, name and phone. On submit it builds a pre-filled **WhatsApp message** and opens `https://wa.me/917095745037?text=...`. No backend needed.
   - Trust chips: "24/7 Available", "Verified Drivers", "Clean AC Vehicles", "Transparent Pricing"
3. **Stats strip (navy):** animated count-up numbers, for example "5000+ Happy Travellers", "24/7 Support", "50+ Destinations", "100% Safe Rides". Mark these `// TODO: confirm numbers with client`.
4. **Services grid:** 8 cards, each with a gold icon, title, one line of text and a "Learn more →" link.
5. **Our fleet:** horizontal scroll or carousel of vehicle cards showing image, seats and bags icons, AC badge and two buttons: **Call** and **WhatsApp**.
6. **Popular tour packages:** image cards with a duration badge, a "Starting ₹X" label (or "Get Quote"), and an Enquire button.
7. **Why choose us:** 6 points: 24/7 & 365 days, experienced local drivers, well-maintained vehicles, no hidden charges, on-time pickup, customised trips. Use the navy and gold split layout.
8. **How it works:** 3 steps: Call/WhatsApp → Confirm vehicle & fare → Enjoy your trip.
9. **Testimonials:** carousel of placeholder Google-style review cards with stars, name and trip. Mark them `TODO`.
10. **FAQ:** shadcn Accordion with 6–8 questions on pricing, driver allowance, tolls and parking, advance payment, cancellation, night charges and outstation per-km rules.
11. **CTA banner:** navy background with a gold border: "Planning a trip? Talk to us now — we're awake when you are." Buttons: Call and WhatsApp.
12. **Footer (navy):** white logo, a short about line, quick links, services, contact details (click-to-call, mailto, address with a Google Maps link), social icons, the "Open 24/7" badge and the copyright line.

## 6. Conversion features (must-have)

- **Floating WhatsApp button** at bottom-right with a pulse animation on every page.
- **Mobile bottom action bar** (below the `md` breakpoint) that's fixed, with two halves: Call | WhatsApp.
- Every phone number is a `tel:` link. Show both numbers on the contact page.
- Each vehicle and package "Enquire" button opens WhatsApp with a message pre-filled with that vehicle or package name.
- The contact page has the full enquiry form (React Hook Form + Zod) that sends via WhatsApp, an embedded Google Map for KPHB Colony, and contact cards.

## 7. SEO and performance

- Per-route `meta` export with title, description, Open Graph and Twitter tags. Use `og-image.png`.
- Title pattern: `{Page} | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad`
- Target local keywords naturally: "car rental KPHB", "cabs in Kukatpally", "tempo traveller hire Hyderabad", "outstation cabs Hyderabad", "Hyderabad airport cab", "Tirupati tour package from Hyderabad".
- **JSON-LD:** `TravelAgency` + `LocalBusiness` with name, phones, address, `openingHours: "Mo-Su 00:00-23:59"`, `sameAs` [Instagram] and logo. Add `FAQPage` schema on pages with FAQs. Inject JSON-LD with a `<script type="application/ld+json">` in the route component so it lands in the pre-rendered HTML.
- Generate `sitemap.xml` at build time from the route list and data files (small Node script or `vite-plugin-sitemap`). Put `robots.txt` and `manifest.webmanifest` in `/public`.
- Lighthouse target: 95+ on Performance, Accessibility, Best Practices and SEO on mobile. LCP hero image is preloaded with `fetchpriority="high"`. Route-level code splitting stays on (the default). No layout shift.
- Accessibility: semantic HTML, alt text on every image, visible gold focus rings, WCAG AA contrast (gold text only on navy, never small gold text on white).

## 8. Code quality

- Folder structure: `app/routes`, `app/components/{layout,sections,ui,shared}`, `app/data`, `app/lib` (with `whatsapp.ts` helper `buildWhatsAppLink(message)`)
- Reusable components: `SectionHeading` (gold eyebrow text + navy title + gold underline), `ServiceCard`, `FleetCard`, `PackageCard`, `CTAButtons`, `WhatsAppFab`, `MobileActionBar`
- No hard-coded business data inside components. Everything comes from `app/data/*`.
- ESLint + Prettier, strict TypeScript, and a clean `npm run build` with zero errors and zero warnings.
- A README with setup and deploy steps, plus a note on where to edit content.

## 9. Deliverables

Build the full project and run `npm run build`. Confirm that `build/client` contains a pre-rendered `index.html` for every route with the real page content inside it (not an empty `<div id="root">`). Add a `vercel.json` if Vercel needs one for static output. Then list:
1. The file tree
2. Every `TODO` the client still needs to supply (photos, final services list, prices, stats, testimonials, email confirmation)
