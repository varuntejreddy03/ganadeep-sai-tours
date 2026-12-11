import { Armchair, MapPin, MessageCircle, ShieldCheck, Snowflake, UserCheck, Users, CalendarCheck } from "lucide-react";
import { fleet } from "../../data/fleet";
import { HERO_PHOTO } from "../../data/photos";
import { serving } from "../../data/site";
import { sized } from "../../lib/image";
import { useT } from "../../lib/i18n";
import { buildWhatsAppLink } from "../../lib/whatsapp";

const features = [
  { label: "Comfortable Seating", Icon: Armchair },
  { label: "AC Vehicles", Icon: Snowflake },
  { label: "Experienced Drivers", Icon: UserCheck },
  { label: "Safe & Reliable", Icon: ShieldCheck },
  { label: "Family & Group Trips", Icon: Users },
];

// TODO: use the client's own Force Urbania photo when they send one
const vehicle = fleet.find((v) => v.slug === "urbania")!;

export function Hero() {
  const t = useT();
  return (
    <section data-hero className="relative overflow-hidden bg-navy-950 text-white">
      <img
        src={sized(HERO_PHOTO, 1280)}
        srcSet={`${sized(HERO_PHOTO, 960)} 960w, ${sized(HERO_PHOTO, 1280)} 1280w, ${sized(HERO_PHOTO, 1920)} 1920w`}
        sizes="100vw"
        alt=""
        width={1920}
        height={1440}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Navy over the photo so the words read, fading into the next section. */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy-950/70 lg:bg-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/10 max-lg:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="wrap relative grid items-center gap-8 pt-10 pb-10 lg:grid-cols-2 lg:pt-14 lg:pb-16">
        <div>
          <h1 className="text-56 text-white md:text-72">
            <span className="block">{t("Discover")}</span>
            <span className="block text-gold-300">{t("South India")}</span>
            <span className="block text-30 md:text-44">{t("with Comfort & Safety")}</span>
          </h1>
          <ul className="mt-8 grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-5">
            {features.map(({ label, Icon }) => (
              <li key={label} className="flex flex-col items-center gap-2 text-center text-sm leading-tight font-semibold">
                <Icon className="size-8 text-gold-300" aria-hidden="true" />
                {t(label)}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#book"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-gold-500 px-7 text-base font-semibold text-navy-950 transition-colors duration-200 hover:bg-gold-300"
            >
              <CalendarCheck className="size-5" aria-hidden="true" />
              {t("Book Your Trip Now")}
            </a>
            <a
              href={buildWhatsAppLink("Hi, I want to book a trip. Please share the options and fare.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-green-700 px-7 text-base font-semibold text-white transition-colors duration-200 hover:bg-green-600"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {t("WhatsApp Booking")}
            </a>
          </div>
        </div>

        <img
          src={sized(vehicle.image, 960)}
          srcSet={`${sized(vehicle.image, 500)} 500w, ${sized(vehicle.image, 960)} 960w, ${sized(vehicle.image, 1280)} 1280w`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={vehicle.imageAlt}
          width={960}
          height={720}
          fetchPriority="high"
          className="aspect-4/3 w-full rounded-2xl object-cover shadow-2xl ring-1 ring-gold-500/50"
        />
      </div>

      <div className="relative border-y border-gold-500/40 bg-navy-900">
        <p className="wrap flex items-center justify-center gap-3 py-4 text-center text-base font-semibold text-gold-300 md:text-xl">
          <MapPin className="size-5 shrink-0 md:size-6" aria-hidden="true" />
          {t(serving)}
        </p>
      </div>
    </section>
  );
}
