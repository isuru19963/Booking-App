import { StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  icon?: IconName;
  title: string;
  message: string;
};

export function EmptyState({ icon = 'calendar-outline', title, message }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrap}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primaryMuted }]}>
        <Icon name={icon} size={32} color={colors.primary} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', paddingVertical: 56, paddingHorizontal: spacing.lg },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: { ...typography.title, marginBottom: spacing.sm, textAlign: 'center' },
  message: { ...typography.body, textAlign: 'center' },
});
