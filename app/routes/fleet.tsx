import { useState } from "react";
import type { MetaFunction } from "react-router";
import { FleetCard } from "../components/shared/FleetCard";
import { site } from "../data/site";
import { fleet } from "../data/fleet";
import { cn } from "../lib/utils";
import { CtaBanner } from "../components/sections/CtaBanner";
import { FleetCompare } from "../components/sections/FleetCompare";
import { HowItWorks } from "../components/sections/HowItWorks";
import { PageHero } from "../components/shared/PageHero";

const title =
  "Our Fleet | Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad";
const description =
  "Sedan, Ertiga, Innova Crysta, tempo traveller, Force Urbania and 20 to 22 seaters on hire in Hyderabad, AC vehicles with drivers. Filter by seats and enquire on Call or WhatsApp.";
const canonical = `${site.siteUrl}/fleet`;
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
  name: "Fleet, Ganadeep Sai Tours & Travels",
  itemListElement: fleet.map((vehicle, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: vehicle.name,
    url: `${site.siteUrl}/fleet`,
    description: vehicle.bestFor,
  })),
};

type SeatFilter = "all" | "4" | "7" | "12+";

const filters: { value: SeatFilter; label: string }[] = [
  { value: "all", label: "All vehicles" },
  { value: "4", label: "4 seater" },
  { value: "7", label: "7 seater" },
  { value: "12+", label: "12+ seater" },
];

function matchesFilter(seats: number, filter: SeatFilter): boolean {
  if (filter === "all") return true;
  if (filter === "4") return seats <= 4;
  if (filter === "7") return seats >= 5 && seats <= 7;
  return seats >= 12;
}

export default function Fleet() {
  const [filter, setFilter] = useState<SeatFilter>("all");
  const visible = fleet.filter((vehicle) => matchesFilter(vehicle.seats, filter));

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Vehicles for every group size"
        text="From a sedan for four to a 22 seater, all with drivers."
        image="https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Toyota_Innova_Crysta_2.4_Z_front_right.jpg/1280px-Toyota_Innova_Crysta_2.4_Z_front_right.jpg"
        message="Hello Ganadeep Sai Tours, I want to hire a vehicle. Please share the options."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <h2 className="sr-only">Filter by seats</h2>
        <p className="mb-4 text-base text-muted-foreground">All vehicles are air-conditioned.</p>
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter vehicles by seats"
        >
          {filters.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                filter === value
                  ? "border-gold-500 bg-gold-500 text-navy-900"
                  : "border-border bg-white text-navy-800 hover:border-gold-500 hover:text-gold-600",
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {fleet.length} vehicles.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((vehicle) => (
            <FleetCard key={vehicle.slug} vehicle={vehicle} detailed />
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="mt-8 text-center text-muted-foreground">
            No vehicles match this filter. Try another size, or call us, we
            will find the right vehicle for your group.
          </p>
        ) : null}
      </section>
      <FleetCompare />
      <HowItWorks />
      <CtaBanner />
    </div>
  );
}
