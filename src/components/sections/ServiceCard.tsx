"use client";

import { Button, Card, Modal, useOverlayState } from "@heroui/react";
import { ArrowRight, Check } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceIcon } from "@/components/ui/icons";
import type { Service } from "@/types";

/**
 * Card shows the title and the short headline. The longer description and the
 * full list of sub-services live in a HeroUI Modal opened by "Pelajari lebih
 * lanjut", which keeps the grid light while still exposing every detail.
 */
export function ServiceCard({ service }: { service: Service }) {
  const state = useOverlayState();
  const formState = useOverlayState();

  return (
    <Card
      variant="default"
      className="group h-full gap-4 rounded-[1.25rem] border border-line bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift"
    >
      <span className="grid size-12 place-items-center rounded-xl bg-tint text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
        <ServiceIcon name={service.icon} className="size-6" />
      </span>

      <Card.Header className="gap-2">
        <Card.Title className="font-heading text-xl font-bold text-navy">
          {service.title}
        </Card.Title>
        <Card.Description className="text-[0.9375rem] leading-relaxed text-ink-muted">
          {service.headline}
        </Card.Description>
      </Card.Header>

      <Card.Footer className="mt-auto">
        <Button
          variant="ghost"
          onPress={state.open}
          aria-label={`Pelajari lebih lanjut tentang ${service.title}`}
          className="-ml-3 rounded-lg font-semibold text-brand"
        >
          Pelajari lebih lanjut
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Button>
      </Card.Footer>

      <Modal.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Modal.Container scroll="inside">
          <Modal.Dialog className="sm:max-w-[520px]">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Icon className="bg-tint text-brand">
                <ServiceIcon name={service.icon} className="size-5" />
              </Modal.Icon>
              <Modal.Heading className="font-heading text-navy">
                {service.title}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="flex flex-col gap-4">
              <p className="font-heading text-base font-semibold text-navy">
                {service.headline}
              </p>
              <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ul className="flex flex-col gap-2.5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.9375rem] text-ink">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tint text-brand">
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Modal.Body>
            <Modal.Footer>
              <Button
                fullWidth
                size="lg"
                className="rounded-xl font-semibold"
                onPress={formState.open}
              >
                Diskusikan Kebutuhan Ini
                <ArrowRight aria-hidden="true" className="size-4" />
              </Button>
            </Modal.Footer>

            {/* Second modal, nested so closing it returns to the service details. */}
            <Modal.Backdrop isOpen={formState.isOpen} onOpenChange={formState.setOpen}>
              <Modal.Container scroll="inside">
                <Modal.Dialog className="sm:max-w-[520px]">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Icon className="bg-tint text-brand">
                      <ServiceIcon name={service.icon} className="size-5" />
                    </Modal.Icon>
                    <Modal.Heading className="font-heading text-navy">
                      Konsultasi {service.title}
                    </Modal.Heading>
                  </Modal.Header>
                  <Modal.Body>
                    <ContactForm initialService={service.id} />
                  </Modal.Body>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Card>
  );
}
