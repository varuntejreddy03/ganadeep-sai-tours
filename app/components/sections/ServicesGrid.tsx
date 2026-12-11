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
        <SectionHeading dark align="center" title="What we drive for you" />
        <div className="relative">
          <div
            ref={panel}
            className="absolute top-1/2 left-0 hidden aspect-3/4 w-64 -translate-y-1/2 overflow-hidden bg-navy-600 xl:block"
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
          <ul className="mx-auto max-w-xl text-center">
            {services.map((service, index) => (
              <li key={service.slug}>
                <Reveal delay={index * 60}>
                  <Link
                    to={`/services/${service.slug}`}
                    onMouseEnter={() => show(index)}
                    onFocus={() => show(index)}
                    className="block py-3"
                  >
                    <span
                      className={cn(
                        "block font-display text-30 leading-tight transition-colors duration-200 md:text-44",
                        index === active && "lg:text-gold-300",
                      )}
                    >
                      {service.title}
                    </span>
                    <span className="block text-sm text-white/75">{service.line}</span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
