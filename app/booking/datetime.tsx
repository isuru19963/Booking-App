import { router } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BookingFooter } from '@/components/BookingFooter';
import { MonthCalendar } from '@/components/MonthCalendar';
import { ProgressHeader } from '@/components/ProgressHeader';
import { SlotGrid } from '@/components/SlotGrid';
import { Screen } from '@/components/ui/Screen';
import { BUSINESS } from '@/constants/business';
import { spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { useBookingsStore } from '@/store/bookingsStore';
import { getAvailableTimesForDate } from '@/utils/slotGenerator';

export default function BookingDateTimeStep() {
  const { colors } = useAppTheme();
  const { serviceId, staffId, date, time, setDateTime } = useBookingDraftStore();
  const bookings = useBookingsStore((s) => s.bookings);

  useEffect(() => {
    if (!serviceId) router.replace('/booking/service');
  }, [serviceId]);

  const slots = useMemo(() => {
    if (!date) return [];
    return getAvailableTimesForDate(staffId, bookings, date);
  }, [date, staffId, bookings]);

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <Screen scroll padded>
        <ProgressHeader currentStep={3} />
        <Text style={[styles.title, { color: colors.text }]}>Select date & time</Text>
        <MonthCalendar selectedDate={date} onSelectDate={(d) => setDateTime(d, '')} />
        {date ? (
          <>
            <Text style={[styles.label, { color: colors.text }]}>Available times</Text>
            <SlotGrid slots={slots} selectedTime={time} onSelect={(t) => setDateTime(date, t)} />
          </>
        ) : null}
        <Text style={[styles.tz, { color: colors.textMuted }]}>
          Times shown in {BUSINESS.timezone}
        </Text>
      </Screen>
      <BookingFooter
        title="Next"
        onPress={() => router.push('/booking/confirm')}
        disabled={!date || !time}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  title: { ...typography.title, marginBottom: spacing.md },
  label: { ...typography.headline, marginBottom: 12 },
  tz: { ...typography.caption, marginTop: spacing.md, textAlign: 'center' },
});
