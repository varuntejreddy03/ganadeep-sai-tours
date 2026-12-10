import type { MetaFunction } from "react-router";
import { site } from "../data/site";

const title =
  "Cancellation Policy | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Cancellation policy of Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad — how to reschedule or cancel a cab booking or tour package, and how advance refunds work.";
const canonical = `${site.siteUrl}/cancellation-policy`;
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

export default function CancellationPolicy() {
  return (
    <div className="pb-20 md:pb-0">
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Cancellation Policy
          </h1>
          <p className="mt-4 text-white/75">Last updated: 10 December 2026</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <p className="leading-relaxed text-muted-foreground">
          Plans change — we understand that. This policy explains how to
          reschedule or cancel a booking with Ganadeep Sai Tours &amp;
          Travels, and what happens to the advance you paid. To cancel or
          reschedule, call or WhatsApp us on {site.primaryPhone} as early as
          you can; a message on WhatsApp counts as written notice.
        </p>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            1. Rescheduling — free, whenever we can
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If your plans change, we will first try to move your trip to
            another date at no extra cost, keeping the same vehicle and fare
            wherever possible. This is usually possible if you tell us at
            least 24 hours before the pickup time, and it is the option we
            recommend — your advance simply carries over to the new date. If
            the new date needs a different vehicle or a different fare, we
            will quote the difference before confirming.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            2. Cancelling with advance notice
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you cancel at least 48 hours before the pickup time, the
            advance is refundable in full, less any payment charges we have
            already incurred. The exact refund terms are confirmed when you
            book, since they depend on the trip — for example, a multi-day
            outstation trip may have different terms from a local booking.
            Refunds are returned through the same method you paid by, and we
            aim to complete them within 7 working days of the cancellation.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            3. Late cancellation and no-show
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you cancel less than 48 hours before the pickup time, or
            within 24 hours of the trip, we may retain part or all of the
            advance, because the vehicle has already been blocked for your
            date and another booking may have been turned away. The amount
            retained is confirmed in the terms shared when you book. If you
            do not show up at the pickup point and do not inform us, the
            advance is not refundable.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            4. If we cancel
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If we have to cancel a trip — for example because the vehicle
            breaks down and no replacement of the same or higher class is
            available, or because the route is closed — we will inform you as
            early as we can and refund the full advance. Wherever possible we
            will offer a replacement vehicle or a new date first.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            5. Tour packages
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            For tour packages, the same rules apply to the vehicle and driver
            part of the package. Any tickets, hotel bookings or darshan slots
            you arranged yourself are governed by the provider you booked
            them with, and we cannot refund those. If a package is cancelled
            because of a festival rush, a temple closure or a route closure
            announced after booking, we will help you pick a new date or a
            different package.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            6. Questions
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If you are unsure whether your booking can be moved or refunded,
            just ask us before you cancel — call or WhatsApp {site.primaryPhone}
            and we will tell you plainly what applies to your trip.
          </p>
        </section>
      </article>
    </div>
  );
}
