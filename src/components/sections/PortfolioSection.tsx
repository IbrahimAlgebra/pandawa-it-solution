import { ArrowRight, Lightbulb } from "lucide-react";
import { PortfolioCard } from "@/components/sections/PortfolioCard";
import { LinkButton } from "@/components/ui/LinkButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  portfolioEmptyState,
  portfolioIntro,
  portfolioItems,
} from "@/data/portfolio";

export function PortfolioSection() {
  const hasItems = portfolioItems.length > 0;

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section-y bg-white">
      <div className="container-page flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id="portfolio-title"
          label={portfolioIntro.label}
          title={portfolioIntro.headline}
          description={portfolioIntro.description}
        />

        {hasItems ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {portfolioItems.map((item, index) => (
              <li key={item.id} className="flex">
                <Reveal className="w-full" delay={(index % 3) * 90}>
                  <PortfolioCard item={item} />
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <Reveal className="mx-auto w-full max-w-4xl">
            <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-[1.5rem] border border-line bg-canvas px-6 py-12 text-center sm:px-12 sm:py-14">
              <div className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
              <span className="gradient-brand relative grid size-14 place-items-center rounded-2xl text-white shadow-soft">
                <Lightbulb aria-hidden="true" className="size-7" strokeWidth={1.75} />
              </span>
              <div className="relative flex max-w-xl flex-col gap-3">
                <h3 className="font-heading text-2xl font-bold text-navy sm:text-[1.75rem]">
                  {portfolioEmptyState.title}
                </h3>
                <p className="text-base leading-relaxed text-ink-muted">
                  {portfolioEmptyState.description}
                </p>
              </div>
              <LinkButton href={portfolioEmptyState.ctaHref} className="relative">
                {portfolioEmptyState.ctaLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </LinkButton>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
