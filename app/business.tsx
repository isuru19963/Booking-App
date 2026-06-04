import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { ServiceGridCard } from '@/components/ServiceGridCard';
import { StaffScroller } from '@/components/StaffScroller';
import { BUSINESS } from '@/constants/business';
import { IMAGES } from '@/constants/images';
import { getSalonById } from '@/utils/salons';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { SERVICES, STAFF } from '@/utils/data';

const TABS = ['Services', 'Specialist', 'About'] as const;

export default function BusinessScreen() {
  const { salonId } = useLocalSearchParams<{ salonId?: string }>();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<(typeof TABS)[number]>('Services');
  const startWithService = useBookingDraftStore((s) => s.startWithService);
  const salon = salonId ? getSalonById(salonId) : getSalonById('salon-1');
  const heroImage = salon?.image ?? IMAGES.businessHero;
  const displayName = salon?.name ?? BUSINESS.name;
  const displaySub = salon?.address ?? BUSINESS.city;
  const displayRating = salon?.rating ?? BUSINESS.rating;

  const call = () => Linking.openURL(`tel:${BUSINESS.phone}`);
  const directions = () =>
    Alert.alert('Directions', 'Map integration is not configured in this demo.');

  return (
    <View style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.hero, { paddingTop: insets.top + spacing.sm }]}>
        <AppImage uri={heroImage} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={['rgba(0,0,0,0.15)', 'rgba(0,0,0,0.65)']}
          style={StyleSheet.absoluteFill}
        />
        <Pressable onPress={() => router.back()} style={styles.iconBtn}>
          <Icon name="arrow-back" size={22} color="#FFF" />
        </Pressable>
        <View style={styles.heroContent}>
          <Text style={styles.heroName}>{displayName}</Text>
          <Text style={styles.heroSub}>{displaySub}</Text>
          {salon?.tagline ? (
            <Text style={styles.heroTag}>{salon.tagline}</Text>
          ) : null}
          <View style={styles.ratingRow}>
            <Icon name="star" size={14} color="#FBBF24" />
            <Text style={styles.heroMeta}>
              {displayRating} · {BUSINESS.reviewCount} reviews
              {salon?.distance ? ` · ${salon.distance}` : ''}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.tabs, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        {TABS.map((t) => (
          <Pressable key={t} onPress={() => setTab(t)} style={styles.tab}>
            <Text
              style={[styles.tabText, { color: tab === t ? colors.primary : colors.textMuted }]}
            >
              {t}
            </Text>
            {tab === t && <View style={[styles.tabLine, { backgroundColor: colors.primary }]} />}
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {tab === 'Services' && (
          <View style={styles.grid}>
            {SERVICES.map((s) => (
              <ServiceGridCard
                key={s.id}
                service={s}
                onPress={() => router.push(`/service/${s.id}`)}
                onAdd={() => {
                  startWithService(s.id);
                  router.push('/booking/professional');
                }}
              />
            ))}
          </View>
        )}
        {tab === 'Specialist' && (
          <StaffScroller staff={STAFF} onPress={() => router.push('/booking/service')} />
        )}
        {tab === 'About' && (
          <>
            <View style={[styles.block, shadow.soft, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.label, { color: colors.textMuted }]}>ADDRESS</Text>
              <Text style={[styles.value, { color: colors.text }]}>{BUSINESS.address}</Text>
              <Text style={[styles.value, { color: colors.text }]}>{BUSINESS.city}</Text>
            </View>
            <View style={[styles.block, shadow.soft, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.label, { color: colors.textMuted }]}>HOURS</Text>
              <Text style={[styles.value, { color: colors.text }]}>{BUSINESS.hours}</Text>
            </View>
            <View style={styles.actions}>
              <Pressable style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={call}>
                <Text style={styles.actionText}>Call</Text>
              </Pressable>
              <Pressable
                style={[styles.actionBtn, { borderColor: colors.primary, borderWidth: 1 }]}
                onPress={directions}
              >
                <Text style={[styles.actionTextOutline, { color: colors.primary }]}>Directions</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  hero: {
    height: 240,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.lg,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  iconBtn: {
    position: 'absolute',
    left: spacing.md,
    top: 48,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  heroContent: { zIndex: 1 },
  heroName: { fontSize: 24, fontWeight: '800', color: '#FFF' },
  heroSub: { ...typography.caption, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  heroTag: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  heroMeta: { color: 'rgba(255,255,255,0.95)', fontSize: 13 },
  tabs: { flexDirection: 'row', borderBottomWidth: 1 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  tabText: { ...typography.caption, fontWeight: '600' },
  tabLine: { height: 3, width: '60%', borderRadius: 2, marginTop: 8 },
  body: { padding: spacing.md, paddingBottom: spacing.xxl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  block: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  label: { ...typography.overline, marginBottom: 6 },
  value: { ...typography.body, lineHeight: 22 },
  actions: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  actionBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: radius.xl,
    alignItems: 'center',
  },
  actionText: { color: '#FFF', fontWeight: '600' },
  actionTextOutline: { fontWeight: '600' },
});
