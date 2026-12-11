import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),
  route("services", "routes/services.tsx"),
  route("services/:slug", "routes/services.$slug.tsx"),
  route("fleet", "routes/fleet.tsx"),
  route("packages", "routes/packages.tsx"),
  route("packages/:slug", "routes/packages.$slug.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("privacy-policy", "routes/privacy-policy.tsx"),
  route("terms", "routes/terms.tsx"),
  route("cancellation-policy", "routes/cancellation-policy.tsx"),
  route("photo-credits", "routes/photo-credits.tsx"),
  route("*", "routes/$.tsx"),
] satisfies RouteConfig;
