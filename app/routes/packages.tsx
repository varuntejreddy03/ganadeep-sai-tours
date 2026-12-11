import { useState } from "react";
import type { MetaFunction } from "react-router";
import { PackageCard } from "../components/shared/PackageCard";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { packages } from "../data/packages";
import { CtaBanner } from "../components/sections/CtaBanner";
import { HowItWorks } from "../components/sections/HowItWorks";
import { FaqList } from "../components/shared/FaqList";
import { PageHero } from "../components/shared/PageHero";
import { Button } from "../components/ui/button";

const title =
  "Tour Packages | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Tour packages from Hyderabad, Hyderabad city sightseeing, Ramoji Film City, Tirupati darshan, Srisailam, Yadagirigutta, Vijayawada, Araku Valley and Goa. Vehicle, driver and itinerary handled for you.";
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
  name: "Tour Packages, Ganadeep Sai Tours & Travels",
  itemListElement: packages.map((pkg, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: pkg.title,
    url: `${site.siteUrl}/packages/${pkg.slug}`,
    description: `${pkg.duration} tour package from Hyderabad.`,
  })),
};

const lengths = [
  { value: "all", label: "All trips" },
  { value: "day", label: "One day" },
  { value: "longer", label: "Longer trips" },
] as const;

export default function Packages() {
  const [length, setLength] = useState<(typeof lengths)[number]["value"]>("all");

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Tour packages from Hyderabad"
        text="City sightseeing, temple visits and holidays, with a vehicle and driver arranged for you."
        image="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Tirumala_temple_231.jpg/1280px-Tirumala_temple_231.jpg"
        message="Hello Ganadeep Sai Tours, I want to plan a tour. Please share the options."
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading title="Pick a trip" />
        <div role="group" aria-label="Filter trips by length" className="mb-10 flex flex-wrap justify-center gap-2">
          {lengths.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              size="lg"
              variant={length === value ? "gold" : "secondary"}
              aria-pressed={length === value}
              onClick={() => setLength(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages
            .filter((pkg) => length === "all" || (length === "day") === pkg.duration.startsWith("1 day"))
            .map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
        </div>
      </section>
      <HowItWorks />
      <FaqList
        title="Trip questions"
        items={packages.slice(0, 5).map((pkg) => pkg.faqs[0])}
      />
      <CtaBanner />
    </div>
  );
}
