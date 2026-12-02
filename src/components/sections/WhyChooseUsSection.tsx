import {
  FeatureCard,
  type FeatureCardSize,
} from "@/components/sections/FeatureCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features, featuresIntro } from "@/data/features";

/**
 * Bento placement, by feature order.
 *  - mobile: one column
 *  - sm/md:  two columns (large and last span both)
 *  - lg:     four columns, large = 2x2, wide = 2x1, small = 1x1
 */
const bento: { size: FeatureCardSize; cell: string }[] = [
  { size: "large", cell: "sm:col-span-2 lg:col-span-2 lg:row-span-2" },
  { size: "wide", cell: "lg:col-span-2" },
  { size: "small", cell: "" },
  { size: "small", cell: "sm:col-span-2 lg:col-span-1" },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="tentang"
      aria-labelledby="why-title"
      className="section-y relative overflow-hidden bg-canva"
    >
      <div className="container-page relative flex flex-col gap-12 lg:gap-14">
        <SectionHeading
          id="why-title"
          label={featuresIntro.label}
          title={featuresIntro.headline}
          description={featuresIntro.description}
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:auto-rows-[minmax(15rem,auto)] lg:grid-cols-4 lg:gap-5">
          {features.map((feature, index) => {
            const layout = bento[index] ?? { size: "small" as const, cell: "" };
            return (
              <li key={feature.title} className={`flex ${layout.cell}`}>
                <Reveal className="w-full" delay={index * 90}>
                  <FeatureCard
                    feature={feature}
                    index={index}
                    size={layout.size}
                  />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
