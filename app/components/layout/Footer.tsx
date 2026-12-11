import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router";
import { navLinks, site } from "../../data/site";
import { services } from "../../data/services";
import { telLink } from "../../lib/whatsapp";

/**
 * Brand icons (Instagram / Facebook / LinkedIn) are drawn as inline SVGs:
 * the installed lucide-react version no longer ships brand icons, so
 * importing them from lucide-react would fail the build.
 */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const socials = [
  { label: "Instagram", href: site.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.facebook, Icon: FacebookIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedinIcon },
].filter((social) => social.href.trim() !== "");

const legal = [
  { to: "/privacy-policy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/cancellation-policy", label: "Cancellation" },
  { to: "/photo-credits", label: "Photo credits" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-800 pb-14 text-white md:pb-0">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 border-t border-white/15 py-12 md:py-14 lg:grid-cols-4 lg:gap-10">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" aria-label="Ganadeep Sai Tours & Travels, home">
            <img
              src="/brand/logo-horizontal-white.svg"
              alt="Ganadeep Sai Tours & Travels"
              width={220}
              height={64}
              loading="lazy"
              className="h-14 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
            Cabs, tempo travellers and tour packages from Hyderabad.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-sm text-white">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {site.hoursShort}
          </p>
          {socials.length > 0 ? (
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ganadeep Sai Tours on ${label}`}
                  className="inline-flex items-center gap-2 py-1 text-sm text-white/80 transition-colors duration-200 hover:text-gold-300"
                >
                  <Icon className="size-5" />
                  {label}
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <nav aria-label="Pages">
          <h3 className="text-base font-bold text-white">
            Pages
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/80 transition-colors hover:text-gold-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Our services">
          <h3 className="text-base font-bold text-white">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="text-sm text-white/80 transition-colors hover:text-gold-300"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-2 md:col-span-1">
          <h3 className="text-base font-bold text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a
                  href={telLink(phone)}
                  className="flex items-start gap-2.5 transition-colors hover:text-gold-300"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
                    aria-hidden="true"
                  />
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-2.5 break-all transition-colors hover:text-gold-300"
              >
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
                  aria-hidden="true"
                />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 transition-colors hover:text-gold-300"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-500"
                  aria-hidden="true"
                />
                {site.address}
              </a>
            </li>
          </ul>
        </div>
      </div>

      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col justify-between gap-3 py-5 text-sm text-white/80 md:flex-row md:items-center">
          <p>© {year} Ganadeep Sai Tours &amp; Travels</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="transition-colors duration-200 hover:text-gold-300">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Builder credit */}
      <div className="border-t border-white/10">
        <p className="flex items-center justify-center gap-1.5 px-4 py-4 text-sm text-white/70">
          Made with
          <Heart
            className="h-4 w-4 fill-red-500 text-red-500"
            aria-hidden="true"
          />
          <span className="sr-only">love</span>
          by
          <a
            href="https://www.staffarc.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-orange-400 transition-colors hover:text-orange-300 hover:underline hover:underline-offset-4"
          >
            <img
              src="https://www.staffarc.in/images/Staffarc-logo.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="h-9 w-auto"
            />
            StaffArc
          </a>
        </p>
      </div>
    </footer>
  );
}
