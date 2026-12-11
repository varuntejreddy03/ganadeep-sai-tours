import type { MetaFunction } from "react-router";
import { SectionHeading } from "../components/shared/SectionHeading";
import { ServiceCard } from "../components/shared/ServiceCard";
import { site } from "../data/site";
import { services } from "../data/services";
import { CtaBanner } from "../components/sections/CtaBanner";
import { HowItWorks } from "../components/sections/HowItWorks";
import { FaqList } from "../components/shared/FaqList";
import { PageHero } from "../components/shared/PageHero";

const title =
  "Services | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Local cab rentals, outstation trips, Hyderabad airport pickup & drop, tempo traveller hire, tour packages, pilgrimage tours, corporate transport and wedding cars, all from KPHB Colony, Hyderabad, 24/7.";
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
  name: "Services, Ganadeep Sai Tours & Travels",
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
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Cabs, tempo travellers and tours"
        text="Local, outstation, airport, group and event travel from KPHB Colony, Hyderabad. Open 24/7."
        image="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Force_Traveller_Luxury.jpg/1280px-Force_Traveller_Luxury.jpg"
        message="Hello Ganadeep Sai Tours, I want to enquire about your services."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading title="Choose a service" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
      <HowItWorks />
      <FaqList
        title="Before you book"
        items={services.slice(0, 5).map((service) => service.faqs[0])}
      />
      <CtaBanner />
    </div>
  );
}
