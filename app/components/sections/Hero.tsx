import { Armchair, MapPin, MessageCircle, ShieldCheck, Snowflake, UserCheck, Users, CalendarCheck } from "lucide-react";
import { HERO } from "../../data/photos";
import { serving } from "../../data/site";
import { useT } from "../../lib/i18n";
import { buildWhatsAppLink } from "../../lib/whatsapp";

const features = [
  { label: "Comfortable Seating", Icon: Armchair },
  { label: "AC Vehicles", Icon: Snowflake },
  { label: "Experienced Drivers", Icon: UserCheck },
  { label: "Safe & Reliable", Icon: ShieldCheck },
  { label: "Family & Group Trips", Icon: Users },
];

export function Hero() {
  const t = useT();
  return (
    <section data-hero className="relative overflow-hidden bg-navy-950 text-white">
      {/* Desktop: the wide photo behind the words. Phones and tablets: the tall photo first, words below. */}
      <div className="relative lg:aspect-video lg:max-h-225 lg:min-h-150 lg:w-full">
        <div className="relative lg:absolute lg:inset-0">
        <picture>
          <source media="(min-width: 1024px)" srcSet={HERO.wide} sizes="100vw" />
          <source srcSet={HERO.tall} sizes="100vw" />
          <img
            src={HERO.fallback}
            alt="Our blue Force Urbania on a hill road at sunset"
            width={2000}
            height={1125}
            fetchPriority="high"
            className="aspect-4/5 w-full object-cover sm:aspect-square lg:aspect-auto lg:h-full"
          />
        </picture>
        {/* Fades the photo into the navy around it, and darkens the side the words sit on. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy-950 to-transparent" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-navy-950/70 to-transparent max-lg:hidden" />
        </div>

        <div className="wrap relative -mt-16 pb-10 lg:mt-0 lg:flex lg:h-full lg:items-center lg:py-10">
          <div className="lg:w-1/2">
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

        </div>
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
