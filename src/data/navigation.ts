import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Beranda", href: "#beranda", sectionId: "beranda" },
  { label: "Tentang Kami", href: "#tentang", sectionId: "tentang" },
  { label: "Layanan", href: "#layanan", sectionId: "layanan" },
  { label: "Portfolio", href: "#portfolio", sectionId: "portfolio" },
  // { label: "FAQ", href: "#faq", sectionId: "faq" },
  { label: "Kontak", href: "#kontak", sectionId: "kontak" },
];

export const navbarCta = {
  label: "Konsultasi Sekarang",
  href: "#kontak",
};
