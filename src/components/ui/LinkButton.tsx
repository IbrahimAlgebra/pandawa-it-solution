import type { ReactNode } from "react";
import { buttonVariants, type ButtonVariants } from "@heroui/styles";
import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
  fullWidth?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

/**
 * Anchor styled with HeroUI's own button variants. HeroUI's Button is a
 * <button>, so navigation (hash links, wa.me) uses a real <a> for correct
 * semantics while keeping identical visuals.
 */
export function LinkButton({
  href,
  children,
  variant = "primary",
  size = "lg",
  fullWidth,
  className,
  external,
  ariaLabel,
  onClick,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        buttonVariants({ variant, size, fullWidth }),
        "rounded-xl font-semibold no-underline",
        className,
      )}
    >
      {children}
    </a>
  );
}
