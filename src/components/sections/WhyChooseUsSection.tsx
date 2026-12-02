import { FeatureCard } from "@/components/sections/FeatureCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features, featuresIntro } from "@/data/features";

export function WhyChooseUsSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="why-title"
      className="section-y relative overflow-hidden bg-canvas"
    >
      <div className="container-page relative flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id="why-title"
          label={featuresIntro.label}
          title={featuresIntro.headline}
          description={featuresIntro.description}
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map((feature, index) => (
            <li key={feature.title} className="flex">
              <Reveal className="w-full" delay={index * 90}>
                <FeatureCard feature={feature} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
