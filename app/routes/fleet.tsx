import { useState } from "react";
import type { MetaFunction } from "react-router";
import { FleetCard } from "../components/shared/FleetCard";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site } from "../data/site";
import { fleet } from "../data/fleet";
import { cn } from "../lib/utils";

const title =
  "Our Fleet | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Sedan, SUV, Innova Crysta, tempo traveller, Urbania and mini bus on hire in Hyderabad — clean AC vehicles with verified drivers. Filter by seats and enquire on Call or WhatsApp.";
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
  name: "Fleet — Ganadeep Sai Tours & Travels",
  itemListElement: fleet.map((vehicle, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `${vehicle.name} (${vehicle.models})`,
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
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Our fleet
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Clean, well-kept vehicles for every group size
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
            From a sedan for two to a mini bus for twenty — every vehicle is
            air-conditioned, cleaned before each trip and driven by a verified
            local driver. Call for the best price on any vehicle.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Choose your vehicle"
          title="Filter by seats"
          description="Pick the size that fits your group — every card has Call and WhatsApp buttons, so you can check the fare in a minute."
        />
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
        <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">
          Showing {visible.length} of {fleet.length} vehicles.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((vehicle) => (
            <FleetCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="mt-8 text-center text-muted-foreground">
            No vehicles match this filter. Try another size, or call us — we
            will find the right vehicle for your group.
          </p>
        ) : null}
      </section>
    </div>
  );
}
