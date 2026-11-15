export type ServiceFamily = 
  | 'digital-growth'
  | 'creative-production'
  | 'architecture-visualization'
  | 'technical-procurement';

export interface ServiceItem {
  id: string;
  name: string;
  family: ServiceFamily;
  tagline: string;
  description: string;
  deliverables: string[];
  channelsOrTech: string[];
  metrics: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  serviceId: string;
  category: string;
  heroImage: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  duration: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: 'crystal' | 'metal-wood' | 'luxury-gifts' | 'sustainable';
  material: string;
  description: string;
  moq: string;
  leadTime: string;
  image: string;
}

export interface OfficeLocation {
  city: string;
  country: string;
  timezone: string;
  timeOffset: number;
  address: string;
  phone: string;
  email: string;
  status: string;
}

export interface AttachmentFileState {
  file: File;
  name: string;
  size: number;
  type: string;
  status: 'selected' | 'uploading' | 'uploaded' | 'failed';
  error?: string;
  serverFileId?: string;
}

export interface QuoteDraft {
  serviceId?: string;
  serviceName?: string;
  serviceFamily?: ServiceFamily;
  productId?: string;
  projectReference?: string;
  email?: string;
}

export interface QuoteFormData {
  serviceFamily: ServiceFamily;
  serviceName: string;
  serviceId?: string;
  productId?: string;
  projectReference?: string;
  organization: string;
  fullName: string;
  email: string;
  phone: string;
  office: 'New York' | 'Dubai' | 'Lahore';
  budgetRange: string;
  timeline: string;
  projectBrief: string;
  attachments: AttachmentFileState[];
  privacyConsent: boolean;
  marketingConsent: boolean;
}
