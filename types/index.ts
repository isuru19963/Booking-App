export type BookingStatus = 'Confirmed' | 'Completed' | 'Cancelled';

export interface Service {
  id: string;
  name: string;
  categoryId: string;
  durationMin: number;
  price: number;
  description: string;
  /** Photo URL (https) for service card and detail hero */
  image: string;
  rating: number;
  included: string[];
}

export interface Staff {
  id: string;
  name: string;
  /** Profile photo URL (https) */
  avatar: string;
  rating: number;
  specialty: string;
  serviceIds: string[];
}

export interface Salon {
  id: string;
  name: string;
  image: string;
  rating: number;
  distance: string;
  tagline: string;
  address: string;
}

export interface TimeSlot {
  date: string;
  time: string;
  staffId?: string;
  available: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  staffId?: string;
  date: string;
  time: string;
  customerName: string;
  phone: string;
  email: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
}

export interface NotificationPrefs {
  bookingReminders: boolean;
  promotions: boolean;
  smsUpdates: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image?: string;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface BookingDraft {
  serviceId: string | null;
  staffId: string | null;
  date: string | null;
  time: string | null;
  rescheduleBookingId: string | null;
}
