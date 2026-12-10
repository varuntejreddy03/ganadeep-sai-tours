import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { FaqSection } from "../components/sections/FaqSection";
import { FleetCarousel } from "../components/sections/FleetCarousel";
import { Hero } from "../components/sections/Hero";
import { HowItWorks } from "../components/sections/HowItWorks";
import { PackagesGrid } from "../components/sections/PackagesGrid";
import { ServicesGrid } from "../components/sections/ServicesGrid";
import { Stats } from "../components/sections/Stats";
import { Testimonials } from "../components/sections/Testimonials";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { faqs, site } from "../data/site";

const title =
  "Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Car rental in KPHB & Kukatpally, cabs in Hyderabad, tempo traveller hire, Hyderabad airport cab and outstation trips — plus Tirupati, Srisailam & Goa tour packages. Trusted drivers, clean AC vehicles, open 24/7.";
const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: site.siteUrl },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: site.siteUrl },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "LocalBusiness"],
      "@id": `${site.siteUrl}/#business`,
      name: site.name,
      description,
      url: site.siteUrl,
      telephone: site.primaryPhone,
      email: site.email,
      priceRange: "₹₹",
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
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Stats />
      <ServicesGrid />
      <FleetCarousel />
      <PackagesGrid />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
