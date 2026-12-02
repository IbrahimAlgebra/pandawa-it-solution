import { Reveal } from "@/components/ui/Reveal";
import type { ProcessStepData } from "@/types";

type ProcessStepProps = {
  step: ProcessStepData;
  index: number;
};

/**
 * One step of the vertical timeline.
 * Mobile: number rail on the left, card on the right.
 * md+: zig-zag, with the card alternating left/right of a centre line.
 */
export function ProcessStep({ step, index }: ProcessStepProps) {
  const isLeft = index % 2 === 0;

  return (
    <li className="relative grid grid-cols-[3rem_1fr] items-start gap-x-5 md:grid-cols-[1fr_3rem_1fr] md:gap-x-8">
      <Reveal className="md:col-start-2 md:row-start-1" delay={0}>
        <span
          aria-hidden="true"
          className="gradient-brand relative z-10 grid size-12 place-items-center rounded-2xl font-heading text-base font-extrabold text-white shadow-soft ring-4 ring-canvas"
        >
          {step.number}
        </span>
      </Reveal>

      <Reveal
        direction={isLeft ? "left" : "right"}
        delay={80}
        className={
          isLeft
            ? "md:col-start-1 md:row-start-1 md:text-right"
            : "md:col-start-3 md:row-start-1"
        }
      >
        <div className="flex flex-col gap-2 rounded-[1.25rem] border border-line bg-white p-5 shadow-soft sm:p-6">
          <h3 className="font-heading text-lg leading-snug font-bold text-navy">
            <span className="sr-only">Langkah {step.number}: </span>
            {step.title}
          </h3>
          <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{step.description}</p>
        </div>
      </Reveal>
    </li>
  );
}
