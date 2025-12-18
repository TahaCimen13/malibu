export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  price?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export type Theme = 'light' | 'dark';
