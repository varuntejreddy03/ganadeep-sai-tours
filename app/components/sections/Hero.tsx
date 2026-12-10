import { Clock, ShieldCheck, Snowflake, Wallet } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "../../data/site";
import { telLink } from "../../lib/whatsapp";
import { QuickEnquiry } from "./QuickEnquiry";

const trustChips = [
  { label: "24/7 Available", Icon: Clock },
  { label: "Verified Drivers", Icon: ShieldCheck },
  { label: "Clean AC Vehicles", Icon: Snowflake },
  { label: "Transparent Pricing", Icon: Wallet },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-navy-900">
      {/* TODO: replace with client photos */}
      <img
        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1920&auto=format&fit=crop"
        alt="Tour vehicle driving on an open highway at golden hour"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-800/60 to-navy-950/85"
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12 lg:px-8 lg:pt-20 lg:pb-24">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            Cabs &amp; Tour Packages · Hyderabad
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.1] font-bold text-balance text-white sm:text-5xl lg:text-6xl">
            Your Journey, <span className="text-gold-300">Our Responsibility</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Trusted cabs, tempo travellers &amp; tour packages from Hyderabad
            — available 24/7, 365 days.
          </p>
          <ul className="mt-7 flex flex-wrap gap-2.5">
            {trustChips.map(({ label, Icon }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
              >
                <Icon className="h-4 w-4 text-gold-300" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <p className="mt-7 text-sm text-white/80">
            Prefer to talk? Call us now —{" "}
            <a
              href={telLink(site.primaryPhone)}
              className="font-semibold text-gold-300 underline decoration-gold-500/60 underline-offset-4 transition-colors hover:text-gold-200"
            >
              {site.primaryPhone}
            </a>{" "}
            · answered 24/7.
          </p>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        >
          <QuickEnquiry />
        </motion.div>
      </div>
    </section>
  );
}
