import { ArrowRight, Check, Clock, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import type { Package } from "../../data/packages";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card";

export function PackageCard({ pkg }: { pkg: Package }) {
  const whatsappMessage = `Hello Ganadeep Sai Tours, I want to enquire about the ${pkg.title} package (${pkg.duration}). Please share the details and fare.`;

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl pt-0 transition-shadow duration-300 hover:shadow-lg">
      <div className="relative">
        {/* TODO: replace with client photos */}
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          width={1200}
          height={800}
          loading="lazy"
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-gold-500 px-2.5 py-1 text-sm font-semibold text-navy-900">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {pkg.duration}
        </span>
      </div>
      <CardHeader className="pb-1">
        <CardTitle className="font-display text-xl leading-snug">
          {pkg.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grow space-y-3">
        <ul className="space-y-1.5">
          {pkg.highlights.slice(0, 3).map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                aria-hidden="true"
              />
              {highlight}
            </li>
          ))}
        </ul>
        {pkg.startingPrice ? (
          <p className="text-base font-semibold text-navy-800 tabular-nums">
            From ₹{pkg.startingPrice.toLocaleString("en-IN")}
          </p>
        ) : null}
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Link
          to={`/packages/${pkg.slug}`}
          className={cn(buttonVariants({ size: "sm" }), "w-full")}
          aria-label={`View the ${pkg.title} day plan`}
        >
          View day plan
          <ArrowRight aria-hidden="true" />
        </Link>
        <a
          href={buildWhatsAppLink(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "default", size: "sm" }),
            "w-full bg-gold-500 font-semibold text-navy-900 hover:bg-gold-300",
          )}
          aria-label={`Enquire about the ${pkg.title} package on WhatsApp`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </CardFooter>
    </Card>
  );
}
