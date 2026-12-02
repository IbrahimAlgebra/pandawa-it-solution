import {
  Bot,
  BrainCircuit,
  Compass,
  Cpu,
  Globe,
  Handshake,
  Layers,
  LayoutDashboard,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIconKey, ServiceIconKey } from "@/types";

const serviceIcons: Record<ServiceIconKey, LucideIcon> = {
  globe: Globe,
  "layout-dashboard": LayoutDashboard,
  wrench: Wrench,
  bot: Bot,
  "shield-check": ShieldCheck,
  "brain-circuit": BrainCircuit,
  cpu: Cpu,
  compass: Compass,
  layers: Layers,
};

const featureIcons: Record<FeatureIconKey, LucideIcon> = {
  handshake: Handshake,
  users: Users,
  target: Target,
  "trending-up": TrendingUp,
};

export function ServiceIcon({
  name,
  className,
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  const Icon = serviceIcons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}

export function FeatureIcon({
  name,
  className,
}: {
  name: FeatureIconKey;
  className?: string;
}) {
  const Icon = featureIcons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
