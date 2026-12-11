import { cn } from "../../lib/utils";
import { CTAButtons } from "./CTAButtons";

export function PageHero({
  title,
  text,
  image,
  alt = "",
  message,
  children,
  className,
}: {
  title: string;
  text?: string;
  image: string;
  alt?: string;
  /** Prefilled WhatsApp message. Leave out to hide the buttons. */
  message?: string;
  /** Sits above the title. */
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950", className)}>
      <img
        src={image}
        alt={alt}
        width={1280}
        height={853}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full animate-kenburns object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/70 to-navy-950/30"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        {children ? <div className="mb-6 flex flex-wrap items-center gap-3">{children}</div> : null}
        <h1 className="max-w-3xl animate-rise text-4xl leading-none font-bold text-balance text-white md:text-6xl">
          {title}
        </h1>
        {text ? (
          <p className="mt-5 max-w-2xl animate-rise-late text-lg text-white/85">{text}</p>
        ) : null}
        {message ? (
          <CTAButtons whatsappMessage={message} size="lg" className="mt-8 animate-rise-later" />
        ) : null}
      </div>
    </section>
  );
}
