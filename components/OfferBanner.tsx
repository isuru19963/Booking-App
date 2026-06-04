import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppImage } from '@/components/ui/AppImage';
import { CardShell } from '@/components/ui/CardShell';
import { Icon } from '@/components/ui/Icon';
import { IMAGES } from '@/constants/images';
import { brand } from '@/constants/theme';
import { radius, spacing, typography } from '@/constants/typography';

const BANNER_HEIGHT = 168;

type Props = {
  onPress: () => void;
};

export function OfferBanner({ onPress }: Props) {
  return (
    <CardShell
      shadow="lifted"
      radius={radius.xl}
      outerStyle={styles.shell}
      onPress={onPress}
    >
      <LinearGradient
        colors={[brand.gradientStart, brand.gradientEnd, '#6D28D9']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.decor1} />
        <View style={styles.decor2} />

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Icon name="sparkles" size={12} color="#FFF" />
              <Text style={styles.badgeText}>SPECIAL OFFER</Text>
            </View>
          </View>
          <Text style={styles.title}>Get 20% Off</Text>
          <Text style={styles.sub}>All spa packages this week — limited slots</Text>
          <View style={styles.btn}>
            <Text style={styles.btnText}>Claim offer</Text>
            <Icon name="arrow-forward" size={14} color={brand.primary} />
          </View>
        </View>

        <View style={styles.photoWrap}>
          <AppImage uri={IMAGES.offerPhoto} style={styles.photo} />
        </View>
      </LinearGradient>
    </CardShell>
  );
}

const styles = StyleSheet.create({
  shell: { marginBottom: spacing.lg },
  card: {
    flexDirection: 'row',
    height: BANNER_HEIGHT,
    alignItems: 'stretch',
  },
  decor1: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.12)',
    top: -40,
    right: 80,
  },
  decor2: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.08)',
    bottom: -20,
    left: 40,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    zIndex: 1,
  },
  badgeRow: { marginBottom: 8 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: '#FFF',
  },
  title: { fontSize: 24, fontWeight: '800', color: '#FFF', marginBottom: 4, letterSpacing: -0.3 },
  sub: { ...typography.caption, color: 'rgba(255,255,255,0.9)', marginBottom: 14, maxWidth: 200 },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.full,
  },
  btnText: { color: brand.primary, fontWeight: '700', fontSize: 13 },
  photoWrap: {
    width: 120,
    height: BANNER_HEIGHT,
    paddingVertical: spacing.md,
    paddingRight: spacing.md,
    justifyContent: 'center',
  },
  photo: {
    width: 108,
    height: BANNER_HEIGHT - spacing.md * 2,
    borderRadius: radius.lg,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
  },
});
