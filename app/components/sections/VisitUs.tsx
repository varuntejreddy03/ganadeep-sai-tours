import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { site } from "../../data/site";
import { useT } from "../../lib/i18n";
import { buildWhatsAppLink, telLink } from "../../lib/whatsapp";

export function VisitUs() {
  const t = useT();
  return (
    <section className="bg-navy-900 py-14 md:py-20">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-40 text-gold-300 md:text-56">{t("Visit Us")}</h2>
          <ul className="mt-6 space-y-3 text-lg text-white">
            {site.phones.map((phone) => (
              <li key={phone}>
                <a href={telLink(phone)} className="inline-flex items-center gap-3 font-bold tabular-nums hover:text-gold-300">
                  <Phone className="size-5 text-gold-300" aria-hidden="true" />
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-5 shrink-0 text-gold-300" aria-hidden="true" />
              {t(site.address)}
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-5 shrink-0 text-gold-300" aria-hidden="true" />
              {t(site.hours)}
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink("Hi, I want to book a trip. Please share the options and fare.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-green-700 px-6 text-base font-semibold text-white hover:bg-green-600"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {t("WhatsApp us")}
            </a>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center rounded-full border border-gold-500 px-6 text-base font-semibold text-gold-300 hover:bg-gold-500/10"
            >
              {t("Open in Google Maps")}
            </a>
          </div>
        </div>
        <iframe
          title="Ganadeep Sai Tours & Travels on Google Maps"
          src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-2xl border-0 ring-1 ring-gold-500/40 lg:h-96"
        />
      </div>
    </section>
  );
}
