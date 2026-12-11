import { Car, Clock, MapPin, Phone, Plane } from "lucide-react";
import { callLink } from "../../lib/whatsapp";
import { facts, site } from "../../data/site";
import { HERO_PHOTO } from "../../data/photos";
import { sized } from "../../lib/image";

const icons = [Clock, Car, Plane, MapPin];

export function Hero() {
  return (
    <section data-hero className="relative -mt-20 flex min-h-svh flex-col overflow-hidden bg-navy-950 md:-mt-24">
      <img
        src={sized(HERO_PHOTO, 1280)}
        srcSet={`${sized(HERO_PHOTO, 960)} 960w, ${sized(HERO_PHOTO, 1280)} 1280w, ${sized(HERO_PHOTO, 1920)} 1920w`}
        sizes="100vw"
        alt="Empty road with striped barriers at sunset"
        width={1920}
        height={1440}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full animate-settle object-cover max-md:animate-none max-md:object-right"
      />
      {/* Scrim behind the text: across the screen on phones, the left side on desktop.
          The thin top and bottom shades keep the menu and the facts readable. */}
      {/* Shade only behind the words and the menu, so the photo stays bright. */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy-950/35 md:bg-transparent" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-navy-950/75 via-navy-950/40 to-transparent max-md:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-950/60 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/85 to-transparent" />

      <div className="wrap relative flex grow flex-col justify-end pt-32 pb-12 md:pb-16">
        <h1 className="text-56 text-white md:text-72 xl:text-96">
          <span className="block overflow-hidden pb-1">
            <span className="block animate-line">Cabs and tours from</span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="block animate-line-late">
              Hyderabad, <em className="font-accent whitespace-nowrap text-gold-300">any hour</em>
            </span>
          </span>
        </h1>
        <p className="mt-5 max-w-xl animate-fade text-base text-white md:text-xl">
          Local, outstation, airport and pilgrimage trips. Sedans to 20-seater mini buses. Open 24/7,
          365 days.
        </p>
        <div className="mt-8 flex animate-fade flex-wrap gap-3">
          <a
            href="#book"
            className="inline-flex h-13 items-center rounded-full bg-gold-500 px-8 text-base font-semibold text-navy-950 transition-colors duration-200 hover:bg-gold-300"
          >
            Get a fare
          </a>
          <a
            href={callLink()}
            className="inline-flex h-13 items-center gap-3 rounded-full border border-white/60 px-6 text-base font-semibold whitespace-nowrap text-white tabular-nums transition-colors duration-200 hover:bg-white/10"
          >
            <Phone className="size-5" aria-hidden="true" />
            {site.primaryPhone}
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/25">
        <ul aria-label="Good to know" className="wrap grid grid-cols-2 gap-3 py-4 lg:grid-cols-4">
          {facts.map((fact, index) => {
            const Icon = icons[index];
            return (
              <li key={fact} className="flex items-center gap-3 text-sm font-semibold text-white">
                <Icon className="size-5 shrink-0 text-gold-300" aria-hidden="true" />
                {fact}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
