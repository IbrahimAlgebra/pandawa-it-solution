import { ServicesCarousel } from "@/components/sections/ServicesCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesIntro } from "@/data/services";

export function ServicesSection() {
  return (
    <section
      id="layanan"
      aria-labelledby="services-title"
      className="section-y bg-white"
    >
      <div className="flex flex-col gap-12 lg:gap-14">
        <div className="container-page w-full">
          <SectionHeading
            id="services-title"
            label={servicesIntro.label}
            title={servicesIntro.headline}
            description={servicesIntro.description}
          />
        </div>
        <ServicesCarousel services={services} />
      </div>
    </section>
  );
}
