"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  ServiceCard,
  type ServiceHue,
} from "@/components/sections/ServiceCard";
import type { Service } from "@/types";

const hues: ServiceHue[] = ["blue", "purple", "cyan"];

export function ServicesCarousel({ services }: { services: Service[] }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdge();
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge]);

  const scrollByCard = (direction: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    const step = card.getBoundingClientRect().width + 20; // lebar kartu + gap-5
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div
      className="flex flex-col gap-6"
      role="region"
      aria-roledescription="carousel"
      aria-label="Daftar layanan"
    >
      <div className="container-page flex justify-center gap-3 sm:justify-end">
        <Button
          isIconOnly
          variant="outline"
          aria-label="Layanan sebelumnya"
          isDisabled={edge.start}
          onPress={() => scrollByCard(-1)}
          className="rounded-full"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </Button>
        <Button
          isIconOnly
          variant="outline"
          aria-label="Layanan berikutnya"
          isDisabled={edge.end}
          onPress={() => scrollByCard(1)}
          className="rounded-full"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </Button>
      </div>
      <ul
        ref={scroller}
        onScroll={updateEdge}
        className="carousel-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pb-4 sm:px-6 lg:px-8"
      >
        {services.map((service, index) => (
          <li
            key={service.id}
            className="flex w-80 shrink-0 snap-start scroll-ml-4 sm:w-108 sm:scroll-ml-6 lg:scroll-ml-8"
          >
            <ServiceCard service={service} hue={hues[index % hues.length]} />
          </li>
        ))}
      </ul>
    </div>
  );
}
