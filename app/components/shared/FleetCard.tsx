import { ArrowRight, Check } from "lucide-react";
import type { FleetVehicle } from "../../data/fleet";
import { sized, srcSet } from "../../lib/image";
import { buildWhatsAppLink } from "../../lib/whatsapp";

export function FleetCard({ vehicle, detailed }: { vehicle: FleetVehicle; detailed?: boolean }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="aspect-4/3 overflow-hidden rounded-sm">
        {/* TODO: replace with client photos */}
        <img
          src={sized(vehicle.image, 500)}
          srcSet={srcSet(vehicle.image)}
          sizes="(min-width: 1024px) 384px, (min-width: 768px) 50vw, 85vw"
          alt={vehicle.imageAlt}
          width={960}
          height={720}
          loading="lazy"
          className="graded h-full w-full object-cover transition-transform duration-600 group-hover:scale-104"
        />
      </div>
      <div className="flex grow flex-col items-start gap-1 pt-4">
        <h3 className="text-30">{vehicle.name}</h3>
        <p className="text-sm text-muted-foreground">
          {[vehicle.models, `${vehicle.seatsLabel} seats`, `${vehicle.bags} bags`, vehicle.onRequest && "On request"]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p className="text-15 text-muted-foreground">{vehicle.bestFor}</p>
        {detailed ? (
          <ul className="my-2 w-full space-y-2 border-t border-border pt-3 text-sm">
            {vehicle.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        ) : null}
        <a
          href={buildWhatsAppLink(`Hi, I want to ask the fare for the ${vehicle.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask fare on WhatsApp for the ${vehicle.name}`}
          className="mt-2 inline-flex items-center gap-2 border-b border-navy-800 py-1 text-sm font-semibold text-navy-800 transition-colors duration-200 hover:border-gold-700 hover:text-gold-700"
        >
          Ask fare
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
