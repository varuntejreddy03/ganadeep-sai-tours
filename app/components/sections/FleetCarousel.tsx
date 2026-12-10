import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { fleet } from "../../data/fleet";
import { Button } from "../ui/button";
import { FleetCard } from "../shared/FleetCard";
import { SectionHeading } from "../shared/SectionHeading";

export function FleetCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const scrollBy = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * 360,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Our fleet"
            title="Clean, well-kept vehicles for every group size"
            description="Every vehicle is AC, cleaned before each trip and driven by a verified local driver."
          />
          <div className="mb-8 hidden gap-2 md:mb-12 md:flex">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll fleet backwards"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => scrollBy(1)}
              aria-label="Scroll fleet forwards"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {fleet.map((vehicle) => (
          <article
            key={vehicle.slug}
            className="w-[85%] shrink-0 snap-start sm:w-[380px]"
          >
            <FleetCard vehicle={vehicle} />
          </article>
        ))}
      </div>
    </section>
  );
}
