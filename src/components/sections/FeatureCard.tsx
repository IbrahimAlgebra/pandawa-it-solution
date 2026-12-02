import { Card } from "@heroui/react";
import { FeatureIcon } from "@/components/ui/icons";
import type { Feature } from "@/types";

export function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <Card
      variant="default"
      className="h-full gap-5 rounded-[1.25rem] border border-line bg-white p-6 shadow-soft"
    >
      <span className="gradient-dark grid size-12 place-items-center rounded-xl text-white">
        <FeatureIcon name={feature.icon} className="size-6" />
      </span>
      <Card.Header className="gap-2">
        <Card.Title
          className="font-heading text-lg leading-snug font-bold text-navy"
        >
          {feature.title}
        </Card.Title>
        <Card.Description className="text-[0.9375rem] leading-relaxed text-ink-muted">
          {feature.description}
        </Card.Description>
      </Card.Header>
    </Card>
  );
}
