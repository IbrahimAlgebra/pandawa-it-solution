import { Chip } from "@heroui/react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  id?: string;
  align?: "left" | "center";
  /** Use on dark/gradient backgrounds. */
  invert?: boolean;
  as?: "h1" | "h2";
};

export function SectionHeading({
  label,
  title,
  description,
  id,
  align = "center",
  invert = false,
  as: Heading = "h2",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("w-full", align === "center" ? "mx-auto max-w-3xl" : "max-w-3xl")}>
      <div
        className={cn(
          "flex max-w-3xl flex-col gap-4",
          align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        )}
      >
        {label ? (
          <Chip
            variant="soft"
            color="default"
            className="gap-1.5 bg-mist font-heading text-xs font-bold tracking-[0.14em] text-ink"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-warm" />
            {label}
          </Chip>
        ) : null}
        <Heading
          id={id}
          className={cn(
            "font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]",
            invert ? "text-white" : "text-ink",
          )}
        >
          {title}
        </Heading>
        <span aria-hidden="true" className="h-1 w-12 rounded-full bg-warm" />
        {description ? (
          <p
            className={cn(
              "text-base leading-relaxed sm:text-[1.0625rem]",
              invert ? "text-white/80" : "text-ink-muted",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
