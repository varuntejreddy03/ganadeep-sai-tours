import { MessageCircle } from "lucide-react";
import { fleet } from "../../data/fleet";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Reveal } from "../shared/Reveal";
import { SectionHeading } from "../shared/SectionHeading";
import { buttonVariants } from "../ui/button";

export function FleetCompare() {
  return (
    <section className="bg-navy-950 py-16 text-white md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading dark title="Which one fits your group?" />
        <ul>
          {fleet.map((vehicle) => (
            <li key={vehicle.slug} className="border-t border-white/15">
              <Reveal className="grid gap-3 py-5 sm:grid-cols-4 sm:items-center">
                <h3 className="text-xl font-bold text-white">{vehicle.name}</h3>
                <p className="text-gold-300 tabular-nums">
                  {vehicle.seatsLabel} seats, {vehicle.bags} bags
                </p>
                <p className="text-sm text-white/70">{vehicle.bestFor}</p>
                <a
                  href={buildWhatsAppLink(
                    `Hello Ganadeep Sai Tours, I want to enquire about the ${vehicle.name}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Enquire about the ${vehicle.name} on WhatsApp`}
                  className={cn(buttonVariants({ variant: "gold" }), "sm:justify-self-end")}
                >
                  <MessageCircle aria-hidden="true" />
                  Enquire
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
