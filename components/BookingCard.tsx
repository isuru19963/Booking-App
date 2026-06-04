import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppImage } from '@/components/ui/AppImage';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Booking } from '@/types';
import { STATUS_COLORS } from '@/utils/bookingHelpers';
import { formatDisplayDate, formatTime12 } from '@/utils/format';
import { getServiceById, getStaffById } from '@/utils/data';

type Props = {
  booking: Booking;
  onPress: () => void;
};

export function BookingCard({ booking, onPress }: Props) {
  const { colors } = useAppTheme();
  const service = getServiceById(booking.serviceId);
  const staff = booking.staffId ? getStaffById(booking.staffId) : null;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        shadow.soft,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.96 : 1 },
      ]}
    >
      {service ? (
        <AppImage uri={service.image} style={styles.thumb} fallbackLabel={service.name.slice(0, 1)} />
      ) : null}
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>{service?.name ?? 'Service'}</Text>
        <Text style={[styles.when, { color: colors.textSecondary }]}>
          {formatDisplayDate(booking.date)} · {formatTime12(booking.time)}
        </Text>
        {staff ? (
          <Text style={[styles.staff, { color: colors.textMuted }]}>{staff.name}</Text>
        ) : null}
      </View>
      <View style={[styles.badge, { backgroundColor: STATUS_COLORS[booking.status] + '18' }]}>
        <Text style={[styles.status, { color: STATUS_COLORS[booking.status] }]}>
          {booking.status}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.md,
    overflow: 'hidden',
  },
  thumb: { width: 56, height: 56, borderRadius: radius.md },
  info: { flex: 1 },
  name: { ...typography.bodyMedium, fontWeight: '600' },
  when: { ...typography.caption, marginTop: 4 },
  staff: { ...typography.caption, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.sm },
  status: { ...typography.label, textTransform: 'none', fontSize: 11 },
});
