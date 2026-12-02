"use client";

import { Button, Drawer, useOverlayState } from "@heroui/react";
import { Menu } from "lucide-react";
import { LinkButton } from "@/components/ui/LinkButton";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";

type MobileNavigationProps = {
  items: NavItem[];
  activeId: string;
  cta: { label: string; href: string };
};

export function MobileNavigation({ items, activeId, cta }: MobileNavigationProps) {
  const state = useOverlayState();

  return (
    <>
      <Button
        isIconOnly
        variant="ghost"
        aria-label="Buka menu navigasi"
        className="rounded-xl text-navy lg:hidden"
        onPress={state.open}
      >
        <Menu aria-hidden="true" className="size-6" />
      </Button>
      <Drawer.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Drawer.Content placement="right">
          <Drawer.Dialog aria-label="Menu navigasi">
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading className="font-heading text-navy">Menu</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav aria-label="Navigasi utama (mobile)">
                <ul className="flex flex-col gap-1">
                  {items.map((item) => (
                    <li key={item.sectionId}>
                      <a
                        href={item.href}
                        onClick={state.close}
                        aria-current={activeId === item.sectionId ? "true" : undefined}
                        className={cn(
                          "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                          activeId === item.sectionId
                            ? "bg-tint text-brand"
                            : "text-ink hover:bg-tint hover:text-brand",
                        )}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </Drawer.Body>
            <Drawer.Footer>
              <LinkButton href={cta.href} fullWidth onClick={state.close}>
                {cta.label}
              </LinkButton>
            </Drawer.Footer>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </>
  );
}
