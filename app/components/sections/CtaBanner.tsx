import { CTAButtons } from "../shared/CTAButtons";

export function CtaBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-20 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border-2 border-gold-500 bg-navy-800 px-6 py-12 text-center md:py-16">
        {/* TODO: replace with client photos */}
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1600&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          width={1600}
          height={900}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl leading-tight font-bold text-balance text-white md:text-4xl">
            Planning a trip? Talk to us now — we&apos;re awake when you are.
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/75">
            One call or WhatsApp message gets you the right vehicle, an
            honest fare and a driver who shows up on time.
          </p>
          <CTAButtons
            whatsappMessage="Hello Ganadeep Sai Tours, I want to plan a trip. Please help me with options and fares."
            size="lg"
            className="mt-8 justify-center"
          />
        </div>
      </div>
    </section>
  );
}
