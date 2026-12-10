import { Check } from "lucide-react";
import { Link, useParams } from "react-router";
import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { FleetCard } from "../components/shared/FleetCard";
import { CTAButtons } from "../components/shared/CTAButtons";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { getVehicle } from "../data/fleet";
import { getService } from "../data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = ({ params }) => {
  const service = getService(params.slug ?? "");
  const title = service
    ? `${service.title} | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad`
    : "Service | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
  const description = service
    ? `${service.short} Book from KPHB Colony, Hyderabad — clean AC vehicles, verified drivers and fares quoted upfront on call or WhatsApp, 24/7.`
    : "Cab and tour services from Ganadeep Sai Tours & Travels, KPHB Colony, Hyderabad.";
  const canonical = service
    ? `${site.siteUrl}/services/${service.slug}`
    : `${site.siteUrl}/services`;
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

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug ?? "");
  if (!service) {
    throw new Response("Service not found", {
      status: 404,
      statusText: "Service not found",
    });
  }

  const vehicles = service.fleetSlugs
    .map((vehicleSlug) => getVehicle(vehicleSlug))
    .filter((vehicle): vehicle is NonNullable<typeof vehicle> =>
      Boolean(vehicle),
    );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.description,
        url: `${site.siteUrl}/services/${service.slug}`,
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
        areaServed: "Hyderabad, Telangana",
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="relative overflow-hidden bg-navy-900">
        {/* TODO: replace with client photos */}
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1200}
          height={800}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-800/50 to-navy-950/80"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <p className="text-sm font-semibold text-gold-300">
            <Link to="/services" className="underline underline-offset-4 hover:text-gold-200">
              Services
            </Link>
            {" / "}
            {service.title}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
            {service.short}
          </p>
          <CTAButtons
            whatsappMessage={`Hello Ganadeep Sai Tours, I want to enquire about ${service.title}. Please share the fare details.`}
            size="lg"
            className="mt-8"
          />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About this service"
              title="What you get"
              description={service.description}
            />
            <ul className="space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-relaxed">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-2xl border border-gold-500/40 bg-white p-6 shadow-sm md:p-8">
            <h2 className="font-display text-2xl font-bold text-navy-800">
              Best for
            </h2>
            <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-gold-500" />
            <p className="mt-4 leading-relaxed text-muted-foreground">
              {service.bestFor}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Fares are quoted upfront on call or WhatsApp before you confirm
              — no surge pricing, no last-minute changes to the agreed fare.
              Tolls, parking and driver allowance, where they apply, are
              explained in the quote.
            </p>
            <CTAButtons
              whatsappMessage={`Hello Ganadeep Sai Tours, I want to book ${service.title}. Please share the fare details.`}
              className="mt-6"
            />
          </aside>
        </div>
      </section>

      {vehicles.length > 0 ? (
        <section className="bg-white py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              eyebrow="Fleet that fits"
              title="Vehicles that suit this trip"
              description="Every vehicle is air-conditioned, cleaned before the trip and driven by a verified local driver."
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <FleetCard key={vehicle.slug} vehicle={vehicle} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Good to know"
          title={`Questions about ${service.title}`}
        />
        <Accordion type="single" collapsible className="w-full">
          {service.faqs.map((faq, index) => (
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
      </section>

      <CtaBanner />
    </div>
  );
}
