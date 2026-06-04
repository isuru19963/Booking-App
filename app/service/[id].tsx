import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppImage } from '@/components/ui/AppImage';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeader } from '@/components/SectionHeader';
import { spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useBookingDraftStore } from '@/store/bookingDraftStore';
import { getServiceById } from '@/utils/data';
import { formatDuration, formatPrice } from '@/utils/format';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const service = getServiceById(id ?? '');
  const startWithService = useBookingDraftStore((s) => s.startWithService);

  if (!service) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Service not found.</Text>
      </View>
    );
  }

  const bookNow = () => {
    startWithService(service.id);
    router.push('/booking/professional');
  };

  return (
    <View style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={[styles.hero, { paddingTop: insets.top }]}>
        <AppImage uri={service.image} style={StyleSheet.absoluteFill} />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.55)']}
          style={StyleSheet.absoluteFill}
        />
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="arrow-back" size={24} color="#FFF" />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <Text style={[styles.name, { color: colors.text }]}>{service.name}</Text>
        <View style={styles.metaRow}>
          <Icon name="star" size={16} color="#FBBF24" />
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {service.rating.toFixed(1)} · {formatDuration(service.durationMin)} ·{' '}
            {formatPrice(service.price)}
          </Text>
        </View>
        <Text style={[styles.desc, { color: colors.textSecondary }]}>{service.description}</Text>

        <SectionHeader title="What's included" />
        {service.included.map((item) => (
          <View key={item} style={styles.bulletRow}>
            <Icon name="checkmark-circle" size={18} color={colors.primary} />
            <Text style={[styles.bullet, { color: colors.text }]}>{item}</Text>
          </View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            paddingBottom: insets.bottom + spacing.md,
            borderTopColor: colors.border,
            backgroundColor: colors.surface,
          },
        ]}
      >
        <Button title="Book Now" onPress={bookNow} fullWidth />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: {
    height: 280,
    overflow: 'hidden',
  },
  backBtn: {
    position: 'absolute',
    left: spacing.md,
    top: 48,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  body: { padding: spacing.md, paddingBottom: 100 },
  name: { ...typography.title, marginBottom: spacing.sm },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: spacing.md },
  meta: { ...typography.body },
  desc: { ...typography.body, marginBottom: spacing.lg },
  bulletRow: { flexDirection: 'row', gap: 10, marginBottom: 10, alignItems: 'flex-start' },
  bullet: { ...typography.body, flex: 1 },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
  },
});
