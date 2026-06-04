import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookingCard } from '@/components/BookingCard';
import { EmptyState } from '@/components/EmptyState';
import { SectionHeader } from '@/components/SectionHeader';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingsStore } from '@/store/bookingsStore';
import { splitBookings } from '@/utils/bookingHelpers';

type Segment = 'upcoming' | 'past';

export default function BookingsScreen() {
  const { colors } = useAppTheme();
  const bookings = useBookingsStore((s) => s.bookings);
  const [segment, setSegment] = useState<Segment>('upcoming');
  const { upcoming, past } = splitBookings(bookings);
  const list = segment === 'upcoming' ? upcoming : past;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.pad}>
        <Text style={[styles.pageTitle, { color: colors.text }]}>My Bookings</Text>
        <View style={[styles.segments, { backgroundColor: colors.primaryMuted }]}>
          {(['upcoming', 'past'] as Segment[]).map((key) => (
            <Pressable
              key={key}
              onPress={() => setSegment(key)}
              style={[
                styles.segment,
                segment === key && { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  { color: segment === key ? '#FFFFFF' : colors.textSecondary },
                ]}
              >
                {key === 'upcoming' ? 'Upcoming' : 'Past'}
              </Text>
            </Pressable>
          ))}
        </View>

        {list.length === 0 ? (
          <EmptyState
            icon="calendar-outline"
            title={segment === 'upcoming' ? 'No upcoming bookings' : 'No past bookings'}
            message={
              segment === 'upcoming'
                ? 'Book a service from Home to see appointments here.'
                : 'Completed and cancelled appointments appear here.'
            }
          />
        ) : (
          list.map((b) => (
            <BookingCard
              key={b.id}
              booking={b}
              onPress={() => router.push(`/booking-detail/${b.id}`)}
            />
          ))
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { padding: spacing.md, flex: 1 },
  pageTitle: { ...typography.title, marginBottom: spacing.md },
  segments: {
    flexDirection: 'row',
    borderRadius: radius.xl,
    padding: 4,
    marginBottom: spacing.lg,
  },
  segment: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: radius.xl,
    alignItems: 'center',
  },
  segmentText: { ...typography.caption, fontWeight: '600' },
});
