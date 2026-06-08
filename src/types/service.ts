export type ServiceCategory =
  | 'Surgical'
  | 'Cosmetic'
  | 'Preventive'
  | 'Restorative'
  | 'Pediatric'
  | 'Diagnostic';

export interface PricingTier {
  name: 'Basic' | 'Standard' | 'Premium';
  price: string;
  features: string[];
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  name: string;
  nameUrdu?: string;
  shortDesc: string;
  longDesc: string;
  category: ServiceCategory;
  icon: string;
  procedures: string[];
  benefits: string[];
  whoNeedsIt: string[];
  process: ProcessStep[];
  pricing: PricingTier[];
  faqs: ServiceFAQ[];
  image: string;
}
