import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { site } from "../data/site";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { HowItWorks } from "../components/sections/HowItWorks";
import { PageHero } from "../components/shared/PageHero";
import { Reveal } from "../components/shared/Reveal";
import { SectionHeading } from "../components/shared/SectionHeading";
import { ServiceCard } from "../components/shared/ServiceCard";
import { buttonVariants } from "../components/ui/button";
import { fleet } from "../data/fleet";
import { services } from "../data/services";

const title =
  "About Us | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad. Cabs, tempo travellers and tour packages. Open 24/7.";
const canonical = `${site.siteUrl}/about`;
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
  "@type": ["TravelAgency", "LocalBusiness"],
  "@id": `${site.siteUrl}/#business`,
  name: site.name,
  description,
  url: site.siteUrl,
  telephone: site.primaryPhone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "KPHB Colony",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 00:00-23:59",
  logo: `${site.siteUrl}/brand/logo-full.png`,
  image: ogImage,
  sameAs: [site.instagram].filter((href) => href.trim() !== ""),
};

export default function About() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={`About ${site.shortName}`}
        text="Cabs, tempo travellers and tour packages from KPHB Colony, Hyderabad."
        image="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Charminar-Hyderabad-Monument.jpg/1280px-Charminar-Hyderabad-Monument.jpg"
        message="Hello Ganadeep Sai Tours, I want to plan a trip."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <SectionHeading align="left" title="Who we are" />
          <p className="text-lg leading-relaxed">
            {site.name} is a tours and cab rental business in {site.address}. We
            arrange local cabs, outstation trips, airport transfers, tempo
            travellers and tour packages. {site.hours}.
          </p>
          <dl className="mt-6 divide-y divide-border border-y border-border">
            {[
              ["Based in", site.address],
              ["Hours", site.hours],
              ["Vehicles", fleet.map((vehicle) => vehicle.name).join(", ")],
              ["Services", services.map((service) => service.title).join(", ")],
              ["Phone", site.phones.join(" and ")],
            ].map(([label, value]) => (
              <div key={label} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr] sm:gap-4">
                <dt className="font-semibold text-navy-800">{label}</dt>
                <dd className="text-muted-foreground">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/fleet" className={buttonVariants({ size: "lg" })}>
              See vehicles
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/packages" className={buttonVariants({ size: "lg", variant: "secondary" })}>
              See tour packages
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {fleet.slice(0, 4).map((vehicle, index) => (
            <Reveal key={vehicle.slug} delay={index * 100}>
              <img
                src={vehicle.image}
                alt={vehicle.imageAlt}
                width={600}
                height={600}
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover"
              />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What we arrange" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <CtaBanner />
    </div>
  );
}
