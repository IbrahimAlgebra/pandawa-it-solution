"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Where the content travels from. `up` is the default. */
  direction?: "up" | "left" | "right";
  /** Stagger in milliseconds. */
  delay?: number;
};

/**
 * Fades and slides content in the first time it scrolls into view.
 *
 * Progressive by design:
 *  - Server-rendered markup is fully visible, so there is no blank page
 *    without JavaScript and no layout shift.
 *  - Only content that starts below the fold is hidden, right after mount
 *    (it is off-screen, so there is no flash), then revealed once.
 *  - Nothing is hidden when the visitor prefers reduced motion.
 *
 * State lives in a DOM attribute instead of React state, so revealing does not
 * re-render anything.
 */
export function Reveal({ children, className, direction = "up", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen at load (e.g. just under the hero): leave it alone.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal-dir={direction}
      className={className}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
