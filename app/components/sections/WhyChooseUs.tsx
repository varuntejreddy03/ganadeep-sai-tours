import {
  Car,
  Clock,
  Route,
  ShieldCheck,
  Timer,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { whyChooseUs } from "../../data/site";
import { CTAButtons } from "../shared/CTAButtons";
import { SectionHeading } from "../shared/SectionHeading";

/**
 * site.whyChooseUs carries title + text only, so icons are assigned by
 * position to match PROMPT §5.7: 24/7, experienced drivers, maintained
 * vehicles, no hidden charges, on-time pickup, customised trips.
 */
const icons: LucideIcon[] = [Clock, ShieldCheck, Car, Wallet, Timer, Route];

export function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
        <div className="flex flex-col justify-center rounded-3xl bg-navy-800 p-8 text-white md:p-10">
          <SectionHeading
            align="left"
            dark
            eyebrow="Why choose us"
            title="Travel with people who treat your trip like their own"
          />
          <p className="-mt-4 mb-8 max-w-md leading-relaxed text-white/75 md:-mt-6">
            We are a small Hyderabad team, not a call centre. When you call,
            you speak to the people who arrange your vehicle — and who answer
            the phone again at 2 in the morning if plans change.
          </p>
          <CTAButtons
            whatsappMessage="Hello Ganadeep Sai Tours, I want to plan a trip. Please help me with options and fares."
            size="lg"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {whyChooseUs.map((point, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={point.title}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg leading-snug font-bold">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {point.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
