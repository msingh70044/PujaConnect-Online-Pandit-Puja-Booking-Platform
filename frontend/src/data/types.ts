export type RitualCategory = 'Puja' | 'Havan' | 'Samskara' | 'Festival' | 'Vastu';

export interface Ritual {
  id: string;
  name: string;
  hindiName: string;
  category: RitualCategory;
  description: string;
  duration: string;
  priceRange: [number, number];
  locationType: ('Home' | 'Temple' | 'Online')[];
  materials: string[];
  benefits: string[];
  deity: string;
  emoji: string;
  accent: string;
}

export interface Pandit {
  id: string;
  name: string;
  hindiName?: string;
  city: string;
  state: string;
  experience: number;
  languages: string[];
  rituals: string[];
  rating: number;
  reviewCount: number;
  verified: boolean;
  bio: string;
  specialization: string;
  basePrice: number;
  availability: string[];
  image: string;
  completedPujas: number;
  responseTime: string;
}

export interface Booking {
  id: string;
  panditId: string;
  panditName: string;
  ritualId: string;
  ritualName: string;
  date: string;
  time: string;
  location: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  price: number;
  address: string;
  notes?: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  city: string;
  role: 'user' | 'pandit' | 'admin';
}
