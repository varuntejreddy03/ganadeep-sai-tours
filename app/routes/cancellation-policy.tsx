import type { MetaFunction } from "react-router";
import { site } from "../data/site";

const title =
  "Cancellation Policy | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Cancellation policy of Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad, how to reschedule or cancel a cab booking or tour package.";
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
    <div>
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-gold-300 uppercase">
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
          Plans change, we understand that. This policy explains how to
          reschedule or cancel a booking with Ganadeep Sai Tours &amp;
          Travels, and what happens to the advance you paid. To cancel or
          reschedule, call or WhatsApp us on {site.primaryPhone} as early as
          you can; a message on WhatsApp counts as written notice.
        </p>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            1. Rescheduling
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Tell us as early as you can. We will confirm whether your trip can move to another date and whether the fare changes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            2. Cancelling
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Whether an advance is refundable, and how much, depends on the trip. We tell you these terms when you book, before you pay.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            3. If we cancel
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            If we cannot run your trip, we will tell you as early as we can and discuss a replacement vehicle, a new date or a refund.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            4. Tour packages
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Tickets, hotel bookings and darshan slots you arranged yourself follow the rules of whoever you booked them with.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            5. Questions
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Call or WhatsApp {site.primaryPhone} before you cancel and we will tell you what applies to your trip.
          </p>
        </section>
      </article>
    </div>
  );
}
