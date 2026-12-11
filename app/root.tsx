import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import type { LinksFunction, MetaFunction } from "react-router";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { MobileActionBar } from "./components/shared/MobileActionBar";
import { WhatsAppFab } from "./components/shared/WhatsAppFab";
import { Toaster } from "./components/ui/sonner";
import { site } from "./data/site";
import { callLink } from "./lib/whatsapp";
import "./app.css";
import { LazyMotion, MotionConfig } from "motion/react";
import { LanguageProvider } from "./lib/i18n";
import { HERO_PHOTO } from "./data/photos";
import { sized } from "./lib/image";
import fontUrl from "@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2?url";

// TODO: replace with client photos

const ogImage = `${site.siteUrl}/og-image.png`;

export const links: LinksFunction = () => [
  { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
  { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/manifest.webmanifest" },
  { rel: "preconnect", href: "https://images.unsplash.com" },
  {
    rel: "preload",
    as: "image",
    imageSrcSet: [960, 1280, 1920]
      .map((width) => `${sized(HERO_PHOTO, width as 960)} ${width}w`)
      .join(", "),
    imageSizes: "100vw",
  },
  { rel: "preload", as: "font", type: "font/woff2", href: fontUrl, crossOrigin: "anonymous" },
];

export const meta: MetaFunction = () => [
  { title: "Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad" },
  {
    name: "description",
    content:
      "Cabs, tempo travellers & tour packages from Hyderabad, car rental in KPHB and Kukatpally, airport cabs, outstation trips and Tirupati tour packages. Open 24/7, 365 days.",
  },
  { name: "theme-color", content: "#0B1F3A" },
  { property: "og:type", content: "website" },
  { property: "og:site_name", content: site.name },
  {
    property: "og:title",
    content: "Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad",
  },
  {
    property: "og:description",
    content:
      "Cabs, tempo travellers & tour packages from Hyderabad, available 24/7, 365 days.",
  },
  { property: "og:url", content: site.siteUrl },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  {
    name: "twitter:title",
    content: "Ganadeep Sai Tours & Travels | Cabs & Tour Packages in Hyderabad",
  },
  {
    name: "twitter:description",
    content:
      "Cabs, tempo travellers & tour packages from Hyderabad, available 24/7, 365 days.",
  },
  { name: "twitter:image", content: ogImage },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <LazyMotion features={() => import("./lib/motion-features").then((m) => m.default)}>
    <MotionConfig reducedMotion="user">
    <LanguageProvider>
    <div className="flex min-h-screen flex-col bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-100 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="grow">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFab />
      <MobileActionBar />
      <Toaster />
    </div>
    </LanguageProvider>
    </MotionConfig>
    </LazyMotion>
  );
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const is404 =
    isRouteErrorResponse(error) && error.status === 404;
  const heading = is404 ? "Page not found" : "Something went wrong";
  const details = is404
    ? "The page you are looking for does not exist or may have moved. Please check the address, or go back home and we will help you plan your trip."
    : "Something went wrong while loading this page. Please try again, or call us, we are awake when you are.";
  // import.meta.env needs vite/client types, which the scoped typecheck
  // does not load, read it through a cast instead.
  const isDev =
    (import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV === true;
  const stack = !is404 && isDev && error instanceof Error ? error.stack : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-navy-900">
      <main className="flex grow flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home">
          <img
            src="/brand/logo-full-white.svg"
            alt="Ganadeep Sai Tours & Travels"
            width={220}
            height={64}
            className="h-14 w-auto"
          />
        </Link>
        <p
          aria-hidden="true"
          className="mt-10 font-display text-6xl font-bold text-gold-500 md:text-7xl"
        >
          {is404 ? "404" : "!"}
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
          {heading}
        </h1>
        <span
          aria-hidden="true"
          className="mt-4 block h-1 w-16 rounded-full bg-gold-500"
        />
        <p className="mt-4 max-w-md leading-relaxed text-white/75">
          {details}
        </p>
        {stack ? (
          <pre className="mt-6 w-full max-w-2xl overflow-x-auto rounded-xl bg-navy-950 p-4 text-left text-xs text-white/70">
            <code>{stack}</code>
          </pre>
        ) : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-gold-500 px-6 text-sm font-semibold text-navy-900 transition-colors hover:bg-gold-300"
          >
            Go to Home
          </Link>
          <a
            href={callLink()}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-white/30 bg-transparent px-6 text-sm font-semibold text-white transition-colors hover:border-gold-500 hover:text-gold-300"
          >
            Call {site.primaryPhone}
          </a>
        </div>
      </main>
    </div>
  );
}
