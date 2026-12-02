import { ProcessStep } from "@/components/sections/ProcessStep";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processIntro, processSteps } from "@/data/process";

export function ProcessSection() {
  return (
    <section id="proses" aria-labelledby="process-title" className="section-y bg-canvas">
      <div className="container-page flex flex-col gap-12 lg:gap-16">
        <SectionHeading
          id="process-title"
          label={processIntro.label}
          title={processIntro.headline}
          description={processIntro.description}
        />
        <ol className="mx-auto grid w-full max-w-xl grid-cols-1 lg:max-w-none lg:grid-cols-5 lg:gap-4">
          {processSteps.map((step, index) => (
            <ProcessStep key={step.number} step={step} isLast={index === processSteps.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
