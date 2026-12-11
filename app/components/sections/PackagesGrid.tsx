import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { packages } from "../../data/packages";
import { sized, srcSet } from "../../lib/image";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Reveal } from "../shared/Reveal";
import { SectionHeading } from "../shared/SectionHeading";

export function PackagesGrid() {
  return (
    <section className="bg-navy-800 py-18 md:py-28">
      <div className="wrap">
        <SectionHeading dark title="Tours from Hyderabad">
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-base font-semibold text-gold-300 underline-offset-4 hover:underline"
          >
            See all {packages.length} tours
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </SectionHeading>
        <div className="grid auto-rows-56 grid-cols-2 gap-3 sm:auto-rows-72 sm:gap-4 lg:grid-cols-4">
          {packages.slice(0, 5).map((pkg, index) => (
            <Reveal
              key={pkg.slug}
              delay={index * 60}
              className={cn(index === 0 && "col-span-2 lg:row-span-2")}
            >
              <a
                href={buildWhatsAppLink(`Hi, I want to ask the fare for the ${pkg.title} tour.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full overflow-hidden rounded-2xl bg-navy-900 transition duration-200 hover:-translate-y-1"
              >
                <img
                  src={sized(pkg.image, 500)}
                  srcSet={srcSet(pkg.image)}
                  sizes={index === 0 ? "(min-width: 1024px) 590px, 100vw" : "(min-width: 1024px) 288px, 50vw"}
                  alt={pkg.imageAlt}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="graded absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover:scale-104"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-9/20 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent"
                />
                <span className="relative flex h-full flex-col items-start justify-end p-3 sm:p-6">
                  <span className="mb-auto rounded-full bg-white px-3 py-1 text-sm font-semibold text-navy-800">
                    {pkg.duration}
                  </span>
                  <span className={cn("font-bold text-white", index === 0 ? "text-28" : "text-base leading-snug sm:text-xl")}>
                    {pkg.title}
                  </span>
                  <span className="flex w-full flex-wrap items-center justify-between gap-x-3 text-sm">
                    <span className="text-white">
                      {pkg.startingPrice ? `From ₹${pkg.startingPrice.toLocaleString("en-IN")}` : ""}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold whitespace-nowrap text-gold-300 transition-opacity duration-200 group-focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                      Ask fare
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
