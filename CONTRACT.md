# Build Contract — Ganadeep Sai Tours & Travels

Read PROMPT.md and DESIGN-NOTES.md first. This file is the **single source of
truth for interfaces** so parallel work integrates cleanly. Do not change the
export names, file paths, or type shapes below without updating this file.

## Stack
- Vite + React 19 + TypeScript (strict) + React Router v7 framework mode.
- Tailwind CSS v4, CSS-first config in `app/app.css` (already themed: navy
  `#0B1F3A`, gold `#C9A227`, cream `#F8F6F1`, fonts Cinzel display / Inter sans).
  Use utilities `bg-navy-800`, `text-gold-500`, `bg-cream`, `font-display`, etc.
  Semantic shadcn tokens also exist: `bg-primary`, `bg-card`, `text-muted-foreground`,
  `border-border`, `bg-accent`, `ring-ring`.
- `app/lib/utils.ts` already exports `cn(...)` (clsx + tailwind-merge). Import it
  in every ui component.
- Brand: Navy #0B1F3A + Gold #C9A227 ONLY. No other colours.
- Every CTA goes to Call (`tel:`) or WhatsApp (`https://wa.me/917095745037`).
  Never hard-code business data in components — import from `app/data/*`.
- Images: Unsplash only (verified HTTP 200, see list below). Every `<img>` gets
  explicit `width`/`height` + `loading="lazy"` (hero: `fetchpriority="high"`).
  Mark every Unsplash URL `// TODO: replace with client photos`.

## Data files (app/data/)

### site.ts
```ts
export const site = {
  name: "Ganadeep Sai Tours & Travels",
  shortName: "Ganadeep Sai Tours",
  tagline: "Your Journey, Our Responsibility",
  phones: ["+91 70957 45037", "+91 99665 55467"],
  primaryPhone: "+91 70957 45037",
  whatsapp: "917095745037",
  // TODO: confirm with client — form said ".co"
  email: "manikantasuri03457@gmail.com",
  address: "KPHB Colony, Hyderabad, Telangana",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=KPHB+Colony+Hyderabad+Telangana",
  hours: "Open 24/7 — 365 days",
  instagram: "https://www.instagram.com/ganadeep_sai_tours",
  facebook: "",
  linkedin: "",
  // TODO: confirm the live domain with the client
  siteUrl: "https://www.ganadeepsaitours.in",
};
export const navLinks: { to: string; label: string }[] = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/fleet", label: "Fleet" },
  { to: "/packages", label: "Packages" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];
// TODO: confirm numbers with client
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 5000, suffix: "+", label: "Happy Travellers" },
  { value: 24, suffix: "/7", label: "Support, 365 days" },
  { value: 50, suffix: "+", label: "Destinations" },
  { value: 100, suffix: "%", label: "Safe Rides" },
];
export const faqs: { q: string; a: string }[]; // 8 questions (pricing, driver allowance, tolls/parking, advance, cancellation, night charges, outstation per-km)
export const testimonials: { name: string; trip: string; rating: number; text: string }[]; // TODO: placeholder reviews
export const whyChooseUs: { title: string; text: string }[]; // 6 items per PROMPT §5.7
export const howItWorks: { step: string; title: string; text: string }[]; // 3 steps per PROMPT §5.8
```

### services.ts (8 services, slugs below — do not change slugs)
Slugs + titles: `local-cab` Local Cab Rentals (8 hrs/80 km) · `outstation-trips`
Outstation Trips · `airport-transfer` Airport Pickup & Drop (RGIA Shamshabad) ·
`tempo-traveller` Tempo Traveller Hire · `tour-packages` Tour Packages ·
`pilgrimage-tours` Pilgrimage Tours · `corporate-transport` Corporate & Employee
Transport · `wedding-cars` Wedding & Event Cars.
```ts
import type { LucideIcon } from "lucide-react";
export type Service = {
  slug: string; title: string; short: string; description: string;
  icon: LucideIcon; image: string; imageAlt: string;
  included: string[]; bestFor: string;
  faqs: { q: string; a: string }[]; // 3 per service
  fleetSlugs: string[]; // refs into fleet.ts
};
export const services: Service[] = [ /* 8 */ ];
export function getService(slug: string): Service | undefined;
```

### fleet.ts (6 vehicles, slugs below)
Slugs: `sedan` Sedan (Dzire/Etios) · `suv` SUV (Ertiga) · `innova-crysta`
Innova Crysta · `tempo-traveller` Tempo Traveller · `urbania` Urbania (premium) ·
`mini-bus` Mini Bus.
```ts
export type FleetVehicle = {
  slug: string; name: string; models: string;
  seats: number;        // passenger seats for the filter: 4, 6, 7, 12, 12, 20
  seatsLabel: string;   // "4+1", "6+1", "7+1", "12+1", "12+1", "20+1"
  bags: number; ac: boolean; bestFor: string;
  image: string; imageAlt: string;
  startingPrice?: number; // INR; when absent show "Call for best price"
  features: string[];
};
export const fleet: FleetVehicle[] = [ /* 6 */ ];
export function getVehicle(slug: string): FleetVehicle | undefined;
```

### packages.ts (8 packages, slugs below)
Slugs: `hyderabad-city-tour` Hyderabad City Sightseeing · `ramoji-film-city`
Ramoji Film City · `tirupati-darshan` Tirupati Darshan · `srisailam` Srisailam ·
`yadagirigutta` Yadagirigutta · `vijayawada-kanaka-durga` Vijayawada Kanaka Durga ·
`araku-valley` Araku Valley · `goa-trip` Goa.
```ts
export type Package = {
  slug: string; title: string; duration: string; // "1 day", "2 days 1 night"
  highlights: string[]; image: string; imageAlt: string;
  startingPrice?: number;
  itinerary: { day: string; title: string; text: string }[];
  inclusions: string[]; exclusions: string[];
  faqs: { q: string; a: string }[]; // 3 per package
};
export const packages: Package[] = [ /* 8 */ ];
export function getPackage(slug: string): Package | undefined;
```

### lib/whatsapp.ts
```ts
import { site } from "../data/site";
export function buildWhatsAppLink(message: string): string;
  // `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
export function telLink(phone: string): string; // strip spaces: "tel:+917095745037"
export function callLink(): string; // telLink(site.primaryPhone)
```

## UI components (app/components/ui/) — canonical shadcn APIs
Hand-written shadcn-style on Radix primitives (already installed). One file per
component, same export names as shadcn:
- `button.tsx` → `Button`, `buttonVariants` (variants: default, secondary,
  outline, ghost, link; sizes: default, sm, lg, icon). Primary = navy bg,
  gold hover. Use `class-variance-authority`.
- `card.tsx` → `Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter`.
- `tabs.tsx` → `Tabs, TabsList, TabsTrigger, TabsContent` (Radix Tabs).
- `accordion.tsx` → `Accordion, AccordionItem, AccordionTrigger, AccordionContent`
  (Radix Accordion).
- `sheet.tsx` → `Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle,
  SheetDescription, SheetClose` (Radix Dialog, side="right").
- `dialog.tsx` → `Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogClose` (Radix Dialog).
- `select.tsx` → `Select, SelectTrigger, SelectValue, SelectContent, SelectItem`
  (Radix Select).
- `input.tsx` → `Input`. `textarea.tsx` → `Textarea`.
- `popover.tsx` → `Popover, PopoverTrigger, PopoverContent` (Radix Popover).
- `calendar.tsx` → `Calendar` (react-day-picker, shadcn style, single mode).
- `sonner.tsx` → `Toaster` (sonner).

## Shared components (app/components/shared/)
- `SectionHeading.tsx` → `SectionHeading({ eyebrow, title, description?, align?: "left"|"center", dark?: boolean })`.
- `ServiceCard.tsx` → `ServiceCard({ service }: { service: Service })`, links to `/services/${slug}`.
- `FleetCard.tsx` → `FleetCard({ vehicle }: { vehicle: FleetVehicle })` — image,
  seats/bags/AC, best-for, Call + WhatsApp buttons (WhatsApp pre-filled with vehicle name).
- `PackageCard.tsx` → `PackageCard({ pkg }: { pkg: Package })` — image, duration
  badge, "Starting ₹X" or "Get Quote", Enquire button (WhatsApp pre-filled).
- `CTAButtons.tsx` → `CTAButtons({ whatsappMessage, size?: "default"|"lg", className? })`
  renders Call + WhatsApp pair; also export `CallButton` and `WhatsAppButton`.
- `WhatsAppFab.tsx` → `WhatsAppFab()` fixed bottom-right, pulse animation.
- `MobileActionBar.tsx` → `MobileActionBar()` fixed bottom bar, `md:hidden`,
  two halves Call | WhatsApp.

## Layout (app/components/layout/)
- `Navbar.tsx` → `Navbar()`. Sticky. Transparent over hero on `/` (white logo
  `/brand/logo-horizontal-white.svg`) until scrollY > 40, then solid white
  (`/brand/logo-horizontal.svg`) + shadow. On other pages always solid white.
  Links from `navLinks`. Gold "Call Now" button (tel). Mobile: Sheet menu.
  Height h-16 md:h-20. Logo img h-9 md:h-10 w-auto.
- `Footer.tsx` → `Footer()`. Navy (`bg-navy-900`) footer. White logo
  `/brand/logo-full-white.svg` (h-12). Short about line, quick links, services
  list (from data), contact (tel links, mailto, address + Maps link), social
  icons (render only non-empty: instagram/facebook/linkedin), "Open 24/7" badge,
  copyright `© {year} Ganadeep Sai Tours & Travels. All rights reserved.`

## Sections (app/components/sections/) — composed by the home route
- `Hero.tsx` → `Hero()` full-height hero image + navy gradient overlay, headline
  "Your Journey, Our Responsibility", subline per PROMPT §5.2, trust chips
  (24/7 Available, Verified Drivers, Clean AC Vehicles, Transparent Pricing),
  `QuickEnquiry` card on the right (desktop) / below (mobile).
- `QuickEnquiry.tsx` → `QuickEnquiry()` tabs Local / Outstation / Airport /
  Tour Package; fields pickup, drop, date (Popover+Calendar), time, vehicle
  (Select from fleet names + "Any"), name, phone; React Hook Form + Zod; on
  submit builds a WhatsApp message and opens `buildWhatsAppLink(msg)` in a new
  tab + Sonner toast "Opening WhatsApp…". Validation: name required, phone
  10-digit Indian number.
- `Stats.tsx` → `Stats()` navy strip, animated count-up from `site.stats`
  (use Motion `useInView` + rAF count-up; respect prefers-reduced-motion).
- `ServicesGrid.tsx`, `FleetCarousel.tsx` (horizontal scroll, snap),
  `PackagesGrid.tsx`, `WhyChooseUs.tsx` (navy/gold split), `HowItWorks.tsx`
  (3 steps), `Testimonials.tsx` (carousel, placeholder TODO),
  `FaqSection.tsx` (Accordion from `site.faqs`), `CtaBanner.tsx` (navy + gold
  border, "Planning a trip? Talk to us now — we're awake when you are.").

## Routes (app/routes/) + config
- `routes.ts`: `index("routes/_index.tsx")`, `route("services", "routes/services.tsx")`,
  `route("services/:slug", "routes/services.$slug.tsx")`, `route("fleet", ...)`,
  `route("packages", ...)`, `route("packages/:slug", ...)`, `route("about", ...)`,
  `route("contact", ...)`, `route("privacy-policy", ...)`, `route("terms", ...)`,
  `route("cancellation-policy", ...)`, `route("*", "routes/$.tsx")`.
- `react-router.config.ts`: `ssr: false` + `prerender: ["/", "/services",
  "/fleet", "/packages", "/about", "/contact", "/privacy-policy", "/terms",
  "/cancellation-policy", ...services.map(s => `/services/${s.slug}`),
  ...packages.map(p => `/packages/${p.slug}`)]` (import slugs from `app/data`).
- `app/root.tsx`: `App()` renders `<Navbar /><Outlet /><Footer /><WhatsAppFab />
  <MobileActionBar /><Toaster />`; `Layout` keeps the html shell; `links` wires
  favicon.ico, favicon.svg, apple-touch-icon, manifest, theme-color #0B1F3A,
  og-image; `meta` has default title/description/OG/Twitter; branded
  `ErrorBoundary` (navy, logo, "Something went wrong" + Home link).
- Every route exports `meta` (title pattern `{Page} | Ganadeep Sai Tours &
  Travels – Cabs & Tour Packages in Hyderabad`, description, OG, Twitter,
  canonical via `site.siteUrl`) and injects JSON-LD in the component
  (`TravelAgency` + `LocalBusiness` on home; `FAQPage` on FAQ-bearing pages;
  `Product`/`TouristTrip` optional on detail pages). Never hard-code the domain
  outside `site.siteUrl`.
- `contact.tsx`: full enquiry form (RHF + Zod, sends via WhatsApp), embedded
  Google Map iframe for KPHB Colony (use `https://www.google.com/maps?q=KPHB+Colony+Hyderabad&output=embed`),
  contact cards, both phone numbers.
- `$.tsx`: branded 404 (navy, logo, "Page not found", Home + Call buttons).

## Infra (public/ + scripts/)
- `public/robots.txt` (allow all, Sitemap: {siteUrl}/sitemap.xml),
  `public/manifest.webmanifest` (name, short_name, theme #0B1F3A, icons
  android-chrome-192/512), `vercel.json` (static: `{ "outputDirectory":
  "build/client", "cleanUrls": true }` — add only if the build needs it).
- `scripts/generate-sitemap.mjs`: Node script that imports the data slugs and
  writes `public/sitemap.xml` (all static + dynamic routes, absolute URLs from
  `site.siteUrl`). Run it via `npm run sitemap` and chain it before build:
  `"prebuild": "node scripts/generate-sitemap.mjs"`.
- `README.md`: setup, `npm run dev/build`, where to edit content (app/data/*),
  deploy notes (Vercel static, build/client).

## Images (Unsplash — all verified HTTP 200 on 10 Dec 2026)
Base: `https://images.unsplash.com/photo-<id>?q=80&w=1600&auto=format&fit=crop`
(cards use `w=1200`, hero uses `w=1920`). Do NOT use
`photo-1568495286054-60c78a4c9b3a` (404).
- Hero: `photo-1469854523086-cc02fe5d8800` (highway van, golden hour)
- About: `photo-1533473359331-0135ef1b58bf` (car on open road)
- Fleet — sedan `photo-1502877338535-766e1452684a` · suv
  `photo-1552519507-da3b142c6e3d` · innova-crysta `photo-1493238792000-8113da705763`
  · tempo-traveller `photo-1544620347-c4fd4a3d5957` · urbania
  `photo-1449965408869-eaa3f722e40d` · mini-bus `photo-1503736334956-4c8f8e92946d`
- Packages — hyderabad-city-tour `photo-1587474260584-136574528ed5` ·
  ramoji-film-city `photo-1524492412937-b28074a5d7da` · tirupati-darshan
  `photo-1548013146-72479768bada` · srisailam `photo-1561361513-2d000a50f0dc` ·
  yadagirigutta `photo-1570125909232-eb263c188f7e` · vijayawada-kanaka-durga
  `photo-1595658658481-d53d3f999875` · araku-valley `photo-1561361058-c24cecae35ca`
  · goa-trip `photo-1512343879784-a960bf40e7f2`
- Services (detail heroes) — local-cab `photo-1489824904134-891ab64532f1` ·
  outstation-trips `photo-1469854523086-cc02fe5d8800` · airport-transfer
  `photo-1436491865332-7a61a109cc05` (NOT verified — replace with
  `photo-1533473359331-0135ef1b58bf`) · tempo-traveller `photo-1544620347-c4fd4a3d5957`
  · tour-packages `photo-1524492412937-b28074a5d7da` · pilgrimage-tours
  `photo-1548013146-72479768bada` · corporate-transport
  `photo-1502877338535-766e1452684a` · wedding-cars `photo-1519741497674-611481863552`
  (NOT verified — replace with `photo-1519225421980-715cb0215aed`, also NOT
  verified — instead reuse `photo-1552519507-da3b142c6e3d`). **Rule: only use
  IDs from the verified list above; reuse across categories is allowed.**
- CTA banner background: reuse the hero image.
- Every image URL in data files carries a `// TODO: replace with client photos`
  comment nearby. Alt text: plain, descriptive, no keyword stuffing.

## Quality gates (before reporting done)
- `npm run build` zero errors, zero warnings (fix or justify every warning).
- Every route pre-rendered: `build/client/<route>/index.html` (or `.html`) exists
  and contains real page text (grep for the page H1/title, not just `<div id="root">`).
- No `console.log`, no placeholder `lorem ipsum`, no copied text from references.
