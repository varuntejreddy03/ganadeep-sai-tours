# To confirm with the client

Nothing below is on the site as a proven fact. Placeholders need a yes, a correction or a photo.

## Contact
- Email: the intake said `.co`; the site uses `manikantasuri03457@gmail.com`.
- Domain: `www.ganadeepsaitours.in` (in `app/data/site.ts`) does not resolve yet.
- Full street address in KPHB Colony.

## Offering (all placeholder content in `app/data/`)
- Services, including GST billing and monthly corporate contracts (GST was removed from the site).
- Vehicles: models, seat and bag counts, AC, features, whether Urbania and Mini Bus are really offered.
- Packages: itineraries, durations, inclusions, exclusions.
- Prices: per-km rate, minimum km per day, local package rate, driver allowance, night charge.

## Policies (invented figures were removed)
- Advance: amount, when the balance is due, UPI.
- Cancellation and refund rules, with hours and percentages.
- Whether tolls, parking and permits are extra (the site says they are).

## Trust (removed until supplied)
- Real numbers (travellers, destinations, years).
- Real Google reviews, with permission to quote.
- Driver verification, vehicle servicing, licences or registration.
- The business story for the About page.

## Photos
- Real vehicles (especially Urbania), the team, and a Hyderabad hero image.
  Current ones are Wikimedia Commons and Unsplash placeholders.

## Home page redesign (2026-12-11)
- Tour prices for all 8 tours (nothing is shown until `startingPrice` is set in `app/data/packages.ts`):
  Hyderabad City Sightseeing, Ramoji Film City, Tirupati Darshan, Srisailam, Yadagirigutta, and the three others on the tours page.
- "Reply on WhatsApp in a few minutes" is under the booking form. Confirm the reply time or remove it.
- "No booking fee" is NOT on the site. Confirm it before it is added.
- "Your driver arrives at the agreed time and place" and "We suggest a vehicle and confirm the fare before you book".
- Open 24/7, 365 days; AC on all six vehicles; airport pickups at RGIA.
- Clean photos (`REPLACE_WITH_CLEAN_PHOTO`): Sedan, SUV, Innova Crysta, Tempo Traveller, Urbania, Mini Bus.
  The current ones are free web photos that show number plates, stickers or other operators' lettering,
  and the Urbania card shows a Force Traveller.
- Hero photo: a bright, sharp Hyderabad or car-on-road shot at golden hour. Now: a road at sunset, by Rishabh Pandoh on Unsplash; not Hyderabad.
- Service photos, all free web stand-ins that should become the business's own:
  local (taxi with a visible plate), outstation (Outer Ring Road from above), airport (a different city's terminal, not RGIA),
  tempo traveller, tours (Golconda Fort), pilgrimage (bus on the Tirumala road), corporate (a plain white sedan, not at an office),
  wedding (a decorated car photographed outside India).
- Tour photos: Yadagirigutta now shows the old gopuram; confirm it is acceptable or send a current photo. Ramoji is still soft.
- Vehicle photos differ in framing and background; a colour filter cannot make them one shoot.

## Client redesign brief (2026-12-12)
- **Real vehicle photos**: only the Urbania received so far (see below).
- **Customer reviews**: none given, so none shown. Add real ones (name and text) to `reviews` in `app/data/site.ts`. Do not add a star rating unless it matches their Google profile.
- **Google reviews link**: currently a Google Maps search for the business (`reviewsUrl` in `app/data/site.ts`). Send the direct Google review link.
- **Telugu text**: written by us for the client to check, in `app/data/telugu.ts`. Anything not listed there (tour details, inner page paragraphs) stays in English.
- **Ertiga**: the brief lists it as its own vehicle; the site has it under SUV (6+1). Confirm.
- **Tour list**: the brief shows Arunachalam, Sabarimala, Rameswaram, Kerala and Karnataka tours. The site has our own eight tours; confirm which to offer and send photos.
- **Email** on the site is still the unconfirmed one (see above).

## Client changes (2026-12-12, second round)
- Urbania photo received and used (`public/vehicles/`). Still needed: Sedan, Ertiga, Innova, Tempo Traveller, 20 and 22 seater photos.
- "Final approved logo": the site uses the logo we already have. The reference design shows a different one (gold van). Ask for the approved logo file.
- Gallery photos other than the Urbania are free-licensed (see /photo-credits). We did not copy photos from Google search, which are usually copyrighted.
- Their list skips items 8 and 9. Ask if anything is missing.
- Home hero: the client's Urbania photo placed on an AI-generated (Gemini) road and hills (`public/hero/`). The setting and the seats seen through the windscreen are generated. Ask the client to approve it.
