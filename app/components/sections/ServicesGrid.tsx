import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { services } from "../../data/services";
import { sized } from "../../lib/image";
import { cn } from "../../lib/utils";
import { Reveal } from "../shared/Reveal";
import { SectionHeading } from "../shared/SectionHeading";

/** Pointing at or focusing a row wipes its photo into the panel. Nothing moves. */
export function ServicesGrid() {
  const [{ active, previous }, setShown] = useState({ active: 0, previous: 0 });
  const [near, setNear] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  // Fetch every panel photo as the section approaches, so a hover never waits.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setNear(true),
      { rootMargin: "600px" },
    );
    if (panel.current) observer.observe(panel.current);
    return () => observer.disconnect();
  }, []);

  const show = (index: number) =>
    setShown((state) => (state.active === index ? state : { active: index, previous: state.active }));

  return (
    <section className="bg-navy-800 py-18 text-white md:py-28">
      <div className="wrap">
        <SectionHeading dark title="What we drive for you" />
        <div className="grid gap-14 lg:grid-cols-2">
          <ol>
            {services.map((service, index) => (
              <li key={service.slug}>
                <Reveal delay={index * 60}>
                  <Link
                    to={`/services/${service.slug}`}
                    onMouseEnter={() => show(index)}
                    onFocus={() => show(index)}
                    className="group relative flex items-center gap-4 border-t border-white/15 py-4"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -top-px left-0 hidden h-0.5 w-full origin-left bg-gold-500 transition-transform duration-200 lg:block",
                        index === active ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span aria-hidden="true" className="self-start pt-1 font-mono text-sm text-gold-300/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="grow">
                      <span
                        className={cn(
                          "block text-xl font-semibold transition-colors duration-200",
                          index === active && "lg:text-gold-300",
                        )}
                      >
                        {service.title}
                      </span>
                      <span className="block text-15 text-white/80">{service.line}</span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "size-5 shrink-0 text-gold-300 transition duration-200 max-lg:hidden",
                        index === active ? "translate-x-1" : "opacity-0",
                      )}
                    />
                    <img
                      src={sized(service.image, 500)}
                      alt=""
                      width={80}
                      height={64}
                      loading="lazy"
                      className="graded h-16 w-20 shrink-0 rounded-btn object-cover lg:hidden"
                    />
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
          <div
            ref={panel}
            className="relative hidden overflow-hidden rounded-2xl bg-navy-600 lg:block"
          >
            {services.map((service, index) => (
              <img
                key={service.slug}
                src={sized(service.image, 960)}
                alt={index === active ? service.imageAlt : ""}
                aria-hidden={index !== active}
                width={960}
                height={640}
                loading={near ? "eager" : "lazy"}
                className={cn(
                  "graded absolute inset-0 h-full w-full object-cover",
                  index === active ? cn("z-20", active !== previous && "animate-wipe") : index === previous ? "z-10" : "opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
