"use client";

import { Accordion } from "@heroui/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/types";

/** HeroUI Accordion (React Aria Disclosure): keyboard accessible, animated. */
export function FAQAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion
      className="w-full divide-y divide-line overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-soft"
    >
      {items.map((item, index) => (
        <Accordion.Item key={item.question} id={`faq-${index}`}>
          <Accordion.Heading>
            <Accordion.Trigger className="gap-4 px-5 py-5 text-left font-heading text-base font-semibold text-navy sm:px-6 sm:text-[1.0625rem]">
              {item.question}
              <Accordion.Indicator>
                <ChevronDown aria-hidden="true" className="size-5 text-brand" />
              </Accordion.Indicator>
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink-muted sm:px-6">
              {item.answer}
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
