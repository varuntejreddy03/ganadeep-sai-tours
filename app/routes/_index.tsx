import type { MetaFunction } from "react-router";
import { FleetCarousel } from "../components/sections/FleetCarousel";
import { Gallery } from "../components/sections/Gallery";
import { Hero } from "../components/sections/Hero";
import { ReviewsAndBook } from "../components/sections/ReviewsAndBook";
import { ServiceTiles } from "../components/sections/ServiceTiles";
import { TourTiles } from "../components/sections/TourTiles";
import { VisitUs } from "../components/sections/VisitUs";
import { WhyUs } from "../components/sections/WhyUs";
import { site } from "../data/site";

const title =
  "Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Cabs, tempo travellers and tour packages across Andhra Pradesh and Telangana, with tourist services all over India. Car rental in KPHB & Kukatpally, cabs in Hyderabad, tempo traveller hire, Hyderabad airport cab and outstation trips, plus Tirupati, Srisailam & Goa tour packages. Open 24/7.";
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
      address: {
        "@type": "PostalAddress",
        streetAddress: "KPHB Colony",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      areaServed: ["Andhra Pradesh", "Telangana", "India"],
      openingHours: "Mo-Su 00:00-23:59",
      logo: `${site.siteUrl}/brand/logo-full.png`,
      image: ogImage,
      sameAs: [site.instagram].filter((href) => href.trim() !== ""),
    }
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
      <ServiceTiles />
      <FleetCarousel />
      <TourTiles />
      <WhyUs />
      <Gallery />
      <ReviewsAndBook />
      <VisitUs />
    </>
  );
}
