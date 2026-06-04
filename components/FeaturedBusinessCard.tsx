import { Pressable, StyleSheet, Text, View } from 'react-native';
import { AppImage } from '@/components/ui/AppImage';
import { Icon } from '@/components/ui/Icon';
import { BUSINESS } from '@/constants/business';
import { SALON_IMAGES } from '@/constants/media';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  onPress: () => void;
};

export function FeaturedBusinessCard({ onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        shadow.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.96 : 1,
        },
      ]}
    >
      <AppImage uri={SALON_IMAGES['salon-1']} style={styles.thumb} />
      <View style={styles.body}>
        <Text style={[styles.overline, { color: colors.textMuted }]}>{BUSINESS.tagline}</Text>
        <Text style={[styles.name, { color: colors.text }]}>{BUSINESS.name}</Text>
        <View style={styles.metaRow}>
          <Icon name="star" size={14} color={colors.primary} />
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {BUSINESS.rating} · {BUSINESS.reviewCount} reviews
          </Text>
        </View>
      </View>
      <Icon name="chevron-forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  thumb: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
  },
  body: { flex: 1 },
  overline: { ...typography.overline, marginBottom: 4 },
  name: { ...typography.headline, marginBottom: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  meta: { ...typography.caption },
});
