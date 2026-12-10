import { MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppLink, callLink } from "../../lib/whatsapp";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={callLink()}
        className="flex items-center justify-center gap-2 bg-navy-800 px-4 py-3.5 text-sm font-semibold text-white"
        aria-label="Call Ganadeep Sai Tours now"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call Now
      </a>
      <a
        href={buildWhatsAppLink(
          "Hello Ganadeep Sai Tours, I want to enquire about a cab.",
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-gold-500 px-4 py-3.5 text-sm font-semibold text-navy-900"
        aria-label="Chat with Ganadeep Sai Tours on WhatsApp"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
}
