import { useState, useEffect } from 'react';
import { Booking } from '../types';
import { mockBookingService } from '../core/booking/mockBooking';

export function useBookings(accountId: string = 'acc_001') {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, [accountId]);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await mockBookingService.getBookings(accountId);
      // Convert to our UI type
      const formatted: Booking[] = data.map((b) => ({
        id: b.id,
        barberId: b.barberId,
        barberName: b.barberName,
        service: b.serviceName,
        date: b.date.toISOString().split('T')[0],
        time: b.time,
        price: b.price,
        status: b.status,
        location: b.location,
      }));
      setBookings(formatted);
    } catch (error) {
      console.error('Failed to load bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const upcomingBookings = bookings.filter((b) => b.status === 'upcoming');
  const pastBookings = bookings.filter((b) => b.status === 'completed' || b.status === 'cancelled');

  return { bookings, upcomingBookings, pastBookings, loading, refresh: loadBookings };
}
