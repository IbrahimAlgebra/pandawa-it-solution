import type { ServiceOption } from "@/types";

/**
 * Business-owner configuration. Nothing here is invented: any value that has
 * not been confirmed is left empty and the UI falls back to a placeholder.
 *
 * Set these via environment variables (see .env.example) or edit directly:
 *   NEXT_PUBLIC_WHATSAPP_NUMBER  international format, digits only, e.g. 62812xxxxxxx
 *   NEXT_PUBLIC_CONTACT_EMAIL
 *   NEXT_PUBLIC_OFFICE_ADDRESS
 */
export const contactConfig = {
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  address: process.env.NEXT_PUBLIC_OFFICE_ADDRESS ?? "",
  /**
   * Set to true only after the business owner confirms consultations are free.
   * Until then the neutral CTA label is used.
   */
  isConsultationFree: false,
};

/** DOM id of the consultation form card (scroll target for service CTAs). */
export const CONSULTATION_FORM_ID = "formulir-konsultasi";

export const placeholders = {
  whatsapp: "[Nomor WhatsApp]",
  email: "[Alamat Email]",
  address: "[Alamat Kantor]",
};

export const contactCta = {
  headline: "Siap Mengembangkan Bisnis dengan Teknologi?",
  description:
    "Ceritakan kebutuhan dan tantangan IT bisnis Anda kepada kami. Mari diskusikan solusi yang tepat untuk membantu pekerjaan menjadi lebih efisien dan bisnis berkembang lebih optimal.",
  supportingText:
    "Hubungi tim Pandawa IT Solution dan mulai langkah transformasi digital Anda.",
  label: contactConfig.isConsultationFree
    ? "Konsultasi Gratis Sekarang"
    : "Konsultasi Sekarang",
};

export const serviceOptions: ServiceOption[] = [
  { id: "website", label: "Pembuatan Website" },
  { id: "sistem-it", label: "Pembuatan Sistem IT" },
  { id: "maintenance", label: "Maintenance IT" },
  { id: "bot", label: "Pembuatan Bot" },
  { id: "cyber-security", label: "Cyber Security" },
  { id: "ai-otomasi", label: "AI & Otomasi" },
  { id: "iot", label: "IoT Solution" },
  { id: "konsultan", label: "IT Konsultan" },
  { id: "lainnya", label: "Lainnya" },
];

export const footerContent = {
  tagline: "Your Trusted IT Partner for Business Growth.",
  description:
    "Mitra teknologi untuk membantu bisnis dan institusi membangun, mengelola, serta mengembangkan ekosistem digital yang lebih efektif.",
  quickLinks: [
    { label: "Beranda", href: "#beranda" },
    { label: "Tentang Kami", href: "#tentang" },
    { label: "Layanan", href: "#layanan" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" },
  ],
  services: [
    "Website Development",
    "IT System Development",
    "IT Maintenance",
    "Bot Development",
    "Cyber Security",
    "AI & Automation",
    "IoT Solutions",
    "IT Consulting",
  ],
  copyright: "© 2026 Pandawa IT Solution. All Rights Reserved.",
};

export const heroContent = {
  eyebrow: "YOUR TRUSTED IT PARTNER FOR BUSINESS GROWTH",
  headline: "Solusi IT Lengkap untuk Bisnis & Institusi Anda",
  description:
    "Transformasikan bisnis Anda dengan teknologi yang tepat. Mulai dari pengembangan sistem, keamanan digital, hingga otomatisasi berbasis AI dan IoT — kami hadir sebagai mitra teknologi untuk mendukung kebutuhan IT Anda secara menyeluruh.",
  primaryCta: { label: "Konsultasikan Kebutuhan Anda", href: "#kontak" },
  secondaryCta: { label: "Lihat Layanan Kami", href: "#layanan" },
  trustStatement: "Satu mitra untuk berbagai kebutuhan teknologi bisnis Anda.",
};

/** Builds a wa.me link, or null while no WhatsApp number is configured. */
export function getWhatsAppUrl(message?: string): string | null {
  if (!contactConfig.whatsappNumber) return null;
  const base = `https://wa.me/${contactConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
