import { site } from "../data/site";

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/\s+/g, "")}`;
}

export function callLink(): string {
  return telLink(site.primaryPhone);
}
