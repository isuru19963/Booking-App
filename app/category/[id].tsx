import { Stack, router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ServiceGridCard } from '@/components/ServiceGridCard';
import { EmptyState } from '@/components/EmptyState';
import { CATEGORIES } from '@/constants/categories';
import { spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { getServicesByCategory } from '@/utils/data';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = CATEGORIES.find((c) => c.id === id);
  const services = getServicesByCategory(id ?? '');
  const { colors } = useAppTheme();
  const startWithService = useBookingDraftStore((s) => s.startWithService);

  return (
    <>
      <Stack.Screen options={{ title: category?.name ?? 'Services' }} />
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['bottom']}>
        <View style={styles.grid}>
          {services.length === 0 ? (
            <EmptyState icon="search-outline" title="No services" message="Try another category." />
          ) : (
            services.map((s) => (
              <ServiceGridCard
                key={s.id}
                service={s}
                onPress={() => router.push(`/service/${s.id}`)}
                onAdd={() => {
                  startWithService(s.id);
                  router.push('/booking/professional');
                }}
              />
            ))
          )}
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
});
