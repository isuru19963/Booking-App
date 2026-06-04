import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { ProgressHeader } from '@/components/ProgressHeader';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Screen } from '@/components/ui/Screen';
import { BookingFooter } from '@/components/BookingFooter';
import { SectionHeader } from '@/components/SectionHeader';
import { CANCELLATION_POLICY } from '@/constants/business';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { useBookingsStore } from '@/store/bookingsStore';
import { useProfileStore } from '@/store/profileStore';
import { hasBookingConflict, validateCustomerForm } from '@/utils/bookingHelpers';
import { getServiceById, getStaffById } from '@/utils/data';
import { formatDisplayDate, formatDuration, formatPrice, formatTime12 } from '@/utils/format';
import { isSlotAvailable, resolveStaffForSlot } from '@/utils/slotGenerator';

export default function BookingConfirmStep() {
  const { colors } = useAppTheme();
  const draft = useBookingDraftStore();
  const { profile } = useProfileStore();
  const bookings = useBookingsStore((s) => s.bookings);
  const addBooking = useBookingsStore((s) => s.addBooking);
  const rescheduleBooking = useBookingsStore((s) => s.rescheduleBooking);
  const reset = useBookingDraftStore((s) => s.reset);

  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const service = draft.serviceId ? getServiceById(draft.serviceId) : null;
  const staff = draft.staffId ? getStaffById(draft.staffId) : null;

  useEffect(() => {
    if (!draft.serviceId || !draft.date || !draft.time) {
      router.replace('/booking/datetime');
    }
  }, [draft.serviceId, draft.date, draft.time]);

  useEffect(() => {
    if (draft.rescheduleBookingId) {
      const existing = bookings.find((b) => b.id === draft.rescheduleBookingId);
      if (existing) {
        setName(existing.customerName);
        setPhone(existing.phone);
        setEmail(existing.email);
        setNotes(existing.notes);
      }
    }
  }, [draft.rescheduleBookingId, bookings]);

  const confirm = async () => {
    const validation = validateCustomerForm(name, phone, email);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    if (!draft.serviceId || !draft.date || !draft.time) return;

    const available = isSlotAvailable(draft.staffId, bookings, draft.date, draft.time);
    if (!available) {
      Alert.alert('Slot unavailable', 'Please pick another time.');
      router.push('/booking/datetime');
      return;
    }

    const resolvedStaff =
      draft.staffId ??
      resolveStaffForSlot(draft.staffId, bookings, draft.date, draft.time);

    if (
      hasBookingConflict(
        bookings,
        draft.date,
        draft.time,
        resolvedStaff ?? null,
        draft.rescheduleBookingId
      )
    ) {
      Alert.alert('Conflict', 'This slot was just booked. Please choose another time.');
      router.push('/booking/datetime');
      return;
    }

    setLoading(true);

    if (draft.rescheduleBookingId) {
      const result = await rescheduleBooking(draft.rescheduleBookingId, {
        date: draft.date,
        time: draft.time,
        staffId: resolvedStaff,
      });
      setLoading(false);
      if (!result.ok) {
        Alert.alert('Error', result.error ?? 'Could not reschedule');
        return;
      }
      reset();
      router.replace(`/booking-detail/${draft.rescheduleBookingId}`);
      return;
    }

    const result = await addBooking({
      serviceId: draft.serviceId,
      staffId: resolvedStaff,
      date: draft.date,
      time: draft.time,
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
    });

    setLoading(false);

    if (!result.ok || !result.booking) {
      Alert.alert('Error', result.error ?? 'Could not complete booking');
      return;
    }

    reset();
    router.replace({
      pathname: '/booking/success',
      params: { bookingId: result.booking.id },
    });
  };

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
    <Screen scroll padded>
      <ProgressHeader currentStep={4} />
      <View style={[styles.summary, shadow.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.summaryTitle, { color: colors.text }]}>Appointment summary</Text>
        <Row label="Service" value={service?.name ?? '—'} colors={colors} />
        <Row label="Professional" value={staff?.name ?? 'Any available'} colors={colors} />
        <Row label="Date" value={draft.date ? formatDisplayDate(draft.date) : '—'} colors={colors} />
        <Row label="Time" value={draft.time ? formatTime12(draft.time) : '—'} colors={colors} />
        <Row
          label="Duration"
          value={service ? formatDuration(service.durationMin) : '—'}
          colors={colors}
        />
        <Row label="Price" value={service ? formatPrice(service.price) : '—'} colors={colors} bold />
      </View>

      <SectionHeader title="Contact information" subtitle="Required for confirmation" />
      <Input label="Name" value={name} onChangeText={setName} required error={errors.name} />
      <Input
        label="Phone"
        value={phone}
        onChangeText={setPhone}
        required
        keyboardType="phone-pad"
        error={errors.phone}
      />
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        error={errors.email}
      />
      <Input label="Notes" value={notes} onChangeText={setNotes} multiline placeholder="Optional requests" />

      <Text style={[styles.policy, { color: colors.textSecondary }]}>{CANCELLATION_POLICY}</Text>

    </Screen>
    <BookingFooter
      title={draft.rescheduleBookingId ? 'Confirm reschedule' : 'Confirm booking'}
      onPress={confirm}
      disabled={loading}
    />
    </View>
  );
}

function Row({
  label,
  value,
  colors,
  bold,
}: {
  label: string;
  value: string;
  colors: { text: string; textSecondary: string };
  bold?: boolean;
}) {
  return (
    <View style={styles.row}>
      <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{label}</Text>
      <Text
        style={{
          color: colors.text,
          fontSize: 14,
          fontWeight: bold ? '700' : '500',
        }}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  summary: { borderRadius: radius.lg, borderWidth: 1, padding: spacing.md, marginBottom: spacing.lg },
  summaryTitle: { ...typography.headline, marginBottom: spacing.md },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  policy: { ...typography.caption, lineHeight: 18, marginVertical: spacing.md },
});
