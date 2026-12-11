import { Building2, CalendarCheck, Landmark, Mountain, Plane, Users } from "lucide-react";
import { Link } from "react-router";
import { useT } from "../../lib/i18n";

const tiles = [
  { label: "Pilgrimage Tours", to: "/services/pilgrimage-tours", Icon: Landmark },
  { label: "Holiday Trips", to: "/packages", Icon: Mountain },
  { label: "Family Tours", to: "/packages", Icon: Users },
  { label: "Airport Transfers", to: "/services/airport-transfer", Icon: Plane },
  { label: "Corporate Travel", to: "/services/corporate-transport", Icon: Building2 },
  { label: "Custom Packages", to: "/contact", Icon: CalendarCheck },
];

export function ServiceTiles() {
  const t = useT();
  return (
    <section className="bg-navy-950 pt-8 pb-4">
      <div className="wrap">
        <ul className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gold-500/40 bg-gold-100 md:grid-cols-3 lg:grid-cols-6">
          {tiles.map(({ label, to, Icon }) => (
            <li key={label} className="border-navy-800/10 not-first:border-t max-lg:odd:border-r lg:border-t-0 lg:not-first:border-l">
              <Link
                to={to}
                className="flex h-full flex-col items-center gap-2 px-3 py-5 text-center text-base font-semibold text-navy-800 transition-colors duration-200 hover:bg-white"
              >
                <Icon className="size-9 text-gold-700" aria-hidden="true" />
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
