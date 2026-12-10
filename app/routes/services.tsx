import type { MetaFunction } from "react-router";
import { SectionHeading } from "../components/shared/SectionHeading";
import { ServiceCard } from "../components/shared/ServiceCard";
import { site } from "../data/site";
import { services } from "../data/services";

const title =
  "Services | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Local cab rentals, outstation trips, Hyderabad airport pickup & drop, tempo traveller hire, tour packages, pilgrimage tours, corporate transport and wedding cars — all from KPHB Colony, Hyderabad, 24/7.";
const canonical = `${site.siteUrl}/services`;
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
  name: "Services — Ganadeep Sai Tours & Travels",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `${site.siteUrl}/services/${service.slug}`,
    description: service.short,
  })),
};

export default function Services() {
  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Our services
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Cabs, tempo travellers &amp; tours — one call covers it all
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
            From a quick airport run to a week-long family holiday, every
            service includes a clean AC vehicle, a verified local driver and
            a fare quoted upfront on call or WhatsApp.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="What we do"
          title="Choose the service that fits your trip"
          description="Tap any service to see what is included, which vehicles fit best, and answers to the questions travellers ask most."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
