import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppImage } from '@/components/ui/AppImage';
import { CardShell } from '@/components/ui/CardShell';
import { Icon } from '@/components/ui/Icon';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Salon } from '@/types';

type Props = {
  salons: Salon[];
  onPress: (salonId: string) => void;
};

const CARD_WIDTH = 240;
const IMAGE_HEIGHT = 140;

export function SalonScroller({ salons, onPress }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        nestedScrollEnabled
        contentContainerStyle={styles.scroll}
      >
        {salons.map((salon) => (
          <CardShell
            key={salon.id}
            shadow="lifted"
            radius={radius.xl}
            outerStyle={styles.cardOuter}
            innerStyle={[
              styles.cardInner,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
            onPress={() => onPress(salon.id)}
          >
            <View style={styles.imageWrap}>
              <AppImage
                uri={salon.image}
                style={styles.image}
                fallbackLabel={salon.name.slice(0, 1)}
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.55)']}
                style={styles.imageOverlay}
              />
              <View style={styles.ratingBadge}>
                <Icon name="star" size={11} color="#FBBF24" />
                <Text style={styles.ratingText}>{salon.rating.toFixed(1)}</Text>
              </View>
              <View style={styles.distanceBadge}>
                <Icon name="location-outline" size={11} color="#FFF" />
                <Text style={styles.distanceText}>{salon.distance}</Text>
              </View>
            </View>
            <View style={styles.body}>
              <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
                {salon.name}
              </Text>
              <Text style={[styles.tagline, { color: colors.textSecondary }]} numberOfLines={1}>
                {salon.tagline}
              </Text>
            </View>
          </CardShell>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 218, marginBottom: spacing.sm },
  scroll: {
    paddingRight: spacing.md,
    paddingVertical: 8,
    gap: spacing.md,
  },
  cardOuter: { width: CARD_WIDTH },
  cardInner: {
    width: CARD_WIDTH,
    borderWidth: 1,
  },
  imageWrap: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
    position: 'relative',
  },
  image: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFill,
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  ratingText: { fontSize: 11, fontWeight: '700', color: '#1A1A2E' },
  distanceBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  distanceText: { color: '#FFF', fontSize: 11, fontWeight: '600' },
  body: { padding: spacing.md },
  name: { ...typography.bodyMedium, fontWeight: '800', fontSize: 16 },
  tagline: { ...typography.caption, marginTop: 3 },
});
