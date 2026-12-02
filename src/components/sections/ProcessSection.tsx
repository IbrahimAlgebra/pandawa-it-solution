import { ProcessStep } from "@/components/sections/ProcessStep";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processIntro, processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="proses" aria-labelledby="process-title" className="section-y overflow-x-clip bg-canvas">
      <div className="container-page flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          id="process-title"
          label={processIntro.label}
          title={processIntro.headline}
          description={processIntro.description}
        />
        <ol className="relative mx-auto flex w-full max-w-4xl flex-col gap-8 md:gap-10">
          {/* Timeline spine: left rail on mobile, centre line from md up */}
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px -translate-x-1/2 bg-gradient-to-b from-brand/60 via-cyan/40 to-brand/10 md:left-1/2"
          />
          {processSteps.map((step, index) => (
            <ProcessStep key={step.number} step={step} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}
