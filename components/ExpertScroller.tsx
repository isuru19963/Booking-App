import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PhotoAvatar } from '@/components/ui/PhotoAvatar';
import { Icon } from '@/components/ui/Icon';
import { spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { Staff } from '@/types';

type Props = {
  staff: Staff[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  showAny?: boolean;
};

export function ExpertScroller({ staff, selectedId, onSelect, showAny = true }: Props) {
  const { colors } = useAppTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {showAny && (
        <Pressable onPress={() => onSelect(null)} style={styles.item}>
          <View
            style={[
              styles.ring,
              {
                borderColor: selectedId === null ? colors.primary : colors.border,
                backgroundColor: colors.primaryMuted,
              },
            ]}
          >
            <Icon name="people" size={28} color={colors.primary} />
            {selectedId === null && (
              <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                <Icon name="checkmark" size={12} color="#FFF" />
              </View>
            )}
          </View>
          <Text style={[styles.name, { color: colors.text }]}>Any</Text>
        </Pressable>
      )}
      {staff.map((s) => {
        const selected = selectedId === s.id;
        return (
          <Pressable key={s.id} onPress={() => onSelect(s.id)} style={styles.item}>
            <View
              style={[
                styles.ring,
                {
                  borderColor: selected ? colors.primary : colors.border,
                  borderWidth: selected ? 3 : 1,
                },
              ]}
            >
              <PhotoAvatar uri={s.avatar} name={s.name} size={56} />
              {selected && (
                <View style={[styles.badge, { backgroundColor: colors.primary }]}>
                  <Icon name="checkmark" size={12} color="#FFF" />
                </View>
              )}
            </View>
            <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
              {s.name.split(' ')[0]}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { gap: spacing.md, paddingVertical: spacing.sm },
  item: { alignItems: 'center', width: 76 },
  ring: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  name: { fontSize: 12, fontWeight: '500', marginTop: 6, textAlign: 'center' },
});
