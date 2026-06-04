import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryScroller } from '@/components/CategoryScroller';
import { HomeHeader } from '@/components/HomeHeader';
import { HomeQuickActions } from '@/components/HomeQuickActions';
import { OfferBanner } from '@/components/OfferBanner';
import { SalonScroller } from '@/components/SalonScroller';
import { SectionHeader } from '@/components/SectionHeader';
import { ServiceGridCard } from '@/components/ServiceGridCard';
import { StaffScroller } from '@/components/StaffScroller';
import { shadow, spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { SERVICES, STAFF, getPopularServices, searchServices } from '@/utils/data';
import { SALONS } from '@/utils/salons';

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const [query, setQuery] = useState('');
  const isSearching = query.trim().length > 0;
  const popular = getPopularServices();
  const results = useMemo(() => searchServices(query), [query]);
  const startWithService = useBookingDraftStore((s) => s.startWithService);

  const services = isSearching ? results : popular.slice(0, 4);

  const bookService = (serviceId: string) => {
    startWithService(serviceId);
    router.push('/booking/professional');
  };

  const quickActions = [
    {
      id: 'book',
      label: 'Book now',
      icon: 'calendar' as const,
      onPress: () => router.push('/booking/service'),
    },
    {
      id: 'nearby',
      label: 'Nearby',
      icon: 'location' as const,
      onPress: () => router.push({ pathname: '/business', params: { salonId: 'salon-1' } }),
    },
    {
      id: 'offers',
      label: 'Offers',
      icon: 'pricetag' as const,
      onPress: () => router.push('/business'),
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: 'heart' as const,
      onPress: () => router.push('/(tabs)/bookings'),
    },
  ];

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
      >
        <HomeHeader
          query={query}
          onChangeQuery={setQuery}
          onNotifications={() => router.push('/(tabs)/notifications')}
        />

        {!isSearching && (
          <>
            <HomeQuickActions actions={quickActions} />

            <CategoryScroller onSelect={(id) => router.push(`/category/${id}`)} />

            <OfferBanner onPress={() => router.push('/business')} />

            <View
              style={[
                styles.section,
                shadow.soft,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <SectionHeader
                title="Top experts"
                subtitle="Book with trusted professionals"
                actionLabel="See all"
                onAction={() => router.push('/booking/service')}
              />
              <StaffScroller staff={STAFF} onPress={() => router.push('/booking/service')} />
            </View>

            <View style={styles.sectionPlain}>
              <SectionHeader
                title="Nearby salons"
                subtitle="Highly rated spots close to you"
                actionLabel="See all"
                onAction={() => router.push('/business')}
              />
              <SalonScroller
                salons={SALONS}
                onPress={(id) =>
                  router.push({ pathname: '/business', params: { salonId: id } })
                }
              />
            </View>
          </>
        )}

        <View
          style={[
            styles.section,
            shadow.soft,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <SectionHeader
            title={isSearching ? 'Search results' : 'Popular services'}
            subtitle={
              isSearching
                ? `${services.length} match${services.length === 1 ? '' : 'es'} found`
                : 'Trending treatments this week'
            }
            actionLabel={!isSearching ? 'See all' : undefined}
            onAction={!isSearching ? () => router.push('/category/hair') : undefined}
          />

          <View style={styles.grid}>
            {services.length > 0 ? (
              services.map((s) => (
                <ServiceGridCard
                  key={s.id}
                  service={s}
                  featured={!isSearching}
                  onPress={() => router.push(`/service/${s.id}`)}
                  onAdd={() => bookService(s.id)}
                />
              ))
            ) : (
              <View style={styles.empty}>
                <SectionHeader title="No services found" subtitle="Try a different search" />
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  section: {
    borderRadius: 20,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionPlain: {
    marginBottom: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    paddingTop: 4,
    paddingBottom: 6,
  },
  empty: { width: '100%', paddingVertical: spacing.lg },
});
