export interface Booking {
  id: string;
  accountId: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  date: Date;
  time: string;
  price: number;
  status: 'upcoming' | 'completed' | 'cancelled' | 'pending';
  location: string;
  notes?: string;
  createdAt: Date;
}

export interface BookingService {
  createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking>;
  getBookings(accountId: string): Promise<Booking[]>;
  getBookingById(id: string): Promise<Booking | null>;
  cancelBooking(id: string): Promise<Booking>;
  rescheduleBooking(id: string, date: Date, time: string): Promise<Booking>;
}
