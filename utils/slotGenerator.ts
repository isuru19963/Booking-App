import staffData from '@/data/staff.json';
import type { Booking, TimeSlot } from '@/types';
import { slotKey } from '@/utils/bookingHelpers';
import { toISODate } from '@/utils/format';

const STAFF_IDS = staffData.map((s) => s.id);
const DAYS_AHEAD = 14;

const BASE_TIMES: string[] = [];
for (let h = 9; h < 17; h++) {
  BASE_TIMES.push(`${String(h).padStart(2, '0')}:00`);
  BASE_TIMES.push(`${String(h).padStart(2, '0')}:30`);
}

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function isMockBooked(date: string, time: string, staffId: string): boolean {
  const seed = hashSeed(`${staffId}-${date}-${time}`);
  return seed % 5 === 0;
}

function getDateRange(): string[] {
  const dates: string[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < DAYS_AHEAD; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dates.push(toISODate(d));
  }
  return dates;
}

function isBookedByUser(
  bookings: Booking[],
  date: string,
  time: string,
  staffId: string
): boolean {
  return bookings.some(
    (b) =>
      b.status === 'Confirmed' &&
      b.date === date &&
      b.time === time &&
      (!b.staffId || b.staffId === staffId)
  );
}

function buildSlotsForStaff(
  staffId: string,
  bookings: Booking[],
  dateFilter?: string
): TimeSlot[] {
  const dates = dateFilter ? [dateFilter] : getDateRange();
  const slots: TimeSlot[] = [];

  for (const date of dates) {
    for (const time of BASE_TIMES) {
      const mockBooked = isMockBooked(date, time, staffId);
      const userBooked = isBookedByUser(bookings, date, time, staffId);
      slots.push({
        date,
        time,
        staffId,
        available: !mockBooked && !userBooked,
      });
    }
  }

  return slots;
}

export function getSlotsForStaff(
  staffId: string | null,
  bookings: Booking[],
  date?: string
): TimeSlot[] {
  if (staffId) {
    return buildSlotsForStaff(staffId, bookings, date);
  }

  const merged = new Map<string, TimeSlot>();

  for (const id of STAFF_IDS) {
    const staffSlots = buildSlotsForStaff(id, bookings, date);
    for (const slot of staffSlots) {
      const key = `${slot.date}|${slot.time}`;
      const existing = merged.get(key);
      if (!existing) {
        merged.set(key, { ...slot, staffId: undefined });
      } else if (slot.available) {
        merged.set(key, { ...existing, available: true });
      }
    }
  }

  return Array.from(merged.values()).sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });
}

export function getAvailableTimesForDate(
  staffId: string | null,
  bookings: Booking[],
  date: string
): TimeSlot[] {
  return getSlotsForStaff(staffId, bookings, date).filter((s) => s.date === date);
}

export function isSlotAvailable(
  staffId: string | null,
  bookings: Booking[],
  date: string,
  time: string
): boolean {
  if (staffId) {
    const slots = buildSlotsForStaff(staffId, bookings, date);
    const slot = slots.find((s) => s.time === time);
    return slot?.available ?? false;
  }

  return STAFF_IDS.some((id) => {
    const slots = buildSlotsForStaff(id, bookings, date);
    const slot = slots.find((s) => s.time === time);
    return slot?.available ?? false;
  });
}

export function resolveStaffForSlot(
  staffId: string | null,
  bookings: Booking[],
  date: string,
  time: string
): string | undefined {
  if (staffId) return staffId;
  return STAFF_IDS.find((id) => {
    const slots = buildSlotsForStaff(id, bookings, date);
    const slot = slots.find((s) => s.time === time);
    return slot?.available;
  });
}

export { BASE_TIMES, slotKey };
