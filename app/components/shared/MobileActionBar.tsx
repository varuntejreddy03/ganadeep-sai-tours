import { MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";

/** Phones only. Appears once the first screen is scrolled past. */
export function MobileActionBar() {
  const { pathname } = useLocation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      setShown(window.scrollY > (hero ? hero.offsetHeight - 160 : 200));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <div
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-white p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-transform duration-250 md:hidden",
        !shown && "translate-y-full",
      )}
    >
      <a
        href={callLink()}
        className="flex h-10 items-center justify-center gap-2 rounded-btn border border-navy-800 text-base font-semibold text-navy-800"
        aria-label="Call Ganadeep Sai Tours"
      >
        <Phone className="size-4" aria-hidden="true" />
        Call
      </a>
      <a
        href={buildWhatsAppLink("Hi, I want to ask about a cab.")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 items-center justify-center gap-2 rounded-btn bg-gold-500 text-base font-semibold text-navy-900"
        aria-label="Chat with Ganadeep Sai Tours on WhatsApp"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
