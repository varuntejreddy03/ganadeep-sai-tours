import {
  Car,
  Clock,
  Route,
  ShieldCheck,
  Timer,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { MetaFunction } from "react-router";
import { CtaBanner } from "../components/sections/CtaBanner";
import { SectionHeading } from "../components/shared/SectionHeading";
import { site, stats, whyChooseUs } from "../data/site";

/** Icons assigned by position to match PROMPT §5.7, as in WhyChooseUs. */
const icons: LucideIcon[] = [Clock, ShieldCheck, Car, Wallet, Timer, Route];

const title =
  "About Us | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "Ganadeep Sai Tours & Travels is a 24/7 cab rental and tour operator from KPHB Colony, Hyderabad — trusted local drivers, clean AC vehicles and honest fares for city rides, outstation trips and pilgrimages.";
const canonical = `${site.siteUrl}/about`;
const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: canonical },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  "@id": `${site.siteUrl}/#business`,
  name: site.name,
  description,
  url: site.siteUrl,
  telephone: site.primaryPhone,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "KPHB Colony",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 00:00-23:59",
  logo: `${site.siteUrl}/brand/logo-full.png`,
  image: ogImage,
  sameAs: [site.instagram].filter((href) => href.trim() !== ""),
};

export default function About() {
  return (
    <div className="pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-navy-800 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            About us
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight font-bold text-balance text-white md:text-5xl">
            Your Journey, Our Responsibility
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-white/75">
            A local tours and travels business from KPHB Colony, Hyderabad —
            built on one simple promise: a clean vehicle, a driver you can
            trust, and a fare that is agreed before the trip begins.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="A Hyderabad team that treats your trip like its own"
              description="We started with a simple observation: families in Hyderabad needed a cab service they could call at any hour and trust completely — for an early-morning flight, a temple trip with elderly parents, or a wedding where nobody should be left waiting."
            />
            <p className="leading-relaxed text-muted-foreground">
              Today we run local cabs, outstation trips, airport transfers,
              tempo travellers and tour packages across Telangana and Andhra
              Pradesh — and we still work the same way. One call or WhatsApp
              message, a clear quote, a driver who arrives on time, and a
              vehicle that is clean and ready. There is no app to install, no
              surge pricing and no fine print: what we quote is what you pay.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our drivers know Hyderabad and the outstation routes well, and
              they understand what each trip needs — patience on a pilgrimage,
              punctuality on an airport run, and care on a family outing with
              children and elders. That is why most of our travellers come
              back, and why they send their friends and family to us.
            </p>
          </div>
          {/* TODO: replace with client photos */}
          <img
            src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop"
            alt="Car driving on an open road on a long journey"
            width={1200}
            height={800}
            loading="lazy"
            className="h-auto w-full rounded-3xl object-cover shadow-lg"
          />
        </div>
      </section>

      <section className="bg-navy-800 py-14 md:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-bold text-gold-300 md:text-5xl">
                {stat.value.toLocaleString("en-IN")}
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm font-medium text-white/75">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-7xl px-4 text-center text-xs text-white/50 sm:px-6 lg:px-8">
          Figures shared by the business — please confirm the latest numbers
          with us when you call.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Why choose us"
          title="Six reasons travellers book with us again"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-600">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-navy-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
