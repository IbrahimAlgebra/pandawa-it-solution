export type NavItem = {
  label: string;
  href: string;
  /** Section id observed for the active navigation state. */
  sectionId: string;
};

export type ServiceIconKey =
  | "globe"
  | "layout-dashboard"
  | "wrench"
  | "bot"
  | "shield-check"
  | "brain-circuit"
  | "cpu"
  | "compass"
  | "layers";

export type Service = {
  id: string;
  title: string;
  headline: string;
  description: string;
  items: string[];
  icon: ServiceIconKey;
};

export type FeatureIconKey = "handshake" | "users" | "target" | "trending-up";

export type Feature = {
  title: string;
  description: string;
  icon: FeatureIconKey;
  /** Background photo for the bento cell. Falls back to a brand gradient when empty. */
  imageSrc?: string;
  /** Alt text for the photo. Leave empty when the photo is purely decorative. */
  imageAlt?: string;
};

export type PortfolioItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  imageSrc?: string;
  imageAlt?: string;
  url?: string;
  /** Must be true for any sample data so it is clearly labelled in the UI. */
  isPlaceholder?: boolean;
};

export type ProcessStepData = {
  number: string;
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceOption = {
  id: string;
  label: string;
};
