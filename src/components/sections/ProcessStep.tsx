import type { ProcessStepData } from "@/types";

type ProcessStepProps = {
  step: ProcessStepData;
  isLast: boolean;
};

/**
 * One step of the timeline. Vertical on mobile (number rail on the left),
 * a column of a horizontal timeline from `lg` upwards.
 */
export function ProcessStep({ step, isLast }: ProcessStepProps) {
  return (
    <li className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:gap-6 lg:pb-0">
      {/* Connector: vertical on mobile, horizontal on desktop */}
      {!isLast ? (
        <>
          <span
            aria-hidden="true"
            className="absolute top-14 bottom-0 left-6 w-px -translate-x-1/2 bg-gradient-to-b from-brand/50 to-cyan/20 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute top-6 left-14 hidden h-px w-[calc(100%-2rem)] bg-gradient-to-r from-brand/50 to-cyan/20 lg:block"
          />
        </>
      ) : null}

      <span
        aria-hidden="true"
        className="gradient-brand relative z-10 grid size-12 shrink-0 place-items-center rounded-2xl font-heading text-base font-extrabold text-white shadow-soft ring-4 ring-white"
      >
        {step.number}
      </span>

      <div className="flex flex-col gap-2 lg:pr-4">
        <h3 className="font-heading text-lg leading-snug font-bold text-navy">
          <span className="sr-only">Langkah {step.number}: </span>
          {step.title}
        </h3>
        <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{step.description}</p>
      </div>
    </li>
  );
}
