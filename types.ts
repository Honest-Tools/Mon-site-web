
export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
  pricePeriod?: string;
  features: string[];
  popular?: boolean;
}

export type Page = 'home' | 'services' | 'about' | 'contact' | 'payment';
