import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/Button';
import { spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  title?: string;
  onPress: () => void;
  disabled?: boolean;
};

export function BookingFooter({ title = 'Next', onPress, disabled }: Props) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, spacing.md),
        },
      ]}
    >
      <Button title={title} onPress={onPress} disabled={disabled} fullWidth />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
  },
});
