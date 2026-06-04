import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CardShell } from '@/components/ui/CardShell';
import { Icon } from '@/components/ui/Icon';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Action = {
  id: string;
  label: string;
  icon: 'calendar' | 'location' | 'pricetag' | 'heart';
  onPress: () => void;
};

type Props = {
  actions: Action[];
};

export function HomeQuickActions({ actions }: Props) {
  const { colors } = useAppTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      nestedScrollEnabled
      contentContainerStyle={styles.scroll}
    >
      {actions.map((action) => (
        <CardShell
          key={action.id}
          shadow="soft"
          radius={radius.full}
          onPress={action.onPress}
          innerStyle={[
            styles.chip,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
            <Icon name={action.icon} size={20} color={colors.primary} />
          </View>
          <Text style={[styles.label, { color: colors.text }]}>{action.label}</Text>
        </CardShell>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: spacing.sm,
    paddingRight: spacing.md,
    paddingVertical: 6,
    marginBottom: spacing.lg,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { ...typography.caption, fontWeight: '600' },
});
