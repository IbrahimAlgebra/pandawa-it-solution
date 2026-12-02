import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/contact";

/**
 * Floating WhatsApp shortcut. Renders nothing until a WhatsApp number is
 * configured, so the page never ships a dead or invented contact link.
 */
export function WhatsAppFloatingButton() {
  const url = getWhatsAppUrl(
    "Halo Pandawa IT Solution, saya ingin berkonsultasi mengenai kebutuhan IT.",
  );
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi Pandawa IT Solution melalui WhatsApp (membuka tab baru)"
      className="gradient-brand fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center rounded-full text-white shadow-lift transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:right-6 sm:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  );
}
