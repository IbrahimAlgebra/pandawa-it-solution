import Image from "next/image";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import {
  contactConfig,
  footerContent,
  getWhatsAppUrl,
  placeholders,
} from "@/data/contact";

function ContactLine({
  icon,
  label,
  value,
  href,
  isPlaceholder,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string | null;
  isPlaceholder: boolean;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 text-cyan" aria-hidden="true">
        {icon}
      </span>
      <span className="text-sm leading-relaxed text-ink">
        <span className="block text-xs font-semibold tracking-wide text-ink uppercase">
          {label}
        </span>
        {href && !isPlaceholder ? (
          <a href={href} className="transition-colors hover:text-ink-muted">
            {value}
          </a>
        ) : (
          value
        )}
      </span>
    </li>
  );
}

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const { whatsappNumber, email, address } = contactConfig;

  return (
    <footer className="text-navy">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <div className="w-fit">
              <Image
                src="/logo/pandawa-logo.png"
                alt="Pandawa IT Solution"
                width={2172}
                height={724}
                sizes="160px"
                className="h-9 w-auto"
              />
            </div>
            <p className="font-heading text-base font-semibold text-navy">
              {footerContent.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-ink">
              {footerContent.description}
            </p>
          </div>

          <nav aria-label="Tautan cepat">
            <h2 className="font-heading text-sm font-bold tracking-wide text-navy uppercase">
              Quick Links
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerContent.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink transition-colors hover:text-ink-muted"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide text-navy uppercase">
              Our Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerContent.services.map((service) => (
                <li key={service}>
                  <a
                    href="#layanan"
                    className="text-sm text-ink transition-colors hover:text-ink-muted"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide text-navy uppercase">
              Contact Information
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              <ContactLine
                icon={<MessageCircle className="size-4" />}
                label="WhatsApp"
                value={
                  whatsappNumber ? `+${whatsappNumber}` : placeholders.whatsapp
                }
                href={whatsappUrl}
                isPlaceholder={!whatsappNumber}
              />
              <ContactLine
                icon={<Mail className="size-4" />}
                label="Email"
                value={email || placeholders.email}
                href={email ? `mailto:${email}` : null}
                isPlaceholder={!email}
              />
              <ContactLine
                icon={<MapPin className="size-4" />}
                label="Address"
                value={address || placeholders.address}
                isPlaceholder={!address}
              />
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-ink sm:text-left">
          {footerContent.copyright}
        </div>
      </div>
    </footer>
  );
}
