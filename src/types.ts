export interface ServiceItem {
  id: string;
  title: string;
  category: 'denting' | 'painting' | 'rims' | 'insurance';
  shortDesc: string;
  fullDesc: string;
  features: string[];
  estimatedTime: string;
  badge?: string;
  iconName: string;
  image?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  carModel: string;
}

export interface Testimonial {
  id: string;
  name: string;
  carModel: string;
  rating: number;
  comment: string;
  serviceUsed: string;
  date: string;
}

export interface QuoteRequest {
  carBrand: string;
  carModel: string;
  year: string;
  serviceType: string;
  damagedPanels: string[];
  customerName: string;
  phone: string;
  notes: string;
}
