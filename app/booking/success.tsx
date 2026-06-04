import { router, useLocalSearchParams } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingsStore } from '@/store/bookingsStore';
import { formatDisplayDate, formatTime12 } from '@/utils/format';
import { getServiceById } from '@/utils/data';

export default function BookingSuccessScreen() {
  const { colors } = useAppTheme();
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const booking = useBookingsStore((s) => s.bookings.find((b) => b.id === bookingId));
  const service = booking ? getServiceById(booking.serviceId) : null;

  const addToCalendar = () => {
    Alert.alert(
      'Add to calendar',
      'Calendar export is not configured in this demo. Your booking is saved under Bookings.'
    );
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
          <Icon name="checkmark-circle" size={48} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Booking confirmed</Text>
        <Text style={[styles.ref, { color: colors.primary }]}>{bookingId}</Text>
        {booking && service && (
          <Text style={[styles.detail, { color: colors.textSecondary }]}>
            {service.name}
            {'\n'}
            {formatDisplayDate(booking.date)} at {formatTime12(booking.time)}
          </Text>
        )}
      </View>
      <View style={styles.footer}>
        <Button title="Add to calendar" onPress={addToCalendar} variant="outline" />
        <Button
          title="View bookings"
          onPress={() => router.replace('/(tabs)/bookings')}
          style={{ marginTop: spacing.sm }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.lg },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: { ...typography.display, fontSize: 24, marginBottom: spacing.sm },
  ref: { ...typography.bodyMedium, fontWeight: '700', marginBottom: spacing.sm },
  detail: { ...typography.body, textAlign: 'center', lineHeight: 22 },
  footer: { padding: spacing.lg },
});
