import type { MetaFunction } from "react-router";
import { site } from "../data/site";

const title =
  "Terms & Conditions | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Terms and conditions of Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad — booking, fares, advance payment, driver allowance, tolls and your responsibilities as a traveller.";
const canonical = `${site.siteUrl}/terms`;
const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: canonical },
];

export default function Terms() {
  return (
    <div className="pb-20 md:pb-0">
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-white/75">Last updated: 10 December 2026</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <p className="leading-relaxed text-muted-foreground">
          These terms apply to every booking made with Ganadeep Sai Tours
          &amp; Travels, KPHB Colony, Hyderabad (“we”, “us”, “our”). By
          confirming a booking on call or WhatsApp, you agree to these
          terms. If anything is unclear, please ask us before you confirm —
          we would rather explain it than have a misunderstanding on the day
          of the trip.
        </p>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            1. Booking
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Bookings are made by phone or WhatsApp. There is no online
            payment or booking engine on this website. A booking is confirmed
            only when we have agreed the vehicle, fare, date and timings with
            you and received the advance, where an advance applies. We send
            the driver and vehicle details on WhatsApp before the trip.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            2. Fares and payment
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            The fare is quoted upfront before you confirm, based on the
            vehicle, distance, duration and route. The agreed fare does not
            change afterwards. Tolls, parking charges, inter-state permits
            and any night charge are extra at actual cost, and a driver
            allowance applies on outstation and multi-day trips — all of
            these are explained in the quote before you confirm. A small
            advance confirms the booking; the balance is paid at the end of
            the trip. We never ask for full payment in advance.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            3. Vehicles and drivers
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We provide clean, air-conditioned vehicles with experienced,
            verified drivers. In the rare case that the booked vehicle is
            unavailable due to a breakdown or an emergency, we will arrange a
            vehicle of the same or a higher class, or inform you in advance
            and offer a refund of the advance. The driver follows the route
            and timings agreed for the trip; changes during the trip are
            possible where the route and time allow, and any extra distance
            or hours are charged at the rate quoted before the change.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            4. Your responsibilities
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Please be ready at the agreed pickup time, carry valid
            identification and any tickets (for example darshan or entry
            tickets) needed for your trip, and look after your luggage and
            belongings — we are not responsible for items left in the vehicle
            after the trip, though we will do our best to return anything you
            report quickly. Smoking and the consumption of alcohol inside the
            vehicle are not permitted. Please treat the driver and the
            vehicle with respect; the driver may refuse or end a trip if a
            passenger behaves in a way that is unsafe or unlawful.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            5. Delays and things beyond our control
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We plan for traffic and arrive on time, but we are not liable for
            delays caused by traffic, road closures, weather, strikes,
            vehicle breakdowns or other events beyond our control, nor for
            missed flights, trains or darshan slots that result from such
            delays. Where a delay is our fault, we will do our best to make
            it right — for example by rescheduling the trip at no extra cost.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            6. Cancellation
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Cancellations and rescheduling are covered by our cancellation
            policy. In short: tell us as early as you can, and we will try
            to move your trip to another date at no extra cost.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            7. Governing law
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            These terms are governed by the laws of India, and any dispute
            will be subject to the jurisdiction of the courts in Hyderabad,
            Telangana.
          </p>
        </section>
      </article>
    </div>
  );
}
