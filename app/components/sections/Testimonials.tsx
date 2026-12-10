import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useRef } from "react";
import { useReducedMotion } from "motion/react";
import { testimonials } from "../../data/site";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { SectionHeading } from "../shared/SectionHeading";

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const scrollBy = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: direction * 420,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          align="left"
          eyebrow="Traveller stories"
          title="What our travellers say"
          description="Real trips, real families — from airport runs to week-long pilgrimages."
        />
        <div className="mb-8 hidden gap-2 md:mb-12 md:flex">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll reviews backwards"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => scrollBy(1)}
            aria-label="Scroll reviews forwards"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
      {/* TODO: replace placeholder reviews with real Google reviews */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
      >
        {testimonials.map((review) => (
          <Card
            key={`${review.name}-${review.trip}`}
            className="w-[85%] shrink-0 snap-start rounded-2xl sm:w-[420px]"
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-3">
                <span
                  className="flex items-center gap-1"
                  role="img"
                  aria-label={`Rated ${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={
                        i < review.rating
                          ? "h-4 w-4 fill-gold-500 text-gold-500"
                          : "h-4 w-4 text-border"
                      }
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <Quote
                  className="h-6 w-6 text-gold-200"
                  aria-hidden="true"
                />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="leading-relaxed text-ink">“{review.text}”</p>
              <div>
                <p className="font-semibold text-navy-800">{review.name}</p>
                <p className="text-sm text-muted-foreground">{review.trip}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
