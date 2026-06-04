import { router, useLocalSearchParams } from 'expo-router';
import { Alert, Linking, StyleSheet, Text, View } from 'react-native';

import { AppImage } from '@/components/ui/AppImage';
import { PhotoAvatar } from '@/components/ui/PhotoAvatar';
import { Button } from '@/components/ui/Button';
import { Screen } from '@/components/ui/Screen';
import { SectionHeader } from '@/components/SectionHeader';
import { BUSINESS } from '@/constants/business';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { useBookingsStore } from '@/store/bookingsStore';
import { STATUS_COLORS } from '@/utils/bookingHelpers';
import { getServiceById, getStaffById } from '@/utils/data';
import { formatDisplayDate, formatPrice, formatTime12 } from '@/utils/format';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const booking = useBookingsStore((s) => s.bookings.find((b) => b.id === id));
  const cancelBooking = useBookingsStore((s) => s.cancelBooking);
  const { setService, setStaff, setDateTime, setReschedule, reset } = useBookingDraftStore();

  if (!booking) {
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Booking not found.</Text>
      </Screen>
    );
  }

  const service = getServiceById(booking.serviceId);
  const staff = booking.staffId ? getStaffById(booking.staffId) : null;
  const canModify = booking.status === 'Confirmed';

  const reschedule = () => {
    reset();
    setReschedule(booking.id);
    setService(booking.serviceId);
    setStaff(booking.staffId ?? null);
    setDateTime(booking.date, booking.time);
    router.push('/booking/datetime');
  };

  const cancel = () => {
    Alert.alert('Cancel booking', 'Are you sure you want to cancel this appointment?', [
      { text: 'Keep appointment', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: async () => {
          await cancelBooking(booking.id);
          router.back();
        },
      },
    ]);
  };

  const call = () => Linking.openURL(`tel:${BUSINESS.phone}`);

  return (
    <Screen scroll>
      <View style={[styles.card, shadow.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        {service ? (
          <AppImage uri={service.image} style={styles.heroImage} fallbackLabel={service.name.slice(0, 1)} />
        ) : null}
        {staff ? (
          <View style={styles.staffRow}>
            <PhotoAvatar uri={staff.avatar} name={staff.name} size={40} />
            <Text style={[styles.staffName, { color: colors.textSecondary }]}>{staff.name}</Text>
          </View>
        ) : null}
        <Text style={[styles.name, { color: colors.text }]}>{service?.name}</Text>
        <View style={[styles.badge, { backgroundColor: STATUS_COLORS[booking.status] + '18' }]}>
          <Text style={[styles.status, { color: STATUS_COLORS[booking.status] }]}>
            {booking.status}
          </Text>
        </View>
        <Text style={[styles.line, { color: colors.textSecondary }]}>
          {formatDisplayDate(booking.date)} · {formatTime12(booking.time)}
        </Text>
        <Text style={[styles.line, { color: colors.textMuted }]}>
          {staff ? staff.name : 'Any available professional'}
        </Text>
        <Text style={[styles.price, { color: colors.text }]}>
          {service ? formatPrice(service.price) : ''}
        </Text>
        <Text style={[styles.ref, { color: colors.textMuted }]}>Reference {booking.id}</Text>
      </View>

      <SectionHeader title="Customer details" />
      <View style={[styles.infoBlock, { borderColor: colors.border, backgroundColor: colors.surface }]}>
        <Text style={[styles.infoLine, { color: colors.text }]}>{booking.customerName}</Text>
        <Text style={[styles.infoLine, { color: colors.textSecondary }]}>{booking.phone}</Text>
        {booking.email ? (
          <Text style={[styles.infoLine, { color: colors.textSecondary }]}>{booking.email}</Text>
        ) : null}
        {booking.notes ? (
          <Text style={[styles.notes, { color: colors.textSecondary }]}>{booking.notes}</Text>
        ) : null}
      </View>

      {canModify && (
        <View style={styles.actions}>
          <Button title="Reschedule" onPress={reschedule} variant="secondary" />
          <Button title="Cancel booking" onPress={cancel} variant="outline" />
        </View>
      )}
      <Button title="Contact provider" onPress={call} variant="ghost" style={{ marginTop: spacing.sm }} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: 160,
    borderRadius: radius.md,
    marginBottom: spacing.md,
  },
  staffRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
    alignSelf: 'flex-start',
  },
  staffName: { ...typography.caption },
  name: { ...typography.title, marginBottom: spacing.sm },
  badge: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: radius.sm, marginBottom: spacing.sm },
  status: { ...typography.label, textTransform: 'none' },
  line: { ...typography.caption, marginBottom: 4 },
  price: { ...typography.headline, marginTop: spacing.md },
  ref: { ...typography.caption, marginTop: spacing.sm },
  infoBlock: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  infoLine: { ...typography.body, marginBottom: 4 },
  notes: { ...typography.caption, marginTop: spacing.sm, fontStyle: 'italic' },
  actions: { gap: spacing.sm },
});
