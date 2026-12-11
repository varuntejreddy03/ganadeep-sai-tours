import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { packages } from "../../data/packages";
import { useT } from "../../lib/i18n";
import { sized } from "../../lib/image";
import { GoldHeading } from "../shared/GoldHeading";

export function TourTiles() {
  const t = useT();
  return (
    <section className="bg-navy-900 py-14 md:py-20">
      <div className="wrap">
        <GoldHeading
          title={t("Popular Tour Packages")}
          sub={t("Explore Divine & Scenic Destinations Across South India")}
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {packages.map((pkg) => (
            <li key={pkg.slug}>
              <Link
                to={`/packages/${pkg.slug}`}
                className="group relative block aspect-4/3 overflow-hidden rounded-xl ring-1 ring-gold-500/40"
              >
                <img
                  src={sized(pkg.image, 500)}
                  alt={pkg.imageAlt}
                  width={500}
                  height={375}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950/90 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2 text-base leading-tight font-bold text-white md:text-lg">
                  {t(pkg.title)}
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-500 text-navy-950">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
