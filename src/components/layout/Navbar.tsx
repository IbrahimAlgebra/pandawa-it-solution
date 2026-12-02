"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { LinkButton } from "@/components/ui/LinkButton";
import { navbarCta, navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("beranda");

  // Elevated background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active link follows the section crossing the upper part of the viewport.
  useEffect(() => {
    const targets = navigation
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-200",
        scrolled
          ? "border-b border-line bg-white/95 shadow-soft backdrop-blur"
          : "border-b border-transparent bg-white",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 lg:h-20">
        <a
          href="#beranda"
          aria-label="Pandawa IT Solution, kembali ke beranda"
          className="shrink-0 rounded-lg"
        >
          <Image
            src="/logo/pandawa-logo.png"
            alt="Pandawa IT Solution"
            width={2172}
            height={724}
            priority
            sizes="(min-width: 1024px) 168px, 132px"
            className="h-10 w-auto lg:h-12"
          />
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = activeId === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium transition-colors",
                      isActive
                        ? "text-brand"
                        : "text-ink-muted hover:text-brand",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton
            href={navbarCta.href}
            size="md"
            className="hidden sm:inline-flex"
          >
            {navbarCta.label}
          </LinkButton>
          <MobileNavigation
            items={navigation}
            activeId={activeId}
            cta={navbarCta}
          />
        </div>
      </div>
    </header>
  );
}
