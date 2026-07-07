export interface Barber {
  id: string;
  name: string;
  nameEn: string;
  rating: number;
  reviewCount: number;
  priceRange: { min: number; max: number };
  distance: number;
  location: string;
  image?: string;
  isFeatured?: boolean;
  services: string[];
}

export interface Service {
  id: string;
  name: string;
  nameEn: string;
  icon: string;
  priceRange: { min: number; max: number };
}

export interface Booking {
  id: string;
  barberId: string;
  barberName: string;
  service: string;
  date: string;
  time: string;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  location: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  language: 'ar' | 'en';
  createdAt: string;
}

export type Language = 'ar' | 'en';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'booking' | 'promo' | 'system';
}
