import type { Booking, BookingStatus } from '@/types';
import { parseDateISO } from '@/utils/format';

export function getBookingDateTime(booking: Booking): Date {
  const [h, m] = booking.time.split(':').map(Number);
  const d = parseDateISO(booking.date);
  d.setHours(h, m, 0, 0);
  return d;
}

export function isUpcoming(booking: Booking): boolean {
  if (booking.status === 'Cancelled') return false;
  const now = new Date();
  const appt = getBookingDateTime(booking);
  if (booking.status === 'Completed') return false;
  return appt >= now;
}

export function isPast(booking: Booking): boolean {
  if (booking.status === 'Cancelled') return true;
  if (booking.status === 'Completed') return true;
  const now = new Date();
  return getBookingDateTime(booking) < now;
}

export function splitBookings(bookings: Booking[]): {
  upcoming: Booking[];
  past: Booking[];
} {
  const upcoming = bookings
    .filter(isUpcoming)
    .sort((a, b) => getBookingDateTime(a).getTime() - getBookingDateTime(b).getTime());
  const past = bookings
    .filter(isPast)
    .sort((a, b) => getBookingDateTime(b).getTime() - getBookingDateTime(a).getTime());
  return { upcoming, past };
}

export function slotKey(date: string, time: string, staffId?: string | null): string {
  return `${date}|${time}|${staffId ?? 'any'}`;
}

export function hasBookingConflict(
  bookings: Booking[],
  date: string,
  time: string,
  staffId: string | null,
  excludeBookingId?: string | null
): boolean {
  const active = bookings.filter(
    (b) =>
      b.status === 'Confirmed' &&
      b.id !== excludeBookingId &&
      b.date === date &&
      b.time === time
  );

  if (active.length === 0) return false;

  if (staffId) {
    return active.some((b) => !b.staffId || b.staffId === staffId);
  }

  return active.length > 0;
}

export function validateCustomerForm(
  name: string,
  phone: string,
  email: string
): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  if (!name.trim()) errors.name = 'Name is required';
  if (!phone.trim()) errors.phone = 'Phone is required';
  else if (!/^[\d\s+\-()]{7,}$/.test(phone.trim())) errors.phone = 'Enter a valid phone number';
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Enter a valid email';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export const STATUS_COLORS: Record<BookingStatus, string> = {
  Confirmed: '#7C5CFC',
  Completed: '#6B7280',
  Cancelled: '#EF4444',
};
