// Core TypeScript interfaces for the veterinary platform

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  price?: string;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  photo: string;
  specialties: string[];
}

export interface Review {
  id: string;
  author: string;
  authorPhoto?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface WorkingHours {
  day: string;
  open: string;
  close: string;
  isClosed?: boolean;
}

export interface Veterinary {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  address: string;
  city: string;
  neighborhood: string;
  phone: string;
  whatsapp: string;
  email: string;
  website?: string;
  coordinates: Coordinates;
  mainPhoto: string;
  photos: string[];
  rating: number;
  reviewCount: number;
  services: Service[];
  professionals: Professional[];
  reviews: Review[];
  workingHours: WorkingHours[];
  animalTypes: AnimalType[];
  featuredServices: string[];
  isOpen?: boolean;
  distance?: number;
}

export type AnimalType = 'dog' | 'cat' | 'exotic' | 'bird' | 'reptile' | 'small-mammal';

export type ServiceType = 
  | 'emergency'
  | 'vaccination'
  | 'surgery'
  | 'dental'
  | 'grooming'
  | 'boarding'
  | 'consultation'
  | 'laboratory'
  | 'imaging'
  | 'pharmacy';

export interface SearchFilters {
  location: string;
  services: ServiceType[];
  animalTypes: AnimalType[];
  sortBy: 'rating' | 'distance' | 'name';
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface SearchResponse {
  veterinaries: Veterinary[];
  total: number;
  page: number;
  pageSize: number;
}
