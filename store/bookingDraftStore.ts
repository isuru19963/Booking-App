import { create } from 'zustand';
import type { BookingDraft } from '@/types';

const initialDraft: BookingDraft = {
  serviceId: null,
  staffId: null,
  date: null,
  time: null,
  rescheduleBookingId: null,
};

interface BookingDraftState extends BookingDraft {
  setService: (serviceId: string) => void;
  setStaff: (staffId: string | null) => void;
  setDateTime: (date: string, time: string) => void;
  setReschedule: (bookingId: string) => void;
  reset: () => void;
  startWithService: (serviceId: string) => void;
}

export const useBookingDraftStore = create<BookingDraftState>((set) => ({
  ...initialDraft,
  setService: (serviceId) => set({ serviceId }),
  setStaff: (staffId) => set({ staffId, date: null, time: null }),
  setDateTime: (date, time) => set({ date, time }),
  setReschedule: (bookingId) =>
    set({ rescheduleBookingId: bookingId }),
  reset: () => set({ ...initialDraft }),
  startWithService: (serviceId) =>
    set({
      ...initialDraft,
      serviceId,
    }),
}));
