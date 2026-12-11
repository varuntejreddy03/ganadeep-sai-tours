import { Car, Clock, MapPin, Plane } from "lucide-react";
import { facts } from "../../data/site";
import { HERO_PHOTO } from "../../data/photos";
import { sized } from "../../lib/image";
import { QuickEnquiry } from "./QuickEnquiry";

const icons = [Clock, Car, Plane, MapPin];

export function Hero() {
  return (
    <section data-hero className="relative -mt-16 flex flex-col overflow-hidden bg-navy-950 md:-mt-20 lg:min-h-svh">
      <img
        src={sized(HERO_PHOTO, 1280)}
        srcSet={`${sized(HERO_PHOTO, 960)} 960w, ${sized(HERO_PHOTO, 1280)} 1280w, ${sized(HERO_PHOTO, 1920)} 1920w`}
        sizes="100vw"
        alt="Hussain Sagar lake in Hyderabad at sunset"
        width={1920}
        height={1440}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full animate-settle object-cover brightness-105 saturate-110 max-md:animate-none"
      />
      {/* Scrim behind the text: across the screen on phones, the left side on desktop.
          The thin top and bottom shades keep the menu and the facts readable. */}
      <div aria-hidden="true" className="absolute inset-0 bg-navy-950/60 lg:hidden" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-3/4 bg-gradient-to-r from-navy-950/85 via-navy-950/60 to-transparent max-lg:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-950/70 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-950/90 to-transparent" />

      <div className="wrap relative grid grow content-center gap-6 pt-24 pb-10 md:pt-32 md:pb-14 lg:grid-cols-[1fr_28rem] lg:items-center lg:gap-12">
        <div>
          <h1 className="text-40 font-bold text-white md:text-56 xl:text-72">
            <span className="block overflow-hidden pb-1">
              <span className="block animate-line">Cabs and tours from</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="block animate-line-late">
                Hyderabad, <em className="font-accent font-normal whitespace-nowrap text-gold-300">any hour</em>
              </span>
            </span>
          </h1>
          <p className="mt-4 max-w-xl animate-fade text-base text-white md:text-xl">
            Local, outstation, airport and pilgrimage trips. Sedans to 20-seater mini buses. Open
            24/7, 365 days.
          </p>
        </div>
        <div className="animate-rise">
          <QuickEnquiry />
        </div>
      </div>

      <div className="relative border-t border-white/25">
        <ul aria-label="Good to know" className="wrap grid gap-3 py-4 sm:grid-cols-2 lg:grid-cols-4">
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
