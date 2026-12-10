# Design Notes — Ganadeep Sai Tours & Travels

Research for the new site (Hyderabad cab / tempo-traveller operator).
Studied 10 Dec 2026. All notes are original observations of layout, UX and
structure only — no text, images, logos or code copied from any reference.

Brand constraint for our build: Navy #0B1F3A + Gold #C9A227 only.
Every CTA leads to Call or WhatsApp (+91 70957 45037).

---

## 1. Savaari (savaari.com) — Indian cab aggregator

Note: the homepage itself would not render as readable text on 10 Dec 2026,
so this section is based on its city pages, app-store listing and search
results rather than a live homepage walk-through.

- **Layout & section order:** Booking widget first (trip-type tabs:
  outstation, one-way, local, airport), then a trust strip, then service
  cards by trip type, then fleet by category, then fare tables, then
  city/route content, then FAQ. The order is conversion-first: book, trust,
  choose, check price.
- **Fleet, pricing, packages:** Fleet is grouped by trip need, not by
  model — hatchback / sedan / SUV / tempo traveller, each with a per-km
  rate and a full-day rate. Local hire is sold as fixed hourly bundles
  (4 hrs/40 km, 8 hrs/80 km, 12 hrs/120 km), which is easier to compare
  than open-ended pricing. Fare tables use one row per vehicle class.
- **Trust signals & CTAs:** A single trust strip carries the whole case:
  star rating, customer count, years in business, cities covered, 24x7
  support phone. The phone number appears in the header and beside the
  booking widget. Booking is framed as a 4-step flow (trip type → details
  → vehicle → confirm), which lowers the perceived effort.
- **Typography, spacing, imagery:** Dense, utilitarian, small type and
  tight spacing. Imagery is secondary; the page is mostly forms, tables
  and lists. Almost no animation — speed over decoration.
- **What it does badly:** City pages are near-identical SEO templates
  with the city name swapped in, so long pages repeat the same promises
  in different words. Fare tables are wide and awkward on mobile. The
  sheer number of links, banners and app prompts makes the page feel
  crowded. Trust claims (ratings, customer counts) are stated without
  any visible source or date.

## 2. Tejas Travels (tejastravels.com) — Bangalore tempo-traveller operator

- **Layout & section order:** Hero with a fleet photo and a one-line
  promise, then a trust row (app-store ratings, review count, customer
  count, years), then an occasion-led section (weddings, office trips,
  holidays, airport runs), then fleet by city, then a "why groups book
  us" block, then partner logos, then FAQ. Occasion before fleet is the
  smart move — the visitor recognises their own trip first.
- **Fleet, pricing, packages:** Vehicles are described by group size and
  use ("8 to 20 seats, the most booked size for hill trips") rather than
  by spec sheet. Real numbers are given in the FAQ: a per-km starting
  rate, a full-day city rate, a minimum km per day, and what is NOT
  included (driver allowance, tolls, parking, permits). The quote promise
  is specific: a written quote within 2 hours after a call or WhatsApp.
- **Trust signals & CTAs:** Trust sits high and uses third-party proof
  (store ratings, review counts) plus longevity (in business since 2009,
  founder since 2000) and physical offices. "Call or WhatsApp" is the
  only booking path and it repeats at every section end, with the same
  number. GST invoices are mentioned for corporate clients — a quiet
  trust signal for the business audience.
- **Typography, spacing, imagery:** Plain, readable sans type with
  generous line length limits. One large fleet photo up top, then mostly
  text cards. Spacing is even and the page breathes, but nothing is
  visually distinctive.
- **What it does badly:** The footer and nav are overloaded ("Book Now"
  appears several times, nav has a "More" overflow). Partner logos are a
  wall of small images with no context. Prices live only in the FAQ,
  so a visitor scanning fleet cards never sees a number. The hero has no
  booking form — the visitor must scroll or call to start.

## 3. HurryUp Cabs — Urbania on Rent (hurryupcabs.com/urbania-on-rent)

- **Layout & section order:** Hero with use cases, a four-badge trust
  row, a 4-step booking strip, a vehicle grid, a price section, then
  one section per use case (wedding, corporate, group, employee,
  airport), then a fleet spec list. Use-case sections are the strongest
  idea here: each one names the occasion, the vehicle and the practical
  benefit.
- **Fleet, pricing, packages:** Every vehicle card shows the same three
  facts — photo, seats, luggage — which makes comparison instant. A
  second fleet list adds seat layout (2x1 reclining), AC, airbags and
  USB charging, plus a per-km rate and an 8 hr/80 km day rate. Packages
  are hourly, daily and monthly, and the page offers a "name your price"
  option.
- **Trust signals & CTAs:** Four short badges (verified drivers, 24x7
  support, transparent pricing, on-time service) sit right under the
  hero. The phone number is in the hero copy. The 4-step strip (mobile
  number → ride details → vehicle → confirm) tells the visitor exactly
  how little work booking takes.
- **Typography, spacing, imagery:** Bold headings, short paragraphs,
  lots of white space between blocks. Vehicle photos are clean
  cut-outs on plain backgrounds, which suits a fleet page better than
  busy lifestyle shots.
- **What it does badly:** The same vehicles are listed three times with
  slightly different wording, so the page feels twice as long as it is.
  Prices are shown as bare numbers ("41.8") with no unit or label, so
  the reader has to guess per-km. There is no per-card CTA — the
  visitor must scroll back up to act. Placeholder junk text made it
  onto the live page. Twenty-plus near-identical cards with no filter
  (by seats, by occasion, by price) is a wall, not a catalogue.

## 4. Abercrombie & Kent (abercrombiekent.com) — luxury travel brand

- **Layout & section order:** Full-screen video hero with one short
  line, then a "where do you want to go" search, then stay/ways-to-travel
  sections, then a founder quote, then a responsibility/philanthropy
  story, then "why travel with us". The first screen sells a feeling;
  the practical stuff (destinations, trip types) comes second.
- **Fleet, pricing, packages:** No fleet and no prices — the product is
  a journey, shown as a destination card with one image, one line and
  one action. Trips are grouped by idea (safaris, river journeys,
  private villas) rather than by price or duration, which keeps the
  focus on the experience.
- **Trust signals & CTAs:** Heritage is the trust signal ("since
  1962", founder story, 60+ years). A utility bar above the nav states
  when the phone line is answered — a small, specific promise that
  beats a generic "call us". One primary action per section, never two
  competing buttons.
- **Typography, spacing, imagery:** Oversized serif headlines over
  full-bleed photography and film, huge margins, one idea per screen.
  Restraint is the whole look: a muted palette, generous letter
  spacing, slow fades, no clutter. Images are editorial — a single
  person in a vast landscape, not a crowded group shot.
- **What it does badly:** The hero is so devoted to storytelling that
  service navigation is buried; a visitor who already knows what they
  want has to work to find it. Full-screen video is heavy and slow on
  mobile data. The site assumes the visitor already trusts the brand,
  so there is almost no practical reassurance (what is included, how
  booking works, what it costs) above the fold.

## 5. andBeyond (andbeyond.com) — luxury safari operator

Note: the site is heavily script-driven and returned almost no readable
text on 10 Dec 2026; observations below combine the fetched fragment
with the brand's widely documented design approach.

- **Layout & section order:** One sentence over a sunrise image, then
  a single prompt ("start with where"), then destinations grouped by
  continent. The order is feeling → place → lodge → journey. Nothing
  competes with the hero.
- **Fleet, pricing, packages:** Lodges and camps are the product, each
  presented as a place with a mood rather than a spec list. No prices
  on the homepage at all — the enquiry is the product, and the site is
  built to earn it.
- **Trust signals & CTAs:** Conservation and community work is woven
  into the story rather than bolted on as a badge. The address and phone
  are in the footer, and the header carries a single enquiry action.
  Trust comes from consistency of imagery and copy, not from numbers.
- **Typography, spacing, imagery:** Considered serif type, wide
  letter spacing, ivory/near-black/gold restraint, enormous imagery
  with almost no overlay text. Motion is slow and subtle. The visual
  rule is one image, one message, lots of air.
- **What it does badly:** Almost nothing is readable without
  JavaScript, which hurts search visibility and low-end phones. The
  absence of any practical information (prices, what is included,
  how to book) means a price-sensitive visitor bounces immediately.
  The site is built for dreaming, not for deciding.

---

## Patterns to Apply (for Ganadeep Sai Tours)

1. **Book first, browse second.** Put the trip-type choice (outstation /
   local / airport / one-way) and a Call + WhatsApp action in the hero,
   visible without scrolling — the Savaari/Tejas lesson.
2. **One trust strip, high up, with specific facts.** Star rating,
   trips done, years, and the 24x7 number in a single row. Use real
   numbers only; no invented stats.
3. **Occasion before fleet.** Lead with the visitor's trip (wedding,
   family outing, airport, pilgrimage, corporate) and let each occasion
   point at the right vehicle — the Tejas/HurryUp pattern.
4. **Fleet cards with three facts only:** photo, seats, and one day-rate
   or per-km rate, plus a Call/WhatsApp button on every card. No card
   without an action (the HurryUp mistake).
5. **Fixed local-hire bundles.** Sell local trips as 4 hrs/40 km,
   8 hrs/80 km, 12 hrs/120 km packages, exactly as Savaari does —
   families compare bundles far more easily than per-km maths.
6. **Say what is NOT included.** Tejas earns trust by listing driver
   allowance, tolls, parking and permits up front. Put the exclusions
   next to the price, not in fine print.
7. **A 3–4 step "how booking works" strip.** One line per step
   (call/WhatsApp → quote → confirm → travel). It makes a phone
   enquiry feel effortless, and it costs one row of the page.
8. **Luxury spacing, local copy.** Borrow the A&K/andBeyond discipline:
   one idea per section, big serif or clean display headlines, generous
   margins, one full-width photo per section — but keep the words plain
   and practical for a Hyderabad family, not poetic.
9. **One primary action per section.** Never two competing buttons.
   Call and WhatsApp are the same intent; show them as a pair, and
   make the pair sticky on mobile.
10. **FAQ with real numbers.** Answer the price, minimum-km, advance
    and cancellation questions with actual figures (Tejas style), not
    with "contact us for details".

## Anti-Patterns to Avoid

1. **Repeating the same content in different words** to fill the page
   (Savaari city pages, HurryUp's triple fleet list). Say it once.
2. **Prices without units or context** — a bare number with no per-km,
   per-day or "what is included" label is worse than no price.
3. **Cards and sections with no CTA.** Every fleet card, package and
   route must end in Call or WhatsApp; never make the visitor scroll
   back up to act.
4. **Cluttered headers and footers** — repeated "Book Now" buttons,
   "More" overflow menus, walls of unexplained logos. One nav, one
   phone number, one action.
5. **Heavy hero video and JS-only content.** A slow first screen loses
   a mobile visitor before the trust strip loads. Use a fast photo
   hero, pre-rendered HTML, and keep the page usable with scripts off.
6. **Trust claims without proof.** Ratings, counts and "since" years
   need a source or they read as decoration. If a number cannot be
   verified, leave it out.
