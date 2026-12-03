/** Joins truthy class names. Kept tiny to avoid adding a dependency. */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export const siteConfig = {
  name: "Pandawa IT Solution",
  title: "Pandawa IT Solution | Your Trusted IT Partner for Business Growth",
  description:
    "Pandawa IT Solution menyediakan layanan pembuatan website, sistem IT, maintenance, cyber security, AI, IoT, dan otomasi untuk bisnis dan institusi.",
  url: "https://pandawa-it-solution.vercel.app",
};
