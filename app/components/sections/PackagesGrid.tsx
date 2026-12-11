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
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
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
                className="group flex h-full flex-col text-white"
              >
                <span className={cn("block aspect-4/3 overflow-hidden rounded-sm bg-navy-900", index === 0 && "lg:aspect-auto lg:grow")}>
                  <img
                    src={sized(pkg.image, 500)}
                    srcSet={srcSet(pkg.image)}
                    sizes={index === 0 ? "(min-width: 1024px) 590px, 100vw" : "(min-width: 1024px) 288px, 50vw"}
                    alt={pkg.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="graded h-full w-full object-cover transition-transform duration-600 group-hover:scale-104"
                  />
                </span>
                <span className={cn("mt-3 block font-display leading-tight underline-offset-4 group-hover:underline", index === 0 ? "text-30 md:text-44" : "text-22")}>
                  {pkg.title}
                </span>
                <span className="mt-1 block text-sm text-white/75">
                  {pkg.duration}
                  {pkg.startingPrice ? ` · From ₹${pkg.startingPrice.toLocaleString("en-IN")}` : ""} ·{" "}
                  <span className="whitespace-nowrap text-gold-300">Ask fare</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
