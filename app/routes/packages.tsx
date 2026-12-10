import type { MetaFunction } from "react-router";
import { PackageCard } from "../components/shared/PackageCard";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { packages } from "../data/packages";

const title =
  "Tour Packages | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Tour packages from Hyderabad — Hyderabad city sightseeing, Ramoji Film City, Tirupati darshan, Srisailam, Yadagirigutta, Vijayawada, Araku Valley and Goa. Vehicle, driver and itinerary handled for you.";
const canonical = `${site.siteUrl}/packages`;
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Tour Packages — Ganadeep Sai Tours & Travels",
  itemListElement: packages.map((pkg, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: pkg.title,
    url: `${site.siteUrl}/packages/${pkg.slug}`,
    description: `${pkg.duration} tour package from Hyderabad.`,
  })),
};

export default function Packages() {
  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Tour packages
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Ready-made trips, planned around your pace
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
            Pilgrimages, city escapes and family holidays from Hyderabad —
            vehicle, driver and route handled for you. Want something
            different? Tell us your destination and we will build a custom
            package around your dates and budget.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Popular tour packages"
          title="Pick a trip, or ask us to plan one"
          description="Every package shows its highlights and duration. Enquire on WhatsApp for the fare and the day-wise plan."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </section>
    </div>
  );
}
