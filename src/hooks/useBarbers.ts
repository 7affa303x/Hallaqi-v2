import { useState, useEffect } from 'react';
import { Barber, Service } from '../types';

const mockBarbers: Barber[] = [
  {
    id: 'barb_001',
    name: 'صالون الأناقة',
    nameEn: 'Elegance Salon',
    rating: 4.8,
    reviewCount: 124,
    priceRange: { min: 500, max: 1500 },
    distance: 1.2,
    location: 'الجزائر العاصمة',
    isFeatured: true,
    services: ['قص الشعر', 'تحديد اللحية', 'غسيل الشعر'],
  },
  {
    id: 'barb_002',
    name: 'حلاق الملك',
    nameEn: 'King Barber',
    rating: 4.6,
    reviewCount: 89,
    priceRange: { min: 400, max: 1200 },
    distance: 2.5,
    location: 'الجزائر العاصمة',
    isFeatured: true,
    services: ['قص الشعر', 'تحديد اللحية', 'صبغ الشعر'],
  },
  {
    id: 'barb_003',
    name: 'صالون الرجال الأنيق',
    nameEn: 'Gentlemen's Salon',
    rating: 4.9,
    reviewCount: 210,
    priceRange: { min: 700, max: 2000 },
    distance: 3.1,
    location: 'وهران',
    isFeatured: true,
    services: ['قص الشعر', 'مساج', 'ماسك الوجه'],
  },
  {
    id: 'barb_004',
    name: 'مختار للحلاقة',
    nameEn: 'Mokhtar Barber',
    rating: 4.4,
    reviewCount: 56,
    priceRange: { min: 300, max: 800 },
    distance: 0.8,
    location: 'الجزائر العاصمة',
    services: ['قص الشعر', 'تحديد اللحية'],
  },
  {
    id: 'barb_005',
    name: 'صالون الفخامة',
    nameEn: 'Luxury Salon',
    rating: 4.7,
    reviewCount: 145,
    priceRange: { min: 600, max: 1800 },
    distance: 4.2,
    location: 'قسنطينة',
    isFeatured: false,
    services: ['قص الشعر', 'صبغ الشعر', 'غسيل الشعر', 'مساج'],
  },
  {
    id: 'barb_006',
    name: 'حلاقة الشوارع',
    nameEn: 'Street Cuts',
    rating: 4.2,
    reviewCount: 34,
    priceRange: { min: 250, max: 600 },
    distance: 1.5,
    location: 'عنابة',
    services: ['قص الشعر'],
  },
  {
    id: 'barb_007',
    name: 'صالون الرجولة',
    nameEn: 'Manhood Salon',
    rating: 4.5,
    reviewCount: 78,
    priceRange: { min: 450, max: 1000 },
    distance: 2.8,
    location: 'الجزائر العاصمة',
    services: ['قص الشعر', 'تحديد اللحية', 'ماسك الوجه'],
  },
  {
    id: 'barb_008',
    name: 'حلاقة العاصمة',
    nameEn: 'Capital Cuts',
    rating: 4.3,
    reviewCount: 92,
    priceRange: { min: 350, max: 900 },
    distance: 5.0,
    location: 'الجزائر العاصمة',
    services: ['قص الشعر', 'صبغ الشعر'],
  },
];

const mockServices: Service[] = [
  { id: 'cat_001', name: 'قص الشعر', nameEn: 'Haircut', icon: 'scissors', priceRange: { min: 400, max: 800 } },
  { id: 'cat_002', name: 'تحديد اللحية', nameEn: 'Beard Trim', icon: 'beard', priceRange: { min: 300, max: 500 } },
  { id: 'cat_003', name: 'غسيل الشعر', nameEn: 'Hair Wash', icon: 'droplets', priceRange: { min: 200, max: 400 } },
  { id: 'cat_004', name: 'صبغ الشعر', nameEn: 'Hair Color', icon: 'palette', priceRange: { min: 1000, max: 2000 } },
  { id: 'cat_005', name: 'ماسك الوجه', nameEn: 'Face Mask', icon: 'sparkles', priceRange: { min: 500, max: 800 } },
  { id: 'cat_006', name: 'مساج', nameEn: 'Massage', icon: 'hand', priceRange: { min: 800, max: 1200 } },
];

export function useBarbers() {
  const [barbers] = useState<Barber[]>(mockBarbers);
  const [services] = useState<Service[]>(mockServices);
  const [loading, setLoading] = useState(false);

  const featuredBarbers = barbers.filter((b) => b.isFeatured);
  const nearbyBarbers = barbers.filter((b) => !b.isFeatured || b.distance <= 2);

  return {
    barbers,
    services,
    featuredBarbers,
    nearbyBarbers,
    loading,
  };
}
