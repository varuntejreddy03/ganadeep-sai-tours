import { Link } from "react-router";
import type { MetaFunction } from "react-router";
import { site } from "../data/site";
import { callLink } from "../lib/whatsapp";

const title =
  "Page not found | Ganadeep Sai Tours & Travels – Cabs & Tour Packages in Hyderabad";
const description =
  "The page you are looking for does not exist. Go back home to find cabs, tempo travellers and tour packages from Ganadeep Sai Tours & Travels, Hyderabad — open 24/7.";
const canonical = site.siteUrl;
const ogImage = `${site.siteUrl}/og-image.png`;

export const meta: MetaFunction = () => [
  { title },
  { name: "description", content: description },
  { property: "og:type", content: "website" },
  { property: "og:title", content: title },
  { property: "og:description", content: description },
  { property: "og:url", content: canonical },
  { property: "og:image", content: ogImage },
  { name: "twitter:card", content: "summary_large_image" },
  { name: "twitter:title", content: title },
  { name: "twitter:description", content: description },
  { name: "twitter:image", content: ogImage },
  { tagName: "link", rel: "canonical", href: canonical },
];

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-navy-900 px-4 py-16 text-center sm:px-6">
      <Link to="/" aria-label="Ganadeep Sai Tours & Travels — home">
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
        404
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-white md:text-4xl">
        Page not found
      </h1>
      <span
        aria-hidden="true"
        className="mt-4 block h-1 w-16 rounded-full bg-gold-500"
      />
      <p className="mt-4 max-w-md leading-relaxed text-white/75">
        The page you are looking for does not exist or may have moved. Check
        the address, or go back home — we will help you plan your trip from
        there.
      </p>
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
    </div>
  );
}
