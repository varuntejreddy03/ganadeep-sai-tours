import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import type { Service } from "../../data/services";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import { Card } from "../ui/card";
import { Reveal } from "./Reveal";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <Reveal className="h-full">
      <Card className="flex h-full flex-col overflow-hidden">
        <img
          src={service.image}
          alt={service.imageAlt}
          width={1200}
          height={800}
          loading="lazy"
          className="h-52 w-full object-cover"
        />
        <div className="flex grow flex-col p-6">
          <h3 className="flex items-start gap-3 text-xl font-bold">
            <Icon className="mt-1 size-5 shrink-0 text-gold-700" aria-hidden="true" />
            {service.title}
          </h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{service.short}</p>
          <ul className="mt-4 mb-6 space-y-2 text-sm">
            {service.included.slice(0, 3).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-gold-700" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            <Link
              to={`/services/${service.slug}`}
              className={cn(buttonVariants(), "grow")}
              aria-label={`View details of ${service.title}`}
            >
              View details
              <ArrowRight aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppLink(
                `Hello Ganadeep Sai Tours, I want to enquire about ${service.title}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "gold" }), "grow")}
              aria-label={`Enquire about ${service.title} on WhatsApp`}
            >
              <MessageCircle aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </Card>
    </Reveal>
  );
}
