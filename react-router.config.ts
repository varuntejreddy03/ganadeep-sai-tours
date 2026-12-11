import type { Config } from "@react-router/dev/config";
import { packages } from "./app/data/packages";
import { services } from "./app/data/services";

export default {
  ssr: false,
  prerender: [
    "/",
    "/services",
    "/fleet",
    "/packages",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/cancellation-policy",
    "/photo-credits",
    ...services.map((service) => `/services/${service.slug}`),
    ...packages.map((pkg) => `/packages/${pkg.slug}`),
  ],
} satisfies Config;
