import { ServiceCard, type ServiceHue } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesIntro } from "@/data/services";

/**
 * Fixed pseudo-random order: varied, no two neighbours alike, and identical on
 * server and client (a real Math.random() would cause hydration mismatches).
 */
const hues: ServiceHue[] = ["blue", "purple", "red", "green", "amber", "cyan", "purple", "blue", "red"];

export function ServicesSection() {
  const cardWidth = "w-[17.5rem] shrink-0 sm:w-80";

  return (
    <section id="layanan" aria-labelledby="services-title" className="section-y bg-white">
      <div className="flex flex-col gap-12 lg:gap-14">
        <div className="container-page w-full">
          <SectionHeading
            id="services-title"
            label={servicesIntro.label}
            title={servicesIntro.headline}
            description={servicesIntro.description}
          />
        </div>

        {/* Full-bleed endless carousel: second half is a decorative duplicate. */}
        <div className="marquee overflow-hidden" role="region" aria-label="Daftar layanan">
          <ul className="marquee-track flex w-max">
            {services.map((service, index) => (
              <li key={service.id} className={`${cardWidth} flex`}>
                <ServiceCard service={service} hue={hues[index % hues.length]} />
              </li>
            ))}
            {services.map((service, index) => (
              <li
                key={`dup-${service.id}`}
                aria-hidden="true"
                // @ts-expect-error React 19 accepts the boolean attribute at runtime
                inert=""
                className={`marquee-dup ${cardWidth} flex`}
              >
                <ServiceCard service={service} hue={hues[index % hues.length]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
