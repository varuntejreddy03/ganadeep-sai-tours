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
      className="fixed right-6 bottom-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-900 shadow-lg transition-colors duration-200 hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 fab:flex"
    >
      <MessageCircle className="relative h-7 w-7" aria-hidden="true" />
    </a>
  );
}
