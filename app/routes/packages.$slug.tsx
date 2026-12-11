import { Check, Clock, X } from "lucide-react";
import { Link, useParams } from "react-router";
import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { CTAButtons } from "../components/shared/CTAButtons";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { fleet } from "../data/fleet";
import { getPackage, packages } from "../data/packages";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { ArrowLeft } from "lucide-react";
import { HowItWorks } from "../components/sections/HowItWorks";
import { PageHero } from "../components/shared/PageHero";
import { PackageCard } from "../components/shared/PackageCard";
import { buttonVariants } from "../components/ui/button";

const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = ({ params }) => {
  const pkg = getPackage(params.slug ?? "");
  const title = pkg
    ? `${pkg.title} (${pkg.duration}) | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad`
    : "Tour Package | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
  const description = pkg
    ? `${pkg.title}, ${pkg.duration} tour package from Hyderabad with vehicle and driver. ${pkg.highlights.slice(0, 3).join(", ")}. Enquire on Call or WhatsApp for the fare.`
    : "Tour packages from Hyderabad with vehicle, driver and a planned itinerary, Ganadeep Sai Tours & Travels.";
  const canonical = pkg
    ? `${site.siteUrl}/packages/${pkg.slug}`
    : `${site.siteUrl}/packages`;
  return [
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
};

export default function PackageDetail() {
  const { slug } = useParams();
  const pkg = getPackage(slug ?? "");
  if (!pkg) {
    throw new Response("Package not found", {
      status: 404,
      statusText: "Package not found",
    });
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        name: pkg.title,
        description: `${pkg.duration} tour package from Hyderabad. Highlights: ${pkg.highlights.join(", ")}.`,
        url: `${site.siteUrl}/packages/${pkg.slug}`,
        image: pkg.image,
        provider: {
          "@type": ["TravelAgency", "LocalBusiness"],
          name: site.name,
          telephone: site.primaryPhone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "KPHB Colony",
            addressLocality: "Hyderabad",
            addressRegion: "Telangana",
            addressCountry: "IN",
          },
        },
        itinerary: {
          "@type": "ItemList",
          itemListElement: pkg.itinerary.map((stop, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${stop.day}, ${stop.title}`,
            description: stop.text,
          })),
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: pkg.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  const whatsappMessage = `Hello Ganadeep Sai Tours, I want to enquire about the ${pkg.title} package (${pkg.duration}). Please share the details and fare.`;

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={pkg.title}
        image={pkg.image}
        alt={pkg.imageAlt}
        message={whatsappMessage}
      >
        <Link to="/packages" className={buttonVariants({ variant: "secondary" })}>
          <ArrowLeft aria-hidden="true" />
          All packages
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1.5 text-sm font-semibold text-navy-900">
          <Clock className="size-4" aria-hidden="true" />
          {pkg.duration}
        </span>
        {pkg.startingPrice ? (
          <span className="text-sm font-semibold text-white tabular-nums">
            From ₹{pkg.startingPrice.toLocaleString("en-IN")}
          </span>
        ) : null}
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          align="left"
          title="What makes this trip special"
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {pkg.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-3 rounded-2xl border border-border bg-white p-4 text-base leading-relaxed"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              {highlight}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_24rem] lg:items-start lg:px-8">
          <div>
          <SectionHeading
            title="Your itinerary"
          />
          <ol className="relative space-y-8 border-l-2 border-gold-200 pl-6">
            {pkg.itinerary.map((stop) => (
              <li key={`${stop.day}-${stop.title}`} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1 -left-[2.2rem] h-4 w-4 rounded-full border-2 border-gold-500 bg-gold-300"
                />
                <p className="text-sm font-semibold text-gold-700">
                  {stop.day}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-navy-800">
                  {stop.title}
                </h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  {stop.text}
                </p>
              </li>
            ))}
          </ol>
          </div>
          <aside className="rounded-2xl border border-border bg-cream p-6 lg:sticky lg:top-28">
            <h3 className="text-22 font-bold">Trip at a glance</h3>
            <p className="mt-2 text-base text-muted-foreground">
              {pkg.duration}, starting from Hyderabad.
            </p>
            <h4 className="mt-6 font-semibold text-navy-800">Pick a vehicle by group size</h4>
            <ul className="mt-2 divide-y divide-border">
              {fleet.map((vehicle) => (
                <li key={vehicle.slug} className="flex justify-between gap-4 py-2 text-sm">
                  <span>{vehicle.name}</span>
                  <span className="text-muted-foreground">{vehicle.seatsLabel} seats</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <CTAButtons whatsappMessage={`Hi, I want to ask the fare for the ${pkg.title} tour.`} />
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          title="What is included, and what is not"
        />
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-navy-800">
              Included
            </h3>
            <ul className="mt-4 space-y-3">
              {pkg.inclusions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed md:text-base">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-white p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-navy-800">
              Not included
            </h3>
            <ul className="mt-4 space-y-3">
              {pkg.exclusions.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Tolls, parking and driver allowance, where they apply, are
              charged extra at actual cost and explained in your quote before
              you confirm.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-14 sm:px-6 md:pb-28 lg:px-8">
        <SectionHeading
          title={`Questions about ${pkg.title}`}
        />
        <Accordion type="single" collapsible className="w-full">
          {pkg.faqs.map((faq, index) => (
            <AccordionItem key={faq.q} value={`faq-${index}`}>
              <AccordionTrigger className="text-left font-display text-base font-bold text-navy-800 md:text-lg">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 rounded-2xl border border-gold-500/40 bg-navy-800 p-6 text-center md:p-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Like this trip? Enquire now.
          </h2>
          <p className="mx-auto mt-2 max-w-md leading-relaxed text-white/75">
            Tell us your dates and group size on WhatsApp and we will send
            the fare and the day-wise plan.
          </p>
          <CTAButtons
            whatsappMessage={whatsappMessage}
            size="lg"
            className="mt-6 justify-center"
          />
        </div>
      </section>

      <HowItWorks />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading title="More trips" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages
            .filter((other) => other.slug !== pkg.slug)
            .slice(0, 3)
            .map((other) => (
              <PackageCard key={other.slug} pkg={other} />
            ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
