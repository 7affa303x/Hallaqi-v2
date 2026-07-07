import { Booking, BookingService } from './types';

/**
 * Mock implementation of BookingService for Foundation Build.
 * TODO: Will be replaced with real backend API during Development Phase.
 */
const mockBookings: Booking[] = [
  {
    id: 'bk_001',
    accountId: 'acc_001',
    barberId: 'barb_001',
    barberName: 'صالون الأناقة',
    serviceId: 'srv_001',
    serviceName: 'قص الشعر',
    date: new Date('2026-07-10'),
    time: '14:00',
    price: 600,
    status: 'upcoming',
    location: 'الجزائر العاصمة',
    notes: 'قص كلاسيكي',
    createdAt: new Date('2026-07-05'),
  },
  {
    id: 'bk_002',
    accountId: 'acc_001',
    barberId: 'barb_002',
    barberName: 'حلاق الملك',
    serviceId: 'srv_002',
    serviceName: 'تحديد اللحية',
    date: new Date('2026-06-20'),
    time: '10:30',
    price: 400,
    status: 'completed',
    location: 'الجزائر العاصمة',
    createdAt: new Date('2026-06-18'),
  },
];

export const mockBookingService: BookingService = {
  async createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> {
    await new Promise((resolve) => setTimeout(resolve, 800));
    const newBooking: Booking = {
      ...booking,
      id: 'bk_' + Date.now(),
      createdAt: new Date(),
    };
    mockBookings.push(newBooking);
    return newBooking;
  },

  async getBookings(accountId: string): Promise<Booking[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockBookings.filter((b) => b.accountId === accountId);
  },

  async getBookingById(id: string): Promise<Booking | null> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return mockBookings.find((b) => b.id === id) || null;
  },

  async cancelBooking(id: string): Promise<Booking> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    const booking = mockBookings.find((b) => b.id === id);
    if (!booking) throw new Error('الحجز غير موجود');
    booking.status = 'cancelled';
    return booking;
  },

  async rescheduleBooking(id: string, date: Date, time: string): Promise<Booking> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const booking = mockBookings.find((b) => b.id === id);
    if (!booking) throw new Error('الحجز غير موجود');
    booking.date = date;
    booking.time = time;
    return booking;
  },
};
