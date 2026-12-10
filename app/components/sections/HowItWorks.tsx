import { howItWorks } from "../../data/site";
import { SectionHeading } from "../shared/SectionHeading";

export function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Booked in three easy steps"
          description="No app to install, no payment links — just a call or a WhatsApp message."
        />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {howItWorks.map((item, index) => (
            <li key={item.step} className="relative text-center">
              {index < howItWorks.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-7 left-[calc(50%+3.5rem)] hidden h-0.5 w-[calc(100%-7rem)] bg-gold-200 md:block"
                />
              ) : null}
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 font-display text-xl font-bold text-navy-900 ring-4 ring-gold-100">
                {item.step}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">
                {item.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
