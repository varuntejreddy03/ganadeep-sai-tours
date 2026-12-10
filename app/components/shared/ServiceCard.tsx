import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Service } from "../../data/services";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Card className="group flex h-full flex-col rounded-2xl transition-shadow duration-300 hover:shadow-lg">
      <CardHeader className="pb-2">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-600 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-900">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <CardTitle className="pt-3 font-display text-xl leading-snug">
          {service.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grow">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {service.short}
        </p>
      </CardContent>
      <CardFooter>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-600"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn more
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
