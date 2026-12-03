import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { LinkButton } from "@/components/ui/LinkButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CONSULTATION_FORM_ID,
  contactConfig,
  contactCta,
  getWhatsAppUrl,
  placeholders,
} from "@/data/contact";
import Image from "next/image";

export function ContactSection() {
  const whatsappUrl = getWhatsAppUrl(
    "Halo Pandawa IT Solution, saya ingin berkonsultasi mengenai kebutuhan IT.",
  );
  const { whatsappNumber, email, address } = contactConfig;

  const details = [
    {
      icon: <MessageCircle className="size-5" />,
      label: "WhatsApp",
      value: whatsappNumber ? `+${whatsappNumber}` : placeholders.whatsapp,
    },
    {
      icon: <Mail className="size-5" />,
      label: "Email",
      value: email || placeholders.email,
    },
    {
      icon: <MapPin className="size-5" />,
      label: "Alamat",
      value: address || placeholders.address,
    },
  ];

  return (
    <section
      id="kontak"
      aria-labelledby="contact-title"
      className="gradient-dark section-y relative overflow-hidden"
    >
      <Image
        src="/images/customer-service.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-35 brightness-75"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-950/70 to-slate-900/85"
      />

      <div className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-cyan/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 size-96 rounded-full bg-cyan/10 blur-3xl" />

      <div className="container-page relative grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading
            id="contact-title"
            title={contactCta.headline}
            description={contactCta.description}
            align="left"
            invert
          />
          {/* <p className="border-l-2 border-cyan pl-3 text-base font-medium text-white/90">
            {contactCta.supportingText}
          </p> */}

          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton
              href={whatsappUrl ?? `#${CONSULTATION_FORM_ID}`}
              external={Boolean(whatsappUrl)}
              variant="secondary"
              className="w-full bg-white text-ink hover:bg-white/90 sm:w-auto"
            >
              <MessageCircle aria-hidden="true" className="size-4" />
              {contactCta.label}
            </LinkButton>
          </div>

          <ul className="flex flex-col gap-4 border-t border-white/15 pt-6">
            {details.map((detail) => (
              <li
                key={detail.label}
                className="flex items-start gap-3 text-white/85"
              >
                <span className="mt-0.5 text-cyan" aria-hidden="true">
                  {detail.icon}
                </span>
                <span className="text-sm leading-relaxed">
                  <span className="block text-xs font-semibold tracking-wide text-white/55 uppercase">
                    {detail.label}
                  </span>
                  {detail.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Reveal direction="right" delay={120}>
          <div
            id={CONSULTATION_FORM_ID}
            className="rounded-[1.5rem] bg-white p-6 shadow-lift sm:p-8"
          >
            <h3 className="mb-6 font-heading text-xl font-bold text-ink">
              Formulir Konsultasi
            </h3>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
