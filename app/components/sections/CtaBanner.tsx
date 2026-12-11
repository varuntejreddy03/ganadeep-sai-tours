import { MessageCircle, Phone } from "lucide-react";
import { site } from "../../data/site";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, telLink } from "../../lib/whatsapp";
import { Reveal } from "../shared/Reveal";
import { buttonVariants } from "../ui/button";

export function CtaBanner() {
  return (
    <section className="bg-navy-800 py-18 text-center text-white md:py-28">
      <div className="wrap">
        <Reveal>
          <h2 className="text-30 font-bold text-white md:text-44">Book your next trip</h2>
        </Reveal>
        <Reveal delay={60} className="mt-10 flex flex-col items-center justify-center gap-3 lg:flex-row lg:gap-10">
          {site.phones.map((phone) => (
            <a
              key={phone}
              href={telLink(phone)}
              className="inline-flex items-center gap-3 font-display text-28 font-bold whitespace-nowrap tabular-nums underline-offset-8 hover:underline md:text-40"
            >
              <Phone className="size-6 text-gold-300 md:size-8" aria-hidden="true" />
              {phone}
            </a>
          ))}
        </Reveal>
        <Reveal delay={120} className="mt-8">
          <a
            href={buildWhatsAppLink("Hi, I want to book a trip. Please share the options and fare.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "gold", size: "lg" }), "h-13 px-8")}
          >
            <MessageCircle aria-hidden="true" />
            WhatsApp us
          </a>
          <p className="mt-8 text-base text-white/75">
            {site.address} · {site.hours} ·{" "}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap underline underline-offset-4 hover:text-gold-300"
            >
              Open in Google Maps
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
