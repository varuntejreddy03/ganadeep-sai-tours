import type { MetaFunction } from "react-router";
import { site } from "../data/site";

const title =
  "Privacy Policy | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Privacy policy of Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad — what information we collect when you call, WhatsApp or enquire, and how we use and protect it.";
const canonical = `${site.siteUrl}/privacy-policy`;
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

export default function PrivacyPolicy() {
  return (
    <div className="pb-20 md:pb-0">
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Legal
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-white/75">Last updated: 10 December 2026</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <p className="leading-relaxed text-muted-foreground">
          Ganadeep Sai Tours &amp; Travels (“we”, “us”, “our”) operates from
          KPHB Colony, Hyderabad, Telangana. This policy explains what
          information we collect when you contact us or book a trip, and how
          we use it. If you have any questions, call us on{" "}
          {site.primaryPhone} or write to {site.email}.
        </p>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            1. Information we collect
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            When you call, message us on WhatsApp, or fill in the enquiry
            form on this website, we collect the details you share with us:
            your name, phone number, pickup and drop locations, travel date
            and time, vehicle preference, and any trip details you add. We do
            not run online payments on this website, so we do not collect
            card or bank details. If you pay an advance by UPI, the payment
            is handled by your own UPI app and we see only the payment
            confirmation you share with us.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            2. How we use your information
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We use your details only to arrange your trip: to confirm the
            vehicle and fare, to share driver and vehicle details with you
            before the trip, to contact you about timings or changes, and to
            answer your questions. We may also contact you about a future
            trip if you have travelled with us before and asked us to keep in
            touch.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            3. Sharing your information
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We share your pickup details and phone number with the driver
            assigned to your trip, so the driver can reach you. We do not
            sell, rent or share your personal information with any other
            person or business for marketing. Your enquiry reaches us through
            WhatsApp when you submit the form, and WhatsApp&apos;s own
            privacy terms apply to messages sent there.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            4. How long we keep it
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We keep booking details for as long as needed to complete your
            trip and to handle any follow-up questions, billing or disputes
            about it — usually a few months after the trip. After that we
            delete or anonymise the records.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            5. Your choices
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            You can ask us at any time to correct your details, to stop
            contacting you about future trips, or to delete the enquiry
            details we hold about you. Just call or WhatsApp us on{" "}
            {site.primaryPhone} and we will do it. Please note that we may
            need to keep a short record of a completed trip for billing or
            legal reasons even after a deletion request.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-navy-800">
            6. Changes to this policy
          </h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            We may update this policy from time to time, for example if the
            way we take bookings changes. The updated policy will be posted
            on this page with a new “last updated” date.
          </p>
        </section>
      </article>
    </div>
  );
}
