import { router } from 'expo-router';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BookingFooter } from '@/components/BookingFooter';
import { ExpertScroller } from '@/components/ExpertScroller';
import { ProgressHeader } from '@/components/ProgressHeader';
import { Screen } from '@/components/ui/Screen';
import { spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { getStaffForService } from '@/utils/data';

export default function BookingProfessionalStep() {
  const { colors } = useAppTheme();
  const { serviceId, staffId, setStaff } = useBookingDraftStore();
  const staffList = serviceId ? getStaffForService(serviceId) : [];

  useEffect(() => {
    if (!serviceId) router.replace('/booking/service');
  }, [serviceId]);

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <Screen scroll padded style={styles.scroll}>
        <ProgressHeader currentStep={2} />
        <Text style={[styles.title, { color: colors.text }]}>Select Experts</Text>
        <Text style={[styles.hint, { color: colors.textSecondary }]}>
          Choose your preferred professional
        </Text>
        <ExpertScroller
          staff={staffList}
          selectedId={staffId}
          onSelect={setStaff}
        />
      </Screen>
      <BookingFooter
        title="Next"
        onPress={() => router.push('/booking/datetime')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  scroll: { paddingBottom: spacing.md },
  title: { ...typography.title, marginBottom: 4 },
  hint: { ...typography.caption, marginBottom: spacing.md },
});
