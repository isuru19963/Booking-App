import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppImage } from '@/components/ui/AppImage';
import { CardShell } from '@/components/ui/CardShell';
import { Icon } from '@/components/ui/Icon';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Service } from '@/types';
import { formatDuration, formatPrice } from '@/utils/format';

const SCREEN_PADDING = spacing.md;
const GRID_GAP = spacing.sm;
const CARD_WIDTH =
  (Dimensions.get('window').width - SCREEN_PADDING * 2 - GRID_GAP) / 2;

type Props = {
  service: Service;
  onPress: () => void;
  onAdd?: () => void;
  selected?: boolean;
  /** Fill parent column (use inside width: 48% wrapper) */
  fullWidth?: boolean;
  /** Taller image + duration chip (home grid) */
  featured?: boolean;
};

export function ServiceGridCard({
  service,
  onPress,
  onAdd,
  selected,
  fullWidth,
  featured,
}: Props) {
  const { colors } = useAppTheme();
  const cardWidth = fullWidth ? undefined : CARD_WIDTH;
  const imageHeight = featured ? 128 : 110;
  const r = featured ? radius.xl : radius.lg;
  const shadowLevel = featured ? 'lifted' : 'card';

  return (
    <CardShell
      shadow={shadowLevel}
      radius={r}
      outerStyle={[
        styles.cardOuter,
        fullWidth && styles.cardFull,
        cardWidth != null && { width: cardWidth },
      ]}
      innerStyle={[
        {
          backgroundColor: colors.card,
          borderColor: selected ? colors.primary : colors.border,
          borderWidth: selected ? 2 : 1,
        },
        cardWidth != null && { width: cardWidth },
        fullWidth && { width: '100%' },
      ]}
      onPress={onPress}
    >
      <View style={styles.imageWrap}>
        <AppImage
          uri={service.image}
          style={[
            { height: imageHeight },
            fullWidth ? styles.imageFull : { width: cardWidth! },
          ]}
          fallbackLabel={service.name.slice(0, 1)}
        />
        {featured ? (
          <>
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.35)']}
              style={styles.imageGradient}
            />
            <View style={styles.durationChip}>
              <Icon name="time-outline" size={11} color="#FFF" />
              <Text style={styles.durationText}>{formatDuration(service.durationMin)}</Text>
            </View>
          </>
        ) : null}
      </View>
      <View style={styles.body}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={2}>
          {service.name}
        </Text>
        <View style={styles.metaRow}>
          <Icon name="star" size={12} color="#FBBF24" />
          <Text style={[styles.rating, { color: colors.textSecondary }]}>
            {service.rating.toFixed(1)}
          </Text>
        </View>
        <View style={styles.footer}>
          <Text style={[styles.price, { color: colors.primary }]}>{formatPrice(service.price)}</Text>
          <Pressable
            onPress={() => onAdd?.() ?? onPress()}
            style={[styles.addBtn, { backgroundColor: colors.primary }]}
          >
            <Icon name={selected ? 'checkmark' : 'add'} size={18} color="#FFF" />
          </Pressable>
        </View>
      </View>
      {selected ? (
        <View style={[styles.selectedBadge, { backgroundColor: colors.primary }]}>
          <Icon name="checkmark" size={14} color="#FFF" />
        </View>
      ) : null}
    </CardShell>
  );
}

const styles = StyleSheet.create({
  cardOuter: {
    marginBottom: spacing.md,
  },
  cardFull: {
    width: '100%',
    marginBottom: 0,
  },
  imageWrap: {
    position: 'relative',
  },
  imageGradient: {
    ...StyleSheet.absoluteFill,
  },
  durationChip: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: radius.full,
  },
  durationText: { color: '#FFF', fontSize: 10, fontWeight: '600' },
  imageFull: {
    width: '100%',
  },
  body: { padding: spacing.sm + 2 },
  name: { ...typography.caption, fontWeight: '600', minHeight: 36 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  rating: { fontSize: 12 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  price: { fontSize: 15, fontWeight: '700' },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
});
