import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PhotoAvatar } from '@/components/ui/PhotoAvatar';
import { CardShell } from '@/components/ui/CardShell';
import { Icon } from '@/components/ui/Icon';
import { brand } from '@/constants/theme';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Staff } from '@/types';

type Props = {
  staff: Staff[];
  onPress: (id: string) => void;
};

export function StaffScroller({ staff, onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.scroll}
      >
        {staff.map((s) => (
          <CardShell
            key={s.id}
            shadow="card"
            radius={radius.lg}
            outerStyle={styles.cardOuter}
            innerStyle={[
              styles.cardInner,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            onPress={() => onPress(s.id)}
          >
            <LinearGradient
              colors={[brand.gradientStart, brand.gradientEnd]}
              style={styles.avatarRing}
            >
              <View style={[styles.avatarInner, { backgroundColor: colors.card }]}>
                <PhotoAvatar uri={s.avatar} name={s.name} size={58} />
              </View>
            </LinearGradient>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {s.name.split(' ')[0]}
            </Text>
            <Text style={[styles.role, { color: colors.textSecondary }]} numberOfLines={1}>
              {s.specialty}
            </Text>
            <View style={[styles.ratingPill, { backgroundColor: colors.primaryMuted }]}>
              <Icon name="star" size={11} color="#FBBF24" />
              <Text style={[styles.rating, { color: colors.primary }]}>{s.rating.toFixed(1)}</Text>
            </View>
          </CardShell>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 158, marginBottom: spacing.sm },
  scroll: {
    alignItems: 'flex-start',
    paddingRight: spacing.md,
    paddingVertical: 6,
    gap: spacing.md,
  },
  cardOuter: { width: 112 },
  cardInner: {
    width: 112,
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderWidth: 1,
  },
  avatarRing: {
    width: 66,
    height: 66,
    borderRadius: 33,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  name: { ...typography.caption, fontWeight: '700', textAlign: 'center' },
  role: { fontSize: 10, textAlign: 'center', marginTop: 2 },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  rating: { fontSize: 11, fontWeight: '700' },
});
