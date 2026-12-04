"use client";

import { Button, Card, Modal, useOverlayState } from "@heroui/react";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/sections/ContactForm";
import { ServiceIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

export type ServiceHue = "blue" | "purple" | "cyan";

const serviceBackgrounds: Record<string, string> = {
  website: "/images/services/website.jpg",
  "sistem-it": "/images/services/sistem-it.jpg",
  maintenance: "/images/services/maintenance.jpg",
  bot: "/images/services/bot.jpg",
  "cyber-security": "/images/services/cyber-security.jpg",
  "ai-otomasi": "/images/services/ai-otomasi.jpg",
  iot: "/images/services/iot.jpg",
  konsultan: "/images/services/konsultan.jpg",
  lainnya: "/images/services/lainnya.jpg",
};

export function ServiceCard({
  service,
  hue,
}: {
  service: Service;
  hue: ServiceHue;
}) {
  const state = useOverlayState();
  const formState = useOverlayState();
  const bgSrc = serviceBackgrounds[service.id];

  return (
    <Card
      variant="default"
      className={cn(
        "group h-full min-h-80 justify-between gap-6 overflow-hidden rounded-3xl  p-0 shadow-soft transition-shadow duration-200 hover:shadow-lift",
        // `hue-${hue}`,
      )}
    >
      {bgSrc && (
        <Image
          src={bgSrc}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 640px) 280px, 320px"
          className="pointer-events-none object-cover object-center brightness-40 contrast-100 transition-transform duration-500 group-hover:scale-105"
        />
      )}
      <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8">
        <Card.Header className="gap-2">
          <Card.Title className="font-heading text-xl font-bold text-canvas">
            {service.title}
          </Card.Title>
          <Card.Description className="text-[0.9375rem] leading-relaxed text-tint/80">
            {service.headline}
          </Card.Description>
        </Card.Header>
      </div>

      <Card.Footer className="relative z-10 px-10 py-8">
        <Button
          variant="secondary"
          onPress={state.open}
          aria-label={`Pelajari lebih lanjut tentang ${service.title}`}
          className="-ml-3 font-semibold text-ink"
        >
          Lihat Detail
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Button>
      </Card.Footer>

      <Modal.Backdrop isOpen={state.isOpen} onOpenChange={state.setOpen}>
        <Modal.Container scroll="inside">
          <Modal.Dialog className="sm:max-w-130 p-6 sm:p-8">
            <Modal.CloseTrigger />
            <Modal.Header>
              {/* <Modal.Icon className="bg-tint text-brand">
                <ServiceIcon name={service.icon} className="size-5" />
              </Modal.Icon> */}
              <Modal.Heading className="font-heading text-ink text-xl">
                {service.title}
              </Modal.Heading>
            </Modal.Header>
            <Modal.Body className="flex flex-col gap-4">
              <p className="font-heading text-base text-ink/90">
                {service.headline}
              </p>
              <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                {service.description}
              </p>
              <ul className="flex flex-col gap-2.5">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[0.9375rem] text-ink"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tint text-brand">
                      <Check
                        aria-hidden="true"
                        className="size-3"
                        strokeWidth={3}
                      />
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
            <Modal.Backdrop
              isOpen={formState.isOpen}
              onOpenChange={formState.setOpen}
            >
              <Modal.Container scroll="inside">
                <Modal.Dialog className="sm:max-w-130 p-6 sm:p-8">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    {/* <Modal.Icon className="bg-tint text-brand">
                      <ServiceIcon name={service.icon} className="size-5" />
                    </Modal.Icon> */}
                    <Modal.Heading className="font-heading text-ink text-xl mb-5">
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
