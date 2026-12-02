import Image from "next/image";
import { Card } from "@heroui/react";
import { FeatureIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { Feature } from "@/types";

export type FeatureCardSize = "large" | "wide" | "small";

/** Fallback backgrounds used while a cell has no photo (palette colours only). */
const fallbackFill = [
  "gradient-dark",
  "gradient-brand",
  "bg-navy",
  "gradient-dark",
] as const;

type FeatureCardProps = {
  feature: Feature;
  /** Position in the bento grid; also picks the fallback background. */
  index: number;
  size: FeatureCardSize;
};

/**
 * One bento cell: a photo (or brand gradient) fills the card, a navy overlay
 * keeps the white text readable, and the copy sits at the bottom.
 */
export function FeatureCard({ feature, index, size }: FeatureCardProps) {
  const isLarge = size === "large";

  return (
    <Card
      variant="default"
      className={cn(
        "group relative isolate h-full min-h-[15rem] justify-end gap-0 overflow-hidden rounded-[1.5rem] border-0 p-0 shadow-soft transition-shadow duration-200 hover:shadow-lift",
        !feature.imageSrc && fallbackFill[index % fallbackFill.length],
        isLarge && "min-h-[20rem] lg:min-h-0",
      )}
    >
      {feature.imageSrc ? (
        <Image
          src={feature.imageSrc}
          alt={feature.imageAlt ?? ""}
          fill
          sizes={
            isLarge
              ? "(min-width: 1024px) 600px, (min-width: 640px) 100vw, 100vw"
              : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          }
          loading="lazy"
          className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="bg-dots absolute inset-0 -z-20 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
          />
          <FeatureIcon
            name={feature.icon}
            className={cn(
              "absolute -z-10 text-white/10",
              isLarge ? "-top-6 -right-6 size-56" : "-top-4 -right-4 size-32",
            )}
          />
        </>
      )}

      {/* Readability overlay: strongest behind the text, clear at the top. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/70 via-60% to-navy/10"
      />

      <div className={cn("flex flex-col gap-3 p-6", isLarge && "sm:p-8")}>
        <span className="grid size-11 place-items-center rounded-xl bg-white/15 text-white ring-1 ring-white/25 backdrop-blur-sm">
          <FeatureIcon name={feature.icon} className="size-5" />
        </span>
        <Card.Header className="gap-2">
          <Card.Title
            className={cn(
              "font-heading leading-snug font-bold text-white",
              isLarge ? "text-2xl sm:text-3xl" : "text-lg",
            )}
          >
            {feature.title}
          </Card.Title>
          <Card.Description
            className={cn(
              "leading-relaxed text-white/85",
              isLarge ? "max-w-md text-base" : "text-[0.9375rem]",
            )}
          >
            {feature.description}
          </Card.Description>
        </Card.Header>
      </div>
    </Card>
  );
}
