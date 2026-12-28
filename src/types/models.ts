export interface Property {
  _id: string;
  images?: string[];
  price: number | string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: string | number;
  type: string;
  propertyType?: string;
  category?: "Buy" | "Rent";
  yearBuilt?: number;
  description?: string;
  interiorDescription?: string;
  features?: string[];
  address?: string;
  agentId?: string;
  parking?: string;
  featured?: boolean;
  createdAt?: string;
}

export interface Agent {
  _id: string;
  name: string;
  title: string;
  experience: string;
  languages: string[];
  phone: string;
  email: string;
  image: string;
}

export interface Testimonial {
  _id?: string;
  name: string;
  location: string;
  testimonial: string;
  rating: number;
}

export interface ContactMessage {
  fullName: string;
  email: string;
  phone: string;
  message: string;
  subject: string;
  propertyId?: string;
  sourcePage?: string;
}
