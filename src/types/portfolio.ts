export type PortfolioCategory =
  | 'All'
  | 'Commercials'
  | 'Product Video'
  | 'AI Photography'
  | 'UGC'
  | 'Spokesperson'
  | 'Cartoon'
  | 'Image Editing';

export type PortfolioSource = 'client-provided' | 'concept';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProcessStepDetail {
  phase: string;
  details: string;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  source: PortfolioSource;
  badgeLabel?: string;
  clientName?: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  videoUrl?: string;
  videoType?: 'mp4' | 'youtube' | 'vimeo' | 'html5';
  beforeImage?: string;
  afterImage?: string;
  featured?: boolean;
  metrics?: ProjectMetric[];
  tools: string[];
  services: string[];
  clientType: string;
  gallery?: string[];
  processSteps?: ProcessStepDetail[];
  aspectRatio?: '16:9' | '4:3' | '1:1' | '9:16';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  subServices: string[];
  image: string;
  featuredCapabilities: string[];
}

export interface BeforeAfterPreset {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  beforeLabel: string;
  afterImage: string;
  afterLabel: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  service: string;
  description: string;
  timeline: string;
  budget: string;
}

export interface BrandIdentity {
  name: string;
  tagline: string;
  role: string;
  description: string;
  isFlagship?: boolean;
}
