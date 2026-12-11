import { Snowflake } from "lucide-react";
import { fleet } from "../../data/fleet";
import { FleetCard } from "../shared/FleetCard";
import { Reveal } from "../shared/Reveal";
import { SectionHeading } from "../shared/SectionHeading";

/** Swipes sideways on phones, a grid from tablet up. */
export function FleetCarousel() {
  return (
    <section className="bg-cream py-18 md:py-28">
      <div className="wrap">
        <SectionHeading title="Choose your vehicle">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-sm font-medium text-navy-800">
            <Snowflake className="size-4" aria-hidden="true" />
            All vehicles are air-conditioned
          </p>
        </SectionHeading>
        <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 py-2 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:px-0 lg:grid-cols-3">
          {fleet.map((vehicle, index) => (
            <article key={vehicle.slug} className="w-5/6 shrink-0 snap-start md:w-auto">
              <Reveal delay={(index % 3) * 60} className="h-full">
                <FleetCard vehicle={vehicle} />
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
