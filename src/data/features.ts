import type { Feature } from "@/types";

export const featuresIntro = {
  label: "WHY PANDAWA",
  headline: "Lebih dari Sekadar Penyedia Jasa IT",
  description:
    "Kami percaya bahwa teknologi yang tepat dapat membuka peluang pertumbuhan bisnis yang lebih besar. Karena itu, kami mengutamakan solusi yang relevan, pendekatan yang terarah, dan dukungan yang berorientasi pada kebutuhan Anda.",
};

/**
 * Order matters: the bento layout in WhyChooseUsSection places item 1 as the
 * large cell, item 2 as the wide cell, and items 3 and 4 as small cells.
 *
 * To add photos, drop files into public/images/why/ and set `imageSrc`, e.g.
 *   imageSrc: "/images/why/solusi-terpercaya.jpg"
 * Until then every cell uses a brand-gradient background.
 */
export const features: Feature[] = [
  {
    title: "Solusi Terpercaya",
    description:
      "Kami mengutamakan kualitas solusi dan komunikasi yang transparan dalam setiap proses kerja sama.",
    icon: "handshake",
    imageSrc: "/images/why/solusi-terpercaya.jpg",
  },
  {
    title: "Tim Berpengalaman",
    description:
      "Didukung kemampuan teknis dan pemahaman terhadap berbagai kebutuhan teknologi informasi.",
    icon: "users",
    imageSrc: "/images/why/tim-berpengalaman.jpg",
  },
  {
    title: "Sesuai Kebutuhan",
    description:
      "Setiap solusi dirancang berdasarkan kebutuhan, skala, dan tujuan bisnis Anda.",
    icon: "target",
    imageSrc: "/images/why/sesuai-kebutuhan.jpg",
  },
  {
    title: "Business Growth",
    description:
      "Teknologi diarahkan untuk meningkatkan efisiensi pertumbuhan bisnis.",
    icon: "trending-up",
    imageSrc: "/images/why/business-growth.jpg",
  },
];
