import { Luggage, MessageCircle, Phone, Snowflake, Users } from "lucide-react";
import type { FleetVehicle } from "../../data/fleet";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";

export function FleetCard({ vehicle }: { vehicle: FleetVehicle }) {
  const whatsappMessage = `Hello Ganadeep Sai Tours, I want to enquire about the ${vehicle.name} (${vehicle.models}). Please share the fare details.`;

  return (
    <Card className="flex h-full flex-col overflow-hidden rounded-2xl pt-0 transition-shadow duration-300 hover:shadow-lg">
      <div className="relative">
        {/* TODO: replace with client photos */}
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          width={1200}
          height={800}
          loading="lazy"
          className="h-48 w-full object-cover"
        />
        {vehicle.ac ? (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-navy-800/90 px-2.5 py-1 text-xs font-semibold text-white">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            AC
          </span>
        ) : null}
      </div>
      <CardHeader className="pb-1">
        <CardTitle className="font-display text-xl leading-snug">
          {vehicle.name}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{vehicle.models}</p>
      </CardHeader>
      <CardContent className="grow space-y-3">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4 text-gold-600" aria-hidden="true" />
            {vehicle.seatsLabel} seater
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Luggage className="h-4 w-4 text-gold-600" aria-hidden="true" />
            {vehicle.bags} bags
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-navy-800">Best for: </span>
          {vehicle.bestFor}
        </p>
        <p className="text-sm font-semibold text-navy-800">
          {vehicle.startingPrice
            ? `Starting ₹${vehicle.startingPrice.toLocaleString("en-IN")}`
            : "Call for best price"}
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <a
          href={callLink()}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "flex-1",
          )}
          aria-label={`Call to book the ${vehicle.name}`}
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "default", size: "sm" }),
            "flex-1 bg-gold-500 font-semibold text-navy-900 hover:bg-gold-300",
          )}
          aria-label={`Enquire about the ${vehicle.name} on WhatsApp`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </CardFooter>
    </Card>
  );
}
