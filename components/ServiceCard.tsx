import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Service } from '@/types';
import { formatDuration, formatPrice } from '@/utils/format';

type Props = {
  service: Service;
  onPress: () => void;
  compact?: boolean;
};

export function ServiceCard({ service, onPress, compact }: Props) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        shadow.soft,
        compact && styles.compact,
        { backgroundColor: colors.card, opacity: pressed ? 0.96 : 1 },
      ]}
    >
      <AppImage
        uri={service.image}
        style={[styles.thumb, compact && styles.thumbCompact]}
        fallbackLabel={service.name.slice(0, 1)}
      />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {service.name}
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {formatDuration(service.durationMin)} · {formatPrice(service.price)}
        </Text>
        {!compact && (
          <View style={styles.ratingRow}>
            <Icon name="star" size={12} color="#FBBF24" />
            <Text style={[styles.rating, { color: colors.textSecondary }]}>
              {service.rating.toFixed(1)}
            </Text>
          </View>
        )}
      </View>
      <Icon name="chevron-forward" size={18} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: spacing.sm,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
    alignItems: 'center',
    gap: spacing.md,
    overflow: 'hidden',
  },
  compact: { width: 240, marginRight: spacing.md, marginBottom: 0 },
  thumb: {
    width: 72,
    height: 72,
    borderRadius: radius.md,
  },
  thumbCompact: { width: 64, height: 64 },
  info: { flex: 1 },
  name: { ...typography.bodyMedium, fontWeight: '600', marginBottom: 2 },
  meta: { ...typography.caption },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  rating: { ...typography.caption, fontWeight: '500' },
});
