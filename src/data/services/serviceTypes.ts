export type ServiceFeature = {
  title: string;
  description: string;
  iconName: string;
};

export type ServiceProcessStep = {
  step: number;
  title: string;
  description: string;
  deliverables?: string[];
};

export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceUseCase = {
  title: string;
  problem: string;
  solution: string;
  benefit: string;
};

export type ServicePageData = {
  id: string;
  slug: string;
  category: string;
  title: string;
  eyebrow: string;
  heroHeadline: string;
  heroDescription: string;
  primaryCTA: string;
  secondaryCTA: string;
  heroImage?: string;
  heroImageAlt: string;
  heroImagePosition?: string;
  overviewTitle: string;
  overviewDescription: string[];
  problems: ServiceFeature[];
  capabilities: ServiceFeature[];
  benefits: ServiceFeature[];
  useCases: ServiceUseCase[];
  process: ServiceProcessStep[];
  technologies?: string[];
  deliverables?: string[];
  industries?: string[];
  FAQs: ServiceFAQ[];
  relatedServiceSlugs: string[];
};
