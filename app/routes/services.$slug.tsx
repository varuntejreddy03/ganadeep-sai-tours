import { Check } from "lucide-react";
import { Link, useParams } from "react-router";
import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { FleetCard } from "../components/shared/FleetCard";
import { CTAButtons } from "../components/shared/CTAButtons";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { getVehicle } from "../data/fleet";
import { getService, services } from "../data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { ArrowLeft } from "lucide-react";
import { HowItWorks } from "../components/sections/HowItWorks";
import { PageHero } from "../components/shared/PageHero";
import { ServiceCard } from "../components/shared/ServiceCard";
import { buttonVariants } from "../components/ui/button";

const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = ({ params }) => {
  const service = getService(params.slug ?? "");
  const title = service
    ? `${service.title} | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad`
    : "Service | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
  const description = service
    ? `${service.short} Book from KPHB Colony, Hyderabad, call or WhatsApp for the fare, 24/7.`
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
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title={service.title}
        text={service.short}
        image={service.image}
        alt={service.imageAlt}
        message={`Hello Ganadeep Sai Tours, I want to enquire about ${service.title}. Please share the fare details.`}
      >
        <Link to="/services" className={buttonVariants({ variant: "secondary" })}>
          <ArrowLeft aria-hidden="true" />
          All services
        </Link>
      </PageHero>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              title="What you get"
              />
            <p className="-mt-4 mb-6 leading-relaxed text-muted-foreground">
              {service.description}
            </p>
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
              We confirm the fare on call or WhatsApp before you book.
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
              title="Vehicles that suit this trip"
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {vehicles.map((vehicle) => (
                <FleetCard key={vehicle.slug} vehicle={vehicle} />
              ))}
              {/* Fills what is left of the last row with something useful. */}
              {vehicles.length % 3 !== 0 ? (
                <div
                  className={`flex flex-col items-start justify-center gap-4 rounded-2xl border border-border bg-cream p-6 ${vehicles.length % 2 ? "" : "sm:col-span-2"} ${vehicles.length % 3 === 1 ? "lg:col-span-2" : "lg:col-span-1"}`}
                >
                  <h3 className="text-22 font-bold">Not sure which one?</h3>
                  <p className="text-base text-muted-foreground">
                    Tell us how many people and bags, and where you are going. We suggest a vehicle
                    and confirm the fare before you book.
                  </p>
                  <CTAButtons whatsappMessage={`Hi, please suggest a vehicle for ${service.title.toLowerCase()}.`} />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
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

      <HowItWorks />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <SectionHeading title="Other services" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services
            .filter((other) => other.slug !== service.slug)
            .slice(0, 3)
            .map((other) => (
              <ServiceCard key={other.slug} service={other} />
            ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
