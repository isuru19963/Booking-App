import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PhotoAvatar } from '@/components/ui/PhotoAvatar';
import { Icon } from '@/components/ui/Icon';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Staff } from '@/types';

type Props = {
  staff: Staff;
  selected: boolean;
  onPress: () => void;
};

export function StaffCard({ staff, selected, onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        shadow.card,
        {
          backgroundColor: colors.card,
          borderColor: selected ? colors.primary : colors.border,
          borderWidth: selected ? 1.5 : 1,
        },
      ]}
    >
      <PhotoAvatar uri={staff.avatar} name={staff.name} size={56} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.text }]}>{staff.name}</Text>
        <Text style={[styles.specialty, { color: colors.textSecondary }]}>{staff.specialty}</Text>
        <View style={styles.ratingRow}>
          <Icon name="star" size={12} color="#FBBF24" />
          <Text style={[styles.rating, { color: colors.textSecondary }]}>
            {staff.rating.toFixed(1)}
          </Text>
        </View>
      </View>
      {selected ? (
        <View style={[styles.check, { backgroundColor: colors.primary }]}>
          <Icon name="checkmark" size={16} color="#FFFFFF" />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  info: { flex: 1 },
  name: { ...typography.bodyMedium, fontWeight: '600' },
  specialty: { ...typography.caption, marginTop: 2 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  rating: { ...typography.caption },
  check: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
