import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage';
import type { Booking } from '@/types';
import { generateBookingRef } from '@/utils/format';
import { hasBookingConflict } from '@/utils/bookingHelpers';
import { resolveStaffForSlot } from '@/utils/slotGenerator';
import * as storage from '@/utils/storage';

interface BookingsState {
  bookings: Booking[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  addBooking: (input: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Promise<{ ok: boolean; error?: string; booking?: Booking }>;
  cancelBooking: (id: string) => Promise<void>;
  updateBooking: (id: string, updates: Partial<Booking>) => Promise<void>;
  rescheduleBooking: (
    id: string,
    updates: Pick<Booking, 'date' | 'time' | 'staffId'>
  ) => Promise<{ ok: boolean; error?: string }>;
}

export const useBookingsStore = create<BookingsState>((set, get) => ({
  bookings: [],
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await storage.getItem(STORAGE_KEYS.bookings);
      const bookings: Booking[] = raw ? JSON.parse(raw) : [];
      set({ bookings, hydrated: true });
    } catch {
      set({ bookings: [], hydrated: true });
    }
  },

  addBooking: async (input) => {
    const { bookings } = get();
    const staffId =
      input.staffId ??
      resolveStaffForSlot(null, bookings, input.date, input.time) ??
      undefined;

    if (
      hasBookingConflict(bookings, input.date, input.time, staffId ?? null, null)
    ) {
      return { ok: false, error: 'This time slot is no longer available. Please choose another.' };
    }

    const booking: Booking = {
      ...input,
      staffId,
      id: generateBookingRef(),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    const updated = [...bookings, booking];
    await storage.setItem(STORAGE_KEYS.bookings, JSON.stringify(updated));
    set({ bookings: updated });
    return { ok: true, booking };
  },

  cancelBooking: async (id) => {
    const updated = get().bookings.map((b) =>
      b.id === id ? { ...b, status: 'Cancelled' as const } : b
    );
    await storage.setItem(STORAGE_KEYS.bookings, JSON.stringify(updated));
    set({ bookings: updated });
  },

  updateBooking: async (id, updates) => {
    const updated = get().bookings.map((b) => (b.id === id ? { ...b, ...updates } : b));
    await storage.setItem(STORAGE_KEYS.bookings, JSON.stringify(updated));
    set({ bookings: updated });
  },

  rescheduleBooking: async (id, updates) => {
    const { bookings } = get();
    const existing = bookings.find((b) => b.id === id);
    if (!existing) return { ok: false, error: 'Booking not found' };

    const staffId = updates.staffId ?? existing.staffId ?? null;
    if (
      hasBookingConflict(
        bookings,
        updates.date,
        updates.time,
        staffId,
        id
      )
    ) {
      return { ok: false, error: 'This time slot is no longer available.' };
    }

    const resolvedStaff =
      staffId ??
      resolveStaffForSlot(null, bookings, updates.date, updates.time);

    const updated = bookings.map((b) =>
      b.id === id
        ? {
            ...b,
            date: updates.date,
            time: updates.time,
            staffId: resolvedStaff,
            status: 'Confirmed' as const,
          }
        : b
    );
    await storage.setItem(STORAGE_KEYS.bookings, JSON.stringify(updated));
    set({ bookings: updated });
    return { ok: true };
  },
}));
