import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesIntro } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="layanan" aria-labelledby="services-title" className="section-y bg-white">
      <div className="container-page flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id="services-title"
          label={servicesIntro.label}
          title={servicesIntro.headline}
          description={servicesIntro.description}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map((service) => (
            <li key={service.id} className="flex">
              <div className="w-full">
                <ServiceCard service={service} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
