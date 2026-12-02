import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { LinkButton } from "@/components/ui/LinkButton";
import { heroContent } from "@/data/contact";

export function HeroSection() {
  return (
    <section
      id="beranda"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-white"
    >
      <Image
        src="/images/hero3.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        className="pointer-events-none object-cover object-center brightness-50 contrast-100"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-white/95 via-white/50 to-transparent"
      />
      <div className="container-page relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24">
        <div className="flex flex-col items-start gap-6">
          <h1
            id="hero-title"
            style={{ "--enter-delay": "80ms" } as CSSProperties}
            className="animate-enter font-heading text-[2.125rem] leading-[1.12] font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            {heroContent.headline}
          </h1>

          <p
            style={{ "--enter-delay": "160ms" } as CSSProperties}
            className="animate-enter max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]"
          >
            {heroContent.description}
          </p>

          <div
            style={{ "--enter-delay": "240ms" } as CSSProperties}
            className="animate-enter flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <LinkButton
              href={heroContent.primaryCta.href}
              className="w-full sm:w-auto"
            >
              {heroContent.primaryCta.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </LinkButton>
            <LinkButton
              href={heroContent.secondaryCta.href}
              variant="outline"
              className="w-full bg-white sm:w-auto"
            >
              {heroContent.secondaryCta.label}
            </LinkButton>
          </div>

          {/* <p
            style={{ "--enter-delay": "320ms" } as CSSProperties}
            className="animate-enter border-l-2 border-cyan pl-3 text-sm font-medium text-ink/80"
          >
            {heroContent.trustStatement}
          </p> */}
        </div>

        <div
          style={{ "--enter-delay": "200ms" } as CSSProperties}
          className="animate-enter-right"
        >
          {/* <HeroVisual /> */}
        </div>
      </div>
    </section>
  );
}
