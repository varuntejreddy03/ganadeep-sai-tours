import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../../lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppLink(
        "Hello Ganadeep Sai Tours, I want to enquire about a cab.",
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Ganadeep Sai Tours on WhatsApp"
      className="fixed right-4 bottom-20 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-lg transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 md:right-6 md:bottom-6"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-gold-500 opacity-40"
      />
      <MessageCircle className="relative h-7 w-7" aria-hidden="true" />
    </a>
  );
}
