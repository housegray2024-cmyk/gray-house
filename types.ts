export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  category: 'living' | 'bedroom' | 'kitchen' | 'bathroom' | 'exterior';
}

export interface Amenity {
  icon: any; // Lucide icon component type
  label: string;
}

export interface Room {
  id: string;
  title: string;
  description: string;
  capacity: string;
  price: string;
  imageUrl: string;
  features: string[];
}

export interface Review {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  source: 'Airbnb' | 'Google';
}

export interface FaqItem {
  question: string;
  answer: string;
}