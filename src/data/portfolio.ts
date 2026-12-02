import type { PortfolioItem } from "@/types";

export const portfolioIntro = {
  label: "OUR WORK",
  headline: "Solusi yang Kami Bangun untuk Kebutuhan Digital",
  description:
    "Setiap proyek memiliki tantangan dan kebutuhan yang berbeda. Kami berfokus membangun solusi teknologi yang relevan dengan kebutuhan dan tujuan setiap klien.",
};

/**
 * VERIFIED portfolio entries. Add real projects here and the section will
 * automatically switch from the "discuss your project" panel to a card grid.
 * Do not add invented clients, projects, or statistics.
 */
export const portfolioItems: PortfolioItem[] = [];

/**
 * Example shape only, to show how a real entry looks. It is never rendered
 * unless it is deliberately moved into `portfolioItems`, and any sample entry
 * must keep `isPlaceholder: true` so the UI labels it as sample content.
 */
export const portfolioPlaceholderExample: PortfolioItem = {
  id: "placeholder-example",
  name: "Nama Proyek (contoh)",
  category: "Kategori Layanan",
  description: "Deskripsi singkat proyek akan ditampilkan di sini.",
  stack: ["Next.js", "TypeScript"],
  isPlaceholder: true,
};

/** Shown instead of fake case studies while `portfolioItems` is empty. */
export const portfolioEmptyState = {
  title: "Ceritakan Proyek Anda",
  description:
    "Setiap solusi dimulai dari pemahaman terhadap kebutuhan Anda. Diskusikan rencana proyek Anda bersama tim kami, dan kami bantu merumuskan pendekatan teknologi yang tepat.",
  ctaLabel: "Diskusikan Proyek Anda",
  ctaHref: "#kontak",
};
