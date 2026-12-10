import { MessageCircle, Phone } from "lucide-react";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink, callLink, telLink } from "../../lib/whatsapp";
import { buttonVariants } from "../ui/button";

type ButtonSize = "default" | "lg";

export function CallButton({
  phone,
  label = "Call Now",
  size = "default",
  className,
}: {
  phone?: string;
  label?: string;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <a
      href={phone ? telLink(phone) : callLink()}
      className={cn(
        buttonVariants({ variant: "default", size }),
        "bg-gold-500 font-semibold text-navy-900 hover:bg-gold-300",
        className,
      )}
    >
      <Phone className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

export function WhatsAppButton({
  message = "Hello Ganadeep Sai Tours, I want to enquire about a cab.",
  label = "WhatsApp",
  size = "default",
  className,
}: {
  message?: string;
  label?: string;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <a
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: "outline", size }),
        "border-navy-800 bg-navy-800 font-semibold text-white hover:bg-navy-700 hover:text-white",
        className,
      )}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

export function CTAButtons({
  whatsappMessage,
  size = "default",
  className,
}: {
  whatsappMessage: string;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <CallButton size={size} />
      <WhatsAppButton message={whatsappMessage} size={size} />
    </div>
  );
}
