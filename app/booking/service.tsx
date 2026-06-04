import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { BookingFooter } from '@/components/BookingFooter';
import { ProgressHeader } from '@/components/ProgressHeader';
import { ServiceGridCard } from '@/components/ServiceGridCard';
import { Screen } from '@/components/ui/Screen';
import { spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { SERVICES } from '@/utils/data';

export default function BookingServiceStep() {
  const { colors } = useAppTheme();
  const { serviceId, setService } = useBookingDraftStore();

  return (
    <View style={[styles.wrap, { backgroundColor: colors.background }]}>
      <Screen scroll padded>
        <ProgressHeader currentStep={1} />
        <Text style={[styles.title, { color: colors.text }]}>Select service</Text>
        <View style={styles.grid}>
          {SERVICES.map((s) => (
            <View key={s.id} style={styles.cell}>
              <ServiceGridCard
                service={s}
                fullWidth
                selected={serviceId === s.id}
                onPress={() => setService(s.id)}
                onAdd={() => setService(s.id)}
              />
            </View>
          ))}
        </View>
      </Screen>
      <BookingFooter
        title="Next"
        onPress={() => router.push('/booking/professional')}
        disabled={!serviceId}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  title: { ...typography.title, marginBottom: spacing.md },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  cell: {
    width: '48%',
    marginBottom: spacing.md,
  },
});
