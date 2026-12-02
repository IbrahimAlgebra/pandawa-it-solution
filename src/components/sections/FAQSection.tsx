import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqIntro, faqs } from "@/data/faq";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-white">
      <div className="container-page flex flex-col gap-10 lg:gap-12">
        <SectionHeading id="faq-title" label="FAQ" title={faqIntro.headline} />
        <div className="mx-auto w-full max-w-3xl">
          <FAQAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
