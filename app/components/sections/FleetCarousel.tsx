import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { useRef } from "react";
import { fleet } from "../../data/fleet";
import { useT } from "../../lib/i18n";
import { sized, srcSet } from "../../lib/image";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { GoldHeading } from "../shared/GoldHeading";

const order = ["urbania", "tempo-traveller", "innova-crysta", "suv", "sedan", "mini-bus"];
const vehicles = order.map((slug) => fleet.find((v) => v.slug === slug)!);

const arrow =
  "absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gold-500 text-navy-950 shadow-lg transition-colors duration-200 hover:bg-gold-300 md:flex";

/** Swipes on phones; arrows on larger screens. */
export function FleetCarousel() {
  const t = useT();
  const list = useRef<HTMLUListElement>(null);
  const go = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section id="fleet" className="bg-navy-950 py-14 md:py-20">
      <div className="wrap">
        <GoldHeading title={t("Our Fleet")} sub={t("Choose the Right Vehicle for Your Journey")} />
        <div className="relative mt-10">
          <button type="button" aria-label={t("Previous vehicles")} onClick={() => go(-1)} className={`${arrow} -left-5`}>
            <ChevronLeft aria-hidden="true" />
          </button>
          <ul
            ref={list}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-2"
          >
            {vehicles.map((vehicle) => (
              <li key={vehicle.slug} className="w-64 shrink-0 snap-start md:w-72">
                <article className="flex h-full flex-col overflow-hidden rounded-xl bg-white text-navy-800">
                  {/* TODO: replace with client photos */}
                  <img
                    src={sized(vehicle.image, 500)}
                    srcSet={srcSet(vehicle.image)}
                    sizes="288px"
                    alt={vehicle.imageAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />
                  <div className="flex grow flex-col items-center gap-1 p-4 text-center">
                    <h3 className="text-30">{t(vehicle.name)}</h3>
                    <p className="flex items-center gap-2 text-sm font-medium text-navy-700">
                      <Users className="size-4" aria-hidden="true" />
                      {vehicle.seatsLabel} {t("Seater (AC)")}
                      {vehicle.onRequest ? ` · ${t("On request")}` : ""}
                    </p>
                    <a
                      href={buildWhatsAppLink(`Hi, I want to book the ${vehicle.name}. Please share the fare.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-full bg-gold-500 text-sm font-semibold text-navy-950 transition-colors duration-200 hover:bg-gold-300"
                    >
                      {t("Book Now")}
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <button type="button" aria-label={t("Next vehicles")} onClick={() => go(1)} className={`${arrow} -right-5`}>
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
