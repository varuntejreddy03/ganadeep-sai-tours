import { ArrowRight, Check, Luggage, Users } from "lucide-react";
import type { FleetVehicle } from "../../data/fleet";
import { sized, srcSet } from "../../lib/image";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Card } from "../ui/card";

export function FleetCard({ vehicle, detailed }: { vehicle: FleetVehicle; detailed?: boolean }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-1 hover:shadow-2xl">
      <div className="relative aspect-4/3 overflow-hidden">
        {/* TODO: replace with client photos */}
        <img
          src={sized(vehicle.image, 500)}
          srcSet={srcSet(vehicle.image)}
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 85vw"
          alt={vehicle.imageAlt}
          width={960}
          height={720}
          loading="lazy"
          className="graded h-full w-full object-cover transition-transform duration-200 group-hover:scale-104"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-navy-950/30 to-transparent" />
      </div>
      <div className="flex grow flex-col gap-3 p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-bold">{vehicle.name}</h3>
            {vehicle.onRequest ? (
              <span className="rounded-full border border-border px-3 py-1 text-sm text-navy-800">
                On request
              </span>
            ) : null}
          </div>
          {vehicle.models ? <p className="text-sm text-muted-foreground">{vehicle.models}</p> : null}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-navy-800">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 whitespace-nowrap">
            <Users className="size-4" aria-hidden="true" />
            {vehicle.seatsLabel} seats
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 whitespace-nowrap">
            <Luggage className="size-4" aria-hidden="true" />
            {vehicle.bags} bags
          </span>
          <a
            href={buildWhatsAppLink(`Hi, I want to ask the fare for the ${vehicle.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ask fare on WhatsApp for the ${vehicle.name}`}
            className="ml-auto inline-flex items-center gap-1 py-1 font-semibold whitespace-nowrap transition-colors duration-200 hover:text-gold-700 max-md:order-last max-md:mt-1 max-md:h-12 max-md:w-full max-md:justify-center max-md:rounded-btn max-md:border max-md:border-navy-800"
          >
            Ask fare
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
        <p className="text-15 text-muted-foreground">{vehicle.bestFor}</p>
        {detailed ? (
          <ul className="space-y-2 border-t border-border pt-3 text-sm">
            {vehicle.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Card>
  );
}
