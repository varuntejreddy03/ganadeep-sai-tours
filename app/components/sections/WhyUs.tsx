import { Award, Bus, Headset, IndianRupee, ShieldCheck, UserCheck } from "lucide-react";
import { whyUs } from "../../data/site";
import { useT } from "../../lib/i18n";

const icons = [Bus, UserCheck, IndianRupee, Headset, ShieldCheck];

export function WhyUs() {
  const t = useT();
  return (
    <section className="bg-navy-900 pb-14 md:pb-20">
      <div className="wrap">
        <div className="grid items-center gap-6 rounded-2xl border border-gold-500/40 bg-gold-100 p-6 text-navy-800 lg:grid-cols-[auto_1fr] lg:gap-10">
          <h2 className="flex items-center gap-3 text-30 md:text-40">
            <Award className="size-10 shrink-0 text-gold-700" aria-hidden="true" />
            {t("Why Choose Ganadeep Sai?")}
          </h2>
          <ul className="grid grid-cols-2 gap-5 text-center sm:grid-cols-3 lg:grid-cols-5">
            {whyUs.map((label, index) => {
              const Icon = icons[index];
              return (
                <li key={label} className="flex flex-col items-center gap-2 text-sm font-semibold">
                  <Icon className="size-8 text-gold-700" aria-hidden="true" />
                  {t(label)}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
