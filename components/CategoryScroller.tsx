import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppImage } from '@/components/ui/AppImage';
import { CardShell } from '@/components/ui/CardShell';
import { CATEGORIES } from '@/constants/categories';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Icon } from '@/components/ui/Icon';
import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  onSelect: (categoryId: string) => void;
};

const TILE = 88;

export function CategoryScroller({ onSelect }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Browse by category</Text>
        <Icon name="grid-outline" size={18} color={colors.textMuted} />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.scroll}
      >
        {CATEGORIES.map((cat) => (
          <CardShell
            key={cat.id}
            shadow="card"
            radius={radius.lg}
            outerStyle={styles.tileOuter}
            onPress={() => onSelect(cat.id)}
          >
            <View style={styles.tileInner}>
              <AppImage uri={cat.image} style={styles.image} fallbackLabel={cat.name.slice(0, 1)} />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.65)']}
                style={styles.overlay}
              />
              <View style={styles.iconBadge}>
                <Ionicons
                  name={cat.iconName as ComponentProps<typeof Ionicons>['name']}
                  size={14}
                  color="#FFF"
                />
              </View>
              <Text style={styles.label}>{cat.name}</Text>
            </View>
          </CardShell>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.lg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  title: { ...typography.headline, fontWeight: '700' },
  scroll: {
    paddingRight: spacing.md,
    paddingVertical: 6,
    gap: spacing.md,
  },
  tileOuter: {
    width: TILE,
    height: TILE,
  },
  tileInner: {
    width: TILE,
    height: TILE,
    justifyContent: 'flex-end',
  },
  image: {
    ...StyleSheet.absoluteFill,
    width: TILE,
    height: TILE,
  },
  overlay: {
    ...StyleSheet.absoluteFill,
  },
  iconBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.caption,
    fontWeight: '700',
    color: '#FFF',
    paddingHorizontal: 10,
    paddingBottom: 10,
    zIndex: 1,
  },
});
