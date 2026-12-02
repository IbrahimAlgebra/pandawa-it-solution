/** Joins truthy class names. Kept tiny to avoid adding a dependency. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const siteConfig = {
  name: "Pandawa IT Solution",
  title: "Pandawa IT Solution | Solusi IT Lengkap untuk Bisnis",
  description:
    "Pandawa IT Solution menyediakan layanan pembuatan website, sistem IT, maintenance, cyber security, AI, IoT, dan otomasi untuk bisnis dan institusi.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};
