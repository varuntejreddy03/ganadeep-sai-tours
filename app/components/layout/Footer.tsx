import { Heart, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router";
import { navLinks, site } from "../../data/site";
import { useT } from "../../lib/i18n";
import { buildWhatsAppLink, telLink } from "../../lib/whatsapp";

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
  const t = useT();
  const heading = "text-xl font-semibold text-gold-300";
  const link = "transition-colors duration-200 hover:text-gold-300";

  return (
    <footer className="bg-navy-950 pb-14 text-white md:pb-0">
      <div className="wrap grid gap-10 border-t border-gold-500/40 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/brand/logo-full-white.svg" alt="Ganadeep Sai Tours & Travels" width={220} height={120} className="h-24 w-auto" />
          <p className="mt-4 max-w-xs text-white/80">{t("Cabs, tempo travellers and tour packages from Hyderabad.")}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className={heading}>{t("Quick Links")}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-white/85">
            {navLinks.map((item) => (
              <li key={item.to}>
                {item.hash ? (
                  <a href={item.to} className={link}>
                    {t(item.label)}
                  </a>
                ) : (
                  <Link to={item.to} className={link}>
                    {t(item.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={heading}>{t("Get In Touch")}</h2>
          <ul className="mt-4 space-y-3 text-white/85">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={telLink(phone)} className={`${link} inline-flex items-center gap-2 font-semibold tabular-nums`}>
                  <Phone className="size-4 text-gold-300" aria-hidden="true" />
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={buildWhatsAppLink("Hi, I want to ask about a trip.")} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}>
                <MessageCircle className="size-4 text-gold-300" aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${link} inline-flex items-center gap-2 break-all`}>
                <Mail className="size-4 shrink-0 text-gold-300" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 size-4 shrink-0 text-gold-300" aria-hidden="true" />
              {t(site.address)}
            </li>
          </ul>
        </div>
        <div>
          <h2 className={heading}>{t("Follow Us")}</h2>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-gold-500/60 text-gold-300 transition-colors duration-200 hover:bg-gold-500 hover:text-navy-950"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-navy-800 hover:bg-gold-100"
          >
            {t("Google Reviews")}
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="wrap flex flex-col justify-between gap-3 py-5 text-sm text-white/80 md:flex-row md:items-center">
          <p>© {year} Ganadeep Sai Tours &amp; Travels</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="transition-colors duration-200 hover:text-gold-300">
                  {t(label)}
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
